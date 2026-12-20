import { ReviewsFilters } from '../types/reviews.types.js';
declare const decodeCursorInfo: (filters: ReviewsFilters) => {
    createdAt: Date;
    id: number;
} | undefined;
export default decodeCursorInfo;
