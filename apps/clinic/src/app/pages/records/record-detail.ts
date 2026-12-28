import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TesBadge, TesBreadcrumbs, TesTable } from '@brunogutierre/tessera';
import { CLINICIANS } from '../../data/clinic';
import { RECORD_FLAG_LABELS, RECORD_FLAG_TONES, RECORD_KIND_LABELS } from '../../data/labels';
import { findRecord } from '../../data/records';
import { injectText } from '../../data/text';

/** One record: its facts, the plain-language summary and, for lab results, every value. */
@Component({
  selector: 'app-record-detail',
  imports: [RouterLink, TesBadge, TesBreadcrumbs, TesTable],
  templateUrl: './record-detail.html',
  styleUrl: './record-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecordDetail {
  /** From the route: `records/:id`. */
  readonly id = input.required<string>();

  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly kindLabels = RECORD_KIND_LABELS;
  protected readonly flagLabels = RECORD_FLAG_LABELS;
  protected readonly flagTones = RECORD_FLAG_TONES;
  protected readonly record = computed(() => findRecord(this.id()));
}
