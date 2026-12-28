import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { TesAlert, TesButton, TesFormField, TesInput } from '@brunogutierre/tessera';
import { PATIENT } from '../../data/clinic';
import { DEMO_CODE, Session } from '../../data/session';

const DEMO_EMAIL = 'elise.tremblay@example.com';

/**
 * Sign-in in two steps, email then a one-time code. The code field is a plain input with
 * autocomplete="one-time-code" until Tessera's PIN input is released.
 */
@Component({
  selector: 'app-sign-in',
  imports: [TesAlert, TesButton, TesFormField, TesInput],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignIn {
  readonly #session = inject(Session);
  readonly #router = inject(Router);
  readonly #injector = inject(Injector);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly patient = PATIENT;
  protected readonly demoCode = DEMO_CODE;
  protected readonly stage = signal<'email' | 'code'>('email');
  protected readonly email = signal(DEMO_EMAIL);
  protected readonly code = signal('');
  protected readonly error = signal<string | null>(null);

  /** "e•••@example.com": enough to recognise the address without showing it. */
  protected maskedEmail(): string {
    const [name = '', domain = ''] = this.email().split('@');
    return `${name.slice(0, 1)}•••@${domain}`;
  }

  protected editEmail(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    this.error.set(null);
  }

  protected editCode(event: Event): void {
    this.code.set((event.target as HTMLInputElement).value);
    this.error.set(null);
  }

  protected sendCode(event: Event): void {
    event.preventDefault();
    const email = this.email().trim();
    if (!email) {
      this.error.set($localize`:@@signIn.error.emailEmpty:Enter your email address.`);
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.error.set(
        $localize`:@@signIn.error.emailFormat:Enter an email address like name@example.com.`,
      );
    } else {
      this.stage.set('code');
      this.#focusHeading();
    }
  }

  protected verify(event: Event): void {
    event.preventDefault();
    // People paste codes with spaces or dashes ("246 810"): only the digits count.
    const code = this.code().replace(/\D/g, '');
    if (code.length !== DEMO_CODE.length) {
      this.error.set($localize`:@@signIn.error.codeLength:Enter the 6 digits of the code.`);
    } else if (code !== DEMO_CODE) {
      this.error.set(
        $localize`:@@signIn.error.codeWrong:That code is not right. Check it and try again.`,
      );
    } else {
      this.#session.signIn();
      void this.#router.navigate(['/dashboard']);
    }
  }

  protected changeEmail(): void {
    this.stage.set('email');
    this.code.set('');
    this.error.set(null);
    this.#focusHeading();
  }

  #focusHeading(): void {
    afterNextRender(() => this.heading().nativeElement.focus(), { injector: this.#injector });
  }
}
