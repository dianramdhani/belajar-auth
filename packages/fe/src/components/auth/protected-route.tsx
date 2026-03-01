import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { Role } from '@/types';
import { MainLayout } from '@/components/layout/main-layout';

interface ProtectedRouteProps {
  allowedRoles?: Role[];
  children?: ReactNode;
}

/**
 * ProtectedRoute component for role-based access control
 * - Redirects to login if not authenticated
 * - Redirects to unauthorized page if role not allowed
 */
export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if user role is allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return (
    <MainLayout>
      {children ? children : <Outlet />}
    </MainLayout>
  );
}

/**
 * PublicRoute - only for non-authenticated users
 * Redirects to dashboard if already logged in
 */
export function PublicRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}
