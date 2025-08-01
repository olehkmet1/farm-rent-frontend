import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentTypeSelector } from './equipment-type-selector';

describe('EquipmentTypeSelector', () => {
  let component: EquipmentTypeSelector;
  let fixture: ComponentFixture<EquipmentTypeSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipmentTypeSelector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentTypeSelector);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
