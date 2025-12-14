import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { Usuario } from '../../../models/usuario';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-registro',
  imports: [RouterLink, FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  // Binding bidireccional
  usuario: Usuario = {
    username: "",
    password: "",
    fullName: ""
  }

  constructor(private authService: AuthService, private cdr: ChangeDetectorRef) {

  }
  registrar(): void {
    this.authService.reigstrarUsuario(this.usuario).subscribe({
      next: (data) => {
        alert("Registro exitoso")
        console.log(data)
        
      },
      error: (e) => {
        alert("Error al registrar")
      }
    })
  }
}
