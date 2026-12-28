import type { ClinicianId } from './clinic';
import type { Localized } from './text';

export interface MessageThread {
  readonly id: string;
  readonly clinicianId: ClinicianId;
  /** When the latest message in the thread arrived. */
  readonly date: string;
  readonly subject: Localized;
  /** The start of the latest message. */
  readonly preview: Localized;
  readonly unread: boolean;
}

/** Newest first. */
export const MESSAGE_THREADS: readonly MessageThread[] = [
  {
    id: 'm-blood-test',
    clinicianId: 'gagnon',
    date: '2027-02-12T16:40:00-05:00',
    subject: { en: 'Your blood test results', 'fr-CA': 'Vos résultats de prise de sang' },
    preview: {
      en: 'Hello Élise, your results are in your record. Your vitamin D is a little low…',
      'fr-CA':
        'Bonjour Élise, vos résultats sont dans votre dossier. Votre vitamine D est un peu basse…',
    },
    unread: true,
  },
  {
    id: 'm-exercises',
    clinicianId: 'leblanc',
    date: '2027-02-08T11:05:00-05:00',
    subject: { en: 'New knee exercises', 'fr-CA': 'Nouveaux exercices pour le genou' },
    preview: {
      en: 'Here is the updated sheet with two new exercises. Start with ten repetitions…',
      'fr-CA':
        'Voici la feuille mise à jour avec deux nouveaux exercices. Commencez par dix répétitions…',
    },
    unread: true,
  },
  {
    id: 'm-vaccine',
    clinicianId: 'nair',
    date: '2027-01-21T09:30:00-05:00',
    subject: { en: 'After your flu vaccine', 'fr-CA': 'Après votre vaccin contre la grippe' },
    preview: {
      en: 'A sore arm for a day or two is normal. Call us if you have a fever over 38.5 °C…',
      'fr-CA':
        'Un bras sensible pendant un jour ou deux, c’est normal. Appelez-nous si vous faites plus de 38,5 °C…',
    },
    unread: false,
  },
];
