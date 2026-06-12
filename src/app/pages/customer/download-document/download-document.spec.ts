import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadDocument } from './download-document';

describe('DownloadDocument', () => {
  let component: DownloadDocument;
  let fixture: ComponentFixture<DownloadDocument>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DownloadDocument]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadDocument);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
