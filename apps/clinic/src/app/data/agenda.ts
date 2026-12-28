import { computed, Injectable, signal } from '@angular/core';
import { type Appointment, APPOINTMENTS } from './appointments';
import { type ClinicianId, TODAY } from './clinic';

/** Days a booking can fall on: the next four weeks, ending before the clocks change on March 14. */
export const BOOKING_FIRST_DAY = '2027-02-16';
export const BOOKING_LAST_DAY = '2027-03-12';

const SLOT_TIMES = ['08:30', '09:15', '10:00', '11:15', '13:30', '14:15', '15:00', '16:30'];

/** A small, stable hash, so the same clinician and day always show the same free times. */
function hash(text: string): number {
  let value = 7;
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) % 1_000_003;
  return value;
}

/**
 * The patient's appointments for this visit: the fixtures plus anything booked now, in memory only.
 */
@Injectable({ providedIn: 'root' })
export class Agenda {
  readonly #booked = signal<readonly Appointment[]>([]);

  readonly appointments = computed(() => [...APPOINTMENTS, ...this.#booked()]);
  /** After the demo's "now", soonest first. */
  readonly upcoming = computed(() =>
    this.appointments()
      .filter((appointment) => appointment.start > TODAY)
      .sort((a, b) => a.start.localeCompare(b.start)),
  );

  /** Free start times (ISO, clinic time) for one clinician on one day; none on weekends. */
  freeSlots(clinicianId: ClinicianId, day: string): string[] {
    const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
    if (weekday === 0 || weekday === 6 || day < BOOKING_FIRST_DAY || day > BOOKING_LAST_DAY) {
      return [];
    }
    const taken = new Set(this.appointments().map((appointment) => appointment.start));
    return SLOT_TIMES.filter((time) => hash(`${clinicianId}${day}${time}`) % 3 !== 0)
      .map((time) => `${day}T${time}:00-05:00`)
      .filter((start) => !taken.has(start));
  }

  book(appointment: Omit<Appointment, 'id'>): Appointment {
    const booked = { ...appointment, id: `a-booked-${String(this.#booked().length + 1)}` };
    this.#booked.update((list) => [...list, booked]);
    return booked;
  }
}
