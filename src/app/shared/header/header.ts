import { ChangeDetectorRef, Component } from '@angular/core';
import { EntrenadorService } from '../../services/entrenadorService';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private servicioEntrenador: EntrenadorService, private authServices: AuthService, private cdr: ChangeDetectorRef, private routes: Router) {
  }
  logout(): void {
    this.authServices.logout()
    this.routes.navigate(["/login"])
  }
  listar(): void {
    this.routes.navigate(["/"])
  }
  agregar(): void {
    this.routes.navigate(["/entrenadores/agregar"])
  }
}
