import { Routes } from '@angular/router';
import { Home } from './_components/home/home';
import { SignIn } from './_pages/sign-in/sign-in';
import { Register } from './_pages/register/register';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  { path: '', redirectTo: '/landing', pathMatch: 'full' },
  { path: 'sign-in', component: SignIn },
  { path: 'register', component: Register },
  { path: '**', redirectTo: '/landing' }, // fallback
];
