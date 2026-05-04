import { Injectable } from '@angular/core';

import { AuthProvider, getAuth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { email } from '@angular/forms/signals';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor() {}

  login(usuario: string, senha: string) {
    signInWithEmailAndPassword(getAuth(), usuario, senha);
  }
}
