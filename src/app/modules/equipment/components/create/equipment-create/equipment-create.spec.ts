import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentCreate } from './equipment-create';

describe('EquipmentCreate', () => {
  let component: EquipmentCreate;
  let fixture: ComponentFixture<EquipmentCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
