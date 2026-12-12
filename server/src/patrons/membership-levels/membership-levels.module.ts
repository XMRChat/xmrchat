import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagesModule } from 'src/pages/pages.module';
import { MembershipLevelsController } from './membership-levels.controller';
import { MembershipLevelsService } from './membership-levels.service';
import { MembershipLevelEntity } from './membership-level.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MembershipLevelEntity]), PagesModule],
  providers: [MembershipLevelsService],
  controllers: [MembershipLevelsController],
  exports: [MembershipLevelsService],
})
export class MembershipLevelsModule {}
