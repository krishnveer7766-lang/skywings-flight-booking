import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <!-- Left: Branding panel -->
      <div class="auth-left">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>

        <div class="hero-content">
          <div class="logo">
            <div class="logo-icon-wrap"><span class="material-icons">flight</span></div>
            <span class="logo-text">SkyWings</span>
          </div>
          <h1>Your Journey<br><span class="gradient-text">Starts Here.</span></h1>
          <p>Seamless flight booking with real-time updates, smart seat management, and world-class service.</p>

          <div class="stats-row">
            <div class="stat"><span class="stat-num">8+</span><span class="stat-label">Routes</span></div>
            <div class="stat-div"></div>
            <div class="stat"><span class="stat-num">2</span><span class="stat-label">Roles</span></div>
            <div class="stat-div"></div>
            <div class="stat"><span class="stat-num">100%</span><span class="stat-label">Secure</span></div>
          </div>

          <div class="features">
            <div class="feature"><span class="material-icons">verified_user</span><span>JWT Secured Authentication</span></div>
            <div class="feature"><span class="material-icons">admin_panel_settings</span><span>Role-Based Access Control</span></div>
            <div class="feature"><span class="material-icons">bolt</span><span>Real-Time Seat Management</span></div>
          </div>
        </div>

        <div class="floating-planes">
          <span class="material-icons plane p1">flight</span>
          <span class="material-icons plane p2">flight</span>
          <span class="material-icons plane p3">airplanemode_active</span>
        </div>
      </div>

      <!-- Right: Form panel -->
      <div class="auth-right">
        <div class="auth-form-wrapper">
          <div class="form-header">
            <div class="form-icon"><span class="material-icons">login</span></div>
            <h2>Welcome Back</h2>
            <p>Sign in to your SkyWings account</p>
          </div>

          <div class="alert alert-error" *ngIf="error">
            <span class="material-icons">error_outline</span> {{ error }}
          </div>

          <!-- Demo credentials -->
          <div class="demo-creds">
            <div class="demo-label"><span class="material-icons" style="font-size:14px">bolt</span> Quick Fill Demo Credentials</div>
            <div class="demo-btns">
              <button type="button" class="demo-btn admin" (click)="fillAdmin()" id="fill-admin-btn">
                <span class="material-icons">admin_panel_settings</span>
                <div><strong>Admin</strong><small>admin&#64;skywings.com</small></div>
              </button>
              <button type="button" class="demo-btn user" (click)="fillUser()" id="fill-user-btn">
                <span class="material-icons">person</span>
                <div><strong>Passenger</strong><small>rajesh&#64;example.com</small></div>
              </button>
            </div>
          </div>

          <form (ngSubmit)="onLogin()" #loginForm="ngForm">
            <div class="form-group">
              <label for="email">Email Address</label>
              <div class="input-wrap">
                <span class="material-icons i-icon">email</span>
                <input type="email" id="email" class="form-control"
                  [(ngModel)]="email" name="email" required placeholder="you@example.com">
              </div>
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <div class="input-wrap">
                <span class="material-icons i-icon">lock</span>
                <input [type]="showPassword ? 'text' : 'password'" id="password" class="form-control"
                  [(ngModel)]="password" name="password" required placeholder="••••••••">
                <button type="button" class="eye-btn" (click)="showPassword=!showPassword">
                  <span class="material-icons">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-sign" [disabled]="loading" id="login-btn">
              <span class="spinner" *ngIf="loading"></span>
              <span class="material-icons" *ngIf="!loading">flight_takeoff</span>
              {{ loading ? 'Signing in...' : 'Sign In' }}
            </button>
          </form>

          <p class="switch-link">Don't have an account? <a routerLink="/register" id="goto-register">Create one free</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      display: flex;
      min-height: 100vh;
      overflow: hidden;
    }

    /* ── Left Panel ─────────────────────── */
    .auth-left {
      flex: 1;
      background: radial-gradient(ellipse 80% 80% at 0% 0%, rgba(99,102,241,0.25) 0%, transparent 60%),
                  radial-gradient(ellipse 60% 60% at 100% 100%, rgba(139,92,246,0.15) 0%, transparent 60%),
                  linear-gradient(160deg, #060614 0%, #0d0d24 50%, #080818 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 56px;
      position: relative;
      overflow: hidden;
    }

    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      pointer-events: none;
      animation: float 6s ease-in-out infinite;
    }
    .orb-1 { width: 320px; height: 320px; background: rgba(99,102,241,0.18); top: -80px; left: -80px; }
    .orb-2 { width: 200px; height: 200px; background: rgba(139,92,246,0.12); bottom: 80px; right: 20px; animation-delay: 2s; }
    .orb-3 { width: 150px; height: 150px; background: rgba(16,185,129,0.08); top: 50%; left: 30%; animation-delay: 4s; }
    @keyframes float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-20px); }
    }

    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 440px;
      animation: fadeInUp 0.9s ease;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 40px;
    }
    .logo-icon-wrap {
      width: 52px; height: 52px;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 8px 24px rgba(99,102,241,0.4);
      .material-icons { color: white; font-size: 28px; }
    }
    .logo-text {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 28px; font-weight: 800;
      background: linear-gradient(135deg, #f1f5f9, #818cf8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }

    h1 {
      font-size: 48px; font-weight: 800; line-height: 1.15;
      color: #f1f5f9; margin-bottom: 20px;
    }
    .gradient-text {
      background: linear-gradient(135deg, #818cf8, #a78bfa, #c084fc);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }

    .hero-content p {
      font-size: 16px; color: #94a3b8; line-height: 1.75; margin-bottom: 36px;
    }

    .stats-row {
      display: flex; align-items: center; gap: 24px;
      margin-bottom: 36px; padding: 20px 24px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px; backdrop-filter: blur(20px);
    }
    .stat {
      display: flex; flex-direction: column; align-items: center; gap: 2px;
      .stat-num { font-size: 22px; font-weight: 800; color: #a5b4fc; font-family: 'Space Grotesk', sans-serif; }
      .stat-label { font-size: 11px; color: #64748b; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px; }
    }
    .stat-div { width: 1px; height: 32px; background: rgba(255,255,255,0.1); }

    .features {
      display: flex; flex-direction: column; gap: 14px;
      .feature {
        display: flex; align-items: center; gap: 12px;
        font-size: 14px; color: #94a3b8; font-weight: 500;
        .material-icons { color: #6366f1; font-size: 20px; flex-shrink: 0; }
      }
    }

    .floating-planes {
      position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1;
      .plane {
        position: absolute; color: rgba(99,102,241,0.12);
        animation: floatP 8s ease-in-out infinite;
        transform: rotate(45deg);
      }
      .p1 { font-size: 56px; top: 15%; right: 10%; animation-delay: 0s; }
      .p2 { font-size: 28px; bottom: 20%; right: 22%; animation-delay: 2.5s; }
      .p3 { font-size: 38px; top: 55%; right: 5%; animation-delay: 5s; }
    }
    @keyframes floatP {
      0%,100% { transform: rotate(45deg) translateY(0); }
      50%      { transform: rotate(45deg) translateY(-18px); }
    }

    /* ── Right Panel ────────────────────── */
    .auth-right {
      width: 520px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 48px 56px;
      background: rgba(6,6,20,0.95);
      border-left: 1px solid rgba(255,255,255,0.07);
      backdrop-filter: blur(40px);
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0; height: 1px;
        background: linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent);
      }
    }

    .auth-form-wrapper {
      width: 100%; max-width: 400px;
      animation: fadeInUp 0.7s ease;
    }

    .form-header {
      text-align: center;
      margin-bottom: 32px;

      .form-icon {
        width: 56px; height: 56px;
        background: linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.05));
        border: 1px solid rgba(99,102,241,0.3);
        border-radius: 16px;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 20px;
        .material-icons { color: #818cf8; font-size: 26px; }
      }

      h2 { font-size: 26px; font-weight: 800; margin-bottom: 6px; }
      p  { color: #64748b; font-size: 14px; }
    }

    .demo-creds {
      margin-bottom: 28px;
      background: rgba(99,102,241,0.06);
      border: 1px dashed rgba(99,102,241,0.25);
      border-radius: 14px;
      padding: 14px;

      .demo-label {
        display: flex; align-items: center; gap: 6px;
        font-size: 11px; font-weight: 600; text-transform: uppercase;
        letter-spacing: 0.8px; color: #6366f1; margin-bottom: 10px;
      }
      .demo-btns { display: flex; gap: 8px; }
      .demo-btn {
        flex: 1; display: flex; align-items: center; gap: 10px;
        padding: 10px 12px; border-radius: 10px;
        cursor: pointer; transition: all 0.2s;
        border: 1px solid transparent; text-align: left;
        background: rgba(255,255,255,0.04);

        .material-icons { font-size: 22px; flex-shrink: 0; }
        strong { display: block; font-size: 12px; color: #f1f5f9; font-weight: 600; }
        small  { display: block; font-size: 10px; color: #64748b; font-family: monospace; }

        &.admin {
          border-color: rgba(239,68,68,0.2);
          .material-icons { color: #f87171; }
          &:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.4); transform: translateY(-2px); }
        }
        &.user {
          border-color: rgba(99,102,241,0.2);
          .material-icons { color: #818cf8; }
          &:hover { background: rgba(99,102,241,0.1); border-color: rgba(99,102,241,0.4); transform: translateY(-2px); }
        }
      }
    }

    .input-wrap {
      position: relative;
      .i-icon {
        position: absolute; left: 14px; top: 50%;
        transform: translateY(-50%); color: #475569;
        font-size: 18px; pointer-events: none;
      }
      .form-control { padding-left: 44px; }
      .eye-btn {
        position: absolute; right: 12px; top: 50%;
        transform: translateY(-50%); background: none; border: none;
        color: #475569; cursor: pointer; display: flex;
        padding: 2px; transition: color 0.15s;
        &:hover { color: #94a3b8; }
        .material-icons { font-size: 18px; }
      }
    }

    .btn-sign {
      width: 100%; justify-content: center;
      padding: 14px 24px; font-size: 15px; font-weight: 700;
      border-radius: 12px; margin-top: 4px;
      background: linear-gradient(135deg, #6366f1, #4f46e5, #7c3aed);
      background-size: 200% 200%;
      box-shadow: 0 8px 32px rgba(99,102,241,0.45), inset 0 1px 0 rgba(255,255,255,0.15);
      transition: all 0.3s;
      &:hover:not(:disabled) {
        transform: translateY(-3px);
        box-shadow: 0 16px 48px rgba(99,102,241,0.6);
      }
    }

    .switch-link {
      text-align: center; margin-top: 20px;
      font-size: 13px; color: #475569;
      a { color: #818cf8; font-weight: 600; margin-left: 4px; &:hover { color: #a5b4fc; } }
    }

    @media (max-width: 960px) { .auth-left { display: none; } }
    @media (max-width: 520px) { .auth-right { width: 100%; padding: 32px 24px; } }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) {}

  fillAdmin(): void { this.email = 'admin@skywings.com'; this.password = 'admin123'; }
  fillUser(): void  { this.email = 'rajesh@example.com'; this.password = 'user123'; }

  onLogin(): void {
    if (!this.email || !this.password) return;
    this.loading = true;
    this.error = '';
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.role === 'ROLE_ADMIN') this.router.navigate(['/admin']);
        else this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
