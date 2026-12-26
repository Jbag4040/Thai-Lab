/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The pages for writing by hand: the shelf of practice sheets, one sheet with its choices and the print button, the
 * dictation that belongs to a printed sheet, and writing a letter on the screen. js/sheets.js makes the paper. */
(function (g) {
  "use strict";
  /** Fill a box: lists inside lists are fine, and nothing is shown for what is missing. */
  const put = (box, ...kids) => box.replaceChildren(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false));
  g.sheetViews = (x) => {
    const { h, btn, main, t, L, course, speak, chime } = x, { Sheets, Hand, Voice } = g;
    const T = () => t().sh, D = () => g.SHEETS[course()], mine = () => ({ lang: L().id, page: L().page, t: T() });
    const back = (href, label) => h("p", { class: "noprint" }, h("a", { href }, "← " + label));
    const svg = (text) => { const d = document.createElement("div"); d.innerHTML = text; return [...d.children]; };
    let gone = () => {};
    const leave = () => { gone(); gone = () => {}; };
    const pick = { set: "s1", size: "medium", paper: null, word: 0, own: "" }; /* kept while the app is open */
    /* Paper: A4 nearly everywhere, Letter in North America and a few places near it. */
    const paperHere = () => { let r = ""; try { r = new Intl.Locale(navigator.language).maximize().region || ""; } catch (e) { /* unknown */ } return /^(US|CA|MX|PH|CO|CL|VE|CR|PA|GT)$/.test(r) ? "letter" : "a4"; };

    /* ── the shelf ── */
    const card = () => h("a", { class: "bigcard", href: "#/sheets" }, h("span", { class: "bigicon", "aria-hidden": "true" }, "✍️"), h("span", {}, h("b", {}, T().title), h("small", {}, T().sub)));
    function shelf() {
      const all = Sheets.kinds(L().id), book = (g.WORKBOOKS || {})[L().id];
      return h("div", { class: "col pad wide" }, back("#/letters", t().letters), h("h1", {}, T().title), h("p", { class: "lead" }, T().intro),
        Object.entries(T().groups).map(([id, name]) => [h("h2", {}, name), h("div", { class: "shelf" }, all.filter((k) => k.group === id).map((k) => h("a", { class: "shelfcard", href: "#/sheets/" + k.id }, h("span", { "aria-hidden": "true" }, k.icon), h("b", {}, T().kinds[k.id][0]), h("small", {}, T().kinds[k.id][1]))))]),
        book ? [h("h2", {}, T().book), h("p", {}, T().bookSub(book.pages)), h("div", { class: "row quick" }, ["letter", "a4"].map((p) => h("a", { class: "btn", href: book[p], target: "_blank", rel: "noopener" }, "📕 " + T().papers[p])))] : null);
    }

    /* The letters a learner has met in lessons, and those the review schedule says are shaky. */
    const met = () => { const s = new Set(x.letters().map((l) => l.ch)); return D().all.filter((ch) => s.has(ch[0])); };
    const missed = () => { const s = new Set(x.letters().filter((l) => l.shaky).map((l) => l.ch)); return D().all.filter((ch) => s.has(ch[0])); };

    /* ── one sheet ── */
    /** `letters`: a set of its own, from a lesson: letters with "." between them. */
    function sheet(id, letters) {
      const kind = Sheets.kinds(L().id).find((k) => k.id === id);
      if (!kind) return shelf();
      leave();
      const uses = (c) => kind.uses.includes(c), o = { ...pick, paper: pick.paper || paperHere() }, papers = h("div", { class: "papers" }), info = h("p", { class: "muted small noprint", role: "status" }), size = h("style", {});
      let seed = 1 + Math.floor(Math.random() * 98), wait = 0;
      const theirs = (letters || "").split(".").filter(Boolean).filter((ch) => { try { return Hand.knows(L().id, ch) && D().info(ch).name; } catch (e) { return false; } }), lists = { mine: met, miss: missed, lesson: () => theirs };
      if (theirs.length && uses("L")) o.set = "lesson"; else if (o.set === "lesson") o.set = "s1";
      const draw = () => {
        const own = lists[o.set] ? lists[o.set]() : null, pages = Sheets.make({ ...mine(), kind: id, set: o.set, letters: uses("L") ? own : null, title: o.set === "lesson" ? T().lessonSet : "", size: o.size, paper: o.paper, seed, word: o.word, own: o.own });
        put(papers, ...svg(pages.join("")));
        [...papers.children].forEach((p, i) => { if (i > 5) p.classList.add("later"); });
        size.textContent = `@page{size:${o.paper === "a4" ? "A4" : "letter"} portrait;margin:0}`;
        info.textContent = `${T().preview}: ${T().pages(pages.length)}. ${pages.length > 6 ? T().many + " " : ""}${T().printTip}`;
        if (play) put(play, dictate(o.set, seed));
      };
      const choose = (label, options, now, set) => h("label", { class: "pickone" }, h("span", {}, label), h("select", { onchange: (e) => { set(e.target.value); Object.assign(pick, { set: o.set === "lesson" ? pick.set : o.set, size: o.size, paper: o.paper, word: o.word }); draw(); } }, options.map(([v, name]) => h("option", { value: v, selected: String(v) === String(now) }, name))));
      const sets = [...(theirs.length ? [["lesson", T().lessonSet]] : []), ["all", T().allLetters], ...(met().length > 2 ? [["mine", `${T().learned} (${met().length})`]] : []), ...(missed().length > 1 ? [["miss", `${T().missed} (${missed().length})`]] : []), ...D().sets.filter((s) => !(["hunt", "match", "recall", "dictation", "order"].includes(id) && s.kind !== "letter")).map((s) => [s.id, s.title])];
      if (!sets.some((s) => s[0] === o.set) || (id === "dictation" && lists[o.set])) o.set = "s1";
      const area = id === "own" ? h("textarea", { class: "typein", rows: 4, "aria-label": T().ownLabel, placeholder: D().sample, maxlength: 300, oninput: () => { o.own = pick.own = area.value; clearTimeout(wait); wait = setTimeout(draw, 350); } }) : null;
      if (area) area.value = o.own;
      const play = id === "dictation" ? h("div", { class: "noprint" }) : null;
      const root = h("div", { class: "col pad wide sheetpage" }, back("#/sheets", T().back), h("h1", { class: "noprint" }, `${kind.icon} ${T().kinds[id][0]}`), h("p", { class: "lead noprint" }, T().kinds[id][1]),
        h("div", { class: "picks noprint" }, uses("L") ? choose(T().letters, id === "dictation" ? sets.filter((s) => !lists[s[0]]) : sets, o.set, (v) => { o.set = v; }) : null, uses("W") ? choose(T().wordsOf, D().words.map((w, i) => [i, w.title]), o.word, (v) => { o.word = Number(v); }) : null, uses("S") ? choose(T().size, Object.entries(T().sizes), o.size, (v) => { o.size = v; }) : null, choose(T().paper, Object.entries(T().papers), o.paper, (v) => { o.paper = v; })),
        area ? h("label", { class: "noprint" }, h("span", { class: "muted small" }, T().ownLabel), area) : null,
        h("div", { class: "row noprint" }, main("🖨️ " + T().print, () => { g.Voice.stop(); g.print(); }), uses("N") ? btn("🔀 " + T().fresh, () => { seed = 1 + Math.floor(Math.random() * 98); draw(); }, "btn") : null),
        play, info, papers, size);
      draw();
      gone = () => { Voice.stop(); clearTimeout(wait); };
      return root;
    }

    /* ── dictation: the app reads what the sheet asks for ── */
    function dictate(set, seed) {
      const box = h("div", { class: "card dict" }), code = h("input", { class: "typein", value: `${set}-${seed}`, "aria-label": T().code, autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
      let run = 0, list = [], i = 0, gap = 5;
      const read = () => { const m = /^\s*([a-z]+\d*)\s*-\s*(\d{1,4})\s*$/i.exec(code.value), id = m && m[1].toLowerCase(); return m && (id === "all" || D().sets.some((s) => s.id === id)) ? Sheets.dictated(L().id, id, Number(m[2])) : null; };
      const status = h("p", { class: "verdict", role: "status" }, " ");
      const show = () => put(box, h("h2", {}, "🔊 " + T().play), h("p", {}, T().playSub), h("div", { class: "picks" }, h("label", { class: "pickone" }, h("span", {}, T().code), code), h("label", { class: "pickone" }, h("span", {}, T().gap), h("select", { onchange: (e) => { gap = Number(e.target.value); } }, [3, 5, 8, 12].map((n) => h("option", { value: n, selected: n === gap }, String(n)))))), main("▶ " + t().play, begin), status);
      async function begin() {
        list = read(); i = 0;
        if (!list) { status.textContent = T().codeBad; return; }
        const me = ++run, at = h("p", { class: "want", role: "status" });
        const say = () => speak(list[i].say, { quiet: true });
        put(box, at, h("div", { class: "row" }, btn("🔊 " + T().hearAgain, say, "btn"), btn("■ " + T().stop, () => { run++; Voice.stop(); show(); }, "btn")));
        for (; i < list.length; i++) {
          at.textContent = T().of(i + 1, list.length);
          for (let n = 0; n < 2; n++) { if (me !== run || !box.isConnected) return; await say(); await Voice.wait(n ? gap * 1000 : 900); }
        }
        if (me !== run || !box.isConnected) return;
        chime("done"); x.did("ear"); x.reward(5); show(); status.textContent = T().dictDone;
      }
      show();
      return box;
    }

    /* ── writing on the screen ── */
    function write(ch) {
      const D0 = D(), it = D0.info(D0.all.find((a) => a.includes(ch)) || ch), forms = it.forms.length > 1 ? it.forms : [ch];
      leave();
      let form = Math.max(0, forms.indexOf(ch)), help = 0, strokes = [], live = null, playing = 0;
      const S = 340, lang = L().id, NS = "http://www.w3.org/2000/svg", pad = document.createElementNS(NS, "svg"), says = h("p", { class: "verdict", role: "status" }, T().watchSub), info = h("div", { class: "center" });
      pad.setAttribute("viewBox", `0 0 ${S} ${S}`); pad.setAttribute("class", "writepad"); pad.setAttribute("role", "img");
      const fit = () => { const A = Hand.lines(lang), [lo, hi] = Hand.reach(forms[form], lang), w = Hand.width(forms[form], lang), span = Math.max(A.top - A.base, hi) - Math.min(0, lo), k = Math.min(230 / span, 260 / w); return { k, x: (S - w * k) / 2, y: (S + span * k) / 2 + Math.min(0, lo) * k, A }; };
      const poly = (s) => { const p = document.createElementNS(NS, "path"); p.setAttribute("class", "mypen"); p.setAttribute("d", s.length > 1 ? "M" + s.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L") : `M${s[0][0]} ${s[0][1]}h.1`); return p; };
      function draw() {
        const f = fit(), top = f.y - (f.A.top - f.A.base) * f.k, midY = f.A.mid ? f.y - (f.A.mid - f.A.base) * f.k : (f.y + top) / 2;
        pad.setAttribute("aria-label", forms[form]);
        pad.innerHTML = `<path class="wrule" d="M16 ${f.y}H${S - 16}M16 ${top}H${S - 16}"/><path class="wrule dash" d="M16 ${midY}H${S - 16}"/>` + (help < 2 ? Hand.draw(forms[form], lang, f.x, f.y, f.k, help ? "dots" : "guide") : "") + (help === 1 ? Hand.draw(forms[form], lang, f.x, f.y, f.k, "start") : "");
        for (const s of strokes) pad.append(poly(s));
      }
      const at = (e) => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * S / r.width, (e.clientY - r.top) * S / r.height]; };
      pad.addEventListener("pointerdown", (e) => { if (playing) stop(); e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (err) { /* gone already */ } live = [at(e)]; strokes.push(live); pad.append(poly(live)); });
      pad.addEventListener("pointermove", (e) => { if (!live) return; for (const q of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) live.push(at(q)); pad.lastChild.replaceWith(poly(live)); });
      for (const n of ["pointerup", "pointercancel"]) pad.addEventListener(n, () => { if (!live) return; live = null; judge(); });
      function judge() {
        const f = fit(), mine_ = strokes.map((s) => s.map(([a, b]) => [(a - f.x) / f.k, (f.y - b) / f.k])), v = Hand.check(forms[form], lang, mine_);
        says.className = "verdict " + (v === "good" ? "good" : "near");
        says.textContent = { good: T().goodTry, start: T().startTry, off: T().offTry, short: T().shortTry, dir: T().dirTry }[v];
        if (v === "good") { chime("right"); if (help === 2) { help = 0; const keep = strokes; draw(); strokes = keep; help = 2; } }
      }
      const stop = () => { playing++; clear(); playing = 0; };
      const clear = () => { strokes = []; live = null; says.className = "verdict"; says.textContent = help === 2 ? it.name : T().startTry; draw(); };
      /* The pen writes the letter by itself, at the speed of a teacher's hand. */
      async function watch() {
        const me = ++playing, f = fit(), keep = help;
        strokes = []; help = 0; draw(); pad.querySelectorAll(".way,.tip,.num,.numt").forEach((n) => n.remove()); help = keep;
        says.className = "verdict"; says.textContent = it.name; speak(it.say, { quiet: true });
        const parts = Hand.lay(forms[form], lang).parts.flatMap((p) => p.strokes.map((s) => s.map((q) => [f.x + (p.x + q[0]) * f.k, f.y - (p.y + q[1] - f.A.base) * f.k])));
        for (const s of parts) {
          const p = document.createElementNS(NS, "path"); p.setAttribute("class", "mypen"); p.setAttribute("d", s.length > 2 || Hand.long(s) > 3 ? Hand.line(s) : `M${s[0][0]} ${s[0][1]}h.1`); pad.append(p);
          const len = Math.max(1, p.getTotalLength()), ms = Math.max(160, len * 3.6), dot = document.createElementNS(NS, "circle");
          dot.setAttribute("r", "9"); dot.setAttribute("class", "pentip"); pad.append(dot); p.style.strokeDasharray = len + " " + len;
          await new Promise((done) => { const t0 = performance.now(); const go = () => { if (me !== playing || !pad.isConnected) return done(); const u = Math.min(1, (performance.now() - t0) / ms), q = p.getPointAtLength(u * len); p.style.strokeDashoffset = String(len * (1 - u)); dot.setAttribute("cx", q.x); dot.setAttribute("cy", q.y); if (u < 1) requestAnimationFrame(go); else done(); }; go(); });
          dot.remove();
          if (me !== playing || !pad.isConnected) return;
          await Voice.wait(260);
        }
        await Voice.wait(700);
        if (me === playing && pad.isConnected) { playing = 0; clear(); }
      }
      const all = D0.all, order = all.findIndex((a) => a.includes(ch)), next = all[(order + 1) % all.length];
      about(info, it);
      function about(box, one) { put(box, h("p", {}, one.pic ? one.pic + " " : null, h("b", {}, one.name), one.mean ? ", " + (one.word ? one.word + " = " : "") + one.mean : null)); }
      clear(); says.textContent = T().startTry;
      gone = () => { playing++; Voice.stop(); };
      return h("div", { class: "col pad writeview" }, back("#/chart", t().letters), h("h1", {}, t().trace), info,
        forms.length > 1 ? x.seg("", forms.map((f, i) => [i, f]), form, (v) => { form = v; clear(); }) : null,
        x.seg(T().tryIt, [[0, "➡️"], [1, "⋯"], [2, "🧠"]].map(([v, icon]) => [v, `${icon} ${T().helps[v]}`]), help, (v) => { help = v; clear(); }), pad, says,
        h("div", { class: "row center" }, btn("▶ " + T().watch, watch, "btn"), btn("🔊 " + t().listen, () => speak(it.say), "btn"), btn(t().clear, () => { playing++; playing = 0; clear(); }, "btn")),
        h("p", { class: "center" }, h("a", { class: "btn", href: "#/write/" + encodeURIComponent(next[0]) }, `${T().nextLetter}: ${next}`)), h("p", { class: "center" }, h("a", { href: "#/sheets/one" }, "🖨️ " + T().sheetFor)));
    }
    return { card, shelf, sheet, write, leave };
  };
})(typeof window !== "undefined" ? window : globalThis);
