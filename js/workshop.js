/* Two pages for people who help make the course: checking the clips by ear, and recording a voice for it.
 * Both keep everything in this browser until the helper saves a file to send in. The course's own maker turns
 * those files into better clips with tools/voice/import_recordings.py. */
(function (g) {
  "use strict";
  const { PATH, Quiz, Voice, VoiceKey, TONE_SETS } = g;
  const TEXT = {
    en: {
      me: "Me", checkTitle: "Check the voices", checkLead: "Listen to each one. Is it what a native speaker would say, with the right sound and the right tone?", fine: "Sounds right", wrong: "Something's off", why: "What is it?", reasons: ["Wrong tone or stress", "Wrong sound", "Unnatural or hard to follow", "The text or translation is wrong"], note: "Anything to add (optional)", next: "Save and go on", left: (n, of) => `${n} of ${of} checked`, saveList: "Save my list", again: "Undo the last one", all: "You have checked everything here. Thank you.", kinds: "What to check", kind: { word: "Words", sent: "Sentences" }, savedHere: "Your marks are kept in this browser. Save the list and send it to the person who runs this site.", bad: (n) => `${n} marked`,
      recTitle: "Record your voice", recLead: "For native Thai speakers. Read each word the way you would say it to a friend, not too fast. A quiet room matters more than a good microphone.", who: "Your voice", whos: { f: "Woman", m: "Man" }, rec: "Record", stop: "Stop", hear: "Hear it", redo: "Again", keep: "Keep and go on", skip: "Skip", list: "List", lists: { start: "Start here: words that differ by tone", core: "The first 300 words" }, done: (n, of) => `${n} of ${of} recorded`, pack: "Save all as one file", packing: "Packing…", agree: "I'm the person speaking, and Thai Lab may use these recordings in the course.", agreeFirst: "Tick the box first.", blocked: "The microphone is blocked. Allow it in the address bar, then try again.", none: "This browser can't record.", quiet: "That was very quiet. Move closer and try again.", loud: "That was too loud and got cut off. Move back a little.", recHere: "Recordings stay in this browser until you save the file and send it yourself.", erase: "Erase my recordings", eraseSure: "Erase every recording in this browser?",
    },
    th: {
      me: "ฉัน", checkTitle: "ตรวจเสียง", checkLead: "ฟังทีละเสียง เจ้าของภาษาพูดแบบนี้ไหม ทั้งเสียงและการเน้น", fine: "ถูกต้อง", wrong: "มีบางอย่างผิด", why: "ผิดตรงไหน", reasons: ["วรรณยุกต์หรือการเน้นผิด", "เสียงผิด", "ไม่เป็นธรรมชาติหรือฟังยาก", "ข้อความหรือคำแปลผิด"], note: "เพิ่มเติม (ไม่บังคับ)", next: "บันทึกแล้วไปต่อ", left: (n, of) => `ตรวจแล้ว ${n} จาก ${of}`, saveList: "บันทึกรายการ", again: "ย้อนข้อล่าสุด", all: "ตรวจครบแล้ว ขอบคุณมาก", kinds: "ตรวจอะไร", kind: { word: "คำ", sent: "ประโยค" }, savedHere: "ผลการตรวจเก็บไว้ในเบราว์เซอร์นี้ บันทึกรายการแล้วส่งให้ผู้ดูแลเว็บไซต์", bad: (n) => `ทำเครื่องหมาย ${n}`,
      recTitle: "อัดเสียงของคุณ", recLead: "สำหรับเจ้าของภาษาไทย อ่านแต่ละคำเหมือนพูดกับเพื่อน ไม่ต้องเร็ว ห้องเงียบสำคัญกว่าไมโครโฟนดี", who: "เสียงของคุณ", whos: { f: "ผู้หญิง", m: "ผู้ชาย" }, rec: "อัดเสียง", stop: "หยุด", hear: "ฟัง", redo: "อัดใหม่", keep: "เก็บแล้วไปต่อ", skip: "ข้าม", list: "ชุดคำ", lists: { start: "เริ่มที่นี่: คำที่ต่างกันที่วรรณยุกต์", core: "300 คำแรก" }, done: (n, of) => `อัดแล้ว ${n} จาก ${of}`, pack: "บันทึกทั้งหมดเป็นไฟล์เดียว", packing: "กำลังรวมไฟล์…", agree: "ฉันเป็นเจ้าของเสียง และอนุญาตให้ Thai Lab ใช้เสียงนี้ในคอร์ส", agreeFirst: "กรุณาทำเครื่องหมายในช่องก่อน", blocked: "ไมโครโฟนถูกปิดกั้น อนุญาตในแถบที่อยู่แล้วลองใหม่", none: "เบราว์เซอร์นี้อัดเสียงไม่ได้", quiet: "เสียงเบามาก ขยับเข้าใกล้แล้วลองใหม่", loud: "เสียงดังเกินไป ถอยออกมาเล็กน้อย", recHere: "เสียงอยู่ในเบราว์เซอร์นี้จนกว่าคุณจะบันทึกไฟล์และส่งเอง", erase: "ลบเสียงของฉัน", eraseSure: "ลบเสียงทั้งหมดในเบราว์เซอร์นี้หรือไม่",
    },
  };
  const RATE = 24000;

  /* ── file helpers: a WAV, and a ZIP with nothing compressed ── */
  function wav(samples, rate) {
    const b = new DataView(new ArrayBuffer(44 + samples.length * 2)), put = (at, s) => [...s].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0)));
    put(0, "RIFF"); b.setUint32(4, 36 + samples.length * 2, true); put(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); put(36, "data"); b.setUint32(40, samples.length * 2, true);
    samples.forEach((x, i) => b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true));
    return new Uint8Array(b.buffer);
  }
  let table = null;
  function crc(bytes) {
    table = table || Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1; return n >>> 0; });
    let c = 0xffffffff;
    for (const x of bytes) c = table[(c ^ x) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  /** files: [[name, Uint8Array]] */
  function zip(files) {
    const parts = [], list = [], enc = new TextEncoder();
    let at = 0;
    for (const [name, data] of files) {
      const n = enc.encode(name), sum = crc(data);
      const head = (sig, size) => { const v = new DataView(new ArrayBuffer(size)); v.setUint32(0, sig, true); return v; };
      const a = head(0x04034b50, 30), b = head(0x02014b50, 46);
      for (const [v, o] of [[a, 4], [b, 6]]) { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 8, 0x21, true); v.setUint32(o + 10, sum, true); v.setUint32(o + 14, data.length, true); v.setUint32(o + 18, data.length, true); v.setUint16(o + 22, n.length, true); }
      b.setUint16(4, 20, true); b.setUint32(42, at, true);
      parts.push(new Uint8Array(a.buffer), n, data); list.push(new Uint8Array(b.buffer), n);
      at += 30 + n.length + data.length;
    }
    const size = list.reduce((s, x) => s + x.length, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
    return new Blob([...parts, ...list, new Uint8Array(end.buffer)], { type: "application/zip" });
  }
  const csv = (rows) => "\ufeff" + rows.map((r) => r.map((x) => { const s = String(x == null ? "" : x), safe = /^[=+\-@\t]/.test(s) ? "'" + s : s; return `"${safe.replace(/"/g, '""')}"`; }).join(",")).join("\r\n");

  /* ── recordings live in the browser's own database: too big for localStorage ── */
  const db = () => new Promise((ok, no) => { const r = indexedDB.open("thailab-recordings", 1); r.onupgradeneeded = () => r.result.createObjectStore("clips"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const store = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction("clips", mode), r = fn(tx.objectStore("clips")); tx.oncomplete = () => { d.close(); ok(r && r.result); }; tx.onerror = tx.onabort = () => { d.close(); no(tx.error); }; }); };

  g.workshopViews = function ({ h, btn, main, course, rom, latin }) {
    const T = () => TEXT[course() === "en" ? "th" : "en"];
    const back = () => h("p", { class: "back" }, h("a", { href: "#/me" }, "‹ " + T().me));
    const save = (name, blob) => { const a = h("a", { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
    let quit = () => {};
    const leave = () => { quit(); quit = () => {}; };

    /* What to check, most important first: the words that differ only by tone, then the course in order. */
    function clipsToCheck(kind) {
      const out = new Map(), th = course() === "th";
      const add = (say, shown, mean) => { const k = VoiceKey.key(say); if (!out.has(k) && Voice.voicesOf(say).length) out.set(k, { k, say, shown, mean }); };
      if (kind === "word" && th) for (const [a, b, c] of TONE_SETS.flat()) add(a, b, c);
      for (const l of PATH[course()].flatMap((s) => s.lessons)) for (const it of l.items) {
        if (kind === "word") {
          if (it.kind === "word" || it.kind === "read") add(it.w.th, it.w.rom, it.w.en);
          if (it.kind === "enword") add(Quiz.oneOf(it.w.en), null, it.w.th);
          if (it.kind === "enread") add(it.w.en, null, it.w.th);
          if (it.kind === "pair") { add(it.a, null, it.why); add(it.b, null, it.why); }
        } else if (it.kind === "sent") add(it.s.th.join(""), it.s.th.map(latin).join(" "), it.s.en);
        else if (it.kind === "ensent") add(it.s.en, null, Array.isArray(it.s.th) ? it.s.th.join("") : it.s.th);
      }
      return [...out.values()];
    }
    function check() {
      const id = "thailab.check." + course(), read = () => { try { return JSON.parse(localStorage.getItem(id)) || {}; } catch (e) { return {}; } };
      let marks = read(), kind = "word", list = clipsToCheck(kind), last = null, live = true;
      const keep = () => { try { localStorage.setItem(id, JSON.stringify(marks)); } catch (e) { /* private mode */ } };
      const box = h("div", { class: "checkbox" }), status = h("p", { class: "muted", role: "status" });
      const key = (e) => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return; const b = box.querySelector({ 1: ".yes", 2: ".no" }[e.key]) || (e.key === " " && !e.target.closest("button") ? box.querySelector(".ear") : null); if (b) { e.preventDefault(); b.click(); } };
      addEventListener("keydown", key);
      quit = () => { live = false; removeEventListener("keydown", key); };
      function show(it = list.find((x) => !marks[x.k])) {
        const n = list.filter((x) => marks[x.k]).length, bad = Object.values(marks).filter((x) => x[0] === "bad").length;
        status.textContent = `${T().left(n, list.length)}. ${T().bad(bad)}`;
        if (!it) return box.replaceChildren(h("p", { class: "want" }, T().all));
        const voices = Voice.voicesOf(it.say), done = (v) => { marks[it.k] = v; last = it; keep(); if (live) show(); };
        const more = h("div", { class: "whybox", hidden: true });
        const picked = new Set(), note = h("input", { "aria-label": T().note, placeholder: T().note });
        more.append(h("h2", {}, T().why), h("div", { class: "row" }, T().reasons.map((r, i) => btn(r, (e) => { picked.has(i) ? picked.delete(i) : picked.add(i); e.currentTarget.setAttribute("aria-pressed", String(picked.has(i))); }, "btn pressable", { "aria-pressed": "false" }))), note, main(T().next, () => done(["bad", [...picked].map((i) => TEXT.en.reasons[i]).join("; "), note.value.trim()])));
        const no = btn("✗ " + T().wrong, () => { more.hidden = false; no.setAttribute("aria-expanded", "true"); }, "btn no", { "aria-expanded": "false" });
        box.replaceChildren(h("div", { class: "glyph word th" }, it.say), it.shown ? h("p", {}, rom(it.shown)) : "", h("p", { class: "mean" }, it.mean),
          h("div", { class: "row center" }, voices.map((v, i) => btn(i ? `🔊 ${i + 1}` : "🔊", () => Voice.speak(it.say, { who: v }), i ? "btn round" : "btn ear", { "aria-label": `🔊 ${i + 1} ${it.say}` }))),
          h("div", { class: "row2" }, no, btn("✓ " + T().fine, () => done(["ok"]), "btn main yes")), more);
        Voice.speak(it.say, { who: voices[0] });
      }
      const pick = h("div", { class: "seg", role: "group", "aria-label": T().kinds }, ["word", "sent"].map((k) => btn(T().kind[k], (e) => { kind = k; list = clipsToCheck(k); for (const b of e.currentTarget.parentNode.children) b.setAttribute("aria-pressed", String(b === e.currentTarget)); show(); }, "", { "aria-pressed": String(k === kind) })));
      setTimeout(() => live && show(), 0);
      return h("div", { class: "col pad" }, back(), h("h1", {}, T().checkTitle), h("p", { class: "lead" }, T().checkLead), pick, status, box,
        h("div", { class: "row" }, btn(T().again, () => { if (last) { const it = last; delete marks[it.k]; last = null; keep(); show(it); } }, "btn"),
          btn("⬇ " + T().saveList, () => {
            const all = new Map([...clipsToCheck("word"), ...clipsToCheck("sent")].map((x) => [x.k, x]));
            save(`thai-lab-check-${course()}.csv`, new Blob([csv([["file", "text", "romanization", "meaning", "verdict", "problem", "note"], ...Object.entries(marks).map(([k, v]) => { const x = all.get(k) || {}; return [`audio/${course()}/${(x.say && Voice.voicesOf(x.say)[0]) || "f"}/${k}.mp3`, x.say, x.shown, x.mean, v[0] === "ok" ? "fine" : "wrong", v[1], v[2]]; }).sort((a, b) => (a[4] < b[4] ? 1 : -1))])], { type: "text/csv" }));
          }, "btn")), h("p", { class: "muted small" }, T().savedHere));
    }

    /* ── recording Thai ── */
    function toRecord(which) {
      const seen = new Set(), out = [], add = (th, r, en) => { if (!seen.has(th)) { seen.add(th); out.push({ th, rom: r, en }); } };
      if (which === "start") { for (const [a, b, c] of TONE_SETS.flat()) add(a, b, c); return out; }
      for (const l of PATH.th.filter((s) => !s.abc).flatMap((s) => s.lessons)) for (const it of l.items) if (it.kind === "word" && out.length < 300) add(it.w.th, it.w.rom, it.w.en);
      return out;
    }
    function record() {
      let which = "start", who = "f", list = toRecord(which), at = 0, have = new Set(), stream = null, ctx = null, live = true, busy = false;
      const off = () => { if (stream) stream.getTracks().forEach((k) => k.stop()); stream = null; };
      quit = () => { live = false; off(); };
      const box = h("div", { class: "recbox" }), status = h("p", { class: "muted", role: "status" }), agree = h("input", { type: "checkbox", id: "agree" });
      const name = (it) => `${who}/${VoiceKey.key(it.th)}`, count = () => { status.textContent = T().done(list.filter((x) => have.has(name(x))).length, list.length); };
      /* Record until the button is pressed again, or six seconds. */
      async function take(b, note) {
        if (!navigator.mediaDevices || !g.MediaRecorder) { note.textContent = T().none; return null; }
        try { ctx = ctx || new (g.AudioContext || g.webkitAudioContext)(); await ctx.resume(); if (!stream || !stream.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { note.textContent = T().blocked; return null; }
        const rec = new MediaRecorder(stream), bits = [];
        rec.ondataavailable = (e) => bits.push(e.data);
        const over = new Promise((r) => { rec.onstop = r; });
        rec.start(); b.textContent = "■ " + T().stop; b.onclick = () => rec.state === "recording" && rec.stop();
        const limit = setTimeout(() => rec.state === "recording" && rec.stop(), 6000);
        await over; clearTimeout(limit); b.onclick = null;
        const raw = await ctx.decodeAudioData(await new Blob(bits, { type: rec.mimeType }).arrayBuffer());
        const oc = new (g.OfflineAudioContext || g.webkitOfflineAudioContext)(1, Math.ceil(raw.duration * RATE), RATE), src = oc.createBufferSource();
        src.buffer = raw; src.connect(oc.destination); src.start();
        return (await oc.startRendering()).getChannelData(0);
      }
      function show() {
        const it = list[at];
        count();
        if (!it) return box.replaceChildren(h("p", { class: "want" }, "✓ " + T().done(list.filter((x) => have.has(name(x))).length, list.length)));
        let clip = null;
        const note = h("p", { class: "verdict", role: "status" }, " "), acts = h("div", { class: "row center" });
        const go = () => { at++; show(); };
        const b = btn("🎤 " + T().rec, async () => {
          if (busy) return;
          busy = true; acts.replaceChildren(); note.textContent = " "; Voice.stop();
          const x = await take(b, note).catch(() => null);
          busy = false; b.textContent = "🎤 " + T().redo;
          if (!x || !live) return;
          const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
          if (top < 0.02) { note.textContent = T().quiet; return; }
          if (top > 0.995) note.textContent = T().loud;
          clip = wav(x, RATE);
          const src = URL.createObjectURL(new Blob([clip], { type: "audio/wav" }));
          new Audio(src).play().catch(() => {});
          acts.replaceChildren(btn("▶ " + T().hear, () => new Audio(src).play(), "btn"), main(T().keep, async () => { await store("readwrite", (s) => s.put(clip, name(it))); have.add(name(it)); go(); }));
        }, "btn mic");
        box.replaceChildren(h("div", { class: "count" }, `${at + 1} / ${list.length}${have.has(name(it)) ? " ✓" : ""}`), h("div", { class: "glyph word th" }, it.th), h("p", { class: "muted" }, it.rom + " · " + it.en), b, note, acts, btn(T().skip, go, "btn link"));
      }
      const from = () => { at = Math.max(0, list.findIndex((x) => !have.has(name(x)))); if (list.every((x) => have.has(name(x)))) at = list.length; show(); };
      const seg = (label, opts, now, fn) => h("div", { class: "seg", role: "group", "aria-label": label }, h("span", {}, label), Object.entries(opts).map(([v, text]) => btn(text, (e) => { for (const z of e.currentTarget.parentNode.querySelectorAll("button")) z.setAttribute("aria-pressed", String(z === e.currentTarget)); fn(v); from(); }, "", { "aria-pressed": String(v === now) })));
      store("readonly", (s) => s.getAllKeys()).then((k) => { have = new Set(k); if (live) from(); }, () => live && from());
      const pack = btn("⬇ " + T().pack, async () => {
        if (!agree.checked) { status.textContent = T().agreeFirst; agree.focus(); return; }
        pack.disabled = true; status.textContent = T().packing;
        const files = [];
        for (const k of await store("readonly", (s) => s.getAllKeys())) files.push([k + ".wav", await store("readonly", (s) => s.get(k))]);
        const words = new Map([...toRecord("start"), ...toRecord("core")].map((x) => [VoiceKey.key(x.th), x]));
        files.push(["list.csv", new TextEncoder().encode(csv([["file", "thai", "romanization", "english"], ...files.map(([n]) => { const x = words.get(n.slice(2, -4)) || {}; return [n, x.th, x.rom, x.en]; })]))]);
        save("thai-lab-recordings.zip", zip(files)); pack.disabled = false; count();
      }, "btn main");
      return h("div", { class: "col pad" }, back(), h("h1", {}, T().recTitle), h("p", { class: "lead" }, T().recLead), seg(T().who, T().whos, who, (v) => { who = v; }), seg(T().list, T().lists, which, (v) => { which = v; list = toRecord(v); }), status, box,
        h("label", { class: "agree", for: "agree" }, agree, " " + T().agree), pack, h("p", { class: "muted small" }, T().recHere), btn(T().erase, async () => { if (confirm(T().eraseSure)) { await store("readwrite", (s) => s.clear()); have = new Set(); from(); } }, "btn link"));
    }
    return { check, record, leave };
  };
  g.Workshop = { zip, wav, csv };
})(window);
