import type { Localized } from './text';

/**
 * The demo's fixed "now". Every date in the fixtures is relative to it, so the portal reads the
 * same on every visit, in every screenshot and in the prerendered HTML.
 */
export const TODAY = '2027-02-15T09:00:00-05:00';

export interface Patient {
  readonly givenName: string;
  readonly familyName: string;
  readonly birthDate: string;
  /** The last four digits only: the full number never appears in the portal. */
  readonly healthCardEnding: string;
  readonly familyDoctorId: ClinicianId;
}

export const PATIENT: Patient = {
  givenName: 'Élise',
  familyName: 'Tremblay',
  birthDate: '1988-06-02',
  healthCardEnding: '4821',
  familyDoctorId: 'gagnon',
};

export type ClinicianId = 'gagnon' | 'haddad' | 'nair' | 'leblanc';

export interface Clinician {
  readonly id: ClinicianId;
  readonly name: string;
  readonly role: Localized;
}

export const CLINICIANS: Readonly<Record<ClinicianId, Clinician>> = {
  gagnon: {
    id: 'gagnon',
    name: 'Dr. Amélie Gagnon',
    role: { en: 'Family physician', 'fr-CA': 'Médecin de famille' },
  },
  haddad: {
    id: 'haddad',
    name: 'Dr. Yasmine Haddad',
    role: { en: 'Family physician', 'fr-CA': 'Médecin de famille' },
  },
  nair: {
    id: 'nair',
    name: 'Priya Nair',
    role: { en: 'Nurse practitioner', 'fr-CA': 'Infirmière praticienne spécialisée' },
  },
  leblanc: {
    id: 'leblanc',
    name: 'Marc Leblanc',
    role: { en: 'Physiotherapist', 'fr-CA': 'Physiothérapeute' },
  },
};

/** The clinicians this patient sees, family doctor first. */
export const CARE_TEAM: readonly ClinicianId[] = ['gagnon', 'nair', 'leblanc'];
