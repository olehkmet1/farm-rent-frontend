import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EquipmentService, IEquipmentFilters } from '../../services/equipment.service';
import { IEquipment, EquipmentCategory } from '../../interfaces/equipment.interface';
import { RoleGuardService } from '../../../shared/services/role-guard.service';

@Component({
  selector: 'app-equipment-list',
  standalone: false,
  templateUrl: './equipment-list.component.html',
  styleUrls: ['./equipment-list.component.scss']
})
export class EquipmentListComponent implements OnInit {
  equipment: IEquipment[] = [];
  filteredEquipment: IEquipment[] = [];
  isLoading = false;
  searchQuery = '';
  selectedCategory: EquipmentCategory | '' = '';
  priceRange = { min: 0, max: 1000 };
  showOnlyAvailable = false;

  categories = [
    { value: '', label: 'All Categories' },
    { value: EquipmentCategory.TRACTORS, label: 'Tractors' },
    { value: EquipmentCategory.HARVESTERS, label: 'Harvesters' },
    { value: EquipmentCategory.PLANTING_EQUIPMENT, label: 'Planting Equipment' },
    { value: EquipmentCategory.IRRIGATION, label: 'Irrigation' },
    { value: EquipmentCategory.LIVESTOCK_EQUIPMENT, label: 'Livestock Equipment' },
    { value: EquipmentCategory.TOOLS, label: 'Tools' },
    { value: EquipmentCategory.OTHER, label: 'Other' }
  ];

  constructor(
    private equipmentService: EquipmentService,
    private router: Router,
    private roleGuardService: RoleGuardService
  ) {}

  ngOnInit(): void {
    this.loadEquipment();
  }

  loadEquipment(filters?: IEquipmentFilters): void {
    this.isLoading = true;
    
    const effectiveFilters: IEquipmentFilters = filters || {
      available: this.showOnlyAvailable ? true : undefined
    };

    this.equipmentService.getAll(effectiveFilters).subscribe({
      next: (equipment) => {
        this.equipment = equipment;
        this.filteredEquipment = [...this.equipment];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading equipment:', error);
        this.isLoading = false;
      }
    });
  }

  private applyLocalFilters(filters: IEquipmentFilters): void {
    this.filteredEquipment = this.equipment.filter(item => {
      // Category filter
      if (filters.category && item.category !== filters.category) {
        return false;
      }

      // Location filter
      if (filters.location) {
        const location = filters.location.toLowerCase();
        const matchesLocation = 
          item.location.city.toLowerCase().includes(location) ||
          item.location.state.toLowerCase().includes(location) ||
          item.location.zipCode.includes(location);
        
        if (!matchesLocation) return false;
      }

      // Price filter
      if (filters.minPrice !== undefined && item.dailyRate < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice !== undefined && item.dailyRate > filters.maxPrice) {
        return false;
      }

      // Availability filter
      if (filters.available !== undefined && item.isAvailable !== filters.available) {
        return false;
      }

      return true;
    });
  }

  applyFilters(): void {
    // Legacy method - kept for backward compatibility
    this.applyLocalFilters({
      category: this.selectedCategory || undefined,
      minPrice: this.priceRange.min,
      maxPrice: this.priceRange.max,
      available: this.showOnlyAvailable ? true : undefined
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onCategoryChange(): void {
    this.applyFilters();
  }

  onPriceRangeChange(): void {
    this.applyFilters();
  }

  onAvailabilityChange(): void {
    this.loadEquipment();
  }

  onSearchFilters(filters: IEquipmentFilters): void {
    // Store search filters
    this.currentFilters = filters;
    
    // If there's a query, use server-side search
    if (filters.query) {
      this.loadEquipment(filters);
    } else {
      // Otherwise, filter locally
      this.applyLocalFilters(filters);
    }
  }

  private currentFilters: IEquipmentFilters = {};

  viewEquipment(id: string): void {
    this.router.navigate(['/equipment', id]);
  }

  createEquipment(): void {
    this.router.navigate(['/equipment/create']);
  }

  canCreateEquipment(): boolean {
    return this.roleGuardService.canCreateEquipment();
  }

  getEquipmentImage(equipment: IEquipment): string {
    return equipment.images && equipment.images.length > 0 
      ? equipment.images[0] 
      : 'assets/images/placeholder-equipment.jpg';
  }

  formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }
} 