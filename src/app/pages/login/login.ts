import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login-service';
import { FirebaseError } from '@angular/fire/app';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  usuario!: string;
  senha!: string;
  erro!: string;

  constructor(private loginService: LoginService) {}

  async entrar() {
    try {
      await this.loginService.login(this.usuario, this.senha);
    } catch (e: any) {
      console.log('Erro é', e.code);
      this.erro = 'Falha na autenticação: ';
      this.erro += this.getErrorMessage(e.code);
    }
  }

  getErrorMessage(codigo: string) {
    switch (codigo) {
      case 'auth/invalid-email':
        return 'Endereço de email inválido!';
      case 'auth/invalid-credential':
        return 'Usuário ou senha inválidos';
    }
    return '';
  }
}
