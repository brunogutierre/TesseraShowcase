/** Amounts are integer cents, so sums never pick up floating-point noise. */
export type Cents = number;

const currency = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
const signed = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  signDisplay: 'exceptZero',
});

/** `$4,862.37` */
export const formatMoney = (cents: Cents) => currency.format(cents / 100);

/** `+$2,450.00` or `−$84.12`: for transactions, where the sign is the point. */
export const formatSigned = (cents: Cents) => signed.format(cents / 100);

const date = new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric' });
const longDate = new Intl.DateTimeFormat('en-CA', { dateStyle: 'medium' });

/** `Dec 18` */
export const formatDay = (iso: string) => date.format(new Date(`${iso}T12:00:00`));

/** `Dec 18, 2026` */
export const formatDate = (iso: string) => longDate.format(new Date(`${iso}T12:00:00`));
