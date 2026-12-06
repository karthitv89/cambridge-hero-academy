// Load test for the game's database (see tests/PERFORMANCE-PLAN.md). No packages: Node 21+ built-in fetch.
// Uses only the test classes LOADT1-LOADT8 (players LT0001...) made by seed.sql, and device ids "loadtest....".
// Run: node tests/load/load-test.js <scenario> [options]
//   s1                      baseline: 1 child, every call 50 times
//   s2 --n 100 --ramp 30    class start: n children log in within ramp seconds
//   s3 --n 100 --min 10     steady lesson for min minutes
//   s4 --steps 100,200,400 --min 3   stress steps
//   s5 --n 30               one school network: n typos, then correct logins
//   s6 --n 35               n real sign-ups in one class (LOADT8)
"use strict";
const fs = require("fs");
const path = require("path");

const SB_URL = "https://gsszlmvuxmdpunyidgpk.supabase.co";
const SB_KEY = "sb_publishable_64vuQTrtyEbzrjPMH5PYnw_NFJtLM8Y"; // the public browser key, as in the game page
const PIN = "4321"; // test players' PIN (seed.sql)
const PLAYERS = 400, PER_CLASS = 50;

const args = process.argv.slice(2);
const scenario = args[0] || "s1";
const opt = (k, d) => { const i = args.indexOf("--" + k); return i > 0 ? args[i + 1] : d; };

const rows = []; // every request: fn, ms, ok, status, t
let aborted = false;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);

async function rpc(fn, body) {
  if (aborted) throw new Error("aborted");
  const t0 = performance.now();
  let status = 0, ok = false, json = null;
  try {
    const r = await fetch(SB_URL + "/rest/v1/rpc/" + fn, { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000) });
    status = r.status;
    const text = await r.text();
    try { json = text ? JSON.parse(text) : null; } catch (e) {}
    ok = r.ok && !(json && json.error && fn !== "log_in");
  } catch (e) { status = e.name === "TimeoutError" ? -2 : -1; }
  const ms = performance.now() - t0;
  rows.push({ fn, ms, ok, status, t: Date.now() });
  watchdog();
  return { ok, status, json, ms };
}
// Stop if more than 5% of the last 200 requests failed, or any took over 10 s.
function watchdog() {
  const last = rows.slice(-200);
  if (last.length >= 50 && last.filter((r) => !r.ok).length / last.length > 0.05) stop("more than 5% of requests failing");
  if (rows[rows.length - 1].status === -2) stop("a request took over 10 seconds");
}
function stop(why) { if (!aborted) { aborted = true; console.log("\n⛔ STOPPED: " + why); } }

const player = (i) => ({ code: "LOADT" + (1 + Math.floor((i - 1) / PER_CLASS)), name: "LT" + String(i).padStart(4, "0") });
const device = (i) => "loadtest" + String(i).padStart(4, "0");
function profile(n) { // about the size of a real child's saved progress (~1 KB)
  return { cur: "cam-g3", theme: "web", xp: 40 * n, quizzes: n, secs: 150 * n, updated: Date.now(), streak: { n: 1, day: "2026-12-05" },
    ch: { s1: { plays: n, right: 7 * n, total: 10 * n, best: 8, stars: 2, last: Date.now() } }, q: { "s1-1": { s: 1, w: 0 }, "s1-2": { s: 2, w: 1 } }, badges: ["first"], other: {} };
}
const ev = (k, d) => ({ k, t: Date.now(), cur: "cam-g3", th: "web", v: "loadtest", d });

/* one child: open the app, log in, load progress and the leaderboard */
async function start(i) {
  const p = player(i);
  await rpc("log_events", { p_device: device(i), p_token: null, p_events: [ev("app_open", { os: "LoadTest", installed: false })] });
  const r = await rpc("log_in", { p_code: p.code, p_name: p.name, p_pin: PIN });
  const tok = r.json && r.json.token;
  if (!tok) { rows[rows.length - 1].ok = false; return null; }
  await rpc("get_progress", { p_token: tok });
  await rpc("leaderboard", { p_token: tok });
  await rpc("log_events", { p_device: device(i), p_token: tok, p_events: [ev("login", { mode: "cloud" })] });
  return tok;
}
/* one finished quiz: save progress with the quiz, send events, sometimes look at the leaderboard */
async function quiz(i, tok, n) {
  const session = { ts: Date.now(), day: "2026-12-05", mode: "chapter", ch: "s1", title: "Load test", score: 7, total: 10, secs: 140, xp: 70, missed: ["s1-1", "s1-2", "s1-3"] };
  await rpc("save_progress", { p_token: tok, p_profile: profile(n), p_session: session });
  await rpc("log_events", { p_device: device(i), p_token: tok, p_events: [ev("quiz", { mode: "chapter", sid: "science", ch: "s1", title: "Load test", score: 7, total: 10, secs: 140, missed: ["s1-1"] })] });
  if (n % 3 === 0) await rpc("leaderboard", { p_token: tok });
}

