import { Routes } from '@angular/router';
import { authGuard, adminGuard, userGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/user/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard, userGuard]
  },
  {
    path: 'flights',
    loadComponent: () => import('./components/user/flights/flights.component').then(m => m.FlightsComponent),
    canActivate: [authGuard, userGuard]
  },
  {
    path: 'my-bookings',
    loadComponent: () => import('./components/user/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent),
    canActivate: [authGuard, userGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/flights',
    loadComponent: () => import('./components/admin/manage-flights/manage-flights.component').then(m => m.ManageFlightsComponent),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/bookings',
    loadComponent: () => import('./components/admin/manage-bookings/manage-bookings.component').then(m => m.ManageBookingsComponent),
    canActivate: [authGuard, adminGuard]
  },
  { path: '**', redirectTo: 'login' }
];
