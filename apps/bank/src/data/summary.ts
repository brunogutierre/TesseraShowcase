import type { Cents } from './money';
import { TODAY, type Transaction } from './transactions';

export interface Flow {
  in: Cents;
  out: Cents;
  net: Cents;
}

/** `2026-11-20` for `2026-12-20`; the day is clamped to the shorter month (Mar 31 → Feb 28). */
export function sameDayLastMonth(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number) as [number, number, number];
  const lastDay = new Date(Date.UTC(year, month - 1, 0)).getUTCDate();
  const previous = new Date(Date.UTC(year, month - 2, Math.min(day, lastDay)));
  return previous.toISOString().slice(0, 10);
}

/**
 * Money in and out from the 1st of the month to `until`, over all accounts. Transfers between the
 * customer's own accounts (paying the card) are neither income nor spending, so they are left out.
 */
export function flowUntil(transactions: readonly Transaction[], until: string): Flow {
  const from = `${until.slice(0, 7)}-01`;
  let moneyIn = 0;
  let moneyOut = 0;
  for (const { date, amount, category } of transactions) {
    if (date < from || date > until || category === 'Transfer') continue;
    if (amount > 0) moneyIn += amount;
    else moneyOut -= amount;
  }
  return { in: moneyIn, out: moneyOut, net: moneyIn - moneyOut };
}

/** Change as a ratio for `Stat`: 0.125 is +12.5%. Undefined when there is nothing to compare to. */
export function change(current: Cents, previous: Cents): number | undefined {
  return previous === 0 ? undefined : (current - previous) / Math.abs(previous);
}

/** This month so far against the same days of last month. */
export function monthToDate(transactions: readonly Transaction[], today: string = TODAY) {
  return {
    current: flowUntil(transactions, today),
    previous: flowUntil(transactions, sameDayLastMonth(today)),
  };
}
