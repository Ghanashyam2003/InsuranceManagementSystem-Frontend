import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumReport } from './premium-report';

describe('PremiumReport', () => {
  let component: PremiumReport;
  let fixture: ComponentFixture<PremiumReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremiumReport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumReport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
