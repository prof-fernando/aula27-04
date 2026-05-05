import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { NovoUsuario } from './pages/novo-usuario/novo-usuario';

export const routes: Routes = [
  {
    path: '',
    component: Login,
  },
  {
    path: 'novo',
    component: NovoUsuario,
  },
];
