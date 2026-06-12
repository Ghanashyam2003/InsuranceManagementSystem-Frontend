import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimSettlement } from './claim-settlement';

describe('ClaimSettlement', () => {
  let component: ClaimSettlement;
  let fixture: ComponentFixture<ClaimSettlement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaimSettlement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaimSettlement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
