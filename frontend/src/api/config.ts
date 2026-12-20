export const API_BASE_URL =
  typeof window === 'undefined'
    ? 'http://localhost:3001/api'
    : '/api';