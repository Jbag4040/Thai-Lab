/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A shorter form of the progress for the account server, which keeps at most 128 KB a lab. Written out in full, one
 * finished course is well over 100 KB and both are over 400; packed, both fit with room to spare.
 * Lessons done, the review schedule and the day log become text under `q`: records of a fixed width, each beginning
 * with a short code for the lesson or word, written as bits in 64 characters. The rest goes as it is. Codes this version
 * does not know (from a newer one on another device) are carried along untouched in `kept`.
 * open() also accepts the form before this one, `p` (numbers in base 36), and progress saved before either existed. A
 * device still running such a version passes `q` along without reading it. tests/packtest.js runs all of these ways. */
(function (g) {
  "use strict";
  const DAY = 864e5, BASE = 20000; /* days since 1970, minus this: 2024 onward */
  const ABC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_", AT = new Map([...ABC].map((c, i) => [c, i]));
  /* Widths in bits. Lesson: code, score, day, skipped. Word: code, stability x10, difficulty x10, last, days until due,
   * reps, misses. Day: day, points, answers, right. */
  const LESSON = [31, 7, 13, 1], WORD = [31, 14, 7, 13, 11, 4, 4], LOG = [13, 14, 13, 13];
  const chars = (w) => Math.ceil(w.reduce((a, b) => a + b, 0) / 6);
  function put(values, widths) {
    let s = "", hold = 0, n = 0;
    values.forEach((x, i) => {
      const v = Math.min(2 ** widths[i] - 1, Math.max(0, Math.round(x) || 0));
      for (let b = widths[i] - 1; b >= 0; b--) { hold = hold * 2 + (Math.floor(v / 2 ** b) % 2); if (++n === 6) { s += ABC[hold]; hold = n = 0; } }
    });
    return n ? s + ABC[hold * 2 ** (6 - n)] : s;
  }
  function take(s, widths) {
    let at = 0;
    return widths.map((w) => { let v = 0; for (let b = 0; b < w; b++, at++) v = v * 2 + ((AT.get(s[Math.floor(at / 6)]) || 0) >> (5 - (at % 6)) & 1); return v; });
  }
  function code(id) {
    let a = 0x811c9dc5, b = 0x9e3779b9;
    for (let i = 0; i < id.length; i++) { const c = id.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ c, 0x5bd1e995) >>> 0; }
    return ((a ^ (b >>> 7)) >>> 0) % 2176782336 % 2147483648;
  }
  let known = null;
  const names = () => (known = known || {
    words: new Map([...g.PATH.items.keys()].map((id) => [code(id), id])),
    lessons: new Map(g.Langs.ids().flatMap((c) => g.PATH[c].flatMap((s) => s.lessons.map((l) => c + "." + l.id))).map((id) => [code(id), id])),
  });
  const cut = (text, w) => { const s = String(text || ""), out = []; for (let i = 0; i + w <= s.length; i += w) out.push(s.slice(i, i + w)); return out; };

  function close(state) {
    const s = Object.assign({}, state), { words, lessons } = names(), kept = state.kept || {};
    const best = Object.entries(state.best || {}).filter(([k, v]) => v && lessons.has(code(k))).map(([k, v]) => put([code(k), v.pct, (v.at || 0) / DAY - BASE, v.skip ? 1 : 0], LESSON));
    const mem = Object.entries(state.mem || {}).filter(([id, m]) => g.Memory.valid(m) && words.has(code(id))).map(([id, [st, d, last, due, reps, lapses]]) => put([code(id), st * 10, d * 10, last - BASE, due - last, reps, lapses], WORD));
    const log = Object.entries(state.log || {}).filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && Array.isArray(v)).map(([k, v]) => put([Date.parse(k) / DAY - BASE, v[0], v[1], v[2]], LOG));
    for (const k of ["best", "mem", "log", "weak", "kept", "p"]) delete s[k];
    s.q = { v: 2, best: best.join("") + (kept.best || ""), mem: mem.join("") + (kept.mem || ""), log: log.join("") };
    return s;
  }
  /* The older form, read only. */
  function older(p) {
    const num = (s) => parseInt(s, 36) || 0, to31 = (s) => num(s) % 2147483648;
    return {
      best: cut(p.best, 12).map((x) => [to31(x.slice(0, 6)), num(x.slice(6, 8)), num(x.slice(8, 11)), x[11] === "1" ? 1 : 0]),
      mem: cut(p.mem, 18).map((x) => [to31(x.slice(0, 6)), num(x.slice(6, 9)), num(x.slice(9, 11)), num(x.slice(11, 14)), num(x.slice(14, 16)), num(x[16]), num(x[17])]),
      log: cut(p.log, 12).map((x) => [num(x.slice(0, 3)), ...cut(x.slice(3), 3).map(num)]),
    };
  }
  function read(rows, kept) {
    const s = { best: {}, mem: {}, log: {} }, { words, lessons } = names();
    for (const r of rows.best) { const id = lessons.get(r[0]); if (id) s.best[id] = Object.assign({ pct: r[1], at: r[2] ? (r[2] + BASE) * DAY : 0 }, r[3] ? { skip: 1 } : {}); else kept.best += put(r, LESSON); }
    for (const r of rows.mem) { const id = words.get(r[0]), last = r[3] + BASE; if (id) s.mem[id] = [r[1] / 10, r[2] / 10, last, last + r[4], r[5], r[6]]; else kept.mem += put(r, WORD); }
    for (const r of rows.log) s.log[new Date((r[0] + BASE) * DAY).toISOString().slice(0, 10)] = r.slice(1);
    return s;
  }
  function open(data) {
    if (!data || typeof data !== "object" || (!data.p && !data.q)) return data;
    const s = Object.assign({}, data), kept = { best: "", mem: "" }, all = [];
    delete s.p; delete s.q;
    if (data.q) { const row = (k, w) => cut(data.q[k], chars(w)).map((x) => take(x, w)); all.push(read({ best: row("best", LESSON), mem: row("mem", WORD), log: row("log", LOG) }, kept)); }
    if (data.p) all.push(read(older(data.p), kept));
    /* A device still running an older version passes this along and adds its own lists beside it: use both. */
    if (data.best || data.mem || data.log) all.push({ best: data.best, mem: data.mem, log: data.log });
    const m = all.reduce((a, b) => { const x = g.TSync.mergeState(a, b); return { best: x.best, mem: x.mem, log: x.log }; });
    s.best = m.best; s.mem = m.mem; s.log = m.log;
    if (kept.best || kept.mem) s.kept = kept;
    return s;
  }
  g.Pack = { close, open, code };
})(typeof window !== "undefined" ? window : globalThis);
