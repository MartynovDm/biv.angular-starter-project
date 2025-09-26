import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-calculation-price',
  standalone: true,
  imports: [],
  templateUrl: './calculation-price.component.html',
  styleUrls: ['./calculation-price.component.scss', '../../calculation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculationPriceComponent {
  @Input({ required: true })
  calculationPriceForm = new FormGroup({});
}
