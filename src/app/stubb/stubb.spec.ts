import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Stubb } from './stubb';

describe('Stubb', () => {
  let component: Stubb;
  let fixture: ComponentFixture<Stubb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stubb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Stubb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
