import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  usuario!: string;
  senha!: string;

  constructor(private loginService: LoginService) {}

  entrar() {
    this.loginService.login(this.usuario, this.senha);
  }
}
