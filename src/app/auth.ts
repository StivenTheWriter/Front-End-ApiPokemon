import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);

  login(user: string, pass: string): boolean {
    // Requerimiento de la práctica
    if (user === 'admin' && pass === 'pika1234') {
      localStorage.setItem('entrenador_session', 'active');
      this.router.navigate(['/home']); // Se redirige al home
      return true;
    }
    return false;
  } 
    
  estaLogeado(): boolean {
    
    return localStorage.getItem('entrenador_session') === 'active';
  }

  logout() {
    // Borra la sesión y saca al usuario
    localStorage.removeItem('entrenador_session');
    this.router.navigate(['/login']);
  }
}