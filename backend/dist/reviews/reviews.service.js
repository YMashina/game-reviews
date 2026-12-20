var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GamesService } from '../games/games.service.js';
import decodeCursorInfo from './helpers/decodeCursorInfo.js';
let ReviewsService = class ReviewsService {
    prisma;
    gamesService;
    constructor(prisma, gamesService) {
        this.prisma = prisma;
        this.gamesService = gamesService;
    }
    async createReview(authorId, dto) {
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
    async updateReview(reviewId, authorId, reviewDto) {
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
    async deleteReview(reviewId, authorId) {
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
    async getReviews(filters = {}) {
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
                game: filters.apiId !== undefined ? { apiId: filters.apiId } : undefined,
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
        const items = await Promise.all(reviewsOnPage.map(async (review) => {
            const gameInfo = await this.gamesService.getGameById(review.game.apiId);
            return { ...review, game: { ...review.game, ...gameInfo } };
        }));
        const lastReview = reviewsOnPage.at(-1);
        const nextCursor = hasMore && lastReview
            ? Buffer.from(JSON.stringify({
                createdAt: lastReview.createdAt,
                id: lastReview.id,
            })).toString('base64url')
            : null;
        return { items, nextCursor: nextCursor };
    }
};
ReviewsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        GamesService])
], ReviewsService);
export { ReviewsService };
//# sourceMappingURL=reviews.service.js.map