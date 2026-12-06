import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { seconds, Throttle } from '@nestjs/throttler';
import { CurrentPatron } from 'src/shared/decorators/current-patron.decorator';
import { IsPublic } from 'src/shared/decorators/is-public.decorator';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { PatronLoginDto, PatronLoginRO } from './dtos/patron-login.dto';
import { PatronRO } from './dtos/patron.dto';
import { UpdatePatronContactsDto } from './dtos/update-patron-contacts.dto';
import { PatronAuthGuard } from './patron-auth/patron-auth.guard';
import { PatronEntity } from './patron.entity';
import { PatronsService } from './patrons.service';

@Controller('patrons')
export class PatronsController {
  constructor(private patronsService: PatronsService) {}

  @Post('/login')
  @IsPublic()
  @Throttle({ default: { ttl: seconds(60), limit: 10 } })
  @Serialize(PatronLoginRO)
  async login(@Body() dto: PatronLoginDto) {
    return await this.patronsService.login(dto.mnemonic);
  }

  @Get('/me')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  @Serialize(PatronRO)
  async me(@CurrentPatron() currentPatron: PatronEntity) {
    const patron = await this.patronsService.getPatron(currentPatron.id);
    return { patron };
  }

  @Put('/me/contacts')
  @IsPublic()
  @UseGuards(PatronAuthGuard)
  @Serialize(PatronRO)
  async updateContacts(
    @CurrentPatron() currentPatron: PatronEntity,
    @Body() dto: UpdatePatronContactsDto,
  ) {
    const patron = await this.patronsService.updateContacts(
      currentPatron.id,
      dto,
    );
    return { patron };
  }
}
