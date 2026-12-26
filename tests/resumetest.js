/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* An unfinished lesson comes back at the same step, with the same questions and score. */
"use strict";
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "data/bank", "data/bank2", "data/bank3", "data/bank4", "data/bank5", "data/bank6", "data/bank7", "data/grammar2", "data/reading", "data/goals", "data/culture", "i18n", "i18n2", "path", "quiz", "sync", "resume"]) require(`../js/${f}.js`);
const { Quiz, PATH, Resume, TSync } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };
const sig = (s) => [s.type === "choice" || s.type === "build" || s.type === "type" || s.type === "speak" ? "q" + s.type + s.id : s.type, s.item && s.item.id, s.pairs && s.pairs.map((p) => p.id).sort().join()].join("|");
let biggest = 0;
for (const mic of [false, true]) { Quiz.setMic(mic); for (const course of ["th", "en"]) for (const l of PATH[course].flatMap((s) => s.lessons)) {
  if (l.kind === "story" || (!mic && l.kind === "practice")) continue;
  const steps = [{ type: "hello", title: l.title }, ...(l.tip ? [{ type: "tip", tip: l.tip }] : []), ...Quiz.lesson(l, true, l.items, l.items)];
  const intro = l.tip ? 2 : 1, run = { steps, first: 3, asked: 5, retried: new Set(["a"]) };
  ok(Resume.pack(run, intro, 1) === null, l.id + " nothing to keep yet");
  for (const i of [intro + 1, Math.floor(steps.length / 2) + 1, steps.length]) {
    const p = JSON.parse(JSON.stringify(Resume.pack(run, i, 1))), b = Resume.unpack(p, l, null, Quiz, true);
    biggest = Math.max(biggest, JSON.stringify(p).length);
    ok(b && b.i === i && b.steps.length === steps.length && b.first === 3 && b.asked === 5 && b.retried.has("a"), l.id + " place and score at " + i);
    ok(b && b.steps.every((s, n) => sig(s) === sig(steps[n])), l.id + " same steps");
  }
} }
Quiz.setMic(false);
ok(biggest < 5000, "stored lesson is small: " + biggest);
/* Items that were removed from the course are skipped, and the place still points at the same step. */
const l = PATH.th[0].lessons[0], id = l.items[0].id;
const gone = Resume.unpack({ at: 1, i: 3, steps: ["h", ["l", "th.w.gone"], ["q", id, 0], ["q", id, 1]] }, l, null, Quiz, false);
ok(gone && gone.steps.length === 3 && gone.i === 2, "missing item skipped");
ok(Resume.unpack({ at: 1 }, l, null, Quiz, false) === null && Resume.unpack({ at: 1, i: 2, steps: "x" }, l, null, Quiz, false) === null, "bad data ignored");
/* Finishing on one device is not undone by another device's older copy. */
const mine = { part: { a: { at: 9 }, b: { at: 1, i: 1, steps: ["h"] } } }, theirs = { part: { a: { at: 5, i: 4, steps: ["h"] }, b: { at: 7, i: 3, steps: ["h"] } } };
for (const m of [TSync.mergeState(mine, theirs, true), TSync.mergeState(theirs, mine, true)]) ok(!Resume.live(m.part.a) && m.part.b.i === 3, "latest copy wins");
const many = Object.fromEntries(Array.from({ length: 50 }, (_, i) => ["k" + i, { at: 1e12 + i, i: 1, steps: ["h"] }])); many.old = { at: 1 }; many.fresh = { at: 1e12 };
const kept = Resume.prune(many, 1e12 + 100); ok(Object.values(kept).filter(Resume.live).length === 20 && kept.k49 && !kept.old && kept.fresh, "only recent ones kept");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
