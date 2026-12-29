import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TesAlert, TesAvatar, TesBadge, TesCard } from '@brunogutierre/tessera';
import { upcomingAppointments } from '../../data/appointments';
import { CARE_TEAM, CLINICIANS, PATIENT, TODAY } from '../../data/clinic';
import { Inbox, lastMessage } from '../../data/inbox';
import { RECORD_FLAG_LABELS, RECORD_FLAG_TONES, VISIT_MODE_LABELS } from '../../data/labels';
import { RECORDS } from '../../data/records';
import { injectText } from '../../data/text';

/** The patient's front page: the next visit, unread messages, new results and the care team. */
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, TesAlert, TesAvatar, TesBadge, TesCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly text = injectText();
  protected readonly patient = PATIENT;
  protected readonly clinicians = CLINICIANS;
  protected readonly today = TODAY;
  protected readonly modeLabels = VISIT_MODE_LABELS;
  protected readonly flagLabels = RECORD_FLAG_LABELS;
  protected readonly flagTones = RECORD_FLAG_TONES;

  protected readonly upcoming = upcomingAppointments();
  protected readonly next = this.upcoming[0];
  protected readonly later = this.upcoming.slice(1);
  protected readonly unread = inject(Inbox).unread;
  protected readonly lastMessage = lastMessage;
  /** Results from the latest lab or imaging date. */
  protected readonly newResults = RECORDS.filter((record) => record.date === RECORDS[0]?.date);
  protected readonly team = CARE_TEAM.map((id) => CLINICIANS[id]);
}
