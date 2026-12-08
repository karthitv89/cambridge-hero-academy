// Security and privacy checks for everything the website serves.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { APP } = require("./lib");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const ADMIN = fs.readFileSync(path.join(ROOT, "admin.html"), "utf8");

// every file the site serves (skip node_modules/.git)
function served(dir = ROOT, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.name.startsWith(".") || f.name === "node_modules") continue;
    const p = path.join(dir, f.name);
    if (f.isDirectory()) served(p, out); else if (/\.(html|js|json|webmanifest|md)$/.test(f.name)) out.push(p);
  }
  return out;
}

test("no secret keys, tokens or passwords in any served file", () => {
  for (const f of served()) {
    const t = fs.readFileSync(f, "utf8");
    const rel = path.relative(ROOT, f);
    if (rel.startsWith("tests" + path.sep)) continue; // the tests name these patterns on purpose
    assert.ok(!/service_role|sb_secret_/i.test(t), rel + ": service or secret key");
    assert.ok(!/eyJhbGciOi[\w-]+\.[\w-]+\.[\w-]+/.test(t), rel + ": a JWT");
    assert.ok(!/ghp_[A-Za-z0-9]{20}|github_pat_|BEGIN (RSA|OPENSSH|EC) PRIVATE/.test(t), rel + ": a GitHub token or private key");
    assert.ok(!/\b[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}\b/.test(t), rel + ": something shaped like the admin key");
    assert.ok(!/yitucrklhwznzvxdwidc/.test(t), rel + ": the family-finance project");
  }
});

test("the only key in the pages is the public (publishable) browser key", () => {
  const keys = new Set((HTML + ADMIN).match(/sb_[a-z]+_[A-Za-z0-9_]+/g));
  assert.deepEqual([...keys], ["sb_publishable_64vuQTrtyEbzrjPMH5PYnw_NFJtLM8Y"]);
});

test("Content Security Policy: the pages can only talk to this site, Google Fonts and the game's database", () => {
  for (const [name, page] of [["index.html", HTML], ["admin.html", ADMIN]]) {
    const m = page.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
    assert.ok(m, name + " has a CSP");
    const csp = m[1];
    assert.match(csp, /connect-src 'self' https:\/\/gsszlmvuxmdpunyidgpk\.supabase\.co;/, name + ": data goes only to the game's database");
    assert.match(csp, /object-src 'none'/);
    assert.match(csp, /base-uri 'none'/);
    assert.match(csp, /form-action 'none'/);
    assert.ok(!/\*/.test(csp), name + ": no wildcards");
  }
  assert.match(HTML, /<meta name="referrer" content="no-referrer">/, "the address (and any class code in it) isn't sent to other sites");
});

test("every outside address in the game is expected", () => {
  const hosts = new Set(HTML.match(/https:\/\/[a-z0-9.-]+/g));
  for (const h of hosts) assert.ok(["https://fonts.googleapis.com", "https://fonts.gstatic.com", "https://gsszlmvuxmdpunyidgpk.supabase.co", "https://wa.me", "https://karthitv89.github.io"].includes(h), "unexpected: " + h);
  // The site's own address appears only in the search and link-preview tags at the top of the page.
  const own = HTML.match(/https:\/\/karthitv89\.github\.io[^"]*/g) || [];
  for (const u of own) assert.match(u, /^https:\/\/karthitv89\.github\.io\/cambridge-hero-academy\//, "own address only: " + u);
});

test("the game can't be shown inside another website's frame; the dashboard never in any frame", () => {
  assert.match(HTML, /window\.top\.location\.origin === window\.location\.origin/);
  assert.match(ADMIN, /if \(window\.top !== window\.self\) \{ document\.documentElement\.style\.display = "none"/);
});

test("HTML is only ever set from the app's own drawings, never from names or other typed text", () => {
  const uses = APP.split("\n").filter((l) => /\.innerHTML\s*=/.test(l)).map((l) => l.trim());
  assert.equal(uses.length, 3, uses.join("\n"));
  assert.ok(uses.some((l) => l.startsWith("s.innerHTML = inner;")), "svgEl: theme drawings");
  assert.ok(uses.some((l) => l.includes('$("logo-icon").innerHTML = T.logo;')), "theme logo");
  assert.ok(!/outerHTML|insertAdjacentHTML|document\.write|\beval\(/.test(APP));
});

test("login never tells a stranger whether a name or username exists", () => {
  const pin = APP.match(/bad_pin: "([^"]+)"/)[1], nostu = APP.match(/no_student: "([^"]+)"/)[1];
  assert.equal(pin, nostu, "old login: same message for an unknown name and a wrong PIN");
  assert.match(APP, /bad_login: "That username or password isn't right\./, "new login: one message for an unknown username and a wrong password (the server answers bad_login for both)");
  assert.ok(!/No player with that name|username doesn't exist|no such user/i.test(APP));
});

test("classmates' names are private on the leaderboard", () => {
  assert.match(APP, /Classmates' names are hidden \(like “M\*\*\*\* S\*\*\*\*”\)/, "the page explains it (the server masks the names)");
  assert.match(APP, /if \(!student\.code\) return h\("section"/, "no class, no leaderboard");
});

test("passwords: typed once with Show, never stored on the device, never sent to analytics", () => {
  assert.match(APP, /R\.pw = "";/, "the Register form forgets the password after use");
  assert.ok(!/keepInRoster\([^)]*pw/.test(APP) && !/pw: p\b[^}]*keepInRoster/.test(APP), "the roster never holds a password");
  assert.ok(!/track\([^)]*(pw|password)/i.test(APP), "never tracked");
});

test("the example class code isn't a real class", () => {
  assert.ok(!/e\.g\. STAR3/.test(APP));
});

test("the share messages never include the child's name unless a parent shares from the PIN-locked page", () => {
  const score = APP.slice(APP.indexOf("function resultShareText"), APP.indexOf("function weekShareText"));
  assert.ok(!/student|\.name\b(?!s)/.test(score.replace(/r\.badges|b\.name|villain/g, "")));
});

test("the parent PIN is stored only as a scrambled hash", () => {
  assert.match(APP, /"hero-parent:" \+/);
  assert.ok(!/parentPin = pin\b|parentPin: pin\b/.test(APP), "never the PIN itself");
});
