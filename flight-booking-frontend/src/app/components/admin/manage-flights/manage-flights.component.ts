import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FlightService } from '../../../services/flight.service';
import { Flight } from '../../../models/models';

@Component({
  selector: 'app-manage-flights',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="page-container animate-fade-up">
      <div class="page-header d-flex justify-between align-center">
        <div>
          <h1>Manage Flights</h1>
          <p>Add, edit and manage flight routes</p>
        </div>
        <button class="btn btn-primary" (click)="openForm()" id="add-flight-btn">
          <span class="material-icons">add</span> Add Flight
        </button>
      </div>

      <div class="alert alert-success" *ngIf="successMsg">
        <span class="material-icons">check_circle</span> {{ successMsg }}
      </div>
      <div class="alert alert-error" *ngIf="error">
        <span class="material-icons">error_outline</span> {{ error }}
      </div>

      <!-- Flights Table -->
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Flight #</th>
              <th>Airline</th>
              <th>Route</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Seats</th>
              <th>Price</th>
              <th>Class</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let f of flights">
              <td><strong>{{ f.flightNumber }}</strong></td>
              <td>{{ f.airline }}</td>
              <td>
                <div style="display:flex;align-items:center;gap:6px;font-size:13px">
                  {{ f.origin }} <span class="material-icons" style="font-size:14px;color:#6366f1">arrow_forward</span> {{ f.destination }}
                </div>
              </td>
              <td>{{ f.departureTime | date:'MMM dd HH:mm' }}</td>
              <td>{{ f.arrivalTime | date:'MMM dd HH:mm' }}</td>
              <td>
                <span style="color:#10b981;font-weight:600">{{ f.availableSeats }}</span>
                <span style="color:#64748b">/{{ f.totalSeats }}</span>
              </td>
              <td>₹{{ f.price | number }}</td>
              <td><span class="badge badge-{{ f.flightClass.toLowerCase() }}">{{ f.flightClass }}</span></td>
              <td>
                <span class="badge" [ngClass]="{
                  'badge-scheduled': f.status === 'SCHEDULED',
                  'badge-cancelled': f.status === 'CANCELLED',
                  'badge-approved': f.status === 'COMPLETED',
                  'badge-pending': f.status === 'DELAYED'
                }">{{ f.status }}</span>
              </td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-secondary btn-icon" (click)="editFlight(f)" title="Edit"
                    [id]="'edit-flight-' + f.id">
                    <span class="material-icons">edit</span>
                  </button>
                  <button class="btn btn-danger btn-icon" (click)="deleteFlight(f.id)" title="Delete"
                    [id]="'delete-flight-' + f.id">
                    <span class="material-icons">delete</span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="empty-state" *ngIf="flights.length === 0">
          <span class="material-icons">airplanemode_inactive</span>
          <h3>No flights yet</h3>
          <p>Add your first flight to get started.</p>
        </div>
      </div>
    </div>

    <!-- Flight Form Modal -->
    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal-box modal-box-lg" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>{{ editMode ? 'Edit Flight' : 'Add New Flight' }}</h2>
          <button class="close-btn" (click)="closeForm()">
            <span class="material-icons">close</span>
          </button>
        </div>

        <form (ngSubmit)="saveFlight()">
          <div class="form-grid">
            <div class="form-group">
              <label>Flight Number *</label>
              <input type="text" class="form-control" [(ngModel)]="formData.flightNumber"
                name="flightNumber" required placeholder="e.g. SW101" id="form-flight-number">
            </div>
            <div class="form-group">
              <label>Airline *</label>
              <input type="text" class="form-control" [(ngModel)]="formData.airline"
                name="airline" required placeholder="e.g. SkyWings Airlines" id="form-airline">
            </div>
            <div class="form-group">
              <label>Origin *</label>
              <input type="text" class="form-control" [(ngModel)]="formData.origin"
                name="origin" required placeholder="e.g. Mumbai (BOM)" id="form-origin">
            </div>
            <div class="form-group">
              <label>Destination *</label>
              <input type="text" class="form-control" [(ngModel)]="formData.destination"
                name="destination" required placeholder="e.g. Delhi (DEL)" id="form-destination">
            </div>
            <div class="form-group">
              <label>Departure Time *</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="formData.departureTime"
                name="departureTime" required id="form-departure">
            </div>
            <div class="form-group">
              <label>Arrival Time *</label>
              <input type="datetime-local" class="form-control" [(ngModel)]="formData.arrivalTime"
                name="arrivalTime" required id="form-arrival">
            </div>
            <div class="form-group">
              <label>Total Seats *</label>
              <input type="number" class="form-control" [(ngModel)]="formData.totalSeats"
                name="totalSeats" required min="1" id="form-total-seats">
            </div>
            <div class="form-group">
              <label>Available Seats</label>
              <input type="number" class="form-control" [(ngModel)]="formData.availableSeats"
                name="availableSeats" id="form-avail-seats">
            </div>
            <div class="form-group">
              <label>Price per Seat (₹) *</label>
              <input type="number" class="form-control" [(ngModel)]="formData.price"
                name="price" required min="0" step="0.01" id="form-price">
            </div>
            <div class="form-group">
              <label>Class *</label>
              <select class="form-control" [(ngModel)]="formData.flightClass" name="flightClass" required id="form-class">
                <option value="ECONOMY">Economy</option>
                <option value="BUSINESS">Business</option>
                <option value="FIRST">First Class</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select class="form-control" [(ngModel)]="formData.status" name="status" id="form-status">
                <option value="SCHEDULED">Scheduled</option>
                <option value="DELAYED">Delayed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            <div class="form-group">
              <label>Aircraft Type</label>
              <input type="text" class="form-control" [(ngModel)]="formData.aircraftType"
                name="aircraftType" placeholder="e.g. Boeing 737" id="form-aircraft">
            </div>
            <div class="form-group">
              <label>Terminal</label>
              <input type="text" class="form-control" [(ngModel)]="formData.terminal"
                name="terminal" placeholder="e.g. T2" id="form-terminal">
            </div>
            <div class="form-group">
              <label>Gate</label>
              <input type="text" class="form-control" [(ngModel)]="formData.gate"
                name="gate" placeholder="e.g. G12" id="form-gate">
            </div>
          </div>

          <div class="alert alert-error" *ngIf="formError">
            <span class="material-icons">error_outline</span> {{ formError }}
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="closeForm()" id="cancel-form-btn">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="formLoading" id="save-flight-btn">
              <span class="spinner" *ngIf="formLoading"></span>
              <span class="material-icons" *ngIf="!formLoading">save</span>
              {{ formLoading ? 'Saving...' : (editMode ? 'Update Flight' : 'Add Flight') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    .action-btns {
      display: flex;
      gap: 6px;
    }

    @media (max-width: 600px) {
      .form-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ManageFlightsComponent implements OnInit {
  flights: Flight[] = [];
  showForm = false;
  editMode = false;
  editId: number | null = null;
  formData: Partial<Flight> = {};
  loading = false;
  error = '';
  successMsg = '';
  formError = '';
  formLoading = false;

  constructor(private flightService: FlightService) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  loadFlights(): void {
    this.flightService.getAllFlights().subscribe({
      next: f => this.flights = f,
      error: () => this.error = 'Failed to load flights.'
    });
  }

  openForm(): void {
    this.editMode = false;
    this.editId = null;
    this.formData = { flightClass: 'ECONOMY', status: 'SCHEDULED', totalSeats: 180, availableSeats: 180 };
    this.formError = '';
    this.showForm = true;
  }

  editFlight(f: Flight): void {
    this.editMode = true;
    this.editId = f.id;
    this.formData = {
      ...f,
      departureTime: this.toDatetimeLocal(f.departureTime),
      arrivalTime: this.toDatetimeLocal(f.arrivalTime)
    };
    this.formError = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.formError = '';
  }

  saveFlight(): void {
    this.formLoading = true;
    this.formError = '';

    const payload = {
      ...this.formData,
      departureTime: this.formData.departureTime ? new Date(this.formData.departureTime as any).toISOString() : undefined,
      arrivalTime: this.formData.arrivalTime ? new Date(this.formData.arrivalTime as any).toISOString() : undefined,
    };

    const obs = this.editMode
      ? this.flightService.updateFlight(this.editId!, payload)
      : this.flightService.createFlight(payload);

    obs.subscribe({
      next: () => {
        this.formLoading = false;
        this.successMsg = `Flight ${this.editMode ? 'updated' : 'added'} successfully!`;
        this.closeForm();
        this.loadFlights();
        setTimeout(() => this.successMsg = '', 4000);
      },
      error: (err) => {
        this.formLoading = false;
        this.formError = err?.error?.message || 'Failed to save flight.';
      }
    });
  }

  deleteFlight(id: number): void {
    if (!confirm('Delete this flight? This cannot be undone.')) return;
    this.flightService.deleteFlight(id).subscribe({
      next: () => {
        this.successMsg = 'Flight deleted.';
        this.loadFlights();
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: () => this.error = 'Failed to delete flight.'
    });
  }

  private toDatetimeLocal(dt: string): string {
    if (!dt) return '';
    const d = new Date(dt);
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
}
