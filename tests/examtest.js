/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exams: as many parts and questions as the exams they are modeled on, every question answerable, and
 * marks that turn into the right result. Run: node tests/examtest.js */
"use strict";
const fs = require("fs"), path = require("path");
require("./load.js");
require("../js/scenes.js");
const { Exams: E, Langs, Scenes, VoiceKey, TSync, I18N } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };

/* Questions in each part, as published for LanguageCert A1, Cambridge A2 Key, B1 Preliminary and B2 First. */
const SHAPE = {
  A1: { L: [20, 7, 7, 6, 6], RW: [80, 6, 5, 7, 8, 1, 1], S: [6, 5, 3, 2, 3] },
  A2: { RW: [60, 6, 7, 5, 6, 6, 1, 1], L: [30, 5, 5, 5, 5, 5], S: [10, 4, 5] },
  B1: { R: [45, 5, 5, 5, 5, 6, 6], W: [45, 1, 1], L: [30, 7, 6, 6, 6], S: [12, 4, 1, 3, 3] },
  B2: { R: [75, 8, 8, 8, 6, 6, 6, 10], W: [80, 1, 1], L: [40, 8, 10, 5, 7], S: [14, 4, 2, 3, 3] },
};
const TOTAL = { A1: { l: 26, r: 26 }, A2: { l: 25, r: 30 }, B1: { l: 25, r: 32 }, B2: { l: 30, r: 42, u: 28 } };
const scenes = new Set(Scenes.list.map((s) => s.en));
for (const side of E.SIDES) for (const level of E.LEVELS) {
  const e = E.get(side, level), L = Langs.get(side), at = `${side} ${level}`;
  ok(e, at + " exists"); if (!e) continue;
  ok(JSON.stringify(Object.fromEntries(e.papers.map((p) => [p.id, [p.min, ...p.parts.map((x) => x.qs.length)]]))) === JSON.stringify(SHAPE[level]), at + " has the parts of the real exam");
  const sum = {};
  for (const p of e.papers) {
    const right = {}, wrong = {};
    E.each(p, (q, id, part) => {
      const here = `${at} ${p.id} ${id}`, texts = [q.q, ...q.text, ...q.opts, ...q.points, ...q.tasks, ...(q.model ? [q.model] : [])];
      ok(texts.every((x) => x.t) && part.how.t && part.how.m, here + " has all its texts");
      ok(L.script.test(part.how.t) && !L.script.test(part.how.m.replace(/\b[A-I]\b|OR/g, "")), here + " instructions in both languages");
      ok(q.rec.concat(part.rec).every((r) => r.who && r.t && r.m && r.say.length && L.script.test(r.t)), here + " recordings name a voice and are in the exam's language");
      ok(q.pics.every((x) => scenes.has(x)), here + " pictures exist: " + q.pics.filter((x) => !scenes.has(x)));
      if (part.type === "mc") { ok(q.opts.length === (["R"].includes(p.id) && (level === "B2" || [2, 4].includes(+id[0])) ? 4 : 3), here + " has the usual number of choices: " + q.opts.length); ok(new Set(q.opts.map((o) => o.t)).size === q.opts.length, here + " choices differ"); right[id] = 0; wrong[id] = 1; }
      if (part.type === "match") { ok(part.bank[q.answer], here + " points to an entry of the list"); right[id] = q.answer; wrong[id] = (q.answer + 1) % part.bank.length; }
      if (part.type === "gap") { ok(q.accept.length && q.accept.every((a) => E.mark(q, part, " " + a.toUpperCase() + ". ", L).got === 1), here + " accepts its own answers"); right[id] = q.accept[0]; wrong[id] = "zzz"; }
      if (part.type === "trans") { ok(q.key && q.accept.every((a) => a.length === 2 && a.join(" ").toLowerCase().includes(q.key.toLowerCase())), here + " uses the word given"); right[id] = q.accept[0].join(" "); wrong[id] = "zzz"; ok(E.mark(q, part, q.accept[0][0] + " zzz", L).got === 1, here + " half right gets half"); }
      const hole = q.q.t.match(/^\((\d+)\)$/);
      if (hole) ok(part.text.some((x) => new RegExp(`\\(${hole[1]}( [^)]+)?\\)`).test(x.t)), here + " has its gap in the text");
      if (part.type === "write") { const words = L.split(q.model.t).filter((x) => !x.sep).length; ok(q.model.m && words >= part.words * 0.9, `${here} model answer is long enough: ${words} of ${part.words}`); }
      if (part.type === "say") ok(q.model && q.model.m && q.time && q.time[1] >= 15, here + " has a model answer and a time");
    });
    for (const [k, v] of Object.entries(E.score(p, right, L))) { ok(v.got === v.of, `${at} ${p.id} ${k}: right answers get full marks`); sum[k] = (sum[k] || 0) + v.of; }
    for (const v of Object.values(E.score(p, wrong, L))) ok(v.got === 0, `${at} ${p.id}: wrong answers get nothing`);
    for (const v of Object.values(E.score(p, {}, L))) ok(v.got === 0, `${at} ${p.id}: an empty paper gets nothing`);
    /* Both plays and the pauses fit into the time of the paper. */
    if (p.id === "L") {
      const secs = (r) => r.say.reduce((a, s) => { const f = path.join(__dirname, "../audio", side, r.who, VoiceKey.key(s) + ".mp3"); return a + (fs.existsSync(f) ? fs.statSync(f).size / 5000 : 0); }, 0.6);
      const tape = p.parts.reduce((a, x) => a + (x.rec.length ? 7 + 2 * x.rec.reduce((b, r) => b + secs(r), 0) : x.qs.reduce((b, q) => b + 7 + 2 * q.rec.reduce((c, r) => c + secs(r), 0), 0)), 0) / 60;
      ok(tape < p.min * 0.85, `${at} recordings take ${tape.toFixed(1)} of ${p.min} minutes`);
      if (process.argv[2]) console.log(at, "tape", tape.toFixed(1), "of", p.min);
    }
  }
  ok(Object.entries(TOTAL[level]).every(([k, v]) => sum[k] === v), `${at} marks: ${JSON.stringify(sum)}`);
  ok(Object.keys(E.PASS[level]).every((k) => e.papers.some((p) => E.skillsOf(p).includes(k))), at + " has every skill");
}

