import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'SG Lab — Prototyp statt Redesign-Pitch',
  },
  {
    path: 'fuer/:slug',
    loadComponent: () => import('./pages/showcase/showcase').then((m) => m.ShowcasePage),
    title: 'Prototyp — SG Lab',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
