// SPDX-License-Identifier: MIT
// Referendum on ZIURS, 6 December 2026: the figures DVK published in its results application
// (provisional results, refresh 22:10, 99.96 % of ballots counted) and the rejection rule of
// Article 90 of the Constitution / ZRLI: the act is rejected if a majority of valid votes is
// against and at least one fifth of all voters vote against.
// Reads only the captured file; no network. Writes data/derived/referendum-result.csv.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const SRC = "sources/files/dvk-referendum-ziurs-results-2210.json";
const SHA = "fdb82584945032c4ec4f79d80c865e4880e613b1541a10c9824e26a4687d1d59";
const buf = readFileSync(SRC);
const sha = createHash("sha256").update(buf).digest("hex");
if (sha !== SHA) throw new Error(`hash mismatch for ${SRC}: ${sha}`);

const d = JSON.parse(buf.toString("utf8"));
const s = d.slovenija;
const vote = (st) => {
  const r = s.rez.rez.find((x) => x.st === st);
  if (!r) throw new Error(`no result row st=${st}`);
  return r.gl;
};
const forV = vote(1); // "Glasovi ZA"
const against = vote(0); // "Glasovi PROTI"
const valid = s.rez.velj;
const invalid = s.rez.nev;
const ballots = s.rez.glas;
if (forV + against !== valid) throw new Error("for + against != valid");
if (valid + invalid !== ballots) throw new Error("valid + invalid != ballots");
const electorate = s.udel.upr;
const participants = s.udel.gl;

const fifth = electorate / 5;
const majorityAgainst = against > valid / 2;
const quorumReached = against >= fifth;
const pct = (x, n) => ((100 * x) / n).toFixed(2);

const rows = [
  ["measure", "value", "note"],
  ["dvk_refresh", d.nastavitve.datum.replace("Z", ""), "DVK field datum; local time despite the Z suffix"],
  ["dvk_is_final", String(d.nastavitve.is_final), "DVK flag; provisional results (zacasni izidi)"],
  ["share_of_ballots_counted_pct", (100 * s.prestetih_glasov).toFixed(2), "DVK prestetih_glasov"],
  ["votes_for", forV, ""],
  ["votes_against", against, ""],
  ["valid_votes", valid, ""],
  ["invalid_ballots", invalid, ""],
  ["ballots_cast", ballots, ""],
  ["for_pct_of_valid", pct(forV, valid), ""],
  ["against_pct_of_valid", pct(against, valid), ""],
  ["electorate", electorate, "DVK udel.upr (register plus postal)"],
  ["participants", participants, "DVK udel.gl"],
  ["turnout_pct", pct(participants, electorate), ""],
  ["against_pct_of_electorate", pct(against, electorate), ""],
  ["rejection_quorum_one_fifth", fifth.toFixed(1), "electorate / 5"],
  ["against_above_quorum", against - Math.ceil(fifth), "votes against minus the smallest whole number reaching one fifth"],
  ["majority_of_valid_against", String(majorityAgainst), ""],
  ["rejection_quorum_reached", String(quorumReached), ""],
  ["rejected_on_these_figures", String(majorityAgainst && quorumReached), "both conditions; not the official proclamation"],
];
const csv = rows.map((r) => r.join(",")).join("\n") + "\n";
writeFileSync("data/derived/referendum-result.csv", csv);
process.stdout.write(csv);
