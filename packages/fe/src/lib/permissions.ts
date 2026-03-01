import type { Role } from '@/types';
import { PERMISSIONS } from '@/types';

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: Role, permission: string): boolean {
  return PERMISSIONS[role]?.includes(permission) ?? false;
}

/**
 * Check if a role has any of the specified permissions
 */
export function hasAnyPermission(role: Role, permissions: string[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

/**
 * Check if a role has all of the specified permissions
 */
export function hasAllPermissions(role: Role, permissions: string[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: Role): string[] {
  return PERMISSIONS[role] ?? [];
}

/**
 * Check if user can edit an article based on role and ownership
 */
export function canEditArticle(role: Role, isAuthor: boolean): boolean {
  if (isAuthor) {
    return hasPermission(role, 'edit:own_article');
  }
  return hasPermission(role, 'edit:any_article');
}

/**
 * Check if user can delete an article based on role and ownership
 */
export function canDeleteArticle(role: Role, isAuthor: boolean): boolean {
  if (isAuthor) {
    return hasPermission(role, 'delete:own_article');
  }
  return hasPermission(role, 'delete:any_article');
}
