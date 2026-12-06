// Share class: an invite link that opens "Register" with the class code filled in.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, APP } = require("./lib");

const S = new Function(
  "const location = { origin: 'https://karthitv89.github.io', pathname: '/cambridge-hero-academy/' };\n" +
  APP.slice(APP.indexOf("const cleanCode"), APP.indexOf("\n", APP.indexOf("const cleanCode"))) + "\n" +
  ["joinLink", "shareText"].map((n) => require("./lib").fn(n)).join("\n") +
  "\nreturn { cleanCode, joinLink, shareText };")();

test("class codes are tidied: capitals, letters and numbers only", () => {
  assert.equal(S.cleanCode(" star3 "), "STAR3");
  assert.equal(S.cleanCode("ab-12 cd"), "AB12CD");
  assert.equal(S.cleanCode("<script>"), "SCRIPT", "nothing that could break the page or link");
  assert.equal(S.cleanCode(null), "");
  assert.equal(S.cleanCode("ABCDEFGHIJKLMNOP").length, 12);
});

test("the join link points at this site with the code filled in", () => {
  assert.equal(S.joinLink("star3"), "https://karthitv89.github.io/cambridge-hero-academy/?join=STAR3");
});

test("the invite message has the class name, the link and the code", () => {
  const t = S.shareText("k7p2qx", "Grade 3 Maple");
  assert.match(t, /“Grade 3 Maple”/);
  assert.match(t, /\?join=K7P2QX/);
  assert.match(t, /Add the class code K7P2QX when it asks\.$/);
  assert.match(S.shareText("STAR3", ""), /^Join our class on Hero Academy/);
  assert.ok(t.length < 300, "short enough for a WhatsApp message");
});

test("share buttons appear after creating a class, on the Parents page and by the leaderboard", () => {
  assert.match(APP, /ShareRow\(code, L\.made\.name\)/, "after creating a class");
  assert.match(APP, /cloud \? h\("div", \{ style: "margin:0 0 10px" \}, ShareRow\(student\.code/, "Parents page, online players only");
  assert.match(APP, /shareClass\(student\.code, ""\) \}, "📤 Invite a friend"/, "leaderboard");
});

test("uses the phone's share menu when there is one, else copies the invite", () => {
  const f = APP.slice(APP.indexOf("async function shareOut"), APP.indexOf("function shareClass"));
  assert.match(f, /navigator\.share/);
  assert.match(f, /copyText\(text/);
  assert.match(APP, /function shareClass\(code, name\) \{ return shareOut\(/, "class invites use the same share menu");
  assert.match(APP, /https:\/\/wa\.me\/\?text=" \+ encodeURIComponent\(shareText/, "WhatsApp link is URL-encoded");
});

test("opening a shared link fills the code, opens Join, and is removed from the address bar", () => {
  const boot = APP.slice(APP.indexOf("A shared link (?join=CODE)"), APP.indexOf("A shared link (?join=CODE)") + 900);
  assert.match(boot, /cleanCode\(new URLSearchParams\(location\.search\)\.get\("join"\)\)/);
  assert.match(boot, /rememberCode\(joinCode\)/);
  assert.match(boot, /history\.replaceState/);
  assert.match(boot, /loginState\.step = "join"/);
  void load;
});

/* ---------- other shareable things ---------- */
const M = new Function(
  "const location = { origin: 'https://karthitv89.github.io', pathname: '/cambridge-hero-academy/' };\n" +
  ["appLink", "resultShareText", "weekShareText"].map((n) => require("./lib").fn(n)).join("\n") +
  "\nreturn { appLink, resultShareText, weekShareText };")();

test("score share: stars, score, chapter and the app link, never the child's name", () => {
  const t = M.resultShareText({ battle: false, score: 10, total: 10, stars: 3, title: "Magnets", badges: [] });
  assert.equal(t, "I won ⭐⭐⭐ (10/10) in “Magnets” on Hero Academy! Play free: https://karthitv89.github.io/cambridge-hero-academy/");
  assert.match(M.resultShareText({ battle: false, score: 3, total: 10, stars: 0, title: "Light" }), /I won a practice round \(3\/10\)/);
  assert.ok(!/Agaran|student/.test(APP.slice(APP.indexOf("function resultShareText"), APP.indexOf("function weekShareText"))), "no name in the score message");
});

test("score share: villain battles and new badges", () => {
  assert.match(M.resultShareText({ battle: true, score: 8, villain: "Doctor Muddle" }), /^I beat Doctor Muddle with 8 hits on Hero Academy!/);
  assert.match(M.resultShareText({ battle: true, score: 4, villain: "Doctor Muddle" }), /^I landed 4 hits on Doctor Muddle/);
  assert.match(M.resultShareText({ battle: false, score: 9, total: 10, stars: 3, title: "X", badges: ["First Mission"] }), /I also earned the First Mission badge!/);
  assert.match(M.resultShareText({ battle: false, score: 9, total: 10, stars: 3, title: "X", badges: ["A", "B"] }), /the A and B badges!/);
});

test("weekly share: a short summary for the other parent or a teacher", () => {
  const wk = { mins: 45, quizzes: 6, strong: { sid: "science", acc: 92 }, weak: { c: { title: "Fractions" }, acc: 40 } };
  assert.equal(M.weekShareText("Agaran", wk, "Science", "CBSE · Class 4"),
    "Agaran's week on Hero Academy (CBSE · Class 4): 45 min of study, 6 quizzes, strongest: Science (92%), practising: Fractions (40%).");
  assert.equal(M.weekShareText("Meera", { mins: 10, quizzes: 1, strong: null, weak: null }, "", "Cambridge Primary · Grade 3"),
    "Meera's week on Hero Academy (Cambridge Primary · Grade 3): 10 min of study, 1 quiz.");
});

test("share buttons on the results screen, the Parents week card and the login screen", () => {
  assert.match(APP, /"📤 Share my score"/);
  assert.match(APP, /weekShareText\(student\.name, wk,[\s\S]{0,120}"📤 Share this week"/);
  assert.match(APP, /shareOut\("Hero Academy", APP_PITCH \+ appLink\(\)\) \}, "📤 Share Hero Academy"/);
  const weekShare = APP.slice(APP.indexOf("const weekCard"), APP.indexOf("// per chapter"));
  assert.match(weekShare, /📤 Share this week/, "the weekly share sits on the PIN-locked Parents page");
});
