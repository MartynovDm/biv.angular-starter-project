import { ChangeDetectionStrategy, Component, Inject, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CalculationBaseComponent } from '../../classes/calculation-base.component';

@Component({
  selector: 'app-calculation-price',
  standalone: true,
  imports: [],
  templateUrl: './calculation-price.component.html',
  styleUrls: ['./calculation-price.component.scss', '../../calculation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculationPriceComponent extends CalculationBaseComponent {
  @Input({ required: true })
  calculationPriceForm = new FormGroup({});

  type = 'price';

  constructor() {
    super('price');
  }
}
