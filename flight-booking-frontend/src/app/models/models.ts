export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passportNumber: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
  userId: number;
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  passportNumber: string;
}

export interface Flight {
  id: number;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  totalSeats: number;
  availableSeats: number;
  price: number;
  flightClass: string;
  status: string;
  aircraftType: string;
  terminal: string;
  gate: string;
  durationMinutes: number;
}

export interface Booking {
  id: number;
  bookingReference: string;
  userId: number;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  passportNumber: string;
  flightId: number;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  numberOfSeats: number;
  totalAmount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  seatNumbers: string;
  specialRequests: string;
  mealPreference: string;
  bookingDate: string;
  approvedAt: string;
  approvedByName: string;
  adminRemarks: string;
  passengerClass: string;
}

export interface BookingRequest {
  flightId: number;
  numberOfSeats: number;
  seatNumbers?: string;
  specialRequests?: string;
  mealPreference?: string;
  passengerClass?: string;
}

export interface DashboardStats {
  totalFlights: number;
  totalUsers: number;
  totalBookings: number;
  pendingBookings: number;
  approvedBookings: number;
  rejectedBookings: number;
  scheduledFlights: number;
  cancelledFlights: number;
}
