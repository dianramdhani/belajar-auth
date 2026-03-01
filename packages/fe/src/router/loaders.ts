import { redirect } from 'react-router';
import { getCurrentUser } from '@/lib/auth';
import { Role as RoleType } from '@/types';
import type { Role } from '@/types';

/**
 * Check if user is authenticated, redirect to login if not
 */
export async function requireAuth() {
  const token = localStorage.getItem('auth_token');
  
  if (!token) {
    throw redirect('/login');
  }
  
  // Verify token is still valid
  const user = await getCurrentUser();
  if (!user) {
    localStorage.removeItem('auth_token');
    throw redirect('/login');
  }
  
  return user;
}

/**
 * Check if user has required role
 */
export function requireRole(allowedRoles: Role[]) {
  return async () => {
    const user = await requireAuth();
    
    if (!allowedRoles.includes(user.role)) {
      throw redirect('/unauthorized');
    }
    
    return user;
  };
}

/**
 * Redirect authenticated users away from public pages
 */
export async function publicLoader() {
  const token = localStorage.getItem('auth_token');
  
  if (token) {
    const user = await getCurrentUser();
    if (user) {
      // Redirect to appropriate dashboard
      switch (user.role) {
        case RoleType.READER:
          throw redirect('/dashboard/reader');
        case RoleType.JOURNALIST:
          throw redirect('/dashboard/journalist');
        case RoleType.EDITOR:
          throw redirect('/dashboard/editor');
        default:
          throw redirect('/');
      }
    }
  }
  
  return null;
}
