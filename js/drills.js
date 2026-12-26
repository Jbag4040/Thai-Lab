/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The sound drills of the alphabet area: everything here is meant to be said aloud. js/data/drills.js holds what is said,
 * js/mouth.js draws the mouth, js/phones.js measures a recording. A drill keeps how often it was done and its best score in
 * state.talks["th.drill.twins"] = [times, best %], which is synced like the conversations. */
(function (g) {
  "use strict";
  /** Fill a box: lists inside lists are fine, and nothing is shown for what is missing. */
  const put = (box, ...kids) => box.replaceChildren(...kids.flat(9).filter((k) => k !== null && k !== undefined && k !== false));
  const GROUPS = { sound: ["chant", "mouth", "vowels"], join: ["spell", "ladder", "tones", "ends", "cluster"], ear: ["twins", "air", "buzz", "long"], fast: ["rush", "twist", "walk"] };
  const ICON = { chant: "🔤", mouth: "👄", vowels: "🗺️", spell: "🧱", ladder: "🪜", tones: "🎼", ends: "🔚", cluster: "🔗", twins: "👂", air: "💨", buzz: "🐝", long: "📏", rush: "⏱️", twist: "👅", walk: "🎧" };
  g.drillViews = (x) => {
    const { h, btn, main, t, L, course, state, save, speak, chime, rom } = x, { Voice, Phones, Tones, Mouth } = g;
    const D = () => g.DRILLS[course()], T = () => t().dr, has = (id) => !!(D()[id] || (id === "walk" && D().chant));
    const svg = (s) => { const d = document.createElement("div"); d.innerHTML = s; return d.firstElementChild; };
    const mix = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    let turn = 0, urls = [], lock = null; /* turn goes up whenever the screen changes, and everything still playing stops */
    const leave = () => { turn++; Voice.stop(); g.Sound.close(); urls.forEach((u) => URL.revokeObjectURL(u)); urls = []; if (lock) { lock.release().catch(() => {}); lock = null; } };
    const say = (it, o = {}) => speak(it.say, { quiet: true, ...o });
    const record_ = (id) => (state().talks || {})[`${course()}.drill.${id}`] || [0, 0];
    function finish(id, pct = 100, xp = 8) { const [n, b] = record_(id); state().talks = Object.assign({}, state().talks, { [`${course()}.drill.${id}`]: [n + 1, Math.max(b, Math.round(pct))] }); save(); x.did("speak"); x.reward(xp); chime("done"); }
    const type = () => L().type;
    const face = (it) => [h("b", { class: type(), lang: L().id }, it.show || it.say), it.rom ? h("small", {}, L().tune ? rom(it.rom) : it.rom) : null];
    const page = (id, ...kids) => h("div", { class: "col pad wide drill" }, h("p", {}, h("a", { href: "#/drills" }, "← " + T().title)), h("h1", {}, `${ICON[id]} ${T().kinds[id][0]}`), h("p", { class: "lead" }, T().kinds[id][1]), kids);

    /* ── the list ── */
    const card = () => h("a", { class: "bigcard", href: "#/drills" }, h("span", { class: "bigicon", "aria-hidden": "true" }, "🗣️"), h("span", {}, h("b", {}, T().title), h("small", {}, T().sub)));
    function menu() {
      return h("div", { class: "col pad wide" }, h("p", {}, h("a", { href: "#/letters" }, "← " + t().letters)), h("h1", {}, T().title), h("p", { class: "lead" }, T().intro),
        Object.entries(GROUPS).map(([gid, ids]) => [h("h2", {}, T().groups[gid]), h("div", { class: "shelf" }, ids.filter((id) => has(id) && T().kinds[id][0]).map((id) => { const [n, b] = record_(id); return h("a", { class: "shelfcard", href: "#/drills/" + id }, h("span", { "aria-hidden": "true" }, ICON[id]), h("b", {}, T().kinds[id][0]), h("small", {}, T().kinds[id][1], n ? h("i", { class: "didit" }, `${T().times(n)}${["twins", "spell", "ladder", "ends", "air", "long", "buzz"].includes(id) && b ? ", " + T().best(b + "%") : ""}`) : null)); }))]));
    }

    /* ── saying it and hearing yourself ── */
    /** Listen, record, compare. judge(recording) may return [good, text]; list: other things said after the first, in turn. */
    function echo(it, { judge, max = 3, patience = 5, onSaid } = {}) {
      const mine = turn, status = h("p", { class: "verdict", role: "status" }, " "), vu = h("div", { class: "vu", "aria-hidden": "true" }, h("i", {})), after = h("div", { class: "row center" });
      const play = (url) => { Voice.stop(); return new Promise((r) => { const a = new Audio(url); a.onended = a.onerror = r; a.play().catch(r); }); };
      const rec = btn("🎙️ " + T().rec, async () => {
        Voice.stop(); rec.disabled = true; after.replaceChildren(); status.className = "verdict"; status.textContent = " ";
        let r = null;
        try { r = await g.Sound.record(max, { patience, even: !judge, ready: () => { status.textContent = T().micNow; }, live: (_, n) => { vu.firstChild.style.width = n + "%"; } }); } catch (e) { status.textContent = e && e.message === "none" ? T().micNone : T().micBlocked; rec.disabled = false; if (onSaid) onSaid(null); return; }
        if (mine !== turn) return;
        vu.firstChild.style.width = "0"; rec.disabled = false; rec.textContent = "🎙️ " + T().recAgain; urls.push(r.url); status.textContent = " ";
        put(after, btn("▶ " + T().mine, () => play(r.url), "btn"), btn("▶ " + T().model, () => say(it), "btn"), btn("⇄ " + T().both, async () => { await say(it); await Voice.wait(250); if (mine === turn) await play(r.url); }, "btn"));
        const v = judge ? judge(r) : null;
        if (v) { status.className = "verdict " + (v[0] === null ? "" : v[0] ? "good" : "near"); status.textContent = v[1]; if (v[0]) chime("right"); }
        if (onSaid) onSaid(r, v);
      }, "btn mic");
      return h("div", { class: "echo" }, h("div", { class: "row center" }, btn("🔊 " + T().listen, () => say(it), "btn"), btn("🐢 " + T().slow, () => say(it, { slow: true }), "btn"), rec), vu, status, after);
    }

    /** Plays a list, with time after each to repeat it. show(i) marks the one being said. Resolves to true at the end. */
    async function playList(list, show, gap = 1, twice = false) {
      const mine = ++turn;
      for (let i = 0; i < list.length; i++) {
        if (mine !== turn) return false;
        show(i);
        const from = performance.now(); await say(list[i], { which: undefined });
        const took = performance.now() - from;
        if (mine !== turn) return false;
        await Voice.wait([500, 900, 1800][gap] + Math.min(4000, took * [0.7, 1, 1.4][gap]));
        if (twice && mine === turn) { await say(list[i]); await Voice.wait(500); }
      }
      return mine === turn;
    }
    const gaps = (now, set) => x.seg(T().gapName, T().gaps.map((n, i) => [i, n]), now, set);

    /** Questions by ear: rounds of { say, who, options: [{ show, rom }], answer }. */
    function quiz(id, rounds, ask, onEnd) {
      const box = h("div", { class: "drillquiz" });
      let i = 0, good = 0;
      function one() {
        const q = rounds[i];
        if (!q) { const pct = 100 * good / rounds.length; finish(id, pct, 4 + good); put(box, h("p", { class: "want", role: "status" }, T().score(good, rounds.length)), h("div", { class: "row center" }, onEnd ? btn("↻ " + T().again, onEnd, "btn") : null)); return; }
        const play = () => (q.play ? q.play() : say(q, { who: q.who })), status = h("p", { class: "verdict", role: "status" }, " "), next = main(T().next, () => { i++; one(); });
        next.hidden = true;
        const opts = q.options.map((o, k) => btn(face(o), async (e) => {
          const right = k === q.answer;
          for (const b of box.querySelectorAll(".opt")) b.disabled = true;
          e.currentTarget.classList.add(right ? "right" : "wrong"); box.querySelectorAll(".opt")[q.answer].classList.add("right");
          if (right) good++; chime(right ? "right" : "wrong");
          const a = q.options[q.answer]; status.className = "verdict " + (right ? "good" : "near"); status.textContent = right ? T().right : T().wrong(a.show || a.say); next.hidden = false; next.focus({ preventScroll: true });
          /* Both, one after the other, are the lesson of a mistake. */
          if (!right && !q.play) { const mine = turn; await Voice.wait(500); for (const o2 of [a, o]) { if (mine !== turn || !box.isConnected) return; await say(o2, { who: q.who }); await Voice.wait(250); } }
        }, "opt"));
        put(box, h("p", { class: "count" }, T().of(i + 1, rounds.length)), h("p", { class: "center" }, ask), h("div", { class: "row center" }, btn("🔊 " + T().listen, play, "btn")), h("div", { class: "options" }, opts), status, next);
        play();
      }
      one();
      return box;
    }

    /* ── the drills ── */
    const VIEW = {
      /* Letters one after another; the learner's voice answers in the pause. */
      chant() {
        const all = D().chant.names, stage = h("div", { class: "chant" }), grid = h("div", { class: "lgrid" });
        let set = "all", list = all, i = 0, on = false, gap = 1;
        const go = btn("", toggle, "btn-main");
        const show = (k) => { i = k; const it = list[i]; put(stage, h("p", { class: "count" }, T().of(i + 1, list.length)), h("div", { class: "glyph " + type() + (it.cls && L().tune ? " cls-" + it.cls : "") }, it.show), h("p", {}, L().tune ? rom(it.rom) : it.rom, ", ", it.mean)); grid.querySelectorAll("button").forEach((b, n) => b.classList.toggle("now", n === i)); };
        const label = () => { go.textContent = on ? "⏸ " + T().pause : "▶ " + T().auto; };
        const fill = () => { list = set === "all" ? all : all.filter((n) => n.cls === set); i = 0; put(grid, ...list.map((it, k) => btn(it.show, () => { on = false; turn++; label(); show(k); say(it); }, "ltap " + type(), { "aria-label": `${it.show} ${it.rom || ""}`.trim() }))); show(0); };
        async function toggle() {
          if (on) { on = false; turn++; Voice.stop(); return label(); }
          on = true; label();
          const from = i >= list.length - 1 ? 0 : i, end = await playList(list.slice(from), (k) => show(from + k), gap);
          if (end) { on = false; label(); finish("chant"); }
        }
        fill(); label();
        const step = (n) => { on = false; turn++; label(); show((i + n + list.length) % list.length); say(list[i]); };
        return page("chant", x.seg(T().choose, D().chant.groups, set, (v) => { on = false; turn++; Voice.stop(); label(); set = v; fill(); }), gaps(gap, (v) => { gap = v; }), stage, h("div", { class: "row center" }, btn("‹ " + T().prev, () => step(-1), "btn"), btn("🔊 " + T().listen, () => { on = false; turn++; label(); say(list[i]); }, "btn"), btn(T().next + " ›", () => step(1), "btn")), go, grid);
      },
      /* What the mouth does, one sound at a time. */
      mouth(arg) {
        const all = D().sounds, stage = h("div", {}), row = h("div", { class: "lgrid" }, all.map((s, k) => btn(s.letters.slice(0, 4).join(" "), () => show(k), "ltap " + type(), { "aria-label": s.letters.slice(0, 4).join(" ") + ", " + s.name })));
        let said = 0;
        function show(k) {
          const s = all[k]; leave(); 
          row.querySelectorAll("button").forEach((b, n) => b.classList.toggle("now", n === k));
          let at = 0;
          const words = h("div", { class: "row center" }), slot = h("div", {}), pick = (n) => { at = n; put(words, ...s.demo.map((d, m) => btn(face(d), () => { pick(m); say(d); }, "syll" + (m === at ? " now" : "")))); put(slot, echo(s.demo[at], { onSaid: () => { said++; if (said === 5) finish("mouth"); } })); };
          put(stage, h("div", { class: "mouthrow" }, svg(Mouth.draw({ ...s.mouth, label: s.how.join(" ") })), h("div", {}, h("h2", { class: type() }, s.letters.join(" "), " ", h("small", {}, s.name)), h("ol", { class: "steps" }, s.how.map((l) => h("li", {}, l))), h("p", { class: "muted" }, s.tip))), h("h3", { class: "center" }, T().keyWords), words, slot, h("div", { class: "row center" }, main(`${T().nextSound}: ${all[(k + 1) % all.length].letters[0]}`, () => { show((k + 1) % all.length); stage.scrollIntoView({ block: "nearest" }); })));
          pick(0);
        }
        const start = Math.max(0, all.findIndex((s) => arg && s.letters.includes(arg)));
        setTimeout(() => show(start), 0);
        return page("mouth", stage, h("h2", {}, T().letters), row, h("p", { class: "muted small" }, T().micNote));
      },
      vowels() {
        const v = D().vowels, tip = h("p", { class: "verdict", role: "status" }, " "), slot = h("div", {}), used = new Set(), map = v.length === 9 && L().tune;
        const open = (it, text) => { tip.textContent = text; say(it); put(slot, echo(it)); used.add(it.say); if (used.size === 8) finish("vowels"); };
        const cell = (c) => h("div", { class: "vcell" }, btn(face(c.long), () => open(c.long, c.tip), "syll"), btn(face(c.short), () => open(c.short, c.tip2 || c.tip), "syll"));
        return page("vowels", h("p", {}, T().vowelHow), h("div", { class: "vmap" + (map ? " map" : "") }, map ? [h("span", {}), h("small", {}, `${T().long} / ${T().short}`), h("span", {}), h("span", {})] : null, v.map((c, i) => [map && i % 3 === 0 ? h("small", { class: "vrow" }, T().vowelRows[i / 3]) : null, cell(c)])), tip, slot, h("p", { class: "muted small" }, T().micNote));
      },
      /* Sounds put together. In one language letter by letter as it is spelled aloud, in the other from the letters' names. */
      spell() {
        const S = D().spell, box = h("div", {});
        const restart = () => { leave(); put(box, S.byName ? byName() : bySound()); };
        function byName() {
          const all = S.words, rounds = mix(all).slice(0, 8).map((w) => { const near = mix(all.filter((o) => o.say !== w.say)).sort((a, b) => Number(b.say.length === w.say.length) - Number(a.say.length === w.say.length)).slice(0, 3), options = mix([w, ...near]); return { say: w.say, options, answer: options.indexOf(w), play: async () => { const mine = turn; for (const ch of w.say.toUpperCase()) { if (mine !== turn) return; await speak(ch, { quiet: true }); await Voice.wait(260); } } }; });
          return quiz("spell", rounds, T().nameAsk, restart);
        }
        function bySound() {
          const list = [...mix(S.rounds).slice(0, 6), ...mix(S.more).slice(0, 4)], b = h("div", { class: "drillquiz" });
          let i = 0, good = 0;
          function one() {
            const q = list[i];
            if (!q) { finish("spell", 100 * good / list.length, 4 + good); put(b, h("p", { class: "want", role: "status" }, T().score(good, list.length)), h("div", { class: "row center" }, btn("↻ " + T().again, restart, "btn"))); return; }
            const tiles = q.parts.map((p) => h("span", { class: "part " + type() }, p.show)), foot = h("div", {}), play = async () => { const mine = turn; for (const [k, p] of q.parts.entries()) { if (mine !== turn) return; tiles.forEach((n, m) => n.classList.toggle("now", m === k)); await say(p); await Voice.wait(350); } tiles.forEach((n) => n.classList.remove("now")); };
            const next = (ok) => { if (ok) good++; i++; turn++; one(); };
            const check = main(T().spellShow, async () => { put(foot, h("div", { class: "glyph " + type() }, q.whole.say), h("p", { class: "center" }, rom(q.whole.rom), q.whole.mean ? ", " + q.whole.mean : ""), echo(q.whole), h("p", { class: "center" }, T().spellMe), h("div", { class: "row2" }, btn(T().no, () => next(false), "btn"), main(T().yes, () => next(true)))); turn++; await play(); await say(q.whole); });
            foot.append(check);
            put(b, h("p", { class: "count" }, T().of(i + 1, list.length)), h("p", { class: "center" }, T().spellAsk), h("div", { class: "parts" }, tiles.flatMap((n, k) => (k ? [h("span", { class: "plus", "aria-hidden": "true" }, "+"), n] : [n]))), h("div", { class: "row center" }, btn("🔊 " + T().listen, play, "btn")), foot);
            play();
          }
          setTimeout(one, 0);
          return b;
        }
        setTimeout(restart, 0);
        return page("spell", box);
      },
      ladder() { return grid("ladder", D().ladder); },
      tones() { return grid("tones", D().tones, true); },
      ends() {
        const slot = h("div", {});
        const test = () => { leave(); const sets = D().ends.filter((e) => e.items.length > 2), rounds = Array.from({ length: 10 }, () => { const e = sets[Math.floor(Math.random() * sets.length)], options = mix(e.items).slice(0, 4), a = Math.floor(Math.random() * options.length); return { ...options[a], who: Math.random() < 0.5 ? "f" : "m", options, answer: a }; }); put(slot, quiz("ends", rounds, T().testAsk, test)); slot.scrollIntoView({ block: "center" }); };
        return page("ends", D().ends.map((e) => { const s = h("div", {}); return h("section", {}, h("h2", {}, e.title), h("p", { class: "muted" }, e.tip), h("div", { class: "row quick" }, e.items.map((it) => btn(face(it), () => { say(it); put(s, echo(it)); }, "syll")), btn("▶ " + T().playRow, async (ev) => { const bs = [...ev.currentTarget.parentNode.querySelectorAll(".syll")]; await playList(e.items, (k) => bs.forEach((b, n) => b.classList.toggle("now", n === k))); bs.forEach((b) => b.classList.remove("now")); }, "btn")), s); }),
          D().hiss ? h("section", {}, h("h2", {}, T().hissTitle), h("p", {}, T().hissHow), measure(D().hiss.flatMap((p) => mix([{ it: p.yes, want: true }, { it: p.no, want: false }])).slice(0, 12), (q) => (q.want ? T().hissYes : T().hissNo), (r, q) => { const n = Phones.hiss(r.samples, r.rate); return n === null ? [null, T().quiet] : (n > 115) === q.want ? [true, T().hissGood] : [false, q.want ? T().hissMore : T().hissLess]; }, "ends")) : null,
          h("section", {}, h("h2", {}, T().test), main(T().start, test), slot), h("p", { class: "muted small" }, T().micNote));
      },
      cluster() {
        const list = D().cluster, slot = h("div", {}), test = () => { leave(); const rounds = mix(list).slice(0, 10).map((p) => { const options = mix(p), a = Math.floor(Math.random() * 2); return { ...options[a], who: Math.random() < 0.5 ? "f" : "m", options, answer: a }; }); put(slot, quiz("cluster", rounds, T().testAsk, test)); slot.scrollIntoView({ block: "center" }); };
        const say2 = h("div", {});
        return page("cluster", h("div", { class: "pairs2" }, list.map((p) => h("div", { class: "pair2" }, p.map((it) => btn(face(it), () => { say(it); put(say2, h("p", { class: "center" }, h("b", { class: type() }, it.say)), echo(it)); }, "syll"))))), say2, h("h2", {}, T().test), main(T().start, test), slot, h("p", { class: "muted small" }, T().micNote));
      },
      /* Which of two did you hear, in four voices; then say both. */
      twins(arg) {
        const all = D().twins, one = all[Number(arg)];
        if (!one) return page("twins", h("div", { class: "shelf" }, all.map((s, i) => h("a", { class: "shelfcard", href: "#/drills/twins/" + i }, h("span", { class: type() + " twin" }, s.name), h("b", {}, s.pairs[0].map((p) => p.say).join(", ")), h("small", {}, s.tip)))));
        const box = h("div", {}), voices = ["f", "m", "f2", "m2"];
        const start = () => { leave(); const rounds = Array.from({ length: 10 }, (_, k) => { const p = one.pairs[k % one.pairs.length], options = mix(p), a = Math.random() < 0.5 ? 0 : 1; return { ...options[a], who: voices[Math.floor(Math.random() * 4)], options, answer: a }; }); put(box, quiz("twins", rounds, T().testAsk, start)); };
        const slot = h("div", {});
        setTimeout(start, 0);
        return page("twins", h("h2", { class: type() }, one.name), h("p", {}, one.tip), box, h("h2", {}, T().sayIt), h("p", { class: "muted" }, T().twinSay), h("div", { class: "pairs2" }, one.pairs.map((p) => h("div", { class: "pair2" }, p.map((it) => btn(face(it), () => { say(it); put(slot, h("p", { class: "center" }, h("b", { class: type() }, it.say)), echo(it)); }, "syll"))))), slot, h("p", {}, h("a", { href: "#/drills/twins" }, "← " + T().twinPick)));
      },
      /* The air before the voice, measured. */
      air() {
        const list = mix(D().air).slice(0, 6).flatMap((p) => mix([{ it: p.no, want: false }, { it: p.yes, want: true }]));
        return page("air", h("p", {}, T().airHow), measure(list, (q) => (q.want ? "💨 " + T().airPuff : "✋ " + T().airNone), (r, q) => { const n = Phones.air(r.samples, r.rate, q.it.lead); if (n === null) return [null, T().quiet]; const ok = q.want ? n >= D().puff : n < D().puff; return [ok, `${ok ? T().airGood : q.want ? T().airMore : T().airLess} ${T().airMs(n)}.`]; }, "air"), h("p", { class: "muted small" }, T().estimate + " " + T().micNote));
      },
      buzz() {
        const list = D().buzz.flatMap((b) => mix([{ it: b.off, want: false, hold: b.offHow }, { it: b.on, want: true, hold: b.onHow }]));
        return page("buzz", h("p", {}, T().buzzHow), measure(list, (q) => `${q.want ? "🐝 " + T().buzzOn : "🤫 " + T().buzzOff}. ${T().buzzHold(q.hold)}`, (r, q) => { const n = Phones.buzz(r.samples, r.rate); if (n === null) return [null, T().quiet]; const ok = q.want ? n >= 0.5 : n < 0.35; return [ok, ok ? T().buzzGood : q.want ? T().buzzMore : T().buzzLess]; }, "buzz", { max: 2.5, patience: 2.5 }), h("p", { class: "muted small" }, T().estimate + " " + T().micNote));
      },
      /* A short one and a long one, compared with each other: that works for fast and slow speakers alike. */
      long() {
        const list = mix(D().long).slice(0, 8), box = h("div", { class: "drillquiz" });
        let i = 0, good = 0;
        function one() {
          const p = list[i], len = [0, 0];
          if (!p) { finish("long", 100 * good / list.length, 4 + good); put(box, h("p", { class: "want", role: "status" }, T().score(good, list.length)), h("div", { class: "row center" }, btn("↻ " + T().again, () => { i = 0; good = 0; one(); }, "btn"))); return; }
          const out = h("p", { class: "verdict", role: "status" }, " "), bars = h("div", { class: "bars2", "aria-hidden": "true" }, h("i", {}), h("i", {}));
          let counted = false;
          const compare = () => {
            const m = Math.max(...len, 1); [...bars.children].forEach((b, k) => { b.style.width = 100 * len[k] / m + "%"; });
            if (!len[0] || !len[1]) return;
            const r = len[1] / len[0], ok = r >= D().ratio, say_ = (Math.round(r * 10) / 10).toString();
            out.className = "verdict " + (ok ? "good" : "near"); out.textContent = ok ? T().longGood(say_) : T().longMore(say_); if (ok) { chime("right"); if (!counted) { good++; counted = true; } }
          };
          const half = (it, k, name) => h("div", { class: "halfsay" }, h("p", { class: "center" }, name), h("div", { class: "glyph word " + type() }, it.say), it.rom ? h("p", { class: "center" }, rom(it.rom)) : null, echo(it, { judge: (r) => { const n = Phones.held(r.samples, r.rate); if (!n) return [null, T().quiet]; len[k] = n; compare(); return null; } }));
          put(box, h("p", { class: "count" }, T().of(i + 1, list.length)), h("div", { class: "halves" }, half(p.short, 0, T().short), half(p.long, 1, T().long)), bars, out, h("div", { class: "row center" }, main(T().next, () => { turn++; i++; one(); })));
        }
        one();
        return page("long", h("p", {}, T().longHow), box, h("p", { class: "muted small" }, T().estimate + " " + T().micNote));
      },
      /* Sixty seconds: hear a letter, tap it. */
      rush() {
        const sets = D().rush, box = h("div", { class: "drillquiz" });
        let n = 0;
        const ready = () => { leave(); put(box, x.seg(T().choose, sets.map((s, i) => [i, s.title]), n, (v) => { n = v; ready(); }), h("p", { class: "center parts2 " + type() }, sets[n].items.map((i) => i.show).join("  ")), sets[n].tip ? h("p", { class: "center" }, sets[n].tip) : null, h("p", { class: "muted center" }, T().rushReady), main("▶ " + T().start, go)); };
        function go() {
          const items = sets[n].items, mine = ++turn, clock = h("div", { class: "timebar" }, h("i", {})), count = h("p", { class: "want", role: "status" }, "0"), grid_ = h("div", { class: "rushgrid" }), missed = new Map();
          let end = performance.now() + 60000, score = 0, now = null, old = null;
          const ask = () => { const pool = items.filter((i) => i !== old); now = pool[Math.floor(Math.random() * pool.length)]; old = now; say(now); };
          grid_.append(...mix(items).map((it) => btn(it.show, (e) => { if (!now) return; const b = e.currentTarget, right = it === now; b.classList.remove("right", "wrong"); void b.offsetWidth; b.classList.add(right ? "right" : "wrong"); setTimeout(() => b.classList.remove("right", "wrong"), 350); if (right) { score++; count.textContent = String(score); ask(); } else { end -= 2000; missed.set(now.show, now); say(now); } }, "ltap big " + type())));
          put(box, clock, count, grid_, h("div", { class: "row center" }, btn("🔊 " + T().listen, () => now && say(now), "btn"), btn("■ " + T().stop, ready, "btn")));
          ask();
          const tick = setInterval(() => {
            if (mine !== turn || !box.isConnected) return clearInterval(tick);
            const left = Math.max(0, end - performance.now()); clock.firstChild.style.width = left / 600 + "%";
            if (left > 0) return;
            clearInterval(tick); now = null; Voice.stop();
            const best = record_("rush")[1]; finish("rush", Math.max(best, score), Math.min(12, 2 + Math.round(score / 3)));
            put(box, h("p", { class: "want", role: "status" }, T().rushScore(score)), h("p", { class: "center" }, T().best(record_("rush")[1])), missed.size ? [h("h3", { class: "center" }, T().rushMiss), h("div", { class: "row center" }, [...missed.values()].map((it) => btn(face(it), () => say(it), "syll")))] : null, h("div", { class: "row center" }, btn("↻ " + T().again, ready, "btn")));
          }, 100);
        }
        ready();
        return page("rush", box);
      },
      twist() {
        const best = (i) => (state().talks || {})[`${course()}.twist.${i}`] || [0, 0];
        return page("twist", h("p", {}, T().twistHow), D().twist.map((w, i) => {
          const time = h("p", { class: "verdict", role: "status" }, best(i)[0] ? T().twistBest((60 - best(i)[0]).toFixed(1)) : " ");
          return h("section", { class: "twister" }, h("p", { class: "twline " + type(), lang: L().id }, w.say), w.rom ? h("p", {}, rom(w.rom)) : null, h("p", { class: "muted" }, w.mean), h("p", { class: "small" }, w.tip),
            echo(w, { max: 15, patience: 8, judge: (r) => { const on = r.list.filter((p) => p[1]); if (on.length < 25) return [null, T().quiet]; const s = Math.max(0.5, on[on.length - 1][0] - on[0][0]); /* kept as 60 minus the seconds, since the larger number wins when two devices meet */ const k = `${course()}.twist.${i}`, was = best(i)[0]; if (60 - s > was) { state().talks = Object.assign({}, state().talks, { [k]: [Math.round((60 - s) * 10) / 10, 0] }); save(); } time.textContent = T().twistBest((60 - best(i)[0]).toFixed(1)); finish("twist", 100, 3); return [null, T().twistTime(s.toFixed(1))]; } }), time);
        }), h("p", { class: "muted small" }, T().micNote));
      },
      /* Ears and mouth only. */
      walk() {
        const d = D(), flat = (a) => a.flat(9), sets = [[T().kinds.chant[0], d.chant.names], [T().kinds.ladder[0], flat(d.ladder.rows.map((r) => r.rows.map((q) => q.cells)))], d.tones ? [T().kinds.tones[0], flat(d.tones.rows.map((r) => r.rows.map((q) => q.cells)))] : null, [T().kinds.ends[0], flat(d.ends.map((e) => e.items))], [T().kinds.cluster[0], flat(d.cluster)], [T().kinds.twins[0], flat(d.twins.map((s) => s.pairs))], [T().kinds.twist[0], d.twist]].filter(Boolean);
        const stage = h("div", { class: "chant" });
        let n = 0, gap = 1, on = false;
        const go = btn("▶ " + T().start, async () => {
          if (on) { on = false; leave(); go.textContent = "▶ " + T().start; stage.replaceChildren(); return; }
          on = true; go.textContent = "■ " + T().stop;
          try { lock = navigator.wakeLock ? await navigator.wakeLock.request("screen") : null; } catch (e) { lock = null; }
          const list = n === 0 ? sets[0][1] : n === 1 || n === 2 ? mix(chunkRows(sets[n][1])).flat() : sets[n][1];
          const end = await playList(list, (k) => { const it = list[k]; put(stage, h("p", { class: "count" }, T().of(k + 1, list.length)), h("div", { class: "glyph word " + type() }, it.show || it.say), h("p", {}, it.rom ? (L().tune ? rom(it.rom) : it.rom) : it.mean || " "), h("p", { class: "muted" }, T().walkOn)); }, gap, true);
          if (end) { on = false; go.textContent = "▶ " + T().start; finish("walk", 100, 10); if (lock) { lock.release().catch(() => {}); lock = null; } }
        }, "btn-main");
        const chunkRows = (a) => Array.from({ length: Math.ceil(a.length / 5) }, (_, i) => a.slice(i * 5, i * 5 + 5));
        const halt = () => { if (on) { on = false; leave(); go.textContent = "▶ " + T().start; stage.replaceChildren(); } };
        return page("walk", h("p", {}, T().walkHow), x.seg(T().walkSets, sets.map((s, i) => [i, `${s[0]} (${s[1].length})`]), n, (v) => { halt(); n = v; }), gaps(gap, (v) => { gap = v; }), go, stage, h("p", { class: "muted small" }, T().awake));
      },
    };

    /** Say one after another, each measured. list: [{ it, want }]. */
    function measure(list, what, judge, id, o = {}) {
      const box = h("div", { class: "drillquiz" });
      let i = 0, good = 0;
      function one() {
        const q = list[i];
        if (!q) { finish(id, 100 * good / list.length, 4 + Math.round(good / 2)); put(box, h("p", { class: "want", role: "status" }, T().score(good, list.length)), h("div", { class: "row center" }, btn("↻ " + T().again, () => { i = 0; good = 0; one(); }, "btn"))); return; }
        let counted = false;
        put(box, h("p", { class: "count" }, T().of(i + 1, list.length)), h("div", { class: "glyph word " + type() }, q.it.say), q.it.rom ? h("p", { class: "center" }, rom(q.it.rom)) : null, h("p", { class: "center want2" }, what(q)), echo(q.it, { ...o, judge: (r) => { const v = judge(r, q); if (v && v[0] && !counted) { counted = true; good++; } return v; } }), h("div", { class: "row center" }, main(T().next, () => { turn++; Voice.stop(); i++; one(); })));
      }
      one();
      return box;
    }
    /* A table of syllables: tap one, play a row, or be asked. `melody`: every cell has a tone, and the voice is checked for it. */
    function grid(id, data, melody) {
      const slot = h("div", {}), used = new Set();
      const open = (it) => {
        say(it); used.add(it.say); if (used.size === 12) finish(id, record_(id)[1] || 100, 5);
        put(slot, h("div", { class: "center" }, h("b", { class: "glyph word " + type() }, it.say), melody ? svg(Tones.draw(it.rom, { height: 70, unit: 90 })) : null, it.rom ? h("p", {}, rom(it.rom)) : null), echo(it, melody ? { judge: (r) => { const c = Tones.classify(r.list, x.pitch.get()), want = L().toneOf(it.rom); if (!c) return [null, T().quiet]; const ok = c.tone === want || c.fit[want] > 0.8 * c.fit[c.tone]; return [ok, ok ? T().toneYes(t().tones[want]) : T().toneNo(t().tones[c.tone], t().tones[want])]; } } : {}));
      };
      const table = (rows, cols) => h("div", { class: "ladder" }, h("table", {}, cols ? h("thead", {}, h("tr", {}, h("td", {}), cols.map((c) => h("th", { scope: "col" }, c)))) : null, h("tbody", {}, rows.map((r) => h("tr", {}, h("th", { scope: "row", class: type() }, btn("▶ " + r.head, async (e) => { const bs = [...e.currentTarget.closest("tr").querySelectorAll(".syll")]; await playList(r.cells, (k) => bs.forEach((b, n) => b.classList.toggle("now", n === k))); bs.forEach((b) => b.classList.remove("now")); }, "btn link", { "aria-label": `${T().playRow}: ${r.head}` })), r.cells.map((c) => h("td", {}, btn(face(c), () => open(c), "syll"))))))));
      const quizBox = h("div", {}), test = () => { leave(); const all = data.rows.flatMap((r) => r.rows), rounds = Array.from({ length: 10 }, (_, k) => { const r = all[Math.floor(Math.random() * all.length)], col = Math.floor(Math.random() * r.cells.length), pool = melody || k % 2 ? r.cells : all.filter((q) => q.cells[col]).map((q) => q.cells[col]), a = r.cells[col], options = mix([a, ...mix(pool.filter((c) => c.say !== a.say)).slice(0, 3)]); return { ...a, options, answer: options.indexOf(a) }; }); put(quizBox, quiz(id, rounds, T().testAsk, test)); quizBox.scrollIntoView({ block: "center" }); };
      return page(id, h("p", {}, T().tapRow), h("div", { class: "stickyecho" }, slot), data.rows.map((r) => h("section", {}, h("h2", {}, r.title), table(r.rows, data.cols))), data.families ? h("section", {}, h("h2", {}, data.famTitle), table(data.families)) : null, h("h2", {}, T().test), main(T().start, test), quizBox, h("p", { class: "muted small" }, T().micNote));
    }
    function view(id, arg) { leave(); return VIEW[id] && has(id === "mouth" ? "sounds" : id) && T().kinds[id][0] ? VIEW[id](arg) : menu(); }
    return { card, menu, view, leave, record: record_ };
  };
})(typeof window !== "undefined" ? window : globalThis);
