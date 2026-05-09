import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-left">
        <div class="hero-content">
          <div class="logo-area">
            <span class="material-icons logo-icon">flight</span>
            <h1>SkyWings</h1>
          </div>
          <h2>Join Millions of Travelers</h2>
          <p>Create your free account and unlock access to hundreds of flights, exclusive deals, and seamless booking management.</p>
          <div class="perks">
            <div class="perk"><span class="material-icons">local_offer</span> Best Price Guarantee</div>
            <div class="perk"><span class="material-icons">swap_horiz</span> Free Cancellation</div>
            <div class="perk"><span class="material-icons">emoji_events</span> Loyalty Rewards</div>
            <div class="perk"><span class="material-icons">security</span> Secure & Encrypted</div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-form-wrapper">
          <div class="form-header">
            <h2>Create Account</h2>
            <p>Fill in your details to get started</p>
          </div>

          <div class="alert alert-error" *ngIf="error">
            <span class="material-icons">error_outline</span> {{ error }}
          </div>
          <div class="alert alert-success" *ngIf="success">
            <span class="material-icons">check_circle</span> {{ success }}
          </div>

          <form (ngSubmit)="onRegister()" #regForm="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input type="text" id="firstName" class="form-control"
                  [(ngModel)]="model.firstName" name="firstName" required placeholder="John">
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input type="text" id="lastName" class="form-control"
                  [(ngModel)]="model.lastName" name="lastName" required placeholder="Doe">
              </div>
            </div>

            <div class="form-group">
              <label for="regEmail">Email Address</label>
              <div class="input-icon-wrap">
                <span class="material-icons input-icon">email</span>
                <input type="email" id="regEmail" class="form-control with-icon"
                  [(ngModel)]="model.email" name="email" required placeholder="you@example.com">
              </div>
            </div>

            <div class="form-group">
              <label for="regPhone">Phone Number</label>
              <div class="input-icon-wrap">
                <span class="material-icons input-icon">phone</span>
                <input type="tel" id="regPhone" class="form-control with-icon"
                  [(ngModel)]="model.phone" name="phone" required placeholder="+91-9876543210">
              </div>
            </div>

            <div class="form-group">
              <label for="passport">Passport Number</label>
              <div class="input-icon-wrap">
                <span class="material-icons input-icon">badge</span>
                <input type="text" id="passport" class="form-control with-icon"
                  [(ngModel)]="model.passportNumber" name="passportNumber" required placeholder="IND123456">
              </div>
            </div>

            <div class="form-group">
              <label for="regPassword">Password</label>
              <div class="input-icon-wrap">
                <span class="material-icons input-icon">lock</span>
                <input [type]="showPassword ? 'text' : 'password'" id="regPassword" class="form-control with-icon"
                  [(ngModel)]="model.password" name="password" required placeholder="Min 6 characters">
                <button type="button" class="toggle-pass" (click)="showPassword = !showPassword">
                  <span class="material-icons">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-full" [disabled]="loading" id="register-btn">
              <span class="spinner" *ngIf="loading"></span>
              <span class="material-icons" *ngIf="!loading">person_add</span>
              {{ loading ? 'Creating account...' : 'Create Account' }}
            </button>
          </form>

          <p class="auth-switch">
            Already have an account?
            <a routerLink="/login" id="goto-login">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      min-height: 100vh;
    }

    .auth-left {
      flex: 1;
      background: linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 70%, #0d0d2b 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 48px;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: -100px;
        left: -100px;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%);
        border-radius: 50%;
      }
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 420px;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 32px;

      .logo-icon { font-size: 40px; color: #6366f1; }
      h1 {
        font-size: 32px; font-weight: 800;
        background: linear-gradient(135deg, #f1f5f9 0%, #818cf8 100%);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
      }
    }

    .hero-content h2 { font-size: 36px; font-weight: 700; margin-bottom: 16px; line-height: 1.2; }
    .hero-content p { font-size: 16px; color: #94a3b8; line-height: 1.7; margin-bottom: 32px; }

    .perks {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;

      .perk {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #94a3b8;
        font-size: 14px;

        .material-icons { color: #10b981; font-size: 18px; }
      }
    }

    .auth-right {
      width: 500px;
      background: #1a1a2e;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 48px;
      border-left: 1px solid rgba(255,255,255,0.08);
      overflow-y: auto;
    }

    .auth-form-wrapper {
      width: 100%;
      max-width: 400px;
      animation: fadeInUp 0.6s ease;
    }

    .form-header {
      margin-bottom: 28px;
      h2 { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
      p { color: #94a3b8; font-size: 14px; }
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .input-icon-wrap {
      position: relative;
      .input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #64748b; font-size: 18px; pointer-events: none; }
      .with-icon { padding-left: 44px; }
      .toggle-pass { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #64748b; cursor: pointer; padding: 2px; display: flex; .material-icons { font-size: 18px; } }
    }

    .btn-full { width: 100%; justify-content: center; padding: 14px; font-size: 15px; }

    .auth-switch {
      text-align: center;
      margin-top: 20px;
      font-size: 14px;
      color: #64748b;
      a { color: #818cf8; font-weight: 500; margin-left: 4px; }
    }

    @media (max-width: 900px) {
      .auth-left { display: none; }
      .auth-right { width: 100%; border: none; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class RegisterComponent {
  model = {
    firstName: '', lastName: '', email: '',
    password: '', phone: '', passportNumber: ''
  };
  loading = false;
  error = '';
  success = '';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister(): void {
    this.loading = true;
    this.error = '';
    this.authService.register(this.model).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Registration failed.';
      }
    });
  }
}
