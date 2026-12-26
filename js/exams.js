/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exams: reading the exam texts (js/data/exam-*.js), marking answers and turning marks into a result.
 * Pure functions; tests/examtest.js runs them, and js/exam.js is what the learner sees.
 *
 * How the lines of an exam file work. Every text stands in both languages, "English ;; Thai"; without ";;" it is the
 * same in both. The order of the two is EXAM_SIDES (js/data/exam-a1.js). One side is the exam and the other its translation, shown only after the paper has been handed in.
 * "[en]" or "[th]" at the start of a line: only for the exam in that language.
 *   @ L 20           a paper and its minutes
 *   = l mc ;; …      a part: skill (l listening, r reading, u use of language, w writing, s speaking), type (mc, match,
 *                    gap, trans, write <words>, say), "x2" for two marks each, and the instructions
 *   # title          | paragraph with gaps (1), (2)…        : an entry of a list, lettered A, B, C…
 *   >> f: text       a recording for the whole part          > f: text   one for the next question (f, m, f2, m2)
 *   ~ text           something to read for the next question
 *   ? question       ___ is a gap; "? (1)" stands for a gap in the paragraphs
 *   * right  - wrong  + accepted / also accepted  k KEYWORD (given for the next question)
 *   i advice (training only)   . a point to cover   o one of several tasks   m a model answer   p Picture | Picture   t seconds to prepare, to talk */
