import { useAuth } from './use-auth';
import { hasPermission, hasAnyPermission, hasAllPermissions } from '@/lib/permissions';

export function usePermissions() {
  const { user } = useAuth();
  
  const checkPermission = (permission: string): boolean => {
    if (!user) return false;
    return hasPermission(user.role, permission);
  };
  
  const checkAnyPermission = (permissions: string[]): boolean => {
    if (!user) return false;
    return hasAnyPermission(user.role, permissions);
  };
  
  const checkAllPermissions = (permissions: string[]): boolean => {
    if (!user) return false;
    return hasAllPermissions(user.role, permissions);
  };
  
  return { 
    user, 
    hasPermission: checkPermission, 
    hasAnyPermission: checkAnyPermission, 
    hasAllPermissions: checkAllPermissions 
  };
}
