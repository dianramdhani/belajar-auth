import { create } from 'zustand';
import type { User } from '@/types';
import { setToken, removeToken } from '@/lib/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

export const authStore = create<AuthState>((set) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null,
  isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('auth_token') : false,
  isLoading: false,
  
  setAuth: (user, token) => {
    setToken(token);
    set({ user, token, isAuthenticated: true });
  },
  
  logout: () => {
    removeToken();
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  updateUser: (userData) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null,
    }));
  },
  
  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },
  
  setLoading: (loading) => {
    set({ isLoading: loading });
  },
}));
