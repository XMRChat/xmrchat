import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { InjectRepository } from '@nestjs/typeorm';
import { Queue } from 'bullmq';
import { CaslAbilityFactory } from 'src/casl/casl-ability.factory';
import { PagesService } from 'src/pages/pages.service';
import { Action, PatronMessageStatus } from 'src/shared/constants';
import { User } from 'src/users/user.entity';
import { In, Repository } from 'typeorm';
import { MembershipLevelEntity } from '../membership-levels/membership-level.entity';
import { CreatePatronMessageDto } from './dtos/create-patron-message.dto';
import { PatronMessageEntity } from './patron-message.entity';

@Injectable()
export class PatronMessagesService {
  constructor(
    @InjectRepository(PatronMessageEntity)
    private messageRepo: Repository<PatronMessageEntity>,
    @InjectRepository(MembershipLevelEntity)
    private levelRepo: Repository<MembershipLevelEntity>,
    private pagesService: PagesService,
    private casl: CaslAbilityFactory,
    @InjectQueue('patron-messages') private patronMessagesQueue: Queue,
  ) {}

  async findPatronMessages(user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    return this.messageRepo.find({
      where: { page: { id: page.id } },
      relations: { membershipLevels: true },
      order: { createdAt: 'DESC' },
    });
  }

  async createPatronMessage(dto: CreatePatronMessageDto, user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    let membershipLevels: MembershipLevelEntity[] = [];
    const levelIds = [...new Set(dto.membershipLevelIds ?? [])];

    if (levelIds.length) {
      membershipLevels = await this.levelRepo.find({
        where: {
          id: In(levelIds),
          page: { id: page.id },
        },
      });

      if (membershipLevels.length !== levelIds.length) {
        throw new BadRequestException(
          'One or more membership levels are invalid for this page.',
        );
      }
    }

    const sendDatetime = dto.sendDatetime
      ? new Date(dto.sendDatetime)
      : new Date();

    const created = this.messageRepo.create({
      page: { id: page.id },
      body: dto.body,
      sendDatetime,
      status: PatronMessageStatus.SCHEDULED,
      membershipLevels,
    });

    const saved = await this.messageRepo.save(created);

    const delay = Math.max(0, sendDatetime.getTime() - Date.now());
    await this.patronMessagesQueue.add(
      'send-patron-message',
      { messageId: saved.id },
      { delay, jobId: `patron-message-${saved.id}` },
    );

    return saved;
  }

  async deletePatronMessage(id: number, user: User) {
    const message = await this.messageRepo.findOne({ where: { id } });
    if (!message) throw new NotFoundException('Patron message is not found');

    const ability = await this.casl.createForUser(user);
    if (!ability.can(Action.Manage, message))
      throw new UnauthorizedException(
        'You are not authorized to delete this message.',
      );

    if (message.status === PatronMessageStatus.SCHEDULED) {
      await this.patronMessagesQueue.remove(`patron-message-${id}`);
    }

    await this.messageRepo.remove(message);
  }
}
