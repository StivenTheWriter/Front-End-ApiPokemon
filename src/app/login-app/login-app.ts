import { Component, inject } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth'; 

@Component({
  selector: 'app-login-app',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-app.html',
  styleUrl: './login-app.css',
})

export class LoginApp {
  
  private authService = inject(AuthService);//injecto mis dependencias

  email = '';
  password = '';
  showPassword = false;
  /*Muestra la contrasena*/
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  
  /**
    Gestiona el envío del formulario. 
    Delega la validación al AuthService y maneja el feedback visual.
   */
  onSubmit() {
    console.log('Intentando iniciar sesión con:', this.email);

   
    const success = this.authService.login(this.email, this.password);

    if (!success) {
      alert('Credenciales incorrectas. ');
      console.log('Fallo en el login'); 
    }
    
  }
}