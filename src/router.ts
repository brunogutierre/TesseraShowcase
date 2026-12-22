import { useSyncExternalStore } from 'react';

/** The app's pages. GitHub Pages serves static files only, so routes live in the URL hash. */
export const ROUTES = [
  { path: '/', label: 'Overview' },
  { path: '/transactions', label: 'Transactions' },
  { path: '/transfer', label: 'Transfer' },
  { path: '/settings', label: 'Settings' },
] as const;

export type RoutePath = (typeof ROUTES)[number]['path'];

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const currentPath = () => window.location.hash.replace(/^#/, '') || '/';

/** The current path, such as `/transactions`; re-renders when the hash changes. */
export function usePath(): string {
  return useSyncExternalStore(subscribe, currentPath);
}

/** The `href` for a path: `#/transactions`. */
export const href = (path: RoutePath) => `#${path}`;
