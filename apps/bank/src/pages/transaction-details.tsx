import { Badge, Breadcrumbs, Button, Card, toaster } from '@brunogutierre/tessera-react';
import { TransactionTable } from '../components/transaction-table';
import { accountById, maskedNumber } from '../data/accounts';
import { formatDate, formatSigned } from '../data/money';
import { TRANSACTIONS, type Transaction } from '../data/transactions';
import { href } from '../router';
import './transaction-details.css';

interface Props {
  transaction: Transaction;
}

/** Where this transaction sits: rendered above the page heading. */
export function TransactionTrail({ transaction }: Props) {
  return (
    <Breadcrumbs className="trail">
      <li>
        <a href={href('/')}>Overview</a>
      </li>
      <li>
        <a href={href('/transactions')}>Transactions</a>
      </li>
      <li aria-current="page">{transaction.description}</li>
    </Breadcrumbs>
  );
}

/** One transaction: its details, and other payments to or from the same party. */
export function TransactionDetails({ transaction }: Props) {
  const account = accountById(transaction.accountId);
  const others = TRANSACTIONS.filter(
    (row) => row.description === transaction.description && row.id !== transaction.id,
  ).slice(0, 5);

  return (
    <div className="details">
      <Card as="section" aria-label="Transaction details">
        <p
          className="details__amount amount"
          data-direction={transaction.amount > 0 ? 'in' : 'out'}
        >
          {formatSigned(transaction.amount)}
        </p>
        <dl className="details__list">
          <dt>Date</dt>
          <dd>{formatDate(transaction.date)}</dd>
          <dt>Status</dt>
          <dd>
            {transaction.status === 'pending' ? (
              <Badge tone="warning">Pending</Badge>
            ) : (
              <Badge tone="success">Posted</Badge>
            )}
          </dd>
          <dt>Category</dt>
          <dd>{transaction.category}</dd>
          <dt>Account</dt>
          <dd>{account ? `${account.name} (${maskedNumber(account)})` : transaction.accountId}</dd>
          <dt>Reference</dt>
          <dd className="details__reference">{transaction.id.toUpperCase()}</dd>
        </dl>
        <div className="details__actions">
          <Button
            variant="secondary"
            onClick={() =>
              toaster.show({
                message: 'This is a demo: nobody reads the report, but thank you.',
              })
            }
          >
            Report a problem
          </Button>
        </div>
      </Card>

      {others.length > 0 && (
        <section aria-labelledby="others-heading">
          <h2 id="others-heading" className="section-title">
            Other transactions with {transaction.description}
          </h2>
          <TransactionTable rows={others} caption="Most recent first" />
        </section>
      )}
    </div>
  );
}
