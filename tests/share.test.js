// Share class: an invite link that opens "Join my class" with the class code filled in.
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
  assert.match(t, /Class code: K7P2QX$/);
  assert.match(S.shareText("STAR3", ""), /^Join our class on Hero Academy/);
  assert.ok(t.length < 300, "short enough for a WhatsApp message");
});

test("share buttons appear after creating a class, on the Parents page and by the leaderboard", () => {
  assert.match(APP, /ShareRow\(code, L\.made\.name\)/, "after creating a class");
  assert.match(APP, /cloud \? h\("div", \{ style: "margin:0 0 10px" \}, ShareRow\(student\.code/, "Parents page, online players only");
  assert.match(APP, /shareClass\(student\.code, ""\) \}, "📤 Invite a friend"/, "leaderboard");
});

test("uses the phone's share menu when there is one, else copies the invite", () => {
  const f = APP.slice(APP.indexOf("async function shareClass"), APP.indexOf("function ShareRow"));
  assert.match(f, /navigator\.share/);
  assert.match(f, /copyText\(text/);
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
