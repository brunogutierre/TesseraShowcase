import type { ClinicianId } from './clinic';
import type { Localized } from './text';

export type RecordKind = 'lab' | 'imaging' | 'immunization' | 'visit';

/** How a result reads against its reference range; only lab and imaging results have one. */
export type RecordFlag = 'normal' | 'follow-up';

/** One measured value of a lab result, with the lab's reference range (numbers, so each language formats them). */
export interface LabValue {
  readonly name: Localized;
  readonly value: number;
  readonly low: number;
  readonly high: number;
  readonly unit: string;
  readonly flag: RecordFlag;
}

export interface HealthRecord {
  readonly id: string;
  readonly kind: RecordKind;
  readonly date: string;
  readonly title: Localized;
  readonly clinicianId: ClinicianId;
  readonly flag?: RecordFlag;
  /** One plain-language sentence written for the patient. */
  readonly summary: Localized;
  readonly values?: readonly LabValue[];
}

/** Newest first. */
export const RECORDS: readonly HealthRecord[] = [
  {
    id: 'r-vitamin-d',
    kind: 'lab',
    date: '2027-02-10',
    title: { en: 'Vitamin D', 'fr-CA': 'Vitamine D' },
    clinicianId: 'gagnon',
    flag: 'follow-up',
    summary: {
      en: 'A little low for winter. Dr. Gagnon will talk about a supplement at your check-up.',
      'fr-CA':
        'Un peu basse pour l’hiver. La Dre Gagnon vous parlera d’un supplément lors de votre bilan.',
    },
    values: [
      {
        name: { en: '25-hydroxy vitamin D', 'fr-CA': '25-hydroxyvitamine D' },
        value: 58,
        low: 75,
        high: 250,
        unit: 'nmol/L',
        flag: 'follow-up',
      },
    ],
  },
  {
    id: 'r-cbc',
    kind: 'lab',
    date: '2027-02-10',
    title: { en: 'Complete blood count', 'fr-CA': 'Formule sanguine complète' },
    clinicianId: 'gagnon',
    flag: 'normal',
    summary: {
      en: 'All values are within the normal range.',
      'fr-CA': 'Toutes les valeurs sont dans les limites normales.',
    },
    values: [
      {
        name: { en: 'Hemoglobin', 'fr-CA': 'Hémoglobine' },
        value: 134,
        low: 120,
        high: 160,
        unit: 'g/L',
        flag: 'normal',
      },
      {
        name: { en: 'White blood cells', 'fr-CA': 'Globules blancs' },
        value: 6.2,
        low: 4.0,
        high: 11.0,
        unit: '× 10⁹/L',
        flag: 'normal',
      },
      {
        name: { en: 'Platelets', 'fr-CA': 'Plaquettes' },
        value: 248,
        low: 150,
        high: 400,
        unit: '× 10⁹/L',
        flag: 'normal',
      },
    ],
  },
  {
    id: 'r-flu-2027',
    kind: 'immunization',
    date: '2027-01-20',
    title: { en: 'Flu vaccine, 2026–2027 season', 'fr-CA': 'Vaccin antigrippal, saison 2026-2027' },
    clinicianId: 'nair',
    summary: {
      en: 'Given in the left arm. No reaction reported.',
      'fr-CA': 'Administré dans le bras gauche. Aucune réaction signalée.',
    },
  },
  {
    id: 'r-knee-xray',
    kind: 'imaging',
    date: '2026-11-12',
    title: { en: 'Left knee X-ray', 'fr-CA': 'Radiographie du genou gauche' },
    clinicianId: 'gagnon',
    flag: 'normal',
    summary: {
      en: 'No fracture or arthritis. The pain is likely from the tendon; physiotherapy is advised.',
      'fr-CA':
        'Ni fracture ni arthrose. La douleur vient sans doute du tendon; la physiothérapie est conseillée.',
    },
  },
  {
    id: 'r-visit-2026-11-04',
    kind: 'visit',
    date: '2026-11-04',
    title: { en: 'Video visit: knee pain', 'fr-CA': 'Consultation vidéo\u00a0: douleur au genou' },
    clinicianId: 'gagnon',
    summary: {
      en: 'Pain on the outside of the left knee after runs. X-ray ordered; rest from running for two weeks.',
      'fr-CA':
        'Douleur à l’extérieur du genou gauche après la course. Radiographie demandée; pause de course de deux semaines.',
    },
  },
];

export function findRecord(id: string | null | undefined): HealthRecord | undefined {
  return RECORDS.find((record) => record.id === id);
}
