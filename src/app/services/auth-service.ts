import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private API_URL = 'https://practica-viii-examen-ii-orm-y-jwt.onrender.com';

  constructor(private http: HttpClient) { }

  reigstrarUsuario(usuario: Usuario): Observable<any> {
    return this.http.post<{ token: string }>(`${this.API_URL}/api/auth/register`, usuario);
  }
  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.API_URL}/api/auth/login`, { username, password });
  }

  saveToken(token: string): void {
    localStorage.setItem("token", token)
  }
  logout(): void {
    localStorage.removeItem("token")
  }
  isLogin(): boolean {
    return localStorage.getItem("token") != null
  }
  getToken() {
    return localStorage.getItem("token")
  }
}
