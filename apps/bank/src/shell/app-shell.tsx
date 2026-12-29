import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { Avatar, Menu, toaster } from '@brunogutierre/tessera-react';
import { CUSTOMER } from '../data/accounts';
import { ROUTES, href } from '../router';

interface AppShellProps {
  path: string;
  /** Page title: the `<h1>` and the document title. */
  title: string;
  /** Shown above the heading, such as breadcrumbs. */
  before?: ReactNode;
  children: ReactNode;
}

/** Header, navigation and footer around every page. */
export function AppShell({ path, title, before, children }: AppShellProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // A route change is a new page: name it and move focus to its heading, as a page load would.
  useEffect(() => {
    document.title = `${title} · Northvale Bank`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [title]);

  return (
    <div className="shell">
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to content
      </a>
      <header className="shell__header">
        <a className="brand" href={href('/')}>
          <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" />
            <path d="M9 23V9h3l8 9.5V9h3v14h-3l-8-9.5V23z" />
          </svg>
          <span className="brand__name">Northvale</span>
        </a>
        <nav className="shell__nav" aria-label="Main">
          <ul>
            {ROUTES.map((route) => (
              <li key={route.path}>
                <a href={href(route.path)} aria-current={current(route.path, path)}>
                  {route.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shell__user">
          <Avatar name={CUSTOMER.name} size="sm" decorative />
          <Menu
            label={CUSTOMER.name}
            variant="ghost"
            size="sm"
            items={[
              { value: 'profile', label: 'Profile', icon: 'user' },
              'separator',
              { value: 'sign-out', label: 'Sign out' },
            ]}
            onAction={() =>
              toaster.show({ message: 'This is a demo: there is no account to leave.' })
            }
          />
        </div>
      </header>

      <p className="shell__notice">Demo bank with sample data. No real accounts, no real money.</p>

      <main id="main" className="page" tabIndex={-1}>
        {before}
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        {children}
      </main>

      <footer className="shell__footer">
        <p>
          Northvale Bank is a fictional company. Built with{' '}
          <a href="https://github.com/brunogutierre/Tessera">Tessera</a> React components;{' '}
          <a href="https://github.com/brunogutierre/TesseraShowcase">source on GitHub</a>.
        </p>
        <p>
          <a href={href('/accessibility')}>Accessibility statement</a>
        </p>
      </footer>
    </div>
  );
}

/** The hash is the router's, so the skip link moves focus itself instead of navigating. */
function skipToMain(event: MouseEvent) {
  event.preventDefault();
  document.getElementById('main')?.focus();
}

/** `page` on the current page's link; `true` on its section's link, such as Transactions for one transaction. */
function current(routePath: string, path: string) {
  if (routePath === path) return 'page';
  return routePath !== '/' && path.startsWith(`${routePath}/`) ? 'true' : undefined;
}
