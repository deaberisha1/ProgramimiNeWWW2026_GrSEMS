import { useState } from "react";
import { eshteBosh } from "../utils/sort";

export function useSortableTable(rows, fillimi, krahasuesit) {
  const [sort, setSort] = useState(fillimi ?? { key: null, dir: "asc" });

  const cmp = sort.key ? krahasuesit[sort.key] : null;
  const sign = sort.dir === "asc" ? 1 : -1;

  const sortedRows = cmp
    ? [...rows].sort((a, b) => {
        const va = a[sort.key];
        const vb = b[sort.key];
        const ea = eshteBosh(va);
        const eb = eshteBosh(vb);
        if (ea || eb) return ea === eb ? 0 : ea ? 1 : -1; // "—" gjithmonë në fund
        return sign * cmp(va, vb);
      })
    : rows;

  const sortBy = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  const ariaSort = (key) => {
    if (sort.key !== key) return "none";
    return sort.dir === "asc" ? "ascending" : "descending";
  };

  return { sortedRows, sortBy, ariaSort };
}