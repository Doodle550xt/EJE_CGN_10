import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Entrenador,EntrenadorPayload } from '../models/entrenador';
import { Observable } from 'rxjs';
import { AuthService } from './auth-service';

@Injectable({
  providedIn: 'root',
})
export class EntrenadorService {
  private API_URL = 'https://practica-viii-examen-ii-orm-y-jwt.onrender.com';

  constructor(private http: HttpClient, private authServices: AuthService) { }

  obtenerEntrenadores(): Observable<Entrenador[]> {
    return this.http.get<Entrenador[]>(`${this.API_URL}/api/entrenadores`);
  }

  obtenerEntrenadoresPorId(id: number): Observable<Entrenador> {
    return this.http.get<Entrenador>(`${this.API_URL}/api/entrenadores/${id}`);
  }


  actualizarEntrenadores(id: number, entrenador: Entrenador): Observable<Entrenador> {
    return this.http.put<Entrenador>(`${this.API_URL}/api/entrenadores/${id}`, entrenador);
  }

  crearEntrenador(entrenador: EntrenadorPayload): Observable<Entrenador> {
    return this.http.post<Entrenador>(`${this.API_URL}/api/entrenadores`, entrenador,);
  }

  eliminarEntrenador(id: number): Observable<any> {
    return this.http.delete<any>(`${this.API_URL}/api/entrenadores/${id}`, );
  }
}
