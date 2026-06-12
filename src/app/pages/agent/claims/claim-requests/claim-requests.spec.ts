import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimRequests } from './claim-requests';

describe('ClaimRequests', () => {
  let component: ClaimRequests;
  let fixture: ComponentFixture<ClaimRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClaimRequests]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClaimRequests);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
