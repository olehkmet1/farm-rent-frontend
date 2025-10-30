import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EquipmentType, EQUIPMENT_TYPE_CATEGORIES } from '../../../../shared/enums/equipment-types.enum';
import { EquipmentCategory } from '../../../interfaces/equipment.interface';
import { IEquipmentFilters } from '../../../services/equipment.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-equipment-search',
  standalone: false,
  templateUrl: './equipment-search.html',
  styleUrl: './equipment-search.scss'
})
export class EquipmentSearchComponent implements OnInit {
  @Output() searchFilters = new EventEmitter<IEquipmentFilters>();

  searchForm: FormGroup;
  isAdvancedSearchVisible = false;
  
  equipmentTypes = Object.values(EquipmentType);
  categories = Object.values(EquipmentCategory);
  
  conditionOptions = [
    { value: 'excellent', label: 'Excellent' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
    { value: 'poor', label: 'Poor' }
  ];

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      query: [''],
      equipmentType: [''],
      category: [''],
      condition: [''],
      minPrice: [''],
      maxPrice: [''],
      location: [''],
      available: [true]
    });
  }

  ngOnInit(): void {
    // Listen to form changes with debouncing for better performance
    this.searchForm.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(filters => {
      this.emitSearchFilters(filters);
    });
  }

  onSearch(): void {
    const filters = this.searchForm.value;
    this.emitSearchFilters(filters);
  }

  onClearFilters(): void {
    this.searchForm.reset({
      available: true
    });
  }

  toggleAdvancedSearch(): void {
    this.isAdvancedSearchVisible = !this.isAdvancedSearchVisible;
  }

  private emitSearchFilters(filters: any): void {
    const searchFilters: IEquipmentFilters = {
      category: filters.category || undefined,
      location: filters.location || undefined,
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      available: filters.available,
      query: filters.query || undefined
    };

    this.searchFilters.emit(searchFilters);
  }

  getEquipmentTypesByCategory(): Record<string, EquipmentType[]> {
    const grouped: Record<string, EquipmentType[]> = {};
    
    this.equipmentTypes.forEach(type => {
      const category = EQUIPMENT_TYPE_CATEGORIES[type];
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(type);
    });

    return grouped;
  }

  formatDisplayText(text: string): string {
    return text.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  }
}
