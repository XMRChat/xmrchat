import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { PagesService } from 'src/pages/pages.service';
import { CurrentPatron } from 'src/shared/decorators/current-patron.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { IsPublic } from 'src/shared/decorators/is-public.decorator';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { User } from 'src/users/user.entity';
import { OptionalPatronAuthGuard } from '../patron-auth/optional-patron-auth.guard';
import { PatronAuthGuard } from '../patron-auth/patron-auth.guard';
import { PatronEntity } from '../patron.entity';
import {
  CreateMembershipDto,
  MembershipCreateRO,
} from './dtos/create-membership.dto';
import { PatronMembersRO } from './dtos/patron-member.dto';
import {
  PatronPageMembershipsRO,
  StreamerMembershipsRO,
} from './dtos/streamer-membership.dto';
import { UpdatePatronPageNameDto } from './dtos/update-patron-page-name.dto';
import { PatronMembershipsService } from './patron-memberships.service';

@Controller('patrons')
export class PatronMembershipsController {
  constructor(
    private patronMembershipsService: PatronMembershipsService,
    private pagesService: PagesService,
  ) {}

  @Get('/:pageSlug/active-members')
  @IsPublic()
  @Serialize(PatronMembersRO)
  async findPageActiveMembers(@Param('pageSlug') pageSlug: string) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page not found');

    const members = await this.patronMembershipsService.findActiveMembers(page);
    return { members };
  }

  @Get('/:pageSlug/reserved-names')
  @IsPublic()
  @UseGuards(OptionalPatronAuthGuard)
  async findReservedNames(
    @Param('pageSlug') pageSlug: string,
    @CurrentPatron() patron?: PatronEntity,
  ) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page not found');

    const names = await this.patronMembershipsService.findReservedMemberNames(
      page,
      patron?.id,
    );
    return { names };
  }

  @Get('/:pageSlug/my-memberships')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  @Serialize(PatronPageMembershipsRO)
  async findMyMembershipsOnPage(
    @Param('pageSlug') pageSlug: string,
    @CurrentPatron() currentPatron: PatronEntity,
  ) {
    const page = await this.pagesService.findByPath(pageSlug);
    if (!page) throw new NotFoundException('Page not found');

    const memberships =
      await this.patronMembershipsService.findMyMembershipsOnPage(
        currentPatron.id,
        page,
      );
    return { memberships };
  }

  @Put('/:pageSlug/name')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  async updatePageName(
    @Param('pageSlug') pageSlug: string,
    @Body() dto: UpdatePatronPageNameDto,
    @CurrentPatron() patron: PatronEntity,
  ) {
    const name = await this.patronMembershipsService.updatePageName(
      patron.id,
      pageSlug,
      dto.name,
    );
    return { name };
  }

  @Post('/:pageSlug/memberships')
  @IsPublic()
  @UseGuards(OptionalPatronAuthGuard)
  @Serialize(MembershipCreateRO)
  async createMembership(
    @Param('pageSlug') pageSlug: string,
    @Body() dto: CreateMembershipDto,
    @CurrentPatron() patron?: PatronEntity,
  ) {
    return await this.patronMembershipsService.createMembership(
      pageSlug,
      dto,
      patron,
    );
  }

  @Get('/memberships/active')
  @Serialize(StreamerMembershipsRO)
  async findActiveMemberships(@CurrentUser() user: User) {
    const memberships =
      await this.patronMembershipsService.findActiveMemberships(user);
    return { memberships };
  }

  @Get('/memberships/expired')
  @Serialize(StreamerMembershipsRO)
  async findExpiredMemberships(@CurrentUser() user: User) {
    const memberships =
      await this.patronMembershipsService.findExpiredMemberships(user);
    return { memberships };
  }
}
