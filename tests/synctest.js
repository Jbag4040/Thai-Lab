/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
"use strict";
require("../js/sync.js");
const assert = require("assert");
const { mergeState } = globalThis.TSync;
const a = { xp: 10, streak: 2, lastDay: "2026-01-02", best: { u: { pct: 50 } }, weak: { x: { last: 5, misses: 3 } }, settings: { rom: true } };
const b = { xp: 7, streak: 9, lastDay: "2026-01-01", best: { u: { pct: 90 }, v: { pct: 10 } }, weak: { x: { last: 8, misses: 1 } }, settings: { rom: false } };
const m = mergeState(a, b, false);
assert.strictEqual(m.xp, 10); assert.strictEqual(m.streak, 2); assert.strictEqual(m.best.u.pct, 90); assert.strictEqual(m.best.v.pct, 10);
assert.deepStrictEqual(m.weak.x, { last: 8, misses: 3 }); assert.strictEqual(m.settings.rom, true);
assert.deepStrictEqual(mergeState(m, m, true), m);
assert.strictEqual(mergeState(a, null), a);
console.log("sync ok");
