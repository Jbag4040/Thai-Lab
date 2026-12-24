/* Every lesson has its own drawn scene. */
"use strict";
require("../js/scenes.js");
const { Scenes } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
ok(Scenes.size === 64 && new Set(Scenes.list.map((s) => s.en)).size === 64, "64 different pictures");
const seen = new Set();
for (let i = 0; i < Scenes.size * 4; i++) {
  const s = Scenes.slot(i);
  seen.add(s.scene + "." + s.time);
  const art = Scenes.art(i);
  ok(!/NaN|undefined|\[object/.test(art), "bad value in " + Scenes.list[s.scene].en);
}
ok(seen.size === Scenes.size * 4, "no picture repeats in " + Scenes.size * 4 + " lessons");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
