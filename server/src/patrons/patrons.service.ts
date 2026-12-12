import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import {
  PatronContactChannel,
  PatronMembershipStatus,
} from 'src/shared/constants';
import { Repository } from 'typeorm';
import { UpdatePatronContactsDto } from './dtos/update-patron-contacts.dto';
import { hashPatronMnemonic } from './patron-key';
import { PatronContactEntity } from './patron-contact.entity';
import { PatronEntity } from './patron.entity';
import { PatronMembershipEntity } from './patron-memberships/patron-membership.entity';
import { PatronPageProfileEntity } from './patron-page-profile.entity';

type PatronJwtPayload = { patronId: string; type: 'patron' };

@Injectable()
export class PatronsService {
  constructor(
    @InjectRepository(PatronPageProfileEntity)
    private profileRepo: Repository<PatronPageProfileEntity>,
    @InjectRepository(PatronEntity)
    private patronRepo: Repository<PatronEntity>,
    @InjectRepository(PatronContactEntity)
    private contactRepo: Repository<PatronContactEntity>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  private get patronTokenSecret() {
    return `${this.configService.get<string>('JWT_SECRET')}:patron`;
  }

  private async findPatron(id: string) {
    const patron = await this.patronRepo.findOne({
      where: { id },
      relations: {
        memberships: { page: { logo: true }, membershipLevel: true },
        contacts: true,
      },
      order: { memberships: { durationEnd: 'DESC' } },
    });
    if (!patron) return null;

    // Pending memberships are not paid yet.
    patron.memberships = patron.memberships.filter(
      (m) => m.status !== PatronMembershipStatus.PENDING,
    );

    const profiles = await this.profileRepo.find({
      where: { patron: { id } },
    });
    for (const membership of patron.memberships) {
      (
        membership as PatronMembershipEntity & {
          profile?: PatronPageProfileEntity;
        }
      ).profile = profiles.find((p) => p.pageId === membership.page.id);
    }

    return patron;
  }

  async login(mnemonic: string) {
    const keyHash = hashPatronMnemonic(mnemonic);
    if (!keyHash) throw new UnauthorizedException('Invalid recovery phrase.');

    const patron = await this.patronRepo.findOne({ where: { keyHash } });
    if (!patron) throw new UnauthorizedException('Patron is not found.');

    const payload: PatronJwtPayload = { patronId: patron.id, type: 'patron' };
    const token = this.jwtService.sign(payload, {
      secret: this.patronTokenSecret,
      expiresIn: '30d',
    });

    const patronResult = await this.findPatron(patron.id);

    return { token, patron: patronResult };
  }

  async getPatron(id: string) {
    const patron = await this.findPatron(id);
    if (!patron) throw new UnauthorizedException('Patron is not found.');

    return patron;
  }

  // Upserts email / signal / simplex. Empty values remove that channel.
  // Changing a destination resets verification on that contact.
  async updateContacts(patronId: string, dto: UpdatePatronContactsDto) {
    const desired = [
      { channel: PatronContactChannel.EMAIL, destination: dto.email },
      { channel: PatronContactChannel.SIGNAL, destination: dto.signal },
      // { channel: PatronContactChannel.SIMPLEX, destination: dto.simplex },
    ].map((c) => ({
      channel: c.channel,
      destination: c.destination?.trim() || '',
    }));

    const existing = await this.contactRepo.find({
      where: { patron: { id: patronId } },
    });

    for (const item of desired) {
      const current = existing.find((c) => c.channel === item.channel);

      if (!item.destination) {
        if (current) await this.contactRepo.remove(current);
        continue;
      }

      if (current) {
        if (current.destination !== item.destination) {
          current.destination = item.destination;
          current.verified = false;
          current.verificationCode = null;
          current.verificationExpiresAt = null;
        }
        current.enabled = true;
        await this.contactRepo.save(current);
      } else {
        await this.contactRepo.save(
          this.contactRepo.create({
            patron: { id: patronId },
            channel: item.channel,
            destination: item.destination,
            enabled: true,
            verified: false,
          }),
        );
      }
    }

    return this.getPatron(patronId);
  }
}
