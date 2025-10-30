import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../auth/services/auth.service';
import { RoleGuardService } from '../../../services/role-guard.service';
import { Subscription } from 'rxjs';
import { IUser } from '../../../../auth/interfaces/user.interface';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit, OnDestroy {
  currentUser: IUser | null = null;
  private subscription?: Subscription;

  constructor(
    private authService: AuthService,
    private roleGuardService: RoleGuardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscription = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  canCreateEquipment(): boolean {
    return this.roleGuardService.canCreateEquipment();
  }

  canAccessAdminPanel(): boolean {
    return this.roleGuardService.canAccessAdminPanel();
  }

  getCurrentUser(): IUser | null {
    return this.currentUser;
  }

  getUserDisplayName(): string {
    if (!this.currentUser) return 'Guest';
    return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
  }

  navigateToEquipment(): void {
    this.router.navigate(['/equipment']);
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }

  navigateToProfile(): void {
    this.router.navigate(['/profile']);
  }

  navigateToAdmin(): void {
    this.router.navigate(['/admin']);
  }

  navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth']);
  }
}
