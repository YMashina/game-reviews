import { PrismaService } from '../prisma/prisma.service.js';
import { GamesService } from '../games/games.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import { ReviewsFilters } from './types/reviews.types.js';
export declare class ReviewsService {
    private readonly prisma;
    private readonly gamesService;
    constructor(prisma: PrismaService, gamesService: GamesService);
    createReview(authorId: number, dto: CreateReviewDto): Promise<{
        rating: number;
        text: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        authorId: number;
        gameId: number;
    }>;
    updateReview(reviewId: number, authorId: number, reviewDto: UpdateReviewDto): Promise<{
        rating: number;
        text: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        authorId: number;
        gameId: number;
    }>;
    deleteReview(reviewId: number, authorId: number): Promise<void>;
    getReviews(filters?: ReviewsFilters): Promise<{
        items: {
            game: {
                apiId: number;
                title: string;
                slug: string;
                coverUrl: string | null;
                released: string | null;
                description: string | null;
                id: number;
            };
            author: {
                id: number;
                username: string;
            };
            rating: number;
            text: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            authorId: number;
            gameId: number;
        }[];
        nextCursor: string | null;
    }>;
}
