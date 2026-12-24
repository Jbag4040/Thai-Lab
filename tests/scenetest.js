/* Every lesson has its own drawn scene. */
"use strict";
require("../js/scenes.js");
const { Scenes } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
ok(Scenes.size === 128 && new Set(Scenes.list.map((s) => s.en)).size === 128 && new Set(Scenes.list.map((s) => s.th)).size === 128, "128 different pictures");
const seen = new Set();
for (let i = 0; i < Scenes.size * 4; i++) {
  const s = Scenes.slot(i);
  seen.add(s.scene + "." + s.time);
  const art = Scenes.art(i);
  ok(!/NaN|undefined|\[object/.test(art), "bad value in " + Scenes.list[s.scene].en);
}
/* Banners use still pictures; the moving ones stop for people who ask for less motion. */
ok(!Scenes.art(0, true).includes("@keyframes") && Scenes.art(0).includes("prefers-reduced-motion"), "still pictures do not move, and moving ones can be stopped");
ok(Scenes.get(0, "th", true).url !== Scenes.get(0, "th").url && Scenes.get(0, "th", true).caption === Scenes.get(0, "th").caption, "still and moving versions show the same scene");
ok(seen.size === Scenes.size * 4, "no picture repeats in " + Scenes.size * 4 + " lessons");
ok(new Set(Array.from({ length: Scenes.size }, (_, i) => Scenes.slot(i).scene)).size === Scenes.size, "every picture is used before any comes round again");
ok(Array.from({ length: Scenes.size }, (_, i) => Scenes.slot(i).scene).some((s, i) => s !== i), "the order is shuffled");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
