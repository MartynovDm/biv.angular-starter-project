import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CalculationBaseComponent, PAGE_NAME } from '../../classes/calculation-base.component';

@Component({
  selector: 'app-calculation-promo',
  standalone: true,
  imports: [],
  templateUrl: './calculation-promo.component.html',
  styleUrl: './calculation-promo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: PAGE_NAME, useValue: 'promo' }],
})
export class CalculationPromoComponent extends CalculationBaseComponent {
  @Input({ required: true })
  calculationPromoForm = new FormGroup({});

  type = 'promo';
}
