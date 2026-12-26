/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Turns items into questions. Pure functions, so tests/pathtest.js can run every one.
 * Question types: "choice", "build" (with recall: typed from memory), "type", "speak", "match". */
(function (g) {
  "use strict";
  const { Thai, DICT, ALPHABET_EN, I18N, PATH, READ_TH, READ_EN } = g;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  const options = (answer, pool, n = 4) => shuffle([answer, ...shuffle(uniq(pool).filter((x) => x && x !== answer)).slice(0, n - 1)]);
  /* Two words that sound the same cannot be told apart by ear, nor in English letters: rót is a car and a flavor. */
  const sameSound = (a, b, en) => (en ? a.enth === b.enth : a.rom === b.rom);
  const allWords = () => [...DICT.WORDS.values()];
  const readWords = READ_TH.flatMap((p) => p.words);
  const enWords = READ_EN.flatMap((p) => p.words);
  const vowelLabel = (v) => `${v.rom} (${v.length})`;
  const enTiles = (s) => s.replace(/[.?!,]/g, "").split(/\s+/);
  const speakable = (s) => s.replace(/\(.*?\)/g, "").trim();
  const oneOf = (s) => speakable(s).split(" / ")[0]; /* for the voice: "house", not "house slash home" */
  const THAI_ONLY = /^classifier|particle|^polite word/;
  /* Words worth leaving out of a sentence: not particles, pronouns or little words that several others could replace. */
  const DULL = new Set(["ครับ", "ค่ะ", "คะ", "นะ", "ผม", "ฉัน", "หน่อย", "ก็", "ล่ะ", "เลย", "ที่", "นี้", "นี่", "นั้น", "นั่น", "หรือ", "แล้ว", "ไหม", "และ", "กับ", "ด้วย", "กัน", "มาก"]);
  const DULL_EN = new Set("the and are was were you your she her his him they them our who that this there have has had for from with not but does did can will would could too very some any".split(" "));
  const gapWords = (words, en) => words.map((w, i) => [w, i]).filter(([w, i]) => (en ? /^[a-z]{3,}$/.test(w) && !DULL_EN.has(w) : !DULL.has(w) && DICT.WORDS.has(w)) && words.indexOf(w) === i && words.lastIndexOf(w) === i);
  const meanings = (w) => oneOf(w.en).toLowerCase();
  /* Can this browser listen? app.js sets it; tests leave it off. */
  let mic = false;
  const setMic = (on) => { mic = !!on; };

  /* Wrong choices that look or sound like the answer, so it has to be remembered, not guessed.
   * `near`: words from this lesson and the ones before it. */
  const bare = (rom) => rom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const syls = (rom) => rom.split(/[-\s]+/).length;
  const sound = new Map(); /* worked out once a word: the list is long and used for every question */
  const soundOf = (w) => { if (!sound.has(w.rom)) sound.set(w.rom, [bare(w.rom), syls(w.rom)]); return sound.get(w.rom); };
  function closeWords(w, pool, near) {
    const [b, n] = soundOf(w);
    const score = (x) => { const [xb, xn] = soundOf(x); return (near && near.has(x.th) ? 3 : 0) + (xb === b ? 4 : 0) + (xn === n ? 1 : 0) + (xb[0] === b[0] ? 1 : 0) + Math.random() * 1.5; };
    return pool.map((x) => [score(x), x]).sort((a, c) => c[0] - a[0]).map((p) => p[1]);
  }
  /* Like options(), but keeps the closest few instead of a random few. */
  const closeOptions = (answer, ranked, n = 4) => { const out = []; for (const x of ranked) { if (x && x !== answer && !out.includes(x)) out.push(x); if (out.length === n - 1) break; } return shuffle([answer, ...out]); };

  /** One question about one item. `audio`: a voice is available. `variant` picks the form. */
  function question(it, audio, variant = Math.floor(Math.random() * 3), near) {
    const course = it.id.slice(0, 2), t = I18N[course];
    const q = { id: it.id, type: "choice", v: variant };
    if (it.kind === "cons") {
      const c = it.c;
      if (variant === 1) return { ...q, ask: t.whatClass, big: c.ch, answer: t.classes[c.cls], options: Object.values(t.classes), note: c.rom };
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: c.say, answer: c.ch, options: options(c.ch, Thai.CONSONANTS.filter((x) => x.cls === c.cls).map((x) => x.ch)), note: c.rom };
      return { ...q, ask: t.whatSound, big: c.ch, say: c.say, answer: c.init, options: options(c.init, Thai.CONSONANTS.map((x) => x.init)), note: `${c.rom} (${c.meaning})` };
    }
    if (it.kind === "vowel") {
      const v = it.v;
      return { ...q, ask: t.whichVowel, big: v.form, say: v.form, answer: vowelLabel(v), options: options(vowelLabel(v), Thai.VOWELS.map(vowelLabel)), note: v.hint };
    }
    if (it.kind === "mark") return { ...q, ask: t.whichMark, big: "อ" + it.ch, answer: it.name, options: ["mai ek", "mai tho", "mai tri", "mai chattawa"] };
    if (it.kind === "read") {
      const w = it.w, others = readWords.filter((x) => x.th !== w.th && x.rom !== w.rom), note = `${w.th} ${w.rom} = ${w.en}`;
      if (variant === 1) return { ...q, ask: t.whatMeans, big: w.th, say: w.th, answer: w.en, options: options(w.en, others.map((x) => x.en)), note };
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: w.th, answer: w.th, options: options(w.th, others.filter((x) => x.rom !== w.rom).map((x) => x.th)), note };
      return { ...q, ask: t.howRead, big: w.th, say: w.th, answer: w.rom, options: options(w.rom, others.map((x) => x.rom)), note };
    }
    if (it.kind === "enread") {
      const w = it.w, others = enWords.filter((x) => x.en !== w.en), note = `${w.en} อ่านว่า ${w.say} = ${w.th}`;
      if (variant === 1) return { ...q, ask: t.whatMeans, big: w.en, say: w.en, answer: w.th, options: options(w.th, others.map((x) => x.th)), note };
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: w.en, answer: w.en, options: options(w.en, others.map((x) => x.en)), note };
      return { ...q, ask: t.howRead, big: w.en, say: w.en, answer: w.say, options: options(w.say, others.map((x) => x.say)), note };
    }
    if (it.kind === "word" || it.kind === "enword") {
      const w = it.w, en = it.kind === "enword";
      const front = en ? w.en : w.th, back = en ? w.th : w.en;
      const others = closeWords(w, allWords().filter((x) => x.th !== w.th && x.en !== w.en && !sameSound(x, w, en) && (!en || (x.enth && !THAI_ONLY.test(x.en)))), near);
      const note = en ? `${w.en} = ${w.th} (อ่านว่า ${w.enth})` : `${w.th} ${w.rom} = ${w.en}`;
      const say = en ? oneOf(w.en) : w.th;
      /* Recall: type the word from its meaning (English letters for Thai words). */
      if (variant === 3) return { ...q, type: "type", ask: t.typeIt, big: back, answer: en ? speakable(w.en) : w.rom, say, note };
      if (variant === 4 && mic) return { ...q, type: "speak", ask: t.sayIt, big: back, answer: en ? speakable(w.en) : w.th, hint: en ? w.enth : w.rom, say, lang: en ? "en-US" : "th-TH", note };
      /* Hear the word, pick its melody. Wrong melodies differ from the right one in one syllable. */
      if (variant === 6 && !en && audio) {
        const tones = w.rom.split("-").map(Thai.romTone), right = tones.join(" "), wrong = new Set();
        for (const at of shuffle(tones.map((_, i) => i))) for (const x of shuffle(["mid", "low", "falling", "high", "rising"])) if (x !== tones[at]) wrong.add(tones.map((y, i) => (i === at ? x : y)).join(" "));
        return { ...q, ask: t.whichMelody, hear: say, say, melody: true, answer: right, options: shuffle([right, ...[...wrong].slice(0, 3)]), note };
      }
      /* English: hear the word, pick which syllable is strong. */
      const beat = en && (g.STRESS || {})[oneOf(w.en).toLowerCase()];
      if (variant === 6 && beat && audio) {
        const n = beat.length, all = Array.from({ length: n }, (_, i) => "0".repeat(i) + "1" + "0".repeat(n - i - 1));
        return { ...q, ask: t.whichBeat, hear: say, say, beat: true, big: oneOf(w.en), answer: beat, options: all.slice(0, 4).includes(beat) ? all.slice(0, 4) : all.slice(-4), note };
      }
      if ((variant === 2 || variant === 6) && audio) return { ...q, ask: t.listenPick, hear: say, answer: back, options: closeOptions(back, others.map((x) => (en ? x.th : x.en))), note };
      if (variant === 1) return { ...q, ask: t.howSay, big: back, answer: front, options: closeOptions(front, others.map((x) => (en ? x.en : x.th))), note };
      return { ...q, ask: t.whatMeans, big: front, say, answer: back, options: closeOptions(back, others.map((x) => (en ? x.th : x.en))), note };
    }
    if (it.kind === "tone") {
      const w = it.w, a = Thai.analyze(w.syl);
      return { ...q, ask: t.whichTone, big: it.rules ? w.th : audio ? undefined : w.rom, hear: !it.rules && audio ? w.th : undefined, say: w.th, answer: t.tones[a.tone], options: Object.values(t.tones),
        note: `${w.th} ${w.rom} (${w.en}): ${a.cls} class, ${a.live ? "live" : "dead"}${a.mark ? ", " + a.mark : ""} → ${a.tone}` };
    }
    if (it.kind === "alpha") {
      const a = it.a;
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: a.ch, answer: a.ch, options: options(a.ch, ALPHABET_EN.map((x) => x.ch)) };
      return { ...q, ask: t.letterName, big: a.ch + a.ch.toLowerCase(), say: a.ch, answer: a.name, options: options(a.name, ALPHABET_EN.map((x) => x.name)), note: `${a.ch}: เสียง ${a.sound} เช่น ${a.word} (${a.mean})` };
    }
    if (it.kind === "pair") {
      const target = Math.random() < 0.5 ? it.a : it.b;
      return { ...q, ask: audio ? t.listenPick : t.pickShown, hear: audio ? target : undefined, voice: Math.floor(Math.random() * 4), big: audio ? undefined : target, answer: target, pair: it, options: [it.a, it.b], note: it.why };
    }
    /* sentences */
    const en = it.kind === "ensent";
    const answer = en ? enTiles(it.s.en) : it.s.th;
    const others = uniq(it.pool.flatMap((s) => (en ? enTiles(s.en) : s.th))).filter((x) => !answer.includes(x));
    const prompt = en ? (Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th) : it.s.en;
    const rom = en ? null : it.s.th.map((w) => DICT.WORDS.get(w).rom).join(" ");
    /* variant 5: one word is missing. */
    const gaps = variant === 5 ? gapWords(answer, en) : [];
    if (gaps.length) {
      const [miss, at] = gaps[Math.floor(Math.random() * gaps.length)];
      const like = en ? null : meanings(DICT.WORDS.get(miss));
      const pool = en ? uniq([...it.pool.flatMap((s) => gapWords(enTiles(s.en), true).map((x) => x[0])), ...shuffle(allWords()).slice(0, 60).map((w) => oneOf(w.en)).filter((x) => /^[a-z]{3,}$/.test(x) && !DULL_EN.has(x))])
        : uniq([...others.filter((x) => !DULL.has(x)), ...shuffle(allWords()).slice(0, 40).map((w) => w.th)]).filter((x) => { const w = DICT.WORDS.get(x); return !DULL.has(x) && !THAI_ONLY.test(w.en) && meanings(w) !== like; });
      return { ...q, ask: t.fillIn, show: prompt, showIn: en ? "th" : "en", gap: answer.map((x, i) => (i === at ? null : x)), answer: miss, options: closeOptions(miss, pool.filter((x) => !answer.includes(x))), say: en ? it.s.en : it.s.th.join(""), note: en ? it.s.en : `${it.s.th.join("")} ${rom}` };
    }
    /* variant 3: from memory. The word tiles stay hidden until asked for. */
    return { ...q, type: "build", recall: variant === 3, ask: t.build, big: undefined, show: prompt, tiles: shuffle([...answer, ...shuffle(others).slice(0, 3)]), words: answer, answer: answer.join(en ? " " : ""), rom, joiner: en ? " " : "", say: en ? it.s.en : it.s.th.join(""), note: en ? it.s.en : rom };
  }

  /** A tap-the-pairs round from up to five items, or null if too few can be paired. */
  function match(list) {
    const pairs = [];
    for (const it of shuffle(list)) {
      const w = it.w;
      const p = it.kind === "cons" ? [it.c.ch, it.c.init] : it.kind === "word" ? [w.th, w.en] : it.kind === "enword" ? [w.en, w.th] : it.kind === "read" ? [w.th, w.rom] : it.kind === "enread" ? [w.en, w.say] : it.kind === "alpha" ? [it.a.ch, it.a.name] : null;
      if (p && !pairs.some((x) => x.left === p[0] || x.right === p[1] || (w && x.w && (it.kind === "word" || it.kind === "enword") && sameSound(x.w, w, it.kind === "enword")))) pairs.push({ left: p[0], right: p[1], id: it.id, w });
      if (pairs.length === 5) break;
    }
    for (const p of pairs) delete p.w;
    return pairs.length >= 3 ? { type: "match", ask: I18N[list[0].id.slice(0, 2)].match, pairs } : null;
  }

  const SENT = new Set(["sent", "ensent"]);
  /** The steps of a lesson: meet a few things, drill them, then mix in older ones. */
  function lesson(les, audio, older = [], warm = []) {
    const near = new Set([...les.items, ...older].map((it) => it.w && it.w.th).filter(Boolean));
    const ask = (it, v) => question(it, audio, v, near);
    if (les.kind === "practice") {
      const pick = shuffle(les.items).slice(0, les.mode === "check" ? 15 : 10);
      const variant = { recall: 1, listen: 2, type: 3, fill: 5 }[les.mode];
      const mixed = [0, 1, 2, 3, 5];
      const asked = pick.map((it, i) => ask(it, les.mode === "build" ? (i % 3 === 2 ? 3 : 0) : les.mode === "mix" || les.mode === "check" ? mixed[i % 5] : variant));
      if (les.mode !== "match") return asked;
      const rounds = [0, 1, 2].map(() => match(shuffle(les.items).slice(0, 15))).filter(Boolean);
      return [...rounds, ...asked.slice(0, 5)];
    }
    /* A level checkpoint: 20 questions across the whole level, half of them recalled from memory. */
    if (les.kind === "checkpoint") return shuffle(les.items).slice(0, 20).map((it, i) => ask(it, [0, 3, 1, 3, 2][i % 5]));
    if (les.kind === "talk") return [{ type: "talk", talk: les.talk }, ...les.items.map((it, i) => ask(it, i % 3 === 2 ? 3 : 0))];
    /* A warm-up: two older words first, so nothing is left to fade. */
    const steps = warm.slice(0, 2).map((it) => ask(it, 0));
    const teachable = (it) => it.kind !== "tone";
    for (let i = 0; i < les.items.length; i += 3) {
      const group = les.items.slice(i, i + 3);
      for (const it of group) if (teachable(it)) steps.push({ type: "teach", item: it });
      for (const it of shuffle(group)) steps.push(ask(it, 0));
    }
    const m = match(les.items);
    if (m) steps.push(m);
    /* The last round asks for more: at least two answers typed from memory, one spoken if possible. */
    const kinds = shuffle([3, 3, 1, audio ? 6 : 1, mic ? 4 : audio ? 2 : 1]);
    shuffle(les.items).slice(0, 5).forEach((it, i) => steps.push(ask(it, SENT.has(it.kind) && kinds[i] !== 3 ? 5 : kinds[i])));
    for (const it of shuffle(older).slice(0, 2)) steps.push(ask(it));
    return steps;
  }

  const norm = (s, joiner) => (joiner ? s.toLowerCase().replace(/[.?!,']/g, "").replace(/\s+/g, " ").trim() : s.replace(/[\s.?!,]/g, ""));
  /* Typed romanization: tone marks, dashes and doubled letters do not count, and bp/dt may be typed as p/t. */
  const skel = (s) => bare(s).replace(/ee/g, "i").replace(/bp/g, "p").replace(/dt/g, "t").replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");
  const eng = (s) => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  /** How close a typed or spoken line is to the one wanted, 0 to 1. Thai may be given in either alphabet.
   * For whole lines, where one letter or one misheard word should not count as a failure. */
  function close(given, line, en) {
    const [a, b] = en ? [eng(given), eng(line.en)] : thaiText(given) ? [given.replace(/[^\u0E00-\u0E7F]/g, ""), line.th.join("")] : [skel(given), skel(line.th.map((w) => DICT.WORDS.get(w).rom).join(" "))];
    const n = Math.max(a.length, b.length);
    return a && n ? 1 - dist(a, b) / n : 0;
  }
  const thaiText = (s) => /[\u0E00-\u0E7F]/.test(s);
  /** { ok, near }: near means accepted with a small slip (one letter off), worth pointing out. */
  function grade(q, given) {
    given = (given || "").trim();
    if (!given) return { ok: false };
    /* "house / home": either one is right. */
    const any = (list) => list.reduce((best, r) => (best.ok && !best.near ? best : r.ok ? r : best), { ok: false });
    const loose = (a, b) => { if (a === b) return { ok: true }; return a.length >= 4 && dist(a, b) <= 1 ? { ok: true, near: true } : { ok: false }; };
    if (q.type === "build") {
      if (norm(given, q.joiner) === norm(q.answer, q.joiner)) return { ok: true };
      if (q.joiner) return loose(eng(given), eng(q.answer));
      return !thaiText(given) && q.rom ? loose(skel(given), skel(q.rom)) : { ok: false };
    }
    /* Thai course: romanization typed; English course: the English word. */
    if (q.type === "type") return q.id.startsWith("th.") ? loose(skel(given), skel(q.answer)) : any([q.answer, ...q.answer.split(" / ")].map((x) => loose(eng(given), eng(x))));
    if (q.type === "speak") {
      const heard = given.split("\n").map((x) => (thaiText(q.answer) ? x.replace(/\s/g, "") : eng(x)));
      const wants = thaiText(q.answer) ? [q.answer] : q.answer.split(" / ").map(eng).filter(Boolean);
      return { ok: heard.some((x) => wants.some((want) => x === want || x.includes(want))) };
    }
    return { ok: given === q.answer };
  }
  const correct = (q, given) => grade(q, given).ok;

  /* Any number up to a million, as it is said. */
  const DIGIT = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"], PLACE = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TENS = "  twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  function sayNumber(n, course) {
    if (course === "en") {
      if (n < 20) return ONES[n];
      if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
      const [unit, name] = n < 1000 ? [100, "hundred"] : [1000, "thousand"];
      return `${sayNumber(Math.floor(n / unit), "en")} ${name}${n % unit ? " " + sayNumber(n % unit, "en") : ""}`;
    }
    const d = String(n).split("").map(Number), parts = [];
    d.forEach((x, i) => {
      const p = d.length - 1 - i;
      if (!x && d.length > 1) return;
      if (p === 1) { if (x === 2) parts.push(["ยี่", "yîi"]); else if (x > 2) parts.push([DIGIT[x]]); parts.push(["สิบ"]); return; }
      if (p === 0 && x === 1 && n > 10 && d[i - 1]) { parts.push(["เอ็ด", "èt"]); return; }
      parts.push([DIGIT[x]]); if (p) parts.push([PLACE[p]]);
    });
    return { th: parts.map((x) => x[0]).join(""), rom: parts.map((x) => x[1] || DICT.WORDS.get(x[0]).rom).join("-") };
  }
  /* A numbers drill: read a number, hear one, or pick the digits. It gets harder as it goes. */
  function numbers(course, audio, size = 12) {
    const t = I18N[course], rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), text = (n) => (course === "en" ? sayNumber(n, "en") : sayNumber(n).rom);
    return Array.from({ length: size }, (_, i) => {
      const [lo, hi] = i < 4 ? [11, 99] : i < 8 ? [100, 999] : [1000, 99999];
      let n = rnd(lo, hi);
      if (i >= 8) n = Math.round(n / 100) * 100; else if (i >= 4 && i % 2) n = Math.round(n / 10) * 10;
      /* Wrong choices: digits swapped or one digit off. */
      const s = String(n), near = new Set();
      for (let k = 0; near.size < 3 && k < 60; k++) {
        const c = s.split(""), a = rnd(0, c.length - 1);
        if (k % 3 === 0 && c.length > 1) { const b = rnd(0, c.length - 1); [c[a], c[b]] = [c[b], c[a]]; } else c[a] = String((Number(c[a]) + rnd(1, 8)) % 10);
        const m = Number(c.join(""));
        if (m !== n && m >= 10) near.add(m);
      }
      const all = shuffle([n, ...near]), fmt = (x) => x.toLocaleString("en-US");
      const say = course === "en" ? sayNumber(n, "en") : sayNumber(n).th, note = `${fmt(n)} = ${course === "en" ? say : `${say} ${text(n)}`}`;
      const base = { id: "num:" + i, ai: true, type: "choice", note, say };
      if (audio && i % 3 === 2) return { ...base, ask: t.hearNumber, hear: say, answer: fmt(n), options: all.map(fmt) };
      if (i % 3 === 1) return { ...base, ask: t.whichNumber, big: text(n), answer: fmt(n), options: all.map(fmt) };
      return { ...base, ask: t.sayNumber, big: fmt(n), say: undefined, answer: text(n), options: all.map(text) };
    });
  }

  g.Quiz = { numbers, sayNumber, items: PATH.items, question, match, lesson, close, enTiles, oneOf, correct, grade, shuffle, speakable, setMic };
})(typeof window !== "undefined" ? window : globalThis);
