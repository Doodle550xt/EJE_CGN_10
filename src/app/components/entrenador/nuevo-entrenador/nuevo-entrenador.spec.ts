import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevoEntrenador } from './nuevo-entrenador';

describe('NuevoEntrenador', () => {
  let component: NuevoEntrenador;
  let fixture: ComponentFixture<NuevoEntrenador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoEntrenador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevoEntrenador);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
