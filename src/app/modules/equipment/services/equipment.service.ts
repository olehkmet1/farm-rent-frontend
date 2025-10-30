import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IEquipment, EquipmentCategory } from '../interfaces/equipment.interface';
import { EquipmentType } from '../../shared/enums/equipment-types.enum';
import { environment } from '../../../environments/environment';

export interface IEquipmentFilters {
  category?: EquipmentCategory;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  available?: boolean;
  query?: string;
}

export interface ICreateEquipmentRequest {
  title: string;
  description: string;
  equipmentType: EquipmentType;
  category: EquipmentCategory;
  subcategory: string;
  brand: string;
  model: string;
  year: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  hourlyRate: number;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  images: string[];
  specifications: Record<string, any>;
}

export interface IUpdateEquipmentRequest {
  title?: string;
  description?: string;
  category?: EquipmentCategory;
  subcategory?: string;
  brand?: string;
  model?: string;
  year?: number;
  condition?: 'excellent' | 'good' | 'fair' | 'poor';
  hourlyRate?: number;
  dailyRate?: number;
  weeklyRate?: number;
  monthlyRate?: number;
  isAvailable?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {
  private readonly API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(filters?: IEquipmentFilters): Observable<IEquipment[]> {
    let params = new HttpParams();
    
    if (filters?.category) {
      params = params.set('category', filters.category);
    }
    if (filters?.location) {
      params = params.set('location', filters.location);
    }
    if (filters?.minPrice !== undefined) {
      params = params.set('minPrice', filters.minPrice.toString());
    }
    if (filters?.maxPrice !== undefined) {
      params = params.set('maxPrice', filters.maxPrice.toString());
    }
    if (filters?.available !== undefined) {
      params = params.set('available', filters.available.toString());
    }
    if (filters?.query) {
      params = params.set('q', filters.query);
    }

    return this.http.get<IEquipment[]>(`${this.API_URL}/equipment`, { params });
  }

  getById(id: string): Observable<IEquipment> {
    return this.http.get<IEquipment>(`${this.API_URL}/equipment/${id}`);
  }

  search(query: string): Observable<IEquipment[]> {
    return this.http.get<IEquipment[]>(`${this.API_URL}/equipment/search`, {
      params: { q: query }
    });
  }

  getMyEquipment(): Observable<IEquipment[]> {
    return this.http.get<IEquipment[]>(`${this.API_URL}/equipment/my-equipment`);
  }

  create(equipment: ICreateEquipmentRequest): Observable<IEquipment> {
    return this.http.post<IEquipment>(`${this.API_URL}/equipment`, equipment);
  }

  update(id: string, equipment: IUpdateEquipmentRequest): Observable<IEquipment> {
    return this.http.patch<IEquipment>(`${this.API_URL}/equipment/${id}`, equipment);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/equipment/${id}`);
  }
} 