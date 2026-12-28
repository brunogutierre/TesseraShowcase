import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

const KEY = 'clinic.session';
/** The one-time code the demo accepts; the sign-in page shows it, since no message is sent. */
export const DEMO_CODE = '246810';

/**
 * The demo session: a flag in sessionStorage, mirrored on <html data-clinic-session>. index.html
 * sets the attribute before the first paint, and CSS shows the signed-in or signed-out masthead
 * from it, so the prerendered page never flashes the wrong one or mismatches on hydration.
 */
@Injectable({ providedIn: 'root' })
export class Session {
  readonly #root = inject(DOCUMENT).documentElement;

  signIn(): void {
    this.#root.dataset['clinicSession'] = '';
    try {
      sessionStorage.setItem(KEY, 'true');
    } catch {
      // Storage blocked: the session lasts until the page closes.
    }
  }

  signOut(): void {
    delete this.#root.dataset['clinicSession'];
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      // Nothing was saved.
    }
  }
}
