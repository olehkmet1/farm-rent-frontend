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

  loadEquipment(): void {
    this.isLoading = true;
    
    const filters: IEquipmentFilters = {
      available: this.showOnlyAvailable ? true : undefined
    };

    this.equipmentService.getAll(filters).subscribe({
      next: (equipment) => {
        this.equipment = equipment;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading equipment:', error);
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredEquipment = this.equipment.filter(item => {
      // Search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        const matchesSearch = 
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.model.toLowerCase().includes(query);
        
        if (!matchesSearch) return false;
      }

      // Category filter
      if (this.selectedCategory && item.category !== this.selectedCategory) {
        return false;
      }

      // Price filter
      if (item.dailyRate < this.priceRange.min || item.dailyRate > this.priceRange.max) {
        return false;
      }

      return true;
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
    // Update local filters based on search component
    this.selectedCategory = filters.category || '';
    this.priceRange.min = filters.minPrice || 0;
    this.priceRange.max = filters.maxPrice || 1000;
    this.showOnlyAvailable = filters.available || false;
    
    // Reload equipment with new filters
    this.loadEquipment();
  }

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