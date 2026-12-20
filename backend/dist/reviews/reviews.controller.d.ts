import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import type { Request } from 'express';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    createReview(dto: CreateReviewDto, req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        id: number;
        authorId: number;
        rating: number;
        text: string;
        gameId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateReview(reviewId: number, dto: UpdateReviewDto, req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        id: number;
        authorId: number;
        rating: number;
        text: string;
        gameId: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    deleteReview(reviewId: number, req: Request & {
        user: {
            id: number;
        };
    }): Promise<void>;
    getReviews(authorId?: number, apiId?: number, limit?: number, cursor?: string): Promise<{
        items: import("../../../shared/types/reviews.types.js").ReviewInfo[];
        nextCursor: string | null;
    }>;
}
