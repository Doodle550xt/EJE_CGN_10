import { Routes } from '@angular/router';
import { ListadoEntrenadores } from './components/entrenador/listado-entrenadores/listado-entrenadores';
import { ActualizarEntrenador } from './components/entrenador/actualizar-entrenador/actualizar-entrenador';
import { EliminarEntrenador } from './components/entrenador/eliminar-entrenador/eliminar-entrenador';
import { NuevoEntrenador } from './components/entrenador/nuevo-entrenador/nuevo-entrenador';
import { Registro } from './components/auth/registro/registro';
import { Login } from './components/auth/login/login';
import { NotFound } from './components/shared/not-found/not-found';
import { protectedRoutesGuard } from './guards/protected-routes-guard';

//Proteger rutas con los guards
//Agregar el token en las solicitudes

export const routes: Routes = [
    { path: '', redirectTo: 'entrenadores', pathMatch: 'full' },

    { path: 'entrenadores', component: ListadoEntrenadores, canActivate: [protectedRoutesGuard] },
    { path: 'entrenadores/editar/:id', component: ActualizarEntrenador, canActivate: [protectedRoutesGuard] },
    { path: 'entrenadores/eliminar/:id', component: EliminarEntrenador, canActivate: [protectedRoutesGuard] },
    { path: 'entrenadores/agregar', component: NuevoEntrenador, canActivate: [protectedRoutesGuard] },



    { path: 'registro', component: Registro },
    { path: 'login', component: Login },

    { path: '**', component: NotFound }

];
