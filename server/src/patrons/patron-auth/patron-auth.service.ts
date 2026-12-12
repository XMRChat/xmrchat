import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatronEntity } from '../patron.entity';

type PatronJwtPayload = { patronId: string; type: 'patron' };

@Injectable()
export class PatronAuthService {
  constructor(
    @InjectRepository(PatronEntity)
    private patronRepo: Repository<PatronEntity>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  private get patronTokenSecret() {
    return `${this.configService.get<string>('JWT_SECRET')}:patron`;
  }

  // Returns the patron of a valid patron token, null if the token is not valid.
  async validatePatronToken(token?: unknown): Promise<PatronEntity | null> {
    if (!token || typeof token !== 'string') return null;

    let payload: PatronJwtPayload;
    try {
      payload = this.jwtService.verify<PatronJwtPayload>(token, {
        secret: this.patronTokenSecret,
      });
    } catch {
      return null;
    }
    if (payload?.type !== 'patron' || !payload.patronId) return null;

    return this.patronRepo.findOne({ where: { id: payload.patronId } });
  }
}
