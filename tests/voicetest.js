/* Every Thai text the app can speak has a voice clip, the clips and the list in js/data/voices.js agree, and the
 * spreadsheet for a voice actor (tools/voice/script.csv) names every file. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const L = require("../tools/voice/list.js");
require("../js/data/voices.js");
const { VOICES, VoiceKey } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };
const have = Object.fromEntries(Object.entries(VOICES).map(([v, s]) => [v, new Set(s.match(/.{10}/g))]));
const keys = new Set();
for (const x of L) {
  const k = VoiceKey.key(x.t);
  ok(k.length === 10 && !keys.has(k), "its own file name: " + x.t); keys.add(k);
  for (const v of x.v) ok(have[v] && have[v].has(k), `no ${v} clip for ${x.t}: run tools/voice/make_voice.py`);
}
for (const [v, set] of Object.entries(have)) {
  const files = new Set(fs.readdirSync(path.join(root, "audio/th", v)).map((f) => f.replace(".mp3", "")));
  for (const k of set) ok(files.has(k), `missing file ${v}/${k}`);
  for (const f of files) { ok(set.has(f), `unlisted file ${v}/${f}`); const size = fs.statSync(path.join(root, "audio/th", v, f + ".mp3")).size; ok(size > 1200 && size < 120000, `odd size ${v}/${f}: ${size}`); }
}
const csv = fs.readFileSync(path.join(root, "tools/voice/script.csv"), "utf8");
for (const x of L) ok(csv.includes(x.t), "not in script.csv: " + x.t);
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
