/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Practice sheets for paper. make(kind, options) returns pages as SVG text, one for each sheet of paper, for the screen,
 * the printer and tests/sheettest.js alike. What they hold comes from js/data/sheets.js, the pen's path from js/hand.js.
 *
 * How they are built: in a study of first graders, the best practice showed the letter with numbered arrows and then had it
 * covered and written from memory (Berninger, University of Washington, 1997). So help fades along every row (arrows,
 * dots, a starting point, nothing), and many sheets ask for letters that are not in sight. */
(function (g) {
  "use strict";
  const { Hand } = g;
  const PAPER = { letter: [612, 792], a4: [595, 842] }, M = 42; /* points; the margin every printer can reach */
  const SIZE = { big: 46, medium: 31, small: 22 }; /* height of a letter's body */
  const KINDS = [
    /* id, icon, group, what can be chosen: L letters, S size, N new version, W word group */
    ["trace", "✍️", "write", "LS"], ["one", "🔍", "write", "L"], ["cover", "🙈", "write", "L"], ["alike", "👯", "write", "N"], ["order", "🧭", "write", "N"],
    ["marks", "🧩", "write", "N"], ["words", "📝", "words", "WS"], ["families", "🎩", "words", ""], ["lines", "📜", "words", "S"], ["numbers", "🔢", "words", "N"], ["own", "🙋", "words", "S"],
    ["hunt", "🔎", "play", "LN"], ["match", "🪢", "play", "LN"], ["recall", "🧠", "play", "LN"], ["dictation", "🎧", "play", "LN"],
    ["cards", "✂️", "keep", "L"], ["chart", "🖼️", "keep", ""], ["log", "☑️", "keep", ""], ["paper", "📄", "keep", "S"],
  ].map(([id, icon, group, uses]) => ({ id, icon, group, uses }));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  /** The same number gives the same sheet, so a dictation can be played for a sheet that is already on paper. */
  function dice(seed) { let a = (seed * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; }
  const mixed = (list, rnd) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

  /* How wide printed text is, near enough to break lines by: marks above and below take no room. */
  const wide = (s, size) => { let w = 0; for (const c of s) w += /\p{M}/u.test(c) ? 0 : /[ilIj.,:;'!| ]/.test(c) ? 0.29 : /[A-ZmwMW]/.test(c) ? 0.68 : c.codePointAt(0) > 0x2000 ? 1.25 : 0.55; return w * size; };
  function wrap(s, size, max, lang) {
    const parts = typeof Intl !== "undefined" && Intl.Segmenter ? [...new Intl.Segmenter(lang, { granularity: "word" }).segment(s)].map((x) => x.segment) : s.split(/(?<= )/), out = [""];
    /* Punctuation stays with the word before it. */
    for (let i = parts.length - 1; i > 0; i--) if (/^[.,:;!?)]+$/.test(parts[i])) { parts[i - 1] += parts[i]; parts.splice(i, 1); }
    for (const p of parts) { const l = out[out.length - 1]; if (l && wide(l + p.trimEnd(), size) > max) out.push(p.trimStart()); else out[out.length - 1] = l + p; }
    return out.map((l) => l.trim()).filter(Boolean);
  }

  /** One set of pages: `o` is { lang, page (language of the instructions), t (texts), paper }. */
  function book(kind, o) {
    const [W, H] = PAPER[o.paper] || PAPER.letter, pages = [], t = o.t;
    let cur = null;
    const text = (s, x, y, size, a = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${size}"${a.end ? ' text-anchor="end"' : a.mid ? ' text-anchor="middle"' : ""} class="${a.cls || "p"}">${esc(s)}</text>`;
    const rule = (x1, y, x2, cls = "rule") => `<path class="${cls}" d="M${n1(x1)} ${n1(y)}H${n1(x2)}"/>`;
    const add = (...s) => { cur.push(...s); };
    function page(title, how, more = {}) {
      cur = []; pages.push(cur);
      const room = more.bare ? W - 2 * M : W - 2 * M - 250, size = Math.max(12.5, Math.min(19, 19 * room / (wide(title, 19) * 1.04)));
      add(text(title, M, M + 15, Math.round(size * 10) / 10, { cls: "h" }));
      if (!more.bare) { const x = W - M - 236; add(text(t.nameLine, x, M + 13, 9.5), rule(x + wide(t.nameLine, 9.5) + 5, M + 15, W - M - 92), text(t.dateLine, W - M - 86, M + 13, 9.5), rule(W - M - 86 + wide(t.dateLine, 9.5) + 5, M + 15, W - M)); }
      let y = M + 34;
      for (const l of how ? wrap(how, 10.5, W - 2 * M, o.page) : []) { add(text(l, M, y, 10.5)); y += 14; }
      return y + 8;
    }
    const finish = () => pages.map((p, i) => `<svg xmlns="http://www.w3.org/2000/svg" class="paper" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t.kinds[kind.id][0])}, ${i + 1} / ${pages.length}">${p.join("")}${text("Thai Lab · jmayo-dev.com/Thai-Lab", M, H - 22, 7.5, { cls: "p soft" })}${text(`${o.code ? o.code + " · " : ""}${i + 1} / ${pages.length}`, W - M, H - 22, 7.5, { cls: "p soft", end: true })}</svg>`);
    return { W, H, M, page, add, text, rule, finish, get left() { return M; }, get right() { return W - M; }, bottom: H - 40 };
  }

  /* ── lines to write on ── */
  function ruler(lang, body) {
    const A = Hand.lines(lang), k = body / ((A.mid || A.top) - A.base) * (A.mid ? 0.62 : 1), up = (v) => (v - A.base) * k;
    return { k, A, top: up(A.top), mid: A.mid ? up(A.mid) : up((A.top + A.base) / 2), above: A.up ? up(A.up) : up(A.top), below: -up(A.down), up };
  }
  /** One writing line: the lines themselves; (x, y) is where the letters stand. */
  function staff(b, r, x1, y, x2, marks) {
    b.add(b.rule(x1, y, x2), b.rule(x1, y - r.top, x2), b.rule(x1, y - r.mid, x2, "mid"));
    if (!r.A.mid && marks) b.add(b.rule(x1, y - r.above, x2, "zone"));
    if (r.A.mid || marks) b.add(b.rule(x1, y + r.below, x2, "zone"));
  }
  const high = (r, marks) => (marks ? r.above : r.top * (r.A.mid ? 1 : 1.32)), deep = (r, marks) => (marks ? r.below : r.below * (r.A.mid ? 0.9 : 0.35));
  const tall = (s) => /\p{M}/u.test(s); /* has marks above or below */
  /* Room above and below the line for these letters: a little more than they need. */
  const room = (r, lang, list) => { const all = list.map((c) => Hand.reach(c, lang)); const m = list.some(tall); return [Math.max(m ? r.above : r.top, ...all.map((a) => a[1] * r.k)) + 3, Math.max(m ? r.below : 3, ...all.map((a) => -a[0] * r.k)) + 3]; };

  /** A text drawn as large as fits in a box, in its middle; `most` is the largest size, in points to a unit. */
  function inside(text, lang, x, y, w, h, most, look = "solid") {
    const [lo, hi] = Hand.reach(text, lang), len = Hand.width(text, lang), body = Math.max(hi, Hand.lines(lang).top) , k = Math.min(most, w / len, h / (body - Math.min(0, lo)));
    return Hand.draw(text, lang, x + (w - len * k) / 2, y + (h - (body - Math.min(0, lo)) * k) / 2 + body * k, k, look);
  }
  /** How much each block on a page may grow so that full pages are filled to the foot. */
  const spread = (space, need, left) => { const n = Math.max(1, Math.floor((space + 1) / need)); return Math.max(0, Math.min(need * 0.45, (space - Math.min(n, Math.max(left, n - 1)) * need) / Math.max(1, Math.min(n, Math.max(left, n - 1))))); };

  /* ── the sheets ── */
  const MAKE = {
    /* A big letter with arrows, then a row that needs less and less help, and a row from memory. */
    trace(b, D, o) {
      const { lang, t } = o, body = SIZE[o.size] * (o.items.some((x) => x.forms.some(tall)) ? 0.74 : 1), r = ruler(lang, body); /* letters with marks need higher lines */
      let y = 0, spare = 0;
      const title = o.set.title;
      const begin = () => { y = b.page(`${t.kinds.trace[0]}: ${title}`, t.how.trace); };
      for (const it of o.items) {
        const marks = it.forms.some(tall), rowsHere = 2, [hi, lo] = room(r, lang, o.items.flatMap((x) => x.forms)), rowH = hi + lo + 9, need = 16 + rowsHere * rowH + 6;
        if (!y || y + need > b.bottom + 1) { begin(); const n = Math.max(1, Math.floor((b.bottom - y) / need)), left = o.items.length - o.items.indexOf(it); spare = left >= n ? Math.min(22, (b.bottom - y - n * need) / n) : Math.min(14, spare); }
        const label = [it.name, it.word && it.word !== it.name ? `${it.word}${it.mean ? " = " + it.mean : ""}` : it.mean, it.cls ? t.cls[it.cls] : ""].filter(Boolean).join(", ");
        b.add(b.text(label + (it.pic ? "  " + it.pic : ""), b.left, y + 10, 10, { cls: "p" }));
        y += 16;
        for (let n = 0; n < rowsHere; n++) {
          const ch = it.forms[Math.min(n, it.forms.length - 1)], base = y + hi, w = Hand.width(ch, lang) * r.k, gap = Math.max(9, body * 0.38);
          staff(b, r, b.left, base, b.right, marks);
          const fits = Math.floor((b.right - b.left - 4) / (w + gap)), fresh = n === 0 || it.forms.length > 1;
          for (let i = 0; i < fits; i++) {
            const share = i / fits, look = fresh ? (i === 0 ? "guide" : share < 0.42 ? "dots" : share < 0.72 ? "start" : null) : i === 0 ? "pale" : share < 0.3 ? "start" : null;
            if (look) b.add(Hand.draw(ch, lang, b.left + 5 + i * (w + gap), base, r.k, look, { first: true }));
          }
          y += rowH;
        }
        y += 6 + spare;
      }
    },
    /* One letter to a page, as large as it goes. */
    one(b, D, o) {
      const { lang, t } = o;
      for (const it of o.items) {
        let y = b.page(it.forms.length > 1 ? it.forms.join(" ") : it.name, t.how.one);
        const half = (b.right - b.left) / it.forms.length, wide1 = Hand.width(it.forms[0], lang), full = ruler(lang, it.forms.length > 1 ? 128 : 170), r = ruler(lang, (it.forms.length > 1 ? 128 : 170) * Math.min(1, (half * 0.56 - 40) / (wide1 * full.k) * (it.forms.length > 1 ? 9 : 1))), marks = it.forms.some(tall), [hi, lo] = room(r, lang, it.forms), base = y + hi + 4;
        it.forms.forEach((ch, i) => { const w = Hand.width(ch, lang) * r.k, x = it.forms.length > 1 ? b.left + i * half + (half - w) / 2 : b.left + 22; staff(b, r, b.left + i * half, base, b.left + (it.forms.length > 1 ? (i + 1) * half - 10 : half * 0.56)); b.add(Hand.draw(ch, lang, x, base, r.k, "guide")); });
        if (it.forms.length === 1) {
          const x = b.left + half * 0.62; let ty = base - r.top + 14;
          if (it.pic) { b.add(b.text(it.pic, x, ty + 34, 46)); ty += 62; }
          for (const [s, size, cls] of [[it.word, 25, "w"], [it.fact.includes(it.mean) ? "" : it.mean, 13, "p"], [it.fact, 11, "p"]]) if (s) for (const l of wrap(s, size, b.right - x, o.page)) { b.add(b.text(l, x, ty + size * 0.6, size, { cls })); ty += size * 1.5; }
        } else b.add(b.text(`${it.pic} ${it.word} = ${it.mean}   ${it.fact}`, b.left, base + r.below + 20, 13));
        y = base + Math.max(lo, it.forms.length > 1 ? r.below + 14 : 0) + 26;
        const s = ruler(lang, 44), [sh, sl] = room(s, lang, it.forms), rows0 = Math.floor((b.bottom - 26 - y) / (sh + sl + 12)), rowH = (b.bottom - 26 - y) / rows0;
        for (let n = 0; n < rows0; n++) {
          const ch = it.forms[n % it.forms.length], bs = y + sh, w = Hand.width(ch, lang) * s.k, gap = 22, fits = Math.floor((b.right - b.left) / (w + gap)), first = n < it.forms.length;
          staff(b, s, b.left, bs, b.right, marks);
          for (let i = 0; i < fits; i++) { const look = first ? (i < fits - 2 ? "dots" : "start") : n < 2 * it.forms.length ? "start" : i === 0 ? "start" : null; if (look) b.add(Hand.draw(ch, lang, b.left + 6 + i * (w + gap), bs, s.k, look, { first: true })); }
          y += rowH;
        }
        b.add(b.text(t.best, b.left, b.bottom - 6, 10.5));
      }
    },
    /* Look, cover, write, check: fold the page and write from memory. */
    cover(b, D, o) {
      const { lang, t } = o, per = o.items.length <= 9 ? Math.max(6, o.items.length) : 8, body = (Hand.lines(lang).mid ? 31 : 38) * (per > 7 ? 0.84 : 1), r = ruler(lang, body);
      for (const group of chunk(o.items, per)) {
        const y0 = b.page(t.kinds.cover[0], t.how.cover), cols = [0, 0.21, 0.42, 0.71, 1].map((v) => b.left + v * (b.right - b.left)), h = (b.bottom - y0 - 24) / per;
        t.coverCols.forEach((s, i) => b.add(b.text(s, (cols[i] + cols[i + 1]) / 2, y0 + 10, 10.5, { mid: true, cls: "p b" })));
        b.add(`<path class="fold" d="M${n1(cols[2])} ${n1(y0 - 2)}V${n1(b.bottom)}"/>`, b.text("✂︎ " + t.fold, cols[2] + 5, y0 + 22, 7.5, { cls: "p soft" }));
        group.forEach((it, i) => {
          const y = y0 + 24 + i * h, ch = it.forms.join(" "), w = Hand.width(ch, lang), k = Math.min(r.k, (cols[1] - cols[0] - 16) / w), q = { k }, rr = k === r.k ? r : ruler(lang, body * k / r.k), base = y + 14 + (h - 14) / 2 + rr.top / 2 - (r.A.mid ? 6 : 3);
          b.add(b.rule(b.left, y, b.right, "cell"), b.text([it.name, it.pic].filter(Boolean).join(" "), cols[0] + 2, y + 12, 9));
          for (let c = 1; c < 4; c++) staff(b, rr, cols[c] + (c > 1 ? 10 : 2), base, cols[c + 1] - 8, tall(ch));
          b.add(Hand.draw(ch, lang, cols[0] + (cols[1] - cols[0] - w * q.k) / 2, base, q.k, "guide"));
          b.add(Hand.draw(ch, lang, cols[1] + (cols[2] - cols[1] - w * q.k) / 2, base, q.k, "dots"));
          b.add(b.text(it.name, cols[2] + 12, y + 12, 9), `<rect class="box" x="${n1(cols[4] - 12)}" y="${n1(y + 4)}" width="10" height="10"/>`);
        });
      }
    },
    /* Letters that are mistaken for each other, side by side: read what differs, find them, write them in turns. */
    alike(b, D, o) {
      const { lang, t, rnd } = o, r = ruler(lang, 30), blockH = 148;
      let y = 1e9;
      for (const set of D.alike) {
        if (y + blockH > b.bottom) y = b.page(t.kinds.alike[0], t.how.alike);
        const big = ruler(lang, 40), base = y + 4 + Math.max(big.top * 1.25, big.above * 0.72);
        let x = b.left;
        for (const ch of set.items) { b.add(Hand.draw(ch, lang, x, base, big.k, "guide")); x += Hand.width(ch, lang) * big.k + 22; }
        wrap(set.tip, 10.5, b.right - x - 8, o.page).forEach((l, i) => b.add(b.text(l, x + 8, base - big.top + 8 + i * 14, 10.5, { cls: "w small" })));
        /* find: circle every one like the first */
        const want = set.items[Math.floor(rnd() * set.items.length)], many = 14, line = mixed(Array.from({ length: many }, (_, i) => (i < 5 ? want : set.items[i % set.items.length])), rnd), s = ruler(lang, 19), fy = base + big.below * (r.A.mid ? 1 : 0.62) + 32;
        b.add(b.text(t.circleAll, b.left, fy - 2, 10), Hand.draw(want, lang, b.left + wide(t.circleAll, 10) + 8, fy, s.k, "solid"));
        const x0 = b.left + wide(t.circleAll, 10) + 52, step = (b.right - x0) / many;
        line.forEach((ch, i) => b.add(Hand.draw(ch, lang, x0 + i * step + 4, fy, s.k, "solid")));
        /* write them by turns */
        const wy = fy + r.top + 24;
        staff(b, r, b.left, wy, b.right);
        let wx = b.left + 6;
        for (let n = 0; wx < b.right - 40; n++) { const ch = set.items[n % set.items.length]; if (n < set.items.length * 2) b.add(Hand.draw(ch, lang, wx, wy, r.k, n < set.items.length ? "dots" : "start", { first: true })); wx += Hand.width(ch, lang) * r.k + 20; }
        y = wy + r.below * (r.A.mid ? 1 : 0.4) + 20;
        b.add(b.rule(b.left, y - 8, b.right, "cell"));
      }
    },
    /* The alphabet in order, with holes in it. */
    order(b, D, o) {
      const { lang, t, rnd } = o, cols = lang && D.all.length > 30 ? 8 : 6;
      [0.35, 0.65].forEach((share) => {
        const y0 = b.page(t.kinds.order[0], t.how.order), rowsN = Math.ceil(D.all.length / cols), w = (b.right - b.left) / cols, h = Math.min(104, (b.bottom - y0 - 40) / rowsN), r = ruler(lang, Math.min(30, h * 0.34)), hide = new Set(mixed(D.all.map((_, i) => i).slice(1), rnd).slice(0, Math.round(D.all.length * share)));
        D.all.forEach((ch, i) => {
          const x = b.left + (i % cols) * w, y = y0 + Math.floor(i / cols) * h, base = y + h / 2 + r.top / 2 + 5, tw = Hand.width(ch, lang) * r.k;
          b.add(`<rect class="cellbox" x="${n1(x + 3)}" y="${n1(y + 3)}" width="${n1(w - 6)}" height="${n1(h - 6)}" rx="5"/>`, b.text(String(i + 1), x + 9, y + 14, 7.5, { cls: "p soft" }));
          if (hide.has(i)) { b.add(b.rule(x + 14, base, x + w - 14), b.rule(x + 14, base - r.mid, x + w - 14, "mid"), b.rule(x + 14, base - r.top, x + w - 14)); const it = D.info(ch); if (it.pic) b.add(b.text(it.pic, x + w - 10, y + 17, 11, { end: true })); }
          else b.add(Hand.draw(ch, lang, x + (w - tw) / 2, base, r.k, "solid"));
        });
        b.add(b.text(t.orderSay, b.left, b.bottom - 8, 10.5));
      });
    },
    /* What goes around a letter: vowels and tone marks; or, for an alphabet with capitals, the partner of each letter. */
    marks(b, D, o) {
      const { lang, t, rnd } = o;
      if (!D.vowels) {
        const list = mixed(D.all, rnd), cols = 3, per = Math.ceil(list.length / cols), y0 = b.page(t.kinds.marks[0], t.how.marks), h = (b.bottom - y0) / per, w = (b.right - b.left) / cols, r = ruler(lang, 27);
        list.forEach((ch, i) => { const x = b.left + Math.floor(i / per) * w, y = y0 + (i % per) * h, base = y + h / 2 + r.top / 2, give = rnd() < 0.5 ? 0 : 1; b.add(b.rule(x, base, x + w - 24), b.rule(x, base - r.mid, x + w - 24, "mid"), b.rule(x, base - r.top, x + w - 24), Hand.draw(ch[give], lang, x + (give ? 70 : 14), base, r.k, "solid"), Hand.draw(ch[1 - give], lang, x + (give ? 14 : 70), base, r.k, "start", { first: true }), b.text(D.info(ch).pic, x + 122, base - 2, 18)); });
        return;
      }
      /* Page by page: where each vowel goes. A dashed square stands for any letter. */
      const holder = D.holder, use = D.common, r = ruler(lang, 27), rowH = r.above + r.below + 21;
      let y = 1e9;
      for (const v of D.vowels) {
        if (y + rowH > b.bottom) y = b.page(t.kinds.marks[0], t.how.marks);
        const base = y + r.above + 13, it = D.info(v), x1 = b.left + 104;
        b.add(b.text(`${it.name}: ${it.mean}`, b.left, y + 8, 9.5));
        staff(b, r, x1, base, b.right, true);
        b.add(Hand.draw(v, lang, b.left + 4, base, Math.min(r.k, 90 / Hand.width(v, lang)), "guide"));
        let x = x1 + 8;
        for (const [i, c] of [...mixed(use, rnd).slice(0, 4), null, null].entries()) {
          const w = Hand.width(v, lang) * r.k + 20;
          if (x + w > b.right) break;
          if (c) { const s = v.split(holder).length === 2 ? v.replace(holder, c) : c + v.slice(v.indexOf(holder) + 1); b.add(Hand.draw(v.indexOf(holder) > 0 ? v.slice(0, v.indexOf(holder)) + c + v.slice(v.indexOf(holder) + 1) : s, lang, x, base, r.k, i < 2 ? "dots" : "pale")); }
          x += w;
        }
        y += rowH;
      }
      /* The marks over the three classes, to finish and to read aloud. */
      let y2 = b.page(t.toneTitle, t.how.tones);
      const s = ruler(lang, 30), tone = Hand.read(lang).tone;
      for (const [cls, ch] of D.tricks) {
        const base = y2 + s.above + 22;
        b.add(b.text(t.cls[cls], b.left, y2 + 12, 11, { cls: "p b" }));
        staff(b, s, b.left, base, b.right, true);
        const forms = ["", ...tone].slice(0, cls === "mid" ? 5 : 3), w = (b.right - b.left) / 5;
        forms.forEach((m, i) => b.add(Hand.draw(ch + m + D.open, lang, b.left + 8 + i * w, base, s.k, i % 2 ? "dots" : "guide")));
        const b2 = base + s.above + s.below + 10;
        staff(b, s, b.left, b2, b.right, true);
        forms.forEach((m, i) => { b.add(Hand.draw(ch + D.open, lang, b.left + 8 + i * w, b2, s.k, "pale")); b.add(b.text(t.addMark(i), b.left + 8 + i * w, b2 + s.below + 11, 8.5)); });
        y2 = b2 + s.below + 26;
      }
    },
    /* Words made only of letters met so far, to trace and then write alone. */
    words(b, D, o) {
      const { lang, t } = o, r = ruler(lang, SIZE[o.size] * 0.86);
      let y = 1e9, spare = 0;
      for (const w of o.words) {
        const rowH = high(r, true) + r.below + 24;
        if (y + rowH > b.bottom) { y = b.page(`${t.kinds.words[0]}: ${o.wordTitle}`, t.how.words); spare = spread(b.bottom - y, rowH, o.words.length - o.words.indexOf(w)); }
        const base = y + 14 + high(r, true), len = Hand.width(w.text, lang) * r.k, gap = 26;
        b.add(b.text([w.pic, w.reading, w.mean].filter(Boolean).join("   "), b.left, y + 10, 10.5));
        staff(b, r, b.left, base, b.right, true);
        for (let i = 0, x = b.left + 6; x + len < b.right && i < 9; i++, x += len + gap) { const look = ["solid", "dots", "pale"][i]; if (look) b.add(Hand.draw(w.text, lang, x, base, r.k, look)); }
        y += rowH + spare;
      }
    },
    /* One ending, many words: only the first letter changes. */
    families(b, D, o) {
      const { lang, t } = o, r = ruler(lang, 34);
      for (const pair of chunk(D.families, 1)) for (const f of pair) {
        let y = b.page(`${t.kinds.families[0]}: -${f.end}`, t.how.families);
        const big = ruler(lang, 62), base = y + big.top + 6;
        staff(b, big, b.left, base, b.left + 250); b.add(Hand.draw("-" + f.end, lang, b.left + 8, base, big.k, "guide"));
        f.words.forEach((w, i) => b.add(b.text(`${w.pic} ${w.text} = ${w.mean}`, b.left + 280, base - big.top + 12 + i * 17, 12)));
        y = base + big.below + 26;
        for (const w of f.words) {
          const bs = y + r.top, len = Hand.width(w.text, lang) * r.k;
          staff(b, r, b.left, bs, b.right);
          b.add(Hand.draw(w.text, lang, b.left + 6, bs, r.k, "dots"), Hand.draw(f.end, lang, b.left + 6 + len + 30 + Hand.width(w.text[0], lang) * r.k, bs, r.k, "pale"), Hand.draw(w.text, lang, b.left + 6 + 2 * (len + 30), bs, r.k, "start", { first: true }));
          y = bs + r.below + 16;
        }
      }
    },
    /* Whole lines to copy: spacing, marks, and where a sentence begins and ends. */
    lines(b, D, o) {
      const { lang, t } = o;
      let y = 1e9, spare = 0;
      for (const l of D.lines) {
        const len = Hand.width(l.text, lang), r0 = ruler(lang, SIZE[o.size] * 0.8), k = Math.min(r0.k, (b.right - b.left - 12) / len), r = ruler(lang, SIZE[o.size] * 0.8 * k / r0.k), one = high(r, true) + r.below + 8, need = 18 + one * 2 + 8;
        if (y + need > b.bottom) { y = b.page(t.kinds.lines[0], t.how.lines); spare = spread(b.bottom - y, need, D.lines.length - D.lines.indexOf(l)); }
        b.add(b.text(`${l.pic} ${l.mean}`, b.left, y + 10, 11));
        for (let i = 0; i < 2; i++) { const base = y + 18 + i * one + high(r, true); staff(b, r, b.left, base, b.right, true); b.add(Hand.draw(l.text, lang, b.left + 6, base, r.k, i ? "start" : "dots", { first: true })); }
        y += need + spare;
      }
    },
    numbers(b, D, o) {
      const { lang, t, rnd } = o, r = ruler(lang, 33);
      let y = b.page(t.kinds.numbers[0], t.how.numbers);
      const rowH = (b.bottom - y) / D.digits.length;
      D.digits.forEach((d, i) => { const base = y + r.top * 1.35, w = Hand.width(d, lang) * r.k + 12; b.add(b.text(`${i}`, b.left, base, 13, { cls: "p b" }), b.text(D.digitWords[i], b.left + 20, base, 12.5, { cls: "w" })); staff(b, r, b.left + 82, base, b.right); for (let j = 0, x = b.left + 90; x + w < b.right; j++, x += w) { const look = j === 0 ? "guide" : j < 6 ? "dots" : j < 9 ? "start" : null; if (look) b.add(Hand.draw(d, lang, x, base, r.k, look, { first: true })); } y += rowH; });
      y = b.page(t.sumsTitle, t.how.sums);
      const write = (n) => String(n).split("").map((c) => D.digits[c]).join(""), s = ruler(lang, 23), cols = 2, rowsN = 9, h = (b.bottom - y) / rowsN;
      for (let i = 0; i < cols * rowsN; i++) {
        const a = 1 + Math.floor(rnd() * (i < 8 ? 5 : 30)), c = 1 + Math.floor(rnd() * (i < 8 ? 4 : 20)), minus = i % 3 === 2 && a > c, x = b.left + (i % cols) * (b.right - b.left) / cols, base = y + Math.floor(i / cols) * h + h / 2 + s.top / 2;
        let px = x + 6; for (const part of [write(a), minus ? "−" : "+", write(c), "="]) { if (/[+=−]/.test(part)) { b.add(b.text(part, px + 2, base - 2, 21, { cls: "p" })); px += 24; } else { b.add(Hand.draw(part, lang, px, base, s.k, "solid")); px += Hand.width(part, lang) * s.k + 8; } }
        b.add(b.rule(px + 2, base, x + (b.right - b.left) / cols - 24), b.rule(px + 2, base - s.top, x + (b.right - b.left) / cols - 24, "mid"));
      }
    },
    /* A name or any words of the learner's own. */
    own(b, D, o) {
      const { lang, t } = o;
      const list = (o.own || D.sample).split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 12);
      let y = 1e9;
      for (const s of list) {
        if (!Hand.knows(lang, s)) { if (y + 40 > b.bottom) y = b.page(t.kinds.own[0], t.how.own); b.add(b.text(t.ownNo(s), b.left, y + 12, 11)); y += 30; continue; }
        const len = Hand.width(s, lang) || 1, r0 = ruler(lang, SIZE[o.size]), k = Math.min(r0.k, (b.right - b.left - 12) / len), r = ruler(lang, SIZE[o.size] * k / r0.k), rowH = high(r, true) + r.below + 10;
        for (let i = 0; i < 4; i++) {
          if (y + rowH > b.bottom) y = b.page(t.kinds.own[0], t.how.own);
          const base = y + high(r, true); staff(b, r, b.left, base, b.right, true);
          const look = ["guide", "dots", "start", null][i], fits = Math.max(1, Math.floor((b.right - b.left - 6) / (len * r.k + 30)));
          if (look) for (let j = 0; j < (i === 0 ? 1 : fits); j++) b.add(Hand.draw(s, lang, b.left + 6 + j * (len * r.k + 30), base, r.k, look, { first: true }));
          y += rowH;
        }
        y += 12;
      }
    },
    /* Find every one of a letter among its look-alikes. */
    hunt(b, D, o) {
      const { lang, t, rnd } = o, find = mixed(o.items, rnd).slice(0, 4), key = [];
      const near = (ch) => { const l = D.alike.filter((a) => a.items.some((x) => ch.includes(x))).flatMap((a) => a.items).filter((x) => !ch.includes(x)); return [...new Set(l)]; };
      for (const two of chunk(find, 2)) {
        let y = b.page(t.kinds.hunt[0], t.how.hunt);
        const boxH = (b.bottom - y - 16) / 2;
        for (const it of two) {
          const others = near(it.ch), pool = others.length > 2 ? others : [...others, ...mixed(o.items.concat(D.all.map(D.info)).filter((x) => x.ch !== it.ch && x.forms.length === it.forms.length), rnd).slice(0, 6).flatMap((x) => x.forms)], cols = 11, rowsN = 6, count = 9 + Math.floor(rnd() * 6), cells = mixed(Array.from({ length: cols * rowsN }, (_, i) => (i < count ? it.forms[i % it.forms.length] : pool[Math.floor(rnd() * pool.length)])), rnd), r = ruler(lang, 21), w = (b.right - b.left) / cols, h = (boxH - 52) / rowsN, big = ruler(lang, 27);
          b.add(b.text(t.find, b.left, y + 24, 12));
          let x = b.left + wide(t.find, 12) + 10;
          for (const f of it.forms) { b.add(Hand.draw(f, lang, x, y + 27, big.k, "solid")); x += Hand.width(f, lang) * big.k + 12; }
          b.add(b.text(`${it.name} ${it.pic}`, x + 6, y + 24, 11), b.text(t.found, b.right - 60, y + 24, 11, { end: true }), b.rule(b.right - 54, y + 26, b.right));
          cells.forEach((ch, i) => { const cw = Hand.width(ch, lang) * r.k; b.add(Hand.draw(ch, lang, b.left + (i % cols) * w + (w - cw) / 2, y + 44 + Math.floor(i / cols) * h + h / 2 + r.top / 2, r.k, "solid")); });
          key.push(`${it.forms.join(" ")}: ${count}`); y += boxH + 6;
        }
      }
      b.add(`<g transform="rotate(180 ${n1(b.W / 2)} ${n1(b.H - 32)})">${b.text(`${t.key}  ${key.join("    ")}`, b.W / 2, b.H - 29, 8, { mid: true, cls: "w small" })}</g>`);
    },
    /* A letter on the left, a picture or a sound on the right. */
    match(b, D, o) {
      const { lang, t, rnd } = o, have = mixed(o.items.filter((x) => x.pic || x.mean), rnd);
      for (const list of chunk(have, 8).filter((l) => l.length > 2).slice(0, 4)) {
        const y0 = b.page(t.kinds.match[0], t.how.match), right = mixed(list, rnd), h = (b.bottom - y0 - 26) / list.length, r = ruler(lang, 33);
        list.forEach((it, i) => {
          const base = y0 + i * h + h / 2 + r.top / 2, ch = it.forms.join(" ");
          b.add(Hand.draw(ch, lang, b.left + 14, base, Math.min(r.k, 90 / Hand.width(ch, lang)), "solid"), `<circle class="go" cx="${n1(b.left + 128)}" cy="${n1(base - r.top / 2)}" r="3.2"/>`);
          const q = right[i], x = b.right - 210, cy = base - r.top / 2;
          b.add(`<circle class="go" cx="${n1(x - 18)}" cy="${n1(cy)}" r="3.2"/>`, q.pic ? b.text(q.pic, x, cy + 12, 32) : "", b.text(q.mean, x + (q.pic ? 50 : 0), cy + 4, 13), b.text(q.sound, x + (q.pic ? 50 : 0), cy + 18, 10, { cls: "p soft" }));
        });
        b.add(`<g transform="rotate(180 ${n1(b.W / 2)} ${n1(b.H - 32)})">${b.text(`${t.key}  ${list.map((it, i) => `${it.forms.join("")} ${right.indexOf(it) + 1}`).join("   ")}`, b.W / 2, b.H - 29, 8, { mid: true, cls: "w small" })}</g>`);
      }
    },
    /* The picture, the name and the sound are given; the letter has to come from memory. */
    recall(b, D, o) {
      const { lang, t, rnd } = o, cols = 3, r = ruler(lang, 34);
      let all = mixed(o.items, rnd);
      while (all.length < 15) all = all.concat(mixed(o.items, rnd)).slice(0, 15);
      for (const list of chunk(all, 15)) {
        const y0 = b.page(t.kinds.recall[0], t.how.recall), rowsN = 5, h = (b.bottom - y0 - 6) / rowsN, w = (b.right - b.left) / cols;
        list.forEach((it, i) => {
          const x = b.left + (i % cols) * w, y = y0 + Math.floor(i / cols) * h, base = y + h - 14 - deep(r, it.forms.some(tall));
          b.add(`<rect class="cellbox" x="${n1(x + 3)}" y="${n1(y + 3)}" width="${n1(w - 6)}" height="${n1(h - 6)}" rx="6"/>`, it.pic ? b.text(it.pic, x + 12, y + 32, 23) : "", b.text(it.name, x + (it.pic ? 46 : 12), y + 21, 11.5, { cls: "p b" }));
          wrap(it.mean && it.mean !== it.name ? it.mean : it.sound, 9.5, w - (it.pic ? 60 : 26), o.page).slice(0, 2).forEach((l, k) => b.add(b.text(l, x + (it.pic ? 46 : 12), y + 34 + k * 11, 9.5)));
          b.add(b.rule(x + 14, base, x + w - 14), b.rule(x + 14, base - r.mid, x + w - 14, "mid"), b.rule(x + 14, base - r.top, x + w - 14));
        });
      }
    },
    /* The app reads letters aloud, the learner writes them. The number on the sheet tells the app what to read. */
    dictation(b, D, o) {
      const { lang, t } = o, list = o.dictated, cols = 4, r = ruler(lang, 34), y0 = b.page(`${t.kinds.dictation[0]} ${o.code}`, t.how.dictation(o.code)), rowsN = Math.ceil(list.length / cols), w = (b.right - b.left) / cols, h = Math.min(116, (b.bottom - y0 - 10) / rowsN);
      list.forEach((it, i) => { const x = b.left + (i % cols) * w, y = y0 + Math.floor(i / cols) * h, base = y + h - 16 - deep(r, tall(it.ch)); b.add(`<rect class="cellbox" x="${n1(x + 3)}" y="${n1(y + 3)}" width="${n1(w - 6)}" height="${n1(h - 6)}" rx="6"/>`, b.text(String(i + 1), x + 10, y + 18, 11, { cls: "p b" }), b.rule(x + 14, base, x + w - 14), b.rule(x + 14, base - r.mid, x + w - 14, "mid"), b.rule(x + 14, base - r.top, x + w - 14), `<rect class="box" x="${n1(x + w - 21)}" y="${n1(y + 9)}" width="10" height="10"/>`); });
      const y1 = b.page(t.key.replace(/:$/, ""), t.how.key), s = ruler(lang, 26);
      list.forEach((it, i) => { const x = b.left + (i % cols) * w, base = y1 + Math.floor(i / cols) * 64 + 44, ch = it.forms.join(" "); b.add(b.text(`${i + 1}`, x + 4, base, 10.5, { cls: "p soft" }), Hand.draw(ch, lang, x + 20, base, Math.min(s.k, 48 / Hand.width(ch, lang)), "solid"), b.text(it.name, x + 20, base + 15, 8.5)); });
    },
    /* Cards to cut out: fold along the middle, glue, and the answer is on the back. */
    cards(b, D, o) {
      const { lang, t } = o, per = o.items.length === 7 ? 7 : 6;
      for (const list of chunk(o.items, per)) {
        const y0 = b.page(t.kinds.cards[0], t.how.cards, { bare: true }), h = (b.bottom - y0) / per, half = (b.right - b.left) / 2;
        list.forEach((it, i) => {
          const y = y0 + i * h, ch = it.forms.join(" "), r = ruler(lang, h * 0.46);
          b.add(`<rect class="cut" x="${n1(b.left)}" y="${n1(y)}" width="${n1(half * 2)}" height="${n1(h)}"/>`, `<path class="fold" d="M${n1(b.left + half)} ${n1(y)}V${n1(y + h)}"/>`, inside(ch, lang, b.left + 14, y + 12, half - 28, h - 24, r.k));
          const x = b.left + half + 18; let ty = y + 26;
          if (it.pic) b.add(b.text(it.pic, b.right - 16, y + 44, 34, { end: true }));
          b.add(b.text(it.name, x, ty, 17, { cls: "p b" })); ty += 22;
          for (const [s, size, cls] of [[it.word && it.word !== it.name ? it.word : "", 18, "w"], [it.mean !== it.name ? it.mean : "", 11.5, "p"], [it.cls ? t.cls[it.cls] : "", 10, "p"]]) if (s) for (const l of wrap(s, size, half - 80, o.page).slice(0, 2)) { b.add(b.text(l, x, ty, size, { cls })); ty += size * 1.25; }
        });
      }
    },
    /* For the wall. */
    chart(b, D, o) {
      const { lang, t } = o, n = D.all.length, cols = n > 30 ? 7 : 5, y0 = b.page(t.chartTitle, t.how.chart, { bare: true });
      const rowsN = D.chartGroups.reduce((s, x) => s + Math.ceil(x.items.length / cols), 0), heads = D.chartGroups.filter((x) => x.title).length * 17, h = (b.bottom - y0 - heads) / rowsN, w = (b.right - b.left) / cols, r = ruler(lang, h * (n > 30 ? 0.36 : 0.3));
      let y = y0;
      for (const grp of D.chartGroups) {
        if (grp.title) { b.add(b.text(t.cls[grp.cls], b.left + 3, y + 12, 11.5, { cls: "p b k-" + grp.cls })); y += 17; }
        grp.items.forEach((ch, i) => { const it = D.info(ch), x = b.left + (i % cols) * w, cy = y + Math.floor(i / cols) * h; b.add(`<rect class="cellbox k-${grp.cls || "none"}" x="${n1(x + 2)}" y="${n1(cy + 2)}" width="${n1(w - 4)}" height="${n1(h - 4)}" rx="5"/>`, inside(ch, lang, x + 5, cy + 7, w - (it.pic ? 28 : 10), h - (n > 30 ? 30 : 42), r.k), it.pic ? b.text(it.pic, x + w - 7, cy + 17, 13, { end: true }) : "", b.text(it.name, x + w / 2, cy + h - (n > 30 ? 14 : 20), n > 30 ? 7.2 : 10, { mid: true }), b.text(n > 30 ? it.mean : `${it.word} = ${it.mean}`, x + w / 2, cy + h - 6, n > 30 ? 6.6 : 9, { mid: true, cls: "p soft" })); });
        y += Math.ceil(grp.items.length / cols) * h;
      }
      if (!D.vowels) return;
      const yv = b.page(t.vowelTitle, t.how.vowels, { bare: true }), c = 5, rn = Math.ceil(D.vowels.length / c), hv = (b.bottom - yv - 104) / rn, wv = (b.right - b.left) / c, s = ruler(lang, 25);
      D.vowels.forEach((v, i) => { const it = D.info(v), x = b.left + (i % c) * wv, cy = yv + Math.floor(i / c) * hv, k = Math.min(s.k, (wv - 16) / Hand.width(v, lang)); b.add(`<rect class="cellbox" x="${n1(x + 2)}" y="${n1(cy + 2)}" width="${n1(wv - 4)}" height="${n1(hv - 4)}" rx="5"/>`, inside(v, lang, x + 7, cy + 6, wv - 14, hv - 36, k), b.text(it.name, x + wv / 2, cy + hv - 17, 10, { mid: true, cls: "p b" }), b.text(it.mean, x + wv / 2, cy + hv - 7, 6.4, { mid: true, cls: "p soft" })); });
      const yn = b.bottom - 92, wn = (b.right - b.left) / D.digits.length;
      D.digits.forEach((d, i) => b.add(`<rect class="cellbox" x="${n1(b.left + i * wn + 2)}" y="${n1(yn)}" width="${n1(wn - 4)}" height="80" rx="5"/>`, Hand.draw(d, lang, b.left + i * wn + (wn - Hand.width(d, lang) * s.k) / 2, yn + 46, s.k, "solid"), b.text(String(i), b.left + i * wn + wn / 2, yn + 70, 11, { mid: true })));
    },
    /* A list to tick: what can be read, written and said, and when it was last checked. */
    log(b, D, o) {
      const { lang, t } = o, all = [...D.all, ...(D.vowels || [])], cols = 2, per = 26;
      for (const list of chunk(all, cols * per)) {
        const y0 = b.page(t.kinds.log[0], t.how.log) + 12, h = (b.bottom - y0) / per, w = (b.right - b.left) / cols, r = ruler(lang, Math.min(15, h * 0.62));
        for (let c = 0; c < Math.ceil(list.length / per); c++) t.logCols.forEach((s, i) => b.add(b.text(s, b.left + c * w + 134 + i * 36, y0 - 4, 7.5, { mid: true })));
        list.forEach((ch, i) => { const x = b.left + Math.floor(i / per) * w, y = y0 + (i % per) * h, it = D.info(ch); b.add(b.rule(x, y + h, x + w - 14, "cell"), inside(ch, lang, x + 2, y + 2, 38, h - 4, r.k), b.text(it.name.slice(0, 15), x + 46, y + h / 2 + 3.5, 8.5)); for (let k = 0; k < 4; k++) b.add(`<rect class="box" x="${n1(x + 129 + k * 36)}" y="${n1(y + h / 2 - 5)}" width="10" height="10"/>`); });
      }
    },
    paper(b, D, o) {
      const { lang, t } = o, r = ruler(lang, SIZE[o.size]);
      let y = b.page(t.kinds.paper[0], t.how.paper);
      for (const rowH = high(r, true) + r.below + 9; y + rowH < b.bottom + 4; y += rowH) staff(b, r, b.left, y + high(r, true), b.right, true);
    },
  };

  /** Which kinds a language has sheets for. */
  const kinds = (lang) => { const D = g.SHEETS && g.SHEETS[lang]; return D ? KINDS.filter((k) => (k.id !== "families" || D.families)) : []; };
  const DICTATED = 16;
  /** What a dictation sheet asks for: the same list for the same code. */
  function dictated(lang, setId, seed) { const D = g.SHEETS[lang], set = setOf(D, setId), rnd = dice(seed), one = mixed(set.items, rnd); let list = one; while (list.length < DICTATED) list = list.concat(mixed(set.items, rnd)); return list.slice(0, DICTATED).map(D.info); }
  function setOf(D, id) { return id === "all" ? { id, title: "", items: D.all } : D.sets.find((s) => s.id === id) || D.sets[0]; }
  /** The pages of a sheet. o: { lang, page, t, kind, set, size, paper, seed, word, own, letters }. `letters` replaces the set. */
  function make(o) {
    const D = g.SHEETS[o.lang], kind = KINDS.find((k) => k.id === o.kind), base = o.letters && o.letters.length ? { id: "mine", title: o.title || o.t.mine, items: o.letters } : setOf(D, o.set), set = { ...base, title: base.title || o.t.allLetters }, seed = o.seed || 1, words = D.words[Math.min(o.word || 0, D.words.length - 1)];
    const code = kind.id === "dictation" ? `${set.id}-${seed}` : "", b = book(kind, { ...o, code });
    MAKE[kind.id](b, D, { size: "medium", ...o, code, set, items: set.items.map(D.info), rnd: dice(seed * 7 + 3), words: words.words, wordTitle: words.title, dictated: kind.id === "dictation" ? dictated(o.lang, set.id, seed) : null });
    return b.finish();
  }
  g.Sheets = { KINDS, kinds, make, dictated, setOf, dice, mixed, wrap };
})(typeof window !== "undefined" ? window : globalThis);
