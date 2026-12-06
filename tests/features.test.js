// The four kid-simple features: sidekick line, weekly summary, "Practise this" queue, screen-time break.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, APP } = require("./lib");

const F = load(["dayKey", "todaySecs", "breakDue", "practiceList", "togglePractice", "donePractice", "sidekickLine", "weekSummary", "normalise", "blankProfile"],
  "let student = null; const LEGACY_CUR = 'cam-g3';");

const NOW = new Date(2026, 11, 5, 18, 0).getTime();
const day = (back) => { const d = new Date(NOW); d.setDate(d.getDate() - back); return F.dayKey(d.getTime()); };
const sess = (back, secs, mode = "chapter") => ({ ts: NOW - back * 864e5, day: day(back), secs, mode });

/* ---------- screen time ---------- */
test("screen time: counts only today's study", () => {
  assert.equal(F.todaySecs([sess(0, 300), sess(0, 200, "learn"), sess(1, 999)], NOW), 500);
  assert.equal(F.todaySecs([], NOW), 0);
  assert.equal(F.todaySecs(undefined, NOW), 0);
});

test("screen time: break is due only when a limit is set and used up", () => {
  const today = [sess(0, 1250)];
  assert.equal(F.breakDue({ limit: 0 }, today, NOW), false, "off by default");
  assert.equal(F.breakDue({ limit: 20 }, today, NOW), true, "20 min used up (1250 s)");
  assert.equal(F.breakDue({ limit: 30 }, today, NOW), false, "30 min not yet");
  assert.equal(F.breakDue({ limit: 20 }, [sess(1, 5000)], NOW), false, "yesterday doesn't count");
});

test("screen time: a parent's 'allow more time' lasts for today only", () => {
  const today = [sess(0, 3000)];
  assert.equal(F.breakDue({ limit: 20, breakOff: day(0) }, today, NOW), false, "allowed today");
  assert.equal(F.breakDue({ limit: 20, breakOff: day(1) }, today, NOW), true, "yesterday's OK doesn't carry over");
});

test("screen time: only Off, 20, 30 or 45 minutes are kept", () => {
  assert.equal(F.normalise({ limit: 30 }).limit, 30);
  assert.equal(F.normalise({ limit: 999 }).limit, 0);
  assert.equal(F.normalise({}).limit, 0);
  assert.deepEqual(F.normalise({}).practice, {});
});

/* ---------- practice queue ---------- */
test("Practise this: toggles a chapter in this board's queue only", () => {
  const p = F.normalise({ cur: "cam-g3" });
  assert.equal(F.togglePractice(p, "cam-g3", "s3"), true, "added");
  assert.deepEqual(F.practiceList(p, "cam-g3"), ["s3"]);
  assert.deepEqual(F.practiceList(p, "cbse-g4"), [], "other board untouched (chapter ids repeat between boards)");
  assert.equal(F.togglePractice(p, "cam-g3", "s3"), false, "pressed again: removed");
  assert.deepEqual(F.practiceList(p, "cam-g3"), []);
});

test("Practise this: number and string chapter ids match, queue keeps the last 5", () => {
  const p = F.normalise({});
  F.togglePractice(p, "cbse-g4", 4);
  assert.equal(F.togglePractice(p, "cbse-g4", "4"), false, "4 and '4' are the same chapter");
  for (const id of ["a", "b", "c", "d", "e", "f"]) F.togglePractice(p, "cbse-g4", id);
  assert.deepEqual(F.practiceList(p, "cbse-g4"), ["b", "c", "d", "e", "f"]);
});

test("Practise this: playing the chapter clears it", () => {
  const p = F.normalise({});
  F.togglePractice(p, "cam-g3", "m2"); F.togglePractice(p, "cam-g3", "m5");
  F.donePractice(p, "cam-g3", "m2");
  assert.deepEqual(F.practiceList(p, "cam-g3"), ["m5"]);
  F.donePractice(p, "cam-g3", "zz"); // not queued: nothing changes
  assert.deepEqual(F.practiceList(p, "cam-g3"), ["m5"]);
});

