import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TesBadge, TesTagGroup } from '@brunogutierre/tessera';
import { CLINICIANS } from '../../data/clinic';
import { RECORD_FLAG_LABELS, RECORD_FLAG_TONES, RECORD_KIND_LABELS } from '../../data/labels';
import { type RecordKind, RECORDS } from '../../data/records';
import { injectText } from '../../data/text';

const KINDS: readonly RecordKind[] = ['lab', 'imaging', 'immunization', 'visit'];

/**
 * Every record, newest first, filtered by kind. The filter is a Tessera tag group with multiple
 * selection: one tab stop, arrow keys between kinds, Space or a click to show or hide one.
 */
@Component({
  selector: 'app-records',
  imports: [RouterLink, TesBadge, TesTagGroup],
  templateUrl: './records.html',
  styleUrl: './records.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Records {
  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly kindLabels = RECORD_KIND_LABELS;
  protected readonly flagLabels = RECORD_FLAG_LABELS;
  protected readonly flagTones = RECORD_FLAG_TONES;

  protected readonly filters = KINDS.map((kind) => ({
    value: kind,
    label: RECORD_KIND_LABELS[kind],
  }));
  /** The kinds shown, as the tag group's selected values. */
  protected readonly shown = signal<readonly string[]>(KINDS);
  protected readonly records = computed(() => {
    const shown = new Set(this.shown());
    return RECORDS.filter((record) => shown.has(record.kind));
  });
}
