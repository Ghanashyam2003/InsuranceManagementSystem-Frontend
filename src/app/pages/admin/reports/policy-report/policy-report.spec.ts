import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyReport } from './policy-report';

describe('PolicyReport', () => {
  let component: PolicyReport;
  let fixture: ComponentFixture<PolicyReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyReport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyReport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
