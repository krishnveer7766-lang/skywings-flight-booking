import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FlightService } from '../../../services/flight.service';
import { BookingService } from '../../../services/booking.service';
import { Flight, BookingRequest } from '../../../models/models';

@Component({
  selector: 'app-flights',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>

    <!-- Search Section -->
    <div class="search-section">
      <div class="search-wrap">
        <div class="search-title">
          <h1>Find Flights</h1>
          <p>Search and book from available routes</p>
        </div>

        <div class="search-card">
          <div class="search-row">
            <div class="sf">
              <label>FROM</label>
              <input type="text" [(ngModel)]="searchForm.origin" placeholder="City or Airport" class="si" id="search-origin">
            </div>
            <div class="divider-v"></div>
            <div class="sf">
              <label>TO</label>
              <input type="text" [(ngModel)]="searchForm.destination" placeholder="City or Airport" class="si" id="search-dest">
            </div>
            <div class="divider-v"></div>
            <div class="sf sf-sm">
              <label>PASSENGERS</label>
              <input type="number" [(ngModel)]="searchForm.seats" min="1" max="10" class="si" id="search-seats">
            </div>
            <button class="search-btn" (click)="search()" [disabled]="loading" id="search-btn">
              {{ loading ? 'Searching...' : 'Search Flights' }}
            </button>
          </div>
          <div class="search-tags">
            <span class="stag" (click)="quickSearch('Delhi','Mumbai')">Delhi → Mumbai</span>
            <span class="stag" (click)="quickSearch('Bengaluru','Delhi')">Bengaluru → Delhi</span>
            <span class="stag" (click)="quickSearch('Mumbai','Chennai')">Mumbai → Chennai</span>
            <span class="stag" (click)="loadAll()">All Flights</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Results -->
    <div class="results-section">
      <div class="results-wrap">

        <!-- Sidebar -->
        <aside class="sidebar">
          <div class="sb-card">
            <div class="sb-title">Filters</div>
            <div class="sb-group">
              <div class="sb-label">STOPS</div>
              <label class="sb-check"><input type="checkbox" checked> Non-stop</label>
              <label class="sb-check"><input type="checkbox"> 1 Stop</label>
            </div>
            <div class="sb-group">
              <div class="sb-label">DEPARTURE</div>
              <label class="sb-check"><input type="checkbox"> Early Morning (0–6)</label>
              <label class="sb-check"><input type="checkbox" checked> Morning (6–12)</label>
              <label class="sb-check"><input type="checkbox" checked> Afternoon (12–18)</label>
              <label class="sb-check"><input type="checkbox"> Evening (18–24)</label>
            </div>
            <div class="sb-group">
              <div class="sb-label">CLASS</div>
              <label class="sb-check"><input type="checkbox" checked> Economy</label>
              <label class="sb-check"><input type="checkbox"> Business</label>
              <label class="sb-check"><input type="checkbox"> First</label>
            </div>
          </div>
        </aside>

        <!-- Main -->
        <main class="main-col">
          <div class="alert alert-success" *ngIf="successMsg">{{ successMsg }}</div>
          <div class="alert alert-error" *ngIf="error">{{ error }}</div>

          <div class="rh" *ngIf="!loading">
            <div class="rh-left">
              <span class="rh-count">{{ flights.length }} flights</span>
              <span *ngIf="searchForm.origin && searchForm.destination" class="rh-route">
                {{ searchForm.origin }} → {{ searchForm.destination }}
              </span>
            </div>
            <div class="rh-sort">
              Sort by: <span class="sort-active">Price ↑</span>
            </div>
          </div>

          <div class="loading-box" *ngIf="loading">
            <div class="spinner"></div>
            <span>Searching for flights...</span>
          </div>

          <div class="flight-list" *ngIf="!loading">
            <div class="fcard" *ngFor="let f of flights" [class.sold]="f.availableSeats === 0">

              <div class="fcard-body">
                <!-- Airline -->
                <div class="fa">
                  <div class="fa-dot">{{ f.airline.substring(0,2).toUpperCase() }}</div>
                  <div class="fa-info">
                    <div class="fa-name">{{ f.airline }}</div>
                    <div class="fa-num">{{ f.flightNumber }}</div>
                  </div>
                </div>

                <!-- Route -->
                <div class="fr">
                  <div class="fr-point">
                    <div class="fr-time">{{ f.departureTime | date:'HH:mm' }}</div>
                    <div class="fr-city">{{ f.origin.split('(')[0].trim() }}</div>
                    <div class="fr-date">{{ f.departureTime | date:'dd MMM' }}</div>
                  </div>

                  <div class="fr-mid">
                    <div class="fr-dur">{{ formatDuration(f.durationMinutes) }}</div>
                    <div class="fr-line">
                      <div class="fl-dot"></div>
                      <div class="fl-bar"></div>
                      <div class="fl-dot"></div>
                    </div>
                    <div class="fr-stop">Non-stop</div>
                  </div>

                  <div class="fr-point fr-right">
                    <div class="fr-time">{{ f.arrivalTime | date:'HH:mm' }}</div>
                    <div class="fr-city">{{ f.destination.split('(')[0].trim() }}</div>
                    <div class="fr-date">{{ f.arrivalTime | date:'dd MMM' }}</div>
                  </div>
                </div>

                <!-- Tags -->
                <div class="ftags">
                  <span class="ftag ftag-class">{{ f.flightClass }}</span>
                  <span class="ftag" [class.ftag-warn]="f.availableSeats < 10">{{ f.availableSeats }} seats left</span>
                </div>

                <!-- Price & CTA -->
                <div class="fp">
                  <div class="fp-price">₹ {{ f.price | number }}</div>
                  <div class="fp-per">per person</div>
                  <button class="book-btn" (click)="openBooking(f)" [disabled]="f.availableSeats === 0">
                    {{ f.availableSeats === 0 ? 'Sold Out' : 'Book Now' }}
                  </button>
                </div>
              </div>

            </div>

            <div class="empty-box" *ngIf="flights.length === 0">
              <div class="empty-title">No flights found</div>
              <div class="empty-sub">Try a different route or adjust your search.</div>
              <button class="btn btn-secondary btn-sm" (click)="loadAll()">View all flights</button>
            </div>
          </div>
        </main>

      </div>
    </div>

    <!-- Booking Modal -->
    <div class="modal-overlay" *ngIf="selectedFlight" (click)="closeBooking()">
      <div class="bmodal" (click)="$event.stopPropagation()">

        <div class="bm-header">
          <div>
            <div class="bm-title">Complete Booking</div>
            <div class="bm-sub">{{ selectedFlight?.airline }} · {{ selectedFlight?.flightNumber }}</div>
          </div>
          <button class="bm-close" (click)="closeBooking()">✕</button>
        </div>

        <!-- Flight summary strip -->
        <div class="bm-route">
          <div class="bm-point">
            <div class="bm-time">{{ selectedFlight?.departureTime | date:'HH:mm' }}</div>
            <div class="bm-city">{{ (selectedFlight?.origin || '').split('(')[0] }}</div>
          </div>
          <div class="bm-mid">
            <div class="bm-dur">{{ formatDuration(selectedFlight?.durationMinutes!) }}</div>
            <div class="bm-arrow">──────✈──────</div>
            <div class="bm-nonstop">Non-stop</div>
          </div>
          <div class="bm-point bm-right">
            <div class="bm-time">{{ selectedFlight?.arrivalTime | date:'HH:mm' }}</div>
            <div class="bm-city">{{ (selectedFlight?.destination || '').split('(')[0] }}</div>
          </div>
        </div>

        <!-- Form -->
        <div class="bm-form">
          <div class="bm-field">
            <label>Passengers</label>
            <select [(ngModel)]="bookingReq.numberOfSeats" (change)="calcTotal()">
              <option *ngFor="let n of [1,2,3,4,5]" [value]="n">{{ n }} Passenger{{ n > 1 ? 's' : '' }}</option>
            </select>
          </div>
          <div class="bm-field">
            <label>Cabin Class</label>
            <select [(ngModel)]="bookingReq.passengerClass">
              <option value="ECONOMY">Economy</option>
              <option value="BUSINESS">Business</option>
              <option value="FIRST">First Class</option>
            </select>
          </div>
        </div>

        <div class="bm-total">
          <span class="bm-total-label">Total Fare</span>
          <span class="bm-total-amt">₹ {{ totalAmount | number }}</span>
        </div>

        <div class="alert alert-error" *ngIf="bookingError">{{ bookingError }}</div>

        <button class="confirm-btn" (click)="confirmBooking()" [disabled]="bookingLoading">
          {{ bookingLoading ? 'Processing...' : 'Confirm & Book' }}
        </button>

      </div>
    </div>
  `,
  styles: [`
    /* ── Search Section ──────────────────────────────────── */
    .search-section {
      background: linear-gradient(160deg, #0b0b1e 0%, #0f0f28 60%, #0a0a1a 100%);
      padding: 48px 0 72px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .search-wrap { max-width: 1200px; margin: 0 auto; padding: 0 40px; }

    .search-title {
      margin-bottom: 28px;
      h1 { font-size: 28px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
      p  { font-size: 14px; color: #64748b; }
    }

    .search-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      padding: 4px;
      backdrop-filter: blur(20px);
    }

    .search-row {
      display: flex; align-items: stretch;
      background: #0d0d22;
      border-radius: 12px;
      overflow: hidden;
    }

    .sf {
      flex: 1; padding: 18px 24px; display: flex; flex-direction: column; gap: 4px;
      label {
        font-size: 10px; font-weight: 700; color: #475569;
        letter-spacing: 1.2px; text-transform: uppercase;
      }
      .si {
        background: transparent; border: none; outline: none;
        color: #f1f5f9; font-size: 17px; font-weight: 600;
        font-family: 'Inter', sans-serif; width: 100%;
        &::placeholder { color: #334155; font-weight: 400; }
      }
    }
    .sf-sm { flex: 0 0 130px; }

    .divider-v { width: 1px; background: rgba(255,255,255,0.07); flex-shrink: 0; }

    .search-btn {
      flex-shrink: 0;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: white; border: none; cursor: pointer;
      padding: 0 36px; font-size: 14px; font-weight: 700;
      letter-spacing: 0.4px; transition: all 0.2s;
      &:hover:not(:disabled) { background: linear-gradient(135deg, #818cf8, #6366f1); }
      &:disabled { opacity: 0.5; cursor: not-allowed; }
    }

    .search-tags {
      display: flex; gap: 8px; padding: 12px 16px; flex-wrap: wrap;
      .stag {
        font-size: 12px; color: #64748b; padding: 4px 12px;
        border: 1px solid rgba(255,255,255,0.08); border-radius: 99px;
        cursor: pointer; transition: all 0.15s; user-select: none;
        &:hover { color: #a5b4fc; border-color: rgba(99,102,241,0.4); }
      }
    }

    /* ── Results Layout ──────────────────────────────────── */
    .results-section { padding: 32px 0 60px; }
    .results-wrap { max-width: 1200px; margin: 0 auto; padding: 0 40px; display: flex; gap: 24px; }

    /* ── Sidebar ─────────────────────────────────────────── */
    .sidebar { width: 220px; flex-shrink: 0; }
    .sb-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; padding: 20px;
    }
    .sb-title { font-size: 13px; font-weight: 700; color: #94a3b8; margin-bottom: 20px; letter-spacing: 0.5px; text-transform: uppercase; }
    .sb-group { margin-bottom: 20px; }
    .sb-label { font-size: 10px; font-weight: 700; color: #475569; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 10px; }
    .sb-check {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: #94a3b8; margin-bottom: 8px; cursor: pointer;
      input { accent-color: #6366f1; }
      &:hover { color: #f1f5f9; }
    }

    /* ── Main Column ─────────────────────────────────────── */
    .main-col { flex: 1; }

    .rh {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 16px;
    }
    .rh-left { display: flex; align-items: center; gap: 10px; }
    .rh-count { font-size: 15px; font-weight: 700; color: #f1f5f9; }
    .rh-route {
      font-size: 13px; color: #64748b;
      &::before { content: '·'; margin-right: 10px; }
    }
    .rh-sort { font-size: 13px; color: #64748b; .sort-active { color: #818cf8; font-weight: 600; margin-left: 4px; } }

    .loading-box {
      display: flex; align-items: center; gap: 12px;
      padding: 48px; justify-content: center;
      color: #64748b; font-size: 14px;
    }

    /* ── Flight Cards ────────────────────────────────────── */
    .flight-list { display: flex; flex-direction: column; gap: 12px; }

    .fcard {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px; transition: all 0.2s;
      &:hover { border-color: rgba(99,102,241,0.35); background: rgba(99,102,241,0.04); box-shadow: 0 4px 24px rgba(0,0,0,0.3); }
      &.sold { opacity: 0.5; }
    }

    .fcard-body { display: flex; align-items: center; padding: 20px 24px; gap: 20px; }

    .fa {
      display: flex; align-items: center; gap: 10px; width: 160px; flex-shrink: 0;
      .fa-dot {
        width: 38px; height: 38px; border-radius: 8px;
        background: rgba(99,102,241,0.12); color: #818cf8;
        font-size: 11px; font-weight: 800; letter-spacing: 0.5px;
        display: flex; align-items: center; justify-content: center;
      }
      .fa-name { font-size: 13px; font-weight: 600; color: #f1f5f9; }
      .fa-num  { font-size: 11px; color: #475569; }
    }

    .fr {
      flex: 1; display: flex; align-items: center; gap: 16px;
    }
    .fr-point {
      text-align: center;
      .fr-time { font-size: 22px; font-weight: 700; color: #f1f5f9; line-height: 1; }
      .fr-city { font-size: 12px; color: #64748b; margin-top: 4px; }
      .fr-date { font-size: 11px; color: #475569; margin-top: 2px; }
    }
    .fr-right { text-align: right; }
    .fr-mid {
      flex: 1; text-align: center;
      .fr-dur { font-size: 12px; color: #64748b; margin-bottom: 6px; }
      .fr-stop { font-size: 11px; color: #10b981; margin-top: 6px; font-weight: 600; }
    }
    .fr-line { display: flex; align-items: center; gap: 0; }
    .fl-dot { width: 6px; height: 6px; border-radius: 50%; background: #334155; flex-shrink: 0; }
    .fl-bar { flex: 1; height: 1px; background: rgba(255,255,255,0.1); }

    .ftags {
      display: flex; flex-direction: column; gap: 6px; width: 90px; flex-shrink: 0;
      .ftag {
        font-size: 10px; font-weight: 600; padding: 3px 8px;
        border-radius: 4px; text-align: center; text-transform: uppercase; letter-spacing: 0.5px;
        background: rgba(255,255,255,0.05); color: #64748b;
        border: 1px solid rgba(255,255,255,0.08);
      }
      .ftag-class { background: rgba(99,102,241,0.1); color: #818cf8; border-color: rgba(99,102,241,0.2); }
      .ftag-warn  { background: rgba(239,68,68,0.1); color: #f87171; border-color: rgba(239,68,68,0.2); }
    }

    .fp {
      width: 140px; flex-shrink: 0; text-align: right;
      .fp-price { font-size: 22px; font-weight: 800; color: #f1f5f9; }
      .fp-per   { font-size: 11px; color: #475569; margin-bottom: 10px; }
    }

    .book-btn {
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: white; border: none; border-radius: 8px;
      padding: 9px 18px; font-size: 13px; font-weight: 600;
      cursor: pointer; transition: all 0.2s; width: 100%;
      &:hover:not(:disabled) { background: linear-gradient(135deg, #818cf8, #6366f1); transform: translateY(-1px); }
      &:disabled { background: rgba(255,255,255,0.08); color: #475569; cursor: not-allowed; transform: none; }
    }

    .empty-box {
      text-align: center; padding: 64px 20px;
      .empty-title { font-size: 18px; font-weight: 600; color: #94a3b8; margin-bottom: 8px; }
      .empty-sub { font-size: 14px; color: #475569; margin-bottom: 20px; }
    }

    /* ── Booking Modal ───────────────────────────────────── */
    .bmodal {
      background: #0d0d22; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px; width: 100%; max-width: 480px;
      padding: 32px; animation: fadeInUp 0.25s ease;
      box-shadow: 0 32px 80px rgba(0,0,0,0.8);
    }

    .bm-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 24px;
      .bm-title { font-size: 20px; font-weight: 700; color: #f1f5f9; margin-bottom: 4px; }
      .bm-sub { font-size: 13px; color: #64748b; }
      .bm-close {
        background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px; color: #94a3b8; padding: 6px 10px;
        cursor: pointer; font-size: 14px; transition: all 0.15s;
        &:hover { background: rgba(239,68,68,0.1); color: #f87171; }
      }
    }

    .bm-route {
      display: flex; align-items: center; gap: 12px;
      background: rgba(99,102,241,0.06); border: 1px solid rgba(99,102,241,0.15);
      border-radius: 12px; padding: 16px 20px; margin-bottom: 24px;
    }
    .bm-point {
      .bm-time { font-size: 22px; font-weight: 700; color: #f1f5f9; }
      .bm-city { font-size: 12px; color: #64748b; margin-top: 2px; }
    }
    .bm-right { text-align: right; }
    .bm-mid {
      flex: 1; text-align: center;
      .bm-dur { font-size: 11px; color: #64748b; margin-bottom: 4px; }
      .bm-arrow { font-size: 12px; color: #475569; letter-spacing: -1px; }
      .bm-nonstop { font-size: 11px; color: #10b981; margin-top: 4px; font-weight: 600; }
    }

    .bm-form {
      display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px;
      .bm-field {
        display: flex; flex-direction: column; gap: 6px;
        label { font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.8px; }
        select {
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px; color: #f1f5f9; padding: 10px 12px;
          font-size: 14px; outline: none; cursor: pointer; font-family: 'Inter', sans-serif;
          option { background: #1a1a3a; }
          &:focus { border-color: rgba(99,102,241,0.5); }
        }
      }
    }

    .bm-total {
      display: flex; justify-content: space-between; align-items: center;
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px; padding: 14px 18px; margin-bottom: 20px;
      .bm-total-label { font-size: 13px; color: #64748b; }
      .bm-total-amt { font-size: 24px; font-weight: 800; color: #f1f5f9; }
    }

    .confirm-btn {
      width: 100%; background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: white; border: none; border-radius: 10px;
      padding: 14px; font-size: 15px; font-weight: 700;
      cursor: pointer; transition: all 0.2s;
      box-shadow: 0 4px 16px rgba(99,102,241,0.35);
      &:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.5); }
      &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    }

    @media (max-width: 900px) {
      .search-wrap, .results-wrap { padding: 0 20px; }
      .sidebar { display: none; }
      .search-row { flex-direction: column; }
      .divider-v { width: 100%; height: 1px; }
      .search-btn { padding: 16px; }
      .fcard-body { flex-wrap: wrap; gap: 16px; }
      .fp { width: auto; }
    }
  `]
})
export class FlightsComponent implements OnInit {
  flights: Flight[] = [];
  loading = false;
  error = '';
  successMsg = '';

  searchForm = { origin: '', destination: '', seats: 1 };

  selectedFlight: Flight | null = null;
  bookingReq: BookingRequest = { flightId: 0, numberOfSeats: 1, passengerClass: 'ECONOMY' };
  totalAmount = 0;
  bookingLoading = false;
  bookingError = '';

  constructor(private flightService: FlightService, private bookingService: BookingService) {}

  ngOnInit(): void { this.loadAll(); }

  loadAll(): void {
    this.loading = true;
    this.flightService.getAllFlights().subscribe({
      next: f => { this.flights = f; this.loading = false; },
      error: () => { this.error = 'Failed to load flights.'; this.loading = false; }
    });
  }

  search(): void {
    this.loading = true; this.error = '';
    this.flightService.searchFlights(this.searchForm).subscribe({
      next: f => { this.flights = f; this.loading = false; },
      error: () => { this.error = 'Search failed.'; this.loading = false; }
    });
  }

  quickSearch(from: string, to: string): void {
    this.searchForm.origin = from;
    this.searchForm.destination = to;
    this.search();
  }

  openBooking(flight: Flight): void {
    this.selectedFlight = flight;
    this.bookingReq = { flightId: flight.id, numberOfSeats: 1, passengerClass: 'ECONOMY' };
    this.totalAmount = flight.price;
    this.bookingError = '';
  }

  closeBooking(): void { this.selectedFlight = null; this.bookingError = ''; }

  calcTotal(): void {
    if (this.selectedFlight) this.totalAmount = this.selectedFlight.price * this.bookingReq.numberOfSeats;
  }

  confirmBooking(): void {
    this.bookingLoading = true; this.bookingError = '';
    this.bookingService.createBooking(this.bookingReq).subscribe({
      next: () => {
        this.bookingLoading = false;
        this.successMsg = 'Booking confirmed! Awaiting admin approval. View it in My Bookings.';
        this.closeBooking(); this.loadAll();
        setTimeout(() => this.successMsg = '', 6000);
      },
      error: (err) => {
        this.bookingLoading = false;
        this.bookingError = err?.error?.message || 'Booking failed. Try again.';
      }
    });
  }

  formatDuration(minutes: number): string {
    if (!minutes) return '';
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  }
}
