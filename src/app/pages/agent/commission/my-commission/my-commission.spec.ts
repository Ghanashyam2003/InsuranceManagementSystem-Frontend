import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCommission } from './my-commission';

describe('MyCommission', () => {
  let component: MyCommission;
  let fixture: ComponentFixture<MyCommission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCommission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCommission);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
