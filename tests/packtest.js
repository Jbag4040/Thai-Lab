/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The shorter form of the progress sent to the account server: nothing is lost, both finished courses fit, and
 * progress from any version is put on the review schedule. */
"use strict";
require("./load.js");
const assert = require("assert"), { PATH, Memory, Pack, TSync } = globalThis;
const KEEP = new Set(["word", "cons", "vowel", "mark", "read", "alpha"]), today = Memory.day(), full = { xp: 91234, streak: 400, best: {}, mem: {}, log: {}, talks: { "th.food.0": [3, 75] }, part: {}, saved: { "th.w.ข้าว": 1 }, settings: { goal: 40 }, certs: {} };
for (const c of ["th", "en"]) for (const l of PATH[c].flatMap((s) => s.lessons)) full.best[c + "." + l.id] = { pct: 60 + (l.id.length * 7) % 41, at: (today - 200) * 864e5 };
let i = 0;
for (const it of PATH.items.values()) if (KEEP.has(it.kind) || it.review || i % 9 === 0) { i++; full.mem[it.id] = [[0.4, 3.2, 47.1, 365][i % 4], 1 + (i % 90) / 10, today - (i % 200), today - (i % 200) + (i % 366), i % 12, i % 7]; }
for (let d = 0; d < 400; d++) full.log[new Date(Date.UTC(2026, 0, 1) + d * 864e5).toISOString().slice(0, 10)] = [d % 300, d % 250, d % 200];
/* Every letter written on the screen in both alphabets, every drill and every writing test. */
for (const c of ["th", "en"]) { for (const s of SHEETS[c].sets) { full.talks[`${c}.write.${s.id}`] = [12, 90]; for (const f of s.items.flatMap((x) => SHEETS[c].info(x).forms)) full.talks[`${c}.pen.${f}`] = [3, 0]; } for (const id of "chant mouth vowels spell ladder tones buzz ends cluster twins air long rush twist walk".split(" ")) full.talks[`${c}.drill.${id}`] = [40, 100]; }
const sent = Pack.close(full), size = Buffer.byteLength(JSON.stringify(sent)), before = Buffer.byteLength(JSON.stringify(full));
assert(!sent.best && !sent.mem && !sent.log, "older versions must not see text where they expect a list");
assert.deepStrictEqual(Pack.open(JSON.parse(JSON.stringify(sent))), full);
assert(size < 118000, "both finished courses take " + size);
if (process.argv[2]) console.log("bytes for the account:", size);
assert.strictEqual(new Set([...PATH.items.keys()].map(Pack.code)).size, PATH.items.size, "two items with one short name");
assert.deepStrictEqual(Pack.open({ xp: 3, best: { "th.a": { pct: 1 } } }), { xp: 3, best: { "th.a": { pct: 1 } } }); /* from before */
assert.strictEqual(Pack.open(null), null);
assert.deepStrictEqual(Pack.open(Pack.close({ xp: 1 })), { xp: 1, best: {}, mem: {}, log: {} });
/* Something from a newer version comes back out as it went in, and is not lost on the way through an older one. */
{ const q = { v: 2, best: "zzzzz4567", mem: "yyyyy456789ABC", log: "" }, s = Pack.open({ xp: 1, q }), again = Pack.close(TSync.mergeState({ best: {}, mem: {}, log: {} }, s)); assert.strictEqual(Pack.close(Pack.open(again)).q.best, again.q.best); assert(again.q.best.length === 9 && again.q.mem.length === 14, "unknown records are carried along"); }
/* The form used until December 2026 (base 36 under `p`) is still read. */
{ const p = { v: 1, best: "", mem: "", log: "3aq03c00a009" }, old = (id) => { let a = 0x811c9dc5, b = 0x9e3779b9; for (const ch of id) { const c = ch.charCodeAt(0); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ c, 0x5bd1e995) >>> 0; } return (((a ^ (b >>> 7)) >>> 0) % 2176782336).toString(36).padStart(6, "0"); };
  for (const c of ["th", "en"]) for (const l of PATH[c].flatMap((x) => x.lessons)) p.best += old(c + "." + l.id) + "2b" + "0rs" + "0";
  for (const x of PATH.items.keys()) p.mem += old(x) + "00w" + "1e" + "0rs" + "05" + "3" + "1";
  const s = Pack.open({ xp: 5, p });
  assert.strictEqual(Object.keys(s.mem).length, PATH.items.size); assert.deepStrictEqual(s.mem["th.w.ข้าว"], [3.2, 5, 21000, 21005, 3, 1]); assert.deepStrictEqual(s.best["th.hello-w0"], { pct: 83, at: 21000 * 864e5 }); assert(!s.p && Object.keys(s.log).length === 1 && !s.kept, "older form read in full"); }
/* An older version merges the packed text without reading it and adds its own lists: nothing is lost. */
{ const old = TSync.mergeState({ best: { "th.hello-w1": { pct: 90, at: 0 } }, mem: {}, log: {}, seeded: 1 }, Pack.close({ best: { "th.hello-w0": { pct: 80, at: 0 } }, mem: { "th.w.ข้าว": [3, 5, today, today + 3, 1, 0] } }), true), s = Pack.open(old); assert(s.best["th.hello-w0"] && s.best["th.hello-w1"] && s.mem["th.w.ข้าว"]); }
{ const all = ["th", "en"].flatMap((c) => PATH[c].flatMap((x) => x.lessons.map((l) => c + "." + l.id))); assert.strictEqual(new Set(all.map(Pack.code)).size, all.length, "two lessons with one short name"); }
/* Two devices through the server and back: the later answer wins, and a word that was only assumed known never does. */
const id = "th.w.ข้าว", real = { best: {}, mem: { [id]: [9, 5, today - 3, today + 6, 3, 0] } }, assumed = { best: {}, mem: { [id]: Memory.seed(id, 4, today, today - 90) } };
for (const [a, b] of [[real, assumed], [assumed, real]]) assert.deepStrictEqual(TSync.mergeState(a, Pack.open(Pack.close(b)), true).mem[id], real.mem[id]);
assert.deepStrictEqual(TSync.mergeState({ talks: { a: [1, 80] } }, { talks: { a: [3, 20], b: [1, 0] } }).talks, { a: [3, 80], b: [1, 0] });
console.log(`pack ok: ${Math.round(before / 1024)} KB becomes ${Math.round(size / 1024)} KB`);
