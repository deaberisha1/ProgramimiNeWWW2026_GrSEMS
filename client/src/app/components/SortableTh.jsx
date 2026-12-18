import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import "./SortableTable.css";

export function SortableTh({ label, colKey, sortBy, ariaSort, className = "" }) {
  const state = ariaSort(colKey);
  const Icon =
    state === "ascending" ? ArrowUp : state === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <th scope="col" aria-sort={state} className={className}>
      <button type="button" className="sort-btn" onClick={() => sortBy(colKey)}>
        {label} <Icon size={12} />
      </button>
    </th>
  );
}