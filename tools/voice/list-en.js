/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Lists every English text the app speaks, as JSON lines: { t: what to say, v: voices, kind }.
 * Used by make_voice_en.py and tests/voicetest.js. */
"use strict";
require("./list.js"); /* loads the course */
const { PATH, DICT, VoiceKey, Quiz, ALPHABET_EN } = globalThis;
const out = new Map();
const add = (t, kind, v) => {
  t = String(t).replace(/\(.*?\)/g, "").split(" / ")[0].trim();
  const k = VoiceKey.key(t); v = v || VoiceKey.voiceOf(t);
  if (!VoiceKey.clean(t)) return;
  if (!out.has(k)) out.set(k, { t, k, v: [], kind });
  for (const x of v === "all" ? ["f", "m", "f2", "m2"] : [v]) if (!out.get(k).v.includes(x)) out.get(k).v.push(x);
};
for (const it of PATH.items.values()) {
  if (it.kind === "pair") { add(it.a, "word", "all"); add(it.b, "word", "all"); }
  if (it.kind === "enread") add(it.w.en, "word");
  if (it.kind === "enword") add(it.w.en, "word");
  if (it.kind === "ensent") add(it.s.en, "sent", it.s.who || VoiceKey.voiceOf(it.s.en));
}
/* Conversations have a woman and a man. */
for (const l of PATH.en.flatMap((s) => s.lessons)) if (l.kind === "talk") for (const x of l.talk) add(x.en, "sent", x.who);
for (const l of PATH.en.flatMap((s) => s.lessons)) if (l.kind === "story") for (const p of VoiceKey.parts(l.read.en)) add(p, "story", "f");
for (const w of DICT.WORDS.values()) if (!/^classifier|question word|particle/.test(w.en)) add(w.en, "word");
for (const a of ALPHABET_EN) { add(a.ch, "letter"); add(`${a.ch}. ${a.word}`, "letter"); }
/* Numbers are put together from pieces: "forty five" "thousand" "three hundred". */
for (let n = 0; n < 100; n++) add(Quiz.sayNumber(n, "en"), "number");
for (let d = 1; d < 10; d++) add(Quiz.sayNumber(d * 100, "en"), "number");
add("hundred", "number"); add("thousand", "number");
module.exports = [...out.values()];
if (require.main === module) for (const x of module.exports) console.log(JSON.stringify(x));
