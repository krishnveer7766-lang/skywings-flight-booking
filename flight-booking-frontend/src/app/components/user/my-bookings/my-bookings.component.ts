import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/models';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>

    <div class="page-wrap">
      <!-- Header -->
      <div class="ph">
        <div>
          <h1 class="ph-title">My Bookings</h1>
          <p class="ph-sub">All your flight reservations in one place</p>
        </div>
      </div>

      <!-- Status tabs -->
      <div class="tabs">
        <button class="tab" [class.active]="activeFilter==='ALL'" (click)="filter('ALL')" id="tab-all">
          All <span class="count">{{ bookings.length }}</span>
        </button>
        <button class="tab" [class.active]="activeFilter==='PENDING'" (click)="filter('PENDING')" id="tab-pending">
          <span class="dot d-pending"></span>Pending
        </button>
        <button class="tab" [class.active]="activeFilter==='APPROVED'" (click)="filter('APPROVED')" id="tab-approved">
          <span class="dot d-approved"></span>Approved
        </button>
        <button class="tab" [class.active]="activeFilter==='REJECTED'" (click)="filter('REJECTED')" id="tab-rejected">
          <span class="dot d-rejected"></span>Rejected
        </button>
        <button class="tab" [class.active]="activeFilter==='CANCELLED'" (click)="filter('CANCELLED')" id="tab-cancelled">
          <span class="dot d-cancelled"></span>Cancelled
        </button>
      </div>

      <div class="alert alert-success" *ngIf="successMsg">{{ successMsg }}</div>
      <div class="alert alert-error"   *ngIf="error">{{ error }}</div>

      <!-- Loading -->
      <div class="loading-box" *ngIf="loading">
        <div class="spinner"></div>
        <span>Loading bookings...</span>
      </div>

      <!-- Booking cards -->
      <div class="blist" *ngIf="!loading">
        <div class="bcard" *ngFor="let b of filteredBookings">

          <!-- Card header -->
          <div class="bcard-head">
            <div class="bcard-head-left">
              <span class="bref">{{ b.bookingReference }}</span>
              <span class="bstatus bstatus-{{ b.status.toLowerCase() }}">{{ b.status }}</span>
            </div>
            <span class="bdate">Booked {{ b.bookingDate | date:'dd MMM yyyy' }}</span>
          </div>

          <!-- Route -->
          <div class="bcard-route">
            <div class="br-point">
              <div class="br-time">{{ b.departureTime | date:'HH:mm' }}</div>
              <div class="br-city">{{ b.origin }}</div>
              <div class="br-date">{{ b.departureTime | date:'dd MMM' }}</div>
            </div>
            <div class="br-mid">
              <div class="br-airline">{{ b.airline }} · {{ b.flightNumber }}</div>
              <div class="br-line"><div class="br-dot"></div><div class="br-bar"></div><div class="br-dot"></div></div>
              <div class="br-dur">Direct</div>
            </div>
            <div class="br-point br-right">
              <div class="br-time">{{ b.arrivalTime | date:'HH:mm' }}</div>
              <div class="br-city">{{ b.destination }}</div>
              <div class="br-date">{{ b.arrivalTime | date:'dd MMM' }}</div>
            </div>
          </div>

          <!-- Details row -->
          <div class="bcard-details">
            <div class="bd-item">
              <span class="bd-label">Passengers</span>
              <span class="bd-val">{{ b.numberOfSeats }}</span>
            </div>
            <div class="bd-item">
              <span class="bd-label">Class</span>
              <span class="bd-val">{{ b.passengerClass }}</span>
            </div>
            <div class="bd-item">
              <span class="bd-label">Total Fare</span>
              <span class="bd-val bd-amt">₹ {{ b.totalAmount | number }}</span>
            </div>
            <div class="bd-item" *ngIf="b.approvedByName">
              <span class="bd-label">{{ b.status === 'APPROVED' ? 'Approved by' : 'Reviewed by' }}</span>
              <span class="bd-val">{{ b.approvedByName }}</span>
            </div>
          </div>

          <!-- Notice -->
          <div class="bcard-notice notice-pending" *ngIf="b.status==='PENDING'">
            Awaiting admin approval — you'll be notified once reviewed.
          </div>
          <div class="bcard-notice notice-rejected" *ngIf="b.status==='REJECTED' && b.adminRemarks">
            Admin remark: "{{ b.adminRemarks }}"
          </div>

          <!-- Footer -->
          <div class="bcard-foot" *ngIf="b.status==='PENDING' || b.status==='APPROVED'">
            <button class="cancel-btn" (click)="cancelBooking(b.id)"
              [disabled]="cancellingId===b.id" [id]="'cancel-' + b.id">
              <span class="spinner" *ngIf="cancellingId===b.id" style="width:12px;height:12px;margin-right:6px"></span>
              {{ cancellingId===b.id ? 'Cancelling...' : 'Cancel Booking' }}
            </button>
          </div>

        </div>

        <div class="empty-box" *ngIf="filteredBookings.length===0">
          <div class="empty-title">No bookings found</div>
          <div class="empty-sub">
            {{ activeFilter==='ALL' ? 'You have not made any bookings yet.' : 'No ' + activeFilter.toLowerCase() + ' bookings.' }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { max-width: 900px; margin: 0 auto; padding: 40px; }

    /* Header */
    .ph { margin-bottom: 28px; }
    .ph-title { font-size: 24px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
    .ph-sub   { font-size: 14px; color: #64748b; }

    /* Tabs */
    .tabs { display: flex; gap: 6px; margin-bottom: 24px; flex-wrap: wrap; }
    .tab {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 7px 16px; border-radius: 99px;
      background: transparent; border: 1px solid rgba(255,255,255,0.08);
      color: #64748b; cursor: pointer; font-size: 13px; font-weight: 500;
      font-family: 'Inter', sans-serif; transition: all 0.15s;
      &:hover { color: #f1f5f9; border-color: rgba(255,255,255,0.15); }
      &.active { background: rgba(99,102,241,0.12); border-color: rgba(99,102,241,0.35); color: #a5b4fc; }
      .count { background: rgba(255,255,255,0.08); border-radius: 99px; padding: 0 7px; font-size: 11px; }
    }
    .dot { width: 6px; height: 6px; border-radius: 50%; }
    .d-pending  { background: #fbbf24; }
    .d-approved { background: #34d399; }
    .d-rejected { background: #f87171; }
    .d-cancelled{ background: #64748b; }

    /* Loading */
    .loading-box { display: flex; align-items: center; gap: 12px; padding: 48px; justify-content: center; color: #64748b; font-size: 14px; }

    /* Booking list */
    .blist { display: flex; flex-direction: column; gap: 12px; }

    .bcard {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; overflow: hidden;
      transition: all 0.2s;
      &:hover { border-color: rgba(99,102,241,0.3); }
    }

    /* Card head */
    .bcard-head {
      display: flex; justify-content: space-between; align-items: center;
      padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.05);
      background: rgba(0,0,0,0.15);
    }
    .bcard-head-left { display: flex; align-items: center; gap: 10px; }
    .bref  { font-family: monospace; font-size: 13px; font-weight: 700; color: #818cf8; }
    .bdate { font-size: 12px; color: #475569; }
    .bstatus {
      font-size: 10px; font-weight: 700; padding: 3px 9px;
      border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px;
    }
    .bstatus-pending  { background: rgba(245,158,11,0.12); color: #fbbf24; }
    .bstatus-approved { background: rgba(16,185,129,0.12); color: #34d399; }
    .bstatus-rejected { background: rgba(239,68,68,0.12);  color: #f87171; }
    .bstatus-cancelled{ background: rgba(100,116,139,0.12);color: #94a3b8; }

    /* Route */
    .bcard-route {
      display: flex; align-items: center; gap: 16px;
      padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .br-point {
      .br-time { font-size: 22px; font-weight: 700; color: #f1f5f9; line-height: 1; }
      .br-city { font-size: 12px; color: #94a3b8; margin-top: 4px; }
      .br-date { font-size: 11px; color: #475569; margin-top: 2px; }
    }
    .br-right { text-align: right; }
    .br-mid {
      flex: 1; text-align: center;
      .br-airline { font-size: 11px; color: #64748b; margin-bottom: 6px; }
      .br-dur { font-size: 11px; color: #10b981; margin-top: 6px; font-weight: 600; }
    }
    .br-line { display: flex; align-items: center; }
    .br-dot { width: 5px; height: 5px; border-radius: 50%; background: #334155; flex-shrink: 0; }
    .br-bar { flex: 1; height: 1px; background: rgba(255,255,255,0.08); }

    /* Details */
    .bcard-details {
      display: flex; gap: 32px; padding: 16px 20px;
      flex-wrap: wrap; border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .bd-item { display: flex; flex-direction: column; gap: 3px; }
    .bd-label{ font-size: 10px; font-weight: 600; color: #475569; text-transform: uppercase; letter-spacing: 0.8px; }
    .bd-val  { font-size: 14px; font-weight: 600; color: #e2e8f0; }
    .bd-amt  { color: #818cf8; font-size: 16px; }

    /* Notice */
    .bcard-notice {
      padding: 10px 20px; font-size: 13px; line-height: 1.5;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .notice-pending  { background: rgba(245,158,11,0.06); color: #fbbf24; }
    .notice-rejected { background: rgba(239,68,68,0.06);  color: #f87171; }

    /* Footer */
    .bcard-foot { padding: 12px 20px; }
    .cancel-btn {
      background: transparent; border: 1px solid rgba(239,68,68,0.3);
      border-radius: 8px; color: #f87171; padding: 7px 16px;
      font-size: 13px; font-weight: 500; cursor: pointer;
      font-family: 'Inter', sans-serif; transition: all 0.15s;
      display: inline-flex; align-items: center;
      &:hover:not(:disabled) { background: rgba(239,68,68,0.1); }
      &:disabled { opacity: 0.5; cursor: not-allowed; }
    }

    /* Empty */
    .empty-box { text-align: center; padding: 56px 20px; }
    .empty-title { font-size: 16px; font-weight: 600; color: #64748b; margin-bottom: 6px; }
    .empty-sub   { font-size: 13px; color: #475569; }

    @media (max-width: 700px) {
      .page-wrap { padding: 24px 16px; }
      .bcard-route { flex-direction: column; }
      .bcard-details { gap: 16px; }
    }
  `]
})
export class MyBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  activeFilter = 'ALL';
  loading = false;
  error = '';
  successMsg = '';
  cancellingId: number | null = null;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.bookingService.getMyBookings().subscribe({
      next: b => {
        this.bookings = b.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());
        this.filter(this.activeFilter);
        this.loading = false;
      },
      error: () => { this.error = 'Failed to load bookings.'; this.loading = false; }
    });
  }

  filter(status: string): void {
    this.activeFilter = status;
    this.filteredBookings = status === 'ALL' ? this.bookings : this.bookings.filter(b => b.status === status);
  }

  cancelBooking(id: number): void {
    if (!confirm('Cancel this booking?')) return;
    this.cancellingId = id;
    this.bookingService.cancelBooking(id).subscribe({
      next: () => {
        this.cancellingId = null;
        this.successMsg = 'Booking cancelled.';
        this.load();
        setTimeout(() => this.successMsg = '', 4000);
      },
      error: (err) => {
        this.cancellingId = null;
        this.error = err?.error?.message || 'Failed to cancel.';
      }
    });
  }
}
