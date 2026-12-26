/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Reading lessons only use letters already taught, every lesson can be played, every answer is accepted. */
"use strict";
require("./load.js");
const { Quiz, PATH, Thai, DICT, THEMES, READ_TH, Langs, Exams } = globalThis, TH = Langs.get("th"), EN = Langs.get("en");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

let known = "";
READ_TH.forEach((p, i) => {
  known += p.adds;
  for (const w of p.words) {
    for (const ch of w.th) ok(known.includes(ch), `reading ${i}: ${w.th} uses ${ch} before it is taught`);
    const a = Thai.analyzeWord(w.syl), r = w.rom.split("-");
    ok(a.length === r.length && a.every((x, n) => x && x.tone === Thai.romTone(r[n])), "tone " + w.th + " " + w.rom);
  }
});
for (const t of THEMES) for (const s of [...t.sentences, ...t.talk, ...(t.more || []).flat()]) for (const w of s.th) ok(DICT.WORDS.has(w), `${t.id}: ${w} not in dictionary`);
for (const course of ["th", "en"]) {
  const ids = new Set();
  for (const l of PATH[course].flatMap((s) => s.lessons)) {
    ok(!ids.has(l.id), "duplicate lesson " + l.id); ids.add(l.id);
    ok(l.title && l.icon && (l.kind === "story" ? l.read : l.kind === "train" ? Exams.training(course, l.level).papers.some((p) => p.id === l.paper) : l.items.length), course + " empty lesson " + l.id);
    ok(!l.items.some((x) => !x), l.id + " missing item");
  }
}
for (const it of Quiz.items.values()) for (const audio of [true, false]) for (const v of [0, 1, 2, 5, 6]) {
  const q = Quiz.question(it, audio, v);
  ok(q && q.ask && q.answer, it.id + " question");
  if (q.type === "choice") {
    ok(q.options.includes(q.answer), it.id + " answer offered");
    ok(q.options.length >= 2 && new Set(q.options).size === q.options.length, it.id + " options " + q.options);
    ok(q.big || q.hear || q.gap, it.id + " prompt");
    if (q.gap) ok(q.gap.filter((x) => x === null).length === 1 && q.show && !q.gap.includes(q.answer) && q.options.length === 4, it.id + " blank " + q.gap);
  } else {
    const left = q.tiles.slice();
    for (const w of q.words) { const i = left.indexOf(w); ok(i >= 0, it.id + " tile " + w); left.splice(i, 1); }
    ok(Quiz.correct(q, q.words.join(q.joiner)) && !Quiz.correct(q, ""), it.id + " grading");
  }
  if (!audio) ok(!q.hear, it.id + " listening without a voice");
}
for (const course of ["th", "en"]) for (const l of PATH[course].flatMap((s) => s.lessons)) if (l.kind !== "story" && l.kind !== "train") ok(Quiz.lesson(l, false).every(Boolean), l.id + " steps");
/* Recall questions: the right answer, typed plainly or spoken, is always accepted; a wrong word is not. */
Quiz.setMic(true);
const strip = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/-/g, " ");
for (const it of Quiz.items.values()) {
  if (it.kind === "word") {
    const q = Quiz.question(it, false, 3), sp = Quiz.question(it, false, 4);
    ok(q.type === "type" && Quiz.correct(q, q.answer) && Quiz.correct(q, strip(q.answer)) && !Quiz.correct(q, "zzzz"), it.id + " typed recall");
    ok(sp.type === "speak" && Quiz.correct(sp, "x\n" + sp.answer) && !Quiz.correct(sp, "zzzz"), it.id + " spoken recall");
    const c = Quiz.question(it, false, 0, new Set());
    ok(c.options.length === 4 && c.options.includes(c.answer) && new Set(c.options).size === 4, it.id + " close options");
  }
  if (it.kind === "sent") {
    const q = Quiz.question(it, false, 3);
    ok(q.recall && Quiz.correct(q, q.words.join(q.joiner)) && (!q.rom || Quiz.correct(q, strip(q.rom))), it.id + " build from memory");
  }
}
for (const l of PATH.th.flatMap((s) => s.lessons).slice(0, 40)) if (l.kind !== "story" && l.kind !== "train") ok(Quiz.lesson(l, true, [], [...l.items]).every(Boolean), l.id + " steps with warm-up");
Quiz.setMic(false);
/* Levels: every word section has a goal and a level, and each level ends in a checkpoint. */
for (const course of ["th", "en"]) {
  for (const s of PATH[course]) { ok(!!s.can, `${course} section "${s.title}" has a can-do goal`); if (!s.abc) ok(!!s.level, `${course} section "${s.title}" has a level`); }
  for (const L of PATH.levels[course].levels) {
    const c = PATH[course].flatMap((s) => s.lessons).find((l) => l.id === "check-" + L.id);
    ok(c && c.items.length >= 20 && Quiz.lesson(c, false).length === 20, `${course} ${L.id} checkpoint`);
  }
}
/* Practice: every section has some, reviews come round, and a section never uses a word that no earlier lesson taught
 * (checked for the themes from bank4.js on, which were written in lesson order). */
