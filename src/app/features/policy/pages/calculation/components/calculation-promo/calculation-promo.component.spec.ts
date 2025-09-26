import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculationPromoComponent } from './calculation-promo.component';

describe('CalculationPromoComponent', () => {
  let component: CalculationPromoComponent;
  let fixture: ComponentFixture<CalculationPromoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculationPromoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CalculationPromoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
