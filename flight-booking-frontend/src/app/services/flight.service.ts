import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Flight } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FlightService {
  private readonly API = 'http://localhost:8080/api/flights';

  constructor(private http: HttpClient) {}

  getAllFlights(): Observable<Flight[]> {
    return this.http.get<Flight[]>(this.API);
  }

  getFlightById(id: number): Observable<Flight> {
    return this.http.get<Flight>(`${this.API}/${id}`);
  }

  searchFlights(params: {
    origin?: string;
    destination?: string;
    fromDate?: string;
    seats?: number;
    status?: string;
  }): Observable<Flight[]> {
    let httpParams = new HttpParams();
    if (params.origin) httpParams = httpParams.set('origin', params.origin);
    if (params.destination) httpParams = httpParams.set('destination', params.destination);
    if (params.fromDate) httpParams = httpParams.set('fromDate', params.fromDate);
    if (params.seats) httpParams = httpParams.set('seats', params.seats.toString());
    if (params.status) httpParams = httpParams.set('status', params.status);
    return this.http.get<Flight[]>(`${this.API}/search`, { params: httpParams });
  }

  createFlight(flight: Partial<Flight>): Observable<Flight> {
    return this.http.post<Flight>(this.API, flight);
  }

  updateFlight(id: number, flight: Partial<Flight>): Observable<Flight> {
    return this.http.put<Flight>(`${this.API}/${id}`, flight);
  }

  deleteFlight(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
