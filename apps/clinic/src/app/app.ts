import { Dir } from '@angular/cdk/bidi';
import { PlatformLocation } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, LOCALE_ID } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { TesButton } from '@brunogutierre/tessera';
import { filter, map } from 'rxjs';
import { Preferences } from './preferences';

/** The other language of the portal, named in itself. */
const OTHER_LOCALE: Record<string, { code: string; name: string }> = {
  en: { code: 'fr-CA', name: 'Français' },
  'fr-CA': { code: 'en', name: 'English' },
};

/** The page shell: masthead with the display controls, the routed page, and the demo footer. */
@Component({
  selector: 'app-root',
  imports: [Dir, RouterLink, RouterOutlet, TesButton],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly prefs = inject(Preferences);
  readonly #router = inject(Router);
  readonly #locale = inject(LOCALE_ID);
  readonly #other = OTHER_LOCALE[this.#locale] ?? { code: 'en', name: 'English' };
  // A built locale lives under <site>/<locale>/; the dev server serves one locale at <site>/.
  readonly #siteBase = inject(PlatformLocation)
    .getBaseHrefFromDOM()
    .replace(new RegExp(`${this.#locale}/$`), '');
  readonly #path = toSignal(
    this.#router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.#router.url },
  );

  /** The showcase landing page, one level above the clinic. */
  protected readonly showcaseHref = this.#siteBase.replace(/[^/]+\/$/, '');

  /** The same page in the other language: a plain link, since each language is a separate build. */
  protected readonly otherLocale = computed(() => {
    const other = this.#other;
    return { ...other, href: `${this.#siteBase}${other.code}${this.#path()}` };
  });
}
