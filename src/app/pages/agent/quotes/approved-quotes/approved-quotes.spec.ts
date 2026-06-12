import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedQuotes } from './approved-quotes';

describe('ApprovedQuotes', () => {
  let component: ApprovedQuotes;
  let fixture: ComponentFixture<ApprovedQuotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovedQuotes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovedQuotes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
