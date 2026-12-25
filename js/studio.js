/* The screens beside the lessons: conversations to act out, the voice studio, hands-free listening, the word list,
 * the phrasebook, progress, and the placement check. app.js passes in what they share with the lessons. */
(function (g) {
  "use strict";
  const { DICT, THEMES, PATH, Quiz, Thai, Tones, Voice, Memory, Reader } = g;

  g.studioViews = function (x) {
    const { h, btn, main, speak, melody, rom, course, t, state, save, plain, canRead, sound } = x;
    const th = () => course() === "th";
    const back = (to, label) => h("p", { class: "back" }, h("a", { href: to }, "‹ " + label));
    /* Replace what an element holds, leaving out the parts that do not apply. */
    const put = (el, ...kids) => el.replaceChildren(...kids.flat().filter((k) => k != null && k !== false));
    const page = (cls, ...kids) => h("div", { class: "col pad " + cls }, kids);
    /* A line of the language being learned, written the way the learner reads it. */
    const lineText = (l) => (th() ? (plain() && !l.th.every(canRead) ? rom(l.th.map(x.latin).join(" ")) : h("span", { class: "th" }, l.th.join(" "))) : l.en);
    const lineSay = (l) => (th() ? l.th.join("") : l.en);
    const lineMean = (l) => (th() ? l.en : l.th.join(""));
    let gone = () => {}; /* stops whatever the current screen has running */
    const leaveScreen = () => { gone(); gone = () => {}; Voice.stop(); };

    /* ── conversations: listen, then take a role ── */
    const FACE = { f: "👩", m: "👨" };
    function talkPlayer(talk, onDone, doneLabel) {
      const root = h("div", { class: "talkbox" });
      let live = true;
      gone = () => { live = false; };
      const bubble = (l, extra) => h("div", { class: "line " + l.who }, h("span", { class: "face", "aria-hidden": "true" }, FACE[l.who]), h("div", { class: "said" }, extra));
      function listen() {
        let playing = false, mean = true;
        const rows = talk.map((l) => {
          const meaning = h("div", { class: "mean" }, lineMean(l));
          const el = bubble(l, [btn([lineText(l)], () => { playing = false; label(); speak(lineSay(l), { who: l.who }); }, "plain sayline", { "aria-label": t().listen + ": " + lineMean(l) }), th() ? null : null, meaning]);
          return { el, meaning, l };
        });
        const play = btn("", async () => {
          if (playing) { playing = false; Voice.stop(); return label(); }
          playing = true; label();
          for (const r of rows) {
            if (!playing || !live) break;
            rows.forEach((o) => o.el.classList.toggle("now", o === r));
            r.el.scrollIntoView({ block: "nearest", behavior: "smooth" });
            await speak(lineSay(r.l), { who: r.l.who });
            await Voice.wait(350);
          }
          rows.forEach((o) => o.el.classList.remove("now"));
          playing = false; label();
        }, "btn");
        const label = () => { play.textContent = playing ? "■ " + t().stop : "▶ " + t().talkListen; };
        label();
        const toggle = btn(t().hideMeaning, () => { mean = !mean; rows.forEach((r) => { r.meaning.hidden = !mean; }); toggle.textContent = mean ? t().hideMeaning : t().showMeaning; }, "btn link");
        put(root, h("div", { class: "row spread" }, play, toggle), h("div", { class: "talk" }, rows.map((r) => r.el)),
          h("div", { class: "rolepick" }, h("h3", {}, t().talkRole), h("p", { class: "muted" }, t().talkRoleSub), h("div", { class: "row" }, ["f", "m"].filter((w) => talk.some((l) => l.who === w)).map((w) => btn([FACE[w] + " " + t().beWho[w]], () => { playing = false; Voice.stop(); role(w); }, "btn")))),
          onDone ? btn(t().talkSkip, onDone, "btn link") : null);
      }
      async function role(me) {
        const log = h("div", { class: "talk" }), turn = h("div", { class: "turn" });
        put(root, log, turn);
        const others = Quiz.shuffle([...talk, ...x.allTalks().flat()]).filter((l) => l.th.length > 1);
        for (const l of talk) {
          if (!live) return;
          if (l.who !== me) {
            log.append(bubble(l, [h("div", { class: "sayline" }, lineText(l)), h("div", { class: "mean" }, lineMean(l))]));
            log.lastChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
            await speak(lineSay(l), { who: l.who, quiet: true });
            continue;
          }
          await new Promise((next) => {
            const say = lineSay(l), wrong = [];
            for (const o of others) if (lineSay(o) !== say && lineMean(o) !== lineMean(l) && !wrong.some((w) => lineSay(w) === lineSay(o)) && Math.abs(o.th.length - l.th.length) < 4) { wrong.push(o); if (wrong.length === 2) break; }
            put(turn, h("p", { class: "ask" }, t().yourTurn), h("p", { class: "want" }, lineMean(l)), h("div", { class: "options one" }, Quiz.shuffle([l, ...wrong]).map((o) => btn([lineText(o)], async (e) => {
              const b = e.currentTarget;
              if (o !== l) { b.classList.add("wrong"); b.disabled = true; x.chime("wrong"); return; }
              for (const z of turn.querySelectorAll("button")) z.disabled = true;
              b.classList.add("right"); x.chime("right");
              await Voice.wait(250);
              put(turn, );
              log.append(bubble(l, [h("div", { class: "sayline" }, lineText(l)), h("div", { class: "mean" }, lineMean(l))]));
              await speak(say, { who: l.who, quiet: true });
              next();
            }, "opt"))));
            turn.scrollIntoView({ block: "nearest", behavior: "smooth" });
          });
        }
        if (!live) return;
        x.did(th() ? "speak" : "talk");
        put(turn, h("p", { class: "want" }, t().talkDone), h("div", { class: "row" }, btn(t().talkAgain, () => role(me === "f" ? "m" : "f"), "btn"), onDone ? main(doneLabel || t().cont, onDone) : null));
        turn.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
      listen();
      return root;
    }
    const talkList = () => THEMES.flatMap((k) => [k.talk, ...(k.more || [])].map((talk, i) => ({ id: k.id + "." + i, theme: k, n: i + 1, talk })));
    function talks(arg) {
      const one = arg && talkList().find((k) => k.id === decodeURIComponent(arg));
      if (one) {
        const all = talkList(), next = all[all.indexOf(one) + 1];
        return page("wide", back("#/talks", t().talks), h("h1", {}, `${one.theme.icon} ${one.theme.title[course()]} ${one.n > 1 ? one.n : ""}`), g.CULTURE[course()][one.theme.id] && one.n === 1 ? noteCard(g.CULTURE[course()][one.theme.id]) : null,
          talkPlayer(one.talk, next ? () => { x.reward(8); location.hash = "#/talks/" + next.id; } : () => { location.hash = "#/talks"; }, next ? t().nextUp(next.theme.title[course()]) : t().cont));
      }
      return page("wide", back("#/practice", t().practice), h("h1", {}, t().talks), h("p", { class: "lead" }, t().talksSub),
        h("div", { class: "tiles" }, talkList().map((k) => h("a", { class: "tile2", href: "#/talks/" + k.id }, h("span", { class: "ic", "aria-hidden": "true" }, k.theme.icon), h("span", {}, h("b", {}, k.theme.title[course()] + (k.n > 1 ? " " + k.n : "")), h("small", {}, th() ? k.talk[0].en : k.talk[0].en))))));
    }
    const noteCard = (text) => h("aside", { class: "goodnote" }, h("b", {}, t().goodToKnow), text.split("\n").map((p) => h("p", {}, p)));

    /* ── the voice studio ── */
    let ctx = null, stream = null;
    const LIVE = 3.2; /* seconds across the drawing while recording */
    async function mic() {
      if (!navigator.mediaDevices || !g.MediaRecorder) throw new Error("none");
      ctx = ctx || new (g.AudioContext || g.webkitAudioContext)();
      if (ctx.state !== "running") await ctx.resume();
      if (!stream || !stream.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
      return stream;
    }
    const micOff = () => { if (stream) { stream.getTracks().forEach((k) => k.stop()); stream = null; } };
    /* Record until the voice stops (or `max` seconds). live(list) gets the pitch so far. */
    async function record(max, live) {
      const s = await mic(), node = ctx.createMediaStreamSource(s), an = ctx.createAnalyser();
      an.fftSize = 2048; node.connect(an);
      const rec = new MediaRecorder(s), bits = [], buf = new Float32Array(2048), seen = [];
      rec.ondataavailable = (e) => bits.push(e.data);
      const over = new Promise((r) => { rec.onstop = r; });
      rec.start();
      const from = performance.now();
      let last = 0, voicedFor = 0;
      await new Promise((done) => {
        const tick = setInterval(() => {
          const now = (performance.now() - from) / 1000;
          an.getFloatTimeDomainData(buf);
          /* Every fourth sample is enough to draw with, and four times less work. */
          const f = Tones.pitch(buf.filter((_, i) => i % 3 === 0), ctx.sampleRate / 3);
          seen.push([now, f]);
          if (f) { last = now; voicedFor++; }
          live && live(seen, now);
          if (now > max || (voicedFor > 6 && now - last > 0.55)) { clearInterval(tick); done(); }
        }, 25);
      });
      rec.stop(); await over; node.disconnect();
      const blob = new Blob(bits, { type: rec.mimeType || "audio/webm" }), a = await ctx.decodeAudioData(await blob.arrayBuffer());
      return { url: URL.createObjectURL(blob), list: Tones.track(a.getChannelData(0), a.sampleRate) };
    }
    /* The learner's line over the target. Both run from the start of the voice to its end. */
    function lineOver(box, points, cls) {
      const svg = box.querySelector("svg.melody");
      if (!svg) return;
      const W = svg.viewBox.baseVal.width, H = svg.querySelector(".head").getAttribute("y2") * 1 + 2;
      svg.querySelector(cls === "model" ? ".mine.model" : ".mine:not(.model)")?.remove();
      box.classList.toggle("compared", cls !== "live" && !!svg.querySelector(".model") || cls === "model");
      const p = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      p.setAttribute("class", "mine " + (cls || ""));
      p.setAttribute("points", points.map(([u, st]) => `${(6 + u * (W - 12)).toFixed(1)},${(6 + (5 - Math.max(-6.5, Math.min(5.5, st))) / 11 * (H - 12)).toFixed(1)}`).join(" "));
      svg.append(p);
    }
    const problem = (e) => (e && e.message === "none" ? t().micNone : t().micBlocked);
    function studio(arg) {
      const list = arg ? [Quiz.items.get("th.w." + decodeURIComponent(arg))].filter(Boolean) : x.speakItems(8);
      const stage = h("div", { class: "studio" });
      let live = true;
      gone = () => { live = false; micOff(); };
      const ref = () => (state().voiceHz > 60 ? state().voiceHz : 0);
      function calibrate() {
        const status = h("p", { class: "verdict", role: "status" }, " "), level = h("div", { class: "vu" }, h("i", {}));
        const b = btn(["🎙️ ", t().rec], async () => {
          b.disabled = true; status.textContent = t().recNow;
          try {
            const r = await record(3, (seen) => { level.firstChild.style.width = Math.min(100, seen.filter((p) => p[1]).length * 1.4) + "%"; });
            const v = Tones.voiced(r.list).map((p) => p[1]);
            if (v.length < 25) { status.textContent = t().toneQuiet; b.disabled = false; return; }
            state().voiceHz = Math.round(Tones.median(v)); save();
            status.textContent = t().calDone;
            await Voice.wait(700); if (live) card(0);
          } catch (e) { status.textContent = problem(e); b.disabled = false; }
        }, "btn main");
        put(stage, h("h2", {}, t().calTitle), h("p", {}, t().calHow), level, status, b, h("p", { class: "muted small" }, t().studioMic));
      }
      function card(i) {
        const it = list[i];
        if (!it) { x.did("speak"); x.reward(10); put(stage, h("h2", {}, "✓"), h("p", { class: "want" }, t().studioDone), x.after("speak")); return; }
        const w = it.w, say = th() ? w.th : Quiz.speakable(w.en).split(" / ")[0], one = th() && !/-/.test(w.rom);
        const box = th() ? melody(w.rom, { height: 120, unit: one ? 170 : 78, labels: !one }, say) : h("div", {});
        const status = h("div", { class: "verdict", role: "status" }, one ? t().toneTip[Thai.romTone(w.rom)] : " "), after = h("div", { class: "row" });
        const b = btn(["🎙️ ", t().rec], async () => {
          Voice.stop(); b.disabled = true; after.replaceChildren(); status.className = "verdict"; status.textContent = t().recNow;
          let mine;
          try {
            await mic();
            const middle = ref() || 170;
            mine = await record(one ? 2.6 : 4.5, th() ? (seen) => { const v = seen.filter((p) => p[1]); if (v.length > 2) lineOver(box, v.map((p) => [Math.min(1, (p[0] - v[0][0]) / (one ? 0.9 : LIVE)), Tones.semis(p[1], middle)]), "live"); } : null);
          } catch (e) { status.textContent = problem(e); b.disabled = false; return; }
          if (!live) return;
          b.disabled = false; b.replaceChildren("🎙️ ", t().tryAgainWord);
          after.replaceChildren(btn("▶ " + t().recMine, () => { Voice.stop(); new Audio(mine.url).play(); }, "btn"), btn("▶ " + t().recModel, () => speak(say), "btn"));
          if (!th()) { status.textContent = " "; return; }
          const show = (cls, text) => { status.className = "verdict " + cls; status.textContent = text; };
          if (one) {
            const r = Tones.classify(mine.list, ref()), want = Thai.romTone(w.rom);
            if (!r) return show("", t().toneQuiet);
            lineOver(box, r.line.map((st, k, a) => [k / (a.length - 1), st]));
            const good = r.tone === want;
            show(good ? "good" : r.fit[want] > 0.62 * r.fit[r.tone] ? "near" : "off", good ? (r.fit[want] > 0.42 ? t().toneYes(t().tones[want]) : t().toneClose(t().tones[want])) : t().toneNo(t().tones[r.tone], t().tones[want]) + " " + t().toneTip[want]);
            if (good) x.chime("right");
          } else {
            const model = await Voice.samples(say), a = Tones.ends(mine.list.filter((p) => p[1])), theirs = model && Tones.track(model.samples, model.rate);
            const score = model && Tones.alike(mine.list, theirs);
            if (a.length < 8 || score === null) return show("", t().toneQuiet);
            /* The model speaker's own line, then the learner's, each around its middle and over the same width. */
            const spread = (l) => { const mid = Tones.median(l.map((p) => p[1])), t0 = l[0][0], span = l[l.length - 1][0] - t0 || 1; return l.map((p) => [(p[0] - t0) / span, Tones.semis(p[1], mid)]); };
            lineOver(box, spread(Tones.ends(theirs.filter((p) => p[1]))), "model"); lineOver(box, spread(a));
            show(score > 0.7 ? "good" : score > 0.4 ? "near" : "off", score > 0.7 ? t().melYes : score > 0.4 ? t().melClose : t().melNo);
            if (score > 0.7) x.chime("right");
          }
        }, "btn mic");
        put(stage, h("div", { class: "count" }, `${i + 1} / ${list.length}`), h("div", { class: "glyph word" }, th() ? (canRead(w.th) || !plain() ? h("span", { class: "th" }, w.th) : rom(w.rom)) : w.en), h("p", { class: "mean" }, th() ? w.en : w.th), box, status,
          h("div", { class: "row center" }, sound(say), b), after, main(i + 1 < list.length ? t().nextWord : t().cont, () => card(i + 1)), th() ? h("p", { class: "muted small" }, t().estimate + " ", btn(t().calAgain, calibrate, "btn link")) : null);
        speak(say, { quiet: true });
      }
      if (!list.length) return page("", h("p", {}, t().noWords));
      if (th() && !ref()) calibrate(); else setTimeout(() => card(0), 0);
      return page("", arg ? back("#/word/" + arg, t().words) : back("#/practice", t().practice), h("h1", {}, t().studio), h("p", { class: "lead" }, t().studioIntro), stage);
    }

    /* ── hands-free listening: hear the meaning, answer aloud, hear the answer twice ── */
    function listen() {
      const opts = Object.assign({ pause: 3, dir: "mean" }, state().settings.listen), items = x.listenItems(14);
      let on = false, i = 0, live = true, lock = null;
      const stop = () => { on = false; Voice.stop(); if (lock) lock.release().catch(() => {}); lock = null; };
      gone = () => { live = false; stop(); };
      const big = h("div", { class: "lbig" }), sub = h("div", { class: "lsub", role: "status" }), bar = h("div", { class: "prog" }, h("i", { style: "width:0%" }));
      const front = (it) => (it.w ? (th() ? it.w.en : it.w.th) : th() ? it.s.en : it.s.th);
      const target = (it) => (it.w ? (th() ? it.w.th : Quiz.speakable(it.w.en).split(" / ")[0]) : th() ? it.s.th.join("") : it.s.en);
      const shown = (it) => (it.w ? (th() ? (plain() && !canRead(it.w.th) ? rom(it.w.rom) : it.w.th) : it.w.en) : th() ? (plain() ? rom(it.s.th.map(x.latin).join(" ")) : it.s.th.join("")) : it.s.en);
      async function run() {
        on = true; label();
        try { lock = navigator.wakeLock && await navigator.wakeLock.request("screen"); } catch (e) { /* not allowed here */ }
        for (; i < items.length && on && live; i++) {
          const it = items[i], first = opts.dir === "mean";
          bar.firstChild.style.width = Math.round(100 * i / items.length) + "%";
          put(big, first ? front(it) : shown(it)); sub.textContent = " ";
          if (first) await speak(front(it).replace(/\(.*?\)/g, ""), { quiet: true }); else await speak(target(it), { quiet: true });
          if (!on || !live) break;
          sub.textContent = first ? t().think : " ";
          await Voice.wait(opts.pause * 1000 + target(it).length * 25);
          if (!on || !live) break;
          put(big, shown(it)); sub.textContent = front(it);
          await speak(target(it), { quiet: true }); await Voice.wait(900 + target(it).length * 40);
          if (!on || !live) break;
          await speak(target(it), { quiet: true }); await Voice.wait(700);
        }
        if (live && on && i >= items.length) { stop(); i = 0; bar.firstChild.style.width = "100%"; put(big, "✓"); sub.textContent = t().listenDone; x.reward(12); }
        label();
      }
      const play = btn("", () => { if (on) { stop(); label(); } else run(); }, "btn main");
      const label = () => { play.textContent = on ? "■ " + t().stop : "▶ " + t().play; };
      label();
      const pick = (name, key, list) => h("div", { class: "seg", role: "group", "aria-label": name }, h("span", {}, name), list.map(([v, text]) => btn(text, (e) => { opts[key] = v; state().settings.listen = opts; save(); for (const b of e.currentTarget.parentNode.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === e.currentTarget)); }, "", { "aria-pressed": String(opts[key] === v) })));
      if (items.length) big.append(front(items[0]));
      return page("", back("#/practice", t().practice), h("h1", {}, t().listenMode), h("p", { class: "lead" }, t().listenIntro), h("div", { class: "listener" }, big, sub, bar, play),
        pick(t().listenPause, "pause", [2, 3, 5].map((n) => [n, t().secs(n)])), pick(t().listenDir, "dir", [["mean", t().dirMean], ["target", t().dirTarget]]));
    }

    /* ── the word list ── */
    const bare = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const idOf = (w) => (th() ? "th.w." : "en.w.") + w.th;
    let topicsOf = null;
    const topicOf = (w) => { if (!topicsOf) { topicsOf = new Map(); for (const k of THEMES) for (const p of k.topics) for (const y of DICT.TOPICS[p] || []) if (!topicsOf.has(y.th)) topicsOf.set(y.th, k); } return topicsOf.get(w.th); };
    const wordsAll = () => [...DICT.WORDS.values()].filter((w) => Quiz.items.has(idOf(w)));
    const starred = (w) => (state().saved || {})[idOf(w)] > 0;
    const star = (w) => { const b = btn("", () => { state().saved = Object.assign({}, state().saved, { [idOf(w)]: starred(w) ? -Date.now() : Date.now() }); save(); face(); }, "starb"); const face = () => { const on = starred(w); b.textContent = on ? "★" : "☆"; b.classList.toggle("on", on); b.setAttribute("aria-label", on ? t().unstar : t().star); b.title = on ? t().unstar : t().star; }; face(); return b; };
    const meter = (m) => { const n = Memory.strength(m); return h("span", { class: "meter s" + n, role: "img", "aria-label": t().strengthNames[n], title: t().strengthNames[n] }, [1, 2, 3, 4].map((k) => h("i", { class: k <= n ? "on" : null }))); };
    let find = { q: "", level: "all", topic: "" };
    function words() {
      const list = h("div", { class: "wlist" }), count = h("p", { class: "muted small", role: "status" }), foot = h("div", {});
      const all = wordsAll(), mem = state().mem;
      const row = (w) => h("div", { class: "wrow" }, btn("🔊", () => speak(th() ? w.th : Quiz.speakable(w.en)), "btn round", { "aria-label": t().listen }), h("a", { href: "#/word/" + encodeURIComponent(w.th) }, h("b", {}, th() ? rom(w.rom) : w.en), h("span", { class: "thai" }, w.th), th() ? h("small", {}, w.en) : null), meter(mem[idOf(w)]), star(w));
      let shown = 60;
      const draw = () => {
        const q = bare(find.q.trim()), raw = find.q.trim();
        const hit = all.filter((w) => (!q || bare(w.rom).replace(/-/g, "").includes(q.replace(/[-\s]/g, "")) || w.en.toLowerCase().includes(q) || (/[\u0E00-\u0E7F]/.test(raw) && w.th.includes(raw)))
          && (find.level === "all" || (find.level === "saved" ? starred(w) : Memory.strength(mem[idOf(w)]) === find.level)) && (!find.topic || (topicOf(w) || {}).id === find.topic));
        if (q) hit.sort((a, b) => rank(a, q) - rank(b, q));
        count.textContent = t().wordCount(hit.length);
        list.replaceChildren(...(hit.length ? hit.slice(0, shown).map(row) : [h("p", {}, t().noWords)]));
        const n = Math.min(15, hit.length);
        put(foot, hit.length > shown ? btn(t().more, () => { shown += 120; draw(); }, "btn") : "", hit.length >= 4 && hit.length < all.length ? btn(t().practiceThese(n), () => x.practiceWords(Quiz.shuffle(hit).slice(0, 15).map((w) => Quiz.items.get(idOf(w)))), "btn main") : "");
      };
      const rank = (w, q) => { const r = bare(w.rom).replace(/-/g, ""), e = w.en.toLowerCase(); return e === q || r === q ? 0 : e.split(/[^a-z]+/).includes(q) ? 1 : e.startsWith(q) || r.startsWith(q) ? 2 : 3; };
      const input = h("input", { type: "search", class: "find", value: find.q, placeholder: t().findWord, "aria-label": t().findWord, autocomplete: "off", autocapitalize: "off", spellcheck: "false", oninput: (e) => { find.q = e.target.value; shown = 60; draw(); } });
      const levels = h("div", { class: "seg wrap", role: "group", "aria-label": t().level }, [["all", t().allWords], [1, t().strengthNames[1]], [2, t().strengthNames[2]], [3, t().strengthNames[3]], [4, t().strengthNames[4]], ["saved", "★ " + t().saved]].map(([v, text]) => btn(text, (e) => { find.level = v; shown = 60; for (const b of e.currentTarget.parentNode.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === e.currentTarget)); draw(); }, "", { "aria-pressed": String(find.level === v) })));
      const topic = h("select", { "aria-label": t().topic, onchange: (e) => { find.topic = e.target.value; shown = 60; draw(); } }, h("option", { value: "" }, t().topic + ": " + t().allWords), THEMES.map((k) => h("option", { value: k.id, selected: find.topic === k.id }, k.title[course()])));
      draw();
      return page("wide", h("h1", {}, t().words), input, levels, h("div", { class: "row spread" }, topic, count), list, foot);
    }
    function word(arg) {
      const w = DICT.WORDS.get(decodeURIComponent(arg || ""));
      if (!w) return words();
      const m = state().mem[idOf(w)], met = Quiz.items.has(idOf(w)), k = topicOf(w), en = Quiz.speakable(w.en).toLowerCase();
      const has = (it) => (th() ? it.kind === "sent" && it.s.th.includes(w.th) && it.s.th.length > 1 : it.kind === "ensent" && new RegExp(`(^|[^a-z])${en.split(" / ")[0].replace(/[^a-z ]/g, "")}([^a-z]|$)`, "i").test(it.s.en));
      const seen = new Set(), ex = [...Quiz.items.values()].filter((it) => has(it) && !seen.has(it.s.en) && seen.add(it.s.en)).sort((a, b) => a.s.en.length - b.s.en.length).slice(0, 6);
      const pieces = th() ? w.syl.split("|") : [], tones = th() ? Thai.analyzeWord(w.syl) : [];
      const like = th() ? wordsAll().concat((g.TONE_SETS || []).flat().map(([a, b, c]) => ({ th: a, rom: b, en: c }))).filter((y, i, a) => y.th !== w.th && bare(y.rom) === bare(w.rom) && a.findIndex((z) => z.th === y.th) === i).slice(0, 5) : [];
      const extra = th() ? Voice.voicesOf(w.th).filter((v) => v !== "f") : [];
      return page("wide word", back("#/words", t().words),
        h("div", { class: "whead" }, x.pic(w.en), h("div", {}, th() ? h("div", { class: "glyph word" }, rom(w.rom)) : h("div", { class: "glyph word" }, w.en), th() ? h("div", { class: "thai big" }, w.th) : h("p", {}, "อ่านว่า " + w.enth), h("p", { class: "mean" }, th() ? w.en : w.th)), star(w)),
        th() ? melody(w.rom, { height: 74, unit: 56, labels: true }, w.th) : null, h("div", { class: "row" }, sound(th() ? w.th : Quiz.speakable(w.en)), th() ? h("a", { class: "btn", href: "#/speak/" + encodeURIComponent(w.th) }, "🎙️ " + t().sayAlong) : null),
        extra.length ? h("p", { class: "row" }, h("span", { class: "muted" }, t().otherVoices), extra.map((v, i) => btn(String(i + 1), () => speak(w.th, { who: v }), "btn round"))) : null,
        h("p", { class: "row muted" }, meter(m), m ? `${t().strengthNames[Memory.strength(m)]}. ${t().nextSeen(m[3] - Memory.day())}` : met ? t().meet : "", k ? h("a", { href: "#/words", onclick: () => { find = { q: "", level: "all", topic: k.id }; } }, `${k.icon} ${k.title[course()]}`) : null),
        th() && g.WORDNOTES[w.th] ? h("aside", { class: "goodnote" }, h("b", {}, t().inSpeech), h("p", {}, g.WORDNOTES[w.th])) : null,
        ex.length ? [h("h2", {}, t().inSentences), h("div", { class: "exs" }, ex.map((it) => h("div", { class: "exrow" }, btn("🔊", () => speak(th() ? it.s.th.join("") : it.s.en), "btn round", { "aria-label": t().listen }), h("div", {}, h("div", {}, th() ? rom(it.s.th.map(x.latin).join(" ")) : it.s.en), th() ? h("div", { class: "thai" }, it.s.th.join("")) : null, h("div", { class: "muted" }, th() ? it.s.en : it.s.th)))))] : null,
        like.length ? [h("h2", {}, t().soundsLike), h("div", { class: "exs" }, [w, ...like].map((y) => h("div", { class: "exrow" }, btn("🔊", () => speak(y.th), "btn round", { "aria-label": t().listen }), melody(y.rom, { height: 34, unit: 24, small: true }, y.th), h("div", {}, h("b", {}, rom(y.rom)), " ", y.en))))] : null,
        tones.length && tones.every(Boolean) ? h("details", { class: "why" }, h("summary", {}, t().whyTone), h("table", {}, tones.map((a, i) => h("tr", {}, h("th", { class: "thai" }, pieces[i].replace("^", "")), h("td", {}, `${t().classes[a.cls]} class, ${a.length} vowel, ${a.ending === "open" ? "open end" : a.ending === "stop" ? "stopped end" : "sounded end"}${a.mark ? ", " + a.mark : ""}: `, h("b", { class: "t-" + a.tone }, t().tones[a.tone]), " tone"))))) : null);
    }

    /* ── phrasebook ── */
    let phraseQ = "", phraseT = "";
    function phrases() {
      const out = h("div", {});
      const all = THEMES.map((k) => ({ k, list: [...k.sentences, ...[k.talk, ...(k.more || [])].flat()].filter((l, i, a) => l.th.length > 1 && a.findIndex((y) => y.en === l.en) === i) }));
      const showBig = (l) => {
        const box = h("div", { class: "bigshow", role: "dialog", "aria-modal": "true", tabindex: "-1" }, h("div", { class: "thai" }, th() ? l.th.join("") : l.en), h("p", {}, th() ? l.en : l.th.join("")), h("small", {}, t().tapClose));
        const close = () => { box.remove(); removeEventListener("keydown", key); }, key = (e) => { if (e.key === "Escape") close(); };
        box.addEventListener("click", close); addEventListener("keydown", key);
        document.body.append(box); box.focus(); speak(lineSay(l), { who: l.who });
      };
      const draw = () => {
        const q = bare(phraseQ.trim()), one = phraseT || q;
        const rows = all.filter(({ k }) => !phraseT || k.id === phraseT).map(({ k, list }) => [k, list.filter((l) => !q || l.en.toLowerCase().includes(q) || bare(l.th.map(x.latin).join(" ")).includes(q) || l.th.join("").includes(phraseQ.trim()))]).filter((r) => r[1].length);
        out.replaceChildren(...(rows.length ? rows.map(([k, list]) => h("details", { class: "pgroup", open: !!one }, h("summary", {}, `${k.icon} ${k.title[course()]}`, h("small", {}, String(list.length))),
          list.map((l) => h("div", { class: "exrow" }, btn("🔊", () => speak(lineSay(l), { who: l.who }), "btn round", { "aria-label": t().listen }), h("div", {}, h("div", {}, h("b", {}, lineMean(l))), h("div", {}, th() ? rom(l.th.map(x.latin).join(" ")) : l.en)), btn("⤢", () => showBig(l), "btn round", { "aria-label": t().showBig, title: t().showBig }))))) : [h("p", {}, t().noWords)]));
      };
      draw();
      return page("wide", back("#/practice", t().practice), h("h1", {}, t().phrases), h("p", { class: "lead" }, t().phrasesSub), h("input", { type: "search", class: "find", value: phraseQ, placeholder: t().findWord, "aria-label": t().findWord, oninput: (e) => { phraseQ = e.target.value; draw(); } }), out);
    }

    /* ── progress ── */
    function strengths() { const n = [0, 0, 0, 0, 0]; for (const [id, m] of Object.entries(state().mem || {})) if (id.startsWith(course() + ".") && Quiz.items.has(id) && Quiz.items.get(id).kind !== "sent" && Quiz.items.get(id).kind !== "ensent") n[Memory.strength(m)]++; return n; }
    function memoryBar() {
      const n = strengths(), all = n[1] + n[2] + n[3] + n[4];
      if (!all) return h("p", { class: "muted" }, t().memEmpty);
      return h("div", { class: "membar" }, h("div", { class: "bar", role: "img", "aria-label": [1, 2, 3, 4].map((k) => `${n[k]} ${t().strengthNames[k]}`).join(", ") }, [4, 3, 2, 1].map((k) => (n[k] ? h("i", { class: "s" + k, style: `flex:${n[k]}` }) : null))),
        h("ul", {}, [4, 3, 2, 1].map((k) => h("li", {}, h("i", { class: "s" + k }), h("b", {}, String(n[k])), " " + t().strengthNames[k]))));
    }
    function comingBack() {
      const f = Memory.forecast(state().mem, course(), (id) => Quiz.items.has(id), 7), top = Math.max(1, ...f), d0 = new Date();
      return h("div", { class: "coming" }, f.map((n, i) => { const d = new Date(d0); d.setDate(d.getDate() + i); return h("div", {}, h("b", {}, n || ""), h("i", { style: `height:${Math.round(44 * n / top) + 2}px`, class: i ? null : "now" }), h("small", {}, i ? t().days[(d.getDay() + 6) % 7] : t().dueToday)); }));
    }
    function progress() {
      const log = state().log || {}, days = Object.entries(log), n = strengths();
      const answers = days.reduce((a, [, v]) => a + (v[1] || 0), 0), right = days.reduce((a, [, v]) => a + (v[2] || 0), 0);
      const stat = (v, label) => h("div", {}, h("b", {}, v), h("span", {}, label));
      const cells = [], start = new Date(); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 15 * 7);
      for (let i = 0; i < 112; i++) { const d = new Date(start); d.setDate(d.getDate() + i); const key = d.toLocaleDateString("en-CA"), xp = (log[key] || [0])[0], future = d > new Date(); cells.push(h("i", { class: future ? "no" : "a" + (xp ? xp < 20 ? 1 : xp < 50 ? 2 : xp < 100 ? 3 : 4 : 0), title: future ? null : `${d.toLocaleDateString()}: ${xp} XP` })); }
      const cans = PATH[course()].filter((s) => s.can && !s.review && s.lessons.filter((l) => l.kind !== "practice").every((l) => x.done(l.id)));
      return page("wide", h("h1", {}, t().progress), h("div", { class: "stats" }, stat(String(n[1] + n[2] + n[3] + n[4]), t().stat.words), stat(String(n[3] + n[4]), t().stat.strong), stat(String(days.filter(([, v]) => v[0]).length), t().stat.days), stat(answers ? Math.round(100 * right / answers) + "%" : "–", t().firstTry)),
        h("h2", {}, t().memory), memoryBar(), h("h2", {}, t().coming), comingBack(), h("h2", {}, t().activity), h("div", { class: "heat", role: "img", "aria-label": t().activity }, cells),
        h("h2", {}, t().cans), cans.length ? h("ul", { class: "cans" }, cans.map((s) => h("li", {}, s.can))) : h("p", { class: "muted" }, t().cansNone));
    }

    /* ── placement check ── */
    function place() {
      const secs = PATH[course()].filter((s) => !s.abc && !s.review && s.lessons.some((l) => l.items.some((it) => it.kind === "word" || it.kind === "enword")));
      const box = h("div", {});
      let lo = 0, hi = secs.length, asked = 0;
      const finish = () => {
        /* Start a little below the highest point reached: a short review is better than a gap. */
        const at = Math.max(0, lo - (lo > 1 ? 1 : 0)), s = secs[at];
        put(box, h("h2", {}, at ? t().placeResult(s.title) : t().placeZero), h("p", {}, at ? t().placeNote : t().placeZeroSub),
          at ? main(t().placeApply, () => { x.skipTo(s); location.hash = "#/"; }) : main(t().placeZero, () => { location.hash = "#/"; }), at ? btn(t().placeKeep, () => { location.hash = "#/"; }, "btn link") : null);
      };
      /* Halve the course each time: three of four right moves up, fewer moves down. */
      const round = () => {
        if (hi - lo < 2 || asked >= 28) return finish();
        const mid = (lo + hi) >> 1, pool = Quiz.shuffle([...new Set(secs[mid].lessons.flatMap((l) => l.items))].filter((it) => it.kind === "word" || it.kind === "enword")).slice(0, 4);
        let right = 0, i = 0;
        const ask = () => {
          if (i >= pool.length || right >= 3 || i - right >= 2) { if (right >= 3) lo = mid; else hi = mid; return round(); }
          const q = Quiz.question(pool[i], false, 0), it = pool[i], done = (good) => { asked++; i++; if (good) right++; bar.style.width = Math.min(96, asked * 4.5) + "%"; ask(); };
          const face = th() ? [h("div", { class: "glyph word" }, rom(it.w.rom)), h("div", { class: "thai big" }, it.w.th)] : [h("div", { class: "glyph word" }, it.w.en)];
          put(box, h("h2", {}, q.ask), face, h("div", { class: "options" }, q.options.map((o) => btn(o, () => done(o === q.answer), "opt"))), btn(t().dontKnow, () => done(false), "btn wide"));
          if (th()) speak(it.w.th);
        };
        ask();
      };
      const bar = h("i", { style: "width:0%" });
      box.append(h("p", {}, t().placeIntro), main(t().placeStart, round));
      return page("placing", back("#/", t().learn), h("h1", {}, t().place), h("div", { class: "prog" }, bar), box);
    }
    return { talkPlayer, talks, studio, listen, words, word, phrases, progress, place, memoryBar, comingBack, noteCard, leaveScreen, topicOf };
  };
})(window);