test("Practise this: the queued chapter is the home's next mission and is cleared after a quiz", () => {
  assert.match(APP, /function suggestMission\(\) \{\s*const q = queuedChapter\(\); if \(q\) return q;/);
  assert.match(APP, /donePractice\(prof, prof\.cur, v\.ch\)/);
});

/* ---------- sidekick line ---------- */
const chs = [{ id: "a", title: "Magnets" }, { id: "b", title: "Light" }, { id: "c", title: "Sound" }];
const stats = (m) => (id) => Object.assign({ stars: 0, plays: 0, last: 0 }, m[id]);

test("sidekick line: a parent's pick comes first", () => {
  assert.match(F.sidekickLine(chs, stats({}), { title: "Light" }), /grown-up picked “Light”/);
});

test("sidekick line: counts the stars still needed on a played chapter", () => {
  assert.equal(F.sidekickLine(chs, stats({ a: { plays: 1, stars: 2, last: 5 } }), null), "🎯 1 more star to master “Magnets”!");
  assert.equal(F.sidekickLine(chs, stats({ b: { plays: 2, stars: 1, last: 5 } }), null), "🎯 2 more stars to master “Light”!");
  // closest to 3 stars wins
  assert.match(F.sidekickLine(chs, stats({ a: { plays: 1, stars: 1 }, c: { plays: 1, stars: 2 } }), null), /“Sound”/);
});

test("sidekick line: stars left, all done, or nothing before the first quiz", () => {
  assert.equal(F.sidekickLine(chs, stats({ a: { plays: 1, stars: 3 } }), null), "🎯 6 stars left to collect here. Keep going!");
  assert.equal(F.sidekickLine(chs, stats({ a: { plays: 1, stars: 3 }, b: { plays: 1, stars: 3 }, c: { plays: 1, stars: 3 } }), null), "🏆 Every star in this subject! You're a legend!");
  assert.equal(F.sidekickLine(chs, stats({}), null), "");
});

test("sidekick line is one short line (fits a child's attention)", () => {
  const long = [{ id: "x", title: "A rather long chapter title about forces" }];
  assert.ok(F.sidekickLine(long, stats({ x: { plays: 1, stars: 0 } }), null).length < 80);
});

/* ---------- weekly summary ---------- */
test("weekly summary: minutes and quizzes from the last 7 days only", () => {
  const w = F.weekSummary([sess(0, 600), sess(3, 300, "learn"), sess(6, 120), sess(7, 999), sess(10, 999)], {}, {}, NOW);
  assert.equal(w.mins, 17, "600 + 300 + 120 seconds");
  assert.equal(w.quizzes, 2, "card reading is not a quiz");
  assert.equal(w.strong, null);
  assert.equal(w.weak, null);
});

test("weekly summary: strongest subject and weakest chapter", () => {
  const cS1 = { id: "s1", sid: "science", title: "Plants" }, cS2 = { id: "s2", sid: "science", title: "Rocks" }, cM1 = { id: "m1", sid: "maths", title: "Fractions" };
  const qindex = {};
  const answers = {};
  const add = (id, c, r, w) => { qindex[id] = { q: { id }, c }; answers[id] = [r, w, 0]; };
  add("s1-1", cS1, 5, 0); add("s1-2", cS1, 4, 1); // science 9/10
  add("s2-1", cS2, 3, 0);
  add("m1-1", cM1, 1, 3); add("m1-2", cM1, 1, 1); // maths 2/6
  const w = F.weekSummary([], answers, qindex, NOW);
  assert.equal(w.strong.sid, "science");
  assert.equal(w.strong.acc, 92);
  assert.equal(w.weak.c.title, "Fractions");
  assert.equal(w.weak.acc, 33);
});

test("weekly summary: needs enough answers before naming a subject or chapter", () => {
  const c = { id: "e1", sid: "english", title: "Poems" };
  const w = F.weekSummary([], { q1: [0, 2, 0] }, { q1: { q: {}, c } }, NOW);
  assert.equal(w.strong, null, "2 answers is too few for a subject");
  assert.equal(w.weak, null, "2 answers is too few for a chapter");
});

/* ---------- wiring ---------- */
test("the break never interrupts a quiz half-way, only new missions", () => {
  const guard = APP.match(/\["home", "map", "brief", "learn", "themes"\]\.includes\(view\.name\) && breakDue/);
  assert.ok(guard, "break screen replaces home, map, briefing, cards and world picker");
  assert.match(APP, /function startQuiz\(mode, chId\) \{\s*if \(breakDue\(/, "a new quiz can't start during a break");
  assert.ok(!/\["[^\]]*"quiz"[^\]]*\]\.includes\(view\.name\) && breakDue/.test(APP), "the quiz screen itself is never replaced");
});

test("more time needs the parent PIN; the limit is set only on the (PIN-locked) Parents page", () => {
  assert.match(APP, /view = \{ name: "pgate", next: \{ name: "more-time" \} \}/);
  assert.match(APP, /view\.next\.name === "more-time"\) \{[\s\S]{0,200}prof\.breakOff = dayKey\(Date\.now\(\)\)/);
  // Only the Parents page chooses a new limit (reset just keeps the old value: prof.limit = lim).
  const setters = [...APP.matchAll(/prof\.limit = (?!lim\b)/g)].length;
  assert.equal(setters, 1, "one place sets the limit");
  assert.ok(APP.indexOf("prof.limit = m") > APP.indexOf("function ScreenTimePanel"), "and it is the Parents page panel");
});