/* ---------- scenarios ---------- */
async function s1() {
  const tok = await start(1);
  for (let k = 0; k < 50 && !aborted; k++) {
    await rpc("log_in", { p_code: "LOADT1", p_name: "LT0001", p_pin: PIN });
    await rpc("get_progress", { p_token: tok });
    await rpc("leaderboard", { p_token: tok });
    await quiz(1, tok, k + 1);
  }
}
async function classStart(n, rampS) {
  const toks = [];
  await Promise.all(Array.from({ length: n }, async (_, k) => { await sleep(rand(0, rampS * 1000)); toks[k] = await start(k + 1).catch(() => null); }));
  return toks;
}
async function steady(n, minutes, toks) {
  toks = toks || await classStart(n, 30);
  const end = Date.now() + minutes * 60000;
  await Promise.all(toks.map(async (tok, k) => {
    if (!tok) return;
    let q = 1;
    await sleep(rand(0, 60000)); // children finish at different times
    while (Date.now() < end && !aborted) { await quiz(k + 1, tok, q++).catch(() => {}); await sleep(rand(60000, 180000)); }
  }));
}
async function stress(steps, minutes) {
  for (const n of steps) {
    if (aborted) break;
    const from = rows.length;
    console.log(`\n▶ ${n} children: class start (30 s), then ${minutes} min of fast play (a quiz every 20-40 s each)`);
    const toks = await classStart(n, 30);
    const end = Date.now() + minutes * 60000;
    await Promise.all(toks.map(async (tok, k) => {
      if (!tok) return; let q = 1;
      await sleep(rand(0, 30000)); // children finish their first quiz at different times, as in a real class
      while (Date.now() < end && !aborted) { await quiz(k + 1, tok, q++).catch(() => {}); await sleep(rand(20000, 40000)); }
    }));
    report(rows.slice(from), `${n} children`);
  }
}
async function typos(n) {
  // n children in one class each mistype once, then everyone in that class logs in correctly
  await Promise.all(Array.from({ length: n }, (_, k) => rpc("log_in", { p_code: "LOADT2", p_name: player(PER_CLASS + 1 + k).name, p_pin: "0000" })));
  const typoRows = rows.slice(-n);
  const answered = typoRows.filter((r) => r.status === 200).length;
  const before = rows.length;
  await Promise.all(Array.from({ length: PER_CLASS }, (_, k) => rpc("log_in", { p_code: "LOADT2", p_name: player(PER_CLASS + 1 + k).name, p_pin: PIN })));
  const good = rows.slice(before);
  console.log(`typos answered: ${answered}/${n}; correct logins afterwards: ${good.filter((r) => r.ok).length}/${PER_CLASS}`);
}
async function signups(n) {
  const res = await Promise.all(Array.from({ length: n }, (_, k) => rpc("sign_up", { p_code: "LOADT8", p_name: "LTNEW" + String(k + 1).padStart(2, "0"), p_emo: "🦸", p_pin: PIN })));
  console.log(`sign-ups that worked: ${res.filter((r) => r.json && r.json.token).length}/${n}`);
}

/* ---------- results ---------- */
function pct(a, p) { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]; }
function report(list, title) {
  const byFn = {};
  for (const r of list) (byFn[r.fn] = byFn[r.fn] || []).push(r);
  const secs = list.length ? (list[list.length - 1].t - list[0].t) / 1000 || 1 : 1;
  console.log(`\n=== ${title}: ${list.length} requests in ${secs.toFixed(0)} s (${(list.length / secs).toFixed(1)}/s), errors ${list.filter((r) => !r.ok).length} ===`);
  console.log("call".padEnd(14) + "count".padStart(7) + "p50 ms".padStart(9) + "p95 ms".padStart(9) + "p99 ms".padStart(9) + "max ms".padStart(9) + "errors".padStart(8));
  for (const [fn, a] of Object.entries(byFn)) {
    const ms = a.map((r) => r.ms);
    console.log(fn.padEnd(14) + String(a.length).padStart(7) + pct(ms, 50).toFixed(0).padStart(9) + pct(ms, 95).toFixed(0).padStart(9) + pct(ms, 99).toFixed(0).padStart(9) + Math.max(...ms).toFixed(0).padStart(9) + String(a.filter((r) => !r.ok).length).padStart(8));
  }
  const codes = {}; for (const r of list) if (!r.ok) codes[r.status] = (codes[r.status] || 0) + 1;
  if (Object.keys(codes).length) console.log("error statuses:", JSON.stringify(codes));
}

(async () => {
  const t0 = Date.now();
  console.log(`Scenario ${scenario} starting ${new Date().toISOString()}`);
  if (scenario === "s1") await s1();
  else if (scenario === "s2") await classStart(+opt("n", 100), +opt("ramp", 30));
  else if (scenario === "s3") await steady(+opt("n", 100), +opt("min", 10));
  else if (scenario === "s4") await stress(opt("steps", "100,200,400").split(",").map(Number), +opt("min", 3));
  else if (scenario === "s5") await typos(+opt("n", 30));
  else if (scenario === "s6") await signups(+opt("n", 35));
  else throw new Error("unknown scenario " + scenario);
  report(rows, `Scenario ${scenario} total (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const out = path.join(__dirname, `results-${scenario}.csv`);
  fs.writeFileSync(out, "fn,ms,ok,status,t\n" + rows.map((r) => [r.fn, r.ms.toFixed(1), r.ok, r.status, r.t].join(",")).join("\n"));
  console.log("raw results: " + out);
  if (aborted) process.exitCode = 2;
})();
