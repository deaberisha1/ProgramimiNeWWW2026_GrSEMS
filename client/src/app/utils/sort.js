export const MUAJT = [
  "Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor",
  "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor",
];

export function eshteBosh(v) {
  return v === null || v === undefined || v === "" || v === "—";
}

export function krahasoNumra(a, b) {
  return a - b;
}

export function krahasoTekst(a, b) {
  return a.localeCompare(b, "sq");
}

// Kthen timestamp ose null. Kupton "15 Mars 2026" dhe "20.01.2026".
export function parseData(v) {
  if (eshteBosh(v)) return null;
  const s = String(v).trim();

  let m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]);

  m = s.match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);
  if (m) {
    const i = MUAJT.findIndex((x) => x.toLowerCase() === m[2].toLowerCase());
    if (i >= 0) return Date.UTC(+m[3], i, +m[1]);
  }
  return null;
}

export function krahasoDatat(a, b) {
  const ta = parseData(a);
  const tb = parseData(b);
  if (ta === null && tb === null) return 0;
  if (ta === null) return 1; // "—" në fund
  if (tb === null) return -1;
  return ta - tb;
}