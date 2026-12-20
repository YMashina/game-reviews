export type Role = 'USER' | 'ADMIN';

export type UserType = {
  id: number
  username: string
  role: Role
}

export type LoginData = {
  email: string
  password: string
}

export type RegisterData = {
  email: string
  password: string
  username: string
}

export type AuthUser = {
  id: number
  email: string
  username: string
  role: Role
}