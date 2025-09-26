import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyHeaderComponent } from './policy-header.component';

describe('PolicyHeaderComponent', () => {
  let component: PolicyHeaderComponent;
  let fixture: ComponentFixture<PolicyHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PolicyHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
