/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The review schedule: every item comes back, gaps grow when it is remembered and shrink when it is not. */
"use strict";
require("../js/memory.js");
require("../js/sync.js");
const { Memory: M, TSync } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
/* Answered right every time it is due. */
let m = M.answer("a", null, M.GOOD, 100), day = 100, gaps = [];
ok(m[3] === 101 && M.strength(m) === 2, "a new word comes back the next day");
for (let i = 0; i < 7; i++) { gaps.push(m[3] - day); day = m[3]; ok(M.recall(m, day) >= 0.86 && M.recall(m, day) <= 1, "due near 90%: " + M.recall(m, day)); m = M.answer("a", m, M.GOOD, day); }
ok(gaps.every((x, i) => !i || x > gaps[i - 1] || x > 330), "gaps grow: " + gaps);
ok(gaps[3] >= 14 && gaps[6] <= 365, "sensible gaps: " + gaps);
ok(M.strength(m) === 4, "ends up strong");
/* A miss brings it back tomorrow and costs stability, not everything. */
const miss = M.answer("a", m, M.AGAIN, m[3]);
ok(miss[3] === m[3] + 1 && miss[0] < m[0] / 3 && miss[0] > 0.4 && miss[5] === 1 && miss[4] === 0, "miss: " + miss);
/* The same day proves nothing, unless it is a miss. */
const fresh = M.answer("b", null, M.GOOD, 100);
ok(M.answer("b", fresh, M.EASY, 100) === fresh, "right again the same day changes nothing");
ok(M.answer("b", fresh, M.AGAIN, 100)[0] < fresh[0], "a miss the same day counts");
/* Grades are in order; late but correct is worth more than early. */
const at = (g, d) => M.answer("c", [5, 5, 100, 105, 2, 0], g, d)[0];
ok(at(1, 105) < at(2, 105) && at(2, 105) < at(3, 105) && at(3, 105) < at(4, 105), "harder answers earn less");
ok(at(3, 115) > at(3, 105) && at(3, 105) > at(3, 101), "a longer gap survived earns more");
for (let i = 0; i < 3000; i++) { let r = null, d = 1; for (let k = 0; k < 12; k++) { r = M.answer("x" + i, r, 1 + Math.floor(Math.random() * 4), d); ok(M.valid(r) && r[3] > d && r[0] >= 0.4 && r[0] <= 365 && r[1] >= 1 && r[1] <= 10, "bounds " + r); d += Math.floor(Math.random() * 40); } }
/* The queue: weakest first, one course, nothing that left the course. */
const mem = { "th.w.a": [10, 5, 90, 100, 2, 0], "th.w.b": [1, 5, 90, 91, 1, 0], "th.w.c": [9, 5, 99, 120, 2, 0], "en.w.a": [1, 5, 1, 2, 1, 0], "th.w.gone": [1, 5, 1, 2, 1, 0], bad: "x" };
ok(M.due(mem, "th", (id) => id !== "th.w.gone", 100).join() === "th.w.b,th.w.a", "queue order");
ok(M.forecast(mem, "th", () => true, 7, 100).join() === "3,0,0,0,0,0,0", "forecast");
/* Older progress is taken over, and is spread out. */
const old = M.adopt({}, { "x:0": { sid: "th.w.x", reps: 3, last: Date.now(), due: Date.now() + 5 * 864e5, misses: 2 }, junk: null }, M.day());
ok(M.valid(old["th.w.x"]) && old["th.w.x"][3] >= M.day() + 4, "old misses adopted");
const spread = new Set(Array.from({ length: 200 }, (_, i) => M.seed("th.w." + i, 7, 100)[3])); ok(spread.size > 10 && Math.max(...spread) <= 115, "seeds are spread out");
/* Two devices. */
const merged = TSync.mergeState({ mem: { a: [1, 5, 10, 11, 1, 0], b: [4, 5, 20, 24, 2, 0] }, log: { d1: [10, 5, 4] } }, { mem: { a: [3, 5, 11, 14, 2, 0], c: [1, 5, 1, 2, 1, 0] }, log: { d1: [30, 9, 9], d2: [5, 1, 1] }, saved: ["ข้าว"] }, true);
ok(merged.mem.a[0] === 3 && merged.mem.b && merged.mem.c && merged.log.d1[0] === 30 && merged.log.d2, "merge");
/* Pacing: a steady learner is never buried, whatever the goal, and still finishes the course. */
for (const [goal, perDay, limit] of [[20, 5, 60], [40, 10, 90], [40, 15, 100], [80, 20, 130]]) {
  const mem = {}; let n = 0, most = 0, last = 0;
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let d = 0; d < 400; d++) {
    const due = Memory.due(Object.fromEntries(Object.entries(mem)), "x", () => true, d), p = Memory.pace(due.length, goal);
    most = Math.max(most, due.length);
    for (const id of due.slice(0, p.hold ? p.size * 2 : p.size)) mem[id] = Memory.answer(id, mem[id], rnd() < Memory.recall(mem[id], d) ? 3 : 1, d);
    if (!p.hold) for (let i = 0; i < perDay && n < 1150; i++) { mem["x.w" + n++] = Memory.answer("", null, 3, d); last = d; }
  }
  ok(most <= limit && (goal === 20 || n === 1150), `goal ${goal}: at most ${most} waiting, ${n} words by day ${last}`);
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
