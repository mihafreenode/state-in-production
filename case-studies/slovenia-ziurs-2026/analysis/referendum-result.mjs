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
// The quorum on the register alone (without the voters added for postal voting), as media reported it.
const registerOnly = s.udel.upr_red;
rows.push(["electorate_register_only", registerOnly, "DVK udel.upr_red"]);
rows.push(["rejection_quorum_register_only", (registerOnly / 5).toFixed(1), "upr_red / 5"]);
const t16 = s.udel_16;
rows.push(["turnout_16h_participants", t16.gl, "DVK udel_16.gl in this refresh"]);
rows.push(["turnout_16h_pct", pct(t16.gl, t16.upr), ""]);

// Electoral units and districts.
const units = [["unit", "name", "for", "against", "against_more_than_for", "turnout_pct"]];
const districts = [];
for (const e of s.enote) {
  let f = 0, a = 0, u = 0, g = 0;
  for (const o of e.okraji) {
    f += o.rez.rez.find((x) => x.st === 1).gl;
    a += o.rez.rez.find((x) => x.st === 0).gl;
    u += o.udel.upr;
    g += o.udel.gl;
    districts.push({ naz: o.naz, t: o.udel.gl / o.udel.upr, t16: o.udel_16.gl / o.udel_16.upr });
  }
  units.push([e.st, e.naz, f, a, String(a > f), pct(g, u)]);
}
const unitRows = units.slice(1);
const byT = unitRows.slice().sort((x, y) => Number(y[5]) - Number(x[5]));
rows.push(["units_with_more_against_than_for", unitRows.filter((r) => r[4] === "true").length, `of ${unitRows.length}`]);
rows.push(["unit_highest_turnout", byT[0][1], ""]);
rows.push(["unit_lowest_turnout", byT.at(-1)[1], ""]);
const dT = districts.slice().sort((x, y) => y.t - x.t);
const d16 = districts.slice().sort((x, y) => y.t16 - x.t16);
rows.push(["district_highest_turnout", dT[0].naz, `of ${districts.length}`]);
rows.push(["district_lowest_turnout", dT.at(-1).naz, ""]);
rows.push(["district_highest_turnout_16h", d16[0].naz, ""]);
rows.push(["district_lowest_turnout_16h", d16.at(-1).naz, ""]);

const csv = rows.map((r) => r.join(",")).join("\n") + "\n";
writeFileSync("data/derived/referendum-result.csv", csv);
writeFileSync("data/derived/referendum-units.csv", units.map((r) => r.join(",")).join("\n") + "\n");
process.stdout.write(csv);
