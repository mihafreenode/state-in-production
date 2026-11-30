// node --test "tools/*.test.mjs"   (from the repository root)
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkProvenance } from "./inquiry-provenance.mjs";

const manifest = [{ id: "dz-15x-a-1", retrieved_utc: "2026-11-30T09:00:22Z" }];
const inquiry = (...evidence) => ({ model: { evidence } });
const ev = (id, source, capturedAt) => ({ id, provenance: { source, capturedAt } });

test("a record whose time equals the manifest is ok", () => {
  const [r] = checkProvenance(inquiry(ev("E-1", "dz/Document/dz-15x-a-1", "2026-11-30T09:00:22Z")), manifest);
  assert.equal(r.check, "ok");
});

test("a hand-typed time that differs from the manifest is reported, the case met in ZIURS", () => {
  const [r] = checkProvenance(inquiry(ev("E-1", "dz/Document/dz-15x-a-1", "2026-11-30T09:00:19Z")), manifest);
  assert.deepEqual(r, { evidence: "E-1", source: "dz-15x-a-1", check: "time-differs", recorded: "2026-11-30T09:00:19Z", expected: "2026-11-30T09:00:22Z" });
});

test("a source outside the manifest, such as the owner's prompt, is not an error", () => {
  const [r] = checkProvenance(inquiry(ev("E-NALOGA", "owner/Person/owner", "2026-11-30T08:00:00Z")), manifest);
  assert.equal(r.check, "not-captured");
});

test("an inquiry without evidence yields nothing", () => {
  assert.deepEqual(checkProvenance({ model: {} }, manifest), []);
});
