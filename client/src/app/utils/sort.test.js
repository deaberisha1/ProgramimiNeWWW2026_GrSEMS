import { test } from "node:test";
import assert from "node:assert/strict";
import { krahasoNumra, krahasoTekst, krahasoDatat } from "./sort.js";

test("krahasoNumra rendit numrat, jo si tekst", () => {
  assert.deepEqual([25, 3, 2.5, 5].sort(krahasoNumra), [2.5, 3, 5, 25]);
  assert.deepEqual([25, 3, 2.5, 5].sort(), [2.5, 25, 3, 5]);
});

test("krahasoTekst: Ç pas C, Ë pas E", () => {
  assert.deepEqual(
    ["Dita", "Çanta", "Cana"].sort(krahasoTekst),
    ["Cana", "Çanta", "Dita"]
  );
  assert.deepEqual(
    ["Fiq", "Ëmbël", "Eri"].sort(krahasoTekst),
    ["Eri", "Ëmbël", "Fiq"]
  );
});

test("krahasoDatat: formati 'dita Muaji viti'", () => {
  assert.ok(krahasoDatat("15 Mars 2026", "20 Janar 2026") > 0);
  assert.ok(krahasoDatat("20 Janar 2026", "15 Mars 2026") < 0);
  assert.equal(krahasoDatat("15 Mars 2026", "15 Mars 2026"), 0);
  assert.ok(krahasoDatat("1 Nëntor 2025", "1 Tetor 2025") > 0);
});

test("krahasoDatat: formati 'dd.mm.yyyy'", () => {
  assert.ok(krahasoDatat("20.01.2026", "15.03.2026") < 0);
  assert.ok(krahasoDatat("20.01.2026", "31.12.2025") > 0);
});

test("krahasoDatat: '—' del gjithmonë në fund", () => {
  assert.ok(krahasoDatat("—", "15 Mars 2026") > 0);
  assert.ok(krahasoDatat("15 Mars 2026", "—") < 0);
  assert.deepEqual(
    ["—", "15 Mars 2026", "20 Janar 2026"].sort(krahasoDatat),
    ["20 Janar 2026", "15 Mars 2026", "—"]
  );
});