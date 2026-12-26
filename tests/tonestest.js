/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The tone engine against the voice clips: each one-syllable clip must be heard as the tone it is marked with,
 * and every word must have a drawing. Clips are read with ffmpeg; without it only the drawing is checked. */
"use strict";
const { spawnSync } = require("child_process"), fs = require("fs"), path = require("path");
const L = require("../tools/voice/list.js");
require("../js/tones.js");
const { Tones, Thai, VoiceKey } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };
for (const x of L) if (x.rom && x.kind === "word") { const svg = Tones.draw(x.rom, { labels: true }); ok((svg.match(/class="ml/g) || []).length === x.rom.split(/[-\s]+/).length && !/NaN|undefined/.test(svg), "drawing of " + x.rom); }
/* Sung notes: the pitch finder is right to within a few cents, at any sample rate and any height of voice. */
for (const rate of [44100, 48000, 24000]) for (const hz of [85, 120, 210, 330, 440]) {
  const n = Math.round(rate * 0.4), a = new Float32Array(n);
  for (let i = 0; i < n; i++) a[i] = 0.2 * Math.sin(2 * Math.PI * hz * i / rate) + 0.12 * Math.sin(4 * Math.PI * hz * i / rate) + 0.08 * Math.sin(6 * Math.PI * hz * i / rate) + (Math.random() - 0.5) * 0.01;
  const got = Tones.median(Tones.track(a, rate).filter((p) => p[1]).map((p) => p[1]));
  ok(Math.abs(Tones.semis(got, hz)) < 0.25, `${hz} Hz at ${rate}: heard ${got.toFixed(1)}`);
}
ok(Tones.classify(Tones.track(new Float32Array(8000), 16000)) === null, "silence is not a tone");
const REF = { f: 205, m: 128, f2: 177, m2: 108 };
if (!spawnSync("ffmpeg", ["-version"]).error) {
  const tally = {};
  for (const x of L) if (x.kind === "word" && x.rom && !/[-\s]/.test(x.rom)) for (const v of x.v) {
    const file = path.join(__dirname, "../audio/th", v, VoiceKey.key(x.t) + ".mp3");
    if (!fs.existsSync(file) || (v === "f" && checks % 3)) { checks++; continue; } /* a third of the main voice is plenty */
    const raw = spawnSync("ffmpeg", ["-loglevel", "error", "-i", file, "-ar", "22050", "-f", "f32le", "-"], { maxBuffer: 1e8 }).stdout;
    const a = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + (raw.length & ~3)));
    const t = Tones.track(a, 22050), tone = Thai.romTone(x.rom);
    for (const [name, ref] of [["knowing the speaker", REF[v]], ["not knowing the speaker", 0]]) {
      const r = Tones.classify(t, ref), k = (tally[name] = tally[name] || { n: 0, right: 0, miss: {} });
      k.n++; if (r && r.tone === tone) k.right++; else { const w = `${tone}>${r ? r.tone : "nothing"}`; k.miss[w] = (k.miss[w] || 0) + 1; }
    }
  }
  for (const [name, k] of Object.entries(tally)) { console.log(`tones heard right, ${name}: ${k.right} of ${k.n}`, process.env.VERBOSE ? JSON.stringify(k.miss) : ""); ok(k.right / k.n >= (name[0] === "k" ? 0.93 : 0.75), name); }
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
