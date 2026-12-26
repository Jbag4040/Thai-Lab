/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The story word splitter: every story splits into known words, and coverage counts right. */
"use strict";
for (const f of ["thai", "data/words", "data/course-th", "data/course-en", "data/bank", "data/bank2", "data/bank3", "data/bank4", "data/bank5", "data/bank6", "data/bank7", "data/grammar2", "data/reading", "data/gloss", "data/goals", "data/culture", "i18n", "i18n2", "path", "reader"]) require(`../js/${f}.js`);
const { PATH, Reader, GLOSS, Thai } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };
for (const l of PATH.th.flatMap((s) => s.lessons).filter((x) => x.kind === "story")) {
  const tokens = Reader.thai(l.read.th);
  ok(tokens.map((x) => x.t).join("") === l.read.th, l.id + " splits without losing text");
  const lost = tokens.filter((x) => !x.sep && !x.w).map((x) => x.t);
  ok(!lost.length, l.id + " has words with no meaning: " + lost.join(" "));
}
for (const l of PATH.en.flatMap((s) => s.lessons).filter((x) => x.kind === "story")) ok(Reader.english(l.read.en).map((x) => x.t).join("") === l.read.en, l.id + " English splits");
ok(Reader.thai("เมื่อวานฉันไปตลาด").map((x) => x.t).join("|") === "เมื่อวาน|ฉัน|ไป|ตลาด", "simple split");
const tk = Reader.thai("ฉันกินข้าว");
ok(Math.abs(Reader.coverage(tk, new Set(["ฉัน", "กิน"])) - 2 / 3) < 1e-9, "coverage");
for (const [th, rom, en] of GLOSS) ok(th && en && rom && rom.split("-").every((p) => ["mid", "low", "falling", "high", "rising"].includes(Thai.romTone(p))), "gloss " + th);
ok(new Set(GLOSS.map((x) => x[0])).size === GLOSS.length, "gloss has no repeats");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
