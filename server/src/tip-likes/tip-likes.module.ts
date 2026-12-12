import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatronsModule } from 'src/patrons/patrons.module';
import { TipReply } from 'src/tip-replies/tip-reply.entity';
import { Tip } from 'src/tips/tip.entity';
import { TipLike } from './tip-like.entity';
import { TipLikesController } from './tip-likes.controller';
import { TipLikesService } from './tip-likes.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([TipLike, Tip, TipReply]),
    PatronsModule,
  ],
  providers: [TipLikesService],
  controllers: [TipLikesController],
  exports: [TipLikesService],
})
export class TipLikesModule {}
