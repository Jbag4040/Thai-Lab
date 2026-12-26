/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Says what a language pack still needs (js/lang.js lists it all): node tools/check-pack.js [id] */
"use strict";
const TEXT = ["id", "flag", "name", "page", "meanLang", "speech", "sample", "grammarId"], OBJ = ["ui", "script", "dict", "themes", "goals", "notes", "cans", "usage", "names"];
const FN = ["title", "key", "word", "line", "story", "note", "teachable", "little", "gap", "meaning", "uses", "sounds", "typedKey", "spokenKey", "split", "find", "sections"];
/** What is wrong with a pack, as a list of sentences; empty when it is complete. */
function check(L) {
  const out = [], say = (ok, text) => { if (!ok) out.push(text); };
  for (const k of TEXT) say(typeof L[k] === "string" && L[k], `${k} is missing`);
  for (const k of OBJ) say(L[k] && typeof L[k] === "object", `${k} is missing`);
  for (const k of FN) say(typeof L[k] === "function", `${k}() is missing`);
  if (out.length) return out;
  const first = [...L.dict.WORDS.values()].find(L.teachable), w = first && L.word(first);
  say(w && w.front && w.back && w.say && w.typed && w.spoken, "word() must give front, back, say, typed and spoken");
  for (const t of L.themes) {
    say(t.id && t.icon && L.title(t.title), `theme ${t.id}: needs an id, an icon and a title`);
    for (const k of t.topics) say(L.dict.TOPICS[k], `theme ${t.id}: topic "${k}" has no words`);
    for (const l of [...t.sentences, ...t.talk]) { const x = L.line(l); say(x.text && x.mean && x.tiles.length, `theme ${t.id}: a sentence is incomplete`); for (const k of x.words) say(!L.ownScript || L.dict.WORDS.has(k), `theme ${t.id}: "${k}" is not in the dictionary`); }
    say(t.talk.every((l) => l.who === "f" || l.who === "m"), `theme ${t.id}: every line of a conversation needs who: "f" or "m"`);
  }
  /* Texts every language needs are the ones both first packs have; the rest belong to tones and letters. */
  const I = globalThis.I18N;
  if (I) for (const k of Object.keys(I.th)) say(k in L.ui || !(k in I.en), `interface text "${k}" is missing`);
  for (const lvl of L.goals.levels) say(lvl.id && lvl.name && lvl.last, "a level needs an id, a name and its last section");
  return [...new Set(out)];
}
module.exports = { check };
if (require.main === module) {
  require("../tests/load.js");
  for (const L of globalThis.Langs.all()) if (!process.argv[2] || process.argv[2] === L.id) { const out = check(L); console.log(`${L.id}: ${out.length ? "\n  " + out.join("\n  ") : "complete"}`); }
}
