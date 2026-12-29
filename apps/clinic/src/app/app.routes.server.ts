import { RenderMode, type ServerRoute } from '@angular/ssr';

/** Every page is prerendered to static HTML at build time: GitHub Pages serves files only. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
