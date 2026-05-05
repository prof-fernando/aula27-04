import { Injectable } from '@angular/core';

import {
  Auth,
  AuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
} from '@angular/fire/auth';
import { email } from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor(private auth: Auth) {}

  login(usuario: string, senha: string) {
    return signInWithEmailAndPassword(this.auth, usuario, senha);
  }
  criarNovoUsuario(nome: string, email: string, senha: string) {
    createUserWithEmailAndPassword(this.auth, email, senha);
  }
}
