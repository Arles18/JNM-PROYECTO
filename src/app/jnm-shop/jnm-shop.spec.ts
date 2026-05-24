import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JnmShop } from './jnm-shop';

describe('JnmShop', () => {
  let component: JnmShop;
  let fixture: ComponentFixture<JnmShop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JnmShop],
    }).compileComponents();

    fixture = TestBed.createComponent(JnmShop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
