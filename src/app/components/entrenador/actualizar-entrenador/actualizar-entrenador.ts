import { ChangeDetectorRef, Component } from '@angular/core';
import { Entrenador } from '../../../models/entrenador';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EntrenadorService } from '../../../services/entrenadorService';
import { Header } from "../../../shared/header/header";

@Component({
  selector: 'app-actualizar-entrenador',
  imports: [RouterLink, FormsModule, Header],
  templateUrl: './actualizar-entrenador.html',
  styleUrl: './actualizar-entrenador.css',
})
export class ActualizarEntrenador {
  entrenador: Entrenador = {
    id: 0,
    nombre: "",
    nacionalidad: "",
    experiencia: 0
  }
  constructor(private servicioEntrenador: EntrenadorService, private rutaActiva: ActivatedRoute, private cdr: ChangeDetectorRef, private router: Router) {

  }

  ngOnInit(): void {
    const id = Number(this.rutaActiva.snapshot.paramMap.get('id'));
    this.servicioEntrenador.obtenerEntrenadoresPorId(id).subscribe({
      next: (data: Entrenador) => {
        console.log("[+]")
        this.entrenador = data;
        this.cdr.detectChanges()
        console.log(data)
      },
      error: (error: any) => {
        console.log("[+]")
        console.log(error);
        alert(error);
      }
    });
  }

  updateEntrenador(): void {
    this.servicioEntrenador.actualizarEntrenadores(this.entrenador.id, this.entrenador).subscribe({
      next: (data: Entrenador) => {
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
