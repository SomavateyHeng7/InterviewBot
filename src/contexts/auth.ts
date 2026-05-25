import { create } from 'zustand';
import { setTokens, clearTokens, loadTokensFromStorage } from '../lib/client';
import { authApi } from '../lib/auth';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loadUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (email, password) => {
    const tokens = await authApi.login({ email, password });
    setTokens(tokens.accessToken, tokens.refreshToken);
    const user = await authApi.me();
    set({ user, isAuthenticated: true });
  },

  register: async (name, email, password) => {
    const tokens = await authApi.register({ name, email, password });
    setTokens(tokens.accessToken, tokens.refreshToken);
    const user = await authApi.me();
    set({ user, isAuthenticated: true });
  },

  loadUser: async () => {
    loadTokensFromStorage();
    try {
      const user = await authApi.me();
      set({ user, isAuthenticated: true, isLoading: false });
    } catch {
      clearTokens();
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  logout: () => {
    clearTokens();
    set({ user: null, isAuthenticated: false });
  },
}));
