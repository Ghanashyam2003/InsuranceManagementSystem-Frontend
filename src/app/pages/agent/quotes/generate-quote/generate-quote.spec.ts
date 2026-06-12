import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateQuote } from './generate-quote';

describe('GenerateQuote', () => {
  let component: GenerateQuote;
  let fixture: ComponentFixture<GenerateQuote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerateQuote]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateQuote);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
