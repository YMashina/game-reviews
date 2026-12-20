import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GamesService } from '../games/games.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import { ReviewsFilters } from './types/reviews.types.js';
import decodeCursorInfo from './helpers/decodeCursorInfo.js';
import type { ReviewInfo } from '../../../shared/types/reviews.types.d.ts';

@Injectable()
export class ReviewsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gamesService: GamesService,
  ) {}
  async createReview(authorId: number, dto: CreateReviewDto) {
    await this.gamesService.getGameById(dto.apiId);

    const gamePrisma = await this.prisma.game.upsert({
      where: { apiId: dto.apiId },
      update: {},
      create: { apiId: dto.apiId },
    });
    const existingReview = await this.prisma.review.findFirst({
      where: { authorId, gameId: gamePrisma.id },
    });
    if (existingReview) {
      throw new ConflictException('Cannot create review.');
    }
    const createdReview = await this.prisma.review.create({
      data: {
        authorId,
        gameId: gamePrisma.id,
        rating: dto.rating,
        text: dto.text,
      },
    });
    return createdReview;
  }
  async updateReview(
    reviewId: number,
    authorId: number,
    reviewDto: UpdateReviewDto,
  ) {
    const existingReview = await this.prisma.review.findUnique({
      where: { id: reviewId, authorId },
    });
    if (!existingReview) {
      throw new NotFoundException();
    }
    const updatedReview = await this.prisma.review.update({
      where: { id: reviewId, authorId },
      data: {
        rating: reviewDto.rating,
        text: reviewDto.text,
      },
    });
    return updatedReview;
  }

  async deleteReview(reviewId: number, authorId: number) {
    const existingReview = await this.prisma.review.findUnique({
      where: { id: reviewId, authorId },
    });
    if (!existingReview) {
      throw new NotFoundException();
    }
    await this.prisma.review.delete({
      where: { id: reviewId, authorId },
    });
  }

  async getReviews(
    filters: ReviewsFilters = {},
  ) {
    const limit = filters.limit ?? 10;
    if (!Number.isInteger(limit) || limit < 1 || limit > 30) {
      throw new BadRequestException('Invalid limit. Must be a number between 1 and 30.');
    }

    const cursorData = decodeCursorInfo(filters);

    const latestReviews = await this.prisma.review.findMany({
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
        game: true,
      },
      where: {
        authorId: filters.authorId,
        game:
          filters.apiId !== undefined ? { apiId: filters.apiId } : undefined,
        OR: cursorData
          ? [
              { createdAt: { lt: cursorData.createdAt } },
              {
                createdAt: cursorData.createdAt,
                id: { lt: cursorData.id },
              },
            ]
          : undefined,
      },
    });
    const hasMore = latestReviews.length > limit;
    const reviewsOnPage = latestReviews.slice(0, limit);
    const items: ReviewInfo[] = await Promise.all(
      reviewsOnPage.map(async (review) => {
        const gameInfo = await this.gamesService.getGameById(review.game.apiId);
        return {
          ...review,
          game: { ...review.game, ...gameInfo },
          createdAt: review.createdAt.toISOString(),
          updatedAt: review.updatedAt.toISOString(),
        };
      }),
    );
    const lastReview = reviewsOnPage.at(-1);
    const nextCursor =
      hasMore && lastReview
        ? Buffer.from(
            JSON.stringify({
              createdAt: lastReview.createdAt,
              id: lastReview.id,
            }),
          ).toString('base64url')
        : null;
    return { items, nextCursor: nextCursor };
  }
}
