// Whole-file checks on index.html: it parses, is safe to publish, and keeps its own rules.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { HTML, SCRIPTS, APP, load } = require("./lib");

test("every inline script parses", () => {
  assert.ok(SCRIPTS.length >= 1);
  for (const s of SCRIPTS) assert.doesNotThrow(() => new Function(s));
});

test("talks only to the game's own Supabase project, with a publishable key", () => {
  const urls = [...HTML.matchAll(/https:\/\/([a-z0-9]+)\.supabase\.co/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(urls)], ["gsszlmvuxmdpunyidgpk"], "only the cambridge-academy project");
  assert.ok(!HTML.includes("yitucrklhwznzvxdwidc"), "never the family-finance project");
  assert.ok(!/service_role|sb_secret_/i.test(HTML), "no secret or service-role key");
  assert.ok(!/eyJhbGciOi[\w-]+\.[\w-]+\.[\w-]+/.test(HTML), "no JWTs");
  assert.match(APP, /const SB_KEY = "sb_publishable_/);
});

test("the page only calls the PIN-checked database functions", () => {
  const calls = new Set([...APP.matchAll(/rpc\("([a-z_]+)"/g)].map((m) => m[1]));
  const allowed = new Set(["sign_up", "log_in", "get_progress", "save_progress", "change_pin", "leaderboard", "create_class", "get_chapter", "register", "login_user", "upgrade_account", "join_class", "change_password", "reset_password", "change_account", "new_recovery_code", "report_question"]);
  for (const c of calls) assert.ok(allowed.has(c), "unexpected rpc " + c);
  assert.ok(!/\/rest\/v1\/(?!rpc)/.test(APP), "no direct table access");
});

test("no franchise names in what children see (the page is public)", () => {
  const banned = /spider-?man|harry potter|hogwarts|pok[eé]mon|pikachu|avengers|marvel|iron man|tom gates|dog ?man\b|dav pilkey/i;
  const text = HTML.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "");
  const m = text.match(banned);
  assert.equal(m, null, "found: " + (m && m[0]));
});

test("text is added safely (no innerHTML with data)", () => {
  // innerHTML is allowed only for our own static SVG strings.
  const uses = [...APP.matchAll(/\.innerHTML\s*=\s*([^;\n]+)/g)].map((m) => m[1].trim());
  for (const u of uses) assert.ok(/^(inner|T\.logo|s\.innerHTML|'<|`<|")/.test(u) || u === "inner", "check innerHTML use: " + u);
  assert.ok(!/document\.write|eval\(|new Function\(/.test(APP), "no eval-like calls");
});

test("regexes kept their backslashes (a past bug: /s*( instead of /\\s*\\( )", () => {
  // Catch patterns that only make sense with an escape: s* / d+ / S{ at the start of a regex literal.
  const bad = [...APP.matchAll(/[(,=]\s*\/(s\*|s\+|d\+|d\*|S\{|w\+)/g)].map((m) => m[0]);
  assert.deepEqual(bad, []);
});

test("every world (theme) has words, a sidekick and CSS", () => {
  const { THEMES } = load(["const THEMES"], "function starPts(){return ''} function zipBuddy(){} function squiggleBuddy(){} function novaBuddy(){} function itsyBuddy(){} function hootBuddy(){} function mossyBuddy(){} function biscuitBuddy(){}");
  const ids = Object.keys(THEMES);
  assert.deepEqual(ids.sort(), ["critter", "doodle", "hero", "magic", "pup", "squad", "web"]);
  const need = ["name", "tag", "voice", "buddySvg", "hq", "cards", "quiz", "villain", "levels", "praise", "encourage", "results", "confetti", "logoText", "logo"];
  for (const id of ids) {
    for (const k of need) assert.ok(THEMES[id][k] != null, id + "." + k);
    assert.equal(THEMES[id].levels.length, 10, id + " has 10 level names");
    assert.equal(THEMES[id].results.length, 5, id + " has 5 result titles");
    if (id !== "hero") assert.ok(HTML.includes('[data-theme="' + id + '"]'), id + " has CSS");
  }
});

test("progress rules: switching world or board never resets progress", () => {
  // The theme picker only sets prof.theme; switching board stashes progress in prof.other.
  assert.match(APP, /prof\.other\[prof\.cur\] = \{/, "current board's progress is stashed before switching");
  const reset = APP.slice(APP.indexOf("prof = blankProfile(); prof.theme = th"), APP.indexOf("prof = blankProfile(); prof.theme = th") + 200);
  assert.match(reset, /if \(pp\) prof\.parentPin = pp/, "reset (parents only) keeps the parent PIN");
  assert.match(reset, /prof\.limit = lim/, "and the screen-time limit");
});

test("the Parents page cannot be shown without the parent PIN", () => {
  assert.match(APP, /if \(view\.name === "parent" && \(!student \|\| parentOk !== student\.id\)\) view = \{ name: "pgate"/);
  assert.match(APP, /if \(v\.name !== "parent" && v\.name !== "pgate"\) parentOk = null/);
  assert.ok(!/parentPin\s*=\s*pin\b/.test(APP), "the PIN is stored hashed, never as typed");
});

test("page basics: language, viewport-friendly, labelled buttons", () => {
  assert.match(HTML, /<title>[^<]+<\/title>/);
  const iconOnly = [...APP.matchAll(/h\("button", \{([^}]*)\}, "(⌫|✕|🔊)"\)/g)].filter((m) => !/aria-label/.test(m[1]));
  assert.deepEqual(iconOnly.map((m) => m[2]), [], "icon-only buttons have aria-label");
});

test("progress is saved on log out, restart and closing the tab", () => {
  const logout = APP.slice(APP.indexOf("function logout()"), APP.indexOf("function logout()") + 600);
  assert.match(logout, /persist\(\)/, "log out saves (device + online) before forgetting the student");
  const rec = APP.slice(APP.indexOf("function record("), APP.indexOf("function record(") + 900);
  assert.match(rec, /saveLocal\(\)/, "each answer is saved at once, not only at the end of a quiz");
  assert.match(APP, /addEventListener\("pagehide", flushNow\)/, "closing or reloading the page saves");
  assert.match(APP, /visibilitychange[\s\S]{0,120}flushNow\(\)/, "switching away on a phone saves");
  assert.match(APP, /keepalive: true/, "the last online save survives the page closing");
  assert.match(HTML, /id="btn-who"[^>]*title="Log out/, "a visible Log out button in the header");
});

test("start-up never hangs on device storage (IndexedDB has a time limit)", () => {
  const open = APP.slice(APP.indexOf("const idbOpen"), APP.indexOf("async function idbPut"));
  assert.match(open, /setTimeout\(\(\) => res\(null\), \d+\)/, "opening IndexedDB gives up after a while");
  assert.match(open, /onblocked/, "a blocked open does not hang");
  const get = APP.slice(APP.indexOf("async function idbGet"), APP.indexOf("async function idbGet") + 400);
  assert.match(get, /setTimeout\(\(\) => res\(null\), \d+\)/, "reading gives up after a while");
});
