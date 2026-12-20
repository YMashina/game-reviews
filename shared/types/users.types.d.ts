export type Role = 'USER' | 'ADMIN';

export type UserType = {
  id: number
  username: string
  role: Role
}