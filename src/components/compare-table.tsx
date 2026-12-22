import type { ReactNode } from "react";

/** A table that turns into labelled blocks on small screens. The explicit roles keep it a table
    for assistive technology when CSS changes its display. */
export function CompareTable({
  labelledBy,
  columns,
  rows,
}: {
  labelledBy: string;
  columns: [string, string, string];
  rows: { name: string; label: ReactNode; cells: [ReactNode, ReactNode]; ours?: boolean }[];
}) {
  return (
    <table className="stack-table" role="table" aria-labelledby={labelledBy}>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th key={column} role="columnheader" scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(({ name, label, cells, ours }) => (
          <tr key={name} role="row" className={ours ? "ours" : undefined}>
            <th role="rowheader" scope="row">
              {label}
            </th>
            {cells.map((cell, index) => (
              <td key={columns[index + 1]} role="cell" data-label={columns[index + 1]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
