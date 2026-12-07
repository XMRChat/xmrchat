import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Queue } from 'bullmq';
import { MoneroUtils } from 'monero-ts';
import { LwsService } from 'src/lws/lws.service';
import { PageRecipientsService } from 'src/page-recipients/page-recipients.service';
import { Page } from 'src/pages/page.entity';
import { PagesService } from 'src/pages/pages.service';
import { PaymentFlowService } from 'src/payment-flow/payment-flow.service';
import { Payment } from 'src/payments/payment.entity';
import { PaymentsService } from 'src/payments/payments.service';
import {
  PatronContactChannel,
  PatronMembershipStatus,
} from 'src/shared/constants';
import { User } from 'src/users/user.entity';
import { And, ILike, In, LessThanOrEqual, MoreThan, Repository } from 'typeorm';
import { MembershipLevelEntity } from '../membership-levels/membership-level.entity';
import { generatePatronKey } from '../patron-key';
import { PatronContactEntity } from '../patron-contact.entity';
import { PatronEntity } from '../patron.entity';
import { PatronPageProfileEntity } from '../patron-page-profile.entity';
import { CreateMembershipDto } from './dtos/create-membership.dto';
import { UpdatePatronPageNameDto } from './dtos/update-patron-page-name.dto';
import { PatronMembershipEntity } from './patron-membership.entity';
import { PatronsGateway } from './patrons.gateway';

