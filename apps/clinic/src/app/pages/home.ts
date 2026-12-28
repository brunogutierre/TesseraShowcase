import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TesCard } from '@brunogutierre/tessera';

/** The portal's front page; it becomes the patient dashboard once sign-in is in place. */
@Component({
  selector: 'app-home',
  imports: [TesCard],
  template: `
    <h1 i18n="@@home.title">Your care, in one place</h1>
    <p class="lede" i18n="@@home.lede">
      Book appointments, read your records and message your care team at Lakeshore Family Clinic.
    </p>
    <tes-card>
      <h2 i18n="@@home.soon.title">The portal is opening soon</h2>
      <p i18n="@@home.soon.body">
        Sign-in, the dashboard, booking, records and messages arrive one screen at a time.
      </p>
    </tes-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
