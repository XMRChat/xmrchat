import { InjectQueue, Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Job, Queue } from 'bullmq';
import {
  PatronContactChannel,
  PatronMembershipStatus,
  PatronMessageStatus,
} from 'src/shared/constants';
import { FindOptionsWhere, In, Repository } from 'typeorm';
import { PatronContactEntity } from '../patron-contact.entity';
import { PatronMembershipEntity } from '../patron-memberships/patron-membership.entity';
import { PatronMessageEntity } from './patron-message.entity';

@Processor('patron-messages')
export class PatronMessageProcessor extends WorkerHost {
  private readonly logger = new Logger(PatronMessageProcessor.name);

  constructor(
    @InjectRepository(PatronMessageEntity)
    private messageRepo: Repository<PatronMessageEntity>,
    @InjectRepository(PatronMembershipEntity)
    private membershipRepo: Repository<PatronMembershipEntity>,
    @InjectRepository(PatronContactEntity)
    private contactRepo: Repository<PatronContactEntity>,
    @InjectQueue('notifications-email') private emailQueue: Queue,
    @InjectQueue('notifications-signal') private signalQueue: Queue,
    private configService: ConfigService,
  ) {
    super();
  }

  async process(job: Job) {
    if (job.name === 'send-patron-message') {
      await this.handlePatronMessage(job);
      return;
    }

    if (job.name === 'send-expiry-reminder') {
      await this.handleExpiryReminder(job);
    }
  }

  private async handlePatronMessage(job: Job) {
    const messageId = job.data.messageId as number;
    if (!messageId) {
      this.logger.warn('Patron message job missing messageId');
      return;
    }

    const message = await this.messageRepo.findOne({
      where: { id: messageId },
      relations: { membershipLevels: true, page: true },
    });

    if (!message) {
      this.logger.warn(`Patron message ${messageId} not found`);
      return;
    }

    if (message.status !== PatronMessageStatus.SCHEDULED) {
      this.logger.warn(
        `Patron message ${messageId} is not scheduled (status=${message.status})`,
      );
      return;
    }

    const membershipWhere: FindOptionsWhere<PatronMembershipEntity> = {
      page: { id: message.pageId },
      status: PatronMembershipStatus.ACTIVE,
    };

    const levelIds = message.membershipLevels?.map((l) => l.id) ?? [];
    if (levelIds.length) {
      membershipWhere.membershipLevel = { id: In(levelIds) };
    }

    const memberships = await this.membershipRepo.find({
      where: membershipWhere,
    });

    if (memberships.length) {
      const patronIds = memberships.map((m) => m.patronId);
      const contacts = await this.contactRepo.find({
        where: {
          patron: { id: In(patronIds) },
          channel: In([
            PatronContactChannel.EMAIL,
            PatronContactChannel.SIGNAL,
          ]),
        },
      });

      const pageName = message.page?.name || message.page?.path;
      const signalText = `Message from ${pageName}:\n${message.body}`;

      for (const contact of contacts) {
        if (!contact.destination?.trim()) continue;

        if (contact.channel === PatronContactChannel.EMAIL) {
          await this.emailQueue.add('send-email', {
            to: contact.destination,
            options: {
              subject: `Message from ${pageName}`,
              template: 'patron-message.hbs',
              context: {
                pageName,
                body: message.body,
              },
            },
          });
        }

        if (contact.channel === PatronContactChannel.SIGNAL) {
          await this.signalQueue.add('send-message', {
            account: contact.destination,
            message: signalText,
          });
        }
      }
    }

    message.status = PatronMessageStatus.SENT;
    await this.messageRepo.save(message);
  }

  private async handleExpiryReminder(job: Job) {
    const membershipId = job.data.membershipId as number;

    if (!membershipId) {
      this.logger.warn('Expiry reminder job missing membershipId');
      return;
    }

    const membership = await this.membershipRepo.findOne({
      where: { id: membershipId },
      relations: { page: true, membershipLevel: true },
    });

    if (!membership) {
      this.logger.warn(`Membership ${membershipId} not found for expiry reminder`);
      return;
    }

    if (membership.status !== PatronMembershipStatus.ACTIVE) {
      this.logger.log(
        `Skipping expiry reminder for membership ${membershipId} (status=${membership.status})`,
      );
      return;
    }

    if (membership.expiryReminderSent) return;

    const now = new Date();
    const oneDayFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    if (
      membership.durationEnd <= now ||
      membership.durationEnd > oneDayFromNow
    ) {
      this.logger.log(
        `Skipping expiry reminder for membership ${membershipId}: durationEnd no longer in reminder window`,
      );
      return;
    }

    const contacts = await this.contactRepo.find({
      where: {
        patron: { id: membership.patronId },
        enabled: true,
        channel: In([
          PatronContactChannel.EMAIL,
          PatronContactChannel.SIGNAL,
        ]),
      },
    });

    const pageName = membership.page?.name || membership.page?.path || 'page';
    const membershipName =
      membership.name || membership.membershipLevel?.name || 'Membership';
    const clientBaseUrl = this.configService.get<string>('CLIENT_BASE_URL');
    const pageUrl = membership.page?.path
      ? `${clientBaseUrl}/${membership.page.path}`
      : clientBaseUrl;
    const expiresAt = membership.durationEnd.toUTCString();

    const signalText =
      `Reminder: Your ${membershipName} membership on ${pageName} expires in less than 1 day (${expiresAt}).` +
      (pageUrl ? ` Renew at ${pageUrl}` : '');

    for (const contact of contacts) {
      if (!contact.destination?.trim()) continue;

      if (contact.channel === PatronContactChannel.EMAIL) {
        await this.emailQueue.add('send-email', {
          to: contact.destination,
          options: {
            subject: `Your membership on ${pageName} expires soon`,
            template: 'patron-expiry-reminder.hbs',
            context: {
              pageName,
              membershipName,
              pageUrl,
              expiresAt,
            },
          },
        });
      }

      if (contact.channel === PatronContactChannel.SIGNAL) {
        await this.signalQueue.add('send-message', {
          account: contact.destination,
          message: signalText,
        });
      }
    }

    membership.expiryReminderSent = true;
    await this.membershipRepo.save(membership);

    this.logger.log(
      `Sent expiry reminder for membership ${membershipId} to ${contacts.length} contact(s)`,
    );
  }
}
