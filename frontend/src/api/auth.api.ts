import {AuthUser, LoginData, RegisterData, UserType} from "../../../shared/types/users.types";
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

export async function register(
  data: RegisterData,
): Promise<UserType> {
  const response = await fetch(
    `${API_BASE_URL}/auth/register`,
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
    throw new Error('Register failed');
  }

  return response.json();
}