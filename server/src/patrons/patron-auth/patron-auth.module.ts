import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatronEntity } from '../patron.entity';
import { PatronAuthService } from './patron-auth.service';

@Module({
  imports: [TypeOrmModule.forFeature([PatronEntity])],
  providers: [PatronAuthService],
  exports: [PatronAuthService],
})
export class PatronAuthModule {}
