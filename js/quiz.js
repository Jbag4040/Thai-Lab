/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Turns items into questions. Pure functions, so tests/pathtest.js can run every one.
 * Question types: "choice", "build" (with recall: typed from memory), "type", "speak", "match". */
(function (g) {
  "use strict";
  const { Langs, Pick, PATH } = g;
  const { shuffle, uniq, options, closest, bare, speakable, oneOf, dist } = Pick;
  /* Two words with the same reading cannot be told apart by ear, nor in the learner's letters: rót is a car and a flavor. */
  const sameSound = (a, b) => (a.reading && a.reading === b.reading) || a.say === b.say;
  /* Every word of a language, with its two sides, worked out once: the list is long and used for every question. */
  const cards = new Map();
  function allWords(L) {
    if (!cards.has(L.id)) cards.set(L.id, [...L.dict.WORDS.values()].filter((w) => !w.name && (L.ownScript || !L.little(w))).map((w) => {
      const x = L.word(w), s = L.sounds(w), beat = L.beats && L.beats(w);
      return Object.assign({ key: L.key(w), w, bare: bare(s), syl: beat ? beat.length : s.split(/[-\s]+/).length }, x);
    }).filter((x) => x.front && x.reading !== undefined));
    return cards.get(L.id);
  }
  /* The meanings a word stands for, "snack / sweet" being two, each with the note in brackets that tells it from others. */
  const senses = (text) => String(text).toLowerCase().split(" / ").map((s) => { const m = s.match(/\(([^)]*)\)/); return [speakable(s).replace(/^(to|a|an|the) /, ""), m ? m[1] : ""]; }).filter((x) => x[0]);
  /** Could one of these two words pass for the other? "this" and "this (thing)" could, so they are never choices in the
   * same question. "I (male)" and "I (female)" could not: both say which is meant. */
  const alike = (a, b) => ["front", "back"].some((side) => { const x = a.senses || (a.senses = {}), y = b.senses || (b.senses = {}); x[side] = x[side] || senses(a[side]); y[side] = y[side] || senses(b[side]); return x[side].some(([m, n]) => y[side].some(([k, l]) => m === k && (n === l || !n || !l))); });

  /* Can this browser listen? app.js sets it; tests leave it off. */
  let mic = false;
  const setMic = (on) => { mic = !!on; };

  /* Wrong choices that look or sound like the answer, so it has to be remembered, not guessed.
   * `near`: words from this lesson and the ones before it. */
  function closeWords(it, L, near) {
    const all = allWords(L), me = all.find((x) => x.key === it.key) || { bare: bare(L.sounds(it.w)), syl: 1, front: it.front, back: it.back };
    const score = (x) => (near && near.has(x.key) ? 3 : 0) + (x.bare === me.bare ? 4 : 0) + (x.syl === me.syl ? 1 : 0) + (x.bare[0] === me.bare[0] ? 1 : 0) + Math.random() * 1.5;
    return all.filter((x) => x.key !== it.key && x.front !== it.front && x.back !== it.back && !sameSound(x, it) && !alike(x, me)).map((x) => [score(x), x]).sort((a, c) => c[0] - a[0]).map((p) => p[1]);
  }

  /** One question about one item. `audio`: a voice is available. `variant` picks the form:
   * 0 what it means, 1 how to say it, 2 by ear, 3 typed from memory, 4 spoken, 5 a missing word, 6 melody or stress.
   * A sentence is built from tiles (0), built from what is heard (2), typed from memory (3) or said aloud (4). */
  function question(it, audio, variant = Math.floor(Math.random() * 3), near) {
    const L = Langs.ofItem(it.id), t = L.ui, q = { id: it.id, type: "choice", v: variant };
    if (L.asks && L.asks[it.kind]) return L.asks[it.kind](it, q, audio, variant);
    if (it.kind === "read") {
      const { front, back, reading, say } = it, others = L.readOthers(it.w), note = L.readNote ? L.readNote(it.w) : `${front} ${reading} = ${back}`;
      if (variant === 1) return { ...q, ask: t.whatMeans, big: front, say, answer: back, options: options(back, others.map((x) => x.back)), note };
      if (variant === 2 && audio) return { ...q, ask: t.listenPick, hear: say, answer: front, options: options(front, others.map((x) => x.front)), note };
      return { ...q, ask: t.howRead, big: front, say, answer: reading, options: options(reading, others.map((x) => x.reading)), note };
    }
    if (it.kind === "word") {
      const { front, back, say } = it, note = L.note(it);
      /* Recall: type the word from its meaning. */
      if (variant === 3) return { ...q, type: "type", ask: t.typeIt, big: back, answer: it.typed, say, note };
      if (variant === 4 && mic) return { ...q, type: "speak", ask: t.sayIt, big: back, answer: it.spoken, hint: it.reading, say, lang: L.speech, note };
      const extra = variant === 6 && audio && L.extraAsk && L.extraAsk(it, q);
      if (extra) return { ...extra, note };
      const others = closeWords(it, L, near);
      if ((variant === 2 || variant === 6) && audio) return { ...q, ask: t.listenPick, hear: say, answer: back, options: closest(back, others.map((x) => x.back)), note };
      if (variant === 1) return { ...q, ask: t.howSay, big: back, answer: front, options: closest(front, others.filter((x, i, a) => !L.ownScript || a.findIndex((y) => y.reading === x.reading) === i).map((x) => x.front)), note }; /* no two that are written alike in the learner's letters */
      return { ...q, ask: t.whatMeans, big: front, say, answer: back, options: closest(back, others.map((x) => x.back)), note };
    }
    /* sentences */
    const answer = it.tiles, others = uniq(it.pool.flatMap((s) => L.line(s).tiles)).filter((x) => !answer.includes(x)), rom = it.reading;
    /* One word is missing. */
    const gaps = variant === 5 ? answer.map((w, i) => [w, i]).filter(([w, i]) => L.gap(w) && answer.indexOf(w) === i && answer.lastIndexOf(w) === i) : [];
    if (gaps.length) {
      const [miss, at] = gaps[Math.floor(Math.random() * gaps.length)], like = L.meaning(miss);
      const pool = uniq([...others, ...shuffle(allWords(L)).slice(0, 60).map((x) => oneOf(x.front))]).filter((x) => L.gap(x) && !answer.includes(x) && (like === null || L.meaning(x) !== like));
      return { ...q, ask: t.fillIn, show: it.mean, gap: answer.map((x, i) => (i === at ? null : x)), answer: miss, options: closest(miss, pool), say: it.say, note: rom ? `${it.text} ${rom}` : it.text };
    }
    if (variant === 4 && mic && answer.length > 1) return { ...q, type: "speak", ask: t.sayLine, show: it.mean, answer: it.text, line: it.s, hint: rom || it.text, say: it.say, lang: L.speech, note: rom || it.text };
    const heard = variant === 2 && audio && answer.length > 1;
    /* From memory: the word tiles stay hidden until asked for. */
    return { ...q, type: "build", recall: variant === 3 || variant === 4, ask: heard ? t.hearBuild : t.build, hear: heard ? it.say : undefined, voice: undefined, who: it.s.who, show: heard ? undefined : it.mean, tiles: shuffle([...answer, ...shuffle(others).slice(0, 3)]), words: answer, answer: answer.join(L.joiner), rom, joiner: L.joiner, say: it.say, note: rom || it.text };
  }

  /** A tap-the-pairs round from up to five items, or null if too few can be paired. */
  function match(list) {
    const pairs = [];
    for (const it of shuffle(list)) {
      const own = (Langs.ofItem(it.id).pairs || {})[it.kind], p = own ? own(it) : it.kind === "word" ? [it.front, it.back] : it.kind === "read" ? [it.front, it.reading] : null;
      if (p && !pairs.some((x) => x.left === p[0] || x.right === p[1] || (it.kind === "word" && x.it.kind === "word" && (sameSound(x.it, it) || alike(x.it, it))))) pairs.push({ left: p[0], right: p[1], id: it.id, it });
      if (pairs.length === 5) break;
    }
    for (const p of pairs) delete p.it;
    return pairs.length >= 3 ? { type: "match", ask: Langs.ofItem(list[0].id).ui.match, pairs } : null;
  }

  const SENT = new Set(["sent"]);
  /** The steps of a lesson: meet a few things, drill them, then mix in older ones. */
  function lesson(les, audio, older = [], warm = []) {
    const near = new Set([...les.items, ...older].map((it) => it.key).filter(Boolean));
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
  /* A browser that listens writes "5" for "five", and in some languages with digits of their own: put the words back.
   * Digits stand in rows of ten in Unicode, so a digit's value is its place in the row. */
  const digit = (d) => { const c = d.codePointAt(0); let n = 0; while (n < 9 && /\p{Nd}/u.test(String.fromCodePoint(c - n - 1))) n++; return n; };
  const NUMBER = /\d[\d,]*/g, plainDigits = (s) => s.replace(/\p{Nd}/gu, (d) => (d <= "9" ? d : digit(d)));
  const numberSay = (d, L) => { const n = Number(d.replace(/,/g, "")); return L.number && n < 1e6 ? L.number(n).say : d; };
  const inWords = (s, L) => plainDigits(s).replace(NUMBER, (d) => ` ${numberSay(d, L)} `);
  /** Was `want` said, as a word of its own? "Yes, please" has "yes" in it; "yesterday" does not, and 21 is not "one". */
  function saidIn(given, want, L) {
    const heard = plainDigits(given), key = L.spokenKey, y = key(want), x = key(heard.replace(NUMBER, " "));
    if (!y) return false;
    if (key(inWords(heard, L)) === y || (heard.match(NUMBER) || []).some((d) => key(numberSay(d, L)) === y)) return true;
    if (L.joiner) return ` ${x} `.includes(` ${y} `) || x.replace(/ /g, "") === y.replace(/ /g, ""); /* "wifi" for "Wi-Fi" */
    if (!x.includes(y)) return false;
    /* Written without spaces: it has to begin and end where words do. */
    const cuts = new Set([0]);
    L.split(x).reduce((at, k) => { cuts.add(at + k.t.length); return at + k.t.length; }, 0);
    for (let i = x.indexOf(y); i >= 0; i = x.indexOf(y, i + 1)) if (cuts.has(i) && cuts.has(i + y.length)) return true;
    return false;
  }
  /** How close a typed or spoken line is to the one wanted, 0 to 1. It may be given in the language's own letters or in
   * the learner's. For whole lines, where one letter or one misheard word should not count as a failure. */
  function close(given, line, L) {
    given = inWords(given, L);
    const x = L.line(line), a = L.typedKey(given), b = L.typedKey(inWords(x.reading && !L.script.test(given) ? x.reading : x.text, L)), n = Math.max(a.length, b.length);
    return a && n ? 1 - dist(a, b) / n : 0;
  }
  /** { ok, near }: near means accepted with a small slip (one letter off), worth pointing out. */
  function grade(q, given) {
    given = (given || "").trim();
    if (!given) return { ok: false };
    const L = Langs.ofItem(q.id) || Langs.all()[0], own = L.script.test(given);
    /* "house / home": either one is right. */
    const any = (list) => list.reduce((best, r) => (best.ok && !best.near ? best : r.ok ? r : best), { ok: false });
    const loose = (x, y) => { const a = L.typedKey(x), b = L.typedKey(y); if (a === b) return { ok: !!a }; return a.length >= 4 && dist(a, b) <= 1 ? { ok: true, near: true } : { ok: false }; };
    if (q.type === "build") {
      if (norm(given, q.joiner) === norm(q.answer, q.joiner)) return { ok: true };
      return q.rom && !own ? loose(given, q.rom) : q.joiner ? loose(given, q.answer) : { ok: false };
    }
    if (q.type === "type") return any([q.answer, ...q.answer.split(" / ")].map((x) => loose(given, x)));
    if (q.type === "speak") {
      /* A whole line: most of it understood is enough, since the browser mishears a word now and then. */
      if (q.line) { const best = Math.max(...given.split("\n").map((x) => close(x, q.line, L))); return { ok: best >= 0.7, near: best < 0.9 && best >= 0.7 }; }
      return { ok: given.split("\n").some((x) => q.answer.split(" / ").some((want) => saidIn(x, want, L))) };
    }
    return { ok: given === q.answer };
  }
  /** What to say after a first wrong try, without giving the answer away: { pick } the word that was chosen by mistake,
   * { start } how many tiles from the start are right, { letters } the first letter of each part, { close } nearly there. */
  function hint(q, given) {
    const L = Langs.ofItem(q.id) || Langs.all()[0];
    if (q.type === "choice") return { pick: q.melody || q.beat ? null : allWords(L).find((x) => x.front === given || x.back === given) || null };
    if (q.type === "build") {
      const said = q.joiner ? norm(given, q.joiner).split(" ") : null, want = q.words.map((w) => norm(w, q.joiner));
      let n = 0;
      if (said) while (n < want.length && said[n] === want[n]) n++;
      else for (let rest = norm(given, ""); n < want.length && rest.startsWith(want[n]); n++) rest = rest.slice(want[n].length);
      return { start: n };
    }
    const a = L.typedKey(given), b = L.typedKey(q.answer);
    return { close: a.length > 2 && dist(a, b) <= 2, letters: q.answer.split(" / ")[0].split(/([-\s]+)/).map((x) => (/^[-\s]+$/.test(x) ? x : [...x][0] + "…")).join("") };
  }
  const correct = (q, given) => grade(q, given).ok;

  /* A numbers drill: read a number, hear one, or pick the digits. It gets harder as it goes. */
  function numbers(course, audio, size = 12) {
    const L = Langs.get(course), t = L.ui, rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), text = (n) => L.number(n).text;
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
      const { say } = L.number(n), note = `${fmt(n)} = ${say === text(n) ? say : `${say} ${text(n)}`}`;
      const base = { id: "num:" + i, ai: true, type: "choice", note, say };
      if (audio && i % 3 === 2) return { ...base, ask: t.hearNumber, hear: say, answer: fmt(n), options: all.map(fmt) };
      if (i % 3 === 1) return { ...base, ask: t.whichNumber, big: text(n), answer: fmt(n), options: all.map(fmt) };
      return { ...base, ask: t.sayNumber, big: fmt(n), say: undefined, answer: text(n), options: all.map(text) };
    });
  }

  g.Quiz = { numbers, items: PATH.items, cards: allWords, question, match, lesson, close, oneOf, correct, grade, hint, shuffle, speakable, setMic, alike };
})(typeof window !== "undefined" ? window : globalThis);
