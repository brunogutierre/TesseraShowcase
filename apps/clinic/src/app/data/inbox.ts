import { computed, Injectable, signal } from '@angular/core';
import { TODAY } from './clinic';
import { type Message, MESSAGE_THREADS, type MessageThread } from './messages';

/**
 * The demo's message threads for this visit. Reading a thread and replying change them in
 * memory only: nothing leaves the browser, and a reload starts again from the fixtures.
 */
@Injectable({ providedIn: 'root' })
export class Inbox {
  readonly #threads = signal<readonly MessageThread[]>(MESSAGE_THREADS);

  /** Newest activity first. */
  readonly threads = computed(() =>
    [...this.#threads()].sort((a, b) => lastDate(b).localeCompare(lastDate(a))),
  );
  readonly unread = computed(() => this.threads().filter((thread) => thread.unread));

  find(id: string): MessageThread | undefined {
    return this.#threads().find((thread) => thread.id === id);
  }

  markRead(id: string): void {
    this.#update(id, (thread) => (thread.unread ? { ...thread, unread: false } : thread));
  }

  /** Adds the patient's reply, dated at the demo's "now". */
  reply(id: string, text: string): void {
    const message: Message = { from: 'patient', date: TODAY, body: { en: text, 'fr-CA': text } };
    this.#update(id, (thread) => ({ ...thread, messages: [...thread.messages, message] }));
  }

  #update(id: string, change: (thread: MessageThread) => MessageThread): void {
    this.#threads.update((threads) =>
      threads.map((thread) => (thread.id === id ? change(thread) : thread)),
    );
  }
}

export function lastMessage(thread: MessageThread): Message | undefined {
  return thread.messages.at(-1);
}

function lastDate(thread: MessageThread): string {
  return lastMessage(thread)?.date ?? '';
}
