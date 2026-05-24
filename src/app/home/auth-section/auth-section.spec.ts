import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthSection } from './auth-section';

describe('AuthSection', () => {
  let component: AuthSection;
  let fixture: ComponentFixture<AuthSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthSection],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
