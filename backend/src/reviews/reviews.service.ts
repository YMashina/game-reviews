import {
  ConflictException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GamesService } from '../games/games.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { GameDetails } from '../games/games.types.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';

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

  async deleteReview(
    reviewId: number,
    authorId: number,
  ) {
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
}
