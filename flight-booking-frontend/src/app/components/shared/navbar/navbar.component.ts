import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { AuthResponse } from '../../../models/models';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <div class="brand-mark">SW</div>
        <span class="brand-name">SkyWings</span>
      </div>

      <div class="nav-links" [class.open]="menuOpen">
        <ng-container *ngIf="user?.role === 'ROLE_USER'">
          <a routerLink="/dashboard" routerLinkActive="active" id="nav-dashboard">Dashboard</a>
          <a routerLink="/flights" routerLinkActive="active" id="nav-flights">Search Flights</a>
          <a routerLink="/my-bookings" routerLinkActive="active" id="nav-bookings">My Bookings</a>
        </ng-container>
        <ng-container *ngIf="user?.role === 'ROLE_ADMIN'">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" id="nav-admin-dash">Dashboard</a>
          <a routerLink="/admin/flights" routerLinkActive="active" id="nav-admin-flights">Manage Flights</a>
          <a routerLink="/admin/bookings" routerLinkActive="active" id="nav-admin-bookings">Manage Bookings</a>
        </ng-container>
      </div>

      <div class="nav-right">
        <div class="user-pill" *ngIf="user">
          <div class="avatar">{{ getInitials() }}</div>
          <div class="user-details">
            <span class="user-name">{{ user.firstName }}</span>
            <span class="user-role">{{ getRoleLabel() }}</span>
          </div>
        </div>
        <button class="logout-btn" (click)="logout()" id="logout-btn">Logout</button>
        <button class="hamburger" (click)="toggleMenu()" id="hamburger-btn">
          <span class="material-icons">{{ menuOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky; top: 0; z-index: 200;
      display: flex; align-items: center;
      padding: 0 40px; height: 64px;
      background: rgba(8, 8, 20, 0.95);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid rgba(255,255,255,0.07);
    }

    .nav-brand {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none; flex-shrink: 0; margin-right: 32px;

      .brand-mark {
        width: 32px; height: 32px;
        background: linear-gradient(135deg, #6366f1, #4f46e5);
        border-radius: 8px;
        display: flex; align-items: center; justify-content: center;
        font-size: 11px; font-weight: 800; color: white; letter-spacing: 0.5px;
      }

      .brand-name {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 18px; font-weight: 700;
        color: #f1f5f9; letter-spacing: -0.3px;
      }
    }

    .nav-links {
      display: flex; align-items: center; gap: 2px; flex: 1;

      a {
        padding: 6px 14px; border-radius: 8px;
        color: #64748b; text-decoration: none;
        font-size: 14px; font-weight: 500;
        transition: all 0.15s; white-space: nowrap;

        &:hover { color: #f1f5f9; background: rgba(255,255,255,0.05); }
        &.active { color: #a5b4fc; background: rgba(99,102,241,0.1); font-weight: 600; }
      }
    }

    .nav-right {
      display: flex; align-items: center; gap: 12px; margin-left: auto;
    }

    .user-pill {
      display: flex; align-items: center; gap: 10px;
      padding: 4px 12px 4px 4px;
      border-radius: 99px;
      border: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.03);
    }

    .avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, #818cf8, #4f46e5);
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; color: white; flex-shrink: 0;
    }

    .user-details {
      display: flex; flex-direction: column; line-height: 1.2;
      .user-name { font-size: 13px; font-weight: 600; color: #e2e8f0; }
      .user-role { font-size: 10px; color: #6366f1; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    }

    .logout-btn {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px; color: #94a3b8;
      padding: 7px 14px; font-size: 13px; font-weight: 500;
      cursor: pointer; transition: all 0.15s; font-family: 'Inter', sans-serif;
      &:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.3); color: #f87171; }
    }

    .hamburger {
      display: none; background: none; border: none;
      color: #f1f5f9; cursor: pointer; padding: 4px;
    }

    @media (max-width: 960px) {
      .navbar { padding: 0 20px; }
      .user-details { display: none; }
    }

    @media (max-width: 700px) {
      .nav-links {
        display: none; position: fixed;
        top: 64px; left: 0; right: 0;
        background: rgba(8,8,20,0.98); backdrop-filter: blur(24px);
        border-bottom: 1px solid rgba(255,255,255,0.07);
        flex-direction: column; align-items: stretch;
        padding: 12px; gap: 4px;
        &.open { display: flex; }
        a { border-radius: 10px; padding: 10px 16px; }
      }
      .hamburger { display: block; }
    }
  `]
})
export class NavbarComponent implements OnInit {
  user: AuthResponse | null = null;
  menuOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.user$.subscribe((u: AuthResponse | null) => this.user = u);
  }

  getInitials(): string {
    if (!this.user) return 'U';
    return `${this.user.firstName[0]}${this.user.lastName?.[0] || ''}`.toUpperCase();
  }

  getRoleLabel(): string {
    return this.user?.role === 'ROLE_ADMIN' ? 'Administrator' : 'Passenger';
  }

  logout(): void { this.authService.logout(); }
  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
}
