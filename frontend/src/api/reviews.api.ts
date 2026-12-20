import type {CreateReviewData, ReviewsFilters, ReviewsResponse, ReviewType} from "../../../shared/types/reviews.types";
import { API_BASE_URL } from './config';

export async function getReviews(
  filters: ReviewsFilters = {},
): Promise<ReviewsResponse> {
  const params = new URLSearchParams();
  if (filters.apiId !== undefined) {
    params.append('apiId', filters.apiId.toString());
  }
  if (filters.authorId !== undefined) {
    params.append('authorId', filters.authorId.toString());
  }
  if (filters.limit !== undefined) {
    params.append('limit', filters.limit.toString());
  }
  if (filters.cursor !== undefined) {
    params.append('cursor', filters.cursor.toString());
  }
  const response = await fetch(
    `${API_BASE_URL}/reviews?${params}`,
    { cache: 'no-store' },
  );

  if (!response.ok) {
    throw new Error('Failed to fetch reviews');
  }

  return response.json();
}

export async function createReview(
  data: CreateReviewData,
): Promise<ReviewType> {
  const response = await fetch(
    `${API_BASE_URL}/reviews`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error('Create review failed');
  }

  return response.json();
}