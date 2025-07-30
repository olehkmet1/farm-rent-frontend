import { Injectable } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { UserRole, USER_ROLE_PERMISSIONS } from '../enums/user-roles.enum';

@Injectable({
  providedIn: 'root'
})
export class RoleGuardService {

  constructor(private authService: AuthService) {}

  /**
   * Check if the current user has a specific role
   */
  hasRole(role: UserRole): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.role === role;
  }

  /**
   * Check if the current user has any of the specified roles
   */
  hasAnyRole(roles: UserRole[]): boolean {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.role ? roles.includes(currentUser.role) : false;
  }

  /**
   * Check if the current user has a specific permission
   */
  hasPermission(permission: string): boolean {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return false;

    const userPermissions = USER_ROLE_PERMISSIONS[currentUser.role] || [];
    return userPermissions.includes(permission);
  }

  /**
   * Check if the current user has any of the specified permissions
   */
  hasAnyPermission(permissions: string[]): boolean {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return false;

    const userPermissions = USER_ROLE_PERMISSIONS[currentUser.role] || [];
    return permissions.some(permission => userPermissions.includes(permission));
  }

  /**
   * Check if the current user has all of the specified permissions
   */
  hasAllPermissions(permissions: string[]): boolean {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return false;

    const userPermissions = USER_ROLE_PERMISSIONS[currentUser.role] || [];
    return permissions.every(permission => userPermissions.includes(permission));
  }

  /**
   * Get the current user's role
   */
  getCurrentUserRole(): UserRole | null {
    const currentUser = this.authService.getCurrentUser();
    return currentUser?.role || null;
  }

  /**
   * Check if user is admin
   */
  isAdmin(): boolean {
    return this.hasRole(UserRole.ADMIN);
  }

  /**
   * Check if user is moderator or admin
   */
  isModeratorOrAdmin(): boolean {
    return this.hasAnyRole([UserRole.MODERATOR, UserRole.ADMIN]);
  }

  /**
   * Check if user is owner
   */
  isOwner(): boolean {
    return this.hasRole(UserRole.OWNER);
  }

  /**
   * Check if user is renter
   */
  isRenter(): boolean {
    return this.hasRole(UserRole.RENTER);
  }

  /**
   * Check if user can create equipment (owner, moderator, admin)
   */
  canCreateEquipment(): boolean {
    return this.hasAnyRole([UserRole.OWNER, UserRole.MODERATOR, UserRole.ADMIN]);
  }

  /**
   * Check if user can moderate content (moderator, admin)
   */
  canModerateContent(): boolean {
    return this.hasAnyRole([UserRole.MODERATOR, UserRole.ADMIN]);
  }

  /**
   * Check if user can access admin panel (admin only)
   */
  canAccessAdminPanel(): boolean {
    return this.hasRole(UserRole.ADMIN);
  }
} 