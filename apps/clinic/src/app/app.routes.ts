import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { findRecord } from './data/records';
import { injectText } from './data/text';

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
    path: 'records',
    title: $localize`:@@title.records:Health record` + ` · ${clinic}`,
    loadComponent: () => import('./pages/records/records').then((m) => m.Records),
  },
  {
    path: 'records/:id',
    title: (route: ActivatedRouteSnapshot) => {
      const record = findRecord(route.paramMap.get('id'));
      const name = record
        ? injectText().t(record.title)
        : $localize`:@@record.missing.title:Record not found`;
      return `${name} · ${clinic}`;
    },
    loadComponent: () => import('./pages/records/record-detail').then((m) => m.RecordDetail),
  },
  {
    path: '**',
    title: $localize`:@@title.notFound:Page not found` + ` · ${clinic}`,
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
