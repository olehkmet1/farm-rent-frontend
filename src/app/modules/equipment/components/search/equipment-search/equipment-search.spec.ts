import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentSearch } from './equipment-search';

describe('EquipmentSearch', () => {
  let component: EquipmentSearch;
  let fixture: ComponentFixture<EquipmentSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
