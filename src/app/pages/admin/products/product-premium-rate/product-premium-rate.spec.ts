import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductPremiumRate } from './product-premium-rate';

describe('ProductPremiumRate', () => {
  let component: ProductPremiumRate;
  let fixture: ComponentFixture<ProductPremiumRate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductPremiumRate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductPremiumRate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
