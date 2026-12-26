/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Handwriting: turns a text into the strokes of a pen, and draws them the ways a practice sheet needs: with numbered
 * starts and arrows, dotted for tracing, pale, or only the place to begin. The paths are in js/data/strokes.js; nothing
 * here knows a language. Returns SVG text, so the printed sheets, the screen and the tests all use the same code. */
(function (g) {
  "use strict";
  const book = {}; /* language -> its letters, read once */
  const nums = (s) => s.split(" ").map(Number);
  function read(lang) {
    if (book[lang]) return book[lang];
    const D = (g.STROKES || {})[lang];
    if (!D) return null;
    const list = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, nums(v)]));
    const letters = Object.fromEntries(Object.entries(D.g).map(([k, v]) => { const [w, s] = v.split("|"); return [k, { w: Number(w), strokes: s ? s.split(";").map((x) => { const n = nums(x), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; }) : [] }]; }));
    return (book[lang] = { ...D, letters, base: list(D.base), mark: list(D.mark), on: list(D.on), has: (s, c) => !!s && !!c && s.includes(c) });
  }
  const knows = (lang, text) => { const B = read(lang); return !!B && [...text].every((c) => B.letters[c] || (B.split && B.split[c]) || c === " "); };

  /** A text laid out as written: { w, parts: [{ ch, x, y, strokes }] }. Marks go above and below their letter, and move
   * or shrink where there is little room, as in print. */
  function lay(text, lang) {
    const B = read(lang), out = [];
    let x = 0, seat = null; /* the letter that marks belong to, and the mark now on top of it */
    const put = (ch, px, py) => out.push({ ch: ch.split(".")[0], id: ch, x: px, y: py, strokes: B.letters[ch].strokes });
    const chars = [...text], next = (i) => chars.slice(i + 1, i + 3);
    for (let i = 0; i < chars.length; i++) {
      let c = chars[i];
      if (c === " ") { x += (B.letters[" "] || { w: 260 }).w; seat = null; continue; }
      if (B.split && B.split[c]) { chars.splice(i, 1, ...B.split[c]); c = chars[i]; }
      /* A tone mark typed before the ring it stands on. */
      if (B.has(B.tone, c) && next(i).some((n, k) => k === 0 && B.split && B.split[n])) { const [a, b] = B.split[chars[i + 1]]; chars.splice(i, 2, a, c, b); c = chars[i]; }
      if (!B.letters[c]) continue;
      const above = B.has(B.above, c), tone = B.has(B.tone, c), below = B.has(B.below, c);
      if ((above || tone || below) && seat) {
        if (below) {
          if (B.less[seat.ch]) { const cut = B.less[seat.ch], p = out[seat.at]; p.id = cut; p.strokes = B.letters[cut].strokes; seat.id = cut; }
          const [, bx, by] = B.base[seat.id];
          put(c, seat.x + bx - B.mark[c][0], by);
          continue;
        }
        if (B.lessUp && B.lessUp[seat.id]) { const cut = B.lessUp[seat.id]; out[seat.at].id = cut; out[seat.at].strokes = B.letters[cut].strokes; seat.id = cut; }
        if (seat.top && tone) {
          const small = B.letters[c + ".m"] ? c + ".m" : c, [ox, oy] = B.on[seat.top];
          put(small, seat.topX + ox - B.mark[small][0], seat.topY + oy - B.mark[small][1]);
        } else {
          const id = B.has(B.tall, seat.ch) && B.letters[c + ".n"] ? c + ".n" : c, px = seat.x + B.base[seat.id][0] - B.mark[id][0];
          put(id, px, 0);
          if (above) { seat.top = B.on[id] ? id : c; seat.topX = px; seat.topY = 0; }
        }
        continue;
      }
      put(c, x, 0);
      if (B.base && B.base[c]) seat = { ch: c, id: c, x, at: out.length - 1 };
      x += B.letters[c].w;
    }
    return { w: x, parts: out };
  }

  /* ── along a stroke ── */
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const long = (p) => p.slice(1).reduce((s, q, i) => s + dist(p[i], q), 0);
  /** The point at a distance along a stroke, and the direction there. */
  function along(p, d) {
    for (let i = 1; i < p.length; i++) { const l = dist(p[i - 1], p[i]); if (d <= l || i === p.length - 1) { const t = l ? Math.min(1, d / l) : 0; return { x: p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, y: p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t, a: Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]) }; } d -= l; }
    return { x: p[0][0], y: p[0][1], a: 0 };
  }
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  /* Smooth through the points, but corners stay corners: a turn of more than 32 degrees between two long pieces. */
  function line(p) {
    let d = `M${n1(p[0][0])} ${n1(p[0][1])}`;
    const turn = (i) => { const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]), b = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]); return Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))); };
    const sharp = p.map((_, i) => i === 0 || i === p.length - 1 || turn(i) > 0.56), dir = (i, l) => { const a = p[i - 1], b = p[i + 1], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / n * l / 3, (b[1] - a[1]) / n * l / 3]; };
    for (let i = 1; i < p.length; i++) {
      const l = dist(p[i - 1], p[i]);
      if (sharp[i - 1] && sharp[i]) { d += `L${n1(p[i][0])} ${n1(p[i][1])}`; continue; }
      const u = sharp[i - 1] ? null : dir(i - 1, l), v = sharp[i] ? null : dir(i, l), a = u ? [p[i - 1][0] + u[0], p[i - 1][1] + u[1]] : null, b = v ? [p[i][0] - v[0], p[i][1] - v[1]] : null, A = a || [(p[i - 1][0] * 2 + b[0]) / 3, (p[i - 1][1] * 2 + b[1]) / 3], B = b || [(p[i][0] * 2 + a[0]) / 3, (p[i][1] * 2 + a[1]) / 3];
      d += `C${n1(A[0])} ${n1(A[1])} ${n1(B[0])} ${n1(B[1])} ${n1(p[i][0])} ${n1(p[i][1])}`;
    }
    return d;
  }

  /** Draw a text with its writing line at (x, y), `k` points to a unit.
   * look: "solid", "pale", "dots" (to trace), "start" (only where to begin), "guide" (pale, with numbers and arrows). */
  function draw(text, lang, x, y, k, look = "solid", o = {}) {
    const B = read(lang), L = lay(text, lang), base = B.lines.base, out = [];
    const at = (p, q) => [x + (p.x + q[0]) * k, y - (p.y + q[1] - base) * k], size = k * (B.lines.top - base) / 504 * (B.lines.mid ? 0.8 : 1), pen = o.pen || Math.max(0.9, Math.min(6, size * 62)); /* size: 1 when a letter is 504 points tall */
    let number = 0;
    const flat = L.parts.flatMap((p) => p.strokes.map((s, i) => { const out_ = s.map((q) => at(p, q)); out_.first = i === 0; return out_; }));
    const isDot = (s) => long(s) < 4 * k + 0.01;
    const path = (cls, width, extra = "") => { const d = flat.map((s) => (isDot(s) ? `M${n1(s[0][0])} ${n1(s[0][1])}h.01` : line(s))).join(""); return `<path class="${cls}" d="${d}" stroke-width="${n1(width)}"${extra}/>`; };
    if (look === "solid") out.push(path("ink", pen));
    if (look === "pale" || look === "guide") out.push(path("pale", pen * (look === "guide" ? 1.7 : 1.35)));
    /* Every dot is drawn for itself, evenly from one end of a stroke to the other: a tenth of the ink and file of a dashed line. */
    if (look === "dots") {
      const gap = Math.max(2.1, pen * 1.25), dots = flat.map((s) => { const len = long(s), n = isDot(s) ? 0 : Math.max(1, Math.round(len / gap)), q = []; for (let i = 0; i <= n; i++) { const p = along(s, n ? len * i / n : 0); q.push(`M${n1(p.x)} ${n1(p.y)}h.01`); } return q.join(""); });
      out.push(`<path class="dots" d="${dots.join("")}" stroke-width="${n1(pen * 0.62)}"/>`);
    }
    if (look === "guide") {
      const head = Math.max(2.2, Math.min(9, size * 50)), r = Math.max(2.6, Math.min(8.5, size * 52)), seen = [];
      const tip = (q) => { const c = Math.cos(q.a), s = Math.sin(q.a), P = (u, v) => `${n1(q.x + c * u - s * v)} ${n1(q.y + s * u + c * v)}`; return `<path class="tip" d="M${P(head, 0)}L${P(-head * 0.55, head * 0.62)}L${P(-head * 0.55, -head * 0.62)}Z"/>`; };
      for (const s of flat) {
        const len = long(s);
        if (isDot(s)) continue;
        out.push(`<path class="way" d="${line(s)}" stroke-width="${n1(Math.max(0.5, pen * 0.16))}"/>`);
        const gap = Math.max(head * 7, 130 * size), many = Math.max(1, Math.floor((len - r) / gap));
        for (let i = 1; i <= many; i++) out.push(tip(along(s, r + (len - r) * (i - 0.4) / many)));
      }
      for (const s of flat) {
        number = s.first && B.lines.mid ? 1 : number + 1; /* an alphabet counts afresh for every letter; marks around a letter go on counting */
        let [cx, cy] = s[0];
        /* Two strokes that begin at the same place: the later number steps aside. */
        while (seen.some((q) => dist(q, [cx, cy]) < r * 1.7)) { cx += r * 1.75; if (cx - s[0][0] > r * 6) break; }
        seen.push([cx, cy]);
        out.push(`<circle class="num" cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}"/><text class="numt" x="${n1(cx)}" y="${n1(cy + r * 0.38)}" font-size="${n1(r * 1.25)}" text-anchor="middle">${number}</text>`);
      }
    }
    if (look === "start") for (const s of o.first ? flat.slice(0, 1) : flat) out.push(`<circle class="go" cx="${n1(s[0][0])}" cy="${n1(s[0][1])}" r="${n1(Math.max(1.1, pen * 0.6))}"/>`);
    return out.join("");
  }
  /** How wide a text is, in units. */
  const width = (text, lang) => lay(text, lang).w;
  const lines = (lang) => read(lang).lines;
  /** The lowest and highest points of a text, in units above its writing line. */
  const reach = (text, lang) => { const ys = lay(text, lang).parts.flatMap((p) => p.strokes.flatMap((s) => s.map((q) => p.y + q[1]))), b = read(lang).lines.base; return ys.length ? [Math.min(...ys) - b, Math.max(...ys) - b] : [0, 0]; };
  /* ── what a learner drew ── */
  const near = (q, list) => { let m = Infinity; for (const r of list) { const d = dist(q, r); if (d < m) m = d; } return m; };
  const box = (pts) => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
  const even = (s, step) => { const l = long(s), n = Math.max(1, Math.round(l / step)); return Array.from({ length: n + 1 }, (_, i) => { const q = along(s, l * i / n); return [q.x, q.y]; }); };
  /** The strokes of a text as lists of points in units, measured from its writing line, by letter. */
  const model = (text, lang) => { const b = read(lang).lines.base; return lay(text, lang).parts.flatMap((p) => p.strokes.map((s) => s.map((q) => [p.x + q[0], p.y + q[1] - b]))); };
  /** Written from memory, nobody hits the exact spot: move what was drawn onto the letter and even out its size. Only so
   * far, because a c as tall as a C is a C, and a mark beside its letter is in the wrong place. */
  function settle(mine, want, tall, stiff) {
    const a = box(mine.flat()), b = box(want.flat()), w = Math.max(a[2] - a[0], 1), h_ = Math.max(a[3] - a[1], 1), hold = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const W = Math.max(b[2] - b[0], 1), H = Math.max(b[3] - b[1], 1), sx = stiff || W < tall * 0.2 ? 1 : hold(W / w, 0.6, 1.6), sy = stiff || H < tall * 0.2 ? 1 : hold(H / h_, 0.72, 1.4);
    const give = stiff ? 0.06 : 0.4, up = hold((b[1] + b[3]) / 2 - (a[1] + a[3]) / 2, -tall * give, tall * give), mx = (a[0] + a[2]) / 2, my = (a[1] + a[3]) / 2, tx = (b[0] + b[2]) / 2, ty = my + up;
    return mine.map((s) => s.map(([x, y]) => [tx + (x - mx) * sx, ty + (y - my) * sy]));
  }
  /** What a learner drew, against the path of the pen. mine: strokes of [x, y] in the units of the letter, measured from the
   * writing line. "good", or what to do about it: "start", "off", "short", "dir" (drawn the other way round).
   * free: written without a guide, so place and size may differ. */
  function check(text, lang, mine, { free = false } = {}) {
    const b = read(lang).lines, tall = b.top - b.base, tol = tall * 0.15, step = tol / 2, want = model(text, lang);
    let own = mine.filter((s) => s.length);
    if (!own.length) return "short";
    /* Fewer strokes than the letter has: either some were joined, or one is missing. Then the size is left as it is, or a
     * line without its dot would be stretched until it fits. */
    if (free) own = settle(own, want, tall, own.length < want.length);
    const M = want.map((s) => even(s, step)), drawn = own.map((s) => even(s, step)), all = M.flat(), pts = drawn.flat();
    const on = pts.filter((q) => near(q, all) < tol).length / pts.length;
    /* Traced a little to one side, but well made: that counts too. */
    if (!free && on < 0.97 && apart(text, lang, mine) < 0.2 && check(text, lang, mine, { free: true }) === "good") return "good";
    if (on < 0.8) return !free && dist(pts[0], M[0][0]) > tol * 2 ? "start" : "off";
    /* A short stroke between two others, like the bar of an A, is near them all along: its middle has to be drawn, and drawn
     * in its own direction. */
    const lines_ = drawn.flatMap((s) => s.slice(1).map((q, i) => [(q[0] + s[i][0]) / 2, (q[1] + s[i][1]) / 2, Math.atan2(q[1] - s[i][1], q[0] - s[i][0])]));
    const lost = (s) => { const from = Math.floor(s.length * 0.25), to = Math.max(from + 2, Math.ceil(s.length * 0.75)); let hit = 0, of = 0; for (let i = Math.max(1, from); i < Math.min(s.length, to); i++) { const x = (s[i][0] + s[i - 1][0]) / 2, y = (s[i][1] + s[i - 1][1]) / 2, a = Math.atan2(s[i][1] - s[i - 1][1], s[i][0] - s[i - 1][0]); of++; if (lines_.some((q) => Math.hypot(q[0] - x, q[1] - y) < tol * 1.25 && Math.abs(Math.sin(q[2] - a)) < 0.75)) hit++; } return of > 0 && hit / of < 0.5; };
    /* Every stroke has to be there, the dot of an i and the smallest tone mark too. */
    /* A little stroke, such as a tail, a dot or a mark, only counts with ink that lies nearer to it than to anything else. */
    const whose = pts.map((q) => M.reduce((n, m, k) => (near(q, m) < near(q, M[n]) ? k : n), 0));
    if (M.length > 1 && M.some((s, k) => { const size = long(want[k]); if (size > tol * 4.2) return lost(s) || s.filter((q) => near(q, pts) < tol).length / s.length < 0.7; const own_ = pts.filter((_, i) => whose[i] === k); return !own_.length || s.filter((q) => near(q, own_) < tol * (size < 5 ? 1.5 : 0.95)).length / s.length < 0.62; })) return "short";
    if (all.filter((q) => near(q, pts) < tol).length / all.length < 0.85) return "short";
    /* The way round: along the first stroke, does the pen move on more often than back? */
    let ahead = 0, back = 0;
    const m = M[0], u = drawn[0];
    for (let i = 1; i < u.length; i++) { const at = (q) => m.reduce((n, r, j) => (dist(q, r) < dist(q, m[n]) ? j : n), 0), k = at(u[i - 1]); if (dist(u[i], m[k]) > tol * 3) continue; const f = m[Math.min(m.length - 1, k + 1)], e = m[Math.max(0, k - 1)], v = [u[i][0] - u[i - 1][0], u[i][1] - u[i - 1][1]], way = v[0] * (f[0] - e[0]) + v[1] * (f[1] - e[1]); if (way > 0) ahead++; else if (way < 0) back++; }
    return ahead < back ? "dir" : "good";
  }
  const TURN = 0.3, LIKE = 0.165; /* tried on thousands of letters with a shaky hand: tests/sheettest.js */
  /* Little pieces of the line: where they are and which way they run. */
  const pieces = (strokes, step) => strokes.flatMap((s) => { if (long(s) < 5) return [[s[0][0], s[0][1], null]]; const e = even(s, step); return e.slice(1).map((q, i) => [(q[0] + e[i][0]) / 2, (q[1] + e[i][1]) / 2, Math.atan2(q[1] - e[i][1], q[0] - e[i][0])]); });
  /** How far what was drawn lies from a text, as a share of the height of a letter: 0 is on the line. A piece of line that
   * lies in the right place but runs the wrong way is far off too, which is what tells most letters apart. */
  function apart(text, lang, mine, { free = false } = {}) {
    const b = read(lang).lines, tall = b.top - b.base, step = tall * 0.07, want = model(text, lang), turn = tall * TURN;
    let own = mine.filter((s) => s.length);
    if (!own.length) return Infinity;
    if (free) own = settle(own, want, tall);
    const A = pieces(want, step), B = pieces(own, step), far = (q, list) => { let m = Infinity; for (const r of list) { const d = Math.hypot(q[0] - r[0], q[1] - r[1]); if (d >= m) continue; const v = d + (q[2] === null || r[2] === null ? 0 : turn * Math.abs(Math.sin(q[2] - r[2]))); if (v < m) m = v; } return m; }, mean = (p, l) => p.reduce((n, x) => n + far(x, l) ** 2, 0) / p.length;
    return Math.sqrt((mean(A, B) + mean(B, A)) / 2) / tall;
  }
  /** Which of the others was written instead, if one fits better than the text itself; "" if it is like none of them. */
  function instead(text, lang, mine, others, o = {}) {
    const own = apart(text, lang, mine, o);
    let best = null, least = own;
    for (const c of others) { if (c === text || !knows(lang, c)) continue; const d = apart(c, lang, mine, o); if (d < least * 0.94) { best = c; least = d; } }
    return best && least < LIKE ? best : own > LIKE ? "" : null;
  }
  g.Hand = { check, apart, instead, model, reach, line, knows, lay, draw, width, lines, along, long, read };
})(typeof window !== "undefined" ? window : globalThis);
