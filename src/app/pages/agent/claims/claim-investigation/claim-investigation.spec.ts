import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimInvestigation } from './claim-investigation';

describe('ClaimInvestigation', () => {
  let component: ClaimInvestigation;
  let fixture: ComponentFixture<ClaimInvestigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaimInvestigation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaimInvestigation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
