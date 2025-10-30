import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { EquipmentSearchComponent } from './equipment-search';

describe('EquipmentSearchComponent', () => {
  let component: EquipmentSearchComponent;
  let fixture: ComponentFixture<EquipmentSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentSearchComponent],
      imports: [ReactiveFormsModule, NoopAnimationsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit search filters when form changes', (done) => {
    spyOn(component.searchFilters, 'emit');
    
    component.searchForm.patchValue({
      query: 'tractor',
      category: 'tractors'
    });

    setTimeout(() => {
      expect(component.searchFilters.emit).toHaveBeenCalled();
      done();
    }, 600); // Wait for debounce time
  });

  it('should toggle advanced search visibility', () => {
    expect(component.isAdvancedSearchVisible).toBe(false);
    
    component.toggleAdvancedSearch();
    expect(component.isAdvancedSearchVisible).toBe(true);
    
    component.toggleAdvancedSearch();
    expect(component.isAdvancedSearchVisible).toBe(false);
  });

  it('should clear filters', () => {
    component.searchForm.patchValue({
      query: 'test',
      category: 'tractors',
      minPrice: 100
    });

    component.onClearFilters();

    expect(component.searchForm.value.query).toBe('');
    expect(component.searchForm.value.category).toBe('');
    expect(component.searchForm.value.minPrice).toBe('');
    expect(component.searchForm.value.available).toBe(true);
  });
});
