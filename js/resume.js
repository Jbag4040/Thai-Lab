/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Keeping an unfinished lesson, so it can be picked up later or on another device.
 * A lesson is stored as short codes rather than whole questions: small enough to sync, and rebuilt from the
 * current lesson data, so a later correction to a word or a different device's voices do no harm.
 * state.part["th.hello-w0"] = { at, i, first, asked, miss: [ids], steps: [codes] }
 * A story keeps { at, ans: { question: option } }. A finished lesson leaves { at } alone, so that a copy from
 * another device cannot bring the old attempt back. */
(function (g) {
  "use strict";
  const KEEP = 20, FORGET = 60 * 864e5;

  const packStep = (s) => (s.type === "hello" ? "h" : s.type === "tip" ? "t" : s.type === "talk" ? "c" : s.type === "teach" ? ["l", s.item.id] : s.type === "match" ? ["m", ...s.pairs.map((p) => p.id)] : ["q", s.id, s.v]);
  const seen = (steps, i) => steps.slice(0, i).some((s) => s.type !== "hello" && s.type !== "tip");
  /* What to store for a run that should go on at step i; null while nothing but the introduction was seen. */
  function pack(run, i, now) {
    if (!seen(run.steps, i)) return null;
    return { at: now, i, first: run.first, asked: run.asked, miss: [...run.retried], steps: run.steps.map(packStep) };
  }
  /* The run again: `lesson` gives the introduction, tip and conversation, `Quiz` the questions. */
  function unpack(p, lesson, pic, Quiz, audio) {
    if (!p || !Array.isArray(p.steps) || !(p.i > 0)) return null;
    const near = new Set((lesson.items || []).map((it) => it.w && it.w.th).filter(Boolean));
    const steps = [];
    let i = 0;
    p.steps.forEach((code, n) => {
      const [kind, ...rest] = Array.isArray(code) ? code : [code];
      const it = Quiz.items.get(rest[0]);
      const s = kind === "h" ? { type: "hello", title: lesson.title, pic } : kind === "t" ? lesson.tip && { type: "tip", tip: lesson.tip } : kind === "c" ? lesson.talk && { type: "talk", talk: lesson.talk }
        : kind === "l" ? it && { type: "teach", item: it } : kind === "q" ? it && Quiz.question(it, audio, rest[1], near) : kind === "m" ? rest.every((id) => Quiz.items.has(id)) && Quiz.match(rest.map((id) => Quiz.items.get(id))) : null;
      if (!s) return; /* no longer in the course */
      steps.push(s);
      if (n < p.i) i++;
    });
    if (!seen(steps, i)) return null;
    return { steps, i, first: p.first || 0, asked: p.asked || 0, retried: new Set(p.miss || []) };
  }

  const live = (p) => !!p && !!(p.steps || p.ans);
  const pct = (p, questions) => (!live(p) ? 0 : Math.max(1, Math.min(99, Math.round(100 * (p.steps ? p.i / p.steps.length : Object.keys(p.ans).length / (questions || 1))))));
  /* Keep the most recent unfinished lessons, and forget old "finished" marks. */
  function prune(part, now) {
    const all = Object.entries(part || {}).filter(([, p]) => p && p.at).sort((a, b) => b[1].at - a[1].at);
    let n = 0;
    return Object.fromEntries(all.filter(([, p]) => (live(p) ? ++n <= KEEP : now - p.at < FORGET)));
  }
  g.Resume = { pack, unpack, live, pct, prune };
})(typeof window !== "undefined" ? window : globalThis);
