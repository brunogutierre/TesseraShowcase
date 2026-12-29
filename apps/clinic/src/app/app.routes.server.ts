import { RenderMode, type ServerRoute } from '@angular/ssr';
import { RECORDS } from './data/records';

/** Every page is prerendered to static HTML at build time: GitHub Pages serves files only. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'records/:id',
    renderMode: RenderMode.Prerender,
    // One page per record in the fixtures.
    getPrerenderParams: () => Promise.resolve(RECORDS.map((record) => ({ id: record.id }))),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
