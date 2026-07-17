import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Douba Service – Pressing & Nettoyage professionnel à Bamako',
  },
  {
    path: 'a-propos',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'À propos – Douba Service',
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
    title: 'Nos services – Douba Service',
  },
  {
    path: 'comment-ca-marche',
    loadComponent: () => import('./pages/how-it-works/how-it-works').then((m) => m.HowItWorks),
    title: 'Comment ça marche – Douba Service',
  },
  {
    path: 'galerie',
    loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery),
    title: 'Galerie – Douba Service',
  },
  {
    path: 'avis',
    loadComponent: () => import('./pages/reviews/reviews').then((m) => m.Reviews),
    title: 'Avis clients – Douba Service',
  },
  {
    path: 'zone',
    loadComponent: () => import('./pages/zone/zone').then((m) => m.Zone),
    title: 'Zone d’intervention – Douba Service',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: 'Contact & Réservation – Douba Service',
  },
  { path: '**', redirectTo: '' },
];
