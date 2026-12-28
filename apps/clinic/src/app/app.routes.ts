import type { Routes } from '@angular/router';

const clinic = $localize`:@@title.clinic:Lakeshore Family Clinic`;

export const routes: Routes = [
  // Until sign-in exists, the portal opens on the dashboard.
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: $localize`:@@title.dashboard:Dashboard` + ` · ${clinic}`,
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: '**',
    title: $localize`:@@title.notFound:Page not found` + ` · ${clinic}`,
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
