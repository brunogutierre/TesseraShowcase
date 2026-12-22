import { Card } from '@brunogutierre/tessera-react';
import type { ReactNode } from 'react';
import { usePath } from './router';
import { Overview } from './pages/overview';
import { Transactions } from './pages/transactions';
import { Transfer } from './pages/transfer';
import { AppShell } from './shell/app-shell';

interface Page {
  title: string;
  content: ReactNode;
}

function page(path: string): Page {
  switch (path) {
    case '/':
      return { title: 'Overview', content: <Overview /> };
    case '/transactions':
      return { title: 'Transactions', content: <Transactions /> };
    case '/transfer':
      return { title: 'Transfer money', content: <Transfer /> };
    case '/settings':
      return { title: 'Settings', content: <Placeholder /> };
    default:
      return {
        title: 'Page not found',
        content: (
          <p>
            There is no page at this address. <a href="#/">Go to the overview</a>.
          </p>
        ),
      };
  }
}

function Placeholder() {
  return (
    <Card>
      <p>This page is on its way.</p>
    </Card>
  );
}

/** Northvale Bank: a demo digital bank built only from the published Tessera packages. */
export function App() {
  const path = usePath();
  const { title, content } = page(path);
  return (
    <AppShell path={path} title={title}>
      {content}
    </AppShell>
  );
}
