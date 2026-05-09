import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { BookingService } from '../../../services/booking.service';
import { Booking } from '../../../models/models';

@Component({
  selector: 'app-manage-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="page-wrap">

      <div class="ph">
        <div>
          <h1 class="ph-title">Manage Bookings</h1>
          <p class="ph-sub">Review and process passenger flight bookings</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab" [class.active]="activeFilter==='ALL'"       (click)="filter('ALL')"       id="admin-tab-all">All <span class="count">{{ allBookings.length }}</span></button>
        <button class="tab" [class.active]="activeFilter==='PENDING'"   (click)="filter('PENDING')"   id="admin-tab-pending"><span class="dot d-pending"></span>Pending <span class="count">{{ pendingCount }}</span></button>
        <button class="tab" [class.active]="activeFilter==='APPROVED'"  (click)="filter('APPROVED')"  id="admin-tab-approved"><span class="dot d-approved"></span>Approved</button>
        <button class="tab" [class.active]="activeFilter==='REJECTED'"  (click)="filter('REJECTED')"  id="admin-tab-rejected"><span class="dot d-rejected"></span>Rejected</button>
        <button class="tab" [class.active]="activeFilter==='CANCELLED'" (click)="filter('CANCELLED')" id="admin-tab-cancelled"><span class="dot d-cancelled"></span>Cancelled</button>
      </div>

      <div class="alert alert-success" *ngIf="successMsg">{{ successMsg }}</div>
      <div class="alert alert-error"   *ngIf="error">{{ error }}</div>

      <div class="loading-box" *ngIf="loading">
        <div class="spinner"></div>
        <span>Loading bookings...</span>
      </div>

      <div *ngIf="!loading">
        <div class="bk-table-wrap" *ngIf="filteredBookings.length > 0">
          <table class="bk-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Passenger</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Departure</th>
                <th>Seats</th>
                <th>Class</th>
                <th>Amount</th>
                <th>Booked</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of filteredBookings">
                <td><span class="ref-code">{{ b.bookingReference }}</span></td>
                <td>
                  <div class="pax-name">{{ b.passengerName }}</div>
                  <div class="pax-email">{{ b.passengerEmail }}</div>
                </td>
                <td>{{ b.flightNumber }} <span class="muted">&middot; {{ b.airline }}</span></td>
                <td class="route-cell">{{ b.origin }} → {{ b.destination }}</td>
                <td class="muted nowrap">{{ b.departureTime | date:'dd MMM, HH:mm' }}</td>
                <td class="center">{{ b.numberOfSeats }}</td>
                <td><span class="cls-pill">{{ b.passengerClass }}</span></td>
                <td class="amt">₹ {{ b.totalAmount | number }}</td>
                <td class="muted nowrap">{{ b.bookingDate | date:'dd MMM yyyy' }}</td>
                <td><span class="spill spill-{{ b.status.toLowerCase() }}">{{ b.status }}</span></td>
                <td>
                  <div class="action-btns" *ngIf="b.status === 'PENDING'">
                    <button class="abtn abtn-approve" (click)="openApproveModal(b)" [id]="'approve-' + b.id">Approve</button>
                    <button class="abtn abtn-reject"  (click)="openRejectModal(b)"  [id]="'reject-' + b.id">Reject</button>
                  </div>
                  <span class="muted" style="font-size:12px" *ngIf="b.status !== 'PENDING'">
                    {{ b.approvedByName ? 'By ' + b.approvedByName : '—' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-box" *ngIf="filteredBookings.length === 0">
          <div class="empty-title">No bookings found</div>
          <div class="empty-sub">{{ activeFilter === 'PENDING' ? 'All bookings are reviewed!' : 'No ' + activeFilter.toLowerCase() + ' bookings.' }}</div>
        </div>
      </div>
    </div>

    <!-- Action Modal -->
    <div class="modal-overlay" *ngIf="showActionModal" (click)="closeModal()">
      <div class="amodal" (click)="$event.stopPropagation()">
        <div class="amodal-head">
          <div>
            <div class="amodal-title">{{ actionType === 'APPROVED' ? 'Approve' : 'Reject' }} Booking</div>
            <div class="amodal-sub" *ngIf="selectedBooking">
              {{ selectedBooking.bookingReference }} &middot; {{ selectedBooking.passengerName }} &middot; {{ selectedBooking.origin }} → {{ selectedBooking.destination }}
            </div>
          </div>
          <button class="amodal-close" (click)="closeModal()">✕</button>
        </div>

        <div class="amodal-field">
          <label>{{ actionType === 'REJECTED' ? 'Rejection reason (required)' : 'Remarks (optional)' }}</label>
          <textarea [(ngModel)]="adminRemarks" rows="3" id="admin-remarks"
            placeholder="{{ actionType === 'APPROVED' ? 'Booking approved. Have a great flight!' : 'Reason for rejection...' }}"></textarea>
        </div>

        <div class="amodal-foot">
          <button class="cancel-btn" (click)="closeModal()" id="cancel-action-btn">Cancel</button>
          <button class="confirm-btn" [class.is-approve]="actionType==='APPROVED'" [class.is-reject]="actionType==='REJECTED'"
            (click)="submitAction()" [disabled]="actionLoading" id="confirm-action-btn">
            <span class="spinner" *ngIf="actionLoading" style="width:12px;height:12px;margin-right:6px"></span>
            {{ actionLoading ? 'Processing...' : (actionType === 'APPROVED' ? 'Confirm Approval' : 'Confirm Rejection') }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { max-width: 1400px; margin: 0 auto; padding: 40px; }

    .ph { margin-bottom: 24px; }
    .ph-title { font-size: 22px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
    .ph-sub   { font-size: 14px; color: #64748b; }

    .tabs { display: flex; gap: 6px; margin-bottom: 20px; flex-wrap: wrap; }
    .tab {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 6px 14px; border-radius: 99px;
      background: transparent; border: 1px solid rgba(255,255,255,0.08);
      color: #64748b; cursor: pointer; font-size: 13px; font-weight: 500;
      font-family: 'Inter', sans-serif; transition: all 0.15s;
      &:hover { color: #f1f5f9; border-color: rgba(255,255,255,0.15); }
      &.active { background: rgba(99,102,241,0.12); border-color: rgba(99,102,241,0.35); color: #a5b4fc; }
      .count { background: rgba(255,255,255,0.07); border-radius: 99px; padding: 0 6px; font-size: 11px; }
    }
    .dot { width: 6px; height: 6px; border-radius: 50%; }
    .d-pending  { background: #fbbf24; }
    .d-approved { background: #34d399; }
    .d-rejected { background: #f87171; }
    .d-cancelled{ background: #64748b; }

    .loading-box { display: flex; align-items: center; gap: 12px; padding: 48px; justify-content: center; color: #64748b; font-size: 14px; }

    .bk-table-wrap { border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; overflow: auto; }
    .bk-table { width: 100%; border-collapse: collapse; min-width: 900px; }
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

    .ref-code   { font-family: monospace; font-size: 12px; font-weight: 700; color: #818cf8; white-space: nowrap; }
    .pax-name   { font-weight: 600; color: #f1f5f9; font-size: 13px; }
    .pax-email  { font-size: 11px; color: #475569; }
    .route-cell { color: #f1f5f9; white-space: nowrap; }
    .muted      { color: #64748b; }
    .nowrap     { white-space: nowrap; }
    .center     { text-align: center; }
    .amt        { font-weight: 600; color: #818cf8; white-space: nowrap; }
    .cls-pill   { font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.06); color: #94a3b8; text-transform: uppercase; }
    .spill { display: inline-block; padding: 3px 9px; border-radius: 4px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
    .spill-pending  { background: rgba(245,158,11,0.12); color: #fbbf24; }
    .spill-approved { background: rgba(16,185,129,0.12); color: #34d399; }
    .spill-rejected { background: rgba(239,68,68,0.12);  color: #f87171; }
    .spill-cancelled{ background: rgba(100,116,139,0.12);color: #94a3b8; }

    .action-btns { display: flex; gap: 6px; }
    .abtn {
      padding: 5px 11px; border-radius: 6px; font-size: 12px; font-weight: 600;
      cursor: pointer; font-family: 'Inter', sans-serif; transition: all 0.15s;
      border: 1px solid transparent; white-space: nowrap;
    }
    .abtn-approve { background: rgba(16,185,129,0.1); color: #34d399; border-color: rgba(16,185,129,0.25); &:hover { background: rgba(16,185,129,0.2); } }
    .abtn-reject  { background: rgba(239,68,68,0.1);  color: #f87171; border-color: rgba(239,68,68,0.2);  &:hover { background: rgba(239,68,68,0.2); } }

    .empty-box { text-align: center; padding: 48px 20px; }
    .empty-title { font-size: 16px; font-weight: 600; color: #64748b; margin-bottom: 6px; }
    .empty-sub   { font-size: 13px; color: #475569; }

    /* Action Modal */
    .amodal {
      background: #0d0d22; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px; width: 100%; max-width: 480px;
      padding: 28px; animation: fadeInUp 0.25s ease;
      box-shadow: 0 24px 64px rgba(0,0,0,0.7);
    }
    .amodal-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
    .amodal-title { font-size: 18px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
    .amodal-sub   { font-size: 12px; color: #64748b; }
    .amodal-close {
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 6px; color: #94a3b8; padding: 5px 9px; cursor: pointer; font-size: 13px; transition: all 0.15s;
      &:hover { background: rgba(239,68,68,0.1); color: #f87171; }
    }
    .amodal-field {
      margin-bottom: 20px;
      label { display: block; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px; }
      textarea {
        width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px; color: #f1f5f9; padding: 10px 12px; font-size: 13px; resize: vertical;
        outline: none; font-family: 'Inter', sans-serif; min-height: 80px;
        &:focus { border-color: rgba(99,102,241,0.4); }
      }
    }
    .amodal-foot { display: flex; justify-content: flex-end; gap: 10px; }
    .cancel-btn {
      background: transparent; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px; color: #64748b; padding: 9px 18px;
      font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'Inter', sans-serif;
      transition: all 0.15s; &:hover { color: #f1f5f9; }
    }
    .confirm-btn {
      display: inline-flex; align-items: center; border: none;
      border-radius: 8px; padding: 9px 20px; font-size: 13px; font-weight: 600;
      cursor: pointer; font-family: 'Inter', sans-serif; transition: all 0.2s;
      &.is-approve { background: linear-gradient(135deg, #10b981, #059669); color: white; &:hover { box-shadow: 0 4px 14px rgba(16,185,129,0.4); } }
      &.is-reject  { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; &:hover { box-shadow: 0 4px 14px rgba(239,68,68,0.4); } }
      &:disabled { opacity: 0.5; cursor: not-allowed; }
    }

    @media (max-width: 700px) { .page-wrap { padding: 24px 16px; } }
  `]
})
export class ManageBookingsComponent implements OnInit {
  allBookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  activeFilter = 'PENDING';
  loading = false;
  error = '';
  successMsg = '';

  showActionModal = false;
  selectedBooking: Booking | null = null;
  actionType: 'APPROVED' | 'REJECTED' = 'APPROVED';
  adminRemarks = '';
  actionLoading = false;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void { this.loadAll(); }

  loadAll(): void {
    this.loading = true;
    this.bookingService.getAllBookings().subscribe({
      next: b => {
        this.allBookings = b.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());
        this.filter(this.activeFilter);
        this.loading = false;
      },
      error: () => { this.error = 'Failed to load bookings.'; this.loading = false; }
    });
  }

  filter(status: string): void {
    this.activeFilter = status;
    this.filteredBookings = status === 'ALL' ? this.allBookings : this.allBookings.filter(b => b.status === status);
  }

  get pendingCount() { return this.allBookings.filter(b => b.status === 'PENDING').length; }

  openApproveModal(b: Booking): void {
    this.selectedBooking = b; this.actionType = 'APPROVED';
    this.adminRemarks = 'Booking approved. Have a great flight!'; this.showActionModal = true;
  }
  openRejectModal(b: Booking): void {
    this.selectedBooking = b; this.actionType = 'REJECTED';
    this.adminRemarks = ''; this.showActionModal = true;
  }
  closeModal(): void { this.showActionModal = false; this.selectedBooking = null; this.adminRemarks = ''; }

  submitAction(): void {
    if (!this.selectedBooking) return;
    this.actionLoading = true;
    this.bookingService.processBookingAction(this.selectedBooking.id, this.actionType, this.adminRemarks).subscribe({
      next: () => {
        this.actionLoading = false;
        this.successMsg = `Booking ${this.actionType.toLowerCase()} successfully.`;
        this.closeModal(); this.loadAll();
        setTimeout(() => this.successMsg = '', 4000);
      },
      error: (err) => { this.actionLoading = false; this.error = err?.error?.message || 'Action failed.'; }
    });
  }
}
