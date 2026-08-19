import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginApp } from "./login-app/login-app";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Borra "LoginApp" de aquí
  template: '<router-outlet></router-outlet>'
})
export class App {
  protected readonly title = signal('pokemon-app');
}
