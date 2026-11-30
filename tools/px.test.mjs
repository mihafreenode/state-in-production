import assert from "node:assert/strict";
import { test } from "node:test";
import { readPx } from "./px.mjs";

const SAMPLE = `CHARSET="ANSI";
CODEPAGE="windows-1250";
LANGUAGES="sl","en";
MATRIX="T1";
TITLE="Plaèe po "
"poklicih";
TITLE[en]="Earnings";
STUB="POKLIC";
HEADING="MESEC","MERITVE";
VALUES("POKLIC")="Skupaj","2512 Razvijalci";
VALUES("MESEC")="2024M10","2025M10";
VALUES("MERITVE")="Mediana","99. percentil";
VALUES[en]("POKLIC")="Total","Developers";
DATA=
1 2 3 4
5 6 "-" 8;
`;

test("reads values in stub-then-heading order, joins multi-line strings, maps missing values to null", () => {
  const t = readPx(Buffer.from(SAMPLE, "latin1"));
  assert.equal(t.title, "Plače po poklicih");
  assert.deepEqual(t.dims.map((d) => d.name), ["POKLIC", "MESEC", "MERITVE"]);
  assert.equal(t.get({ POKLIC: "Skupaj", MESEC: "2024M10", MERITVE: "Mediana" }), 1);
  assert.equal(t.get({ POKLIC: "Skupaj", MESEC: "2025M10", MERITVE: "99. percentil" }), 4);
  assert.equal(t.get({ POKLIC: "2512 Razvijalci", MESEC: "2024M10", MERITVE: "99. percentil" }), 6);
  assert.equal(t.get({ POKLIC: "2512 Razvijalci", MESEC: "2025M10", MERITVE: "Mediana" }), null);
});

test("refuses a value that is not in the table and a wrong data length", () => {
  const t = readPx(Buffer.from(SAMPLE, "latin1"));
  assert.throws(() => t.get({ POKLIC: "Skupaj", MESEC: "2023M10", MERITVE: "Mediana" }), /not in table/);
  assert.throws(() => readPx(Buffer.from(SAMPLE.replace('8;', ';'), "latin1")), /expected 8/);
});
