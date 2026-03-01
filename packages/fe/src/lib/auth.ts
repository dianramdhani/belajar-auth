import api from './axios';
import { mockApi } from './mock-api';
import type { LoginCredentials, RegisterData, AuthResponse, User } from '@/types';

// Check if we should use mock API (when real backend is not available)
const useMock = !import.meta.env.VITE_USE_REAL_API || import.meta.env.VITE_USE_REAL_API === 'false';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  if (useMock) {
    return mockApi.auth.login(credentials);
  }
  
  const response = await api.post<AuthResponse>('/auth/login', credentials);
  return response.data;
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  if (useMock) {
    return mockApi.auth.register(data);
  }
  
  const response = await api.post<AuthResponse>('/auth/register', data);
  return response.data;
}

export async function logout(): Promise<void> {
  if (useMock) {
    return mockApi.auth.logout();
  }
  
  try {
    await api.post('/auth/logout');
  } catch {
    // Ignore errors on logout
  } finally {
    localStorage.removeItem('auth_token');
  }
}

export async function getCurrentUser(): Promise<User | null> {
  if (useMock) {
    const token = localStorage.getItem('auth_token');
    if (!token) return null;
    return mockApi.auth.getCurrentUser(token);
  }
  
  try {
    const response = await api.get<User>('/auth/me');
    return response.data;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  return localStorage.getItem('auth_token');
}

export function setToken(token: string): void {
  localStorage.setItem('auth_token', token);
}

export function removeToken(): void {
  localStorage.removeItem('auth_token');
}
