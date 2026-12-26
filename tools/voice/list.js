/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Lists every Thai text the app speaks, as JSON lines: { t: text, words, v: voices, rom, kind }.
 * Used by make_voice.py, and by tests/voicetest.js to check that nothing is left without a voice. */
"use strict";
const path = require("path"), js = path.join(__dirname, "../../js/");
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "data/bank", "data/bank2", "data/bank3", "data/bank4", "data/bank5", "data/bank6", "data/bank7", "data/grammar2", "data/reading", "data/goals", "data/gloss", "i18n", "path", "quiz", "reader", "voicekey"]) require(js + f + ".js");
const { PATH, DICT, GLOSS, TONE_SETS, Thai, VoiceKey, Quiz, Reader } = globalThis;
const out = new Map();
const add = (t, rom, kind, v, words) => {
  t = VoiceKey.clean(t); v = v || VoiceKey.voiceOf(t);
  if (!t) return;
  if (!out.has(t)) out.set(t, { t, v: [], rom: rom || null, kind, words: words || [t] });
  for (const x of v === "all" ? ["f", "m", "f2", "m2"] : [v]) if (!out.get(t).v.includes(x)) out.get(t).v.push(x);
};
for (const set of TONE_SETS) for (const [th, rom] of set) add(th, rom, "word", "all");
for (const w of DICT.WORDS.values()) add(w.th, w.rom, "word");
for (const it of PATH.items.values()) if (it.kind === "read") add(it.w.th, it.w.rom, "word");
for (const [th, rom] of GLOSS) add(th, rom, "word");
for (const c of Thai.CONSONANTS) add(c.say, null, "letter");
for (const v of Thai.VOWELS) add(v.form, null, "letter");
for (const it of PATH.items.values()) if (it.kind === "sent") add(it.s.th.join(""), it.s.th.map((w) => DICT.WORDS.get(w).rom).join(" "), "sent", it.s.who, it.s.th);
for (const l of PATH.th.flatMap((s) => s.lessons)) if (l.kind === "story") for (const p of VoiceKey.parts(l.read.th)) add(p, null, "story", VoiceKey.voiceOf(l.read.th), Reader.thai(p).filter((x) => !x.sep).map((x) => x.t));
/* Numbers are spoken as up to four joined pieces: ten thousands, thousands, hundreds, and the last two digits. */
for (let n = 1; n < 100; n++) add(Quiz.sayNumber(n).th, Quiz.sayNumber(n).rom, "number");
for (const k of [100, 1000, 10000]) for (let d = 1; d < 10; d++) add(Quiz.sayNumber(d * k).th, Quiz.sayNumber(d * k).rom, "number");
module.exports = [...out.values()];
if (require.main === module) for (const x of module.exports) console.log(JSON.stringify(x));
