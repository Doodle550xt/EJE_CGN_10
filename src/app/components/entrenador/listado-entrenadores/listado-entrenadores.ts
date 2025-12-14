import { ChangeDetectorRef, Component } from '@angular/core';
import { Entrenador } from '../../../models/entrenador';
import { EntrenadorService } from '../../../services/entrenadorService';
import { Router, RouterLink, Routes } from "@angular/router";
import { AuthService } from '../../../services/auth-service';
import { Header } from "../../../shared/header/header";

@Component({
  selector: 'app-listado-entrenadores',
  templateUrl: './listado-entrenadores.html',
  styleUrls: ['./listado-entrenadores.css'],
  imports: [RouterLink, Header],
})
export class ListadoEntrenadores {
  public entrenadores: Entrenador[] = [];
  constructor(private servicioEntrenador: EntrenadorService, private authServices: AuthService, private cdr: ChangeDetectorRef, private routes: Router) {

  }

  ngOnInit(): void {

    this.servicioEntrenador.obtenerEntrenadores().subscribe({
      next: (data: Entrenador[]) => {
        this.entrenadores = [...data];
        this.cdr.detectChanges()
      },
      error: (error: any) => {
        console.log(error);
        alert(error);
      }
    });
  }
  logout(): void {
    this.authServices.logout()
    this.routes.navigate(["/login"])
  }
}
