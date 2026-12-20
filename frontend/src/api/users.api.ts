import { API_BASE_URL } from './config';
import {UserType} from "../../../shared/types/users.types";

export async function getUserById(
  userId: number,
): Promise<UserType | null>{
  const response = await fetch(
    `${API_BASE_URL}/users/${userId}`,
    { cache: 'no-store' },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }

  return response.json();
}