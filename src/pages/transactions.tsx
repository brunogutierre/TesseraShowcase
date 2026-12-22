import { useMemo, useState } from 'react';
import {
  Button,
  FormField,
  Input,
  Paginator,
  Select,
  sortRows,
  type TableSort,
} from '@brunogutierre/tessera-react';
import { TransactionTable } from '../components/transaction-table';
import { ACCOUNTS } from '../data/accounts';
import { formatSigned } from '../data/money';
import { CATEGORIES, TRANSACTIONS, type Transaction } from '../data/transactions';
import './transactions.css';

const ACCOUNT_OPTIONS = [
  { value: 'all', label: 'All accounts' },
  ...ACCOUNTS.map((account) => ({ value: account.id, label: account.name })),
];
const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({ value: category, label: category }));

const NEWEST_FIRST: TableSort = { active: 'date', direction: 'desc' };

export function Transactions() {
  const [query, setQuery] = useState('');
  const [account, setAccount] = useState('all');
  const [categories, setCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort>(NEWEST_FIRST);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    const text = query.trim().toLocaleLowerCase();
    return TRANSACTIONS.filter(
      (row: Transaction) =>
        (account === 'all' || row.accountId === account) &&
        (categories.length === 0 || categories.includes(row.category)) &&
        (text === '' || row.description.toLocaleLowerCase().includes(text)),
    );
  }, [query, account, categories]);

  // sortRows is stable: rows of the same day keep their newest-first order.
  const sorted = useMemo(() => sortRows(filtered, sort), [filtered, sort]);
  const page = sorted.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
  const net = filtered.reduce((sum, row) => sum + row.amount, 0);
  const filtering = query !== '' || account !== 'all' || categories.length > 0;

  // Any filter change starts again from the first page.
  const filter =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setPageIndex(0);
    };

  return (
    <div className="transactions">
      <search className="filters" aria-label="Filter transactions">
        <FormField label="Search">
          <Input
            type="search"
            value={query}
            placeholder="Merchant or payee"
            onChange={(event) => filter(setQuery)(event.target.value)}
          />
        </FormField>
        <FormField label="Account">
          <Select
            options={ACCOUNT_OPTIONS}
            value={account}
            onChange={(value) => filter(setAccount)(value ?? 'all')}
          />
        </FormField>
        <FormField label="Categories">
          <Select
            multiple
            options={CATEGORY_OPTIONS}
            value={categories}
            placeholder="All categories"
            onChange={filter(setCategories)}
          />
        </FormField>
        {filtering && (
          <Button
            variant="ghost"
            onClick={() => {
              setQuery('');
              setAccount('all');
              setCategories([]);
              setPageIndex(0);
            }}
          >
            Clear filters
          </Button>
        )}
      </search>

      <p className="transactions__summary" role="status">
        {filtered.length === 0
          ? 'No transactions match these filters.'
          : `${String(filtered.length)} transactions, net ${formatSigned(net)}`}
      </p>

      {filtered.length > 0 && (
        <>
          <TransactionTable
            rows={page}
            caption="Transactions, last 90 days"
            sort={sort}
            onSortChange={(next) => {
              setSort(next);
              setPageIndex(0);
            }}
          />
          <Paginator
            length={filtered.length}
            pageIndex={pageIndex}
            onPageIndexChange={setPageIndex}
            pageSize={pageSize}
            pageSizes={[10, 25, 50]}
            onPageSizeChange={(size, index) => {
              setPageSize(size);
              setPageIndex(index);
            }}
          />
        </>
      )}
    </div>
  );
}
