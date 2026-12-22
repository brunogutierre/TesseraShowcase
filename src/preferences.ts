/** How the customer wants Northvale to look. Saved in this browser only. */
export interface Preferences {
  theme: 'fintech' | 'enterprise' | 'care';
  mode: 'light' | 'dark' | 'system';
  dir: 'ltr' | 'rtl';
}

export const DEFAULT_PREFERENCES: Preferences = { theme: 'fintech', mode: 'light', dir: 'ltr' };

const KEY = 'northvale.preferences';

export function loadPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Preferences>;
    return { ...DEFAULT_PREFERENCES, ...saved };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: Preferences) {
  localStorage.setItem(KEY, JSON.stringify(preferences));
}

/** Tessera themes and modes are attributes on <html>; direction is the standard `dir`. */
export function applyPreferences({ theme, mode, dir }: Preferences) {
  const html = document.documentElement;
  html.setAttribute('data-tes-theme', theme);
  html.setAttribute('data-tes-mode', mode);
  html.setAttribute('dir', dir);
}

/**
 * The locale for the React Aria widgets, which read the text direction from it: arrow keys in
 * tabs, menus and grids follow the layout. Arabic with Latin digits stands in for "English, but
 * right to left"; the app formats its own numbers and dates in en-CA either way.
 */
export const localeFor = ({ dir }: Preferences) => (dir === 'rtl' ? 'ar-u-nu-latn' : 'en-CA');
