import { useState, type ReactNode } from 'react';
import './Table.css';

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: T[keyof T], row: T, index: number) => ReactNode;
}

interface TableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  keyField: keyof T;
  onRowClick?: (row: T) => void;
  emptyContent?: ReactNode;
  footer?: ReactNode;
  className?: string;
  loading?: boolean;
}

type SortDirection = 'asc' | 'desc';

function Table<T extends Record<string, unknown>>({
  columns,
  data,
  keyField,
  onRowClick,
  emptyContent,
  footer,
  className = '',
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>('asc');

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return 1;
    if (bVal == null) return -1;

    let result = 0;
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      result = aVal - bVal;
    } else {
      result = String(aVal).localeCompare(String(bVal));
    }
    return sortDir === 'asc' ? result : -result;
  });

  return (
    <div className={`table-wrapper ${className}`}>
      <table className="table" role="grid">
        <thead className="table__head">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={[
                  'table__th',
                  col.sortable ? 'table__th--sortable' : '',
                  col.sortable && sortKey === col.key ? 'table__th--sorted' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  width: col.width,
                  textAlign: col.align ?? 'left',
                }}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
                aria-sort={
                  col.sortable && sortKey === col.key
                    ? sortDir === 'asc' ? 'ascending' : 'descending'
                    : undefined
                }
              >
                {col.header}
                {col.sortable && (
                  <span className="table__sort-icon" aria-hidden="true">
                    {sortKey === col.key ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="table__body">
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="table__empty">
                {emptyContent ?? 'No data available.'}
              </td>
            </tr>
          ) : (
            sortedData.map((row, index) => (
              <tr
                key={String(row[keyField])}
                className={[
                  'table__row',
                  onRowClick ? 'table__row--clickable' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="table__td"
                    style={{ textAlign: col.align ?? 'left' }}
                  >
                    {col.render
                      ? col.render(row[col.key] as T[keyof T], row, index)
                      : (row[col.key] as ReactNode) ?? '—'}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {footer && <div className="table__footer">{footer}</div>}
    </div>
  );
}

export default Table;
