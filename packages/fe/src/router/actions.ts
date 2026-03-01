import type { ActionFunction } from 'react-router';
import { redirect } from 'react-router';
import { login, register, logout } from '@/lib/auth';
import { authStore } from '@/store/auth-store';
import { Role as RoleType } from '@/types';
import type { Role } from '@/types';

/**
 * Handle login form submission
 */
export const loginAction: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required' };
  }

  try {
    const response = await login({ email, password });
    authStore.getState().setAuth(response.user, response.token);

    // Redirect based on role
    switch (response.user.role) {
      case RoleType.READER:
        return redirect('/dashboard/reader');
      case RoleType.JOURNALIST:
        return redirect('/dashboard/journalist');
      case RoleType.EDITOR:
        return redirect('/dashboard/editor');
      default:
        return redirect('/');
    }
  } catch (error: unknown) {
    const err = error as { response?: { data?: { message?: string } } };
    return { error: err.response?.data?.message || 'Login failed' };
  }
};

/**
 * Handle register form submission
 */
export const registerAction: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;
  const role = formData.get('role') as Role;

  if (!email || !password || !name || !role) {
    return { error: 'All fields are required' };
  }

  try {
    const response = await register({ email, password, name, role });
    authStore.getState().setAuth(response.user, response.token);

    switch (response.user.role) {
      case RoleType.READER:
        return redirect('/dashboard/reader');
      case RoleType.JOURNALIST:
        return redirect('/dashboard/journalist');
      case RoleType.EDITOR:
        return redirect('/dashboard/editor');
      default:
        return redirect('/');
    }
  } catch (error: unknown) {
    const err = error as { response?: { data?: { message?: string } } };
    return { error: err.response?.data?.message || 'Registration failed' };
  }
};

/**
 * Handle logout
 */
export const logoutAction: ActionFunction = async () => {
  await logout();
  authStore.getState().logout();
  return redirect('/');
};
