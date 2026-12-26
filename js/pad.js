/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A place to write with a stylus, a finger or a mouse. Used for the letters on the screen, for free paper and for the
 * printed sheets when they are filled in on a tablet (js/writeviews.js, js/sheetviews.js).
 * Stylus: the line follows the pressure; the eraser end or the side button rubs out; once a stylus has been used, the
 * hand resting on the glass leaves no marks ("only the pen writes", which can be switched off). */
(function (g) {
  "use strict";
  const NS = "http://www.w3.org/2000/svg", KEY = "thailab.penonly";
  const make = (name, attr) => { const n = document.createElementNS(NS, name); for (const k in attr) n.setAttribute(k, attr[k]); return n; };
  /* null: no stylus seen on this device yet. true or false: what the learner wants. */
  let only = null;
  try { const v = localStorage.getItem(KEY); only = v === null ? null : v === "true"; } catch (e) { /* private mode */ }
  const watching = new Set();
  function penOnly(v) {
    if (v === undefined) return only;
    only = v;
    try { localStorage.setItem(KEY, String(v)); } catch (e) { /* private mode */ }
    for (const fn of [...watching]) fn(v);
    return v;
  }
  /** Tell me when a stylus shows up or the choice changes. Gives back a way to stop. */
  const watch = (fn) => { watching.add(fn); return () => watching.delete(fn); };

  /** Make an SVG picture something to write on. pan: with only the pen writing, a finger moves the page.
   * width: thickness of the line in the picture's units. start(), stroke(all strokes), change(): what to do then.
   * Strokes are lists of [x, y] in the picture's units. */
  function on(svg, { width = 9, start, stroke, change, color = "#0b6e5b", pan = false } = {}) {
    const ink = make("g", { class: "penink", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }), tool = { rub: false, width, color };
    let strokes = [], live = null, locked = false, last = 0, slide = null;
    svg.append(ink); svg.classList.add("padon");
    const at = (e) => { const m = svg.getScreenCTM(); if (!m) return [0, 0]; const k = m.a || 1; return [(e.clientX - m.e) / k, (e.clientY - m.f) / k]; };
    /* A stylus reports how hard it is pressed. A finger or a mouse does not, and gets an even line. */
    const thick = (e, before) => { if (e.pointerType !== "pen" || !e.pressure) return tool.width; const w = tool.width * (0.45 + 1.1 * Math.min(1, e.pressure)); return before ? before + (w - before) * 0.35 : w; };
    const r1 = (v) => Math.round(v * 10) / 10;
    function piece(s, w) { s.path = make("path", { d: `M${r1(s.pts[s.pts.length - 1][0])} ${r1(s.pts[s.pts.length - 1][1])}`, stroke: s.color, "stroke-width": r1(w) }); s.d = s.path.getAttribute("d"); s.w = w; s.el.append(s.path); }
    function add(s, e) {
      const q = at(e), p = s.pts[s.pts.length - 1];
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) < tool.width * 0.08) return;
      const w = thick(e, s.w);
      /* One path as long as the thickness stays about the same; a new one, begun where the last one ended, when it changes. */
      if (Math.abs(w - s.w) > tool.width * 0.07) piece(s, w);
      s.pts.push(q); s.d += `L${r1(q[0])} ${r1(q[1])}`; s.path.setAttribute("d", s.d);
    }
    function rub(e) {
      const q = at(e), far = Math.max(tool.width * 1.6, 12 / (svg.getScreenCTM() || { a: 1 }).a), hit = strokes.filter((s) => s.pts.some((p, i) => { const b = s.pts[Math.max(0, i - 1)], n = Math.max(1, Math.ceil(Math.hypot(p[0] - b[0], p[1] - b[1]) / far)); for (let k = 0; k <= n; k++) if (Math.hypot(b[0] + (p[0] - b[0]) * k / n - q[0], b[1] + (p[1] - b[1]) * k / n - q[1]) < far) return true; return false; }));
      if (!hit.length) return;
      for (const s of hit) s.el.remove();
      strokes = strokes.filter((s) => !hit.includes(s)); live.rubbed = true;
    }
    const drop = () => { if (live && live.s) { live.s.el.remove(); strokes = strokes.filter((s) => s !== live.s); } live = null; };
    function down(e) {
      const pen = e.pointerType === "pen";
      if (locked || (e.pointerType === "mouse" && e.button !== 0)) return;
      e.preventDefault();
      if (pen && only === null) penOnly(true);
      if (e.pointerType === "touch" && only) { if (pan && !live && performance.now() - last > 800 && !(e.width > 45)) slide = { id: e.pointerId, y: e.clientY, x: e.clientX, on: false }; return; } /* the hand holding the pen, or a finger that wants to move the page */
      slide = null; if (pen) last = performance.now();
      if (live) { if (!pen || live.pen) return; drop(); } /* a finger that touched down just before the pen */
      if (start) start();
      try { svg.setPointerCapture(e.pointerId); } catch (err) { /* gone already */ }
      /* 32: the eraser end. 2: the button on the side. */
      if (tool.rub || (pen && (e.buttons & 34 || e.button === 5 || e.button === 2))) { live = { id: e.pointerId, pen, rub: true }; rub(e); return; }
      const s = { pts: [at(e)], el: make("g", {}), color: tool.color, w: 0 };
      ink.append(s.el); piece(s, thick(e)); s.d += "h.01"; s.path.setAttribute("d", s.d);
      strokes.push(s); live = { id: e.pointerId, pen, s };
    }
    function move(e) {
      if (slide && e.pointerId === slide.id) { const dy = e.clientY - slide.y; if (slide.on || Math.abs(dy) > 18) { slide.on = true; g.scrollBy(0, -dy); slide.y = e.clientY; } return; }
      if (!live || e.pointerId !== live.id) return;
      const all = e.getCoalescedEvents ? e.getCoalescedEvents() : [], list = all.length ? all : [e];
      for (const q of list) if (live.rub) rub(q); else add(live.s, q);
    }
    function up(e) {
      if (slide && e.pointerId === slide.id) slide = null;
      if (e.pointerType === "pen") last = performance.now();
      if (!live || e.pointerId !== live.id) return;
      const was = live;
      live = null;
      if (was.rub) { if (was.rubbed && change) change(); return; }
      if (stroke) stroke(points());
    }
    /* The system took the touch away: it was a palm, or the start of a gesture. */
    function cancel(e) { slide = null; if (!live || e.pointerId !== live.id) return; if (live.s && live.pen && live.s.pts.length > 3) return up(e); drop(); }
    const points = () => strokes.map((s) => s.pts.map((p) => p.slice()));
    const stop = (e) => e.preventDefault();
    svg.addEventListener("pointerdown", down); svg.addEventListener("pointermove", move); svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", cancel);
    /* No magnifying glass, no text selection, no menu, no double-tap zoom while writing. */
    for (const n of ["touchstart", "touchmove", "contextmenu", "selectstart", "dblclick"]) svg.addEventListener(n, stop, { passive: false });
    return {
      tool, points, el: ink,
      count: () => strokes.length,
      busy: () => !!live,
      undo: () => { const s = strokes.pop(); if (s) { s.el.remove(); if (change) change(); } },
      clear: () => { strokes = []; live = null; ink.replaceChildren(); },
      lock: (v) => { locked = v; },
      /** Bring the ink back to the top after the picture under it was drawn again. */
      top: () => svg.append(ink),
    };
  }

  /** What was written, as a PNG picture. */
  function picture(svg, scale = 2, style = "") {
    const copy = svg.cloneNode(true), [, , w, h] = svg.getAttribute("viewBox").split(" ").map(Number);
    copy.setAttribute("width", w * scale); copy.setAttribute("height", h * scale); copy.setAttribute("xmlns", NS);
    const css = document.createElementNS(NS, "style"); css.textContent = style; copy.prepend(css);
    return new Promise((done, fail) => {
      const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" })), img = new Image();
      img.onload = () => { const c = document.createElement("canvas"); c.width = w * scale; c.height = h * scale; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0); URL.revokeObjectURL(url); c.toBlob((b) => (b ? done(b) : fail(new Error("none"))), "image/png"); };
      img.onerror = () => { URL.revokeObjectURL(url); fail(new Error("none")); };
      img.src = url;
    });
  }
  g.Pad = { on, make, penOnly, watch, picture };
})(window);
