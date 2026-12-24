/* Turns items into questions. Pure functions, so tests/pathtest.js can run every one.
 * Question types: "choice", "build", "match". */
(function (g) {
  "use strict";
  const { Thai, DICT, ALPHABET_EN, I18N, PATH, READ_TH, READ_EN } = g;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  const options = (answer, pool, n = 4) => shuffle([answer, ...shuffle(uniq(pool).filter((x) => x && x !== answer)).slice(0, n - 1)]);
  const allWords = () => [...DICT.WORDS.values()];
  const readWords = READ_TH.flatMap((p) => p.words);
  const enWords = READ_EN.flatMap((p) => p.words);
  const vowelLabel = (v) => `${v.rom} (${v.length})`;
  const enTiles = (s) => s.replace(/[.?!,]/g, "").split(/\s+/);
  const speakable = (s) => s.replace(/\(.*?\)/g, "").trim();

  /** One question about one item. `audio`: a voice is available. `variant` picks the form. */
  function question(it, audio, variant = Math.floor(Math.random() * 3)) {
    const course = it.id.slice(0, 2), t = I18N[course];
    const q = { id: it.id, type: "choice" };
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
      const w = it.w, others = readWords.filter((x) => x.th !== w.th), note = `${w.th} ${w.rom} = ${w.en}`;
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
      const others = allWords().filter((x) => x.th !== w.th && x.en !== w.en && (!en || x.enth));
      const note = en ? `${w.en} = ${w.th} (อ่านว่า ${w.enth})` : `${w.th} ${w.rom} = ${w.en}`;
      const say = en ? speakable(w.en) : w.th;
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: say, answer: back, options: options(back, others.map((x) => (en ? x.th : x.en))), note };
      if (variant === 1) return { ...q, ask: t.howSay, big: back, answer: front, options: options(front, others.map((x) => (en ? x.en : x.th))), note };
      return { ...q, ask: t.whatMeans, big: front, say, answer: back, options: options(back, others.map((x) => (en ? x.th : x.en))), note };
    }
    if (it.kind === "tone") {
      const w = it.w, a = Thai.analyse(w.syl);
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
      return { ...q, ask: audio ? t.listenPick : t.pickShown, hear: audio ? target : undefined, big: audio ? undefined : target, answer: target, options: [it.a, it.b], note: it.why };
    }
    /* sentences */
    const en = it.kind === "ensent";
    const answer = en ? enTiles(it.s.en) : it.s.th;
    const others = uniq(it.pool.flatMap((s) => (en ? enTiles(s.en) : s.th))).filter((x) => !answer.includes(x));
    const prompt = en ? (Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th) : it.s.en;
    return { ...q, type: "build", ask: t.build, big: undefined, show: prompt, tiles: shuffle([...answer, ...shuffle(others).slice(0, 3)]), words: answer, answer: answer.join(en ? " " : ""), joiner: en ? " " : "", say: en ? it.s.en : it.s.th.join(""), note: en ? it.s.en : it.s.th.map((w) => DICT.WORDS.get(w).rom).join(" ") };
  }

  /** A tap-the-pairs round from up to five items, or null if too few can be paired. */
  function match(list) {
    const pairs = [];
    for (const it of shuffle(list)) {
      const w = it.w;
      const p = it.kind === "cons" ? [it.c.ch, it.c.init] : it.kind === "word" ? [w.th, w.en] : it.kind === "enword" ? [w.en, w.th] : it.kind === "read" ? [w.th, w.rom] : it.kind === "enread" ? [w.en, w.say] : it.kind === "alpha" ? [it.a.ch, it.a.name] : null;
      if (p && !pairs.some((x) => x.left === p[0] || x.right === p[1])) pairs.push({ left: p[0], right: p[1], id: it.id });
      if (pairs.length === 5) break;
    }
    return pairs.length >= 3 ? { type: "match", ask: I18N[list[0].id.slice(0, 2)].match, pairs } : null;
  }

  /** The steps of a lesson: meet a few things, drill them, then mix in older ones. */
  function lesson(les, audio, older = []) {
    if (les.kind === "practice") {
      const pick = shuffle(les.items).slice(0, les.mode === "check" ? 15 : 10);
      const variant = { recall: 1, listen: 2 }[les.mode];
      const asked = pick.map((it) => question(it, audio, variant));
      if (les.mode !== "match") return asked;
      const rounds = [0, 1, 2].map(() => match(shuffle(les.items).slice(0, 15))).filter(Boolean);
      return [...rounds, ...asked.slice(0, 5)];
    }
    if (les.kind === "talk") return [{ type: "talk", talk: les.talk }, ...les.items.map((it) => question(it, audio))];
    const steps = [];
    const teachable = (it) => it.kind !== "tone";
    for (let i = 0; i < les.items.length; i += 3) {
      const group = les.items.slice(i, i + 3);
      for (const it of group) if (teachable(it)) steps.push({ type: "teach", item: it });
      for (const it of shuffle(group)) steps.push(question(it, audio, 0));
    }
    const m = match(les.items);
    if (m) steps.push(m);
    for (const it of shuffle(les.items).slice(0, 5)) steps.push(question(it, audio, 1 + Math.floor(Math.random() * 2)));
    for (const it of shuffle(older).slice(0, 3)) steps.push(question(it, audio));
    return steps;
  }

  const norm = (s, joiner) => (joiner ? s.toLowerCase().replace(/[.?!,']/g, "").replace(/\s+/g, " ").trim() : s.replace(/[\s.?!,]/g, ""));
  const correct = (q, given) => (q.type === "build" ? norm(given, q.joiner) === norm(q.answer, q.joiner) : given === q.answer);

  g.Quiz = { items: PATH.items, question, match, lesson, correct, shuffle, speakable };
})(typeof window !== "undefined" ? window : globalThis);