/* Marks to points to a result. */
for (const l of E.LEVELS) for (const [k, p] of Object.entries(E.PASS[l])) {
  const of = (TOTAL[l] || {})[k] || 60, need = Math.round(p * of);
  ok(E.points(l, k, need / of) >= 60 && E.points(l, k, (need - 1) / of) < 60, `${l} ${k}: ${need} of ${of} is the pass mark`);
  ok(E.points(l, k, 0) === 0 && E.points(l, k, 1) === 100, `${l} ${k} goes from 0 to 100`);
}
ok(!E.result("A2", { l: [80, 1] }).all && !E.result("A2", undefined).all, "no result before every paper is done");
const r = E.result("A2", { l: [80, 1], r: [70, 2], w: [40, 5], s: [54, 3] });
ok(r.all && r.total === 61 && r.grade === "pass" && r.at === 5, "a strong paper makes up for a weak one");
ok(E.judged("w", [3, 3, 3]) === 0.6 && Math.abs(E.judged("s", [3, 3, 3, 3]) - 0.6) < 1e-9 && E.judged("s", [5, 5, 5, 5, 5]) === 1, "criteria to a share");
ok(JSON.stringify(E.order(4, "x")) === JSON.stringify(E.order(4, "x")) && E.order(4, "x").slice().sort().join() === "0,1,2,3", "options keep their order for a seed");
ok(new Set(Array.from({ length: 60 }, (_, i) => E.order(3, i).join())).size === 6, "and every order comes up");
ok(new Set(Array.from({ length: 60 }, (_, i) => E.order(3, i)[0])).size === 3, "the right one is not always first");
/* Typed answers. */
const th = Langs.get("th"), en = Langs.get("en"), gap = { type: "gap", marks: 1 }, yes = (a, given, L) => E.mark({ accept: a }, gap, given, L).got === 1;
ok(yes(["6:30"], "6.30", en) && yes(["630"], "6:30", en) && yes(["bananas"], " Bananas ", en) && !yes(["bananas"], "banana", en), "typed English");
ok(yes(["club"], "a club", en) && yes(["club"], "The club", en) && !yes(["club"], "", en) && !yes(["club"], "the", en), "a small word in front does no harm");
ok(yes(["6"], "๖", th) && yes(["ดอกไม้"], "ดอก ไม้", th) && yes(["เท้า"], "tháao", th) && yes(["เท้า"], "thao", th) && !yes(["เท้า"], "mue", th), "typed Thai, in letters, digits or romanization");
/* Beginners in Thai can take listening and speaking before they read the script. */
for (const l of ["A1", "A2"]) for (const p of E.get("th", l).papers) for (const part of p.parts) if (["l", "s"].includes(part.skill)) for (const x of [...part.bank, ...part.rec, ...part.qs.flatMap((q) => [q.q, ...q.opts, ...q.rec, ...(q.model ? [q.model] : [])])]) if (th.script.test(x.t)) ok(E.reading(x.t, th), `${l}: no reading for ${x.t}`);
/* Kept with the progress. */
const m = TSync.mergeState({ xp: 1, exams: { "th.A1": { l: [50, 1], r: [70, 1] } } }, { xp: 1, exams: { "th.A1": { l: [65, 2] }, "en.B2": { s: [30, 2] } } }, false);
ok(m.exams["th.A1"].l[0] === 65 && m.exams["th.A1"].r[0] === 70 && m.exams["en.B2"].s[0] === 30, "two devices: the best of each paper");
/* The same texts in both interfaces. */
const keys = (o) => Object.keys(o).sort().map((k) => (o[k] && typeof o[k] === "object" && !Array.isArray(o[k]) ? k + "{" + keys(o[k]) + "}" : k + (Array.isArray(o[k]) ? o[k].length : ""))).join();
ok(keys(I18N.th.ex) === keys(I18N.en.ex), "interface texts in both languages");
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
