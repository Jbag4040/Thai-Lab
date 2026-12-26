/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Loud enough to hear, never distorted; and a normal voice at arm's length is heard, not only a loud one. */
"use strict";
const store = {}; globalThis.localStorage = { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } };
require("../js/thai.js"); require("../js/tones.js"); require("../js/sound.js");
const { Sound, Tones } = globalThis, RATE = 24000, db = (x) => 20 * Math.log10(x);
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
let r = 5; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647) * 2 - 1;
/* A made-up voice: 0.4 s of a falling tone with overtones, between silences, in a room with a little noise. */
function voice(loud, room, hz = 200) {
  const x = new Float32Array(RATE * 1.4); let ph = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / RATE - 0.5; x[i] = rnd() * room * 1.73;
    if (t > 0 && t < 0.5) { ph += 2 * Math.PI * hz * (1 - 0.25 * t) / RATE; const e = Math.min(1, t / 0.03, (0.5 - t) / 0.03); for (let k = 1; k < 7; k++) x[i] += e * loud * Math.sin(k * ph) / k; }
  }
  return x;
}
for (const loud of [0.003, 0.02, 0.1, 0.4]) for (const volume of [30, 50, 100, 150]) {
  const y = Sound.level(voice(loud, 0.0001), RATE, volume), at = db(Sound.speechLevel(y, RATE)), top = y.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  ok(top <= 0.96 && Math.abs(at - Sound.target(volume)) < 2.5, `voice ${loud} at ${volume}%: ${at.toFixed(1)} dB, wanted ${Sound.target(volume).toFixed(1)}, peak ${top.toFixed(2)}`);
}
ok(Sound.level(voice(0.1, 0), RATE, 0).every((v) => v === 0) && Sound.level(new Float32Array(5000), RATE, 100).every((v) => v === 0), "0% and silence stay silent");
/* From a close microphone (0.1) to a soft voice across a desk (0.0015). The old fixed limit was 0.008. */
for (const loud of [0.1, 0.02, 0.006, 0.003, 0.0015]) {
  const heard = Tones.voiced(Tones.track(voice(loud, loud / 40), RATE));
  ok(heard.length > 38 && Math.abs(Tones.median(heard.map((p) => p[1])) - 188) < 8, `voice at ${loud}: ${heard.length} readings`);
}
for (const room of [0.0005, 0.003, 0.02]) ok(Tones.voiced(Tones.track(voice(0, room), RATE, 2.5)).length < 6, "noise is not taken for a voice: " + room);
ok(Tones.gate(Array(20).fill(0.004)) === 0.008 && Tones.gate([...Array(20).fill(0.0003), ...Array(10).fill(0.006)]) < 0.001, "the limit follows the room");
Sound.set("voice", 70); ok(JSON.parse(store["thailab.sound"]).voice === 70, "kept");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
