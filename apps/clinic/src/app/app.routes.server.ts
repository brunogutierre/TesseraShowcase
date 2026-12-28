import { RenderMode, type ServerRoute } from '@angular/ssr';
import { MESSAGE_THREADS } from './data/messages';
import { RECORDS } from './data/records';

/** Every page is prerendered to static HTML at build time: GitHub Pages serves files only. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'records/:id',
    renderMode: RenderMode.Prerender,
    // One page per record in the fixtures.
    getPrerenderParams: () => Promise.resolve(RECORDS.map((record) => ({ id: record.id }))),
  },
  {
    path: 'messages/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: () => Promise.resolve(MESSAGE_THREADS.map((thread) => ({ id: thread.id }))),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
