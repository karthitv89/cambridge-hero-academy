// Unit tests for the app's pure functions, taken straight from index.html (no copies to drift).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load } = require("./lib");

const L = load(["normNum", "starsFor", "langOf", "speakable", "dayKey", "shuffle", "const LEVELS", "const CURRICULA", "const LEGACY_CUR"]);

test("typed answers: units, spaces, commas and currency are ignored", () => {
  const same = (a, b) => assert.equal(L.normNum(a), L.normNum(b), a + " ~ " + b);
  same("12 cm", "12");
  same("1,250", "1250");
  same("₹ 45", "45");
  same("$3", "3");
  same(" 7 kg", "7");
  same("30 minutes", "30");
  same("500 ml", "500");
  same("25°C", "25");
  assert.notEqual(L.normNum("12"), L.normNum("21"));
  assert.notEqual(L.normNum("1/2"), L.normNum("2/1"));
});

test("stars: 50% = 1, 70% = 2, 90% = 3", () => {
  assert.equal(L.starsFor(4, 10), 0);
  assert.equal(L.starsFor(5, 10), 1);
  assert.equal(L.starsFor(7, 10), 2);
  assert.equal(L.starsFor(8, 10), 2);
  assert.equal(L.starsFor(9, 10), 3);
  assert.equal(L.starsFor(10, 10), 3);
});

test("language detection for read-aloud", () => {
  assert.equal(L.langOf("Which of these is a living thing?"), "en");
  assert.equal(L.langOf("சிறுவன் பள்ளிக்குச் சென்றான்"), "ta");
  assert.equal(L.langOf("चिड़िया को संसार छोटा कब लगा?"), "hi");
  assert.equal(L.langOf("அவள் உலகம் (Her world)"), "ta");
});

test("read-aloud keeps Tamil/Hindi text and drops only the English gloss in brackets", () => {
  // Regression: a regex without its backslashes used to delete everything before the gloss.
  const ta = "முட்டை மற்றும் கூட்டில் (In the egg and nest) அவள் உலகம் சிறியது";
  assert.equal(L.speakable(ta), "முட்டை மற்றும் கூட்டில் அவள் உலகம் சிறியது");
  const hi = "अंडे और घोंसले में उसकी दुनिया छोटी थी। (In the egg and nest, her world was small.)";
  assert.equal(L.speakable(hi), "अंडे और घोंसले में उसकी दुनिया छोटी थी।");
  assert.equal(L.speakable("பால் + பொங்கல்"), "பால் ,  பொங்கல்");
});

test("read-aloud says maths symbols in words", () => {
  assert.match(L.speakable("3/4"), /3 over 4/);
  assert.match(L.speakable("6 × 7 = 42"), /6\s+times\s+7\s+equals\s+42/);
  assert.match(L.speakable("₹50"), /50 rupees/);
  assert.match(L.speakable("9 - 4"), /9 minus 4/);
  assert.match(L.speakable("5 < 8"), /less than/);
  assert.match(L.speakable("250 mL"), /250 millilitres/);
});

test("dayKey is a local yyyy-mm-dd date", () => {
  assert.equal(L.dayKey(new Date(2026, 0, 5, 23, 59).getTime()), "2026-01-05");
  assert.equal(L.dayKey(new Date(2026, 11, 31, 0, 1).getTime()), "2026-12-31");
});

test("shuffle keeps every item and does not change the original", () => {
  const a = [1, 2, 3, 4, 5, 6];
  const b = L.shuffle(a);
  assert.deepEqual(a, [1, 2, 3, 4, 5, 6]);
  assert.deepEqual([...b].sort(), a);
});

test("levels go up in XP order", () => {
  for (let i = 1; i < L.LEVELS.length; i++) assert.ok(L.LEVELS[i][0] > L.LEVELS[i - 1][0], "level " + i);
  assert.equal(L.LEVELS[0][0], 0);
});

test("old Cambridge saves (no board stored) open as Cambridge Grade 3", () => {
  assert.equal(L.LEGACY_CUR, "cam-g3");
  assert.ok(L.CURRICULA.some((c) => c.id === L.LEGACY_CUR));
});

// ---- profile rules: progress is never lost when switching or merging ----
const { fn } = require("./lib");
// A fresh copy of the profile functions, sharing small stand-ins for the app's globals.
function profileKit() {
  return new Function(
    "let student = { id: 's1', name: 'Test' }; let CUR = null; let sessions = [{ ts: 1 }]; let prof;" +
    "function loadCurriculum() { return Promise.resolve(); } function render() {}" +
    "const LEGACY_CUR = 'cam-g3';\n" +
    ["blankProfile", "normalise", "mergeBackup"].map((n) => fn(n)).join("\n") +
    "\nreturn { normalise, mergeBackup, set: (p) => { prof = p; }, get: () => prof, sess: () => sessions };")();
}

test("normalise fills in missing parts and tags old saves as Cambridge", () => {
  const K = profileKit();
  const p = K.normalise({ xp: 50, updated: 1 });
  assert.equal(p.cur, "cam-g3");
  assert.deepEqual(p.other, {});
  assert.deepEqual(p.streak, { n: 0, last: "" });
  assert.equal(K.normalise({}).cur, "", "a brand-new profile has no board yet");
});

test("merging two copies keeps the better progress of each board and never lowers XP", () => {
  const K = profileKit();
  K.set(K.normalise({ cur: "cbse-g4", xp: 100, ch: { s1: { stars: 3 } }, q: { "s1-1": [1, 0, 1] }, badges: ["first"],
    other: { "cam-g3": { ch: { s1: { stars: 1 } }, q: {}, badges: [] } }, streak: { n: 2, last: "2026-12-01" }, updated: 5, parentPin: "abc" }));
  K.mergeBackup(K.normalise({ cur: "cam-g3", xp: 80, ch: { s1: { stars: 3 }, s2: { stars: 2 } }, q: {}, badges: [],
    other: { "cbse-g4": { ch: { s1: { stars: 1 } }, q: {}, badges: [] } }, streak: { n: 4, last: "2026-12-04" }, updated: 9, parentPin: "zzz" }),
    [{ ts: 2 }, { ts: 1 }]);
  const p = K.get();
  assert.equal(p.cur, "cbse-g4", "stays on the board being played");
  assert.equal(p.ch.s1.stars, 3, "CBSE progress kept (more stars here)");
  assert.deepEqual(p.q["s1-1"], [1, 0, 1], "CBSE answers kept");
  assert.equal(p.other["cam-g3"].ch.s2.stars, 2, "Cambridge progress taken from the other copy (more stars there)");
  assert.equal(p.xp, 100, "XP never goes down");
  assert.equal(p.streak.n, 4, "newer streak wins");
  assert.equal(p.parentPin, "abc", "parent PIN is never replaced by a backup file");
  assert.deepEqual(K.sess().map((s) => s.ts), [2, 1], "sessions merged without duplicates");
});

test("merging the online copy keeps a parent PIN set on another device, but a backup file never adds one", () => {
  let K = profileKit();
  K.set(K.normalise({ cur: "cam-g3", updated: 2 }));
  K.mergeBackup(K.normalise({ cur: "cam-g3", updated: 1, parentPin: "hash" }), [], true);
  assert.equal(K.get().parentPin, "hash");
  K = profileKit();
  K.set(K.normalise({ cur: "cam-g3", updated: 2 }));
  K.mergeBackup(K.normalise({ cur: "cam-g3", updated: 1, parentPin: "hash" }), []);
  assert.equal(K.get().parentPin, undefined);
});
