import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { AdminService } from '../../../services/admin.service';
import { BookingService } from '../../../services/booking.service';
import { DashboardStats, Booking } from '../../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="dash-wrap">

      <div class="ph">
        <div>
          <h1 class="ph-title">Admin Dashboard</h1>
          <p class="ph-sub">System overview and booking management</p>
        </div>
        <a routerLink="/admin/bookings" class="cta-btn" id="admin-manage-bookings">
          Review Bookings <span *ngIf="stats && stats.pendingBookings > 0" class="badge-dot">{{ stats.pendingBookings }}</span>
        </a>
      </div>

      <!-- Stats -->
      <div class="stats-row" *ngIf="stats">
        <div class="scard">
          <div class="scard-num">{{ stats.totalFlights }}</div>
          <div class="scard-label">Total Flights</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#6366f1,#4f46e5)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#60a5fa">{{ stats.totalUsers }}</div>
          <div class="scard-label">Registered Users</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#3b82f6,#2563eb)"></div>
        </div>
        <div class="scard">
          <div class="scard-num">{{ stats.totalBookings }}</div>
          <div class="scard-label">Total Bookings</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#8b5cf6,#7c3aed)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#fbbf24">{{ stats.pendingBookings }}</div>
          <div class="scard-label">Pending Approval</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#f59e0b,#d97706)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#34d399">{{ stats.approvedBookings }}</div>
          <div class="scard-label">Approved</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#10b981,#059669)"></div>
        </div>
        <div class="scard">
          <div class="scard-num" style="color:#f87171">{{ stats.rejectedBookings }}</div>
          <div class="scard-label">Rejected</div>
          <div class="scard-bar" style="background:linear-gradient(90deg,#ef4444,#dc2626)"></div>
        </div>
      </div>

      <!-- Quick links -->
      <div class="quick-row">
        <a routerLink="/admin/flights" class="qcard" id="admin-nav-flights">
          <div class="qcard-left">
            <div class="qcard-title">Manage Flights</div>
            <div class="qcard-sub">Add, edit, or remove flight routes and schedules</div>
          </div>
          <div class="qcard-arrow">→</div>
        </a>
        <a routerLink="/admin/bookings" class="qcard" id="admin-nav-bookings">
          <div class="qcard-left">
            <div class="qcard-title">Approve Bookings</div>
            <div class="qcard-sub">Review and process passenger booking requests</div>
          </div>
          <div class="qcard-arrow">→</div>
        </a>
      </div>

      <!-- Pending bookings table -->
      <div class="section-block">
        <div class="sb-head">
          <span class="sb-title">Pending Bookings</span>
          <a routerLink="/admin/bookings" class="sb-link">View all</a>
        </div>

        <div class="bk-table-wrap" *ngIf="pendingBookings.length > 0">
          <table class="bk-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Passenger</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Departure</th>
                <th>Seats</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of pendingBookings">
                <td><span class="ref-code">{{ b.bookingReference }}</span></td>
                <td>
                  <div class="pax-name">{{ b.passengerName }}</div>
                  <div class="pax-email">{{ b.passengerEmail }}</div>
                </td>
                <td>{{ b.flightNumber }} <span class="muted">&middot; {{ b.airline }}</span></td>
                <td class="route-cell">{{ b.origin }} → {{ b.destination }}</td>
                <td class="muted">{{ b.departureTime | date:'dd MMM, HH:mm' }}</td>
                <td class="center">{{ b.numberOfSeats }}</td>
                <td class="amt">₹ {{ b.totalAmount | number }}</td>
                <td>
                  <div class="action-btns">
                    <button class="abtn abtn-approve" (click)="approve(b.id)" [id]="'approve-btn-' + b.id">Approve</button>
                    <button class="abtn abtn-reject"  (click)="reject(b.id)"  [id]="'reject-btn-' + b.id">Reject</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-box" *ngIf="pendingBookings.length === 0">
          <div class="empty-title">All caught up</div>
          <div class="empty-sub">No pending bookings to review right now.</div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .dash-wrap { max-width: 1200px; margin: 0 auto; padding: 40px; }

    .ph { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; }
    .ph-title { font-size: 24px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
    .ph-sub   { font-size: 14px; color: #64748b; }

    .cta-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: white; border: none; border-radius: 8px;
      padding: 10px 22px; font-size: 14px; font-weight: 600;
      cursor: pointer; text-decoration: none; transition: all 0.2s;
      &:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.4); }
    }
    .badge-dot {
      background: #fbbf24; color: #000; font-size: 10px; font-weight: 800;
      width: 18px; height: 18px; border-radius: 50%;
      display: inline-flex; align-items: center; justify-content: center;
    }

    .stats-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; margin-bottom: 24px; }
    .scard {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; padding: 18px 20px; position: relative; overflow: hidden; transition: all 0.2s;
      &:hover { background: rgba(255,255,255,0.05); }
    }
    .scard-num   { font-size: 28px; font-weight: 800; color: #f1f5f9; line-height: 1; margin-bottom: 5px; }
    .scard-label { font-size: 11px; color: #64748b; font-weight: 500; }
    .scard-bar   { position: absolute; bottom: 0; left: 0; right: 0; height: 2px; }

    .quick-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 28px; }
    .qcard {
      display: flex; align-items: center; justify-content: space-between;
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; padding: 18px 22px;
      text-decoration: none; transition: all 0.2s;
      &:hover { border-color: rgba(99,102,241,0.35); background: rgba(99,102,241,0.05); }
    }
    .qcard-title { font-size: 14px; font-weight: 600; color: #f1f5f9; margin-bottom: 3px; }
    .qcard-sub   { font-size: 12px; color: #64748b; }
    .qcard-arrow { font-size: 18px; color: #475569; transition: all 0.2s; }
    .qcard:hover .qcard-arrow { color: #818cf8; transform: translateX(4px); }

    .section-block { }
    .sb-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .sb-title { font-size: 15px; font-weight: 700; color: #e2e8f0; }
    .sb-link  { font-size: 13px; color: #6366f1; font-weight: 500; text-decoration: none; &:hover { color: #818cf8; } }

    .bk-table-wrap { border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; overflow: hidden; }
    .bk-table { width: 100%; border-collapse: collapse; }
    .bk-table th {
      background: rgba(255,255,255,0.02); padding: 11px 14px;
      font-size: 10px; font-weight: 600; color: #475569;
      text-transform: uppercase; letter-spacing: 0.8px;
      text-align: left; border-bottom: 1px solid rgba(255,255,255,0.07);
      white-space: nowrap;
    }
    .bk-table td {
      padding: 13px 14px; font-size: 13px; color: #94a3b8;
      border-bottom: 1px solid rgba(255,255,255,0.04); vertical-align: middle;
    }
    .bk-table tbody tr:last-child td { border-bottom: none; }
    .bk-table tbody tr:hover td { background: rgba(99,102,241,0.04); }
    .ref-code  { font-family: monospace; font-size: 12px; font-weight: 700; color: #818cf8; }
    .pax-name  { font-weight: 600; color: #f1f5f9; font-size: 13px; }
    .pax-email { font-size: 11px; color: #475569; }
    .route-cell{ color: #f1f5f9; white-space: nowrap; }
    .muted     { color: #64748b; }
    .center    { text-align: center; }
    .amt       { font-weight: 600; color: #818cf8; white-space: nowrap; }

    .action-btns { display: flex; gap: 6px; }
    .abtn {
      padding: 5px 12px; border-radius: 6px;
      font-size: 12px; font-weight: 600; cursor: pointer;
      font-family: 'Inter', sans-serif; transition: all 0.15s;
      border: 1px solid transparent;
    }
    .abtn-approve {
      background: rgba(16,185,129,0.12); color: #34d399;
      border-color: rgba(16,185,129,0.25);
      &:hover { background: rgba(16,185,129,0.2); }
    }
    .abtn-reject {
      background: rgba(239,68,68,0.1); color: #f87171;
      border-color: rgba(239,68,68,0.2);
      &:hover { background: rgba(239,68,68,0.2); }
    }

    .empty-box { text-align: center; padding: 48px 20px; }
    .empty-title { font-size: 16px; font-weight: 600; color: #64748b; margin-bottom: 6px; }
    .empty-sub   { font-size: 13px; color: #475569; }

    @media (max-width: 1100px) { .stats-row { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 700px)  {
      .dash-wrap { padding: 24px 16px; }
      .stats-row { grid-template-columns: 1fr 1fr; }
      .quick-row { grid-template-columns: 1fr; }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  pendingBookings: Booking[] = [];

  constructor(private adminService: AdminService, private bookingService: BookingService) {}

  ngOnInit(): void { this.loadStats(); this.loadPending(); }

  loadStats(): void { this.adminService.getDashboardStats().subscribe({ next: s => this.stats = s, error: () => {} }); }
  loadPending(): void { this.bookingService.getBookingsByStatus('PENDING').subscribe({ next: b => this.pendingBookings = b, error: () => {} }); }

  approve(id: number): void {
    this.bookingService.processBookingAction(id, 'APPROVED', 'Approved by admin').subscribe({ next: () => { this.loadStats(); this.loadPending(); } });
  }
  reject(id: number): void {
    const remarks = prompt('Rejection reason (optional):') || 'Rejected by admin';
    this.bookingService.processBookingAction(id, 'REJECTED', remarks).subscribe({ next: () => { this.loadStats(); this.loadPending(); } });
  }
}
