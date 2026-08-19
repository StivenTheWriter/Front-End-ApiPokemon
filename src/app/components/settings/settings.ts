import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.html', 
  styleUrls: ['./settings.css']
})

export class SettingsComponent {
  constructor(private authService: AuthService) {}

  confirmLogout() {
    // Pido confirmacion antes de salir
    const p = confirm('¿Seguro que deseas cerrar sesión?');
    if (p) {
      this.authService.logout();
    }
  }
}