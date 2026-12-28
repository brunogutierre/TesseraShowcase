import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TesAlert, TesAvatar, TesBadge, TesCard } from '@brunogutierre/tessera';
import { upcomingAppointments, type VisitMode } from '../../data/appointments';
import { CARE_TEAM, CLINICIANS, PATIENT, TODAY } from '../../data/clinic';
import { MESSAGE_THREADS } from '../../data/messages';
import { type RecordFlag, RECORDS } from '../../data/records';
import { injectText } from '../../data/text';

const MODE_LABELS: Record<VisitMode, string> = {
  'in-person': $localize`:@@visit.inPerson:At the clinic`,
  video: $localize`:@@visit.video:Video visit`,
  phone: $localize`:@@visit.phone:Phone call`,
};

const FLAG_LABELS: Record<RecordFlag, string> = {
  normal: $localize`:@@record.flag.normal:Normal`,
  'follow-up': $localize`:@@record.flag.followUp:To discuss`,
};

/** The patient's front page: the next visit, unread messages, new results and the care team. */
@Component({
  selector: 'app-dashboard',
  imports: [TesAlert, TesAvatar, TesBadge, TesCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly text = injectText();
  protected readonly patient = PATIENT;
  protected readonly clinicians = CLINICIANS;
  protected readonly today = TODAY;
  protected readonly modeLabels = MODE_LABELS;
  protected readonly flagLabels = FLAG_LABELS;

  protected readonly upcoming = upcomingAppointments();
  protected readonly next = this.upcoming[0];
  protected readonly later = this.upcoming.slice(1);
  protected readonly unread = MESSAGE_THREADS.filter((thread) => thread.unread);
  /** Results from the latest lab or imaging date. */
  protected readonly newResults = RECORDS.filter((record) => record.date === RECORDS[0]?.date);
  protected readonly team = CARE_TEAM.map((id) => CLINICIANS[id]);
}
