/* The writing sheets and the sound drills: every letter can be drawn, every kind of sheet comes out for every set, nothing
 * runs off the paper, every line a drill says has a voice. Run: node tests/sheettest.js */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path");
const { Hand, Sheets, SHEETS, DRILLS, STROKES, I18N, Langs, DICT, READ_TH, READ_EN, Thai, Mouth, VoiceKey, ALPHABET_EN } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 40) console.log("FAIL", m); } };

/* ── the path of the pen ── */
for (const c of Thai.CONSONANTS) ok(Hand.knows("th", c.ch), "no strokes for " + c.ch);
for (const v of Thai.VOWELS) ok(Hand.knows("th", v.form), "no strokes for " + v.form);
for (const w of [...DICT.WORDS.keys(), ...READ_TH.flatMap((u) => u.words.map((x) => x.th))]) if (/^[ก-๙]+$/.test(w)) { ok(Hand.knows("th", w), "cannot write " + w); const L = Hand.lay(w, "th"); ok(L.w > 0 && L.parts.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)), "layout of " + w); }
for (const a of ALPHABET_EN) ok(Hand.knows("en", a.ch + a.ch.toLowerCase()), "no strokes for " + a.ch);
for (const u of READ_EN) for (const w of u.words) ok(Hand.knows("en", w.en), "cannot write " + w.en);
/* A Thai letter starts at its loop: the first bit of its path comes back to where it began. Only two have none. */
for (const c of Thai.CONSONANTS) { const s = Hand.lay(c.ch, "th").parts[0].strokes[0], total = Hand.long(s); let back = false; for (let d = 200; d < Math.min(900, total); d += 10) { const q = Hand.along(s, d); if (Math.hypot(q.x - s[0][0], q.y - s[0][1]) < 45) { back = true; break; } } ok(back !== "กธ".includes(c.ch), `${c.ch} ${back ? "has" : "has no"} loop at its start`); }
/* Marks where print puts them: from the typeface itself, for a few hard cases (tools/letters/make_strokes.py). */
for (const [w, want] of [["กี่", "ก,0,0 ี,601,0 ่.m,603,80"], ["ป้า", "ป,0,0 ้.n,545,0 า,686,0"], ["น้ำ", "น,0,0 ํ,654,0 ้.m,735,40 า,691,0"], ["ฝั่ง", "ฝ,0,0 ั.n,548,0 ่.m,389,40 ง,714,0"], ["ฎุ", "ฎ.s,0,0 ุ,626,-149"], ["ผู้", "ผ,0,0 ู,642,0 ้,765,0"]]) ok(Hand.lay(w, "th").parts.map((p) => [p.id, Math.round(p.x), Math.round(p.y)].join()).join(" ") === want, w + " is laid out as in print");
/* What a learner drew. */
for (const [lang, list] of [["th", "ก ข ค ญ ฐ ห อ ธ ๙".split(" ")], ["en", "A a B g i k Q s 5".split(" ")]]) for (const ch of list) {
  const b = Hand.lines(lang).base, path_ = Hand.lay(ch, lang).parts.flatMap((p) => p.strokes.map((s) => s.map(([x, y]) => [p.x + x, p.y + y - b])));
  ok(Hand.check(ch, lang, path_) === "good", `${ch} drawn right is right`); ok(Hand.check(ch, lang, path_.map((s) => s.slice().reverse())) === "dir", `${ch} drawn backwards is noticed`);
  ok(Hand.check(ch, lang, [path_[0].slice(0, 2)]) === "short", `half of ${ch} is not enough`); ok(["off", "start"].includes(Hand.check(ch, lang, [[[900, -300], [1500, 900], [1900, -200]]])), `a scribble is not ${ch}`);
}

