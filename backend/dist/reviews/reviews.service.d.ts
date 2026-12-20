import { PrismaService } from '../prisma/prisma.service.js';
import { GamesService } from '../games/games.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import { ReviewsFilters } from './types/reviews.types.js';
import type { ReviewInfo } from '../../../shared/types/reviews.types.d.ts';
export declare class ReviewsService {
    private readonly prisma;
    private readonly gamesService;
    constructor(prisma: PrismaService, gamesService: GamesService);
    createReview(authorId: number, dto: CreateReviewDto): Promise<{
        id: number;
        authorId: number;
        rating: number;
        text: string;
        gameId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateReview(reviewId: number, authorId: number, reviewDto: UpdateReviewDto): Promise<{
        id: number;
        authorId: number;
        rating: number;
        text: string;
        gameId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    deleteReview(reviewId: number, authorId: number): Promise<void>;
    getReviews(filters?: ReviewsFilters): Promise<{
        items: ReviewInfo[];
        nextCursor: string | null;
    }>;
}
