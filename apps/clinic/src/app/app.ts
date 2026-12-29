import { Dir } from '@angular/cdk/bidi';
import { PlatformLocation } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  inject,
  Injector,
  LOCALE_ID,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TesButton } from '@brunogutierre/tessera';
import { filter, map } from 'rxjs';
import { PATIENT } from './data/clinic';
import { Session } from './data/session';
import { Preferences } from './preferences';

/** The other language of the portal, named in itself. */
const OTHER_LOCALE: Record<string, { code: string; name: string }> = {
  en: { code: 'fr-CA', name: 'Français' },
  'fr-CA': { code: 'en', name: 'English' },
};

/** The page shell: masthead with the display controls, the routed page, and the demo footer. */
@Component({
  selector: 'app-root',
  imports: [Dir, RouterLink, RouterLinkActive, RouterOutlet, TesButton],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly prefs = inject(Preferences);
  protected readonly patient = PATIENT;
  readonly #session = inject(Session);
  readonly #router = inject(Router);
  readonly #locale = inject(LOCALE_ID);
  readonly #other = OTHER_LOCALE[this.#locale] ?? { code: 'en', name: 'English' };
  // A built locale lives under <site>/<locale>/; the dev server serves one locale at <site>/.
  readonly #baseHref = inject(PlatformLocation).getBaseHrefFromDOM();
  readonly #siteBase = this.#baseHref.replace(new RegExp(`${this.#locale}/$`), '');
  readonly #path = toSignal(
    this.#router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.#router.url },
  );

  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** This page's own address plus the fragment, so the link also works before hydration. */
  protected readonly skipHref = computed(
    () => `${this.#baseHref}${this.#path().slice(1).split('#')[0] ?? ''}#main`,
  );

  protected signOut(): void {
    this.#session.signOut();
    void this.#router.navigate(['/']);
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  constructor() {
    // After an in-app navigation, focus goes to the new page's heading, as on a page load: screen
    // readers announce the new page and the next Tab starts from the top of its content.
    const injector = inject(Injector);
    let initial = true;
    this.#router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        if (initial) {
          initial = false;
          return;
        }
        afterNextRender(
          () => {
            const heading = this.main().nativeElement.querySelector('h1');
            if (!heading) return;
            heading.tabIndex = -1;
            heading.focus();
          },
          { injector },
        );
      });
  }

  /** The showcase landing page, one level above the clinic. */
  protected readonly showcaseHref = this.#siteBase.replace(/[^/]+\/$/, '');

  /** The same page in the other language: a plain link, since each language is a separate build. */
  protected readonly otherLocale = computed(() => {
    const other = this.#other;
    return { ...other, href: `${this.#siteBase}${other.code}${this.#path()}` };
  });
}
