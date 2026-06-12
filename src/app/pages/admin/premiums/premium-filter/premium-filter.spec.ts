import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumFilter } from './premium-filter';

describe('PremiumFilter', () => {
  let component: PremiumFilter;
  let fixture: ComponentFixture<PremiumFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremiumFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
