export const API_BASE_URL =
  typeof window === 'undefined'
    ? `${process.env.API_ORIGIN ?? 'http://localhost:3001'}/api`
    : '/api';