/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Faults that were found and mended (audit of 26 December 2026), so that they stay mended. */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path"), { Quiz, TSync, Memory, Pack } = globalThis, read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

/* ── spoken answers ── */
const say = (lang, answer, heard) => Quiz.correct({ id: lang + ".w.x", type: "speak", answer }, heard);
for (const [l, want, heard] of [["en", "five", "5"], ["en", "twenty-one", "21"], ["en", "twenty-one", "twenty one"], ["en", "Wi-Fi", "wifi"], ["en", "yes", "Yes, please"], ["en", "house / home", "home"], ["th", "ห้า", "5"], ["th", "ห้า", "๕ ครับ"], ["th", "สิบ", "10"], ["th", "เรา", "เรา"], ["th", "ครู", "ครูครับ"]]) ok(say(l, want, heard), `${heard} counts for ${want}`);
for (const [l, want, heard] of [["en", "yes", "yesterday"], ["en", "father", "grandfather"], ["en", "five", "6"], ["en", "one", "21"], ["th", "เรา", "หัวเราะ"], ["th", "สาม", "สามี"], ["th", "ห้า", "6"], ["th", "ห้า", "15"]]) ok(!say(l, want, heard), `${heard} does not count for ${want}`);
ok(Quiz.close("50 บาท", { th: ["ห้า", "สิบ", "บาท"], en: "50 baht" }, globalThis.Langs.get("th")) === 1, "digits in a line");
const words = [...Quiz.items.values()].filter((it) => it.kind === "word");
for (const it of words) ok(Quiz.correct({ id: it.id, type: "speak", answer: it.spoken }, it.spoken.split(" / ")[0]), it.id + " said right is right");

/* ── one right answer in every question ── */
const by = new Map(); for (const id of ["th", "en"]) for (const side of ["front", "back"]) for (const w of Quiz.cards(globalThis.Langs.get(id))) { const k = id + side + w[side]; if (!by.has(k)) by.set(k, []); by.get(k).push(w); }
for (const it of words) for (const v of [0, 1, 2]) {
  const q = Quiz.question(it, true, v), l = it.id.slice(0, 2), side = q.answer === it.back ? "back" : "front";
  ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer), it.id + " has four choices");
  for (const o of q.options) if (o !== q.answer) ok(!(by.get(l + side + o) || []).every((w) => Quiz.alike(w, it)), `${it.id}: ${o} would be right too`);
}
ok(Quiz.alike({ front: "a", back: "this" }, { front: "b", back: "this (thing)" }) && !Quiz.alike({ front: "a", back: "I (male)" }, { front: "b", back: "I (female)" }), "notes in brackets tell words apart");

/* ── two devices ── */
const d = Memory.day(), right = [20, 5, d, d + 18, 6, 0], miss = Memory.answer("x", right, Memory.AGAIN);
ok(Memory.pick(miss, right) === miss && Memory.pick(right, miss) === miss, "a miss is not undone by a sync on the same day");
const start = () => TSync.points({ xp: 300, best: {}, mem: {} }), a = start(), b = start();
TSync.earn(a, "phone", 100); TSync.earn(b, "laptop", 50);
const both = TSync.mergeState(a, b, false);
ok(both.xp === 450 && TSync.mergeState(b, a, true).xp === 450 && TSync.mergeState(both, a, false).xp === 450 && TSync.mergeState(both, both, false).xp === 450, "points from two devices add up, once");
ok(TSync.mergeState(both, { xp: 470, by: both.by }, false).xp === 470, "points added by an older version count");
const visitor = { xp: 40, savedAt: 5, best: { "th.a": { pct: 90, at: 1 } } }, joined = TSync.mergeState(both, TSync.guest(visitor, both), false);
ok(joined.xp === 490 && joined.best["th.a"] && TSync.mergeState(joined, TSync.guest(visitor, joined), false).xp === 490, "points from before signing in are added, once");

/* ── erased means erased ── */
const old = Object.assign(start(), { savedAt: 10, best: { "th.a": { pct: 90, at: 1 } } }), empty = { xp: 0, best: {}, mem: {}, erased: 20 };
for (const m of [TSync.mergeState(old, empty, true), TSync.mergeState(empty, old, false)]) ok(m.xp === 0 && !Object.keys(m.best).length && m.erased === 20, "progress from before does not come back");
const after = TSync.points(Object.assign({}, empty)); TSync.earn(after, "phone", 10);
ok(TSync.mergeState(after, empty, true).xp === 10, "what is done afterwards stays");
ok(TSync.mergeState(after, TSync.guest(visitor, after), false).xp === 50, "a visitor's progress can still be added");
{ const back = Pack.open(JSON.parse(JSON.stringify(Pack.close(Object.assign({ log: {}, settings: {} }, after))))); ok(back.erased === 20 && back.xp === 10 && back.by.phone === 10, "both travel through the account"); }

/* ── in the code of the screens, which have no tests of their own ── */
const app = read("js/app.js"), studio = read("js/studio.js"), sw = read("sw.js");
ok(/b\.disabled = false;\s*\n\s*if \(Tones\.voiced\(mine\.list\)\.length > 7\)/.test(studio), "the record button works again after a quiet try");
ok(/record\(q, ok, g\.near, helped\);\s*\n\s*else logDay[^\n]*\n\s*keep\(\);/.test(app) && /if \(document\.hidden && run && !run\.over\) save\(\)/.test(app), "every answer is kept at once");
ok((app.match(/\bhush\(\);/g) || []).length >= 3, "leaving a question or a page ends the listening");
ok(/keepPage/.test(sw) && !/shell-4/.test(sw), "a page is kept with all of its files");

(async () => {
  const { Counter, buildPrompt } = await import("../worker/src/worker.js");
  for (const user of ["jon", "constructor", "__proto__", "tostring"]) {
    const box = new Map(), c = new Counter({ storage: { get: async (k) => structuredClone(box.get(k)), put: async (k, v) => { box.set(k, structuredClone(v)); } } });
    let let_ = 0;
    for (let i = 0; i < 80; i++) let_ += (await (await c.fetch(new Request("https://count/", { method: "POST", body: JSON.stringify({ user, perUser: 60, total: 400 }) }))).json()).ok ? 1 : 0;
    ok(let_ === 60, `${user}: ${let_} of 60 requests a day`);
  }
  ok(!buildPrompt({ mode: "chat", course: "th", scene: "constructor" }), "only scenes that exist");
  console.log(`${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
