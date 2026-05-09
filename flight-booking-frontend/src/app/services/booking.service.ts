import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking, BookingRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly API = 'http://localhost:8080/api/bookings';

  constructor(private http: HttpClient) {}

  createBooking(req: BookingRequest): Observable<Booking> {
    return this.http.post<Booking>(this.API, req);
  }

  getMyBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.API}/my-bookings`);
  }

  getBookingById(id: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.API}/${id}`);
  }

  cancelBooking(id: number): Observable<Booking> {
    return this.http.patch<Booking>(`${this.API}/${id}/cancel`, {});
  }

  // Admin
  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.API}/all`);
  }

  getBookingsByStatus(status: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.API}/status/${status}`);
  }

  processBookingAction(id: number, action: string, remarks?: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.API}/${id}/action`, { action, adminRemarks: remarks });
  }
}
