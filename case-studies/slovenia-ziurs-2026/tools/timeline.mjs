/**
 * The procedure's timeline and its intervals.
 *
 *   node tools/timeline.mjs     writes data/derived/ziurs-timeline.csv and prints the intervals
 *
 * Events are listed in evidence/ziurs-timeline-events.csv. An event with a dz_unid takes its
 * date (and, for a vote, its time) from the Assembly's open data as derived in
 * data/derived/dz-epa-0015-x-documents.csv and -votes.csv; an event without one carries a
 * date read from the named source at the named place. Intervals are calendar days. No
 * network; same output every run.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const events = parseCsv(readFileSync("evidence/ziurs-timeline-events.csv", "utf8"));
const documents = new Map(parseCsv(readFileSync("data/derived/dz-epa-0015-x-documents.csv", "utf8")).map((r) => [r.unid, r]));
const votes = new Map(parseCsv(readFileSync("data/derived/dz-epa-0015-x-votes.csv", "utf8")).map((r) => [r.unid, r]));

const resolved = events.map((e) => {
  let { date, time } = e;
  let detail = "";
  if (e.dz_unid) {
    const vote = votes.get(e.dz_unid);
    const doc = documents.get(e.dz_unid);
    if (vote) { date = vote.time.slice(0, 10); time = vote.time.slice(11, 16); detail = `${vote.for} ZA, ${vote.against} PROTI, kvorum ${vote.quorum}`; }
    else if (doc && doc.date) date = doc.date;
    else throw new Error(`${e.id}: ${e.dz_unid} has no date in the open data`);
    if (e.date && e.date !== date) throw new Error(`${e.id}: typed date ${e.date} differs from the open data ${date}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${e.id}: no date`);
  return { ...e, date, time: time || e.time || "", detail };
}).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

const day = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86400000;
const start = day(resolved.find((e) => e.id === "vlozitev").date);
const csv = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));
const lines = [["id", "date", "time", "days_from_filing", "days_from_previous", "event", "detail", "source", "locator", "kind"].join(",")];
let previous = start;
for (const e of resolved) {
  lines.push([e.id, e.date, e.time, day(e.date) - start, day(e.date) - previous, e.event, e.detail, e.source, e.locator, e.kind].map(csv).join(","));
  previous = day(e.date);
}
writeFileSync("data/derived/ziurs-timeline.csv", lines.join("\n") + "\n");

const at = (id) => day(resolved.find((e) => e.id === id).date);
const intervals = [
  ["vložitev → splošna razprava", "vlozitev", "splosna-razprava"],
  ["splošna razprava → seja odbora", "splosna-razprava", "seja-odbora"],
  ["mnenje ZPS → seja odbora", "mnenje-zps", "seja-odbora"],
  ["mnenje Vlade → seja odbora", "mnenje-vlade", "seja-odbora"],
  ["seja odbora → sprejetje", "seja-odbora", "sprejetje"],
  ["splošna razprava → sprejetje", "splosna-razprava", "sprejetje"],
  ["vložitev → sprejetje", "vlozitev", "sprejetje"],
  ["sprejetje → glasovanje DS", "sprejetje", "glasovanje-ds"],
  ["sklep o nedopustnosti → odločba US", "sklep-nedopustnost", "odlocba-us"],
  ["sprejetje → referendum", "sprejetje", "referendum"],
];
for (const [label, a, b] of intervals) console.log(`${label}: ${at(b) - at(a)} dni`);
console.log(`${resolved.length} events -> data/derived/ziurs-timeline.csv`);
