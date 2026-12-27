/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Thai, taught in English. What a pack holds is explained in js/lang.js. */
(function (g) {
  "use strict";
  const { Langs, Pick, Thai, DICT, THEMES, STORIES, READ_TH, COURSE_TH, GRAMMAR2, I18N, Reader } = g;
  const { shuffle, options, bare } = Pick;
  const t = I18N.th;
  const rom = (k) => (DICT.WORDS.has(k) ? DICT.WORDS.get(k).rom : k);
  const thai = (s) => /[\u0E00-\u0E7F]/.test(s);
  const VOWEL_OF = { "า": "อา", "ี": "อี", "ู": "อู", "ิ": "อิ", "ั": "อะ", "เ": "เอ", "แ": "แอ", "โ": "โอ", "ไ": "ไอ", "ใ": "ใอ", "ำ": "อำ", "ื": "อือ" };
  const MARK = { "่": "mai ek", "้": "mai tho", "๊": "mai tri", "๋": "mai chattawa" };
  /* Words worth leaving out of a sentence: not particles, pronouns or little words that several others could replace. */
  const DULL = new Set(["ครับ", "ค่ะ", "คะ", "นะ", "ผม", "ฉัน", "หน่อย", "ก็", "ล่ะ", "เลย", "ที่", "นี้", "นี่", "นั้น", "นั่น", "หรือ", "แล้ว", "ไหม", "และ", "กับ", "ด้วย", "กัน", "มาก"]);
  const LITTLE = /^classifier|particle|^polite word/;
  const vowelLabel = (v) => `${v.rom} (${v.length})`;
  const readWords = READ_TH.flatMap((p) => p.words);
  /* Any number up to a million, as it is said. */
  const DIGIT = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"], PLACE = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];
  function number(n) {
    const d = String(n).split("").map(Number), parts = [];
    d.forEach((x, i) => {
      const p = d.length - 1 - i;
      if (!x && d.length > 1) return;
      if (p === 1) { if (x === 2) parts.push(["ยี่", "yîi"]); else if (x > 2) parts.push([DIGIT[x]]); parts.push(["สิบ"]); return; }
      if (p === 0 && x === 1 && n > 10 && d[i - 1]) { parts.push(["เอ็ด", "èt"]); return; }
      parts.push([DIGIT[x]]); if (p) parts.push([PLACE[p]]);
    });
    return { say: parts.map((x) => x[0]).join(""), text: parts.map((x) => x[1] || rom(x[0])).join("-") };
  }

  Langs.add({
    id: "th", flag: "🇹🇭", name: "Thai", pick: ["Learn Thai", "From zero, in English"],
    page: "en", ui: t, meanLang: "en", speech: "th-TH", script: /[\u0E00-\u0E7F]/, ownScript: true, joiner: "", type: "th", meanType: "",
    dict: DICT, themes: THEMES, stories: STORIES, goals: g.GOALS.th, cans: (g.CANS || {}).th || {}, notes: (g.CULTURE || {}).th || {}, usage: g.WORDNOTES || {}, sample: "สวัสดีครับ",
    get listen() { return (g.LISTENQ || {}).th; }, get clips() { return g.VOICES; },
    series: g.SERIES,
    story: (x) => ({ text: x.th, mean: x.en, q: x.qEn || x.q }),
    title: (x) => x.th,
    key: (w) => w.th,
    word: (w) => ({ front: w.th, back: w.en, reading: w.rom, say: w.th, typed: w.rom, spoken: w.th }),
    note: (it) => `${it.front} ${it.reading} = ${it.back}`,
    line: (l) => ({ text: Thai.write(l.th), mean: l.en, tiles: l.th, reading: l.th.map(rom).join(" "), say: l.th.join(""), words: l.th }),
    reading: rom,
    teachable: () => true, little: (w) => LITTLE.test(w.en),
    /* Which sentences use a word: given the word, a test for a sentence. */
    uses: (w) => (it) => it.words.includes(w.th),
    gap: (x) => !DULL.has(x) && DICT.WORDS.has(x) && !LITTLE.test(DICT.WORDS.get(x).en),
    meaning: (x) => (DICT.WORDS.has(x) ? Pick.oneOf(DICT.WORDS.get(x).en).toLowerCase() : null),
    sounds: (w) => w.rom,
    /* Typed in English letters: tone marks, dashes and doubled letters do not count, and bp/dt may be typed as p/t. */
    typedKey: (s) => (thai(s) ? s.replace(/[^\u0E00-\u0E7F]/g, "") : bare(s).replace(/ee/g, "i").replace(/bp/g, "p").replace(/dt/g, "t").replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1")),
    spokenKey: (s) => s.replace(/[^\u0E00-\u0E7F]/g, ""),
    split: (text) => Reader.thai(text).map((x) => (x.sep ? x : { t: x.t, k: x.w ? x.w.th : x.t, w: x.w })),
    find: (k) => { const w = Reader.lookup(k); return w ? { front: w.th, back: w.en, reading: w.rom, untaught: !!w.gloss } : null; },
    number,
    tune: true, toneSets: g.TONE_SETS, toneOf: (reading) => Thai.romTone(reading),
    /* Counting is learned in order, so "one" and "five" stay in their row even when a sentence needed them earlier. */
    inOrder: new Set("หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า สิบ".split(" ")),
    grammarId: "s",
    names: {
      words: (title, n) => `${title}: words ${n}`, sentences: (title, n) => `${title}: sentences ${n}`, talk: (title, n) => `${title}: conversation${n > 1 ? " " + n : ""}`,
      extra: (title, n) => `${title}: words again${n > 1 ? " " + n : ""}`,
      useful: (title, n) => `${title}: words you'll need${n}`, review: (n) => "Review " + n, reviewCan: (names) => `I still remember: ${names.join(", ")}.`, train: (k) => `Exam practice: ${t.ex.skill[k].toLowerCase()}`, checkpoint: (id, name) => `Level checkpoint: ${name}`,
      modes: { recall: "Recall", match: "Matching pairs", listen: "Listen and pick", type: "Type from memory", build: "Build sentences", fill: "Fill in the blank", mix: "Mixed practice", check: "Section checkpoint" },
    },

    sections(b) {
      const { add, sec, themes, theme, chunk, themeLessons, sentences, tale, reading } = b;
      const old = (id) => COURSE_TH.find((u) => u.id === id);
      const reads = READ_TH.map((p, i) => {
        const letters = [];
        for (const ch of p.adds) {
          if (Thai.BY.has(ch)) letters.push(add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch), letters: ch }));
          if (VOWEL_OF[ch] && !(i > 2 && ch === "ี")) { const f = VOWEL_OF[ch]; letters.push(add({ id: "th.v." + f, kind: "vowel", v: Thai.VOWELS.find((v) => v.form === f), letters: f.replace(/อ/g, "") })); }
          if (MARK[ch]) letters.push(add({ id: "th.m." + ch, kind: "mark", ch, name: MARK[ch], letters: ch }));
        }
        return { id: "read" + i, title: p.title, icon: p.adds[0] || "อ่าน", tip: p.tip, items: [...letters, ...p.words.map((w) => b.read(w, w.th + "." + (w.was || w.en)))] };
      });
      const tone = (id, title, rules) => {
        const pool = [...DICT.WORDS.values()].filter((w) => !w.syl.includes("|") && Thai.analyze(w.syl));
        const picks = pool.filter((_, i) => i % Math.max(1, Math.floor(pool.length / 12)) === 0).slice(0, 12);
        return { id, title, icon: "🎵", tip: old(rules ? "tone-rules" : "tones-ear").notes.join("\n"), items: picks.map((w) => add({ id: (rules ? "th.tr." : "th.t.") + w.th, kind: "tone", w, rules })) };
      };
      const gram = (id, icon) => sentences(old(id), icon), plain = (u) => reading(u, u.title);

      sec("Say hello", [...themeLessons(theme("hello")), tone("tones-ear", "Hear the five tones", false)]);
      sec("Start reading", reads.slice(0, 7), true);
      sec("People", themeLessons(theme("people")));
      sec("Whole syllables", reads.slice(7, 13), true);
      sec("Numbers and shopping", themeLessons(theme("numbers")));
      sec("High and low letters", reads.slice(13, 17), true);
      sec("Food", themeLessons(theme("food")));
      sec("Tones on the page", [...reads.slice(17, 23), tone("tone-rules", "The tone rules", true)], true);
      themes("home travel time small relatives numbers2 fruitveg kitchen town routine dates countries signs1 about1");
      const ready = (level, list = []) => sec(`Get ready for the ${level} exam`, [...list.map((x) => sentences(x)), ...b.train(level)]);
      ready("A1", GRAMMAR2.th.A1);
      themes("useful describe clothes2 looks feel personality weather animals2");
      const rare = old("rare").letters.map((ch) => add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch), letters: ch }));
      sec("The rest of the alphabet", chunk(rare, 4).map((ls, i) => ({ id: "rare" + i, title: "Rare letters " + (i + 1), icon: ls[0].c.ch, tip: old("rare").notes.join("\n"), items: ls })), true);
      sec("How sentences work", ["s-order", "s-question", "s-negation", "s-time", "s-want", "s-class"].map((id) => gram(id, "🧩")));
      themes("housework transport thaifood jobs now2 doing describe3 feel2 help2 speak3 move3 thing3");
      sec("Building sentences", GRAMMAR2.th.A2.map((x) => sentences(x)));
      sec("Intermediate", ["s-compare", "s-link"].map((id) => gram(id, "🔗")));
      themes("trip2 past2");
      ready("A2");
      themes("small2 school work restaurant health hotel hobbies phone festival tech money beach renting fitness emergency nature2 love opinions society learn2 work2 link2 world2 people3 think3 place3 life3 link3");
      sec("Longer sentences", GRAMMAR2.th.B1.map((x) => sentences(x)));
      sec("Advanced", [gram("s-formal", "📰"), ...GRAMMAR2.th.C1.map((x) => sentences(x))]);
      themes("course4 mind4 world4");
      ready("B1");
      themes("people5 career5 argue5 city5 letter5 story5 health5 links5");
      sec("Precise sentences", GRAMMAR2.th.B2.map((x) => sentences(x)));
      ready("B2");
      sec("Reading and stories", [...STORIES.filter((x) => x.level < 4).map(tale), plain(old("r-inter")), plain(old("r-adv")), ...STORIES.filter((x) => x.level === 4).map(tale)], true);
    },

    /* Questions about letters, marks and tones, which only this language has. */
    asks: {
      cons(it, q, audio, v) {
        const c = it.c;
        if (v === 1) return { ...q, ask: t.whatClass, big: c.ch, answer: t.classes[c.cls], options: Object.values(t.classes), note: c.rom };
        if (v === 2 && audio) return { ...q, ask: t.listenPick, hear: c.say, answer: c.ch, options: options(c.ch, Thai.CONSONANTS.filter((x) => x.cls === c.cls).map((x) => x.ch)), note: c.rom };
        return { ...q, ask: t.whatSound, big: c.ch, say: c.say, answer: c.init, options: options(c.init, Thai.CONSONANTS.map((x) => x.init)), note: `${c.rom} (${c.meaning})` };
      },
      vowel: (it, q) => ({ ...q, ask: t.whichVowel, big: it.v.form, say: it.v.form, answer: vowelLabel(it.v), options: options(vowelLabel(it.v), Thai.VOWELS.map(vowelLabel)), note: it.v.hint }),
      mark: (it, q) => ({ ...q, ask: t.whichMark, big: "อ" + it.ch, answer: it.name, options: Object.values(MARK) }),
      tone(it, q, audio) {
        const w = it.w, a = Thai.analyze(w.syl);
        return { ...q, ask: t.whichTone, big: it.rules ? w.th : audio ? undefined : w.rom, hear: !it.rules && audio ? w.th : undefined, say: w.th, answer: t.tones[a.tone], options: Object.values(t.tones),
          note: `${w.th} ${w.rom} (${w.en}): ${a.cls} class, ${a.live ? "live" : "dead"}${a.mark ? ", " + a.mark : ""} → ${a.tone}` };
      },
    },
    /* Hear the word, pick its melody. Wrong melodies differ from the right one in one syllable. */
    extraAsk(it, q) {
      const tones = it.reading.split("-").map(Thai.romTone), right = tones.join(" "), wrong = new Set();
      for (const at of shuffle(tones.map((_, i) => i))) for (const x of shuffle(["mid", "low", "falling", "high", "rising"])) if (x !== tones[at]) wrong.add(tones.map((y, i) => (i === at ? x : y)).join(" "));
      return { ...q, ask: t.whichMelody, hear: it.say, say: it.say, melody: true, answer: right, options: shuffle([right, ...[...wrong].slice(0, 3)]) };
    },
    pairs: { cons: (it) => [it.c.ch, it.c.init] },
    readOthers: (w) => readWords.filter((x) => x.th !== w.th && x.rom !== w.rom).map((x) => ({ front: x.th, back: x.en, reading: x.rom })),
    says: { cons: (it) => it.c.say },
    /* x: { h, rom, sound } from js/app.js */
    faces: {
      cons: (it, { h, rom: r, sound }) => [h("div", { class: "glyph cls-" + it.c.cls }, it.c.ch), h("div", { class: "th" }, it.c.say), h("div", {}, r(it.c.rom)), h("p", {}, `Sounds like "${it.c.init}" · ${it.c.meaning}`), h("span", { class: "tag cls-" + it.c.cls }, t.classes[it.c.cls] + " class"), h("div", {}, sound(it.c.say))],
      vowel: (it, { h, sound }) => [h("div", { class: "glyph" }, it.v.form), h("p", {}, `${it.v.rom} · ${it.v.length}`), h("p", { class: "muted" }, it.v.hint), sound(it.v.form)],
      mark: (it, { h }) => [h("div", { class: "glyph" }, "อ" + it.ch), h("p", {}, it.name)],
    },
    recaps: { cons: (it) => ({ a: `${it.c.ch}  ${it.c.rom}`, b: it.c.meaning, say: it.c.say }), vowel: (it) => ({ a: it.v.form, b: it.v.rom, say: it.v.form }) },
    /* The tone gym: words that differ only in tone, heard in several voices. */
    gym(audio, { Tones }) {
      const steps = [], sets = shuffle(g.TONE_SETS), TN = t.tones, T = (x) => Thai.romTone(x[1]);
      const show = (x) => `${x[1]} (${x[2]})`, all = (set) => set.map((y) => ({ front: y[0], reading: y[1], back: y[2], say: y[0] }));
      sets.slice(0, 8).forEach((set, i) => {
        const x = set[Math.floor(Math.random() * set.length)], q = { id: "gym:p" + i, ai: true, type: "choice", say: x[0], note: set.map((y) => `${y[0]} ${y[1]} = ${y[2]} (${TN[T(y)]})`).join(" · ") };
        steps.push(audio ? { ...q, ask: t.gymHear, hear: x[0], voice: i, answer: show(x), options: shuffle(set.map(show)), compare: all(set) } : { ...q, ask: t.gymWhich(x[2]), big: x[2], answer: x[1], options: shuffle(set.map((y) => y[1])) });
      });
      sets.slice(8, 12).forEach((set, i) => {
        const x = set[0], q = { id: "gym:t" + i, ai: true, type: "choice", say: x[0] };
        steps.push(audio ? { ...q, ask: t.gymTone, hear: x[0], voice: i + 1, melody: true, answer: T(x), options: Tones.ORDER, compare: all(set), note: `${x[0]} ${x[1]} = ${x[2]}` } : { ...q, ask: t.gymToneRead, big: x[1], answer: TN[T(x)], options: Object.values(TN), note: `${x[0]} = ${x[2]}` });
      });
      return steps;
    },
    /* The word page: how the spelling gives the tone, and words that differ only in tone. */
    spelling(w, { h }) {
      const pieces = w.syl.split("|"), tones = Thai.analyzeWord(w.syl);
      return tones.length && tones.every(Boolean) ? h("details", { class: "why" }, h("summary", {}, t.whyTone), h("table", {}, tones.map((a, i) => h("tr", {}, h("th", { class: "thai" }, pieces[i].replace("^", "")), h("td", {}, `${t.classes[a.cls]} class, ${a.length} vowel, ${a.ending === "open" ? "open end" : a.ending === "stop" ? "stopped end" : "sounded end"}${a.mark ? ", " + a.mark : ""}: `, h("b", { class: "t-" + a.tone }, t.tones[a.tone]), " tone"))))) : null;
    },
    alike(w) { return [...DICT.WORDS.values(), ...g.TONE_SETS.flat().map(([th, r, en]) => ({ th, rom: r, en }))].filter((y, i, a) => y.th !== w.th && bare(y.rom) === bare(w.rom) && a.findIndex((z) => z.th === y.th) === i).slice(0, 5); },
    alphabet: {
      intro: "Learn to read and write Thai here, at your own pace. Your word lessons use English letters, so you can do both side by side.",
      all: "🔡 All the letters", letters: "🔤 Practice letters", reading: "📖 Practice reading", letterKinds: ["cons", "vowel", "mark"], checker: true,
      trace: "Trace over the gray letter. Thai letters are usually drawn in one stroke, starting at the small loop when there is one.",
      chart: (tile, h) => [["mid", "high", "low"].map((c) => [h("h2", { class: "cls-" + c }, t.classes[c] + " class"), h("div", { class: "lgrid" }, Thai.CONSONANTS.filter((x) => x.cls === c).map((x) => tile(x.ch, x.rom, x.say, "cls-" + c, x.ch)))]),
        h("h2", {}, "Vowels"), h("div", { class: "lgrid" }, Thai.VOWELS.map((v) => tile(v.form, `${v.rom} · ${v.length}`, v.form)))],
    },
  });
})(typeof window !== "undefined" ? window : globalThis);
