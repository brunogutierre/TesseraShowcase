import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TesBadge, TesCheckbox, TesChoice, TesFieldset } from '@brunogutierre/tessera';
import { CLINICIANS } from '../../data/clinic';
import { RECORD_FLAG_LABELS, RECORD_FLAG_TONES, RECORD_KIND_LABELS } from '../../data/labels';
import { type RecordKind, RECORDS } from '../../data/records';
import { injectText } from '../../data/text';

const KINDS: readonly RecordKind[] = ['lab', 'imaging', 'immunization', 'visit'];

/**
 * Every record, newest first, filtered by kind. The filter is a set of checkboxes for now; it
 * becomes a Tessera tag group once that component is released.
 */
@Component({
  selector: 'app-records',
  imports: [RouterLink, TesBadge, TesCheckbox, TesChoice, TesFieldset],
  templateUrl: './records.html',
  styleUrl: './records.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Records {
  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly kinds = KINDS;
  protected readonly kindLabels = RECORD_KIND_LABELS;
  protected readonly flagLabels = RECORD_FLAG_LABELS;
  protected readonly flagTones = RECORD_FLAG_TONES;

  protected readonly shown = signal<ReadonlySet<RecordKind>>(new Set(KINDS));
  protected readonly records = computed(() =>
    RECORDS.filter((record) => this.shown().has(record.kind)),
  );

  protected toggle(kind: RecordKind, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.shown.update((shown) => {
      const next = new Set(shown);
      if (checked) next.add(kind);
      else next.delete(kind);
      return next;
    });
  }
}
