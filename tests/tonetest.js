/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every romanization must carry the tones the spelling rules predict, and every word a
 * sentence uses must be in the dictionary. */
"use strict";
require("../js/thai.js");
require("../js/data/words.js");
require("../js/data/course-th.js");
require("../js/data/course-en.js");
for (const f of ["bank", "bank2", "bank3", "bank4", "bank5", "bank6"]) require(`../js/data/${f}.js`);
const { Thai, DICT, COURSE_TH, COURSE_EN } = globalThis;
let fails = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { fails++; console.log("FAIL " + msg); } };

for (const w of DICT.WORDS.values()) {
  const got = Thai.analyzeWord(w.syl);
  const rom = w.rom.split("-");
  ok(got.length === rom.length, `${w.th} ${w.syl} / ${w.rom}: syllable count`);
  got.forEach((a, i) => ok(a && rom[i] && a.tone === Thai.romTone(rom[i]), `${w.th} [${w.syl.split("|")[i]}] rule=${a && a.tone} written=${rom[i]}`));
}
for (const c of Thai.CONSONANTS) {
  ok(Thai.romTone(c.rom.split(" ")[0]) === (c.cls === "high" ? "rising" : "mid"), "letter name tone " + c.ch);
}
ok(Thai.CONSONANTS.length === 44, "44 consonants");
const by = (k) => Thai.CONSONANTS.filter((c) => c.cls === k).length;
ok(by("mid") === 9 && by("high") === 11 && by("low") === 24, "class counts 9/11/24");

for (const w of ["มา", "ม้า", "หมา"]) ok(DICT.WORDS.has(w), "tone example " + w);

const ids = new Set();
for (const u of COURSE_TH) {
  ok(!ids.has(u.id), "duplicate unit " + u.id); ids.add(u.id);
  for (const s of u.sentences || []) for (const t of s.th) ok(DICT.WORDS.has(t), `${u.id}: "${t}" not in dictionary`);
  for (const ch of u.letters || []) ok(Thai.BY.has(ch), "unknown letter " + ch);
  for (const v of u.vowels || []) ok(Thai.VOWELS.some((x) => x.form === v), "unknown vowel " + v);
  if (u.topic) ok(!!DICT.TOPICS[u.topic], "topic " + u.topic);
}
ok(Thai.CONSONANTS.every((c) => COURSE_TH.some((u) => (u.letters || []).includes(c.ch))), "every consonant is taught");
ok(Thai.VOWELS.every((v) => COURSE_TH.some((u) => (u.vowels || []).includes(v.form))), "every vowel is taught");
for (const u of COURSE_EN) {
  if (u.topic) ok(!!DICT.TOPICS[u.topic], "topic " + u.topic);
  for (const s of u.sentences || []) ok(s.en && s.th, u.id + " sentence");
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
