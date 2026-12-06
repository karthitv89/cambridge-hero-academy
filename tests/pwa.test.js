// Installable app: manifest, icons, offline service worker and the "Install app" button.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { APP } = require("./lib");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const MAN = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
const SW = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");

function pngSize(file) {
  const b = fs.readFileSync(path.join(ROOT, file));
  assert.equal(b.toString("latin1", 1, 4), "PNG", file + " is a PNG");
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

test("the page links the manifest, icons and a phone-sized viewport", () => {
  assert.match(HTML, /<link rel="manifest" href="manifest\.webmanifest">/);
  assert.match(HTML, /<link rel="apple-touch-icon" href="icons\/apple-touch-icon\.png">/);
  assert.match(HTML, /<meta name="viewport" content="width=device-width,initial-scale=1/);
  assert.match(HTML, /<meta name="theme-color" content="#2F5BEA">/);
});

test("the manifest has what Chrome needs to offer Install", () => {
  assert.equal(MAN.name, "Hero Academy");
  assert.equal(MAN.display, "standalone");
  assert.equal(MAN.start_url, "./", "relative, so it works under /cambridge-hero-academy/");
  assert.equal(MAN.scope, "./");
  const sizes = MAN.icons.map((i) => i.sizes);
  assert.ok(sizes.includes("192x192") && sizes.includes("512x512"));
  assert.ok(MAN.icons.some((i) => i.purpose === "maskable"));
});

test("every icon file exists at the size it claims", () => {
  for (const i of MAN.icons) assert.deepEqual(pngSize(i.src), i.sizes.split("x").map(Number), i.src);
  assert.deepEqual(pngSize("icons/apple-touch-icon.png"), [180, 180]);
});

test("the service worker saves the page and every question bank for offline play", () => {
  const listed = [...SW.matchAll(/"([a-z0-9/]+\.json)"/g)].map((m) => m[1]).sort();
  const onDisk = [];
  for (const dir of ["cbse/g4", "cambridge/g3"]) for (const f of fs.readdirSync(path.join(ROOT, dir))) if (f.endsWith(".json")) onDisk.push(dir + "/" + f);
  assert.deepEqual(listed, onDisk.sort(), "all question banks are saved");
  assert.match(SW, /"index\.html"/);
  for (const f of SW.match(/const SHELL = \[[\s\S]*?\]/)[0].match(/"[^"]+"/g).map((x) => JSON.parse(x)).filter((f) => f !== "./"))
    assert.ok(fs.existsSync(path.join(ROOT, f)), f + " exists");
});

test("online first, so updates arrive at once and phones don't keep an old version", () => {
  assert.match(SW, /fetch\(req, \{ cache: "no-cache" \}\)/);
  assert.match(SW, /skipWaiting\(\)/);
  assert.match(SW, /clients\.claim\(\)/);
});

test("logins and progress (Supabase) are never cached", () => {
  assert.match(SW, /if \(req\.method !== "GET"\) return;/);
  assert.match(SW, /if \(url\.origin !== self\.location\.origin\) return;/);
  assert.ok(!/supabase/i.test(SW.replace(/\/\/.*$/gm, "")), "no Supabase URL in the worker code");
});

test("the app registers the worker and offers Install where it is possible", () => {
  assert.match(APP, /navigator\.serviceWorker\.register\("sw\.js"\)/);
  assert.match(APP, /addEventListener\("beforeinstallprompt"/);
  assert.match(APP, /function InstallBtn\(small\) \{\s*if \(isInstalled\(\) \|\| \(!installEvt && !isIOS\(\)\)\) return null;/, "hidden once installed, and where it can't install");
  assert.equal((APP.match(/InstallBtn\(\)/g) || []).length, 3, "on the login screen and the Parents page (offline and online accounts)");
  assert.match(APP, /Add to Home Screen/, "iPhone instructions");
});
