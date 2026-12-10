import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LwsModule } from 'src/lws/lws.module';
import { PageRecipientsModule } from 'src/page-recipients/page-recipients.module';
import { PagesModule } from 'src/pages/pages.module';
import { PaymentFlowModule } from 'src/payment-flow/payment-flow.module';
import { PaymentsModule } from 'src/payments/payments.module';
import { QueuesModule } from 'src/queues/queues.module';
import { PatronAuthModule } from '../patron-auth/patron-auth.module';
import { MembershipLevelEntity } from '../membership-levels/membership-level.entity';
import { PatronPageProfileEntity } from '../patron-page-profile.entity';
import { PatronMembershipsController } from './patron-memberships.controller';
import { PatronMembershipsService } from './patron-memberships.service';
import { PatronMembershipEntity } from './patron-membership.entity';
import { PatronsGateway } from './patrons.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PatronMembershipEntity,
      MembershipLevelEntity,
      PatronPageProfileEntity,
    ]),
    PatronAuthModule,
    PaymentsModule,
    PaymentFlowModule,
    PageRecipientsModule,
    LwsModule,
    PagesModule,
    QueuesModule,
  ],
  providers: [PatronMembershipsService, PatronsGateway],
  controllers: [PatronMembershipsController],
  exports: [PatronMembershipsService, PatronsGateway],
})
export class PatronMembershipsModule {}
