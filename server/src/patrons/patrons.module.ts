import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MembershipLevelEntity } from './membership-levels/membership-level.entity';
import { PatronAuthModule } from './patron-auth/patron-auth.module';
import { MembershipLevelsModule } from './membership-levels/membership-levels.module';
import { PatronMembershipEntity } from './patron-memberships/patron-membership.entity';
import { PatronMembershipsModule } from './patron-memberships/patron-memberships.module';
import { PatronMessageEntity } from './patron-messages/patron-message.entity';
import { PatronMessagesModule } from './patron-messages/patron-messages.module';
import { PatronContactEntity } from './patron-contact.entity';
import { PatronEntity } from './patron.entity';
import { PatronPageProfileEntity } from './patron-page-profile.entity';
import { PatronsController } from './patrons.controller';
import { PatronsService } from './patrons.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PatronEntity,
      PatronPageProfileEntity,
      MembershipLevelEntity,
      PatronMembershipEntity,
      PatronContactEntity,
      PatronMessageEntity,
    ]),
    PatronAuthModule,
    MembershipLevelsModule,
    PatronMembershipsModule,
    PatronMessagesModule,
  ],
  providers: [PatronsService],
  controllers: [PatronsController],
  exports: [
    TypeOrmModule,
    PatronsService,
    PatronAuthModule,
    PatronMembershipsModule,
  ],
})
export class PatronsModule {}
