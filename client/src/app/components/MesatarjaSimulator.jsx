import { useEffect, useId, useState } from "react";
import { eshteNoteValide, mesatarjaPeshuar, notaMinimale, simuloMesataren } from "../utils/notat";
import "./MesatarjaSimulator.css";

const STORAGE_KEY = "sems_simulimi";
const OPTIONS = [6, 7, 8, 9, 10];

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { notat: {}, synimi: "" };
    const data = JSON.parse(raw);
    const notat = {};
    for (const [kodi, n] of Object.entries(data.notat ?? {})) {
      if (eshteNoteValide(n)) notat[kodi] = n;
    }
    return { notat, synimi: typeof data.synimi === "string" ? data.synimi : "" };
  } catch {
    return { notat: {}, synimi: "" };
  }
}

export function MesatarjaSimulator({ lendet }) {
  const id = useId();
  const [saved] = useState(loadSaved);
  const [notat, setNotat] = useState(saved.notat);
  const [synimi, setSynimi] = useState(saved.synimi);

  const paNote = lendet.filter((l) => l.nota === null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ notat, synimi }));
    } catch {
      /* localStorage i padisponueshëm — ignoro */
    }
  }, [notat, synimi]);

  const handleNota = (kodi, value) => {
    const n = Number(value);
    setNotat((prev) => {
      const next = { ...prev };
      if (eshteNoteValide(n)) next[kodi] = n;
      else delete next[kodi];
      return next;
    });
  };

  const reset = () => {
    setNotat({});
    setSynimi("");
  };

  const aktuale = mesatarjaPeshuar(lendet);
  const sim = simuloMesataren(lendet, notat);
  const synimiNum = Number(synimi);
  const synimiValid = synimi !== "" && Number.isFinite(synimiNum);
  const minimale = synimiValid ? notaMinimale(lendet, synimiNum) : undefined;

  return (
    <div className="mesatarja-sim-card">
      <div className="mesatarja-sim-head">
        <div>
          <h2 className="mesatarja-sim-title">Simulo mesataren</h2>
          <p className="mesatarja-sim-sub">
            Zgjidh një notë të supozuar për lëndët pa notë
          </p>
        </div>
        <button type="button" className="mesatarja-sim-reset" onClick={reset}>
          Pastro
        </button>
      </div>

      <div className="mesatarja-sim-grid">
        {paNote.map((l) => (
          <div key={l.kodi} className="mesatarja-sim-field">
            <label htmlFor={`${id}-${l.kodi}`} className="mesatarja-sim-label">
              {l.lenda} <span className="mesatarja-sim-ects">({l.ects} ECTS)</span>
            </label>
            <select
              id={`${id}-${l.kodi}`}
              className="mesatarja-sim-input"
              value={notat[l.kodi] ?? ""}
              onChange={(e) => handleNota(l.kodi, e.target.value)}
            >
              <option value="">—</option>
              {OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="mesatarja-sim-result">
        <div>
          <div className="mesatarja-sim-value">
            {sim.mesatarja !== null ? sim.mesatarja.toFixed(2) : "—"}
          </div>
          <div className="mesatarja-sim-sub">
            Mesatarja e re ({sim.ects} ECTS)
            {aktuale !== null && ` · aktualisht ${aktuale.toFixed(2)}`}
          </div>
        </div>
      </div>

      <div className="mesatarja-sim-target">
        <label htmlFor={`${id}-synimi`} className="mesatarja-sim-label">
          Synimi i mesatares
        </label>
        <input
          id={`${id}-synimi`}
          type="number"
          min="6"
          max="10"
          step="0.1"
          placeholder="p.sh. 9.0"
          className="mesatarja-sim-input"
          value={synimi}
          onChange={(e) => setSynimi(e.target.value)}
        />
        {synimiValid && (
          <p className="mesatarja-sim-sub" role="status">
            {minimale === null
              ? "Synimi nuk arrihet as me 10 në të gjitha lëndët e mbetura."
              : `Të paktën ${minimale} në secilën lëndë të mbetur.`}
          </p>
        )}
      </div>
    </div>
  );
}