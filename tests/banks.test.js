// The public question files are SUMMARIES only: titles, counts and versions. The questions and Power Cards
// live in the game's database and are fetched per chapter by logged-in players (get_chapter).
// The full banks, their tools and their tests are in the private content repo.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { ROOT, APP, load, readJSON } = require("./lib");

const { CURRICULA, QUIZ_LEN } = load(["const CURRICULA", "const QUIZ_LEN"]);

test("CURRICULA lists both boards, and every subject has its summary file", () => {
  assert.deepEqual(CURRICULA.map((c) => c.id).sort(), ["cam-g3", "cam-g4", "cbse-g4", "cbse-g5", "cbse-g6"]);
  for (const c of CURRICULA) for (const s of c.subjects.filter((x) => x.file))
    assert.ok(fs.existsSync(path.join(ROOT, c.dir + s.file)), c.dir + s.file + " exists");
});

test("no questions, answers or Power Cards in any public file", () => {
  const banned = /"(questions|cards)"\s*:|"[aow]"\s*:/;
  for (const dir of ["cbse/g4", "cbse/g5", "cbse/g6", "cambridge/g3", "cambridge/g4"]) for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    const text = fs.readFileSync(path.join(ROOT, dir, f), "utf8");
    assert.ok(!banned.test(text), dir + "/" + f + " must be a summary only");
  }
  assert.ok(!fs.existsSync(path.join(ROOT, "content-src")), "question sources stay in the private repo");
  assert.ok(!fs.existsSync(path.join(ROOT, "tools", "add-questions.js")), "question tools stay in the private repo");
});

test("every chapter summary has a version and enough questions for a quiz (40+ = 4 sets)", () => {
  for (const c of CURRICULA) {
    const ids = new Set();
    for (const s of c.subjects.filter((x) => x.file)) {
      const d = readJSON(c.dir + s.file);
      assert.ok(d.units.length && d.chapters.length, c.dir + s.file + " has units and chapters");
      for (const ch of d.chapters) {
        const where = c.id + " " + s.id + " " + ch.id;
        assert.ok(!ids.has(String(ch.id)), where + ": chapter ids unique in the board");
        ids.add(String(ch.id));
        assert.match(String(ch.v), /^[a-f0-9]{16}$/, where + ": version hash");
        assert.ok(ch.qn >= Math.max(QUIZ_LEN, 40), where + ": " + ch.qn + " questions");
        assert.ok(ch.cn >= 1, where + ": has Power Cards");
        assert.ok(ch.title && ch.emoji && d.units.some((u) => u.id === ch.unit), where + ": title, emoji, unit");
      }
    }
  }
});

test("chapters come only from the login-checked get_chapter function, and are kept on the device", () => {
  assert.match(APP, /rpc\("get_chapter", \{ p_token: [^}]*p_code: [^}]*p_cur: cur, p_ch: String\(c\.id\) \}\)/);
  assert.match(APP, /idbPut\("bank:" \+ cur, saved\)/, "saved for offline play");
  assert.match(APP, /idbGet\("bank:" \+ c\.id\)/, "read back at start-up");
  assert.ok(!/from\("content_chapters"\)|content_chapters\?/.test(APP), "never reads the table directly");
});

test("quiz and Power Card buttons wait for the chapter; a class code is optional everywhere", () => {
  assert.match(APP, /withChapters\(\[c\.id\], \(\) => startQuiz\("chapter", c\.id\)\)/);
  assert.match(APP, /withChapters\(\[c\.id\], \(\) => go\(\{ name: "learn"/);
  assert.match(APP, /field\("Class code \(optional\)", code, "Only if/, "offline form: code optional");
  assert.match(APP, /if \(cc && !/, "the code is only checked when typed");
  assert.match(APP, /"Play without a class"/);
  assert.match(APP, /if \(classAskDue\(\)\) \{ go\(\{ name: "classask"/, "asked before the first quiz");
  assert.match(APP, /student\.mode !== "cloud" \|\| !student\.token \|\| student\.code\) return false/, "only online players without a class");
  assert.match(APP, /"No, just play"/);
  assert.match(APP, /classask: ClassAsk/);
  assert.match(APP, /needcode: NeedCode/);
});
