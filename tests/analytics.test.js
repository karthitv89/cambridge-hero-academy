// Usage events from the game, and the owner-only dashboard (admin.html).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { APP } = require("./lib");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const ADMIN = fs.readFileSync(path.join(ROOT, "admin.html"), "utf8");
const SW = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const ADMIN_JS = ADMIN.slice(ADMIN.indexOf("<script>") + 8, ADMIN.lastIndexOf("</script>"));

test("the game records the main moments", () => {
  for (const k of ["app_open", "login", "signup", "logout", "theme", "cur_change", "share", "install"]) assert.match(APP, new RegExp('track\\("' + k + '"'), k);
  assert.match(APP, /track\(sessionDoc\.mode === "learn" \? "learn" : "quiz"/, "every finished quiz and read notes");
  assert.match(APP, /function trackError\(/);
  assert.match(APP, /if \(\+\+evErrors > 5\) return;/, "at most 5 errors a visit");
});

test("events are sent in small batches, kept while offline, and sent on close", () => {
  assert.match(APP, /\/rest\/v1\/rpc\/log_events/);
  assert.match(APP, /n < 50/, "at most 50 per batch, as the server allows");
  assert.match(APP, /if \(evQueue\.length > 300\) evQueue = evQueue\.slice\(-300\);/, "the offline queue can't grow forever");
  assert.match(APP, /addEventListener\("pagehide", \(\) => sendEvents\(true\)\)/);
});

test("no names, PINs or typed answers go into events", () => {
  const f = APP.slice(APP.indexOf("function track(k, d)"), APP.indexOf("async function sendEvents"));
  assert.ok(!/student\.name|\.pin\b/.test(f), "track() never adds the name or PIN");
  const sent = APP.slice(APP.indexOf("const batch = evQueue"), APP.indexOf("const body = JSON.stringify({ p_device"));
  assert.ok(!/tok/.test(sent.replace("evQueue", "")), "the login token is not inside the events");
  assert.match(APP, /track\("share", \{ what: \/class\/\.test\(title\)/, "shares record only the kind of share, never the title (it can hold a child's name)");
});

test("the browser tests and the owner's own device are not counted", () => {
  assert.match(APP, /localStorage\.getItem\("ca-notrack"\) === "1"/);
  assert.match(APP, /\/e2e\/\.test\(window\.top\.location\.pathname\)/);
  assert.match(ADMIN_JS, /localStorage\.setItem\("ca-notrack", "1"\)/);
});

test("parents are told what is recorded", () => {
  assert.match(APP, /the app records how it is used/);
});

test("the dashboard is not linked from the game and is hidden from search engines", () => {
  assert.ok(!/admin\.html/.test(HTML), "no link to admin.html in the game");
  assert.match(ADMIN, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(SW, /admin\.html"\)\) return;/, "never saved for offline use");
});

test("the dashboard gets data only through the key-checked functions", () => {
  assert.deepEqual([...new Set([...ADMIN_JS.matchAll(/rpc\("([a-z_]+)"/g)].map((m) => m[1]))].sort(), ["admin_clear_reports", "admin_export", "admin_question_text", "admin_register", "admin_reports", "admin_stats"]);
  assert.match(ADMIN_JS, /sessionStorage\.setItem\(KEY_STORE, k\)/, "key kept for this tab only");
  assert.ok(!/localStorage\.setItem\(KEY_STORE/.test(ADMIN_JS), "key never saved for good");
  assert.match(ADMIN_JS, /gsszlmvuxmdpunyidgpk\.supabase\.co/, "the game's own database only");
  assert.ok(!/yitucrklhwznzvxdwidc/.test(ADMIN), "never the family-finance project");
  assert.ok(!/[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}/.test(ADMIN), "no admin key written in the page");
});

test("player names and other public values are shown as text, never as HTML", () => {
  assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(ADMIN_JS));
  assert.match(ADMIN_JS, /if \(\/\^\[=\+\\-@\]\/\.test\(s\)\) s = "'" \+ s;/, "CSV cells can't run as spreadsheet formulas");
});

test("the dashboard script parses", () => {
  assert.doesNotThrow(() => new Function(ADMIN_JS));
});

test("only two registered devices can open the dashboard", () => {
  assert.ok(ADMIN_JS.includes("crypto.getRandomValues(new Uint8Array(32))"), "a long random secret per device");
  assert.ok(ADMIN_JS.includes('rpc("admin_stats", { p_key: k, p_days: +$("days").value, p_device: deviceSecret() })'), "stats sends the device secret");
  assert.ok(ADMIN_JS.includes('rpc("admin_export", { p_key: key(), p_days: +$("days").value, p_device: deviceSecret() })'), "CSV sends the device secret");
  assert.ok(!/localStorage\.setItem\(KEY_STORE/.test(ADMIN_JS), "the key itself is never kept on the device");
  assert.match(ADMIN_JS, /not_allowed: "This device isn't one of your two registered devices/);
});

test("the key works with or without dashes and in any letter case", () => {
  const tidy = new Function(ADMIN_JS.slice(ADMIN_JS.indexOf("function tidyKey"), ADMIN_JS.indexOf("const ERR_TEXT")) + "return tidyKey;")();
  assert.equal(tidy("abcde fghij-klmno pqrst"), "ABCDE-FGHIJ-KLMNO-PQRST");
  assert.equal(tidy("ABCDEFGHIJKLMNOPQRST"), "ABCDE-FGHIJ-KLMNO-PQRST");
  assert.equal(tidy(" ABCDE-FGHIJ-KLMNO-PQRST "), "ABCDE-FGHIJ-KLMNO-PQRST");
});
