import { ButtonLink, Card } from '@brunogutierre/tessera-react';
import { TransactionTable } from '../components/transaction-table';
import { ACCOUNTS, CUSTOMER, maskedNumber, type Account } from '../data/accounts';
import { formatDay, formatMoney } from '../data/money';
import { CATEGORIES, TODAY, TRANSACTIONS, nextPayday } from '../data/transactions';
import { href } from '../router';
import './overview.css';

const MONTH = TODAY.slice(0, 7);
const thisMonth = TRANSACTIONS.filter((transaction) => transaction.date.startsWith(MONTH));

/** Spending this month by category, largest first. */
const spending = CATEGORIES.filter((category) => category !== 'Income' && category !== 'Transfer')
  .map((category) => ({
    category,
    total: -thisMonth
      .filter((transaction) => transaction.category === category)
      .reduce((sum, transaction) => sum + transaction.amount, 0),
  }))
  .filter((entry) => entry.total > 0)
  .sort((a, b) => b.total - a.total);
const largest = spending[0]?.total ?? 1;

const monthName = new Intl.DateTimeFormat('en-CA', { month: 'long' }).format(
  new Date(`${TODAY}T12:00:00`),
);

export function Overview() {
  return (
    <div className="overview">
      <p className="overview__greeting">
        Welcome back, {CUSTOMER.name.split(' ')[0]}. Here is where your money stands today.
      </p>

      <section aria-labelledby="accounts-heading">
        <h2 id="accounts-heading" className="section-title">
          Accounts
        </h2>
        <ul className="accounts">
          {ACCOUNTS.map((account) => (
            <li key={account.id}>
              <AccountCard account={account} />
            </li>
          ))}
        </ul>
      </section>

      <div className="overview__columns">
        <section aria-labelledby="spending-heading">
          <Card
            as="div"
            header={
              <h2 id="spending-heading" className="section-title">
                Spending in {monthName}
              </h2>
            }
          >
            <ul className="spending">
              {spending.map(({ category, total }) => (
                <li key={category}>
                  <span className="spending__label">{category}</span>
                  <span className="spending__amount">{formatMoney(total)}</span>
                  <span className="spending__bar" aria-hidden="true">
                    <span style={{ inlineSize: `${(total / largest) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section aria-labelledby="recent-heading" className="recent">
          <div className="section-header">
            <h2 id="recent-heading" className="section-title">
              Recent activity
            </h2>
            <ButtonLink href={href('/transactions')} variant="ghost" size="sm">
              All transactions
            </ButtonLink>
          </div>
          <TransactionTable
            rows={TRANSACTIONS.slice(0, 6)}
            caption="Six most recent transactions"
          />
        </section>
      </div>
    </div>
  );
}

function AccountCard({ account }: { account: Account }) {
  const owed = account.kind === 'credit';
  return (
    <Card as="article" className="account" aria-labelledby={`account-${account.id}`}>
      <h3 id={`account-${account.id}`} className="account__name">
        {account.name}
      </h3>
      <p className="account__number">{maskedNumber(account)}</p>
      <p className="account__balance">
        <span className="account__balance-label">{owed ? 'Balance owed' : 'Available'}</span>
        <span className="account__balance-value">{formatMoney(Math.abs(account.balance))}</span>
      </p>
      {account.target !== undefined && (
        <p className="account__target">
          {owed
            ? `${formatMoney(account.target + account.balance)} of ${formatMoney(account.target)} credit available`
            : `${Math.round((account.balance / account.target) * 100)}% of the ${formatMoney(account.target)} ${account.targetLabel?.toLowerCase() ?? 'goal'}`}
        </p>
      )}
      {account.kind === 'chequing' && (
        <p className="account__target">Next payroll deposit on {formatDay(nextPayday())}</p>
      )}
      {account.kind === 'chequing' && (
        <ButtonLink href={href('/transfer')} variant="secondary" size="sm">
          Transfer money
        </ButtonLink>
      )}
    </Card>
  );
}
