/* The measurements behind the sound drills (js/phones.js), over the course's own voices: is the puff of air there, does the
 * long word last longer, is there a hiss at the end? Needs ffmpeg to open the clips; without it only the made-up sounds
 * are tried. Run: node tests/phonetest.js   (node tests/phonetest.js 1 prints every pair) */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path"), cp = require("child_process"), { DRILLS, Phones, VoiceKey } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };
const RATE = 24000, sec = (s) => Math.round(s * RATE);
/* A made-up voice: a buzz at 140 Hz with overtones. And noise, for air. */
const voice = (s, a = 0.3) => Float32Array.from({ length: sec(s) }, (_, i) => a * [1, 2, 3, 4, 5].reduce((v, k) => v + Math.sin(2 * Math.PI * 140 * k * i / RATE) / (k * 2), 0));
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
const noise = (s, a) => { let last = 0; return Float32Array.from({ length: sec(s) }, () => { const v = rnd(), d = v - last; last = v; return d * a; }); };
const join = (...p) => { const out = new Float32Array(p.reduce((a, b) => a + b.length, 0)); let at = 0; for (const x of p) { out.set(x, at); at += x.length; } for (let i = 0; i < out.length; i++) out[i] += rnd() * 0.0004; return out; };
const still = (s) => new Float32Array(sec(s));
const puff = Phones.air(join(still(0.3), noise(0.08, 0.05), voice(0.4), still(0.3)), RATE), plain = Phones.air(join(still(0.3), noise(0.008, 0.05), voice(0.4), still(0.3)), RATE);
ok(puff > 60 && puff < 105, `80 ms of air measured as ${puff}`); ok(plain < 25, `8 ms of air measured as ${plain}`);
const h = Phones.held(join(still(0.2), voice(0.5), still(0.4)), RATE); ok(Math.abs(h - 500) < 45, `half a second of voice measured as ${h}`);
const s1 = Phones.hiss(join(still(0.2), voice(0.3), noise(0.2, 0.05), still(0.4)), RATE), s0 = Phones.hiss(join(still(0.2), voice(0.3), still(0.4)), RATE);
ok(s1 > 150 && s0 < 40, `hiss after the voice: ${s1} and ${s0}`);
ok(Phones.buzz(join(still(0.2), voice(1), still(0.4)), RATE) > 0.8 && Phones.buzz(join(still(0.2), noise(1, 0.05), still(0.4)), RATE) < 0.2, "voice buzzes, breath does not");
ok(Phones.air(join(still(1)), RATE) === null && Phones.held(join(still(1)), RATE) === null, "silence is not measured");
let tool = true; try { cp.execFileSync("ffmpeg", ["-version"], { stdio: "ignore" }); } catch (e) { tool = false; }
if (tool) {
  const clip = (side, it, who) => { for (const v of who ? [who] : ["f", "m"]) { const f = path.join(__dirname, "../audio", side, v, VoiceKey.key(it.say) + ".mp3"); if (fs.existsSync(f)) { const b = cp.execFileSync("ffmpeg", ["-loglevel", "error", "-i", f, "-f", "f32le", "-ar", String(RATE), "-ac", "1", "-"], { maxBuffer: 1e8 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); } } return null; };
  const share = (name, list, least) => { const good = list.filter((x) => x[0]).length; if (process.argv[2]) console.log(name, `${good}/${list.length}`, list.map((x) => x[1]).join("  ")); ok(good / list.length >= least, `${name}: right for ${good} of ${list.length}`); };
  for (const side of ["th", "en"]) {
    const D = DRILLS[side];
    share(side + " air", ["f", "m"].flatMap((w) => D.air.flatMap((p) => [[p.no, false], [p.yes, true]].map(([it, want]) => { const x = clip(side, it, w); if (!x) return null; const v = Phones.air(x, RATE, it.lead); return [(v >= D.puff) === want, `${it.say}:${v}`]; }))).filter(Boolean), 0.85);
    share(side + " long", ["f", "m"].flatMap((w) => D.long.map((p) => { const a = clip(side, p.short, w), b = clip(side, p.long, w); if (!a || !b) return null; const r = Phones.held(b, RATE) / Phones.held(a, RATE); return [r >= D.ratio, `${p.short.say}/${p.long.say}:${r.toFixed(2)}`]; })).filter(Boolean), 0.75);
    if (D.hiss) share(side + " hiss", D.hiss.flatMap((p) => [[p.yes, true], [p.no, false]].map(([it, want]) => { const v = Phones.hiss(clip(side, it), RATE); return [(v > 115) === want, `${it.say}:${v}`]; })), 0.9);
  }
}
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
