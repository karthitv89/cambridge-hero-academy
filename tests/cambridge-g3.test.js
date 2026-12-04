// Singapore Cambridge Primary Grade 3 quiz: the whole bank, run through the app's own quiz code.
// The browser side (full quizzes played on screen) is in tests/e2e.html.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, readJSON } = require("./lib");

const { CURRICULA, QUIZ_LEN } = load(["const CURRICULA", "const QUIZ_LEN"]);
const CAM = CURRICULA.find((c) => c.id === "cam-g3");
const quiz = load(["shuffle", "weightOf", "pick", "prepare", "normNum", "starsFor"], "let prof = { q: {} };");
const banks = Object.fromEntries(CAM.subjects.map((s) => [s.id, readJSON(CAM.dir + s.file)]));
const chapters = Object.values(banks).flatMap((d) => d.chapters);
const questions = chapters.flatMap((c) => c.questions);

test("Cambridge Grade 3 is set up as Singapore Cambridge Primary", () => {
  assert.ok(CAM, "cam-g3 is in CURRICULA");
  assert.equal(CAM.country, "Singapore");
  assert.equal(CAM.board, "Cambridge Primary");
  assert.equal(CAM.grade, "Grade 3");
  assert.equal(CAM.speech, "en-SG", "read aloud in Singapore English");
  assert.deepEqual(CAM.subjects.map((s) => s.id), ["science", "maths", "english", "gp", "tamil"]);
});

test("Cambridge Grade 3 bank size (catches a lost or half-built file)", () => {
  const per = Object.fromEntries(Object.entries(banks).map(([k, d]) => [k, d.chapters.length]));
  assert.deepEqual(per, { science: 25, maths: 17, english: 9, gp: 4, tamil: 10 });
  assert.ok(questions.length >= 800, "about 800 questions (has " + questions.length + ")");
});

test("every Cambridge Grade 3 question can be answered correctly in the app", () => {
  for (const q of questions) {
    const it = quiz.prepare(q);
    const type = q.type || "mcq";
    if (type === "num") {
      assert.equal(quiz.normNum(q.a), quiz.normNum(String(q.a)), q.id);
      assert.notEqual(quiz.normNum(q.a), "", q.id + ": answer is not empty after tidying units");
    } else if (type === "order") {
      assert.equal(it.mixed.length, q.o.length, q.id);
      assert.deepEqual([...it.mixed].sort(), [...q.o].sort(), q.id + ": shuffled steps are the same steps");
    } else {
      const right = it.opts.filter((o) => o.ok);
      assert.equal(right.length, 1, q.id + ": exactly one right option");
      assert.equal(right[0].text, q.o[q.a], q.id + ": the right option is the bank's answer");
      if (type === "tf") assert.deepEqual(it.opts.map((o) => o.text), q.o, q.id + ": true/false is not shuffled");
    }
  }
});

test("typed Maths answers accept the forms a child would type", () => {
  const typed = questions.filter((q) => q.type === "num");
  assert.ok(typed.length > 0);
  for (const q of typed) {
    const a = String(q.a);
    assert.equal(quiz.normNum(" " + a + " "), quiz.normNum(a), q.id + ": spaces");
    if (/^\d{4,}$/.test(a)) assert.equal(quiz.normNum(Number(a).toLocaleString("en-SG")), quiz.normNum(a), q.id + ": 1,234 with a comma");
  }
});

test("every Cambridge Grade 3 chapter makes a full 10-question quiz, easy first", () => {
  for (const c of chapters) {
    const picked = quiz.pick(c.questions, Math.min(QUIZ_LEN, c.questions.length), false);
    assert.equal(picked.length, QUIZ_LEN, c.id);
    assert.equal(new Set(picked.map((q) => q.id)).size, QUIZ_LEN, c.id + ": no repeats in one quiz");
    for (let i = 1; i < picked.length; i++) assert.ok(picked[i].l >= picked[i - 1].l, c.id + ": sorted easy to hard");
  }
});

test("Cambridge Grade 3 stars: 9/10 or 10/10 = 3 stars, 7-8 = 2, 5-6 = 1", () => {
  assert.deepEqual([10, 9, 8, 7, 6, 5, 4].map((s) => quiz.starsFor(s, 10)), [3, 3, 2, 2, 1, 1, 0]);
});

test("Cambridge Grade 3 Tamil reads as Tamil, Global Perspectives as English", () => {
  const { langOf } = load(["langOf"]);
  const ta = banks.tamil.chapters.flatMap((c) => c.questions).filter((q) => langOf(q.q) === "ta").length;
  assert.ok(ta / banks.tamil.chapters.flatMap((c) => c.questions).length > 0.8, "most Tamil questions are detected as Tamil");
  for (const q of banks.gp.chapters.flatMap((c) => c.questions)) assert.equal(langOf(q.q), "en", q.id);
});
