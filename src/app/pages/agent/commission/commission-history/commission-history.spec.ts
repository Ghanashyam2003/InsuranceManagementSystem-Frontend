import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommissionHistory } from './commission-history';

describe('CommissionHistory', () => {
  let component: CommissionHistory;
  let fixture: ComponentFixture<CommissionHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommissionHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommissionHistory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
