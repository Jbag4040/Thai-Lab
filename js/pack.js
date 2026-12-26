/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A shorter form of the progress for the account server, which keeps at most 128 KB a lab. Written out in full, one
 * finished course is about 112 KB and both are over 200; packed, both fit with room to spare.
 * Lessons done, the review schedule and the day log become text under `p`: records of a fixed width, each beginning
 * with a short code for the lesson or word. The rest goes as it is. Codes this version does not know (from a newer
 * one on another device) are carried along untouched in `kept`.
 * open() also accepts progress saved before this existed. tests/packtest.js runs both ways. */
(function (g) {
  "use strict";
  const DAY = 864e5, BASE = 20000; /* days since 1970, minus this: 2024 onward in three characters */
  const put = (x, w) => Math.min(36 ** w - 1, Math.max(0, Math.round(x) || 0)).toString(36).padStart(w, "0"), num = (s) => parseInt(s, 36) || 0;
  /* Widths. Lesson: code 6, score 2, day 3, skipped 1. Word: code 6, stability x10 3, difficulty x10 2, last 3, days until due 2, reps 1, misses 1. */
  const LESSON = 12, WORD = 18;
  function code(id) {
    let a = 0x811c9dc5, b = 0x9e3779b9;
    for (let i = 0; i < id.length; i++) { const c = id.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ c, 0x5bd1e995) >>> 0; }
    return (((a ^ (b >>> 7)) >>> 0) % 2176782336).toString(36).padStart(6, "0");
  }
  let known = null;
  const names = () => (known = known || {
    words: new Map([...g.PATH.items.keys()].map((id) => [code(id), id])),
    lessons: new Map(g.Langs.ids().flatMap((c) => g.PATH[c].flatMap((s) => s.lessons.map((l) => c + "." + l.id))).map((id) => [code(id), id])),
  });
  const cut = (text, w) => { const s = String(text || ""), out = []; for (let i = 0; i + w <= s.length; i += w) out.push(s.slice(i, i + w)); return out; };

  function close(state) {
    const s = Object.assign({}, state), { words, lessons } = names(), kept = state.kept || {};
    const best = Object.entries(state.best || {}).filter(([k, v]) => v && lessons.has(code(k))).map(([k, v]) => code(k) + put(v.pct, 2) + put((v.at || 0) / DAY - BASE, 3) + (v.skip ? 1 : 0));
    const mem = Object.entries(state.mem || {}).filter(([id, m]) => g.Memory.valid(m) && words.has(code(id))).map(([id, [st, d, last, due, reps, lapses]]) => code(id) + put(st * 10, 3) + put(d * 10, 2) + put(last - BASE, 3) + put(due - last, 2) + put(reps, 1) + put(lapses, 1));
    const log = Object.entries(state.log || {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && Array.isArray(v)).map(([k, v]) => put(Date.parse(k) / DAY - BASE, 3) + v.slice(0, 3).map((x) => put(x, 3)).join("").padEnd(9, "0"));
    for (const k of ["best", "mem", "log", "weak", "kept"]) delete s[k];
    s.p = { v: 1, best: best.join("") + (kept.best || ""), mem: mem.join("") + (kept.mem || ""), log: log.join("") };
    return s;
  }
  function open(data) {
    if (!data || typeof data !== "object" || !data.p) return data;
    const s = Object.assign({}, data, { best: {}, mem: {}, log: {} }), { words, lessons } = names(), kept = { best: "", mem: "" };
    delete s.p;
    for (const x of cut(data.p.best, LESSON)) { const id = lessons.get(x.slice(0, 6)), day = num(x.slice(8, 11)); if (id) s.best[id] = Object.assign({ pct: num(x.slice(6, 8)), at: day ? (day + BASE) * DAY : 0 }, x[11] === "1" ? { skip: 1 } : {}); else kept.best += x; }
    for (const x of cut(data.p.mem, WORD)) {
      const id = words.get(x.slice(0, 6)), last = num(x.slice(11, 14)) + BASE;
      if (id) s.mem[id] = [num(x.slice(6, 9)) / 10, num(x.slice(9, 11)) / 10, last, last + num(x.slice(14, 16)), num(x[16]), num(x[17])]; else kept.mem += x;
    }
    for (const x of cut(data.p.log, 12)) s.log[new Date((num(x.slice(0, 3)) + BASE) * DAY).toISOString().slice(0, 10)] = cut(x.slice(3), 3).map(num);
    if (kept.best || kept.mem) s.kept = kept;
    /* A device still running the version before this passes `p` along and adds its own lists beside it: use both. */
    if (data.best || data.mem || data.log) { const m = g.TSync.mergeState({ best: s.best, mem: s.mem, log: s.log }, { best: data.best, mem: data.mem, log: data.log }); s.best = m.best; s.mem = m.mem; s.log = m.log; }
    return s;
  }
  g.Pack = { close, open, code };
})(typeof window !== "undefined" ? window : globalThis);