const PATRON_NAME_HOLD_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class PatronMembershipsService {
  private logger = new Logger(PatronMembershipsService.name);

  private PAYMENT_EXPIRES_IN_MS = 60 * 60 * 1000;

  constructor(
    @InjectRepository(PatronMembershipEntity)
    private membershipRepo: Repository<PatronMembershipEntity>,
    @InjectRepository(MembershipLevelEntity)
    private levelRepo: Repository<MembershipLevelEntity>,
    @InjectRepository(PatronPageProfileEntity)
    private profileRepo: Repository<PatronPageProfileEntity>,
    private paymentsService: PaymentsService,
    private paymentFlowService: PaymentFlowService,
    private pageRecipientsService: PageRecipientsService,
    private patronsGateway: PatronsGateway,
    private lwsService: LwsService,
    private pagesService: PagesService,
    @InjectQueue('patron-messages') private patronMessagesQueue: Queue,
  ) {}

  private async attachProfiles(
    memberships: PatronMembershipEntity[],
    pageId: number,
  ) {
    if (!memberships.length) return memberships;

    const profiles = await this.profileRepo.find({
      where: {
        page: { id: pageId },
        patron: { id: In(memberships.map((m) => m.patronId)) },
      },
    });

    for (const membership of memberships) {
      (
        membership as PatronMembershipEntity & {
          profile?: PatronPageProfileEntity;
        }
      ).profile = profiles.find((p) => p.patronId === membership.patronId);
    }

    return memberships;
  }

  async findActiveMemberships(user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    const memberships = await this.membershipRepo.find({
      where: {
        page: { id: page.id },
        status: PatronMembershipStatus.ACTIVE,
      },
      relations: { membershipLevel: true },
      order: { durationStart: 'ASC' },
    });

    return this.attachProfiles(memberships, page.id);
  }

  // Marks paid memberships whose duration has ended
  @Cron(CronExpression.EVERY_5_MINUTES)
  async expireMemberships() {
    const result = await this.membershipRepo.update(
      {
        status: PatronMembershipStatus.ACTIVE,
        durationEnd: LessThanOrEqual(new Date()),
      },
      { status: PatronMembershipStatus.EXPIRED },
    );

    if (result.affected) {
      this.logger.log(`Expired ${result.affected} patron memberships.`);
    }
  }

  // Enqueues a 1-day-before-expiry reminder for active memberships in the window.
  @Cron(CronExpression.EVERY_5_MINUTES)
  async scheduleExpiryReminders() {
    const now = new Date();

    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    const endDate = new Date(now.getTime() + 1 * MS_PER_DAY);
    const memberships = await this.membershipRepo.find({
      where: {
        status: PatronMembershipStatus.ACTIVE,
        expiryReminderSent: false,
        durationEnd: And(MoreThan(now), LessThanOrEqual(endDate)),
      },
    });

    if (!memberships.length) return;

    await this.patronMessagesQueue.addBulk(
      memberships.map((membership) => ({
        name: 'send-expiry-reminder',
        data: {
          membershipId: membership.id,
          durationEnd: membership.durationEnd.toISOString(),
        },
        opts: {
          jobId: `patron-expiry-reminder-${membership.id}-${membership.durationEnd.getTime()}`,
        },
      })),
    );

    this.logger.log(`Scheduled ${memberships.length} patron expiry reminders.`);
  }

  async findExpiredMemberships(user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    const memberships = await this.membershipRepo.find({
      where: {
        page: { id: page.id },
        status: PatronMembershipStatus.EXPIRED,
      },
      relations: { membershipLevel: true },
      order: { durationEnd: 'DESC' },
    });

    return this.attachProfiles(memberships, page.id);
  }

  // Memberships of a logged in patron on one page (excludes unpaid pending).
  async findMyMembershipsOnPage(patronId: string, page: Page) {
    const memberships = await this.membershipRepo.find({
      where: {
        patron: { id: patronId },
        page: { id: page.id },
      },
      relations: { membershipLevel: true },
      order: { durationEnd: 'DESC' },
    });

    const paid = memberships.filter(
      (m) => m.status !== PatronMembershipStatus.PENDING,
    );
    return this.attachProfiles(paid, page.id);
  }

  async findActivePatronLevelName(patronId: string, pageId: number) {
    const membership = await this.membershipRepo.findOne({
      where: {
        patron: { id: patronId },
        page: { id: pageId },
        status: PatronMembershipStatus.ACTIVE,
      },
      relations: { membershipLevel: true },
    });
    if (!membership) return null;
    return membership.name || membership.membershipLevel?.name || null;
  }

  async hasActiveMembership(patronId: string, pageId: number) {
    const membership = await this.membershipRepo.findOne({
      where: {
        patron: { id: patronId },
        page: { id: pageId },
        status: PatronMembershipStatus.ACTIVE,
      },
    });
    return Boolean(membership);
  }

  async findActiveMembers(page: Page) {
    const memberships = await this.membershipRepo.find({
      where: {
        page: { id: page.id },
        status: PatronMembershipStatus.ACTIVE,
      },
      order: { durationStart: 'ASC' },
    });
    if (!memberships.length) return [];

    const profiles = await this.profileRepo.find({
      where: {
        page: { id: page.id },
        patron: { id: In(memberships.map((m) => m.patronId)) },
      },
    });

    // Keep the order of the memberships (oldest first).
    return memberships
      .map((m) => profiles.find((p) => p.patronId === m.patronId))
      .filter((p): p is PatronPageProfileEntity => Boolean(p));
  }

  private getContacts(dto: CreateMembershipDto) {
    return [
      { channel: PatronContactChannel.EMAIL, destination: dto.email },
      { channel: PatronContactChannel.SIGNAL, destination: dto.signal },
      // { channel: PatronContactChannel.SIMPLEX, destination: dto.simplex },
    ]
      .map((c) => ({ ...c, destination: c.destination?.trim() }))
      .filter((c) => c.destination);
  }

  // A tip cannot use a reserved patron name on this page unless the tipper
  // is that patron. Active names and names expired within 30 days are reserved.
  async assertTipNameAvailable(page: Page, name: string, patronId?: string) {
    await this.validateMemberName(
      page,
      name.trim(),
      patronId,
      'This name is reserved by a Patron.',
    );
  }

  // Names of active members, and of members expired for less than 30 days,
  // stay reserved. The patron from the token can keep their own name.
  async findReservedMemberNames(page: Page, excludePatronId?: string) {
    const since = this.patronNameReserveStart();
    const memberships = await this.membershipRepo.find({
      where: [
        {
          page: { id: page.id },
          status: PatronMembershipStatus.ACTIVE,
        },
        {
          page: { id: page.id },
          status: PatronMembershipStatus.EXPIRED,
          durationEnd: MoreThan(since),
        },
      ],
    });
    if (!memberships.length) return [];

    const profiles = await this.profileRepo.find({
      where: {
        page: { id: page.id },
        patron: {
          id: In(memberships.map((membership) => membership.patronId)),
        },
      },
    });

    return profiles
      .filter((profile) => profile.patronId !== excludePatronId)
      .map((profile) => profile.name);
  }

  private async validateMemberName(
    page: Page,
    name: string,
    excludePatronId?: string,
    message = 'This name is already reserved.',
  ) {
    const taken = await this.isMemberNameTaken(page, name, excludePatronId);
    if (taken) throw new BadRequestException(message);
  }

  private patronNameReserveStart() {
    return new Date(Date.now() - PATRON_NAME_HOLD_DAYS * DAY_MS);
  }

  private async isMemberNameTaken(
    page: Page,
    name: string,
    excludePatronId?: string,
  ) {
    const profiles = (
      await this.profileRepo.find({
        where: { page: { id: page.id }, name: ILike(name) },
      })
    ).filter((p) => p.patronId !== excludePatronId);
    if (!profiles.length) return false;

    const since = this.patronNameReserveStart();
    return this.membershipRepo.exists({
      where: [
        {
          page: { id: page.id },
          patron: { id: In(profiles.map((p) => p.patronId)) },
          status: PatronMembershipStatus.ACTIVE,
        },
        {
          page: { id: page.id },
          patron: { id: In(profiles.map((p) => p.patronId)) },
          status: PatronMembershipStatus.EXPIRED,
          durationEnd: MoreThan(since),
        },
      ],
    });
  }

  // When `existingPatron` is set, reuse that patron (no new recovery key or
  // contacts). An existing membership on this page is updated to the new
  // level; remaining days are applied when the payment is received.
  async createMembership(
    pageSlug: string,
    dto: CreateMembershipDto,
    existingPatron?: PatronEntity,
  ) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page is not found');

    const level = await this.levelRepo.findOne({
      where: { id: dto.membershipLevelId, page: { id: page.id } },
    });
    if (!level) throw new NotFoundException('Membership level is not found');

    const existingProfile = existingPatron
      ? await this.profileRepo.findOne({
          where: {
            patron: { id: existingPatron.id },
            page: { id: page.id },
          },
        })
      : null;

    // Name is set when the profile is created. A renewal keeps the current
    // name; changes go through updatePageName.
    const profileName = existingProfile ? null : dto.name.trim();
    if (profileName !== null) {
      if (profileName.length < 2)
        throw new BadRequestException('Name must be at least 2 characters.');
      await this.validateMemberName(page, profileName, existingPatron?.id);
    }

    const amountInXmr = MoneroUtils.atomicUnitsToXmr(level.price);

    const { eventId, integratedAddress } = await this.paymentFlowService.create(
      {
        amount: String(amountInXmr),
        page,
      },
    );

    // The recovery key is only generated for a new patron.
    const key = existingPatron ? undefined : generatePatronKey();
    const now = new Date();

    const membership = await this.membershipRepo.manager.transaction(
      async (manager) => {
        // Use existing Patron or create new one.
        const patron =
          existingPatron ??
          (await manager.save(
            manager.create(PatronEntity, {
              keyHash: key.keyHash,
              keyHint: key.keyHint,
            }),
          ));

        // A patron has one profile (name) per page. Renewals do not rename it.
        if (profileName !== null) {
          await manager.save(
            manager.create(PatronPageProfileEntity, {
              patron: { id: patron.id },
              page: { id: page.id },
              name: profileName,
            }),
          );
        }

        // Contacts are only set when creating a new patron. Existing patrons
        // change them later on a separate route.
        if (!existingPatron) {
          const contacts = this.getContacts(dto).map((c) =>
            manager.create(PatronContactEntity, {
              patron: { id: patron.id },
              channel: c.channel,
              destination: c.destination,
              enabled: true,
              verified: false,
            }),
          );
          if (contacts.length) await manager.save(contacts);
        }

        // One membership per page. Level / status / duration change only when
        // the payment is received (the intended level is stored on the payment).
        const current = await manager.findOne(PatronMembershipEntity, {
          where: { patron: { id: patron.id }, page: { id: page.id } },
        });
        if (current) return current;

        return manager.save(
          manager.create(PatronMembershipEntity, {
            patron: { id: patron.id },
            page: { id: page.id },
            membershipLevel: { id: level.id },
            name: level.name,
            description: level.description,
            status: PatronMembershipStatus.PENDING,
            durationStart: now,
            durationEnd: now,
          }),
        );
      },
    );

    await this.paymentsService.createPayment({
      amount: level.price,
      eventId,
      membership: { id: membership.id },
      membershipLevel: { id: level.id },
    });

    const { recipients, url } =
      await this.pageRecipientsService.handleRecipientsAndAmounts({
        pageId: page.id,
        amount: amountInXmr,
        integratedAddress,
      });

    return {
      amount: level.price,
      paymentAddress: integratedAddress,
      membership,
      recipients,
      url,
      expiresAt: new Date(now.getTime() + this.PAYMENT_EXPIRES_IN_MS),
      mnemonic: key?.mnemonic,
    };
  }

  // Changes the name used on one page. Only an active membership can be renamed.
  async updatePageName(
    patronId: string,
    pageSlug: string,
    name: UpdatePatronPageNameDto['name'],
  ) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page is not found');

    const trimmed = name.trim();
    if (trimmed.length < 2)
      throw new BadRequestException('Name must be at least 2 characters.');

    const active = await this.hasActiveMembership(patronId, page.id);
    if (!active)
      throw new BadRequestException(
        'You can only change your name while your membership is active.',
      );

    const profile = await this.profileRepo.findOne({
      where: { patron: { id: patronId }, page: { id: page.id } },
    });
    if (!profile)
      throw new NotFoundException(
        'You do not have a patron name on this page.',
      );

    if (profile.name !== trimmed) {
      await this.validateMemberName(page, trimmed, patronId);
      profile.name = trimmed;
      await this.profileRepo.save(profile);
    }

    return profile.name;
  }

  async handleMembershipPayment(payment: Payment, amount: number) {
    const membershipRef = payment.membership;

    if (!membershipRef) {
      this.logger.warn(
        `Membership is not found on the payment with event id of ${payment.eventId}`,
      );
      return;
    }

    const membership = await this.membershipRepo.findOne({
      where: { id: membershipRef.id },
      relations: { membershipLevel: true },
    });

    if (!membership) {
      this.logger.warn(`Membership is not found with id: ${membershipRef.id}`);
      return;
    }

    // Prefer the level stored on the payment (renewal); fall back to the one
    // already on the membership (first purchase).
    const level =
      payment.membershipLevel ??
      (payment.membershipLevelId
        ? await this.levelRepo.findOne({
            where: { id: payment.membershipLevelId },
          })
        : null) ??
      membership.membershipLevel;

    if (!level) {
      this.logger.warn(
        `Membership level is not found for payment ${payment.eventId}`,
      );
      return;
    }

    const amountInXmr = MoneroUtils.atomicUnitsToXmr(amount.toString());
    const pageAmount = await this.pageRecipientsService.getPageAmount({
      pageId: membership.pageId,
      amount: amountInXmr,
    });
    const pageUnitAmount = MoneroUtils.xmrToAtomicUnits(pageAmount);

    const savedPayment = await this.paymentsService.updatePaidAmount(
      payment.id,
      amount,
      pageUnitAmount ? pageUnitAmount.toString() : undefined,
    );

    if (!savedPayment.isPaid()) {
      this.logger.log(
        `Membership transaction is received but is lower than expected amount ${savedPayment.amount} - Current paid amount: ${savedPayment.paidAmount} - isPaid: ${savedPayment.isPaid()}`,
      );
      this.logger.log(
        `Sending partial membership socket event. Membership Id ${membership.id}`,
      );
      this.patronsGateway.notifyPayment(membership.id, savedPayment);
      return;
    }

    const now = new Date();
    // Remaining days are carried over: the purchased level's duration is added
    // on top of the current end date when the membership is still active.
    const remaining = membership.status === PatronMembershipStatus.ACTIVE;
    const base = remaining ? membership.durationEnd : now;
    const durationEnd = new Date(base);
    durationEnd.setUTCDate(durationEnd.getUTCDate() + level.duration);

    membership.membershipLevel = level;
    membership.name = level.name;
    membership.description = level.description;
    membership.status = PatronMembershipStatus.ACTIVE;
    if (!remaining) {
      membership.durationStart = now;
    }
    membership.durationEnd = durationEnd;
    membership.expiryReminderSent = false;

    await this.membershipRepo.save(membership);

    this.logger.log(
      `Activated membership ${membership.id} (level ${level.id}) until ${membership.durationEnd.toISOString()}`,
    );
    this.logger.log(
      `Sending membership socket event. Membership Id ${membership.id}`,
    );
    this.patronsGateway.notifyPayment(membership.id, savedPayment);

    try {
      await this.lwsService.deleteWebhook(payment.eventId);
    } catch (error) {}
  }
}