(function (g) {
  "use strict";
  const SIDES = g.EXAM_SIDES || [];
  const LEVELS = ["A1", "A2", "B1", "B2"];
  /* Share of the marks that is a pass, from the published pass marks of the exams these are modeled on. */
  const PASS = {
    A1: { l: 0.5, r: 0.5, w: 0.5, s: 0.5 },
    A2: { l: 17 / 25, r: 20 / 30, w: 18 / 30, s: 27 / 45 },
    B1: { l: 18 / 25, r: 23 / 32, w: 24 / 40, s: 18 / 30 },
    B2: { l: 18 / 30, r: 24 / 42, u: 18 / 28, w: 24 / 40, s: 36 / 60 },
  };
  /* What writing and speaking are marked on, each from 0 to 5; the last one for speaking counts for a third. */
  const CRITERIA = {
    w: { A1: ["content", "organize", "language"], A2: ["content", "organize", "language"], B1: ["content", "style", "organize", "language"], B2: ["content", "style", "organize", "language"] },
    s: { A1: ["speech", "sound", "together", "whole"], A2: ["speech", "sound", "together", "whole"], B1: ["speech", "flow", "sound", "together", "whole"], B2: ["speech", "flow", "sound", "together", "whole"] },
  };

  /* A long line in pieces short enough for one breath: at the ends of sentences, or at spaces where a language uses
   * them for that. Each piece is one clip. */
  function breaths(text) {
    const byDot = /[a-z][.!?]/i.test(text), max = byDot ? 190 : 75, bits = byDot ? text.match(/[^.!?]+(?:[.!?]+["”]?|$)/g).map((x) => x.trim()).filter(Boolean) : text.split(/\s+/).filter(Boolean), out = [];
    for (const b of bits) {
      const last = out[out.length - 1];
      if (last && (last.length + b.length < max || /(^|\s)\S{1,3}\.$/.test(last) || (!byDot && b.length < 6))) out[out.length - 1] = last + " " + b; else out.push(b);
    }
    return out;
  }

  /** An exam as data. side: the language being tested. Every text is { t: in that language, m: its meaning }. */
  function parse(source, side) {
    const at = SIDES.indexOf(side), other = SIDES[1 - at];
    const both = (s) => { const p = s.split(" ;; "); return p.length > 1 ? { t: p[at].trim(), m: p[1 - at].trim() } : { t: s.trim(), m: "" }; };
    const papers = [];
    let paper = null, part = null, q = null, wait = null, nr = 0, time = null, pics = [];
    const fresh = () => { wait = { text: [], rec: [], key: null }; };
    const ask = (text) => { q = { n: ++nr, q: text, text: wait.text, rec: wait.rec, key: wait.key, opts: [], accept: [], points: [], tasks: [], model: null, pics, time }; part.qs.push(q); fresh(); return q; };
    const line = (s) => { const x = both(s), cut = (y) => (y || "").replace(/^(f2?|m2?): /, ""); return { who: (s.match(/^(f2?|m2?): /) || [])[1], t: cut(x.t), m: cut(x.m), say: breaths(cut(x.t)) }; };
    source.split("\n").forEach((raw, i) => {
      let s = raw.trim();
      if (!s) return;
      const only = s.match(/^\[(\w+)\] (.*)$/);
      if (only) { if (only[1] !== side) return; s = only[2]; }
      const sp = s.indexOf(" "), sign = s.slice(0, sp), rest = s.slice(sp + 1);
      if (sign === "@") { const [id, min] = rest.split(" "); papers.push(paper = { id, min: +min, parts: [] }); nr = 0; return; }
      if (sign === "=") {
        const p = rest.split(" ;; "), w = p[0].split(" ");
        paper.parts.push(part = { skill: w[0], type: w[1], words: w[1] === "write" ? +w[2] : 0, marks: w.includes("x2") || w[1] === "trans" ? 2 : 1, how: { t: p[1 + at], m: p[2 - at] }, tips: [], title: null, text: [], bank: [], rec: [], qs: [] });
        time = null; pics = []; fresh(); return;
      }
      const x = () => both(rest);
      switch (sign) {
        case "i": part.tips.push(x()); break;
        case "#": part.title = x(); break;
        case "|": part.text.push(x()); break;
        case ":": part.bank.push(x()); break;
        case ">>": part.rec.push(line(rest)); break;
        /* When speaking, what the examiner says is the question. */
        case ">": if (part.type === "say") { const l = line(rest); wait.rec.push(l); ask(l); } else wait.rec.push(line(rest)); break;
        case "~": wait.text.push(x()); break;
        case "k": wait.key = x().t; break;
        case "?": ask(x()); break;
        case "*": if (part.bank.length) q.answer = rest.charCodeAt(0) - 65; else q.opts.unshift(x()); break;
        case "-": q.opts.push(x()); break;
        case "+": q.accept.push(...(part.type === "trans" ? [x().t.split(" | ")] : x().t.split(" / "))); break;
        case ".": q.points.push(x()); break;
        case "o": q.tasks.push(x()); break;
        case "m": q.model = x(); break;
        case "p": pics = rest.split(" | "); break;
        case "t": time = rest.split(" ").map(Number); break;
        default: throw new Error(`Exam line ${i + 1}: ${raw.slice(0, 60)}`);
      }
    });
    return { side, other, papers };
  }

  const cache = new Map();
  /** The exam of a level in a language, or null. */
  function get(side, level) {
    const src = (g.EXAM_TEXT || {})[level], k = side + level;
    if (!src || !SIDES.includes(side)) return null;
    if (!cache.has(k)) cache.set(k, Object.assign(parse(src, side), { level }));
    return cache.get(k);
  }
  /** Training for a level's exam: the same kinds of task with advice, as papers named after their skill, or null. */
  function training(side, level) {
    const src = (g.TRAIN_TEXT || {})[level], k = "train" + side + level;
    if (!src || !SIDES.includes(side)) return null;
    if (!cache.has(k)) cache.set(k, Object.assign(parse(src, side), { level }));
    return cache.get(k);
  }
  const levels = (side) => LEVELS.filter((l) => get(side, l));
  const paperOf = (exam, id) => exam.papers.find((p) => p.id === id);
  const skillsOf = (paper) => [...new Set(paper.parts.map((p) => p.skill))];
  /** A question's name in the saved answers: its place in the paper. */
  const each = (paper, fn) => paper.parts.forEach((p, i) => p.qs.forEach((q, j) => fn(q, `${i}.${j}`, p)));

  /** The order in which options are shown: their own places, mixed the same way every time for the same seed. */
  function order(n, seed) {
    let h = 2166136261;
    for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { h = (Math.imul(h ^ (h >>> 13), 1540483477) + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ── marking ── */
  /** A typed answer as compared: small letters, no punctuation, any kind of digits, one space between words. */
  const digits = (s) => s.replace(/\p{Nd}/gu, (c) => { let z = c.codePointAt(0); while (/\p{Nd}/u.test(String.fromCodePoint(z - 1)) && c.codePointAt(0) - z < 9) z--; return String(c.codePointAt(0) - z); });
  const norm = (s, L) => { const x = digits(String(s || "")).normalize("NFC").toLowerCase().replace(/['’]/g, "").replace(/(\d)[.:](?=\d)/g, "$1").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim(); return L.joiner ? (L.dropped ? x.replace(L.dropped, "") : x) : x.replace(/ /g, ""); };
  /** How a text reads in the learner's own letters, if every word of it is known to the course or to the exams. */
  function reading(text, L) {
    if (!L.ownScript) return null;
    const out = [], more = Object.keys(g.EXAM_SOUNDS || {}), all = L.split(text);
    const whole = !all.every((x) => x.sep || (L.find(x.k) || {}).reading) && more.some((w) => text.includes(w));
    /* A word the course does not know is taken out first, since it would spoil how its neighbors are divided. */
    const bits = whole ? text.split(new RegExp(`(${more.sort((a, b) => b.length - a.length).join("|")})`)) : [text];
    for (const bit of bits) {
      if (whole && Object.hasOwn(g.EXAM_SOUNDS, bit)) { out.push(g.EXAM_SOUNDS[bit]); continue; }
      for (const x of L.split(bit)) if (x.sep) { if (/[^\s]/.test(x.t)) out.push(x.t.trim()); } else { const w = L.find(x.k); if (!w || !w.reading) return null; out.push(w.reading); }
    }
    return out.join(" ");
  }
  function sameAs(given, want, L) {
    if (!norm(given, L)) return false;
    if (norm(given, L) === norm(want, L)) return true;
    const r = !L.script.test(given) && reading(want, L);
    return !!r && L.typedKey(given) === L.typedKey(r);
  }
  /** Marks for one answer: { got, of }. */
  function mark(q, part, given, L) {
    const of = part.marks;
    if (part.type === "mc") return { got: given === 0 ? of : 0, of }; /* the right one is always written first */
    if (part.type === "match") return { got: given === q.answer ? of : 0, of };
    if (part.type === "gap") return { got: q.accept.some((a) => sameAs(given, a, L)) ? of : 0, of };
    if (part.type === "trans") {
      const n = norm(given, L);
      return { got: Math.max(0, ...q.accept.map(([a, b]) => (n === norm(`${a} ${b}`, L) ? 2 : n && (n.startsWith(norm(a, L)) || n.endsWith(norm(b, L))) ? 1 : 0))), of };
    }
    return { got: 0, of: 0 };
  }
  /** Marks of a paper by skill, for what can be marked without a person: { r: { got, of } }. */
  function score(paper, answers, L) {
    const out = {};
    each(paper, (q, id, p) => { if (p.type === "write" || p.type === "say") return; const m = mark(q, p, answers[id], L), s = (out[p.skill] = out[p.skill] || { got: 0, of: 0 }); s.got += m.got; s.of += m.of; });
    return out;
  }
  /** The share for a list of marks from 0 to 5 on the criteria of a skill. */
  function judged(skill, marks) {
    if (skill === "w") return marks.reduce((a, b) => a + b, 0) / marks.length / 5;
    const rest = marks.slice(0, -1);
    return (rest.reduce((a, b) => a + b, 0) / rest.length * 2 + marks[marks.length - 1]) / 15;
  }
  /** A share of the marks as points from 0 to 100, in which 60 is always the pass. */
  function points(level, skill, share) {
    const p = PASS[level][skill], s = Math.max(0, Math.min(1, share));
    return Math.round(s < p ? 60 * s / p + 1e-9 - (s / p > 0.99 ? 0.5 : 0) : 60 + 40 * (s - p) / (1 - p));
  }
  /** The result of an exam from { l: [points, when], … }: every paper counts the same, so a strong one makes up for a weak one. */
  function result(level, marks) {
    const skills = Object.keys(PASS[level]), have = skills.filter((k) => marks && marks[k]);
    if (have.length < skills.length) return { skills, have, all: false };
    const total = Math.round(skills.reduce((a, k) => a + marks[k][0], 0) / skills.length);
    return { skills, have, all: true, total, grade: total >= 90 ? "top" : total >= 75 ? "good" : total >= 60 ? "pass" : "below", at: Math.max(...skills.map((k) => marks[k][1])) };
  }
  /** Every line that is spoken in the exams of a language: [who, text, words]. For the voice tools. */
  function spoken(side) {
    const out = [];
    for (const e of LEVELS.flatMap((l) => [get(side, l), training(side, l)]).filter(Boolean)) for (const p of e.papers) for (const part of p.parts) for (const r of [...part.rec, ...part.qs.flatMap((q) => q.rec)]) for (const s of r.say) out.push([r.who, s]);
    return out;
  }
  g.Exams = { LEVELS, SIDES, PASS, CRITERIA, parse, get, training, levels, paperOf, skillsOf, each, order, norm, reading, mark, score, judged, points, result, spoken, breaths };
})(typeof window !== "undefined" ? window : globalThis);