/* From memory, with a hand that shakes, leans and writes too large or small: nearly every letter is known for what it is,
 * hardly any other passes for it, and a letter with a stroke left out does not count. */
{
  let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, G = () => (R() + R() + R() + R() - 2) / 0.58;
  const hand = (ch, lang, k) => { const b = Hand.lines(lang), T = b.top - b.base, sx = 1 + G() * 0.1 * k, sy = 1 + G() * 0.07 * k, lean = G() * 0.06 * k, dx = G() * T * 0.2, dy = G() * T * 0.05 * k; return Hand.model(ch, lang).map((s) => { const l = Hand.long(s), m = Math.max(1, Math.round(l / 25)), w = 0.006 + R() * 0.006, p = R() * 6, q = R() * 6; return Array.from({ length: m + 1 }, (_, i) => { const d = l * i / m, a = Hand.along(s, d); return [a.x * sx + a.y * lean + dx + Math.sin(d * w + p) * T * 0.03 * k, a.y * sy + dy + Math.sin(d * w + q) * T * 0.03 * k]; }); }); };
  for (const lang of Langs.ids()) for (const kind of ["letter", "vowel", "number"]) {
    const D = SHEETS[lang], all = [...new Set(D.sets.filter((s) => s.kind === kind).flatMap((s) => s.items).flatMap((c) => D.info(c).forms))];
    if (!all.length) continue;
    const pass = (want, mine) => Hand.check(want, lang, mine, { free: true }) === "good" && Hand.instead(want, lang, mine, all, { free: true }) === null;
    let right = 0, tried = 0, through = 0, others = 0;
    for (const ch of all) { ok(pass(ch, Hand.model(ch, lang)), `${ch} written exactly is right`); for (let i = 0; i < 3; i++) { tried++; if (pass(ch, hand(ch, lang, 0.8))) right++; } const mine = hand(ch, lang, 0.8); for (const want of all) if (want !== ch) { others++; if (pass(want, mine)) through++; } }
    ok(right / tried > 0.93, `${lang} ${kind}: ${right} of ${tried} shaky ones are read`); ok(through / others < 0.006, `${lang} ${kind}: ${through} of ${others} wrong ones pass`);
    let kept = 0, parts = 0; for (const ch of all) { const m = Hand.model(ch, lang); if (m.length > 1) m.forEach((_, k) => { parts++; if (pass(ch, m.filter((x, i) => i !== k))) kept++; }); }
    ok(kept <= Math.max(1, parts * 0.05), `${lang} ${kind}: ${kept} of ${parts} pass with a stroke left out`);
  }
}

/* ── the sheets ── */
const box = (svg) => { let out = 0; const [, , W, H] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number); for (const [, d] of svg.replace(/<g transform.*?<\/g>/g, "").matchAll(/ d="([^"]+)"/g)) { const v = d.match(/-?\d+(\.\d+)?/g); if (!v || /[HVh]/.test(d)) continue; for (let i = 0; i + 1 < v.length; i += 2) if (v[i] < 8 || v[i] > W - 8 || v[i + 1] < 8 || v[i + 1] > H - 16) out++; } return out; };
for (const lang of Langs.ids()) {
  const D = SHEETS[lang], t = I18N[lang].sh, L = Langs.get(lang), kinds = Sheets.kinds(lang);
  ok(kinds.length >= 18, lang + " has all its kinds of sheet");
  for (const k of kinds) {
    ok(t.kinds[k.id] && t.kinds[k.id][0] && t.how[k.id === "own" ? "own" : k.id], `${lang} ${k.id} has its texts`);
    for (const paper of ["letter", "a4"]) for (const set of k.uses.includes("L") ? ["all", ...D.sets.map((s) => s.id)] : ["s1"]) {
      if (["hunt", "match", "recall", "dictation"].includes(k.id) && set !== "all" && D.sets.find((s) => s.id === set).kind !== "letter") continue;
      const p = Sheets.make({ lang, page: L.page, t, kind: k.id, set, size: "medium", paper, seed: 5, word: 3 }), at = `${lang} ${k.id} ${set} ${paper}`;
      ok(p.length > 0 && p.length < 60, `${at}: ${p.length} pages`);
      for (const s of p) { ok(!/NaN|undefined|null|Infinity/.test(s), at + " has a hole in it"); ok(box(s) === 0, `${at}: ${box(s)} points off the paper`); }
      if (set === "all" && k.id === "trace") for (const ch of D.all) ok(p.join("").length > 0 && D.info(ch).name, ch + " has a name");
    }
  }
  /* A dictation is the same every time it is asked for, and different for another code. */
  const d1 = Sheets.dictated(lang, "s1", 12).map((x) => x.ch).join(), d2 = Sheets.dictated(lang, "s1", 12).map((x) => x.ch).join();
  ok(d1 === d2 && d1 !== Sheets.dictated(lang, "s1", 13).map((x) => x.ch).join(), lang + " dictation goes by its code");
  for (const a of D.alike) ok(a.items.length > 1 && a.tip && a.items.every((x) => Hand.knows(lang, x)), `${lang} look-alikes ${a.items}`);
  for (const l of D.lines) ok(Hand.knows(lang, l.text) && l.mean, "line " + l.text);
  for (const s of D.sets) for (const x of s.items) { const i = D.info(x); ok(Hand.knows(lang, x) && i.name && i.say, `${lang} ${s.id} ${x}`); }
  /* Every letter is in one of the sets that are not "all". */
  const inSets = new Set(D.sets.filter((s) => /^s/.test(s.id)).flatMap((s) => s.items)); for (const x of D.all) ok(inSets.has(x), `${lang}: ${x} is in no set`);
}

