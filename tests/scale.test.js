// Fixes for many players at once (see tests/PERFORMANCE-PLAN.md, risks R1 to R5).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ADMIN = fs.readFileSync(path.join(ROOT, "admin.html"), "utf8");
const WF = fs.readFileSync(path.join(ROOT, ".github", "workflows", "keep-alive.yml"), "utf8");

test("R5: a scheduled job keeps the free database from pausing", () => {
  assert.match(WF, /cron: "17 2 \* \* 1,4"/, "twice a week, so it never reaches 7 quiet days");
  assert.match(WF, /\/rest\/v1\/rpc\/keep_alive"/);
  assert.match(WF, /permissions: \{\}/, "the job gets no access to the repository");
});

test("the keep-alive job holds no secrets: only the public browser key", () => {
  const keys = new Set(WF.match(/sb_[a-z]+_[A-Za-z0-9_]+/g));
  assert.deepEqual([...keys], ["sb_publishable_64vuQTrtyEbzrjPMH5PYnw_NFJtLM8Y"]);
  assert.ok(!/service_role|sb_secret_|eyJhbGci|secrets\./.test(WF));
});

test("R5: the dashboard offers at most the 6 months of events the database keeps", () => {
  const opts = [...ADMIN.matchAll(/<option value="(\d+)"/g)].map((m) => +m[1]);
  assert.deepEqual(opts, [7, 30, 90, 180]);
  assert.ok(!/Last 12 months/.test(ADMIN));
});
