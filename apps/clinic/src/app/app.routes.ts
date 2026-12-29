import type { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { MESSAGE_THREADS } from './data/messages';
import { findRecord } from './data/records';
import { injectText } from './data/text';

const clinic = $localize`:@@title.clinic:Lakeshore Family Clinic`;

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: $localize`:@@title.signIn:Sign in` + ` · ${clinic}`,
    loadComponent: () => import('./pages/sign-in/sign-in').then((m) => m.SignIn),
  },
  {
    path: 'dashboard',
    title: $localize`:@@title.dashboard:Dashboard` + ` · ${clinic}`,
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'book',
    title: $localize`:@@book.title:Book an appointment` + ` · ${clinic}`,
    loadComponent: () => import('./pages/book/book').then((m) => m.Book),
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
    path: 'messages',
    title: $localize`:@@messages.title:Messages` + ` · ${clinic}`,
    loadComponent: () => import('./pages/messages/messages').then((m) => m.Messages),
  },
  {
    path: 'messages/:id',
    title: (route: ActivatedRouteSnapshot) => {
      const thread = MESSAGE_THREADS.find((t) => t.id === route.paramMap.get('id'));
      const name = thread
        ? injectText().t(thread.subject)
        : $localize`:@@thread.missing.title:Conversation not found`;
      return `${name} · ${clinic}`;
    },
    loadComponent: () => import('./pages/messages/thread').then((m) => m.Thread),
  },
  {
    path: 'accessibility',
    title: $localize`:@@a11y.title:Accessibility statement` + ` · ${clinic}`,
    loadComponent: () => import('./pages/accessibility/accessibility').then((m) => m.Accessibility),
  },
  {
    path: '**',
    title: $localize`:@@title.notFound:Page not found` + ` · ${clinic}`,
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
