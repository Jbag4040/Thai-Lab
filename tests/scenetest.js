/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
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
ok(seen.size === Scenes.size * 4, "no picture repeats in " + Scenes.size * 4 + " lessons");
ok(Scenes.art(Scenes.size * 8 + 5).length > 500, "longer paths start the pictures again");
ok(new Set(Array.from({ length: Scenes.size }, (_, i) => Scenes.slot(i).scene)).size === Scenes.size, "every picture is used before any comes round again");
ok(Array.from({ length: Scenes.size }, (_, i) => Scenes.slot(i).scene).some((s, i) => s !== i), "the order is shuffled");
/* Dark is the only look: nothing may follow the device's light setting. */
const fs = require("fs"), file = (f) => fs.readFileSync(require("path").join(__dirname, "..", f), "utf8");
ok(!/prefers-color-scheme/.test(file("css/styles.css") + file("index.html")) && /color-scheme:dark/.test(file("css/styles.css")), "dark only");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
