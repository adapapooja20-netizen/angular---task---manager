import { Routes, CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const isAdmin = true;
  return isAdmin;
};

export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin').then(m => m.Admin)
  }
];