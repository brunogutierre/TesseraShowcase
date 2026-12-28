import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  type OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  TesAlert,
  TesBreadcrumbs,
  TesButton,
  TesFormField,
  TesInput,
} from '@brunogutierre/tessera';
import { CLINICIANS, PATIENT } from '../../data/clinic';
import { Inbox } from '../../data/inbox';
import { injectText } from '../../data/text';

/** One conversation with a clinician, oldest message first, and a reply form. */
@Component({
  selector: 'app-thread',
  imports: [RouterLink, TesAlert, TesBreadcrumbs, TesButton, TesFormField, TesInput],
  templateUrl: './thread.html',
  styleUrl: './thread.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Thread implements OnInit {
  /** From the route: `messages/:id`. */
  readonly id = input.required<string>();

  readonly #inbox = inject(Inbox);
  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly patient = PATIENT;
  protected readonly thread = computed(() => this.#inbox.find(this.id()));

  protected readonly draft = signal('');
  protected readonly error = signal<string | null>(null);
  protected readonly sent = signal(false);

  ngOnInit(): void {
    this.#inbox.markRead(this.id());
  }

  protected edit(event: Event): void {
    this.draft.set((event.target as HTMLTextAreaElement).value);
    if (this.error()) this.error.set(null);
    this.sent.set(false);
  }

  protected send(event: Event): void {
    event.preventDefault();
    const text = this.draft().trim();
    if (!text) {
      this.error.set($localize`:@@thread.reply.empty:Write your message before sending it.`);
      return;
    }
    this.#inbox.reply(this.id(), text);
    this.draft.set('');
    this.sent.set(true);
  }
}
