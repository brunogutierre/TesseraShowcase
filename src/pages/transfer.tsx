import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  Choice,
  Dialog,
  Fieldset,
  FormField,
  Input,
  Radio,
  Select,
  Textarea,
  toaster,
} from '@brunogutierre/tessera-react';
import { ACCOUNTS, accountById, maskedNumber } from '../data/accounts';
import { formatMoney, type Cents } from '../data/money';
import { PAYEES } from '../data/payees';
import { href } from '../router';
import './transfer.css';

/** Money can leave the chequing and savings accounts; the card is paid, not drawn from. */
const FROM_OPTIONS = ACCOUNTS.filter((account) => account.kind !== 'credit').map((account) => ({
  value: account.id,
  label: `${account.name} (${maskedNumber(account)}), ${formatMoney(account.balance)}`,
}));
const TO_OPTIONS = [
  ...ACCOUNTS.map((account) => ({ value: account.id, label: account.name })),
  ...PAYEES.map((payee) => ({ value: payee.id, label: payee.name })),
];
const recipientName = (id: string) =>
  accountById(id)?.name ?? PAYEES.find((payee) => payee.id === id)?.name ?? id;

const WHEN = { now: 'Now', payday: 'On the next payday (Jan 1)' } as const;
type When = keyof typeof WHEN;

interface Draft {
  from: string;
  to: string | null;
  amount: string;
  when: When;
  memo: string;
}

type Errors = Partial<Record<'to' | 'amount', string>>;

/** Parses "1,250.5" or "$1250.50" into cents; null when it is not an amount. */
function parseCents(text: string): Cents | null {
  const clean = text.replace(/[$,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  return Math.round(Number(clean) * 100);
}

function validate(draft: Draft): Errors {
  const errors: Errors = {};
  if (!draft.to) errors.to = 'Choose who receives the money.';
  else if (draft.to === draft.from)
    errors.to = 'Choose a different account from the one you send from.';
  const cents = parseCents(draft.amount);
  const available = accountById(draft.from)?.balance ?? 0;
  if (draft.amount.trim() === '') errors.amount = 'Enter an amount, such as 250.00.';
  else if (cents === null || cents === 0)
    errors.amount = 'Enter an amount in dollars and cents, such as 250.00.';
  else if (cents > available)
    errors.amount = `Enter ${formatMoney(available)} or less: that is what the account has available.`;
  return errors;
}

const EMPTY: Draft = { from: 'chq', to: null, amount: '', when: 'now', memo: '' };

export function Transfer() {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const review = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(draft);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // The summary lists every problem; focus it so the list is read out first.
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setConfirming(true);
  };

  const send = () => {
    setSending(true);
    // A real bank would call its API here; the demo waits a moment instead.
    window.setTimeout(() => {
      const amount = formatMoney(parseCents(draft.amount) ?? 0);
      const to = recipientName(draft.to ?? '');
      setSending(false);
      setConfirming(false);
      setDraft(EMPTY);
      toaster.show({
        tone: 'success',
        message:
          draft.when === 'now'
            ? `Sent ${amount} to ${to}.`
            : `Scheduled ${amount} to ${to} for the next payday.`,
      });
    }, 900);
  };

  const errorList = Object.entries(errors);

  return (
    <div className="transfer">
      <Card as="section" aria-label="Transfer details">
        <form className="transfer__form" noValidate onSubmit={review}>
          {errorList.length > 0 && (
            <div ref={summary} tabIndex={-1} className="transfer__summary">
              <Alert tone="danger" heading="Check the transfer before you continue">
                <ul>
                  {errorList.map(([field, message]) => (
                    <li key={field}>
                      <a href={`#transfer-${field}`} onClick={focusField(field)}>
                        {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </Alert>
            </div>
          )}

          <FormField label="From">
            <Select
              options={FROM_OPTIONS}
              value={draft.from}
              onChange={(value) => set('from', value ?? 'chq')}
            />
          </FormField>

          <FormField label="To" error={errors.to} required controlId="transfer-to">
            <Select
              options={TO_OPTIONS}
              value={draft.to}
              placeholder="Choose an account or payee"
              onChange={(value) => set('to', value)}
            />
          </FormField>

          <FormField
            label="Amount (CAD)"
            hint={`Up to ${formatMoney(accountById(draft.from)?.balance ?? 0)}.`}
            error={errors.amount}
            required
            controlId="transfer-amount"
          >
            <Input
              inputMode="decimal"
              autoComplete="off"
              value={draft.amount}
              placeholder="0.00"
              onChange={(event) => set('amount', event.target.value)}
            />
          </FormField>

          <Fieldset legend="When" orientation="horizontal">
            {(Object.keys(WHEN) as When[]).map((key) => (
              <Choice key={key}>
                <Radio
                  name="when"
                  value={key}
                  checked={draft.when === key}
                  onChange={() => set('when', key)}
                />
                {WHEN[key]}
              </Choice>
            ))}
          </Fieldset>

          <FormField label="Message for the recipient" optional>
            <Textarea
              rows={2}
              maxLength={140}
              value={draft.memo}
              onChange={(event) => set('memo', event.target.value)}
            />
          </FormField>

          <div className="transfer__actions">
            <Button type="submit" variant="primary">
              Review transfer
            </Button>
            <a href={href('/')}>Cancel</a>
          </div>
        </form>
      </Card>

      <Dialog
        open={confirming}
        onOpenChange={(open) => !sending && setConfirming(open)}
        heading="Confirm the transfer"
        size="sm"
        footer={
          <>
            <Button variant="secondary" disabled={sending} onClick={() => setConfirming(false)}>
              Edit
            </Button>
            <Button variant="primary" loading={sending} onClick={send}>
              {draft.when === 'now' ? 'Send money' : 'Schedule transfer'}
            </Button>
          </>
        }
      >
        <dl className="transfer__review">
          <dt>From</dt>
          <dd>{recipientName(draft.from)}</dd>
          <dt>To</dt>
          <dd>{recipientName(draft.to ?? '')}</dd>
          <dt>Amount</dt>
          <dd className="amount">{formatMoney(parseCents(draft.amount) ?? 0)}</dd>
          <dt>When</dt>
          <dd>{WHEN[draft.when]}</dd>
          {draft.memo.trim() !== '' && (
            <>
              <dt>Message</dt>
              <dd>{draft.memo}</dd>
            </>
          )}
        </dl>
      </Dialog>
    </div>
  );
}

/** An error link moves focus to its field without changing the route hash. */
const focusField = (field: string) => (event: MouseEvent) => {
  event.preventDefault();
  document.getElementById(`transfer-${field}`)?.focus();
};
