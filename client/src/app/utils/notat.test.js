import { test } from "node:test";
import assert from "node:assert/strict";
import { transcript } from "../data/student.js";
import {
  eshteNoteValide,
  mesatarjaPeshuar,
  simuloMesataren,
  notaMinimale,
} from "./notat.js";

const paNote = transcript.filter((l) => l.nota === null);
const near = (a, b) => Math.abs(a - b) < 1e-9;

test("mesatarjaPeshuar(transcript) = 8.8", () => {
  assert.ok(near(mesatarjaPeshuar(transcript), 8.8));
});

test("mesatarjaPeshuar pa asnjë notë kthen null", () => {
  assert.equal(mesatarjaPeshuar(paNote), null);
});

test("të 5 lëndët me 10 → mesatarja 9.1, ects 120", () => {
  const nota = Object.fromEntries(paNote.map((l) => [l.kodi, 10]));
  const r = simuloMesataren(transcript, nota);
  assert.ok(near(r.mesatarja, 9.1));
  assert.equal(r.ects, 120);
});

test("të 5 lëndët me 6 → mesatarja 8.1", () => {
  const nota = Object.fromEntries(paNote.map((l) => [l.kodi, 6]));
  assert.ok(near(simuloMesataren(transcript, nota).mesatarja, 8.1));
});

test("notaMinimale(transcript, 8.5) = 8", () => {
  assert.equal(notaMinimale(transcript, 8.5), 8);
});

test("notaMinimale(transcript, 9.1) = 10 (kufiri lejohet)", () => {
  assert.equal(notaMinimale(transcript, 9.1), 10);
});

test("notaMinimale kthen null kur synimi s'arrihet", () => {
  assert.equal(notaMinimale(transcript, 9.5), null);
});

test("eshteNoteValide", () => {
  assert.equal(eshteNoteValide(6), true);
  assert.equal(eshteNoteValide(10), true);
  assert.equal(eshteNoteValide(5), false);
  assert.equal(eshteNoteValide(11), false);
  assert.equal(eshteNoteValide(7.5), false);
  assert.equal(eshteNoteValide("8"), false);
});