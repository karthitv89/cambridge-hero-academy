// Checks every question bank of every board and grade listed in index.html.
// Run: node --test tests/
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { ROOT, load, readJSON } = require("./lib");

const { CURRICULA, QUIZ_LEN } = load(["const CURRICULA", "const QUIZ_LEN"]);
const TYPES = new Set(["mcq", "tf", "num", "order"]);

test("CURRICULA lists both boards with unique ids", () => {
  const ids = CURRICULA.map((c) => c.id);
  assert.deepEqual(ids.sort(), ["cam-g3", "cbse-g4"]);
  for (const c of CURRICULA) {
    assert.ok(c.dir.endsWith("/"), c.id + " dir ends with /");
    assert.ok(/^en-[A-Z]{2}$/.test(c.speech), c.id + " speech language");
    assert.ok(c.subjects.some((s) => s.id === "science"), c.id + " has science (the app's ready flag)");
    assert.equal(new Set(c.subjects.map((s) => s.id)).size, c.subjects.length, c.id + " subject ids unique");
  }
});

for (const cur of CURRICULA) {
  test(cur.id + ": every subject file exists and is valid", async (t) => {
    const allQ = new Map(), allCh = new Map();
    for (const s of cur.subjects.filter((x) => x.file)) {
      const rel = cur.dir + s.file;
      await t.test(rel, () => {
        assert.ok(fs.existsSync(path.join(ROOT, rel)), rel + " exists");
        const d = readJSON(rel);
        assert.ok(Array.isArray(d.units) && d.units.length, "has units");
        assert.ok(Array.isArray(d.chapters) && d.chapters.length, "has chapters");
        const unitIds = new Set(d.units.map((u) => u.id));
        assert.equal(unitIds.size, d.units.length, "unit ids unique");
        for (const u of d.units) {
          assert.ok(u.name && u.power && u.icon, "unit " + u.id + " has name, power, icon");
          assert.ok(d.chapters.some((c) => c.unit === u.id), "unit " + u.id + " has at least one chapter");
        }
        for (const c of d.chapters) {
          const where = rel + " chapter " + c.id;
          assert.ok(!allCh.has(String(c.id)), where + ": chapter id unique in " + cur.id + " (also in " + allCh.get(String(c.id)) + ")");
          allCh.set(String(c.id), rel);
          assert.ok(unitIds.has(c.unit), where + ": unit " + c.unit + " exists");
          assert.ok(c.title && c.emoji && c.mission, where + ": title, emoji, mission");
          assert.ok(Array.isArray(c.cards) && c.cards.length >= 2, where + ": at least 2 cards");
          for (const k of c.cards) assert.ok(k.t && k.d, where + ": card has title and text");
          assert.ok(c.questions.length >= QUIZ_LEN, where + ": at least " + QUIZ_LEN + " questions for a full quiz (has " + c.questions.length + ")");
          for (const q of c.questions) checkQuestion(q, where, allQ);
        }
      });
    }
  });
}

function checkQuestion(q, where, seen) {
  const at = where + " q " + q.id;
  assert.ok(typeof q.id === "string" && q.id, at + ": id");
  assert.ok(!seen.has(q.id), at + ": question id unique in the curriculum");
  seen.set(q.id, true);
  const type = q.type || "mcq";
  assert.ok(TYPES.has(type), at + ": known type " + type);
  assert.ok(typeof q.q === "string" && q.q.trim().length > 3, at + ": question text");
  assert.ok(typeof q.w === "string" && q.w.trim(), at + ": has an explanation (w)");
  assert.ok([1, 2, 3].includes(q.l), at + ": level 1-3");
  if (type === "mcq" || type === "tf") {
    assert.ok(Array.isArray(q.o), at + ": options");
    if (type === "tf") assert.equal(q.o.length, 2, at + ": true/false has 2 options");
    else assert.ok(q.o.length >= 2 && q.o.length <= 4, at + ": 2 to 4 options (the 1-4 keys)");
    assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, at + ": answer index in range");
    assert.equal(new Set(q.o.map((o) => String(o).trim().toLowerCase())).size, q.o.length, at + ": options are all different");
    for (const o of q.o) assert.ok(String(o).trim(), at + ": no empty option");
  } else if (type === "num") {
    assert.ok(typeof q.a === "string" && q.a.trim(), at + ": typed answer is a non-empty string");
    assert.ok(!q.o, at + ": typed question has no options");
  } else if (type === "order") {
    assert.ok(Array.isArray(q.o) && q.o.length >= 3, at + ": at least 3 steps");
    assert.equal(new Set(q.o).size, q.o.length, at + ": steps are all different (else order can't be checked)");
  }
}
