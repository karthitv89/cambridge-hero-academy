// Helpers shared by the Node tests. No packages needed: Node 18+ only.
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

// Every inline <script> block in index.html.
const SCRIPTS = [...HTML.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const APP = SCRIPTS.reduce((a, b) => (b.length > a.length ? b : a), "");

// Returns the source text of a top-level declaration starting at `start` (brace or bracket matched).
function grab(start) {
  const i = APP.indexOf(start);
  if (i < 0) throw new Error("not found in index.html: " + start);
  const open = APP.slice(i).search(/[{[]/) + i;
  const pair = { "{": "}", "[": "]" };
  const stack = [];
  let q = null;
  for (let j = open; j < APP.length; j++) {
    const ch = APP[j];
    if (q) { if (ch === "\\") j++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { q = ch; continue; }
    if (ch === "/" && APP[j + 1] === "/") { j = APP.indexOf("\n", j); continue; }
    if (ch === "/" && /[(,=:!&|?{};]\s*$/.test(APP.slice(Math.max(0, j - 20), j))) {
      // regex literal: skip to its closing slash
      for (j++; j < APP.length && APP[j] !== "/"; j++) { if (APP[j] === "\\") j++; else if (APP[j] === "[") { while (APP[++j] !== "]") if (APP[j] === "\\") j++; } }
      continue;
    }
    if (pair[ch]) stack.push(pair[ch]);
    else if (ch === "}" || ch === "]") { stack.pop(); if (!stack.length) return APP.slice(i, j + 1); }
  }
  throw new Error("unbalanced: " + start);
}
const fn = (name) => grab("function " + name + "(");

// Builds plain functions out of index.html source, with optional stand-ins for the globals they use.
function load(names, prelude) {
  const src = (prelude || "") + "\n" + names.map((n) => (n.startsWith("const ") ? grab(n) + ";" : fn(n))).join("\n") +
    "\nreturn {" + names.map((n) => n.replace(/^const /, "").replace(/\s*=.*$/, "")).join(", ") + "};";
  return new Function(src)();
}

function readJSON(rel) { return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8")); }

module.exports = { ROOT, HTML, SCRIPTS, APP, grab, fn, load, readJSON };
