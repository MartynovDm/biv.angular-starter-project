import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-calculation-promo',
  standalone: true,
  imports: [],
  templateUrl: './calculation-promo.component.html',
  styleUrl: './calculation-promo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculationPromoComponent {
  @Input({ required: true })
  calculationPromoForm = new FormGroup({});
}
