import { Badge, Table, type TableColumn, type TableSort } from '@brunogutierre/tessera-react';
import { accountById } from '../data/accounts';
import { formatDay, formatSigned } from '../data/money';
import type { Transaction } from '../data/transactions';
import { href } from '../router';

const COLUMNS: readonly TableColumn<Transaction>[] = [
  { key: 'date', label: 'Date', sortable: true, render: (row) => formatDay(row.date) },
  {
    key: 'description',
    label: 'Description',
    rowHeader: true,
    sortable: true,
    render: (row) => (
      <span className="tx-description">
        <a className="tx-link" href={href(`/transactions/${row.id}`)}>
          {row.description}
        </a>
        {row.status === 'pending' && <Badge tone="warning">Pending</Badge>}
      </span>
    ),
  },
  { key: 'category', label: 'Category', sortable: true },
  {
    key: 'accountId',
    label: 'Account',
    render: (row) => accountById(row.accountId)?.name ?? row.accountId,
  },
  {
    key: 'amount',
    label: 'Amount',
    type: 'number',
    sortable: true,
    render: (row) => (
      <span className="amount" data-direction={row.amount > 0 ? 'in' : 'out'}>
        {formatSigned(row.amount)}
      </span>
    ),
  },
];

interface TransactionTableProps {
  rows: readonly Transaction[];
  caption: string;
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
}

/** Transactions as a Tessera grid: arrow keys move between cells, sortable headers sort. */
export function TransactionTable({ rows, caption, sort, onSortChange }: TransactionTableProps) {
  const sortable = onSortChange !== undefined;
  // Wide tables scroll inside their own box on narrow screens, never the whole page.
  return (
    <div className="table-scroll">
      <Table
        className="tx-table"
        columns={sortable ? COLUMNS : COLUMNS.map((column) => ({ ...column, sortable: false }))}
        rows={rows}
        rowKey={(row) => row.id}
        caption={caption}
        sort={sort}
        onSortChange={onSortChange}
      />
    </div>
  );
}
