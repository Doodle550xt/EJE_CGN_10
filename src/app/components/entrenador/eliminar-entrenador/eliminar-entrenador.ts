import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Entrenador } from '../../../models/entrenador';
import { EntrenadorService } from '../../../services/entrenadorService';
import { Header } from "../../../shared/header/header";

@Component({
  selector: 'app-eliminar-entrenador',
  imports: [RouterLink, FormsModule, Header],
  templateUrl: './eliminar-entrenador.html',
  styleUrl: './eliminar-entrenador.css',
})
export class EliminarEntrenador {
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
  eliminar(): void {
    this.servicioEntrenador.eliminarEntrenador(this.entrenador.id).subscribe({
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
