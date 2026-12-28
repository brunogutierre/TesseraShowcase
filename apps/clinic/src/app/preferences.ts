import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { TesseraTheme } from '@brunogutierre/tessera';

const MODE_KEY = 'showcase.mode'; // shared with the landing page and the bank
const RTL_KEY = 'clinic.rtl';

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage blocked: the choice lasts until the page closes.
  }
}

/**
 * The visitor's display choices: dark mode and the right-to-left preview. index.html applies the
 * saved values before the first paint; this service reads them back from <html> and saves changes.
 */
@Injectable({ providedIn: 'root' })
export class Preferences {
  readonly #theme = inject(TesseraTheme);
  readonly #root = inject(DOCUMENT).documentElement;

  readonly dark = computed(() => this.#theme.resolvedMode() === 'dark');
  readonly rtl = signal(this.#root.dir === 'rtl');

  toggleDark(): void {
    const mode = this.dark() ? 'light' : 'dark';
    this.#theme.mode.set(mode);
    save(MODE_KEY, mode);
  }

  toggleRtl(): void {
    const rtl = !this.rtl();
    this.rtl.set(rtl);
    this.#root.dir = rtl ? 'rtl' : 'ltr';
    save(RTL_KEY, String(rtl));
  }
}
