import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IBooking, BookingStatus, PaymentStatus } from '../interfaces/booking.interface';
import { environment } from '../../../environments/environment';

export interface ICreateBookingRequest {
  equipmentId: string;
  startDate: string;
  endDate: string;
  rateType: 'hourly' | 'daily' | 'weekly' | 'monthly';
  notes?: string;
}

export interface IUpdateBookingRequest {
  status?: BookingStatus;
  paymentStatus?: PaymentStatus;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingsService {
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(): Observable<IBooking[]> {
    return this.http.get<IBooking[]>(`${this.API_URL}/bookings`);
  }

  getById(id: string): Observable<IBooking> {
    return this.http.get<IBooking>(`${this.API_URL}/bookings/${id}`);
  }

  create(booking: ICreateBookingRequest): Observable<IBooking> {
    return this.http.post<IBooking>(`${this.API_URL}/bookings`, booking);
  }

  update(id: string, booking: IUpdateBookingRequest): Observable<IBooking> {
    return this.http.patch<IBooking>(`${this.API_URL}/bookings/${id}`, booking);
  }

  cancel(id: string): Observable<IBooking> {
    return this.http.post<IBooking>(`${this.API_URL}/bookings/${id}/cancel`, {});
  }
} 