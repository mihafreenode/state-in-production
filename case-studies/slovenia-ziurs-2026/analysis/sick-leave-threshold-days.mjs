/**
 * How many calendar days the sick-leave thresholds of 40.a(3) and new 115.a(6) ZPIZ-2 take, by the
 * weekday on which the absence starts. Supports the analyst's comparison P-PRAG-SPREMENJEN
 * (model/participants-inquiry.json, evidence/participants-objections.md).
 *
 *   node analysis/sick-leave-threshold-days.mjs
 *     writes data/derived/sick-leave-threshold-days.csv and prints the minimums
 *
 * Rules, from the captured texts: 40.a(3) ZPIZ-2 stops the payment when the absence is "daljše od
 * 30 delovnih dni", counting five working days a week, Monday to Friday (ul-2022-48-zpiz2-upb18,
 * p. 2801); 115.a(6) as adopted stops it when the absence is "daljše od 30 koledarskih dni"
 * (dz-15x-2839512cd88e-1, p. 8). Day 1 is the first day of absence; the absence is assumed
 * continuous. Public holidays are not modelled: counting them as non-working days would only
 * lengthen the working-day periods, so the minimums below are lower bounds.
 */
import fs from "node:fs";

const WEEKDAYS = ["ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota", "nedelja"];

// Calendar day (1-based) on which the n-th working day falls, for an absence starting on `start`.
function calendarDayOfWorkingDay(start, n) {
  let workdays = 0;
  for (let day = 1; ; day++) {
    if ((start + day - 1) % 7 < 5) workdays++;
    if (workdays === n) return day;
  }
}

const rows = WEEKDAYS.map((name, start) => ({
  start: name,
  day_30th_working_day: calendarDayOfWorkingDay(start, 30),
  first_day_over_30_working_days: calendarDayOfWorkingDay(start, 31),
  first_day_over_30_calendar_days: 31,
}));

const header = Object.keys(rows[0]);
const csv = [header.join(","), ...rows.map((r) => header.map((k) => r[k]).join(","))].join("\n") + "\n";
fs.writeFileSync("data/derived/sick-leave-threshold-days.csv", csv);

const min = (k) => Math.min(...rows.map((r) => r[k]));
console.log(`30. delovni dan: najprej ${min("day_30th_working_day")}. koledarski dan`);
console.log(`daljše od 30 delovnih dni: najprej ${min("first_day_over_30_working_days")}. koledarski dan`);
console.log(`daljše od 30 koledarskih dni: ${min("first_day_over_30_calendar_days")}. koledarski dan`);
