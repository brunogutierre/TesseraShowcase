import type { VisitMode } from './appointments';
import type { RecordFlag, RecordKind } from './records';

/** Interface names for fixture values, shared by every page that shows them. */
export const VISIT_MODE_LABELS: Readonly<Record<VisitMode, string>> = {
  'in-person': $localize`:@@visit.inPerson:At the clinic`,
  video: $localize`:@@visit.video:Video visit`,
  phone: $localize`:@@visit.phone:Phone call`,
};

export const RECORD_FLAG_LABELS: Readonly<Record<RecordFlag, string>> = {
  normal: $localize`:@@record.flag.normal:Normal`,
  'follow-up': $localize`:@@record.flag.followUp:To discuss`,
};

export const RECORD_FLAG_TONES = { normal: 'success', 'follow-up': 'warning' } as const;

export const RECORD_KIND_LABELS: Readonly<Record<RecordKind, string>> = {
  lab: $localize`:@@record.kind.lab:Lab result`,
  imaging: $localize`:@@record.kind.imaging:Imaging`,
  immunization: $localize`:@@record.kind.immunization:Immunization`,
  visit: $localize`:@@record.kind.visit:Visit note`,
};
