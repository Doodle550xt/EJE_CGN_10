import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoEntrenadores } from './listado-entrenadores';

describe('ListadoEntrenadores', () => {
  let component: ListadoEntrenadores;
  let fixture: ComponentFixture<ListadoEntrenadores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoEntrenadores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoEntrenadores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
