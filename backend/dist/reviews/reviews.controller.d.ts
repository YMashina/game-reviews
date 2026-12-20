import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    createReview(dto: CreateReviewDto, req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        rating: number;
        text: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        authorId: number;
        gameId: number;
    }>;
    updateReview(reviewId: number, dto: UpdateReviewDto, req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        rating: number;
        text: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        authorId: number;
        gameId: number;
    }>;
    deleteReview(reviewId: number, req: Request & {
        user: {
            id: number;
        };
    }): Promise<void>;
}
