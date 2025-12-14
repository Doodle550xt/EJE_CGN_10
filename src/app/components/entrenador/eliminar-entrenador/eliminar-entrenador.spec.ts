import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EliminarEntrenador } from './eliminar-entrenador';

describe('EliminarEntrenador', () => {
  let component: EliminarEntrenador;
  let fixture: ComponentFixture<EliminarEntrenador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarEntrenador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EliminarEntrenador);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
