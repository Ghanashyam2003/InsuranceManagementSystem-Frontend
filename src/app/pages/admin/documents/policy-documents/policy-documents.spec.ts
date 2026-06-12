import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyDocuments } from './policy-documents';

describe('PolicyDocuments', () => {
  let component: PolicyDocuments;
  let fixture: ComponentFixture<PolicyDocuments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyDocuments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyDocuments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
