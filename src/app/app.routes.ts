import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'SG Lab — Prototyp statt Redesign-Pitch',
  },
  {
    path: 'showcases',
    loadComponent: () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio),
    title: 'Showcases — SG Lab',
  },
  {
    path: 'showcases/food',
    loadComponent: () => import('./showcases/food/food-showcase').then((m) => m.FoodShowcase),
    title: 'Food & Gastronomie Showcases — SG Lab',
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./pages/portfolio/portfolio').then((m) => m.Portfolio),
    title: 'Portfolio — SG Lab',
  },
  {
    path: 'portfolio/tierpsychologie-hagemeister',
    loadComponent: () => import('./showcases/portfolio/tierpsychologie/tierpsychologie').then((m) => m.Tierpsychologie),
    title: 'Tierpsychologie Hagemeister — Designkonzept',
    data: { standaloneShowcase: true },
  },
  {
    path: 'portfolio/nails-by-svetlana/angebot',
    redirectTo: '/portfolio/nails-by-svetlana#angebote',
    pathMatch: 'full',
  },
  {
    path: 'portfolio/nails-by-svetlana',
    loadComponent: () => import('./showcases/nail/nails').then((m) => m.Nails),
    title: 'Nails by Svetlana — Wuppertal',
    data: { standaloneShowcase: true },
  },
  {
    path: 'tierpsychologie-hagemeister',
    redirectTo: 'portfolio/tierpsychologie-hagemeister',
    pathMatch: 'full',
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
