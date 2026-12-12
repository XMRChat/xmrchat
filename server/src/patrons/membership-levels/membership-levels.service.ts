import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { MoneroUtils } from 'monero-ts';
import { CaslAbilityFactory } from 'src/casl/casl-ability.factory';
import { Page } from 'src/pages/page.entity';
import { PagesService } from 'src/pages/pages.service';
import { Action } from 'src/shared/constants';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { CreateMembershipLevelDto } from './dtos/create-membership-level.dto';
import { UpdateMembershipLevelDto } from './dtos/update-membership-level.dto';
import { MembershipLevelEntity } from './membership-level.entity';

@Injectable()
export class MembershipLevelsService {
  private MAX_MEMBERSHIP_LEVELS = 5;

  constructor(
    @InjectRepository(MembershipLevelEntity)
    private levelRepo: Repository<MembershipLevelEntity>,
    private pagesService: PagesService,
    private configService: ConfigService,
    private casl: CaslAbilityFactory,
  ) {}

  async findAllMembershipLevels(user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    return this.levelRepo.find({
      where: { page: { id: page.id } },
      order: { price: 'ASC' },
    });
  }

  async findMembershipLevelsByPage(page: Page) {
    return this.levelRepo.find({
      where: { page: { id: page.id } },
      order: { price: 'ASC' },
    });
  }

  async isPatronActive(page: Page) {
    const count = await this.levelRepo.count({
      where: { page: { id: page.id } },
    });
    return count > 0;
  }

  async findMembershipLevelById(id: number) {
    if (!id) return null;
    const level = await this.levelRepo.findOne({ where: { id } });
    if (!level) throw new NotFoundException('Membership level is not found');
    return level;
  }

  private validateMembershipLevelPrice(price: string) {
    const configMin = this.configService.get<string>('MIN_TIP_AMOUNT');
    if (BigInt(price) < BigInt(configMin))
      throw new BadRequestException(
        `Price must be more than or equal to ${MoneroUtils.atomicUnitsToXmr(configMin)} XMR.`,
      );
  }

  async updateMembershipLevel(
    id: number,
    dto: UpdateMembershipLevelDto,
    user: User,
  ) {
    const level = await this.levelRepo.findOne({ where: { id } });
    if (!level) throw new NotFoundException('Membership level is not found');

    const ability = await this.casl.createForUser(user);
    if (!ability.can(Action.Update, level))
      throw new UnauthorizedException(
        'You are not authorized to update a membership level.',
      );

    this.validateMembershipLevelPrice(dto.price);

    level.name = dto.name;
    level.description = dto.description ?? '';
    level.price = dto.price;
    level.duration = dto.duration;

    return this.levelRepo.save(level);
  }

  async deleteMembershipLevel(id: number, user: User) {
    const level = await this.levelRepo.findOne({ where: { id } });
    if (!level) throw new NotFoundException('Membership level is not found');

    const ability = await this.casl.createForUser(user);
    if (!ability.can(Action.Delete, level))
      throw new UnauthorizedException(
        'You are not authorized to delete a membership level.',
      );

    await this.levelRepo.remove(level);
  }

  async createMembershipLevel(dto: CreateMembershipLevelDto, user: User) {
    const page = await this.pagesService.findMyPage(user);
    if (!page) throw new NotFoundException('Page is not found');

    this.validateMembershipLevelPrice(dto.price);

    const count = await this.levelRepo.count({
      where: { page: { id: page.id } },
    });
    if (count >= this.MAX_MEMBERSHIP_LEVELS)
      throw new BadRequestException(
        `You have reached the maximum number of membership levels (${this.MAX_MEMBERSHIP_LEVELS}).`,
      );

    const created = this.levelRepo.create({
      name: dto.name,
      description: dto.description ?? '',
      price: dto.price,
      duration: dto.duration,
      page: { id: page.id },
    });

    return this.levelRepo.save(created);
  }
}
