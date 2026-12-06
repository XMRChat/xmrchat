import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { User } from 'src/users/user.entity';
import { CreatePatronMessageDto } from './dtos/create-patron-message.dto';
import { PatronMessageRO, PatronMessagesRO } from './dtos/patron-message.dto';
import { PatronMessagesService } from './patron-messages.service';

@Controller('patrons')
export class PatronMessagesController {
  constructor(private patronMessagesService: PatronMessagesService) {}

  @Get('/messages')
  @Serialize(PatronMessagesRO)
  async findPatronMessages(@CurrentUser() user: User) {
    throw new BadRequestException('Not active yet');
    const messages = await this.patronMessagesService.findPatronMessages(user);
    return { messages };
  }

  @Post('/messages')
  @Serialize(PatronMessageRO)
  async createPatronMessage(
    @Body() dto: CreatePatronMessageDto,
    @CurrentUser() user: User,
  ) {
    throw new BadRequestException('Not active yet');
    const message = await this.patronMessagesService.createPatronMessage(dto, user);
    return { message };
  }

  @Delete('/messages/:id')
  async deletePatronMessage(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    throw new BadRequestException('Not active yet');
    await this.patronMessagesService.deletePatronMessage(id, user);
    return { message: 'Patron message deleted.' };
  }
}
