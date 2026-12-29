import { inject, LOCALE_ID } from '@angular/core';

/** The portal's two languages. */
export type Locale = 'en' | 'fr-CA';

/** Fixture text in both languages: the type makes a missing translation a compile error. */
export type Localized = Readonly<Record<Locale, string>>;

/** The clinic's time zone: dates read the same in every browser and in the prerendered HTML. */
const TIME_ZONE = 'America/Toronto';

/**
 * Text and date helpers for the current build's language. Call in an injection context.
 *
 * Interface strings use $localize; fixture data (appointments, records, messages) carries both
 * languages in the object itself, so each record stays one readable unit.
 */
export function injectText() {
  const locale: Locale = inject(LOCALE_ID) === 'fr-CA' ? 'fr-CA' : 'en';
  // A date without a time ("2027-02-10") is a calendar day: JavaScript reads it as UTC midnight,
  // so it is formatted in UTC, or it would show as the day before in the clinic's time zone.
  const format = (iso: string, options: Intl.DateTimeFormatOptions): string =>
    new Intl.DateTimeFormat(locale, {
      timeZone: iso.length === 10 ? 'UTC' : TIME_ZONE,
      ...options,
    }).format(new Date(iso));
  return {
    locale,
    t: (text: Localized): string => text[locale],
    /** "Thursday, February 18" */
    day: (iso: string): string => format(iso, { weekday: 'long', month: 'long', day: 'numeric' }),
    /** "Feb 18, 2027" */
    date: (iso: string): string => format(iso, { dateStyle: 'medium' }),
    /** "6.2" or "6,2" */
    number: (value: number): string => new Intl.NumberFormat(locale).format(value),
    /** "2:30 PM" or "14 h 30" */
    time: (iso: string): string => format(iso, { timeStyle: 'short' }),
  };
}

export type Text = ReturnType<typeof injectText>;
