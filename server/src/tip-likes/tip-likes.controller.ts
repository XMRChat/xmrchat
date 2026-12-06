import {
  Controller,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PatronAuthGuard } from 'src/patrons/patron-auth/patron-auth.guard';
import { PatronEntity } from 'src/patrons/patron.entity';
import { CurrentPatron } from 'src/shared/decorators/current-patron.decorator';
import { IsPublic } from 'src/shared/decorators/is-public.decorator';
import { TipLikesService } from './tip-likes.service';

@Controller('tip-likes')
export class TipLikesController {
  constructor(private tipLikesService: TipLikesService) {}

  @Post('/tips/:tipId')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  async toggleTipLike(
    @Param('tipId', ParseIntPipe) tipId: number,
    @CurrentPatron() patron: PatronEntity,
  ) {
    return this.tipLikesService.toggleTipLike(tipId, patron);
  }

  @Post('/replies/:replyId')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  async toggleReplyLike(
    @Param('replyId', ParseIntPipe) replyId: number,
    @CurrentPatron() patron: PatronEntity,
  ) {
    return this.tipLikesService.toggleReplyLike(replyId, patron);
  }
}
