import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TesBadge, TesCheckbox, TesChoice } from '@brunogutierre/tessera';
import { CLINICIANS } from '../../data/clinic';
import { Inbox, lastMessage } from '../../data/inbox';
import { injectText } from '../../data/text';

/** The message threads, newest activity first, with an unread-only filter. */
@Component({
  selector: 'app-messages',
  imports: [RouterLink, TesBadge, TesCheckbox, TesChoice],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Messages {
  readonly #inbox = inject(Inbox);
  protected readonly text = injectText();
  protected readonly clinicians = CLINICIANS;
  protected readonly lastMessage = lastMessage;

  protected readonly unreadOnly = signal(false);
  protected readonly threads = computed(() =>
    this.unreadOnly() ? this.#inbox.unread() : this.#inbox.threads(),
  );

  protected setUnreadOnly(event: Event): void {
    this.unreadOnly.set((event.target as HTMLInputElement).checked);
  }
}
