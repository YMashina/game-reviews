import type {Game} from "./games.types";

export type ReviewType = {
  id: number
  authorId: number
  rating: number
  text: string
  gameId: number
  createdAt: string
  updatedAt: string
}
export type ReviewInfo = ReviewType & {
  game: Game
  author: {
    id: number
    username: string
  }
}

export type ReviewsResponse = {
  items: ReviewInfo[];
  nextCursor: string;
}

export type ReviewsFilters = {
  authorId?: number;
  apiId?: number;
  limit?: number;
  cursor?: string;
};

export type CreateReviewData = {
  apiId: number
  rating: number
  text: string
}

export type UpdateReviewData = {
  rating?: number;
  text?: string;
};