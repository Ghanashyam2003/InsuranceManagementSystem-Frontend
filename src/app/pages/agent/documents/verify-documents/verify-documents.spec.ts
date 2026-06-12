import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyDocuments } from './verify-documents';

describe('VerifyDocuments', () => {
  let component: VerifyDocuments;
  let fixture: ComponentFixture<VerifyDocuments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifyDocuments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerifyDocuments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
