import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CreateTipDto } from './dtos/create-tip.dto';
import { TipsService } from './tips.service';
import { IsPublic } from 'src/shared/decorators/is-public.decorator';
import {
  Serialize,
  serializer,
} from 'src/shared/interceptors/serialize.interceptor';
import { TipDto, TipDtoRO } from './dtos/tip.dto';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { User } from 'src/users/user.entity';
import { UpdateTipDto } from './dtos/update-tip.dto';
import { OptionalPatronAuthGuard } from 'src/patrons/patron-auth/optional-patron-auth.guard';
import { CurrentPatron } from 'src/shared/decorators/current-patron.decorator';
import { PatronEntity } from 'src/patrons/patron.entity';

@Controller('tips')
export class TipsController {
  constructor(private tipsService: TipsService) {}

  @IsPublic()
  @UseGuards(OptionalPatronAuthGuard)
  @Serialize(TipDtoRO)
  @Post('')
  createTip(
    @Body() body: CreateTipDto,
    @CurrentPatron() patron?: PatronEntity,
  ) {
    return this.tipsService.createTip(body, patron);
  }

  @Get('/page/:slug')
  @IsPublic()
  @UseGuards(OptionalPatronAuthGuard)
  async getPageTips(
    @Param('slug') slug: string,
    @CurrentUser() user: User,
    @CurrentPatron() patron?: PatronEntity,
  ) {
    const { tips, page } = await this.tipsService.getTipsByPageSlug(
      slug,
      user,
      patron,
    );
    const isStreamer = page.userId == user?.id;
    const serialized = serializer(TipDto, tips, {
      groups: isStreamer ? ['streamer'] : [],
    });

    return serialized;
  }

  @Post(`/create-test-tip`)
  async createTestTip(@Body() body: CreateTipDto) {
    await this.tipsService.createTestTip(body);
    return { message: 'Test tip created.' };
  }

  @Put('/:id')
  updateTip(
    @CurrentUser() user: User,
    @Body() body: UpdateTipDto,
    @Param('id') id: number,
  ) {
    return this.tipsService.updateTip(id, body, user);
  }

  @Get('/total')
  @IsPublic()
  async getTotalTips() {
    const total = await this.tipsService.getTotalTips();
    return total;
  }
}
