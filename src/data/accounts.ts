import type { Cents } from './money';

export type AccountKind = 'chequing' | 'savings' | 'credit';

export interface Account {
  id: string;
  kind: AccountKind;
  name: string;
  /** Last four digits, shown as `•••• 4821`. */
  last4: string;
  /** For a credit card, what is owed is negative. */
  balance: Cents;
  /** Savings goal or credit limit. */
  target?: Cents;
  targetLabel?: string;
}

/** Sample data: a fictional customer of a fictional bank. */
export const CUSTOMER = { name: 'Maya Chen', since: 2019 };

export const ACCOUNTS: readonly Account[] = [
  { id: 'chq', kind: 'chequing', name: 'Everyday Chequing', last4: '4821', balance: 486_237 },
  {
    id: 'sav',
    kind: 'savings',
    name: 'High-Interest Savings',
    last4: '7310',
    balance: 1_824_000,
    target: 2_500_000,
    targetLabel: 'Emergency fund goal',
  },
  {
    id: 'visa',
    kind: 'credit',
    name: 'Northvale Visa',
    last4: '1094',
    balance: -128_455,
    target: 800_000,
    targetLabel: 'Credit limit',
  },
];

export const accountById = (id: string) => ACCOUNTS.find((account) => account.id === id);

export const maskedNumber = (account: Account) => `•••• ${account.last4}`;
