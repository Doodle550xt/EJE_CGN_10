import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';
import { Token } from '@angular/compiler';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  usuario = {
    username: "",
    password: "",
  }
  constructor(private authService: AuthService, private cdr: ChangeDetectorRef,private router:Router) {

  }
  iniciarSesion(): void {
    this.authService.login(this.usuario.username, this.usuario.password).subscribe({
      next: (data) => {
        const token = data.token;
        this.authService.saveToken(token)
        this.router.navigate(["/entrenadores"])
        // Navegue al listado de entrenadores.
      },
      error: (e) => {
        alert("Credenciales incorrectas")
      }
    })
  }
}
