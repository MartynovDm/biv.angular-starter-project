import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculationPriceComponent } from './calculation-price.component';

describe('CalculationPriceComponent', () => {
  let component: CalculationPriceComponent;
  let fixture: ComponentFixture<CalculationPriceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculationPriceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CalculationPriceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
