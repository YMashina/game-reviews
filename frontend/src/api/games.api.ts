import type {ReviewsFilters, ReviewsResponse} from "../../../shared/types/reviews.types";
import { API_BASE_URL } from './config';
import {Game} from "../../../shared/types/games.types";

export async function getGameById(
  apiId: number,
): Promise<Omit<Game, 'id'>> {
  const response = await fetch(
    `${API_BASE_URL}/games/${apiId}`,
    { cache: 'no-store' },
  );

  if (!response.ok) {
    throw new Error('Failed to fetch game');
  }

  return response.json();
}

export async function searchGames(
  query: string,
): Promise<Omit<Game, 'id'>[]> {
  const params = new URLSearchParams();
  params.append('query', query);
  const response = await fetch(
    `${API_BASE_URL}/games/search?${params}`,
    { cache: 'no-store' },
  );
  console.log(`${API_BASE_URL}/games/search?${params}`);
  if (!response.ok) {
    throw new Error('Failed to fetch games');
  }
  return response.json();
}