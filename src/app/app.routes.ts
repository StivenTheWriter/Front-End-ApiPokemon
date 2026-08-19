import { Routes } from '@angular/router';
import { LoginApp } from './login-app/login-app';
import { authGuard } from './auth.guard';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginApp
  },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**', //para rutas que no existen
    redirectTo: 'login'
  }
];