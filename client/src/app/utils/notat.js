export function eshteNoteValide(n) {
  return Number.isInteger(n) && n >= 6 && n <= 10;
}

export function mesatarjaPeshuar(lendet) {
  const meNote = lendet.filter((l) => l.nota !== null && l.nota !== undefined);
  const ects = meNote.reduce((acc, l) => acc + l.ects, 0);
  if (ects === 0) return null;
  return meNote.reduce((acc, l) => acc + l.nota * l.ects, 0) / ects;
}

export function simuloMesataren(lendet, notatEReja = {}) {
  const me = lendet.map((l) => {
    if (l.nota !== null && l.nota !== undefined) return l;
    const e = notatEReja[l.kodi];
    return eshteNoteValide(e) ? { ...l, nota: e } : l;
  });
  const ects = me
    .filter((l) => l.nota !== null && l.nota !== undefined)
    .reduce((acc, l) => acc + l.ects, 0);
  return { mesatarja: mesatarjaPeshuar(me), ects };
}

export function notaMinimale(lendet, synimi) {
  const meNote = lendet.filter((l) => l.nota !== null && l.nota !== undefined);
  const paNote = lendet.filter((l) => l.nota === null || l.nota === undefined);
  const ectsPa = paNote.reduce((acc, l) => acc + l.ects, 0);
  if (ectsPa === 0) return null;

  const ectsMe = meNote.reduce((acc, l) => acc + l.ects, 0);
  const shuma = meNote.reduce((acc, l) => acc + l.nota * l.ects, 0);

  const x = (synimi * (ectsMe + ectsPa) - shuma) / ectsPa;
  const nota = Math.max(6, Math.ceil(x - 1e-9));
  return nota <= 10 ? nota : null;
}