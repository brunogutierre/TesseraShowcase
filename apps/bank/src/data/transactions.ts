import type { Cents } from './money';

export type Category =
  | 'Income'
  | 'Groceries'
  | 'Dining'
  | 'Transport'
  | 'Bills'
  | 'Shopping'
  | 'Entertainment'
  | 'Transfer';

export interface Transaction {
  id: string;
  /** ISO date, `2026-12-18`. */
  date: string;
  description: string;
  category: Category;
  accountId: string;
  /** Money in is positive, money out negative. */
  amount: Cents;
  status: 'posted' | 'pending';
}

/** The demo's "today": fixed, so the sample data and screenshots never drift. */
export const TODAY = '2026-12-20';

const MERCHANTS: readonly [string, Category, number, number][] = [
  ['Marché Atwater', 'Groceries', 2_400, 14_000],
  ['Metro Plus', 'Groceries', 1_800, 9_500],
  ['Café Olimpico', 'Dining', 450, 1_600],
  ['Pho Lien', 'Dining', 2_200, 6_800],
  ['STM transit pass', 'Transport', 9_700, 9_700],
  ['Communauto', 'Transport', 1_200, 5_400],
  ['Hydro-Québec', 'Bills', 8_900, 16_500],
  ['Vidéotron', 'Bills', 9_500, 9_500],
  ['Simons', 'Shopping', 3_500, 18_000],
  ['Renaud-Bray', 'Shopping', 1_900, 6_500],
  ['Cinéma du Parc', 'Entertainment', 1_400, 3_200],
  ['Spotify', 'Entertainment', 1_199, 1_199],
];

/** A small deterministic generator (LCG), so every visit shows the same history. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    return state / 4_294_967_296;
  };
}

function isoDaysBefore(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

function generate(): Transaction[] {
  const next = random(2026);
  const list: Transaction[] = [];
  for (let day = 0; day < 90; day++) {
    const date = isoDaysBefore(TODAY, day);
    // Payday on the 1st and 15th; card payment on the 5th.
    const dayOfMonth = Number(date.slice(8));
    if (dayOfMonth === 1 || dayOfMonth === 15) {
      list.push(entry(date, 'Payroll: Lumio Studios', 'Income', 'chq', 312_450));
    }
    if (dayOfMonth === 5) {
      list.push(entry(date, 'Northvale Visa payment', 'Transfer', 'chq', -95_000));
    }
    const purchases = Math.floor(next() * 2.4);
    for (let i = 0; i < purchases; i++) {
      const [name, category, min, max] = MERCHANTS[Math.floor(next() * MERCHANTS.length)]!;
      const amount = Math.round(min + next() * (max - min));
      list.push(entry(date, name, category, next() < 0.55 ? 'visa' : 'chq', -amount));
    }
  }
  return list.map((transaction, index) => ({
    ...transaction,
    id: `t${String(list.length - index).padStart(4, '0')}`,
    status: transaction.date >= isoDaysBefore(TODAY, 1) ? 'pending' : 'posted',
  }));
}

function entry(
  date: string,
  description: string,
  category: Category,
  accountId: string,
  amount: Cents,
): Transaction {
  return { id: '', date, description, category, accountId, amount, status: 'posted' };
}

/** Payroll lands on the 1st and the 15th: the next one after `today`. */
export function nextPayday(today: string = TODAY): string {
  const [year, month, day] = today.split('-').map(Number) as [number, number, number];
  if (day < 15) return `${String(year)}-${String(month).padStart(2, '0')}-15`;
  const next = new Date(Date.UTC(year, month, 1));
  return next.toISOString().slice(0, 10);
}

/** Newest first. */
export const TRANSACTIONS: readonly Transaction[] = generate();

export const transactionById = (id: string) =>
  TRANSACTIONS.find((transaction) => transaction.id === id);

export const CATEGORIES: readonly Category[] = [
  'Income',
  'Groceries',
  'Dining',
  'Transport',
  'Bills',
  'Shopping',
  'Entertainment',
  'Transfer',
];
