import { api } from './client';
import type { User } from '../types';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const authApi = {
  register: (body: { email: string; name: string; password: string }) =>
    api.post<AuthTokens>('/auth/register', body),

  login: (body: { email: string; password: string }) =>
    api.post<AuthTokens>('/auth/login', body),

  me: () => api.get<User>('/users/me'),

  googleLoginUrl: () => '/api/v1/auth/google',
  linkedInLoginUrl: () => '/api/v1/auth/linkedin',
};
