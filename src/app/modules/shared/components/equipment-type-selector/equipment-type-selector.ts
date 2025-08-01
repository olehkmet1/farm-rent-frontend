import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquipmentType, EQUIPMENT_TYPE_LABELS, EQUIPMENT_TYPE_CATEGORIES } from '../../enums/equipment-types.enum';

@Component({
  selector: 'app-equipment-type-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './equipment-type-selector.html',
  styleUrl: './equipment-type-selector.scss'
})
export class EquipmentTypeSelectorComponent implements OnInit {
  @Input() selectedType: EquipmentType | '' = '';
  @Input() placeholder: string = 'Select Equipment Type';
  @Input() showCategory: boolean = true;
  @Input() filterByCategory: string | null = null;
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;
  
  @Output() typeSelected = new EventEmitter<EquipmentType>();

  equipmentTypes: Array<{
    value: EquipmentType;
    label: string;
    category: string;
  }> = [];

  ngOnInit(): void {
    this.initializeEquipmentTypes();
  }

  private initializeEquipmentTypes(): void {
    let types = Object.values(EquipmentType).map(type => ({
      value: type,
      label: EQUIPMENT_TYPE_LABELS[type],
      category: EQUIPMENT_TYPE_CATEGORIES[type]
    }));

    // Filter by category if specified
    if (this.filterByCategory) {
      types = types.filter(type => type.category === this.filterByCategory);
    }

    this.equipmentTypes = types;
  }

  onTypeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const selectedValue = select.value as EquipmentType;
    
    if (selectedValue) {
      this.selectedType = selectedValue;
      this.typeSelected.emit(selectedValue);
    }
  }

  getEquipmentTypesByCategory(): Record<string, Array<{value: EquipmentType, label: string}>> {
    const grouped: Record<string, Array<{value: EquipmentType, label: string}>> = {};
    
    this.equipmentTypes.forEach(type => {
      if (!grouped[type.category]) {
        grouped[type.category] = [];
      }
      grouped[type.category].push({
        value: type.value,
        label: type.label
      });
    });

    return grouped;
  }
}
