// Fix my mistakes, Daily challenge, Report a question, recovery codes, and editing the account name.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { APP, fn, load } = require("./lib");

const DAY = 86400000;
const F = load(["noteFix", "fixDue", "dailyDone", "dayKey"], "const FIX_GAP = 2 * 86400000, FIX_MAX = 300;");

test("fix list: a wrong answer adds the question, ready at once", () => {
  const p = { fix: {} };
  F.noteFix(p, "cbse-g4", "s1-3", false, 1000);
  assert.deepEqual(F.fixDue(p, "cbse-g4", 1000), ["s1-3"]);
  assert.deepEqual(F.fixDue(p, "cam-g3", 1000), [], "each board has its own list");
});

test("fix list: right once comes back in 2 days, right again then removes it", () => {
  const p = { fix: {} }, t = 10 * DAY;
  F.noteFix(p, "c", "q-1", false, t);
  F.noteFix(p, "c", "q-1", true, t + 1000);
  assert.deepEqual(F.fixDue(p, "c", t + DAY), [], "not due the next day");
  F.noteFix(p, "c", "q-1", true, t + DAY);
  assert.ok(p.fix.c["q-1"], "a right answer before it's due doesn't count");
  assert.deepEqual(F.fixDue(p, "c", t + 2 * DAY + 1000), ["q-1"]);
  F.noteFix(p, "c", "q-1", true, t + 2 * DAY + 1000);
  assert.equal(p.fix.c["q-1"], undefined, "fixed for good");
});

test("fix list: a wrong answer starts it over; questions never missed are not added", () => {
  const p = { fix: {} };
  F.noteFix(p, "c", "q-1", false, 0);
  F.noteFix(p, "c", "q-1", true, 0);
  F.noteFix(p, "c", "q-1", false, 5 * DAY);
  assert.deepEqual(p.fix.c["q-1"], [0, 5 * DAY]);
  F.noteFix(p, "c", "q-2", true, 0);
  assert.equal(p.fix.c["q-2"], undefined);
});

test("fix list: oldest first, and never more than 300", () => {
  const p = { fix: {} };
  for (let i = 0; i < 310; i++) F.noteFix(p, "c", "q-" + i, false, 1000 + i);
  assert.equal(Object.keys(p.fix.c).length, 300);
  assert.equal(F.fixDue(p, "c", 99999)[0], "q-10", "the 10 oldest were dropped");
});

test("every answer updates the fix list, and fix quizzes use only due questions", () => {
  assert.match(fn("record"), /noteFix\(prof, prof\.cur, q\.id, ok, Date\.now\(\)\)/);
  assert.match(fn("startQuiz"), /mode === "fix"\) pool = fixDue\(prof, prof\.cur, Date\.now\(\)\)/);
  assert.match(fn("fixBtn"), /if \(!due\.length\) return null;/, "the button only shows when something is due");
});

test("daily challenge: 5 questions from played chapters, bonus XP once a day", () => {
  assert.match(APP, /const DAILY_LEN = 5, DAILY_XP = 20;/);
  assert.match(fn("startQuiz"), /mode === "battle" \|\| mode === "daily"\) pool = allChapters\(\)\.filter\(\(c\) => chStat\(c\.id\)\.plays > 0\)/);
  assert.match(fn("finishQuiz"), /if \(!dailyDone\(prof, prof\.cur, Date\.now\(\)\)\) \{ xp \+= DAILY_XP; prof\.daily\[prof\.cur\] = dayKey\(Date\.now\(\)\); \}/);
  const p = { daily: { c: F.dayKey(Date.now()) } };
  assert.equal(F.dailyDone(p, "c", Date.now()), true);
  assert.equal(F.dailyDone(p, "c", Date.now() + 2 * DAY), false);
});

test("fix and daily quizzes never change a chapter's stars", () => {
  const fin = fn("finishQuiz");
  const chapterPart = fin.slice(fin.indexOf('} else if (v.mode === "fix")'), fin.indexOf("if (score === total)"));
  assert.match(chapterPart, /\} else \{[\s\S]*prof\.ch\[v\.ch\] = s;/, "only chapter quizzes reach the stars code");
});

test("report a question: a reason and the picked option, never a name or typed answer", () => {
  const r = fn("ReportRow");
  assert.match(r, /rpc\("report_question", \{ p_device: deviceId\(\), p_token: [^,]+, p_cur: prof\.cur, p_qid: q\.id, p_reason: reason, p_answer: picked \}\)/);
  assert.match(r, /q\.type === "num" \? ""/, "typed numbers stay on the device");
  assert.ok(!/student\.name|student\.user/.test(r));
});

test("recovery code: shown once, never stored on the device or tracked", () => {
  assert.match(APP, /let pendingRecovery = "";/);
  assert.match(fn("RecoveryView"), /v\.code = "";/, "forgotten after Continue");
  assert.ok(!/localStorage\.setItem\([^)]*[Rr]ecover/.test(APP));
  assert.ok(!/keepInRoster\([^)]*recover/i.test(APP) && !/track\([^)]*recover/i.test(APP));
  assert.match(fn("ForgotForm"), /rpc\("reset_password", \{ p_username: u, p_code: c, p_password: p \}\)/);
  assert.match(APP, /bad_recovery: "That username or recovery code isn't right\./, "one message for an unknown username and a wrong code");
});

test("Parents page: edit full name and username, make a new recovery code", () => {
  const acc = fn("AccountPanel");
  assert.match(acc, /rpc\("change_account", \{ p_token: student\.token, p_username: u, p_full_name: f \}\)/);
  assert.match(acc, /rpc\("new_recovery_code", \{ p_token: student\.token \}\)/);
  assert.match(acc, /confirm\("Make a new recovery code\? The old one will stop working\."\)/);
});
