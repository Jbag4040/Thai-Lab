/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Writing on the screen, for people without a printer: #/write shows what there is, #/write/<set>[/<item>] goes through a
 * set of letters, numbers or words with less help each time, #/write/test/<set> asks for them from memory, and
 * #/write/hear, sums, own and free do what their names say. js/pad.js is the surface, js/hand.js checks the strokes.
 * state.talks["th.pen.<letter>"] = [1 arrows, 2 dots, 3 from memory; 0], ["th.write.<set>"] = [tests taken, best %]. */
(function (g) {
  "use strict";
  const put = (box, ...kids) => box.replaceChildren(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false));
  const NS = "http://www.w3.org/2000/svg";
  g.writeViews = (x) => {
    const { h, btn, main, t, L, course, state, save, speak, chime } = x, { Hand, Pad, Voice } = g;
    const T = () => t().wr, D = () => g.SHEETS[course()], lang = () => L().id, type = () => L().type, any = (a) => a[Math.floor(Math.random() * a.length)];
    let turn = 0, gone = [];
    const leave = () => { turn++; for (const fn of gone) fn(); gone = []; Voice.stop(); };
    const back = (href, label) => h("p", {}, h("a", { href }, "← " + label));
    const page = (cls, ...kids) => h("div", { class: "col pad wide writeview " + cls }, kids);
    const like = { row: false, colors: 0, thick: 1, lines: 0, own: "" }; /* kept while the app is open */

    /* ── what there is to write ── */
    const upper = (c) => c !== c.toLowerCase(), cased = (c) => c.toLowerCase() !== c.toUpperCase();
    /* What it could be taken for: everything else of its kind. What was written has to be nearest to the right one. */
    function cousins(ch) {
      const kind = (D().sets.find((s) => s.items.some((c) => c === ch || D().info(c).forms.includes(ch))) || {}).kind;
      return [...new Set(D().sets.filter((s) => s.kind === kind).flatMap((s) => s.items).flatMap((c) => D().info(c).forms))].filter((c) => c !== ch);
    }
    function letter(ch) {
      const i = D().info(ch), size = [...ch].length === 1 && cased(ch) ? (upper(ch) ? T().capital : T().small) : "", alike = cousins(ch);
      return { text: ch, name: i.name + (size ? " " + size : ""), sub: !i.word ? (i.mean !== i.name ? i.mean : "") : i.mean === i.name ? i.word : i.word === i.name ? i.mean : `${i.word} = ${i.mean}`, mean: i.mean !== i.name ? i.mean : "", pic: i.pic, say: i.say, alike, kept: true };
    }
    const word = (w) => ({ text: w.text, name: w.reading || "", sub: w.mean, mean: w.mean, pic: w.pic, say: w.text, word: true, alike: [...new Set(D().words.flatMap((u) => u.words.map((q) => q.text)))].filter((q) => q !== w.text && Math.abs([...q].length - [...w.text].length) < 2).slice(0, 60) });
    const flat = (items) => [...new Set(items.flatMap((c) => D().info(c).forms))].map(letter);
    const seen = (shaky) => { const s = new Set(x.letters().filter((l) => !shaky || l.shaky).map((l) => l.ch)); return D().all.filter((c) => s.has(c[0])); };
    const wordsOf = (i) => { const u = D().words[i]; return u ? u.words.filter((w) => Hand.knows(lang(), w.text)).map(word) : []; };
    /** A set by its name in the address: { id, title, items }. */
    function find(id) {
      const s = D().sets.find((q) => q.id === id), n = /^word-(\d+)$/.exec(id);
      if (s) return { id, title: s.title, items: flat(s.items) };
      if (n && D().words[n[1]]) return { id, title: D().words[n[1]].title, items: wordsOf(Number(n[1])) };
      if (id === "mine" || id === "miss") return { id, title: T()[id], items: flat(seen(id === "miss")) };
      if (id === "all") return { id, title: T().groups.letters, items: flat(D().all) };
      if (id === "own") return { id, title: T().own, items: like.own.split(/\s+/).filter((w) => w && Hand.knows(lang(), w)).slice(0, 20).map((w) => word({ text: w })) };
      return null;
    }
    const rec = (k) => (state().talks || {})[`${course()}.${k}`] || [0, 0];
    const keep = (k, v) => { const o = rec(k); if (v[0] <= o[0] && v[1] <= o[1]) return; state().talks = Object.assign({}, state().talks, { [`${course()}.${k}`]: [Math.max(o[0], v[0]), Math.max(o[1], v[1])] }); save(); };
    const levelOf = (it) => (it.kept ? rec("pen." + it.text)[0] : it.level || 0);
    const raise = (it, n) => { if (it.kept) keep("pen." + it.text, [n, 0]); else it.level = Math.max(it.level || 0, n); };
    const known = (s) => s.items.filter((it) => levelOf(it) > 2).length;
    /* Points for writing: a few for every five letters, so that one page of practice counts like a short lesson. */
    let goods = 0;
    const count = () => { if (++goods % 5 === 0) { x.did("read"); x.reward(5); } };

    /* ── the first page ── */
    const inOrder = () => D().sets.filter((s) => s.kind === "letter" ? /^s/.test(s.id) : true).map((s) => find(s.id));
    const nextSet = (id) => { const all = inOrder(), at = all.findIndex((s) => s.id === id); return [...all.slice(at + 1), ...all.slice(0, Math.max(0, at))].find((s) => known(s) < s.items.length) || null; };
    const card = () => { const first = inOrder().some((s) => known(s)); return h("a", { class: "bigcard writehero", href: "#/write" }, h("span", { class: "heropen", "aria-hidden": "true" }, sample()), h("span", {}, h("b", {}, T().title), h("small", {}, T().sub), h("span", { class: "btn-main herogo" }, "✏️ " + (first ? T().goOn : T().go)))); };
    function sample() {
      const s = document.createElementNS(NS, "svg"), ch = D().info(D().sets[0].items[0]).forms[0], A = Hand.lines(lang()), k = 78 / (A.top - A.base), w = Hand.width(ch, lang()) * k;
      s.setAttribute("viewBox", "0 0 120 120"); s.setAttribute("class", "writepad mini");
      s.innerHTML = `<path class="wrule" d="M8 98H112M8 20H112"/><path class="wrule dash" d="M8 59H112"/>` + Hand.draw(ch, lang(), (120 - w) / 2, 98, k, "guide");
      return s;
    }
    function hub() {
      leave();
      const sets = D().sets.map((s) => ({ ...find(s.id), kind: s.kind })), go = inOrder().find((s) => known(s) < s.items.length) || inOrder()[0];
      const link = (href, icon, name, sub, full) => h("a", { class: "shelfcard" + (full ? " full" : ""), href }, h("span", { class: "bigch " + type(), "aria-hidden": "true" }, icon), h("b", {}, name), h("small", {}, sub));
      const setCard = (s) => { const n = known(s), all = s.items.length; return h("a", { class: "shelfcard", href: "#/write/" + s.id }, h("span", { class: "bigch " + type(), "aria-hidden": "true" }, s.items[0].text), h("b", {}, s.title), h("small", {}, n === all ? "✓ " + T().done : T().level(n, all)), h("i", { class: "thin", "aria-hidden": "true" }, h("i", { style: `width:${100 * n / all}%` }))); };
      const some = (id) => { const s = find(id); return s && s.items.length > 1 ? setCard(s) : null; };
      const more = [link("#/write/test/all", "🧠", T().test, rec("write.all")[0] ? T().best(rec("write.all")[1]) : T().testSub), link("#/write/free", "📄", T().free, T().freeSub), link("#/sheets", "📝", T().sheets, T().sheetsSub)];
      return page("hub", back("#/letters", t().letters), h("h1", {}, T().title), h("p", { class: "lead" }, T().intro),
        h("p", {}, h("a", { class: "btn-main", href: "#/write/" + go.id }, `✏️ ${inOrder().some((s) => known(s)) ? T().goOn : T().go}: ${go.title}`)), penBar(),
        h("h2", {}, T().groups.letters), h("div", { class: "shelf" }, some("miss"), some("mine"), sets.filter((s) => s.kind === "letter").map(setCard)),
        sets.some((s) => s.kind === "vowel" || s.kind === "mark") ? [h("h2", {}, T().groups.marks), h("div", { class: "shelf" }, sets.filter((s) => s.kind === "vowel" || s.kind === "mark").map(setCard))] : null,
        h("h2", {}, T().groups.numbers), h("div", { class: "shelf" }, sets.filter((s) => s.kind === "number").map(setCard), L().number ? link("#/write/hear", "👂", T().hear, rec("write.hear")[0] ? T().best(rec("write.hear")[1]) : T().hearSub) : null, link("#/write/sums", "➕", T().sums, rec("write.sums")[0] ? T().best(rec("write.sums")[1]) : T().sumsSub)),
        h("h2", {}, T().groups.more), h("div", { class: "shelf" }, more),
        h("h2", {}, T().groups.words), h("div", { class: "shelf" }, link("#/write/own", "🖊️", T().own, T().ownSub), D().words.map((u, i) => (wordsOf(i).length ? link("#/write/word-" + i, (u.words.find((w) => w.pic) || { pic: "✏️" }).pic, u.title, u.words.slice(0, 5).map((w) => w.text).join(" ")) : null))));
    }
    /* Shown once a stylus has been used: whether fingers write too. Before that, how a stylus works here. */
    function penBar() {
      const box = h("div", { class: "penbar" });
      const show = () => put(box, Pad.penOnly() === null ? h("p", { class: "muted small" }, T().penTip) : h("label", {}, h("input", { type: "checkbox", checked: Pad.penOnly(), onchange: (e) => Pad.penOnly(e.target.checked) }), " ✒️ " + T().penOnly));
      show(); gone.push(Pad.watch(show));
      return box;
    }

    /* ── one place to write one letter or word ── */
    /** Draws the lines and the help, takes the strokes, says how it went. done(item, help): after a good one. wrong(item). */
    function surface({ done, wrong, start }) {
      const svg = document.createElementNS(NS, "svg"), under = Pad.make("g", {}), says = h("p", { class: "verdict", role: "status" }, " ");
      svg.setAttribute("class", "writepad"); svg.setAttribute("role", "img"); svg.append(under);
      let it = null, help = 0, f = null, wait = 0, fresh = false, over = false, shown = false, playing = 0;
      const pad = Pad.on(svg, { start: () => { clearTimeout(wait); if (playing) halt(); if (fresh) { fresh = false; pad.clear(); shown = false; draw(); } if (start) start(); }, stroke: (s) => judge(s), change: () => { over = false; tell(); } });
      const shape = (it_) => (it_.word ? 2.1 : it_.wide ? 1.7 : 1);
      function fit() {
        const H = 340, W = Math.round(H * shape(it)), A = Hand.lines(lang()), [lo, hi] = Hand.reach(it.text, lang()), w = Hand.width(it.text, lang()), up = Math.max(A.top - A.base, hi), span = up - Math.min(0, lo), k = Math.min(232 / span, (W - 70) / w);
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.aspectRatio = `${W} / ${H}`; svg.classList.toggle("widepad", W > H);
        return { W, H, k, A, x: (W - w * k) / 2, y: (H + span * k) / 2 + Math.min(0, lo) * k };
      }
      function draw(look) {
        const top = f.y - (f.A.top - f.A.base) * f.k, midY = f.A.mid ? f.y - (f.A.mid - f.A.base) * f.k : (f.y + top) / 2, see = (name) => Hand.draw(it.text, lang(), f.x, f.y, f.k, name);
        svg.setAttribute("aria-label", (help === 2 && !shown ? it.name || it.sub : it.text) || T().title);
        under.innerHTML = `<path class="wrule" d="M14 ${f.y}H${f.W - 14}M14 ${top}H${f.W - 14}"/><path class="wrule dash" d="M14 ${midY}H${f.W - 14}"/>` + (look !== undefined ? look : shown ? see("pale") : help === 0 ? see("guide") : help === 1 ? see("dots") + see("start") : "");
      }
      const tell = (text, cls = "") => { says.className = "verdict " + cls; says.textContent = text === undefined ? (help === 2 ? T().startMem : T().start) : text; };
      const units = (s) => s.map((q) => q.map(([a, b]) => [(a - f.x) / f.k, (f.y - b) / f.k]));
      function judge(strokes, final) {
        if (over || !strokes.length) return;
        const free = help === 2, mine = units(strokes), need = Hand.model(it.text, lang()).length, v = Hand.check(it.text, lang(), mine, { free });
        /* From memory: null when nothing else fits better, "" when it is like nothing. */
        const other = free ? Hand.instead(it.text, lang(), mine, it.alike, { free }) : null;
        /* Good, but fewer strokes than the letter has: perhaps joined, perhaps the next one is still to come. */
        if (v === "good" && other === null && !final && strokes.length < need) { clearTimeout(wait); wait = setTimeout(() => { if (!pad.busy() && svg.isConnected) judge(pad.points(), true); }, 1100); tell(T().more); return; }
        if (v === "good" && other === null) { over = true; fresh = true; if (free) { shown = true; draw(); } tell("✓ " + any(T().good), "good"); chime("right"); done(it, help); return; }
        const miss = () => {
          if (!svg.isConnected || pad.busy()) return;
          fresh = true;
          if (free) { shown = true; draw(); }
          tell((other ? T().looks(other) + " " : "") + (free ? T().memNear[other !== null ? (v === "short" ? "short" : "off") : v] : T().near[v]), "near");
          if (wrong) wrong(it, v, other);
        };
        /* Not there yet: a letter of several strokes is judged when it could be complete, and after a moment's thought. */
        clearTimeout(wait);
        if (final) return miss();
        tell(T().more);
        if (strokes.length >= need && !it.word) wait = setTimeout(miss, v === "short" ? 1800 : 1000);
      }
      function halt() { playing = 0; turnPlay++; pad.clear(); pad.lock(false); draw(); tell(); }
      let turnPlay = 0;
      /* The pen writes it by itself, at the speed of a teacher's hand. */
      async function watch() {
        const me = ++turnPlay; clearTimeout(wait); playing = 1; pad.clear(); over = false; fresh = false; shown = false;
        draw(Hand.draw(it.text, lang(), f.x, f.y, f.k, "pale")); tell(it.name || it.sub); if (it.say) speak(it.say, { quiet: true });
        for (const s of Hand.model(it.text, lang()).map((q) => q.map(([a, b]) => [f.x + a * f.k, f.y - b * f.k]))) {
          const p = Pad.make("path", { class: "mypen", d: s.length > 2 || Hand.long(s) > 3 ? Hand.line(s) : `M${s[0][0]} ${s[0][1]}h.1` }), dot = Pad.make("circle", { r: 9, class: "pentip" });
          under.append(p, dot);
          const len = Math.max(1, p.getTotalLength()), ms = Math.max(160, len * 3.4);
          p.style.strokeDasharray = len + " " + len;
          await new Promise((ok) => { const t0 = performance.now(), go = () => { if (me !== turnPlay || !svg.isConnected) return ok(); const u = Math.min(1, (performance.now() - t0) / ms), q = p.getPointAtLength(u * len); p.style.strokeDashoffset = String(len * (1 - u)); dot.setAttribute("cx", q.x); dot.setAttribute("cy", q.y); if (u < 1) requestAnimationFrame(go); else ok(); }; go(); });
          dot.remove();
          if (me !== turnPlay || !svg.isConnected) return;
          await Voice.wait(240);
        }
        await Voice.wait(700);
        if (me === turnPlay && svg.isConnected) halt();
      }
      function clear() { clearTimeout(wait); turnPlay++; playing = 0; over = false; fresh = false; shown = false; pad.clear(); draw(); tell(); }
      gone.push(() => { clearTimeout(wait); turnPlay++; });
      return {
        svg, says, pad, watch, clear, tell,
        set: (item, level) => { it = item; help = level; f = fit(); pad.tool.width = Math.max(3.2, Math.min(9, (f.A.top - f.A.base) * f.k * 0.04)); clear(); },
        check: () => judge(pad.points(), true),
        undo: () => { if (fresh) return clear(); clearTimeout(wait); pad.undo(); },
      };
    }

    /* ── a row of six, like a line on paper ── */
    function rowSurface({ done, start }) {
      const svg = document.createElementNS(NS, "svg"), under = Pad.make("g", {}), says = h("p", { class: "verdict", role: "status" }, " "), LOOK = ["guide", "dots", "dots", "start", "", ""];
      svg.setAttribute("class", "writepad widepad"); svg.setAttribute("role", "img"); svg.append(under);
      let it = null, f = null, right = new Set(), over = false;
      const S = 200, HH = 220, cellOf = (q) => Math.min(f.cols - 1, Math.max(0, Math.floor(q[0] / S))) + f.cols * Math.min(f.rows - 1, Math.max(0, Math.floor(q[1] / HH)));
      const pad = Pad.on(svg, { width: 6, start: () => { if (start) start(); }, stroke: judge, change: () => { right.clear(); judge(pad.points()); } });
      const at = (c) => [(c % f.cols) * S + (S - f.w) / 2, Math.floor(c / f.cols) * HH + f.y];
      function draw() {
        const top = (f.A.top - f.A.base) * f.k, mid = f.A.mid ? (f.A.mid - f.A.base) * f.k : top / 2;
        svg.setAttribute("aria-label", it.text);
        under.innerHTML = Array.from({ length: f.rows }, (_, r) => { const y = r * HH + f.y; return `<path class="wrule" d="M8 ${y}H${f.cols * S - 8}M8 ${y - top}H${f.cols * S - 8}"/><path class="wrule dash" d="M8 ${y - mid}H${f.cols * S - 8}"/>`; }).join("") + LOOK.map((look, c) => { const [a, b] = at(c); return (look ? Hand.draw(it.text, lang(), a, b, f.k, look, { pen: 5 }) : "") + (right.has(c) ? `<text class="cellok" x="${(c % f.cols) * S + S - 26}" y="${Math.floor(c / f.cols) * HH + 26}">✓</text>` : ""); }).join("");
      }
      function judge(strokes) {
        if (over) return;
        let news = null;
        for (let c = 0; c < 6; c++) {
          const own = strokes.filter((s) => cellOf(s[0]) === c), [a, b] = at(c);
          if (!own.length) { right.delete(c); continue; }
          const drawn = own.map((s) => s.map(([p, q]) => [(p - a) / f.k, (b - q) / f.k])), free = c > 2; let v = Hand.check(it.text, lang(), drawn, { free });
          if (v === "good" && free && Hand.instead(it.text, lang(), drawn, it.alike, { free }) !== null) v = "off";
          if (v === "good") { if (!right.has(c)) { right.add(c); chime("right"); } } else { right.delete(c); if (own.length >= Hand.model(it.text, lang()).length && own[own.length - 1] === strokes[strokes.length - 1]) news = v; }
        }
        draw();
        says.className = "verdict " + (news ? "near" : right.size ? "good" : ""); says.textContent = news ? T().near[news] : T().of(right.size, 6);
        if (right.size === 6) { over = true; says.textContent = "✓ " + any(T().good); done(it, 1); }
      }
      function clear() { over = false; right = new Set(); pad.clear(); draw(); says.className = "verdict"; says.textContent = T().start; }
      return {
        svg, says, pad, clear, check: () => judge(pad.points()), undo: () => { over = false; pad.undo(); },
        set: (item) => { it = item; const cols = g.innerWidth < 1000 ? 3 : 6, A = Hand.lines(lang()), [lo, hi] = Hand.reach(it.text, lang()), span = Math.max(A.top - A.base, hi) - Math.min(0, lo), w0 = Hand.width(it.text, lang()), k = Math.min(150 / span, 160 / w0); f = { cols, rows: 6 / cols, A, k, w: w0 * k, y: (HH + span * k) / 2 + Math.min(0, lo) * k }; svg.setAttribute("viewBox", `0 0 ${cols * S} ${f.rows * HH}`); svg.style.aspectRatio = `${cols * S} / ${f.rows * HH}`; clear(); },
      };
    }

    /* ── through a set, with less help each time ── */
    function player(set, from) {
      leave();
      const me = turn, items = set.items;
      let i = Math.max(0, from ? items.findIndex((it) => it.text === from) : items.findIndex((it) => levelOf(it) < 3)), help = Math.min(2, levelOf(items[i])), row = like.row && !items[0].word, wait = 0, pad = null;
      const strip = h("div", { class: "strip", role: "group", "aria-label": set.title }), info = h("div", { class: "winfo" }), holder = h("div", { class: "padbox" }), steps = h("div", {}), tools = h("div", { class: "row center" }), end = h("div", { class: "center" });
      const still = () => clearTimeout(wait);
      const go = (n, lvl) => { still(); i = (n + items.length) % items.length; help = lvl === undefined ? Math.min(2, levelOf(items[i])) : lvl; show(); };
      function onGood(it, lvl) {
        raise(it, lvl + 1); count(); marks();
        const left = items.some((q) => levelOf(q) < 3);
        wait = setTimeout(() => { if (me !== turn || !holder.isConnected) return; if (row) return go(i + 1, 0); if (lvl < 2) { help = lvl + 1; return show(); } if (!left) return finish(); let n = i + 1; while (levelOf(items[n % items.length]) > 2) n++; go(n); }, 1300);
      }
      function marks() { put(strip, items.map((it, n) => { const v = levelOf(it), hide = n === i && help === 2 && !row; return btn([h("span", { class: type() }, hide ? "?" : it.text), h("small", { "aria-hidden": "true" }, "●".repeat(v) + "○".repeat(3 - v))], () => go(n), "lchip" + (n === i ? " now" : ""), { "aria-label": `${hide ? it.name : it.text} ${v} / 3`, "aria-current": n === i ? "true" : null }); })); const now = strip.children[i]; if (now) strip.scrollTo({ left: now.offsetLeft - strip.clientWidth / 2 + now.offsetWidth / 2, behavior: "smooth" }); }
      function build() {
        pad = (row ? rowSurface : surface)({ done: onGood, start: still });
        put(holder, pad.svg, pad.says);
        put(tools, row ? null : btn("▶ " + T().watch, () => { still(); pad.watch(); }, "btn"), items[i].say ? btn("🔊 " + T().listen, () => speak(items[i].say), "btn") : null, btn("↶ " + T().undo, () => { still(); pad.undo(); }, "btn"), btn(T().clear, () => { still(); pad.clear(); }, "btn"), row ? null : btn("✓ " + T().check, () => pad.check(), "btn"));
      }
      function show() {
        const it = items[i];
        put(end); marks();
        put(info, h("p", {}, it.pic ? h("span", { class: "bigpic", "aria-hidden": "true" }, it.pic + " ") : null, it.name ? h("b", {}, it.name) : null, ((s) => (s ? (it.name ? ", " : "") + s : null))(help === 2 && !it.word && !row ? it.mean : it.sub)));
        put(steps, row ? null : x.seg(T().help, ["➡️", "⋯", "🧠"].map((c, n) => [n, `${c} ${T().helps[n]}`]), help, (v) => { still(); help = v; show(); }));
        pad.set(it, help);
      }
      function finish() { chime("done"); x.reward(8); const n = nextSet(set.id); put(end, h("h2", {}, "🎉 " + T().setDone), h("div", { class: "row center" }, items[0].kept ? h("a", { class: "btn", href: "#/write/test/" + set.id }, "🧠 " + T().testOf) : null, n ? h("a", { class: "btn-main", href: "#/write/" + n.id }, `${T().nextSet}: ${n.title}`) : h("a", { class: "btn-main", href: "#/write" }, T().all))); end.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      gone.push(still);
      build();
      const root = page("play", h("div", { class: "row between" }, h("a", { href: "#/write" }, "← " + T().title), h("h1", {}, set.title)), strip, info, steps, holder, tools,
        h("div", { class: "row center" }, btn("‹ " + T().prev, () => go(i - 1), "btn"), btn(T().next + " ›", () => go(i + 1), "btn"), items[0].word ? null : btn(row ? "▢ " + T().big : "▦ " + T().row, (e) => { still(); row = like.row = !row; e.currentTarget.textContent = row ? "▢ " + T().big : "▦ " + T().row; build(); show(); }, "btn")), end, penBar());
      show();
      return root;
    }

    /* ── from memory: letters by name, numbers by ear, sums ── */
    /** rounds: { it, ask(): what to show, say }. One try each; after a mistake the letter is written once over the dots. */
    function test(id, title, sub, make) {
      leave();
      const me = turn, box = h("div", { class: "padbox" }), root = page("play", back("#/write", T().title), h("h1", {}, title), h("p", { class: "muted" }, sub), box, penBar());
      function run() {
        const rounds = make(), bad = new Map();
        let n = 0, good = 0, first = true, wait = 0;
        const later = (fn, ms) => { clearTimeout(wait); wait = setTimeout(() => { if (me === turn && box.isConnected) fn(); }, ms); };
        gone.push(() => clearTimeout(wait));
        function next() { n++; if (n < rounds.length) return ask(); const pct = Math.round(100 * good / rounds.length); keep("write." + id, [rec("write." + id)[0] + 1, pct]); x.did(id === "hear" ? "ear" : "read"); x.reward(5 + good); chime("done"); put(box, h("p", { class: "want", role: "status" }, T().score(good, rounds.length)), h("p", {}, T().best(rec("write." + id)[1])), bad.size ? [h("h2", {}, T().missed), h("div", { class: "row center" }, [...bad.values()].map((it) => { const s = it.kept ? D().sets.find((q) => q.items.flatMap((c) => D().info(c).forms).includes(it.text)) : null; return s ? h("a", { class: "btn " + type(), href: `#/write/${s.id}/${encodeURIComponent(it.text)}` }, it.text) : h("b", { class: "syll " + type() }, it.text); }))] : null, h("div", { class: "row center" }, main("↻ " + T().again, run), h("a", { class: "btn", href: "#/write" }, T().all))); }
        function ask() {
          const r = rounds[n]; first = true;
          const sf = surface({
            start: () => clearTimeout(wait),
            done: (it) => { if (first) { good++; if (it.kept) { raise(it, 3); count(); } } put(note, r.after ? r.after() : ""); later(next, 1100); },
            wrong: (it) => { if (!first) return; first = false; bad.set(it.text, it); put(note, r.after ? r.after() : ""); later(() => { sf.set(it, 1); sf.tell(T().once, "near"); }, 1900); },
          }), note = h("p", { class: "center" });
          put(box, h("p", { class: "count" }, T().of(n + 1, rounds.length)), r.ask(), sf.svg, sf.says, note, h("div", { class: "row center" }, r.say ? btn("🔊 " + T().listen, () => speak(r.say), "btn") : null, btn("↶ " + T().undo, () => sf.undo(), "btn"), btn(T().clear, () => sf.clear(), "btn"), btn("✓ " + T().check, () => sf.check(), "btn-main"), btn(T().skip, () => { if (first) { first = false; bad.set(r.it.text, r.it); } next(); }, "btn link")));
          sf.set(r.it, 2); if (r.say) speak(r.say, { quiet: true });
        }
        ask();
      }
      setTimeout(() => { if (me === turn) run(); }, 0);
      return root;
    }
    const mix = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    const letterTest = (set) => test(set.id, `${T().testOf}: ${set.title}`, T().testSub, () => mix(set.items).slice(0, 10).map((it) => ({ it, say: it.say, ask: () => h("p", { class: "want" }, it.pic ? it.pic + " " : "", it.name, it.mean ? `, ${it.mean}` : "") })));
    const digits = (n) => String(n).split("").map((c) => D().digits[c]).join("");
    /* A number to write. Its look-alikes are the numbers with one other digit. */
    const number = (n) => { const s = digits(n), own = [...s]; return { text: s, name: "", sub: "", mean: "", say: "", wide: own.length > 1, alike: own.flatMap((d, k) => D().digits.filter((c) => c !== d).map((c) => own.map((q, m) => (m === k ? c : q)).join(""))) }; };
    const upTo = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const byEar = () => test("hear", T().hear, T().hearSub, () => Array.from({ length: 10 }, (_, i) => { const n = i < 4 ? upTo(0, 9) : i < 7 ? upTo(10, 20) : upTo(21, 99), w = L().number(n); return { it: number(n), say: w.say, ask: () => h("p", { class: "want" }, "👂"), after: () => `${n} = ${w.say === w.text ? w.say : `${w.say}, ${w.text}`}` }; }));
    const sums = () => test("sums", T().sums, T().sumsSub, () => Array.from({ length: 10 }, (_, i) => { let a = upTo(1, i < 4 ? 5 : 20), b = upTo(1, i < 4 ? 4 : 15), minus = i % 3 === 2; if (minus && a < b) [a, b] = [b, a]; const n = minus ? a - b : a + b; return { it: number(n), ask: () => h("p", { class: "want sum " + type() }, `${digits(a)} ${minus ? "−" : "+"} ${digits(b)} =`), after: () => `${a} ${minus ? "−" : "+"} ${b} = ${n}` }; }));

    /* ── the learner's own words ── */
    function own() {
      leave();
      const area = h("textarea", { class: "typein " + type(), rows: 3, maxlength: 200, placeholder: D().sample, "aria-label": T().ownLabel }), note = h("p", { class: "verdict near", role: "status", hidden: true });
      area.value = like.own;
      return page("hub", back("#/write", T().title), h("h1", {}, T().own), h("label", {}, h("span", { class: "muted" }, T().ownLabel), area), note, main(T().ownGo, () => {
        const text = area.value.trim() || D().sample, no = [...new Set([...text].filter((c) => !/\s/.test(c) && !Hand.knows(lang(), c)))];
        like.own = text;
        if (no.length || !find("own").items.length) { note.hidden = false; note.textContent = `${T().ownNo} ${no.join(" ")}`; return; }
        g.location.hash = "#/write/own/go";
      }));
    }

    /* ── blank paper ── */
    const COLORS = ["#0b6e5b", "#1f5fbf", "#c8341c", "#15181d"], WIDTHS = [2.4, 4.5, 9];
    let sheet = null; /* what was written stays while the app is open */
    function free() {
      leave();
      if (!sheet || sheet.course !== course()) {
        const W = Math.round(Math.max(320, Math.min(1100, g.innerWidth - (g.innerWidth > 900 ? 260 : 32)))), H = Math.round(Math.max(420, g.innerHeight - 330)), svg = document.createElementNS(NS, "svg"), under = Pad.make("g", {});
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("class", "writepad freepad"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", T().free); svg.style.aspectRatio = `${W} / ${H}`; svg.append(under);
        sheet = { course: course(), svg, under, W, H, pad: Pad.on(svg, { width: WIDTHS[like.thick], color: COLORS[like.colors] }) };
      }
      const { svg, under, W, H, pad } = sheet;
      const rule = () => { const line = (d, o = {}) => `<path d="${d}" fill="none" stroke="${o.c || "#b9c1ca"}" stroke-width="1"${o.dash ? ' stroke-dasharray="5 4"' : ""}/>`, out = []; if (like.lines === 0) for (let y = 84; y < H - 10; y += 96) out.push(line(`M14 ${y}H${W - 14}`, { c: "#8b95a1" }), line(`M14 ${y - 46}H${W - 14}`, { c: "#8b95a1" }), line(`M14 ${y - 23}H${W - 14}`, { dash: true })); if (like.lines === 1) { for (let a = 40; a < W; a += 40) out.push(line(`M${a} 0V${H}`, { c: "#dde2e7" })); for (let a = 40; a < H; a += 40) out.push(line(`M0 ${a}H${W}`, { c: "#dde2e7" })); } under.innerHTML = out.join(""); };
      rule(); pad.tool.rub = false;
      const rub = btn("🧽 " + T().rub, () => { pad.tool.rub = !pad.tool.rub; rub.setAttribute("aria-pressed", String(pad.tool.rub)); }, "btn", { "aria-pressed": "false" });
      const inks = h("div", { class: "seg inks", role: "group", "aria-label": T().color }, COLORS.map((c, n) => btn("", (e) => { like.colors = n; pad.tool.color = c; pad.tool.rub = false; rub.setAttribute("aria-pressed", "false"); for (const b of e.currentTarget.parentNode.children) b.setAttribute("aria-pressed", String(b === e.currentTarget)); }, "inkdot", { "aria-label": T().colors[n], style: `--ink-dot:${c}`, "aria-pressed": String(n === like.colors) })));
      return page("freepage", h("div", { class: "row between" }, h("a", { href: "#/write" }, "← " + T().title), h("h1", {}, T().free)),
        h("div", { class: "row center freetools" }, inks, x.seg(T().thick, T().thicks.map((n, k) => [k, n]), like.thick, (v) => { like.thick = v; pad.tool.width = WIDTHS[v]; }), x.seg(T().lines, T().linesOf.map((n, k) => [k, n]), like.lines, (v) => { like.lines = v; rule(); })), svg,
        h("div", { class: "row center" }, rub, btn("↶ " + T().undo, () => pad.undo(), "btn"), btn(T().clear, () => pad.clear(), "btn"), btn("💾 " + T().save, async () => { try { await g.Device.save("writing.png", await Pad.picture(svg)); } catch (e) { /* closed */ } }, "btn")), penBar());
    }

    /* ── which page ── */
    function view(arg, more) {
      if (!arg) return hub();
      if (arg === "free") return free();
      if (arg === "hear" && L().number) return byEar();
      if (arg === "sums") return sums();
      if (arg === "own" && more !== "go") return own();
      if (arg === "test") { const s = find(more || "all"); return s && s.items.length && s.items[0].kept ? letterTest(s) : hub(); }
      if (arg === "from") { const list = (more || "").split(".").filter((c) => { try { return c && Hand.knows(lang(), c) && D().info(c).name; } catch (e) { return false; } }); return list.length ? player({ id: "from", title: T().from, items: flat(list) }) : hub(); }
      const set = find(arg);
      if (set) return set.items.length ? player(set, more) : hub();
      /* A letter by itself, from the chart: its set opens at that letter. */
      const home = D().sets.find((s) => s.items.some((c) => c === arg || D().info(c).forms.includes(arg)));
      return home ? player(find(home.id), D().info(home.items.find((c) => c === arg || D().info(c).forms.includes(arg))).forms.find((c) => c === arg) || D().info(arg).forms[0]) : hub();
    }
    return { card, view, leave, penBar: () => penBar() };
  };
})(typeof window !== "undefined" ? window : globalThis);
