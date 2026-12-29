import type { Routes } from '@angular/router';

const clinic = $localize`:@@title.clinic:Lakeshore Family Clinic`;

export const routes: Routes = [
  {
    path: '',
    title: $localize`:@@title.home:Home` + ` · ${clinic}`,
    loadComponent: () => import('./pages/home').then((m) => m.Home),
  },
  {
    path: '**',
    title: $localize`:@@title.notFound:Page not found` + ` · ${clinic}`,
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
