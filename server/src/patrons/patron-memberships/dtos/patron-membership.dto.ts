import { Expose, Transform, Type } from 'class-transformer';
import { MembershipLevelDto } from '../../membership-levels/dtos/membership-level.dto';

export class PatronMembershipDto {
  @Expose()
  id: number;

  @Expose()
  @Transform(({ obj }) => obj.profile?.name)
  memberName: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  @Type(() => MembershipLevelDto)
  membershipLevel?: MembershipLevelDto;

  @Expose()
  durationStart: Date;

  @Expose()
  durationEnd: Date;

  @Expose()
  status: string;
}

export class PatronMembershipsRO {
  @Expose()
  @Type(() => PatronMembershipDto)
  memberships: PatronMembershipDto[];
}
