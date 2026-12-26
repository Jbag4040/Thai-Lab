/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Lists every Thai text the app speaks, as JSON lines: { t: text, words, v: voices, rom, kind }.
 * Used by make_voice.py, and by tests/voicetest.js to check that nothing is left without a voice. */
"use strict";
require("../../tests/load.js"); /* loads the course */
const { PATH, DICT, GLOSS, TONE_SETS, Thai, VoiceKey, Langs, Reader } = globalThis;
const out = new Map();
const add = (t, rom, kind, v, words) => {
  t = VoiceKey.clean(t); v = v || VoiceKey.voiceOf(t);
  if (!t) return;
  if (!out.has(t)) out.set(t, { t, v: [], rom: rom || null, kind, words: words || [t] });
  for (const x of v === "all" ? ["f", "m", "f2", "m2"] : [v]) if (!out.get(t).v.includes(x)) out.get(t).v.push(x);
};
for (const set of TONE_SETS) for (const [th, rom] of set) add(th, rom, "word", "all");
for (const w of DICT.WORDS.values()) add(w.th, w.rom, "word");
for (const it of PATH.items.values()) if (it.kind === "read" && it.id.startsWith("th.")) add(it.say, it.reading, "word");
for (const [th, rom] of GLOSS) add(th, rom, "word");
for (const c of Thai.CONSONANTS) add(c.say, null, "letter");
for (const v of Thai.VOWELS) add(v.form, null, "letter");
for (const it of PATH.items.values()) if (it.kind === "sent") if (it.id.startsWith("th.")) add(it.say, it.reading, "sent", it.s.who, it.words);
for (const l of PATH.th.flatMap((s) => s.lessons)) if (l.kind === "story") for (const p of VoiceKey.parts(l.read.text)) add(p, null, "story", VoiceKey.voiceOf(l.read.text), Reader.thai(p).filter((x) => !x.sep).map((x) => x.t));
/* The story series: a storyteller (f2), a woman and a man. */
for (const e of globalThis.SERIES) for (const l of e.lines) { const x = Langs.get("th").line(l); add(x.say, x.reading, "sent", l.who === "n" ? "f2" : l.who, x.words); }
/* The practice exams, in pieces of one breath (js/exams.js); a space is a short pause. They use words the course does
 * not teach: a phrase with one of those in it is left whole here, and make_voice.py divides it. */
const phrase = (p) => { const w = Reader.thai(p).filter((x) => !x.sep); return w.every((x) => x.w) ? w.map((x) => x.t) : [p]; };
for (const [who, text] of globalThis.Exams.spoken("th")) add(text, null, "exam", who, VoiceKey.clean(text).replace(/ ๆ/g, "ๆ").split(" ").flatMap((p, i) => [...(i ? [","] : []), ...phrase(p)]));
/* The sound drills of the alphabet area (js/data/drills.js). */
for (const x of globalThis.DRILLS.th.spoken()) for (const v of x.v) add(x.say, x.rom, x.words ? "sent" : "word", v, x.words);
/* Numbers are spoken as up to four joined pieces: ten thousands, thousands, hundreds, and the last two digits. */
const addNumber = (n) => { const x = Langs.get("th").number(n); add(x.say, x.text, "number"); };
for (let n = 1; n < 100; n++) addNumber(n);
for (const k of [100, 1000, 10000]) for (let d = 1; d < 10; d++) addNumber(d * k);
module.exports = [...out.values()];
if (require.main === module) for (const x of module.exports) console.log(JSON.stringify(x));
