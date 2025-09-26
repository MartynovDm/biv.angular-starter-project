import { inject, InjectionToken } from '@angular/core';

export const PAGE_NAME = new InjectionToken<string>('PAGE_NAME');

export abstract class CalculationBaseComponent {
  abstract type: string;

  private readonly pageNameDI = inject(PAGE_NAME);

  constructor(private readonly pageName: string) {}

  accept(): void {
    console.log('Страница:', this.pageName);
    console.log('Страница DI:', this.pageNameDI);
    console.log('Форма принята:', this.type);
  }
}
