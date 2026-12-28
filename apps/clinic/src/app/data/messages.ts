import type { ClinicianId } from './clinic';
import type { Localized } from './text';

export interface Message {
  /** The clinician who wrote it, or the patient. */
  readonly from: ClinicianId | 'patient';
  readonly date: string;
  readonly body: Localized;
}

export interface MessageThread {
  readonly id: string;
  /** The clinician the patient is writing with. */
  readonly clinicianId: ClinicianId;
  readonly subject: Localized;
  /** Oldest first. */
  readonly messages: readonly Message[];
  readonly unread: boolean;
}

/** Newest thread first. */
export const MESSAGE_THREADS: readonly MessageThread[] = [
  {
    id: 'm-blood-test',
    clinicianId: 'gagnon',
    subject: { en: 'Your blood test results', 'fr-CA': 'Vos résultats de prise de sang' },
    unread: true,
    messages: [
      {
        from: 'gagnon',
        date: '2027-02-12T16:40:00-05:00',
        body: {
          en: 'Hello Élise, your results are in your record. Your blood count is normal. Your vitamin D is a little low, which is common in winter: we will talk about a supplement at your check-up on Thursday.',
          'fr-CA':
            'Bonjour Élise, vos résultats sont dans votre dossier. Votre formule sanguine est normale. Votre vitamine D est un peu basse, ce qui est courant en hiver\u00a0: nous parlerons d’un supplément lors de votre bilan jeudi.',
        },
      },
    ],
  },
  {
    id: 'm-exercises',
    clinicianId: 'leblanc',
    subject: { en: 'New knee exercises', 'fr-CA': 'Nouveaux exercices pour le genou' },
    unread: true,
    messages: [
      {
        from: 'patient',
        date: '2027-02-05T19:12:00-05:00',
        body: {
          en: 'Hi Marc, the step-ups are getting easy. Can I try something harder before our next session?',
          'fr-CA':
            'Bonjour Marc, les montées sur marche deviennent faciles. Puis-je essayer quelque chose de plus difficile avant notre prochaine séance?',
        },
      },
      {
        from: 'leblanc',
        date: '2027-02-08T11:05:00-05:00',
        body: {
          en: 'Good news! Here is the updated sheet with two new exercises. Start with ten repetitions of each, every other day, and stop if the pain goes above 3 out of 10.',
          'fr-CA':
            'Bonne nouvelle! Voici la feuille mise à jour avec deux nouveaux exercices. Commencez par dix répétitions de chacun, un jour sur deux, et arrêtez si la douleur dépasse 3 sur 10.',
        },
      },
    ],
  },
  {
    id: 'm-vaccine',
    clinicianId: 'nair',
    subject: { en: 'After your flu vaccine', 'fr-CA': 'Après votre vaccin contre la grippe' },
    unread: false,
    messages: [
      {
        from: 'nair',
        date: '2027-01-21T09:30:00-05:00',
        body: {
          en: 'A sore arm for a day or two is normal. Call us if you have a fever over 38.5 °C or if the redness spreads.',
          'fr-CA':
            'Un bras sensible pendant un jour ou deux, c’est normal. Appelez-nous si vous faites plus de 38,5 °C de fièvre ou si la rougeur s’étend.',
        },
      },
      {
        from: 'patient',
        date: '2027-01-21T12:02:00-05:00',
        body: {
          en: 'Thank you, all good so far.',
          'fr-CA': 'Merci, tout va bien pour l’instant.',
        },
      },
    ],
  },
];
