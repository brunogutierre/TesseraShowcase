import { type ClinicianId, TODAY } from './clinic';
import type { Localized } from './text';

export type VisitMode = 'in-person' | 'video' | 'phone';

export interface Appointment {
  readonly id: string;
  readonly start: string;
  readonly minutes: number;
  readonly clinicianId: ClinicianId;
  readonly reason: Localized;
  readonly mode: VisitMode;
  /** What to do before the visit, shown with upcoming appointments. */
  readonly preparation?: Localized;
}

export const APPOINTMENTS: readonly Appointment[] = [
  {
    id: 'a-2027-03-02',
    start: '2027-03-02T10:00:00-05:00',
    minutes: 45,
    clinicianId: 'leblanc',
    reason: { en: 'Physiotherapy: left knee', 'fr-CA': 'Physiothérapie\u00a0: genou gauche' },
    mode: 'in-person',
    preparation: {
      en: 'Wear shorts or loose trousers, and bring your exercise sheet.',
      'fr-CA': 'Portez un short ou un pantalon ample, et apportez votre feuille d’exercices.',
    },
  },
  {
    id: 'a-2027-02-18',
    start: '2027-02-18T14:30:00-05:00',
    minutes: 30,
    clinicianId: 'gagnon',
    reason: { en: 'Annual check-up', 'fr-CA': 'Bilan de santé annuel' },
    mode: 'in-person',
    preparation: {
      en: 'Bring the list of medicines you take, and your questions about your blood test.',
      'fr-CA':
        'Apportez la liste des médicaments que vous prenez et vos questions sur votre prise de sang.',
    },
  },
  {
    id: 'a-2027-01-20',
    start: '2027-01-20T09:15:00-05:00',
    minutes: 15,
    clinicianId: 'nair',
    reason: { en: 'Flu vaccine', 'fr-CA': 'Vaccin contre la grippe' },
    mode: 'in-person',
  },
  {
    id: 'a-2026-12-09',
    start: '2026-12-09T16:00:00-05:00',
    minutes: 45,
    clinicianId: 'leblanc',
    reason: { en: 'Physiotherapy assessment', 'fr-CA': 'Évaluation en physiothérapie' },
    mode: 'in-person',
  },
  {
    id: 'a-2026-11-04',
    start: '2026-11-04T11:00:00-05:00',
    minutes: 20,
    clinicianId: 'gagnon',
    reason: { en: 'Knee pain after running', 'fr-CA': 'Douleur au genou après la course' },
    mode: 'video',
  },
];

/** Appointments after the demo's "now", soonest first. */
export function upcomingAppointments(): Appointment[] {
  return APPOINTMENTS.filter((appointment) => appointment.start > TODAY).sort((a, b) =>
    a.start.localeCompare(b.start),
  );
}
