import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
  withI18nSupport,
} from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideTessera } from '@brunogutierre/tessera';
import { routes } from './app.routes';
import { tesseraLabels } from './labels';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
    // withI18nSupport: without it, every component with i18n text skips hydration and is drawn
    // again from scratch, which here was the whole app.
    provideClientHydration(withEventReplay(), withI18nSupport()),
    // Theme and mode come from <html>, set before the first paint by the script in index.html.
    provideTessera({ labels: tesseraLabels() }),
  ],
};
