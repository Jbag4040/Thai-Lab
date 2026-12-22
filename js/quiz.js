/* Turns course material into questions. Pure functions, so tests/quiztest.js can run every one.
 * A question: { id, type: "choice"|"build", ask, show?, big?, say?, hear?, options?, answer, tiles?, joiner?, note? } */
(function (g) {
  "use strict";
  const { Thai, DICT, COURSE_TH, COURSE_EN, ALPHABET_EN, I18N } = g;
  const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  const options = (answer, pool, n = 4) => shuffle([answer, ...shuffle(uniq(pool).filter((x) => x !== answer)).slice(0, n - 1)]);
  const words = () => [...DICT.WORDS.values()];
  const single = () => words().filter((w) => !w.syl.includes("|") && Thai.analyse(w.syl));
  const vowelLabel = (v) => `${v.rom} (${v.length})`;
  const items = new Map();
  const add = (it) => { items.set(it.id, it); return it; };

  /* Everything that can be asked, grouped by unit. */
  const units = { th: new Map(), en: new Map() };
  for (const u of COURSE_TH) {
    const list = [];
    for (const ch of u.letters || []) list.push(add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch) }));
    for (const f of u.vowels || []) list.push(add({ id: "th.v." + f, kind: "vowel", v: Thai.VOWELS.find((v) => v.form === f) }));
    for (const w of u.topic ? DICT.TOPICS[u.topic] : []) list.push(add({ id: "th.w." + w.th, kind: "word", w, pool: u.topic }));
    (u.sentences || []).forEach((s, i) => list.push(add({ id: `th.s.${u.id}.${i}`, kind: "sent", s, unit: u })));
    if (u.tones) for (const w of single()) list.push(add({ id: "th.t." + w.th, kind: "tone", w, rules: !!u.rules }));
    units.th.set(u.id, list);
  }
  for (const u of COURSE_EN) {
    const list = [];
    for (const ch of (u.alpha || "").split("")) list.push(add({ id: "en.a." + ch, kind: "alpha", a: ALPHABET_EN.find((a) => a.ch === ch) }));
    for (const w of u.topic ? DICT.TOPICS[u.topic] : []) list.push(add({ id: "en.w." + w.th, kind: "enword", w, pool: u.topic }));
    for (const [a, b, why] of u.pairs || []) list.push(add({ id: `en.p.${a}-${b}`, kind: "pair", a, b, why }));
    (u.sentences || []).forEach((s, i) => list.push(add({ id: `en.s.${u.id}.${i}`, kind: "ensent", s, unit: u })));
    units.en.set(u.id, list);
  }

  const enTiles = (s) => s.replace(/[.?!,]/g, "").split(/\s+/);

  /** One question about one item. `audio` says whether a voice is available. */
  function question(it, audio, variant = Math.floor(Math.random() * 3)) {
    const q = { id: it.id, type: "choice" };
    const course = it.id.slice(0, 2), t = I18N[course];
    if (it.kind === "cons") {
      const c = it.c, all = Thai.CONSONANTS;
      if (variant === 1) return { ...q, ask: t.whatClass, big: c.ch, answer: t.classes[c.cls], options: Object.values(t.classes), note: c.rom };
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: c.say, answer: c.ch, options: options(c.ch, all.filter((x) => x.cls === c.cls).map((x) => x.ch)), note: c.rom };
      return { ...q, ask: t.whatSound, big: c.ch, say: c.say, answer: c.init, options: options(c.init, all.map((x) => x.init)), note: `${c.rom} (${c.meaning})` };
    }
    if (it.kind === "vowel") {
      const v = it.v;
      return { ...q, ask: t.whichVowel, big: v.form, say: v.form, answer: vowelLabel(v), options: options(vowelLabel(v), Thai.VOWELS.map(vowelLabel)), note: v.hint };
    }
    if (it.kind === "word" || it.kind === "enword") {
      const w = it.w, pool = DICT.TOPICS[it.pool], en = it.kind === "enword";
      const front = en ? w.en : w.th, back = en ? w.th : w.en;
      const note = en ? `${w.en} = ${w.th} (อ่านว่า ${w.enth})` : `${w.th} ${w.rom} = ${w.en}`;
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: front, answer: front, options: options(front, pool.map((x) => (en ? x.en : x.th))), note };
      if (variant === 1) return { ...q, ask: t.howSay, show: back, answer: front, options: options(front, pool.map((x) => (en ? x.en : x.th))), note };
      return { ...q, ask: t.whatMeans, big: front, say: front, answer: back, options: options(back, pool.map((x) => (en ? x.th : x.en))), note };
    }
    if (it.kind === "tone") {
      const w = it.w, a = Thai.analyse(w.syl), heard = !it.rules && audio;
      return { ...q, ask: t.whichTone, big: heard ? undefined : w.th, hear: heard ? w.th : undefined, say: w.th, answer: t.tones[a.tone], options: Object.values(t.tones),
        note: `${w.th} ${w.rom} (${w.en}): ${a.cls} class, ${a.live ? "live" : "dead"}${a.mark ? ", " + a.mark : ""} → ${a.tone}` };
    }
    if (it.kind === "alpha") {
      const a = it.a;
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: a.ch, answer: a.ch, options: options(a.ch, ALPHABET_EN.map((x) => x.ch)) };
      return { ...q, ask: t.letterName, big: a.ch + a.ch.toLowerCase(), say: a.ch, answer: a.name, options: options(a.name, ALPHABET_EN.map((x) => x.name)), note: `${a.ch}: เสียง ${a.sound} เช่น ${a.word} (${a.mean})` };
    }
    if (it.kind === "pair") {
      const target = Math.random() < 0.5 ? it.a : it.b;
      return { ...q, ask: audio ? t.listenPick : it.why, hear: audio ? target : undefined, show: audio ? undefined : target, answer: target, options: [it.a, it.b], note: it.why };
    }
    if (it.kind === "sent" || it.kind === "ensent") {
      const en = it.kind === "ensent";
      const answer = en ? enTiles(it.s.en) : it.s.th;
      const others = uniq(it.unit.sentences.flatMap((s) => (en ? enTiles(s.en) : s.th))).filter((x) => !answer.includes(x));
      return { ...q, type: "build", ask: t.build, show: en ? it.s.th : it.s.en, tiles: shuffle([...answer, ...shuffle(others).slice(0, 2)]), answer: answer.join(en ? " " : ""), joiner: en ? " " : "", say: en ? it.s.en : it.s.th.join(""), note: en ? it.s.en : it.s.th.join(" ") };
    }
    return null;
  }

  const norm = (s, joiner) => (joiner ? s.toLowerCase().replace(/[.?!,']/g, "").replace(/\s+/g, " ").trim() : s.replace(/[\s.?!,]/g, ""));
  const correct = (q, given) => (q.type === "build" ? norm(given, q.joiner) === norm(q.answer, q.joiner) : given === q.answer);

  /** A practice session for a unit: up to `n` questions. */
  function session(course, unitId, audio, n = 12) {
    return shuffle(units[course].get(unitId) || []).slice(0, n).map((it) => question(it, audio));
  }

  g.Quiz = { items, units, question, session, correct, shuffle };
})(typeof window !== "undefined" ? window : globalThis);
