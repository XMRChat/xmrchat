import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagesModule } from 'src/pages/pages.module';
import { QueuesModule } from 'src/queues/queues.module';
import { MembershipLevelEntity } from '../membership-levels/membership-level.entity';
import { PatronContactEntity } from '../patron-contact.entity';
import { PatronMembershipEntity } from '../patron-memberships/patron-membership.entity';
import { PatronMessageEntity } from './patron-message.entity';
import { PatronMessageProcessor } from './patron-message.processor';
import { PatronMessagesController } from './patron-messages.controller';
import { PatronMessagesService } from './patron-messages.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PatronMessageEntity,
      MembershipLevelEntity,
      PatronMembershipEntity,
      PatronContactEntity,
    ]),
    PagesModule,
    QueuesModule,
  ],
  providers: [PatronMessagesService, PatronMessageProcessor],
  controllers: [PatronMessagesController],
  exports: [PatronMessagesService],
})
export class PatronMessagesModule {}
