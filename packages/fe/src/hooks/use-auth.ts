import { authStore } from '@/store/auth-store';

export function useAuth() {
  const { user, isAuthenticated, isLoading, logout, updateUser, setUser, setLoading, setAuth } = authStore();
  
  return {
    user,
    isAuthenticated,
    isLoading,
    logout,
    updateUser,
    setUser,
    setLoading,
    setAuth,
  };
}
