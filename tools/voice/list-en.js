/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Lists every English text the app speaks, as JSON lines: { t: what to say, v: voices, kind }.
 * Used by make_voice_en.py and tests/voicetest.js. */
"use strict";
require("./list.js"); /* loads the course */
const { PATH, DICT, VoiceKey, Langs, ALPHABET_EN } = globalThis;
const out = new Map();
const add = (t, kind, v) => {
  t = String(t).replace(/\(.*?\)/g, "").split(" / ")[0].trim();
  const k = VoiceKey.key(t); v = v || VoiceKey.voiceOf(t);
  if (!VoiceKey.clean(t)) return;
  if (!out.has(k)) out.set(k, { t, k, v: [], kind });
  for (const x of v === "all" ? ["f", "m", "f2", "m2"] : [v]) if (!out.get(k).v.includes(x)) out.get(k).v.push(x);
};
for (const it of PATH.items.values()) if (it.id.startsWith("en.")) {
  if (it.kind === "pair") { add(it.a, "word", "all"); add(it.b, "word", "all"); }
  if (it.kind === "read" || it.kind === "word") add(it.front, "word");
  if (it.kind === "sent") add(it.say, "sent"); /* the voice it has outside a conversation */
}
/* Conversations have a woman and a man. */
for (const l of PATH.en.flatMap((s) => s.lessons)) if (l.kind === "talk") for (const x of l.talk) add(x.en, "sent", x.who);
for (const e of globalThis.SERIES) for (const l of e.lines) add(l.en, "sent", l.who === "n" ? "f2" : l.who);
for (const l of PATH.en.flatMap((s) => s.lessons)) if (l.kind === "story") for (const p of VoiceKey.parts(l.read.text)) add(p, "story", "f");
for (const [who, text] of globalThis.Exams.spoken("en")) add(text, "sent", who); /* the practice exams */
for (const w of DICT.WORDS.values()) if (!/^classifier|question word|particle/.test(w.en)) add(w.en, "word");
for (const a of ALPHABET_EN) { add(a.ch, "letter"); add(`${a.ch}. ${a.word}`, "letter"); }
for (const x of globalThis.DRILLS.en.spoken()) for (const v of x.v) add(x.say, x.words ? "sent" : "word", v); /* the sound drills */
/* Numbers are put together from pieces: "forty five" "thousand" "three hundred". */
for (let n = 0; n < 100; n++) add(Langs.get("en").number(n).say, "number");
for (let d = 1; d < 10; d++) add(Langs.get("en").number(d * 100).say, "number");
add("hundred", "number"); add("thousand", "number");
module.exports = [...out.values()];
if (require.main === module) for (const x of module.exports) console.log(JSON.stringify(x));
