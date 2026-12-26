/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The pages for writing by hand: the shelf of practice sheets, one sheet with its choices and the print button, the
 * dictation that belongs to a printed sheet. js/sheets.js makes the paper; js/pad.js lets it be written on, on a tablet. */
(function (g) {
  "use strict";
  /** Fill a box: lists inside lists are fine, and nothing is shown for what is missing. */
  const put = (box, ...kids) => box.replaceChildren(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false));
  g.sheetViews = (x) => {
    const { h, btn, main, t, L, course, speak, chime } = x, { Sheets, Hand, Pad, Voice } = g, W = () => t().wr;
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
      let seed = 1 + Math.floor(Math.random() * 98), wait = 0, filled = () => false;
      const theirs = (letters || "").split(".").filter(Boolean).filter((ch) => { try { return Hand.knows(L().id, ch) && D().info(ch).name; } catch (e) { return false; } }), lists = { mine: met, miss: missed, lesson: () => theirs };
      if (theirs.length && uses("L")) o.set = "lesson"; else if (o.set === "lesson") o.set = "s1";
      const draw = () => {
        const own = lists[o.set] ? lists[o.set]() : null, pages = Sheets.make({ ...mine(), kind: id, set: o.set, letters: uses("L") ? own : null, title: o.set === "lesson" ? T().lessonSet : "", size: o.size, paper: o.paper, seed, word: o.word, own: o.own });
        put(papers, ...svg(pages.join("")));
        [...papers.children].forEach((p, i) => { if (i > 5) p.classList.add("later"); });
        size.textContent = `@page{size:${o.paper === "a4" ? "A4" : "letter"} portrait;margin:0}`;
        info.textContent = `${T().preview}: ${T().pages(pages.length)}. ${pages.length > 6 ? T().many + " " : ""}${T().printTip}`;
        if (play) put(play, dictate(o.set, seed));
        pads = []; at = 0; if (filled()) turnTo(0);
      };
      const choose = (label, options, now, set) => h("label", { class: "pickone" }, h("span", {}, label), h("select", { onchange: (e) => { set(e.target.value); Object.assign(pick, { set: o.set === "lesson" ? pick.set : o.set, size: o.size, paper: o.paper, word: o.word }); draw(); } }, options.map(([v, name]) => h("option", { value: v, selected: String(v) === String(now) }, name))));
      const sets = [...(theirs.length ? [["lesson", T().lessonSet]] : []), ["all", T().allLetters], ...(met().length > 2 ? [["mine", `${T().learned} (${met().length})`]] : []), ...(missed().length > 1 ? [["miss", `${T().missed} (${missed().length})`]] : []), ...D().sets.filter((s) => !(["hunt", "match", "recall", "dictation", "order"].includes(id) && s.kind !== "letter")).map((s) => [s.id, s.title])];
      if (!sets.some((s) => s[0] === o.set) || (id === "dictation" && lists[o.set])) o.set = "s1";
      const area = id === "own" ? h("textarea", { class: "typein", rows: 4, "aria-label": T().ownLabel, placeholder: D().sample, maxlength: 300, oninput: () => { o.own = pick.own = area.value; clearTimeout(wait); wait = setTimeout(draw, 350); } }) : null;
      if (area) area.value = o.own;
      const play = id === "dictation" ? h("div", { class: "noprint" }) : null;
      /* One page at a time, as large as the screen allows, to write on. What was written stays, and is printed with it. */
      const bar = h("div", { class: "fillbar noprint", hidden: true });
      let pads = [], at = 0;
      function turnTo(n) {
        const all = [...papers.children]; at = Math.max(0, Math.min(all.length - 1, n));
        all.forEach((p, i) => p.classList.toggle("off", i !== at));
        if (!pads[at]) pads[at] = Pad.on(all[at], { width: 1.9, pan: true });
        const pad = pads[at], rub = btn("🧽 " + W().rub, (e) => { pad.tool.rub = !pad.tool.rub; e.currentTarget.setAttribute("aria-pressed", String(pad.tool.rub)); }, "btn", { "aria-pressed": String(pad.tool.rub) });
        put(bar, btn("‹", () => turnTo(at - 1), "btn", { "aria-label": W().prev, disabled: at === 0 }), h("b", { role: "status" }, W().page(at + 1, all.length)), btn("›", () => turnTo(at + 1), "btn", { "aria-label": W().next, disabled: at === all.length - 1 }), rub, btn("↶ " + W().undo, () => pad.undo(), "btn"), btn(W().clear, () => pad.clear(), "btn"), btn(W().fillStop, () => fill(false), "btn"));
      }
      function fill(on) {
        root.classList.toggle("filling", on); bar.hidden = !on;
        if (on) { const head = document.querySelector(".top"); bar.style.setProperty("--under", (head ? head.offsetHeight : 0) + "px"); info.textContent = W().fillTip; turnTo(at); bar.scrollIntoView({ block: "start" }); } else for (const p of papers.children) p.classList.remove("off");
      }
      const root = h("div", { class: "col pad wide sheetpage" }, back("#/sheets", T().back), h("h1", { class: "noprint" }, `${kind.icon} ${T().kinds[id][0]}`), h("p", { class: "lead noprint" }, T().kinds[id][1]),
        h("div", { class: "picks noprint" }, uses("L") ? choose(T().letters, id === "dictation" ? sets.filter((s) => !lists[s[0]]) : sets, o.set, (v) => { o.set = v; }) : null, uses("W") ? choose(T().wordsOf, D().words.map((w, i) => [i, w.title]), o.word, (v) => { o.word = Number(v); }) : null, uses("S") ? choose(T().size, Object.entries(T().sizes), o.size, (v) => { o.size = v; }) : null, choose(T().paper, Object.entries(T().papers), o.paper, (v) => { o.paper = v; })),
        area ? h("label", { class: "noprint" }, h("span", { class: "muted small" }, T().ownLabel), area) : null,
        h("div", { class: "row noprint" }, main("✏️ " + W().fill, () => { fill(!root.classList.contains("filling")); }), btn("🖨️ " + T().print, () => { g.Voice.stop(); g.print(); }, "btn"), uses("N") ? btn("🔀 " + T().fresh, () => { seed = 1 + Math.floor(Math.random() * 98); draw(); }, "btn") : null),
        play, bar, info, papers, size);
      filled = () => root.classList.contains("filling");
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

    return { card, shelf, sheet, leave };
  };
})(typeof window !== "undefined" ? window : globalThis);
