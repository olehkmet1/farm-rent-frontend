import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { RoleGuardService } from '../modules/shared/services/role-guard.service';
import { UserRole } from '../modules/shared/enums/user-roles.enum';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private roleGuardService: RoleGuardService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Get required roles from route data
    const requiredRoles = route.data['roles'] as UserRole[];
    const requiredPermissions = route.data['permissions'] as string[];

    // Check if user has required roles
    if (requiredRoles && requiredRoles.length > 0) {
      if (!this.roleGuardService.hasAnyRole(requiredRoles)) {
        this.router.navigate(['/auth']);
        return false;
      }
    }

    // Check if user has required permissions
    if (requiredPermissions && requiredPermissions.length > 0) {
      if (!this.roleGuardService.hasAnyPermission(requiredPermissions)) {
        this.router.navigate(['/auth']);
        return false;
      }
    }

    return true;
  }
} 