/* ── the drills ── */
const clip = (side, text) => { const k = VoiceKey.key(text); return ["f", "m", "f2", "m2"].some((v) => fs.existsSync(path.join(__dirname, "../audio", side, v, k + ".mp3"))); };
for (const side of Langs.ids()) {
  const D = DRILLS[side], t = I18N[side].dr;
  for (const x of D.spoken()) ok(clip(side, x.say), `${side}: no voice for ${x.say}`);
  for (const x of D.chant.names) ok(clip(side, x.say) && x.rom, `${side}: no voice for the name ${x.say}`);
  for (const s of D.rush) for (const i of s.items) ok(clip(side, i.say), `${side}: no voice for ${i.say}`);
  for (const s of D.sounds) { ok(s.how.length > 1 && s.tip && s.demo.length === 3 && Mouth.TONGUE[s.mouth.tongue] && Mouth.LIPS[s.mouth.lips], `${side} sound ${s.id}`); ok(!/NaN|undefined/.test(Mouth.draw({ ...s.mouth, label: "x" })), `${side} mouth ${s.id}`); }
  const letters = new Set(D.sounds.flatMap((s) => s.letters)); for (const ch of side === "th" ? Thai.CONSONANTS.map((c) => c.ch) : "abcdefghijklmnopqrstuvwxyz".split("")) if (!"aeiouxฃฅ".includes(ch)) ok(letters.has(ch), `${side}: no sound for ${ch}`);
  for (const g_ of D.chant.groups) ok(g_[0] === "all" || D.chant.names.some((x) => x.cls === g_[0]), `${side} group ${g_[0]}`);
  for (const id of ["chant", "mouth", "vowels", "spell", "ladder", "ends", "cluster", "twins", "air", "long", "rush", "twist", "walk"]) ok(t.kinds[id][0] && t.kinds[id][1], `${side} drill ${id} has its texts`);
}
for (const x of DRILLS.th.spoken()) if (!x.words) { const a = Thai.analyze(x.say); ok(a && a.tone === Thai.romTone(x.rom), `tone of ${x.say} ${x.rom}`); }
const same = (a, b) => Object.keys(a).sort().join() === Object.keys(b).sort().join();
ok(same(I18N.th.sh, I18N.en.sh) && same(I18N.th.dr, I18N.en.dr) && same(I18N.th.sh.how, I18N.en.sh.how), "interface texts in both languages");
ok(STROKES.th && STROKES.en, "strokes for both");
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
