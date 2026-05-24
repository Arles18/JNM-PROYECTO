import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestigeFleet } from './prestige-fleet';

describe('PrestigeFleet', () => {
  let component: PrestigeFleet;
  let fixture: ComponentFixture<PrestigeFleet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestigeFleet],
    }).compileComponents();

    fixture = TestBed.createComponent(PrestigeFleet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
