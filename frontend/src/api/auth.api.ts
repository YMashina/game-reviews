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

export async function getMe(): Promise<AuthUser | null> {
  const response = await fetch(
    `${API_BASE_URL}/auth/me`,
    { cache: 'no-store', credentials: "include" },
  );

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Get current user failed');
  }

  return response.json();
}

export async function logout(): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/auth/logout`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    }
  );


  if (!response.ok) {
    throw new Error('Failed to logout');
  }
}