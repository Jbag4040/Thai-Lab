/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The check-up: what the learner can use, measured at the start, after 30 days and after 90, so that progress is a
 * number and not a feeling. Three parts: how many of the course's words are known (three from each tenth of the
 * course, in order, until two tenths in a row are lost), sentences understood by ear, and words written from memory.
 * state.tests = [{ at, day, course, words, hear, say }]: day 0 for the first one; hear and say in %. */
(function (g) {
  "use strict";
  const DUE = [30, 90], DAY = 864e5, BANDS = 10, EACH = 3;
  /** Words known, from right and wrong answers per band. With four choices a third as many wrong answers as right ones
   * are lucky guesses; that share is taken off. */
  const estimate = (sizes, marks) => Math.round(marks.reduce((sum, m, i) => sum + sizes[i] * Math.max(0, m.right - m.wrong / 3) / EACH, 0));
  /** Which check-up is due: 0 none taken, 30 or 90, or null. */
  function due(tests, now) {
    if (!tests.length) return 0;
    const first = tests[0].at, days = Math.floor((now - first) / DAY);
    /* A later one makes up for one that was missed. */
    const at = DUE.filter((d) => days >= d).pop();
    return at && !tests.some((x) => (x.at - first) / DAY >= at - 3 && x !== tests[0]) ? at : null;
  }
  g.Checkup = { estimate, due, BANDS, EACH };

  g.checkupViews = function (x) {
    const { h, btn, main, t, L, course, state, save, chime } = x, S = g.Pick.shuffle;
    const put = (el, ...kids) => el.replaceChildren(...kids.flat(3).filter((k) => k != null && k !== false));
    const mine = () => (state().tests || []).filter((k) => k.course === course()).sort((a, b) => a.at - b.at);
    let live = false;
    const leave = () => { live = false; };
    /* The course's words in the order they are taught, in ten parts. */
    function bands() {
      const words = [], had = new Set();
      for (const s of g.PATH[course()]) if (!s.abc && !s.review) for (const l of s.lessons) if (g.PATH.core(l) && l.kind !== "checkpoint") for (const it of l.items) if (it.kind === "word" && !had.has(it)) { had.add(it); words.push(it); }
      const n = Math.ceil(words.length / BANDS);
      return Array.from({ length: BANDS }, (_, i) => words.slice(i * n, (i + 1) * n));
    }
    const lines = () => [...g.Quiz.items.values()].filter((it) => it.kind === "sent" && g.Langs.ofItem(it.id) === L() && it.review && it.tiles.length > 2);
    const keep = (r) => {
      const all = mine(), day = all.length ? Math.floor((r.at - all[0].at) / DAY) : 0;
      state().tests = [...(state().tests || []), Object.assign({ course: course(), day }, r)]; save();
      /* A bare number, with nothing about who (js/count.js): did the lessons work? */
      const when = day < 20 ? "d0" : day < 60 ? "d30" : "d90";
      for (const [k, v] of [["words", r.words / 25], ["hear", r.hear / 5], ["say", r.say / 5]]) x.count("left", course(), `test-${when}-${k}`, Math.min(60, Math.round(v)));
    };

    /** On the first page: a line when a check-up is due. */
    function link() {
      const d = due(mine(), Date.now()), begun = Object.keys(state().best || {}).some((k) => k.startsWith(course() + "."));
      return d ? h("a", { class: "resume", href: "#/test" }, h("b", {}, "📊 " + t().testDue(d)), " ", t().testDueSub) : d === 0 && begun ? h("a", { class: "resume", href: "#/test" }, h("b", {}, "📊 " + t().test), " ", t().testSub) : null;
    }
    function table() {
      const all = mine();
      if (!all.length) return null;
      const top = Math.max(1, ...all.map((r) => r.words));
      return h("div", { class: "tests" }, h("table", {}, h("thead", {}, h("tr", {}, ["", t().testWords, t().testHear, t().testSay].map((k) => h("th", { scope: "col" }, k)))),
        h("tbody", {}, all.map((r, i) => h("tr", {}, h("th", { scope: "row" }, i ? t().testDay(r.day) : t().testFirst), h("td", {}, h("span", { class: "bar" }, h("i", { style: `width:${Math.round(100 * r.words / top)}%` })), h("b", {}, String(r.words))), h("td", {}, r.hear + "%"), h("td", {}, r.say + "%"))))));
    }
    function result() {
      const all = mine(), last = all[all.length - 1], first = all[0], left = DUE.map((d) => Math.ceil(d - (Date.now() - first.at) / DAY)).find((d) => d > 0);
      return [h("h2", {}, t().testDone), all.length > 1 && last.words > first.words ? h("p", { class: "want" }, t().testUp(last.words - first.words)) : null, table(), left ? h("p", { class: "muted" }, t().testNext(left)) : null, main(t().cont, () => { location.hash = "#/"; })];
    }

    function test() {
      live = true;
      const box = h("div", { class: "checkup" }), bar = h("i", { style: "width:0%" }), all = mine();
      const zero = () => { keep({ at: Date.now(), words: 0, hear: 0, say: 0 }); put(box, result()); };
      const step = (part, n, of) => { bar.style.width = `${Math.round(100 * (part + n / of) / 3)}%`; };
      const label = (part) => h("div", { class: "count" }, `${part + 1} / 3  ${t().testPart[part]}`);
      const dunno = (fn) => btn(t().testSkip, fn, "btn wide");
      const alive = () => live && box.isConnected;

      function words() {
        const bs = bands(), marks = [];
        let band = 0, i = 0, pool = S(bs[0]).slice(0, EACH), lost = 0;
        marks[0] = { right: 0, wrong: 0 };
        const next = () => {
          if (!alive()) return;
          if (i >= pool.length) {
            lost = marks[band].right ? 0 : lost + 1; band++; i = 0;
            if (band >= BANDS || lost >= 2) return hear(estimate(bs.map((b) => b.length), marks), bs.slice(0, Math.max(1, band - lost)).flat());
            pool = S(bs[band]).slice(0, EACH); marks[band] = { right: 0, wrong: 0 };
          }
          const it = pool[i++], q = g.Quiz.question(it, false, 0), done = (o) => { if (o !== null) marks[band][o === q.answer ? "right" : "wrong"]++; next(); };
          step(0, band * EACH + i, BANDS * EACH);
          put(box, label(0), h("h2", {}, t().testMean), h("div", { class: "glyph word" }, L().ownScript ? x.rom(it.reading) : it.front), L().ownScript ? h("div", { class: "thai big" }, it.front) : null, h("div", { class: "options" }, q.options.map((o) => btn(o, () => done(o), "opt"))), dunno(() => done(null)));
        };
        next();
      }
      /* Sentences made of words from the part of the course that was reached. */
      function hear(known, reached) {
        const have = new Set(reached.map((it) => it.key)), pool = lines(), fit = S(pool.filter((it) => it.words.length && it.words.every((w) => have.has(w)))), list = (fit.length >= 6 ? fit : S(pool.slice(0, 40))).slice(0, 6);
        let i = 0, right = 0;
        if (!x.voice()) return say(known, 0, reached);
        const next = () => {
          if (!alive()) return;
          const it = list[i++];
          if (!it) return say(known, Math.round(100 * right / list.length), reached);
          step(1, i, list.length);
          const opts = S([it, ...S(pool.filter((k) => k.mean !== it.mean && Math.abs(k.tiles.length - it.tiles.length) < 3)).slice(0, 2)]);
          put(box, label(1), h("h2", {}, t().testHearQ), h("div", { class: "hear" }, btn("🔊", () => x.speak(it.say, { who: it.s.who }), "btn ear", { "aria-label": t().listen })), h("div", { class: "options one" }, opts.map((o) => btn(o.mean, () => { if (o === it) right++; next(); }, "opt"))), dunno(next));
          x.speak(it.say, { who: it.s.who, quiet: true });
        };
        next();
      }
      function say(known, ear, reached) {
        const list = S(reached.filter((it) => !L().little(it.w))).slice(0, 6);
        let i = 0, right = 0;
        const next = () => {
          if (!alive()) return;
          const it = list[i++];
          if (!it) { keep({ at: Date.now(), words: known, hear: ear, say: Math.round(100 * right / Math.max(1, list.length)) }); chime("done"); x.reward(15); bar.style.width = "100%"; put(box, result()); scrollTo(0, 0); return; }
          step(2, i, list.length);
          const q = g.Quiz.question(it, false, 3), go = () => { if (!field.value.trim()) return; if (g.Quiz.correct(q, field.value)) right++; next(); };
          const field = h("input", { class: "typein", placeholder: t().typeHere, "aria-label": t().testSayQ, autocomplete: "off", autocapitalize: "off", spellcheck: "false", onkeydown: (e) => { if (e.key === "Enter") go(); } });
          put(box, label(2), h("h2", {}, t().testSayQ), h("div", { class: "glyph word" }, it.back), field, t().noMarks ? h("p", { class: "muted small" }, t().noMarks) : null, main(t().check, go), dunno(next));
          field.focus({ preventScroll: true });
        };
        next();
      }
      put(box, h("p", {}, t().testIntro), h("p", { class: "muted" }, t().testWhy), main(t().testGo, words), all.length ? null : btn(t().testZero, zero, "btn wide"), all.length ? [h("h2", {}, t().testPast), table()] : null);
      return h("div", { class: "col pad" }, h("p", { class: "back" }, h("a", { href: "#/practice" }, "‹ " + t().practice)), h("h1", {}, "📊 " + t().test), h("p", { class: "lead" }, t().testSub), h("div", { class: "prog" }, bar), box);
    }
    return { test, link, table, leave };
  };
})(typeof window !== "undefined" ? window : globalThis);
