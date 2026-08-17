import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Stefano Gualtieri — Software & Design',
  },
  {
    path: 'arbeiten/:slug',
    loadComponent: () => import('./pages/work-detail/work-detail').then((m) => m.WorkDetail),
    title: 'Fallstudie — Stefano Gualtieri',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
