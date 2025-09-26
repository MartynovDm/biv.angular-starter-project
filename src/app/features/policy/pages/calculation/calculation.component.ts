import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CalculationPriceComponent } from './components/calculation-price/calculation-price.component';
import { CalculationPromoComponent } from './components/calculation-promo/calculation-promo.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CalculationService } from './services/calculation.service';

@Component({
  selector: 'app-calculation',
  standalone: true,
  imports: [CalculationPriceComponent, CalculationPromoComponent],
  templateUrl: './calculation.component.html',
  styleUrl: './calculation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculationComponent {
  priceForm = new FormGroup({
    priceAmount: new FormControl(null, [Validators.required]),
    maxPrice: new FormControl(null, [Validators.required]),
  });

  promoForm = new FormGroup({
    promoSysName: new FormControl(null, [Validators.required]),
    promoValue: new FormControl(null, [Validators.required]),
  });

  calculationForm = new FormGroup({
    price: this.priceForm,
    promo: this.promoForm,
    isCalculationAccepted: new FormControl(false),
  });

  calculationService = inject(CalculationService);

  calculate() {
    this.calculationService.calculate(this.calculationForm.getRawValue());
  }
}
