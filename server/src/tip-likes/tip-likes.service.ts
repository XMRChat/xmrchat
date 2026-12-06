import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PatronEntity } from 'src/patrons/patron.entity';
import { PatronMembershipsService } from 'src/patrons/patron-memberships/patron-memberships.service';
import { TipLikeTargetType } from 'src/shared/constants';
import { TipReply } from 'src/tip-replies/tip-reply.entity';
import { Tip } from 'src/tips/tip.entity';
import { In, Repository } from 'typeorm';
import { TipLike } from './tip-like.entity';

type WithLikes = {
  likesCount: number;
  likedByMe: boolean;
};

@Injectable()
export class TipLikesService {
  constructor(
    @InjectRepository(TipLike)
    private tipLikeRepo: Repository<TipLike>,
    @InjectRepository(Tip)
    private tipRepo: Repository<Tip>,
    @InjectRepository(TipReply)
    private tipReplyRepo: Repository<TipReply>,
    private patronMembershipsService: PatronMembershipsService,
  ) {}

  async toggleTipLike(tipId: number, patron: PatronEntity) {
    const tip = await this.tipRepo.findOne({ where: { id: tipId } });
    if (!tip) throw new NotFoundException('Tip not found');

    await this.assertActiveMembership(patron.id, tip.pageId);

    return this.toggle({
      patron,
      targetType: TipLikeTargetType.TIP,
      targetId: tip.id,
      tipId: tip.id,
    });
  }

  async toggleReplyLike(replyId: number, patron: PatronEntity) {
    const reply = await this.tipReplyRepo.findOne({
      where: { id: replyId },
      relations: { tip: true },
    });
    if (!reply) throw new NotFoundException('Tip reply not found');

    await this.assertActiveMembership(patron.id, reply.tip.pageId);

    return this.toggle({
      patron,
      targetType: TipLikeTargetType.REPLY,
      targetId: reply.id,
      tipId: reply.tipId,
    });
  }

  /** Sets likesCount / likedByMe on tips and their replies in place. */
  async attachLikes(tips: Tip[], patronId?: string) {
    const tipById = new Map<number, Tip & WithLikes>();
    const replyById = new Map<number, TipReply & WithLikes>();

    for (const tip of tips) {
      const tipWithLikes = tip as Tip & WithLikes;
      tipWithLikes.likesCount = 0;
      tipWithLikes.likedByMe = false;
      tipById.set(tip.id, tipWithLikes);

      for (const reply of tip.tipReplies ?? []) {
        const replyWithLikes = reply as TipReply & WithLikes;
        replyWithLikes.likesCount = 0;
        replyWithLikes.likedByMe = false;
        replyById.set(reply.id, replyWithLikes);
      }
    }

    const tipIds = tips.map((t) => t.id);
    if (!tipIds.length) return;

    const counts = await this.tipLikeRepo
      .createQueryBuilder('like')
      .select('like.target_type', 'targetType')
      .addSelect('like.target_id', 'targetId')
      .addSelect('COUNT(*)', 'count')
      .where('like.tip_id IN (:...tipIds)', { tipIds })
      .groupBy('like.target_type')
      .addGroupBy('like.target_id')
      .getRawMany<{
        targetType: TipLikeTargetType;
        targetId: number;
        count: string;
      }>();

    for (const row of counts) {
      const targetId = Number(row.targetId);
      const likesCount = Number(row.count);
      if (row.targetType === TipLikeTargetType.TIP) {
        const tip = tipById.get(targetId);
        if (tip) tip.likesCount = likesCount;
      } else if (row.targetType === TipLikeTargetType.REPLY) {
        const reply = replyById.get(targetId);
        if (reply) reply.likesCount = likesCount;
      }
    }

    if (!patronId) return;

    const mine = await this.tipLikeRepo.find({
      where: {
        tip: { id: In(tipIds) },
        patron: { id: patronId },
      },
    });

    for (const like of mine) {
      if (like.targetType === TipLikeTargetType.TIP) {
        const tip = tipById.get(like.targetId);
        if (tip) tip.likedByMe = true;
      } else if (like.targetType === TipLikeTargetType.REPLY) {
        const reply = replyById.get(like.targetId);
        if (reply) reply.likedByMe = true;
      }
    }
  }

  private async toggle(params: {
    patron: PatronEntity;
    targetType: TipLikeTargetType;
    targetId: number;
    tipId: number;
  }) {
    const existing = await this.tipLikeRepo.findOne({
      where: {
        patron: { id: params.patron.id },
        targetType: params.targetType,
        targetId: params.targetId,
      },
    });

    let liked: boolean;
    if (existing) {
      await this.tipLikeRepo.remove(existing);
      liked = false;
    } else {
      const like = this.tipLikeRepo.create({
        patron: params.patron,
        targetType: params.targetType,
        targetId: params.targetId,
        tip: { id: params.tipId } as Tip,
      });
      await this.tipLikeRepo.save(like);
      liked = true;
    }

    const likesCount = await this.tipLikeRepo.count({
      where: {
        targetType: params.targetType,
        targetId: params.targetId,
      },
    });

    return { liked, likesCount };
  }

  private async assertActiveMembership(patronId: string, pageId: number) {
    const active = await this.patronMembershipsService.hasActiveMembership(
      patronId,
      pageId,
    );
    if (!active) {
      throw new ForbiddenException(
        'Active patron membership is required to like.',
      );
    }
  }
}
