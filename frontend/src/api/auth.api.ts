import {AuthUser, LoginData} from "../../../shared/types/users.types";
import {API_BASE_URL} from "@/api/config";

export async function login(
  data: LoginData,
): Promise<AuthUser> {
  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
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
    throw new Error('Login failed');
  }

  return response.json();
}