for (const course of ["th", "en"]) {
  for (const s of PATH[course]) if (s.lessons.some((l) => l.items.length && l.kind !== "checkpoint")) ok(s.lessons.filter((l) => l.kind === "practice").length >= 3, `${course} "${s.title}" has practice`);
  ok(PATH[course].filter((s) => s.review).length >= 8, course + " reviews");
  for (const s of PATH[course]) for (const l of s.lessons) if (l.kind === "practice") ok(l.items.length >= 5, l.id + " enough to practice");
}
/* No sentence uses a word the learner has not been taught, and no word is taught twice. */
for (const course of ["th", "en"]) {
  const seen = new Set();
  for (const l of PATH[course].filter((s) => !s.abc && !s.review).flatMap((s) => s.lessons).filter(PATH.core)) {
    for (const it of l.items) if (it.kind === "word" && l.kind !== "checkpoint") { ok(!seen.has(it.w.th) || /^numbers-/.test(l.id), `${l.id}: ${it.w.th} taught twice`); seen.add(it.w.th); }
    if (course === "th") for (const it of l.items) if (it.kind === "sent") for (const w of it.words) ok(seen.has(w), `${l.id}: ${w} used before it is taught`);
    if (l.useful) ok(l.items.length >= 3, l.id + " too short");
  }
}
/* Two right answers: words that sound the same are never offered against each other. */
for (const it of Quiz.items.values()) if (it.kind === "word") for (const v of [0, 1, 2]) {
  const q = Quiz.question(it, true, v), en = it.id.startsWith("en."), side = q.answer === (en ? it.w.en : it.w.th) ? (en ? "en" : "th") : en ? "th" : "en";
  for (const o of q.options) if (o !== q.answer) { const same = [...DICT.WORDS.values()].filter((w) => w[side] === o); ok(!same.length || same.some((w) => (en ? w.enth !== it.w.enth : w.rom !== it.w.rom)), `${it.id} v${v}: ${o} sounds the same`); }
}
{ const g_ = (th) => Quiz.items.get("th.w." + th), pair = [["รถ", "รส"], ["นี่", "หนี้"]].map((p) => p.map(g_)).filter((p) => p.every(Boolean)); ok(pair.length, "homophones to test"); for (const p of pair) for (let i = 0; i < 20; i++) { const m = Quiz.match([...p, ...Quiz.shuffle([...Quiz.items.values()].filter((x) => x.kind === "word" && x.id.startsWith("th."))).slice(0, 8)]); ok(!m || p.filter((x) => m.pairs.some((y) => y.id === x.id)).length < 2, "homophones in one match round"); } }
/* Whole lines, typed or heard: the right one passes, another one does not. */
for (const t of THEMES) for (const l of t.talk) {
  const rom = l.th.map((w) => DICT.WORDS.get(w).rom).join(" "), other = t.talk.find((o) => o.en !== l.en && Math.abs(o.th.length - l.th.length) < 3);
  ok(Quiz.close(l.th.join(""), l, TH) === 1 && Quiz.close(rom, l, TH) === 1 && Quiz.close(rom.normalize("NFD").replace(/[\u0300-\u036f-]/g, ""), l, TH) === 1 && Quiz.close(l.en, l, EN) === 1, "line accepted: " + l.en);
  if (other) ok(Quiz.close(other.th.join(""), l, TH) < 0.8, `${other.en} taken for ${l.en}`);
}
/* Every conversation has its listening question, with three different answers. */
for (const course of ["th", "en"]) for (const t of THEMES) [t.talk, ...(t.more || [])].forEach((_, i) => { const x = globalThis.LISTENQ[course].get(t.id + "." + i); ok(x && x.q && new Set(x.a).size === 3 && x.a.every(Boolean), `listening question ${course} ${t.id}.${i}`); });
/* Word stress: one strong syllable, and it can be asked. */
for (const [w, s] of Object.entries(globalThis.STRESS)) ok(/^0*10*$/.test(s) && s.length > 1, "stress " + w + " " + s);
{ const it = Quiz.items.get("en.w.กล้วย"), q = it && Quiz.question(it, true, 6); ok(q && q.beat && q.answer === "010" && q.options.length === 3, "banana is ba-NA-na"); }
/* Numbers. */
for (const [n, th, en] of [[11, "สิบเอ็ด", "eleven"], [21, "ยี่สิบเอ็ด", "twenty-one"], [100, "หนึ่งร้อย", "one hundred"], [101, "หนึ่งร้อยหนึ่ง", "one hundred one"], [350, "สามร้อยห้าสิบ", "three hundred fifty"], [12500, "หนึ่งหมื่นสองพันห้าร้อย", "twelve thousand five hundred"]]) ok(TH.number(n).say === th && EN.number(n).say === en, `number ${n}: ${TH.number(n).say} / ${EN.number(n).say}`);
for (let i = 0; i < 40; i++) for (const course of ["th", "en"]) for (const audio of [true, false]) for (const q of Quiz.numbers(course, audio)) ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer) && (q.big || q.hear) && !/undefined|NaN/.test(JSON.stringify(q)), "numbers " + JSON.stringify(q.options));
/* Either meaning is accepted: "house" or "home". */
{ const q = Quiz.question(Quiz.items.get("en.w.บ้าน"), false, 3); ok(["house", "home", "house / home"].every((x) => Quiz.correct(q, x)) && !Quiz.correct(q, "horse / zzz"), "either meaning"); }
/* Tone gym: each word's marked tone matches what the Thai spelling rules give. */
for (const set of globalThis.TONE_SETS) {
  ok(new Set(set.map((x) => Thai.romTone(x[1]))).size === set.length, "tone set has different tones: " + set.map((x) => x[0]));
  for (const [th, rom] of set) { const a = Thai.analyze(th); ok(a && a.tone === Thai.romTone(rom), `tone gym ${th} ${rom} (${a && a.tone})`); }
}
for (const course of ["th", "en"]) for (const s of PATH[course].filter((x) => !x.abc)) for (const l of s.lessons) {
  ok(l.kind !== "story", `${course} ${l.id}: reading belongs in the alphabet area`);
  ok(!l.items.some((x) => ["cons", "vowel", "mark", "read", "alpha"].includes(x.kind) || x.rules), `${course} ${l.id}: script lesson on the word path`);
}
for (const it of Quiz.items.values()) if (it.kind === "word") ok(it.reading, it.w.th + " has no romanization");
/* Progress is kept under these names, so they stay although their sections have changed since. */
for (const c of ["th", "en"]) { const ids = new Set(PATH[c].flatMap((s) => s.lessons.map((l) => l.id))); for (const id of ["small2-w0-check1", "school-w0-mix1", "work-w1-check1", "phone-w0-fill1", "society-w0-build1", "rev-small2-w0-mix1", "rev-hobbies-w0-check1", "check-A1", "check-A2", "check-B1"]) ok(ids.has(id), `${c}: ${id} is still there`); }
/* What was added after people had begun is marked, so that nobody is called back to it. */
for (const c of ["th", "en"]) for (const s of PATH[c]) for (const l of s.lessons) if (l.kind === "train" || (/^(signs1|about1|trip2|past2|course4|mind4|world4)-[wsx]\d/.test(l.id) && PATH.core(l))) ok(l.fresh, `${c}: ${l.id} is marked as new`);
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
