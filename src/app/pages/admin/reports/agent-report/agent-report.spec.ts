import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentReport } from './agent-report';

describe('AgentReport', () => {
  let component: AgentReport;
  let fixture: ComponentFixture<AgentReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentReport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentReport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
