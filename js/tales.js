/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The story series: listen to an episode with no text, answer three questions, read along, then tell it yourself three
 * times, each time in less time. Telling the same story again under a little pressure is what makes speech fluent.
 * Also the speed round: a minute with words that are already known. app.js passes in what is shared with the lessons.
 * state.talks["th.tale.3"] = [rounds told, best score on the questions]; ["th.speed"] = [best speed round, 0]. */
(function (g) {
  "use strict";
  const ROUNDS = [60, 45, 30];
  /** Who can follow an episode: the words of it that are not known yet, names left out. */
  const newWords = (L, e, known) => { const out = new Map(); for (const l of e.lines) for (const k of L.line(l).words) { const w = L.dict.WORDS.get(k); if (w && !w.name && L.teachable(w) && !known.has(L.key(w))) out.set(L.key(w), w); } return [...out.values()]; };
  /** Words to tell the story with: the ones that set this episode apart from the others, in the order they come. */
  function cues(L, e, n = 6) {
    const count = (k) => { const m = new Map(); for (const l of k.lines) for (const w of L.line(l).words) m.set(w, (m.get(w) || 0) + 1); return m; };
    const here = count(e), all = (L.series || []).map(count), worth = (k) => { const w = L.dict.WORDS.get(k); return w && !w.name && L.teachable(w) && !L.little(w); };
    const score = (k) => here.get(k) / all.filter((m) => m.has(k)).length, best = [...here.keys()].filter(worth).sort((a, b) => score(b) - score(a)).slice(0, n);
    return [...here.keys()].filter((k) => best.includes(k)).map((k) => L.dict.WORDS.get(k));
  }
  g.Tales = { newWords, cues, ROUNDS };

  g.taleViews = function (x) {
    const { h, btn, main, t, L, course, state, save, chime, lineFace, studio } = x;
    const put = (el, ...kids) => el.replaceChildren(...kids.flat(3).filter((k) => k != null && k !== false));
    const back = (to, label) => h("p", { class: "back" }, h("a", { href: to }, "‹ " + label));
    const list = () => L().series || [], title = (e) => L().title(e.title), name = (e) => `${t().taleEp(e.id)}: ${title(e)}`;
    const id = (e) => `${course()}.tale.${e.id}`, score = (k) => (state().talks || {})[k] || [0, 0];
    const mark = (k, at, n) => { const v = score(k).slice(); if (n > v[at]) { v[at] = n; state().talks = Object.assign({}, state().talks, { [k]: v }); save(); } };
    const voiceOf = (l) => (l.who === "n" ? "f2" : l.who), FACE = { n: "📖", f: "👩", m: "👨" };
    let gone = () => {};
    const leave = () => { gone(); gone = () => {}; };

    /* An episode is ready once its theme is finished, or when nearly every word of it is known. */
    const themeDone = (e) => x.done(e.after + "-talk"), ready = (e, known) => themeDone(e) || newWords(L(), e, known).length <= 4;
    /** The episode for today's session: the first one not heard yet, if the learner is ready for it. */
    function next() {
      const e = list().find((k) => !score(id(k))[1]);
      return e && ready(e, x.knows()) ? { id: e.id, name: name(e) } : null;
    }
    function shelf() {
      const known = x.knows();
      return h("div", { class: "col pad wide" }, back("#/practice", t().practice), h("h1", {}, "📻 " + t().taleName), h("p", { class: "lead" }, t().taleSub),
        h("div", { class: "tiles" }, list().map((e) => {
          const [told, pct] = score(id(e)), ok = ready(e, known), th = L().themes.find((k) => k.id === e.after);
          return h("a", { class: "tile2" + (ok || pct ? "" : " later"), href: "#/tale/" + e.id }, h("span", { class: "ic", "aria-hidden": "true" }, pct ? "✓" : String(e.id)),
            h("span", {}, h("b", {}, name(e)), h("small", {}, pct ? `${pct}%${told ? `. ${t().retell}: ${told} / 3` : ""}` : ok ? t().taleReady : t().taleLater(L().title(th.title)))));
        })));
    }

    function tale(arg) {
      const e = list().find((k) => String(k.id) === arg);
      if (!e) return shelf();
      const root = h("div", { class: "hearbox" }), lines = e.lines, line = (l) => L().line(l);
      let live = true;
      gone = () => { live = false; };
      const on = () => live && root.isConnected, fresh = newWords(L(), e, x.knows()).slice(0, 12);

      /* 1. Listen, with no text. */
      function listen() {
        let playing = false, heard = 0;
        const faces = h("div", { class: "duo", "aria-hidden": "true" }, ["n", "f", "m"].filter((w) => lines.some((l) => l.who === w)).map((w) => h("span", { class: "face " + w }, FACE[w])));
        const bar = h("div", { class: "prog" }, h("i", { style: "width:0%" })), ask = main(t().taleAsk, () => questions(0, 0));
        ask.hidden = true;
        const play = btn("▶ " + t().taleGo, async () => {
          if (playing) { playing = false; g.Voice.stop(); return label(); }
          playing = true; label();
          for (let i = 0; i < lines.length && playing && on(); i++) {
            for (const f of faces.children) f.classList.toggle("now", f.classList.contains(lines[i].who));
            bar.firstChild.style.width = `${Math.round(100 * (i + 1) / lines.length)}%`;
            await x.speak(line(lines[i]).say, { who: voiceOf(lines[i]) }); await g.Voice.wait(520);
          }
          for (const f of faces.children) f.classList.remove("now");
          if (playing && on()) heard++;
          playing = false; label(); if (heard) ask.hidden = false;
        }, "btn main");
        const label = () => { play.textContent = playing ? "■ " + t().stop : heard ? "↻ " + t().hearAgain : "▶ " + t().taleGo; play.className = heard ? "btn" : "btn main"; };
        put(root, fresh.length ? h("details", { class: "fresh", open: fresh.length <= 6 }, h("summary", {}, t().taleNew), h("div", { class: "exs" }, fresh.map((w) => { const c = L().word(w); return h("div", { class: "exrow" }, btn("🔊", () => x.speak(c.say), "btn round", { "aria-label": t().listen }), h("div", {}, h("b", {}, L().ownScript ? x.rom(c.reading) : c.front), " ", c.back)); }))) : null,
          h("h2", {}, t().taleListen), h("p", { class: "muted" }, t().taleHow), faces, bar, play, ask);
      }

      /* 2. Three questions: what it was about, a line that was said, what came next. */
      function make() {
        const S = g.Pick.shuffle, mean = (l) => line(l).mean, gist = L().listen && L().listen.get("tale." + e.id), out = [], said = new Set(lines.map(mean));
        const far = S(list().filter((k) => k !== e).flatMap((k) => k.lines)).filter((l) => line(l).tiles.length > 3 && !said.has(mean(l)));
        if (gist) out.push({ ask: gist.q, options: S(gist.a), answer: gist.a[0] });
        const one = S(lines.filter((l) => line(l).tiles.length > 3))[0];
        out.push({ ask: t().hearSaid, options: S([mean(one), mean(far[0]), mean(far.find((l) => mean(l) !== mean(far[0])))]), answer: mean(one), line: one });
        const once = (l) => lines.filter((o) => mean(o) === mean(l)).length === 1, at = S(lines.slice(0, -1).map((_, i) => i)).find((i) => lines[i + 1] !== one && once(lines[i]) && once(lines[i + 1]));
        const rest = S(lines.filter((l, i) => i !== at && i !== at + 1 && once(l)));
        out.push({ ask: t().hearAfter(mean(lines[at])), options: S([lines[at + 1], rest[0], rest[1]].map(mean)), answer: mean(lines[at + 1]), line: lines[at + 1] });
        return out;
      }
      const qs = make();
      function questions(i, right) {
        g.Voice.stop();
        const q = qs[i], foot = h("div", {});
        if (!q) { const pct = Math.round(100 * right / qs.length); mark(id(e), 1, Math.max(1, pct)); x.did("tale"); x.reward(5 + 2 * right); return read(t().hearScore(right, qs.length)); }
        put(root, h("div", { class: "count" }, `${i + 1} / ${qs.length}`), h("h2", {}, q.ask), h("div", { class: "options one" }, q.options.map((o) => btn(o, (ev) => {
          for (const b of root.querySelectorAll(".opt")) { b.disabled = true; if (b.textContent === q.answer) b.classList.add("right"); }
          const ok = o === q.answer; if (!ok) ev.currentTarget.classList.add("wrong");
          chime(ok ? "right" : "wrong");
          put(foot, main(t().cont, () => questions(i + 1, right + (ok ? 1 : 0)))); foot.querySelector(".main").focus({ preventScroll: true });
        }, "opt"))), foot);
      }

      /* 3. Read along. */
      function read(score_) {
        const rows = lines.map((l) => ({ l, el: h("div", { class: "line " + l.who }, l.who === "n" ? null : h("span", { class: "face", "aria-hidden": "true" }, FACE[l.who]), h("div", { class: "said" }, btn([lineFace(line(l))], () => { playing = false; label(); x.speak(line(l).say, { who: voiceOf(l) }); }, "plain sayline"), h("div", { class: "mean " + L().meanType }, line(l).mean))) }));
        let playing = false;
        const play = btn("", async () => {
          if (playing) { playing = false; g.Voice.stop(); return label(); }
          playing = true; label();
          for (const r of rows) { if (!playing || !on()) break; rows.forEach((o) => o.el.classList.toggle("now", o === r)); r.el.scrollIntoView({ block: "nearest", behavior: "smooth" }); await x.speak(line(r.l).say, { who: voiceOf(r.l) }); await g.Voice.wait(380); }
          rows.forEach((o) => o.el.classList.remove("now")); playing = false; label();
        }, "btn");
        const label = () => { play.textContent = playing ? "■ " + t().stop : "▶ " + t().play; };
        label();
        put(root, h("p", { class: "want" }, score_), h("div", { class: "row spread" }, h("h2", {}, t().taleRead), play), h("div", { class: "talk" }, rows.map((r) => r.el)), main(t().taleRetell, () => { playing = false; g.Voice.stop(); retell(); }), btn(t().retellSkip, end, "btn link"));
        scrollTo(0, 0);
      }

      /* 4. Tell it: 60, 45, then 30 seconds; the last time without the words to lean on. */
      function retell() {
        const words = cues(L(), e), done = [];
        let noMic = false;
        const face = (w) => { const c = L().word(w); return h("span", { class: "cue" }, h("b", {}, L().ownScript ? x.rom(c.reading) : c.front), h("small", {}, c.back)); };
        function round(n) {
          const secs = ROUNDS[n], clock = h("div", { class: "clock", role: "timer" }, String(secs)), vu = h("div", { class: "vu", "aria-hidden": "true" }, h("i", {})), note = h("p", { class: "verdict", role: "status" }, " "), foot = h("div", { class: "row center" });
          const go = btn("🎙️ " + t().retellGo, async () => {
            g.Voice.stop(); go.disabled = true;
            let tape = null;
            try { tape = await g.Sound.telling(secs, (v) => { vu.firstChild.style.width = v + "%"; }); } catch (err) { noMic = true; note.textContent = t().retellNoMic; }
            if (!on()) { if (tape) tape.stop(); return; }
            if (tape) note.textContent = t().retellNow;
            const from = Date.now();
            let over = false;
            const stop = () => { over = true; if (tape) tape.stop(); };
            go.replaceWith(btn("■ " + t().retellStop, stop, "btn"));
            while (!over && on() && Date.now() - from < secs * 1000) { clock.textContent = String(Math.ceil(secs - (Date.now() - from) / 1000)); await g.Voice.wait(200); }
            if (!on()) { if (tape) tape.stop(); g.Sound.close(); return; }
            stop();
            const used = Math.max(1, Math.round((Date.now() - from) / 1000)), r = tape ? await tape.done : null;
            if (!on()) return;
            vu.firstChild.style.width = "0"; clock.textContent = "✓"; chime("right");
            done.push(Object.assign({ used, of: secs }, r)); mark(id(e), 0, n + 1);
            root.querySelectorAll(".row.center .btn").forEach((b) => b.remove());
            put(note, r ? [h("span", {}, t().retellSpoke(Math.min(r.spoke, used), used)), r.pause >= 1 ? h("span", {}, ". " + t().retellGap(r.pause)) : null] : t().retellNoMic);
            put(foot, r ? btn("▶ " + t().recMine, () => { g.Voice.stop(); new Audio(r.url).play(); }, "btn") : null, btn("↻ " + t().hearAgain, story, "btn"), n < 2 ? main(t().retellNext, () => round(n + 1)) : main(t().cont, sum));
          }, "btn main");
          put(root, h("div", { class: "count" }, t().retellRound(n + 1)), h("h2", {}, t().retell), n ? null : h("p", { class: "muted" }, t().retellSub + " " + t().retellSay), clock,
            n < 2 ? h("div", { class: "cues", "aria-label": t().retellCues }, words.map(face)) : h("p", { class: "muted" }, t().retellNoCues), vu, note, h("div", { class: "row center" }, go), foot, n || noMic ? null : h("p", { class: "muted small" }, t().studioMic), btn(t().retellSkip, end, "btn link"));
          scrollTo(0, 0);
        }
        let telling = false;
        async function story() { telling = !telling; if (!telling) return g.Voice.stop(); for (const l of lines) { if (!telling || !on()) break; await x.speak(line(l).say, { who: voiceOf(l) }); await g.Voice.wait(300); } telling = false; }
        function sum() {
          telling = false; g.Voice.stop();
          const share = (r) => Math.round(100 * Math.min(r.spoke, r.used) / r.used), all = done.filter((r) => r.spoke !== undefined);
          x.did("speak"); x.reward(12); chime("done");
          put(root, h("h2", {}, t().retellDone), all.length === 3 ? h("div", { class: "rounds" }, all.map((r, i) => h("div", {}, h("small", {}, `${t().retellRound(i + 1)}, ${t().retellTime(r.used)}`), h("span", { class: "bar" }, h("i", { style: `width:${share(r)}%` })), h("b", {}, share(r) + "%")))) : null,
            h("p", { class: "want" }, all.length === 3 && share(all[2]) > share(all[0]) + 3 ? t().retellUp : t().retellSame), end_());
        }
        round(0);
      }
      const end_ = () => { const n = list()[list().indexOf(e) + 1]; return h("div", { class: "after" }, x.after("tale"), n ? h("p", {}, h("a", { class: "btn", href: "#/tale/" + n.id }, `${t().taleNext}: ${title(n)}`)) : null, h("p", {}, h("a", { href: "#/tale" }, t().taleBack))); };
      function end() { g.Voice.stop(); put(root, h("h2", {}, "✓ " + title(e)), end_()); scrollTo(0, 0); }

      listen();
      return h("div", { class: "col pad wide" }, back("#/tale", t().taleBack), h("h1", {}, name(e)), root);
    }

    /* ── the speed round ── */
    function speed() {
      const box = h("div", { class: "speed" }), key = course() + ".speed", known = x.learned().filter((it) => it.kind === "word" && g.Memory.strength((state().mem || {})[it.id]) >= 2);
      let live = true;
      gone = () => { live = false; };
      const start = () => {
        const until = Date.now() + 60000, clock = h("div", { class: "clock", role: "timer" }, "60"), stage = h("div", {});
        let right = 0, last = null;
        put(box, clock, stage);
        const tick = setInterval(() => { const left = Math.ceil((until - Date.now()) / 1000); clock.textContent = String(Math.max(0, left)); if (left <= 0 || !live || !box.isConnected) { clearInterval(tick); if (live && box.isConnected) finish(); } }, 200);
        const card = () => {
          if (Date.now() >= until) return;
          const it = g.Pick.shuffle(known.filter((k) => k !== last))[0], others = g.Pick.shuffle(known.filter((k) => k !== it && k.back !== it.back && k.reading !== it.reading && !g.Quiz.alike(k, it))).slice(0, 2);
          last = it;
          put(stage, h("div", { class: "glyph word" }, L().ownScript && x.plain() && !x.canRead(it.key) ? x.rom(it.reading) : it.front), h("div", { class: "options one" }, g.Pick.shuffle([it, ...others]).map((o, i) => btn(o.back, (ev) => {
            if (o === it) { right++; ev.currentTarget.classList.add("right"); setTimeout(card, 90); } else { ev.currentTarget.classList.add("wrong"); ev.currentTarget.disabled = true; }
          }, "opt", { "data-n": String(i + 1) }))));
        };
        const finish = () => {
          const best = score(key)[0];
          mark(key, 0, right); x.reward(Math.min(10, Math.round(right / 3))); chime("done");
          put(box, h("p", { class: "want" }, t().speedEnd(right)), h("p", { class: "muted" }, right > best ? "🏅 " + t().speedNew : t().speedBest(best)), main(t().speedAgain, start));
        };
        card();
      };
      put(box, known.length < 12 ? h("p", {}, t().speedFew) : [score(key)[0] ? h("p", { class: "muted" }, t().speedBest(score(key)[0])) : null, main(t().speedGo, start)]);
      return h("div", { class: "col pad" }, back("#/practice", t().practice), h("h1", {}, "⏱️ " + t().speed), h("p", { class: "lead" }, t().speedSub), box);
    }
    return { tale, speed, next, leave };
  };
})(typeof window !== "undefined" ? window : globalThis);
