import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './reviews.service.js';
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
}
