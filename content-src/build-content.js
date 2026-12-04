// Expands the compact subject sources (*.src.js) into the JSON files the app loads.
// Question forms: [level, topic, question, answer, why]
//   answer = array  -> multiple choice, the FIRST option is correct (the app shuffles)
//   answer = true/false -> true/false
//   answer = string -> typed answer
//   answer = {order: [...]} -> put in order
const fs = require("fs"), path = require("path");
const here = __dirname, out = path.join(here, "..", "cambridge", "g3"); // Cambridge Primary Grade 3 bank
const only = process.argv[2];
let total = 0;
for (const f of fs.readdirSync(here).filter((x) => x.endsWith(".src.js"))) {
  const sid = f.replace(".src.js", "");
  if (only && only !== sid) continue;
  const src = require(path.join(here, f));
  const chapters = src.chapters.map((c, ci) => {
    const qs = c.qs.map((x, qi) => {
      const [l, t, q, ans, w] = x;
      if (![1, 2, 3].includes(l) || !t || !q || ans == null || !w) throw new Error(sid + " " + c.id + " q" + (qi + 1) + " is malformed");
      const id = c.id + "-" + (qi + 1);
      if (Array.isArray(ans)) {
        if (ans.length < 2 || new Set(ans).size !== ans.length) throw new Error(id + ": options must be unique");
        return { id, q, o: ans, a: 0, w, t, l };
      }
      if (typeof ans === "boolean") return { id, type: "tf", q, o: ["True", "False"], a: ans ? 0 : 1, w, t, l };
      if (typeof ans === "string" || typeof ans === "number") return { id, type: "num", q, a: String(ans), w, t, l };
      if (ans && Array.isArray(ans.order)) return { id, type: "order", q, o: ans.order, w, t, l };
      throw new Error(id + ": unknown answer form");
    });
    total += qs.length;
    return { id: c.id, n: ci + 1, unit: c.unit, title: c.title, emoji: c.emoji, mission: c.mission,
      cards: c.cards.map(([e, t, d]) => ({ e, t, d })), questions: qs };
  });
  const ids = new Set();
  for (const c of chapters) { if (ids.has(c.id)) throw new Error("duplicate chapter " + c.id); ids.add(c.id); if (!src.units.some((u) => u.id === c.unit)) throw new Error(c.id + ": unknown unit " + c.unit); }
  fs.writeFileSync(path.join(out, sid + ".json"), JSON.stringify({ subject: sid, book: src.book, units: src.units, chapters }, null, 1));
  console.log(sid, chapters.length, "chapters", chapters.reduce((s, c) => s + c.questions.length, 0), "questions");
}
console.log("total", total);
