import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EntrenadorService } from '../../../services/entrenadorService';
import { ChangeDetectorRef, Component } from '@angular/core';
import { EntrenadorPayload } from '../../../models/entrenador';
import { Header } from "../../../shared/header/header";

@Component({
  selector: 'app-nuevo-entrenador',
  imports: [RouterLink, FormsModule, Header],
  templateUrl: './nuevo-entrenador.html',
  styleUrl: './nuevo-entrenador.css',
})
export class NuevoEntrenador {
entrenador: EntrenadorPayload = {
    nombre: "",
    nacionalidad: "",
    experiencia: 0
  }
  constructor(private servicioEntrenador: EntrenadorService, private rutaActiva: ActivatedRoute, private cdr: ChangeDetectorRef, private router: Router) {

  }

  ngOnInit(): void {
  }

  crearEntrenador(): void {
    this.servicioEntrenador.crearEntrenador(this.entrenador).subscribe({
      next: (data: EntrenadorPayload) => {
        this.router.navigate(["/entrenadores"])
      },
      error: (error: any) => {
        console.log("[-] Ocurrió un error")
        console.log(error);
        alert(error);
      }
    });
  }
}
