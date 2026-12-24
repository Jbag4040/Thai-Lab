/* Reading lessons only use letters already taught, every lesson can be played, every answer is accepted. */
"use strict";
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "data/bank", "data/bank2", "data/bank3", "data/reading", "i18n", "path", "quiz"]) require(`../js/${f}.js`);
const { Quiz, PATH, Thai, DICT, THEMES, READ_TH } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

let known = "";
READ_TH.forEach((p, i) => {
  known += p.adds;
  for (const w of p.words) {
    for (const ch of w.th) ok(known.includes(ch), `reading ${i}: ${w.th} uses ${ch} before it is taught`);
    const a = Thai.analyseWord(w.syl), r = w.rom.split("-");
    ok(a.length === r.length && a.every((x, n) => x && x.tone === Thai.romTone(r[n])), "tone " + w.th + " " + w.rom);
  }
});
for (const t of THEMES) for (const s of [...t.sentences, ...t.talk, ...(t.more || []).flat()]) for (const w of s.th) ok(DICT.WORDS.has(w), `${t.id}: ${w} not in dictionary`);
for (const course of ["th", "en"]) {
  const ids = new Set();
  for (const l of PATH[course].flatMap((s) => s.lessons)) {
    ok(!ids.has(l.id), "duplicate lesson " + l.id); ids.add(l.id);
    ok(l.title && l.icon && (l.kind === "story" ? l.read : l.items.length), course + " empty lesson " + l.id);
    ok(!l.items.some((x) => !x), l.id + " missing item");
  }
}
for (const it of Quiz.items.values()) for (const audio of [true, false]) for (const v of [0, 1, 2]) {
  const q = Quiz.question(it, audio, v);
  ok(q && q.ask && q.answer, it.id + " question");
  if (q.type === "choice") {
    ok(q.options.includes(q.answer), it.id + " answer offered");
    ok(q.options.length >= 2 && new Set(q.options).size === q.options.length, it.id + " options " + q.options);
    ok(q.big || q.hear, it.id + " prompt");
  } else {
    const left = q.tiles.slice();
    for (const w of q.words) { const i = left.indexOf(w); ok(i >= 0, it.id + " tile " + w); left.splice(i, 1); }
    ok(Quiz.correct(q, q.words.join(q.joiner)) && !Quiz.correct(q, ""), it.id + " grading");
  }
  if (!audio) ok(!q.hear, it.id + " listening without a voice");
}
for (const course of ["th", "en"]) for (const l of PATH[course].flatMap((s) => s.lessons)) if (l.kind !== "story") ok(Quiz.lesson(l, false).every(Boolean), l.id + " steps");
for (const course of ["th", "en"]) for (const s of PATH[course].filter((x) => !x.abc)) for (const l of s.lessons) {
  ok(l.kind !== "story", `${course} ${l.id}: reading belongs in the alphabet area`);
  ok(!l.items.some((x) => ["cons", "vowel", "mark", "read", "alpha", "enread"].includes(x.kind) || x.rules), `${course} ${l.id}: script lesson on the word path`);
}
for (const it of Quiz.items.values()) if (it.kind === "word") ok(it.w.rom, it.w.th + " has no romanisation");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
