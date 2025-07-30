import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentEdit } from './equipment-edit';

describe('EquipmentEdit', () => {
  let component: EquipmentEdit;
  let fixture: ComponentFixture<EquipmentEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
