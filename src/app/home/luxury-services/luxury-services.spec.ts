import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxuryServices } from './luxury-services';

describe('LuxuryServices', () => {
  let component: LuxuryServices;
  let fixture: ComponentFixture<LuxuryServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxuryServices],
    }).compileComponents();

    fixture = TestBed.createComponent(LuxuryServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
