import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarEntrenador } from './actualizar-entrenador';

describe('ActualizarEntrenador', () => {
  let component: ActualizarEntrenador;
  let fixture: ComponentFixture<ActualizarEntrenador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarEntrenador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarEntrenador);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
