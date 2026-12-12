import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { PagesService } from 'src/pages/pages.service';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { IsPublic } from 'src/shared/decorators/is-public.decorator';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { User } from 'src/users/user.entity';
import { CreateMembershipLevelDto } from './dtos/create-membership-level.dto';
import {
  MembershipLevelRO,
  MembershipLevelsRO,
} from './dtos/membership-level.dto';
import { UpdateMembershipLevelDto } from './dtos/update-membership-level.dto';
import { MembershipLevelsService } from './membership-levels.service';

@Controller('patrons')
export class MembershipLevelsController {
  constructor(
    private membershipLevelsService: MembershipLevelsService,
    private pagesService: PagesService,
  ) {}

  @Get('/:pageSlug/state')
  @IsPublic()
  async state(@Param('pageSlug') pageSlug: string) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page not found');

    const active = await this.membershipLevelsService.isPatronActive(page);
    return { active };
  }

  @Get('/:pageSlug/membership-levels')
  @IsPublic()
  @Serialize(MembershipLevelsRO)
  async findPageMembershipLevels(@Param('pageSlug') pageSlug: string) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page not found');

    const membershipLevels =
      await this.membershipLevelsService.findMembershipLevelsByPage(page);
    return { membershipLevels };
  }

  @Get('/membership-levels')
  @Serialize(MembershipLevelsRO)
  async findAllMembershipLevels(@CurrentUser() user: User) {
    const membershipLevels =
      await this.membershipLevelsService.findAllMembershipLevels(user);
    return { membershipLevels };
  }

  @Get('/membership-levels/:id')
  @Serialize(MembershipLevelRO)
  async findOneMembershipLevel(@Param('id', ParseIntPipe) id: number) {
    const membershipLevel =
      await this.membershipLevelsService.findMembershipLevelById(id);
    return { membershipLevel };
  }

  @Post('/membership-levels')
  @Serialize(MembershipLevelRO)
  async createMembershipLevel(
    @Body() dto: CreateMembershipLevelDto,
    @CurrentUser() user: User,
  ) {
    const membershipLevel = await this.membershipLevelsService.createMembershipLevel(
      dto,
      user,
    );
    return { membershipLevel };
  }

  @Put('/membership-levels/:id')
  async updateMembershipLevel(
    @Body() dto: UpdateMembershipLevelDto,
    @CurrentUser() user: User,
    @Param('id', ParseIntPipe) id: number,
  ) {
    await this.membershipLevelsService.updateMembershipLevel(id, dto, user);
    return { message: 'Membership level updated.' };
  }

  @Delete('/membership-levels/:id')
  async deleteMembershipLevel(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    await this.membershipLevelsService.deleteMembershipLevel(id, user);
    return { message: 'Membership level deleted.' };
  }
}
