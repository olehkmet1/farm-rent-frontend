import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EquipmentService, ICreateEquipmentRequest } from '../../../services/equipment.service';
import { EquipmentCategory, IEquipment } from '../../../interfaces/equipment.interface';
import { EquipmentType, EQUIPMENT_TYPE_LABELS, EQUIPMENT_TYPE_CATEGORIES } from '../../../../shared/enums/equipment-types.enum';

@Component({
  selector: 'app-equipment-create',
  standalone: false,
  templateUrl: './equipment-create.html',
  styleUrl: './equipment-create.scss'
})
export class EquipmentCreate implements OnInit {
  equipmentForm: FormGroup;
  isLoading = false;
  equipmentTypes = Object.values(EquipmentType).map(type => ({
    value: type,
    label: EQUIPMENT_TYPE_LABELS[type],
    category: EQUIPMENT_TYPE_CATEGORIES[type]
  }));

  categories = [
    { value: EquipmentCategory.TRACTORS, label: 'Tractors' },
    { value: EquipmentCategory.HARVESTERS, label: 'Harvesters' },
    { value: EquipmentCategory.PLANTING_EQUIPMENT, label: 'Planting Equipment' },
    { value: EquipmentCategory.IRRIGATION, label: 'Irrigation' },
    { value: EquipmentCategory.LIVESTOCK_EQUIPMENT, label: 'Livestock Equipment' },
    { value: EquipmentCategory.TOOLS, label: 'Tools' },
    { value: EquipmentCategory.OTHER, label: 'Other' }
  ];

  constructor(
    private fb: FormBuilder,
    private equipmentService: EquipmentService,
    private router: Router
  ) {
    this.equipmentForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      equipmentType: ['', [Validators.required]],
      category: ['', [Validators.required]],
      subcategory: ['', [Validators.required]],
      brand: ['', [Validators.required]],
      model: ['', [Validators.required]],
      year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
      condition: ['good', [Validators.required]],
      hourlyRate: ['', [Validators.required, Validators.min(0)]],
      dailyRate: ['', [Validators.required, Validators.min(0)]],
      weeklyRate: ['', [Validators.required, Validators.min(0)]],
      monthlyRate: ['', [Validators.required, Validators.min(0)]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.equipmentForm.valid) {
      this.isLoading = true;
      const formValue = this.equipmentForm.value;
      
      const createRequest: ICreateEquipmentRequest = {
        title: formValue.title,
        description: formValue.description,
        equipmentType: formValue.equipmentType,
        category: formValue.category,
        subcategory: formValue.subcategory,
        brand: formValue.brand,
        model: formValue.model,
        year: formValue.year,
        condition: formValue.condition,
        hourlyRate: formValue.hourlyRate,
        dailyRate: formValue.dailyRate,
        weeklyRate: formValue.weeklyRate,
        monthlyRate: formValue.monthlyRate,
        location: {
          latitude: 0, // TODO: Add geocoding
          longitude: 0, // TODO: Add geocoding
          address: formValue.address,
          city: formValue.city,
          state: formValue.state,
          zipCode: formValue.zipCode
        },
        images: [], // TODO: Add image upload
        specifications: {} // TODO: Add dynamic specifications
      };

      this.equipmentService.create(createRequest).subscribe({
        next: (equipment: IEquipment) => {
          this.router.navigate(['/equipment', equipment.id]);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error creating equipment:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/equipment']);
  }
}
