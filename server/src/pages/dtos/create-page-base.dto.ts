import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { FiatEnum, TipDisplayMode, XmrUnit } from 'src/shared/constants';
import { IsMoneroPrimaryAdrress } from 'src/shared/validations/monero-primary-address.validation';
import { IsMoneroSecretView } from 'src/shared/validations/monero-secret-view.validation';

export class CreatePageBaseDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(4096)
  description?: string;

  @Validate(IsMoneroPrimaryAdrress)
  primaryAddress: string;

  @Validate(IsMoneroSecretView)
  secretViewKey: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  bio?: string;

  @IsString()
  @MaxLength(224)
  @IsOptional()
  searchTerms?: string;

  @IsString()
  @IsOptional()
  @MaxLength(64)
  twitchChannel?: string;

  @IsNumber()
  @IsOptional()
  expirationMinutes?: number = 90 * 24 * 60;

  @IsEnum(FiatEnum)
  @IsOptional()
  fiat?: FiatEnum;

  @IsEnum(XmrUnit)
  @IsOptional()
  xmrUnit?: XmrUnit;

  @IsEnum(TipDisplayMode)
  @IsOptional()
  tipDisplayMode?: TipDisplayMode;

  @IsEnum(TipDisplayMode)
  @IsOptional()
  messageTipDisplayMode?: TipDisplayMode;

  @IsBoolean()
  @IsOptional()
  displayTipDates?: boolean;

  @IsBoolean()
  isPublic: boolean;

  @IsNumber()
  coverImage: number;

  @IsNumber()
  logo: number;
}
