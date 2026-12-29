import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  TesAlert,
  TesButton,
  TesCalendar,
  TesChoice,
  TesFieldset,
  TesFormField,
  TesInput,
  TesRadio,
  TesStepper,
} from '@brunogutierre/tessera';
import { Agenda, BOOKING_FIRST_DAY, BOOKING_LAST_DAY } from '../../data/agenda';
import type { Appointment, VisitMode } from '../../data/appointments';
import { CARE_TEAM, type ClinicianId, CLINICIANS, TODAY } from '../../data/clinic';
import { VISIT_MODE_LABELS } from '../../data/labels';
import { injectText } from '../../data/text';

type Step = 1 | 2 | 3 | 4;

const STEP_TITLES: Record<Step, string> = {
  1: $localize`:@@book.step1:Who and why`,
  2: $localize`:@@book.step2:Day and time`,
  3: $localize`:@@book.step3:How you will meet`,
  4: $localize`:@@book.step4:Review and book`,
};

const STEPS: readonly Step[] = [1, 2, 3, 4];

const MODES: readonly VisitMode[] = ['in-person', 'video', 'phone'];

/**
 * Booking in four steps, one question each, shown by Tessera's stepper. Each step checks its
 * answer before moving on, and focus goes to the new step's heading, as on a page load. The
 * heading also says "Step N of 4" in hidden text, since focus lands there and not on the stepper.
 * Earlier steps stay reachable from the stepper; a step with errors is marked invalid in it.
 */
@Component({
  selector: 'app-book',
  imports: [
    RouterLink,
    TesAlert,
    TesButton,
    TesCalendar,
    TesChoice,
    TesFieldset,
    TesFormField,
    TesInput,
    TesRadio,
    TesStepper,
  ],
  templateUrl: './book.html',
  styleUrl: './book.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Book {
  readonly #agenda = inject(Agenda);
  readonly #injector = inject(Injector);
  private readonly stepHeading = viewChild<ElementRef<HTMLElement>>('stepHeading');

  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly team = CARE_TEAM.map((id) => CLINICIANS[id]);
  protected readonly modes = MODES;
  protected readonly modeLabels = VISIT_MODE_LABELS;
  protected readonly stepTitles = STEP_TITLES;
  protected readonly firstDay = BOOKING_FIRST_DAY;
  protected readonly lastDay = BOOKING_LAST_DAY;
  protected readonly today = TODAY.slice(0, 10);

  protected readonly step = signal<Step>(1);
  protected readonly clinicianId = signal<ClinicianId | null>(null);
  protected readonly reason = signal('');
  protected readonly day = signal<string | null>(null);
  protected readonly start = signal<string | null>(null);
  protected readonly mode = signal<VisitMode | null>(null);
  protected readonly errors = signal<Partial<Record<string, string>>>({});
  protected readonly booked = signal<Appointment | null>(null);

  /** The current step is marked invalid while its errors are shown. */
  protected readonly steps = computed(() => {
    const invalid = Object.keys(this.errors()).length > 0;
    return STEPS.map((step) => ({
      label: STEP_TITLES[step],
      invalid: invalid && step === this.step(),
    }));
  });

  protected readonly slots = computed(() => {
    const clinicianId = this.clinicianId();
    const day = this.day();
    return clinicianId && day ? this.#agenda.freeSlots(clinicianId, day) : [];
  });

  protected chooseClinician(id: ClinicianId): void {
    if (this.clinicianId() !== id) this.start.set(null);
    this.clinicianId.set(id);
    this.#clear('clinician');
  }

  protected editReason(event: Event): void {
    this.reason.set((event.target as HTMLInputElement).value);
    this.#clear('reason');
  }

  protected chooseDay(day: string | null): void {
    this.day.set(day);
    this.start.set(null);
    this.#clear('day');
  }

  protected chooseStart(start: string): void {
    this.start.set(start);
    this.#clear('time');
  }

  protected chooseMode(mode: VisitMode): void {
    this.mode.set(mode);
    this.#clear('mode');
  }

  /** Checks the current step; moves on only when it is complete. */
  protected next(event: Event): void {
    event.preventDefault();
    const errors = this.#check(this.step());
    this.errors.set(errors);
    if (Object.keys(errors).length) return;
    if (this.step() === 4) this.#book();
    else this.goTo((this.step() + 1) as Step);
  }

  protected back(): void {
    if (this.step() > 1) this.goTo((this.step() - 1) as Step);
  }

  /** The step at a stepper index (from 0). */
  protected stepAt(index: number): Step {
    return STEPS[index] ?? 1;
  }

  protected goTo(step: Step): void {
    this.errors.set({});
    this.step.set(step);
    this.#focusHeading();
  }

  #check(step: Step): Record<string, string> {
    const errors: Record<string, string> = {};
    if (step === 1) {
      if (!this.clinicianId()) {
        errors['clinician'] = $localize`:@@book.error.clinician:Choose who you want to see.`;
      }
      if (!this.reason().trim()) {
        errors['reason'] = $localize`:@@book.error.reason:Say in a few words why you are coming.`;
      }
    }
    if (step === 2) {
      if (!this.day()) errors['day'] = $localize`:@@book.error.day:Choose a day.`;
      else if (!this.start()) errors['time'] = $localize`:@@book.error.time:Choose a time.`;
    }
    if (step === 3 && !this.mode()) {
      errors['mode'] = $localize`:@@book.error.mode:Choose how you will meet.`;
    }
    return errors;
  }

  #book(): void {
    const clinicianId = this.clinicianId();
    const start = this.start();
    const mode = this.mode();
    if (!clinicianId || !start || !mode) return;
    const reason = this.reason().trim();
    this.booked.set(
      this.#agenda.book({
        clinicianId,
        start,
        mode,
        minutes: 30,
        reason: { en: reason, 'fr-CA': reason },
      }),
    );
    this.#focusHeading();
  }

  #clear(field: string): void {
    if (!this.errors()[field]) return;
    this.errors.update((errors) => {
      const rest = { ...errors };
      delete rest[field];
      return rest;
    });
  }

  #focusHeading(): void {
    afterNextRender(() => this.stepHeading()?.nativeElement.focus(), { injector: this.#injector });
  }
}
