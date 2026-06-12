import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingPremium } from './upcoming-premium';

describe('UpcomingPremium', () => {
  let component: UpcomingPremium;
  let fixture: ComponentFixture<UpcomingPremium>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingPremium]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingPremium);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
