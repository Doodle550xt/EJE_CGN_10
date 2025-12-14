import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListadoEntrenadores } from "./components/entrenador/listado-entrenadores/listado-entrenadores";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListadoEntrenadores],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('EJE_CGN_10');
}
