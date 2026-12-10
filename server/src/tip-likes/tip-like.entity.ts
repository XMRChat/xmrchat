import { PatronEntity } from 'src/patrons/patron.entity';
import { TipLikeTargetType } from 'src/shared/constants';
import { Tip } from 'src/tips/tip.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  Unique,
} from 'typeorm';

@Entity({ name: 'tip_likes' })
@Unique('UQ_tip_likes_patron_target', ['patron', 'targetType', 'targetId'])
export class TipLike {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => PatronEntity, { onDelete: 'CASCADE', nullable: false })
  patron: PatronEntity;

  @RelationId((l: TipLike) => l.patron)
  patronId: string;

  @Column({ type: 'varchar' })
  targetType: TipLikeTargetType;

  @Column({ type: 'integer' })
  targetId: number;

  /** Parent tip — set for both tip and reply likes (listing + cascade). */
  @ManyToOne(() => Tip, { onDelete: 'CASCADE', nullable: false })
  tip: Tip;

  @RelationId((l: TipLike) => l.tip)
  tipId: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
