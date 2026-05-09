import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { AuthService } from '../../../services/auth.service';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>

    <div class="dash-wrap">

      <!-- Greeting -->
      <div class="greeting-row">
        <div>
          <div class="greeting-title">Good day, {{ user?.firstName }}</div>
          <div class="greeting-sub">Here's your travel summary</div>
        </div>
        <a routerLink="/flights" class="cta-btn" id="btn-search-flights">Search Flights</a>
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="scard">
          <div class="scard-num">{{ bookings.length }}</div>
          <div class="scard-label">Total Bookings</div>
          <div class="scard-bar" style="background: linear-gradient(90deg,#6366f1,#4f46e5)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#fbbf24">{{ pendingCount }}</div>
          <div class="scard-label">Pending Approval</div>
          <div class="scard-bar" style="background: linear-gradient(90deg,#f59e0b,#d97706)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#34d399">{{ approvedCount }}</div>
          <div class="scard-label">Approved</div>
          <div class="scard-bar" style="background: linear-gradient(90deg,#10b981,#059669)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#f87171">{{ rejectedCount }}</div>
          <div class="scard-label">Rejected</div>
          <div class="scard-bar" style="background: linear-gradient(90deg,#ef4444,#dc2626)"></div>
        </div>
      </div>

      <!-- Quick links -->
      <div class="quick-row">
        <a routerLink="/flights" class="qcard" id="btn-browse">
          <div class="qcard-left">
            <div class="qcard-title">Search Flights</div>
            <div class="qcard-sub">Browse all available routes and book instantly</div>
          </div>
          <div class="qcard-arrow">→</div>
        </a>
        <a routerLink="/my-bookings" class="qcard" id="btn-my-bookings">
          <div class="qcard-left">
            <div class="qcard-title">My Bookings</div>
            <div class="qcard-sub">View and manage your reservations</div>
          </div>
          <div class="qcard-arrow">→</div>
        </a>
      </div>

      <!-- Recent Bookings -->
      <div class="section-block">
        <div class="sb-head">
          <span class="sb-title">Recent Bookings</span>
          <a routerLink="/my-bookings" class="sb-link">View all</a>
        </div>

        <div class="bk-table-wrap" *ngIf="bookings.length > 0; else empty">
          <table class="bk-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of bookings.slice(0, 5)">
                <td><span class="ref-code">{{ b.bookingReference }}</span></td>
                <td>{{ b.flightNumber }} &middot; {{ b.airline }}</td>
                <td class="route-cell">{{ b.origin }} → {{ b.destination }}</td>
                <td>{{ b.departureTime | date:'dd MMM yyyy' }}</td>
                <td>₹ {{ b.totalAmount | number }}</td>
                <td><span class="status-pill status-{{ b.status.toLowerCase() }}">{{ b.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <ng-template #empty>
          <div class="empty-block">
            <div class="empty-title">No bookings yet</div>
            <div class="empty-sub">Search for flights and make your first booking.</div>
            <a routerLink="/flights" class="cta-btn" style="margin-top:16px;display:inline-block">Browse Flights</a>
          </div>
        </ng-template>
      </div>

    </div>
  `,
  styles: [`
    .dash-wrap { max-width: 1100px; margin: 0 auto; padding: 40px; }

    /* Greeting */
    .greeting-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .greeting-title { font-size: 26px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
    .greeting-sub   { font-size: 14px; color: #64748b; }
    .cta-btn {
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: white; border: none; border-radius: 8px;
      padding: 10px 22px; font-size: 14px; font-weight: 600;
      cursor: pointer; text-decoration: none; transition: all 0.2s;
      &:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.4); }
    }

    /* Stats */
    .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
    .scard {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; padding: 20px 22px; position: relative; overflow: hidden;
      transition: all 0.2s;
      &:hover { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.12); }
    }
    .scard-num   { font-size: 32px; font-weight: 800; color: #f1f5f9; line-height: 1; margin-bottom: 6px; }
    .scard-label { font-size: 12px; color: #64748b; font-weight: 500; }
    .scard-bar   { position: absolute; bottom: 0; left: 0; right: 0; height: 2px; }

    /* Quick links */
    .quick-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px; }
    .qcard {
      display: flex; align-items: center; justify-content: space-between;
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; padding: 20px 24px;
      text-decoration: none; transition: all 0.2s;
      &:hover { border-color: rgba(99,102,241,0.35); background: rgba(99,102,241,0.05); }
    }
    .qcard-title { font-size: 15px; font-weight: 600; color: #f1f5f9; margin-bottom: 4px; }
    .qcard-sub   { font-size: 13px; color: #64748b; }
    .qcard-arrow { font-size: 20px; color: #475569; transition: all 0.2s; }
    .qcard:hover .qcard-arrow { color: #818cf8; transform: translateX(4px); }

    /* Section */
    .section-block { }
    .sb-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .sb-title { font-size: 16px; font-weight: 700; color: #e2e8f0; }
    .sb-link  { font-size: 13px; color: #6366f1; font-weight: 500; text-decoration: none; &:hover { color: #818cf8; } }

    /* Table */
    .bk-table-wrap {
      border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; overflow: hidden;
    }
    .bk-table { width: 100%; border-collapse: collapse; }
    .bk-table th {
      background: rgba(255,255,255,0.02); padding: 11px 16px;
      font-size: 11px; font-weight: 600; color: #475569;
      text-transform: uppercase; letter-spacing: 0.8px;
      text-align: left; border-bottom: 1px solid rgba(255,255,255,0.07);
    }
    .bk-table td {
      padding: 13px 16px; font-size: 13px; color: #94a3b8;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .bk-table tbody tr:last-child td { border-bottom: none; }
    .bk-table tbody tr:hover td { background: rgba(99,102,241,0.04); }
    .ref-code  { font-family: monospace; font-size: 13px; font-weight: 600; color: #818cf8; }
    .route-cell{ color: #f1f5f9; }
    .status-pill {
      display: inline-block; padding: 3px 10px; border-radius: 4px;
      font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
    }
    .status-pending  { background: rgba(245,158,11,0.12); color: #fbbf24; }
    .status-approved { background: rgba(16,185,129,0.12); color: #34d399; }
    .status-rejected { background: rgba(239,68,68,0.12);  color: #f87171; }
    .status-cancelled{ background: rgba(100,116,139,0.12);color: #94a3b8; }

    /* Empty */
    .empty-block { text-align: center; padding: 48px 20px; }
    .empty-title { font-size: 16px; font-weight: 600; color: #64748b; margin-bottom: 6px; }
    .empty-sub   { font-size: 13px; color: #475569; }

    @media (max-width: 900px) {
      .dash-wrap { padding: 24px 20px; }
      .stats-row { grid-template-columns: 1fr 1fr; }
      .quick-row { grid-template-columns: 1fr; }
    }
  `]
})
export class DashboardComponent implements OnInit {
  user: any;
  bookings: Booking[] = [];

  constructor(private authService: AuthService, private bookingService: BookingService) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();
    this.bookingService.getMyBookings().subscribe({ next: b => this.bookings = b, error: () => {} });
  }

  get pendingCount()  { return this.bookings.filter(b => b.status === 'PENDING').length; }
  get approvedCount() { return this.bookings.filter(b => b.status === 'APPROVED').length; }
  get rejectedCount() { return this.bookings.filter(b => b.status === 'REJECTED').length; }
}
