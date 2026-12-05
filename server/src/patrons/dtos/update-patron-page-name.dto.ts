import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class UpdatePatronPageNameDto {
  @IsString()
  @MinLength(2)
  @MaxLength(40)
  @Matches(/^[a-zA-Z0-9 ]+$/, {
    message: 'Name can only contain letters, numbers and spaces.',
  })
  name: string;
}
