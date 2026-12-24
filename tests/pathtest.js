/* Reading lessons only use letters already taught, every lesson can be played, every answer is accepted. */
"use strict";
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "data/bank", "data/bank2", "data/bank3", "data/reading", "data/goals", "i18n", "path", "quiz"]) require(`../js/${f}.js`);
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
/* Recall questions: the right answer, typed plainly or spoken, is always accepted; a wrong word is not. */
Quiz.setMic(true);
const strip = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/-/g, " ");
for (const it of Quiz.items.values()) {
  if (it.kind === "word" || it.kind === "enword") {
    const q = Quiz.question(it, false, 3), sp = Quiz.question(it, false, 4);
    ok(q.type === "type" && Quiz.correct(q, q.answer) && Quiz.correct(q, strip(q.answer)) && !Quiz.correct(q, "zzzz"), it.id + " typed recall");
    ok(sp.type === "speak" && Quiz.correct(sp, "x\n" + sp.answer) && !Quiz.correct(sp, "zzzz"), it.id + " spoken recall");
    const c = Quiz.question(it, false, 0, new Set());
    ok(c.options.length === 4 && c.options.includes(c.answer) && new Set(c.options).size === 4, it.id + " close options");
  }
  if (it.kind === "sent" || it.kind === "ensent") {
    const q = Quiz.question(it, false, 3);
    ok(q.recall && Quiz.correct(q, q.words.join(q.joiner)) && (it.kind === "ensent" || Quiz.correct(q, strip(q.rom))), it.id + " build from memory");
  }
}
for (const l of PATH.th.flatMap((s) => s.lessons).slice(0, 40)) if (l.kind !== "story") ok(Quiz.lesson(l, true, [], [...l.items]).every(Boolean), l.id + " steps with warm-up");
Quiz.setMic(false);
/* Levels: every word section has a goal and a level, and each level ends in a checkpoint. */
for (const course of ["th", "en"]) {
  for (const s of PATH[course]) { ok(!!s.can, `${course} section "${s.title}" has a can-do goal`); if (!s.abc) ok(!!s.level, `${course} section "${s.title}" has a level`); }
  for (const L of PATH.levels[course].levels) {
    const c = PATH[course].flatMap((s) => s.lessons).find((l) => l.id === "check-" + L.id);
    ok(c && c.items.length >= 20 && Quiz.lesson(c, false).length === 20, `${course} ${L.id} checkpoint`);
  }
}
/* Tone gym: each word's marked tone matches what the Thai spelling rules give. */
for (const set of globalThis.TONE_SETS) {
  ok(new Set(set.map((x) => Thai.romTone(x[1]))).size === set.length, "tone set has different tones: " + set.map((x) => x[0]));
  for (const [th, rom] of set) { const a = Thai.analyse(th); ok(a && a.tone === Thai.romTone(rom), `tone gym ${th} ${rom} (${a && a.tone})`); }
}
for (const course of ["th", "en"]) for (const s of PATH[course].filter((x) => !x.abc)) for (const l of s.lessons) {
  ok(l.kind !== "story", `${course} ${l.id}: reading belongs in the alphabet area`);
  ok(!l.items.some((x) => ["cons", "vowel", "mark", "read", "alpha", "enread"].includes(x.kind) || x.rules), `${course} ${l.id}: script lesson on the word path`);
}
for (const it of Quiz.items.values()) if (it.kind === "word") ok(it.w.rom, it.w.th + " has no romanisation");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
