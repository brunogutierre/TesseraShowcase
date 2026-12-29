import { TesseraProvider, ToastStack } from '@brunogutierre/tessera-react';
import { useEffect, useState, type ReactNode } from 'react';
import { transactionById } from './data/transactions';
import { usePath } from './router';
import { Accessibility } from './pages/accessibility';
import { Help } from './pages/help';
import { TransactionDetails, TransactionTrail } from './pages/transaction-details';
import { Overview } from './pages/overview';
import { Transactions } from './pages/transactions';
import { Settings } from './pages/settings';
import { Transfer } from './pages/transfer';
import {
  applyPreferences,
  loadPreferences,
  localeFor,
  savePreferences,
  type Preferences,
} from './preferences';
import { AppShell } from './shell/app-shell';

interface Page {
  title: string;
  before?: ReactNode;
  content: ReactNode;
}

function page(
  path: string,
  preferences: Preferences,
  setPreferences: (next: Preferences) => void,
): Page {
  const transaction = /^\/transactions\/([\w-]+)$/.exec(path);
  if (transaction) {
    const found = transactionById(transaction[1] ?? '');
    return found
      ? {
          title: found.description,
          before: <TransactionTrail transaction={found} />,
          content: <TransactionDetails transaction={found} />,
        }
      : {
          title: 'Transaction not found',
          content: (
            <p>
              There is no transaction at this address.{' '}
              <a href="#/transactions">Go to all transactions</a>.
            </p>
          ),
        };
  }

  switch (path) {
    case '/':
      return { title: 'Overview', content: <Overview /> };
    case '/transactions':
      return { title: 'Transactions', content: <Transactions /> };
    case '/transfer':
      return { title: 'Transfer money', content: <Transfer /> };
    case '/settings':
      return {
        title: 'Settings',
        content: <Settings preferences={preferences} onChange={setPreferences} />,
      };
    case '/help':
      return { title: 'Help', content: <Help /> };
    case '/accessibility':
      return { title: 'Accessibility statement', content: <Accessibility /> };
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

/** Northvale Bank: a demo digital bank built only from the published Tessera packages. */
export function App() {
  const path = usePath();
  const [preferences, setPreferences] = useState(loadPreferences);
  useEffect(() => {
    applyPreferences(preferences);
    savePreferences(preferences);
  }, [preferences]);

  const { title, before, content } = page(path, preferences, setPreferences);
  return (
    <TesseraProvider locale={localeFor(preferences)}>
      <AppShell path={path} title={title} before={before}>
        {content}
      </AppShell>
      <ToastStack />
    </TesseraProvider>
  );
}
