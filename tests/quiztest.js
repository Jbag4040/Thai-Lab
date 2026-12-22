/* Every item must produce an answerable question, and the model answer must be accepted. */
"use strict";
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "i18n", "quiz"]) require(`../js/${f}.js`);
const { Quiz, COURSE_TH, COURSE_EN } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };
for (const it of Quiz.items.values()) for (const audio of [true, false]) for (const v of [0, 1, 2]) {
  const q = Quiz.question(it, audio, v);
  ok(q && q.ask && q.answer, it.id + " question");
  if (q.type === "choice") {
    ok(q.options.includes(q.answer), it.id + " answer offered");
    ok(q.options.length >= 2 && new Set(q.options).size === q.options.length, it.id + " options distinct " + q.options);
    ok(q.options.every((o) => Quiz.correct(q, o) === (o === q.answer)), it.id + " one right option");
    ok(q.big || q.show || q.hear, it.id + " has a prompt");
  } else {
    const left = q.tiles.slice(), words = it.kind === "sent" ? it.s.th : it.s.en.replace(/[.?!,]/g, "").split(/\s+/);
    for (const w of words) { const i = left.indexOf(w); ok(i >= 0, it.id + " tile " + w); left.splice(i, 1); }
    ok(Quiz.correct(q, words.join(q.joiner)), it.id + " model accepted");
    ok(!Quiz.correct(q, ""), it.id + " empty rejected");
  }
  if (!audio) ok(!q.hear, it.id + " no listening without a voice");
}
for (const [c, list] of [["th", COURSE_TH], ["en", COURSE_EN]]) for (const u of list) ok(Quiz.units[c].has(u.id), c + " unit " + u.id);
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
