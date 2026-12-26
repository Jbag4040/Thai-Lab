/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* American English, taught in Thai. What a pack holds is explained in js/lang.js. */
(function (g) {
  "use strict";
  const { Langs, Pick, DICT, THEMES, STORIES, READ_EN, COURSE_EN, ALPHABET_EN, GRAMMAR2, I18N, Reader } = g;
  const { shuffle, options, speakable, oneOf } = Pick;
  const t = I18N.en;
  const tiles = (s) => s.replace(/[.?!,]/g, "").split(/\s+/);
  const LITTLE = /^classifier|particle|^polite word/;
  /* Thai words with no English equivalent (particles, counting words) are not taught as English words. */
  const THAI_ONLY = /^classifier|particle|^polite word|^o'clock in the evening|have the strength/;
  /* Thai words whose English is a description, not a word to learn. */
  const NO_ENGLISH = new Set("กำลัง ซึ่ง โดย การ หน่อย นะ ละ ไหม ว่า โมง ต้น เคย รู้จัก กระทง เลย".split(" "));
  const DULL = new Set("the and are was were you your she her his him they them our who that this there have has had for from with not but does did can will would could too very some any".split(" "));
  const readWords = READ_EN.flatMap((p) => p.words);
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TENS = "  twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  function say(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
    const [unit, name] = n < 1000 ? [100, "hundred"] : [1000, "thousand"];
    return `${say(Math.floor(n / unit))} ${name}${n % unit ? " " + say(n % unit) : ""}`;
  }
  /* Which English words the course teaches at all, and a Thai meaning for each. Made when a story first needs it. */
  let vocab = null;
  function words() {
    if (vocab) return vocab;
    vocab = new Map();
    for (const w of DICT.WORDS.values()) { const e = speakable(w.en).toLowerCase(); if (/^[a-z']+$/.test(e) && !vocab.has(e)) vocab.set(e, { front: e, back: w.th, reading: w.enth || "" }); }
    for (const it of g.PATH.items.values()) if (it.kind === "sent" && it.id.startsWith("en.")) for (const x of Reader.english(it.text)) if (x.k && !vocab.has(x.k)) vocab.set(x.k, null);
    return vocab;
  }
  const beat = (w) => (g.STRESS || {})[oneOf(w.en).toLowerCase()] || null;

  Langs.add({
    id: "en", flag: "🇺🇸", name: "ภาษาอังกฤษ", pick: ["เรียนภาษาอังกฤษ", "แบบอเมริกัน เริ่มจากศูนย์ สำหรับคนไทย"],
    page: "th", ui: t, meanLang: "th", speech: "en-US", script: /[A-Za-z]/, ownScript: false, joiner: " ", type: "", meanType: "th",
    dict: DICT, themes: THEMES, stories: STORIES, goals: g.GOALS.en, cans: (g.CANS || {}).en || {}, notes: (g.CULTURE || {}).en || {}, usage: {}, sample: "Hello",
    get listen() { return (g.LISTENQ || {}).en; }, get clips() { return g.VOICES_EN; },
    series: g.SERIES,
    story: (x) => ({ text: x.en, mean: x.th, q: x.qTh || x.q }),
    records: "th",
    title: (x) => x.en,
    key: (w) => w.th,
    word: (w) => ({ front: w.en, back: w.th, reading: w.enth, say: oneOf(w.en), typed: speakable(w.en), spoken: speakable(w.en) }),
    note: (it) => `${it.front} = ${it.back} (อ่านว่า ${it.reading})`,
    line: (l) => ({ text: l.en, mean: Array.isArray(l.th) ? g.Thai.write(l.th) : l.th, meanSay: Array.isArray(l.th) ? l.th.join("") : l.th, tiles: tiles(l.en), reading: null, say: l.en, words: Array.isArray(l.th) ? l.th : l.words || [] }),
    readingLabel: "อ่านว่า ",
    teachable: (w) => !!w.enth && !THAI_ONLY.test(w.en), asUseful: (w) => !!w.enth && !NO_ENGLISH.has(w.th) && !THAI_ONLY.test(w.en), little: (w) => LITTLE.test(w.en),
    uses: (w) => { const re = new RegExp(`(^|[^a-z])${oneOf(w.en).toLowerCase().replace(/[^a-z ]/g, "")}([^a-z]|$)`, "i"); return (it) => re.test(it.text); },
    gap: (x) => /^[a-z]{3,}$/.test(x) && !DULL.has(x),
    meaning: () => null,
    sounds: (w) => oneOf(w.en),
    typedKey: (s) => s.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim(),
    spokenKey: (s) => s.toLowerCase().replace(/-/g, " ").replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim(),
    split: (text) => Reader.english(text),
    dropped: /^(a|an|the) (?=.)/, /* does no harm in front of a typed answer in an exam */
    find: (k) => words().get(k) || null, counts: (x) => words().has(x.k),
    number: (n) => ({ say: say(n), text: say(n) }),
    beats: beat,
    inOrder: new Set("หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า สิบ".split(" ")),
    grammarId: "g",
    names: {
      words: (title, n) => `${title}: คำศัพท์ ${n}`, sentences: (title, n) => `${title}: ประโยค ${n}`, talk: (title, n) => `${title}: บทสนทนา${n > 1 ? " " + n : ""}`,
      extra: (title, n) => `${title}: เจอคำเดิมอีกครั้ง${n > 1 ? " " + n : ""}`,
      useful: (title, n) => `${title}: คำที่ต้องใช้${n}`, review: (n) => "ทบทวนครั้งที่ " + n, reviewCan: (names) => `ฉันยังจำเรื่องเหล่านี้ได้: ${names.join(", ")}`, train: (k) => `ฝึกทำข้อสอบ: ${t.ex.skill[k]}`, checkpoint: (id, name) => `ทดสอบ: ${name}`,
      modes: { recall: "ทบทวนคำ", match: "จับคู่", listen: "ฟังแล้วเลือก", type: "พิมพ์จากความจำ", build: "แต่งประโยค", fill: "เติมคำที่หายไป", mix: "ฝึกรวม", check: "ทดสอบท้ายหมวด" },
    },

    sections(b) {
      const { add, sec, themes, theme, themeLessons, sentences, tale, reading } = b;
      const old = (id) => COURSE_EN.find((u) => u.id === id), gram = (id) => sentences(old(id), "🧩"), story = (id) => reading(old(id), old(id).title);
      const letter = (ch) => add({ id: "en.a." + ch, kind: "alpha", a: ALPHABET_EN.find((a) => a.ch === ch) });
      const reads = READ_EN.map((p, i) => ({
        id: "read" + i, title: p.adds ? "ตัวอักษร " + p.adds.toUpperCase().split("").join(" ") : "อ่านคำ: ชุดที่ " + (i + 1), icon: p.adds ? p.adds[0].toUpperCase() : "Aa", tip: p.tip,
        items: [...p.adds.toUpperCase().split("").map(letter), ...p.words.map((w) => b.read(w, w.en))],
      }));
      const pairs = (id) => { const u = old(id); return { id: u.id, title: u.title, icon: "👂", tip: u.notes.join("\n"), items: u.pairs.map(([x, y, why]) => add({ id: `en.p.${x}-${y}`, kind: "pair", a: x, b: y, why })) }; };

      sec("ทักทาย", themeLessons(theme("hello")));
      sec("ตัวอักษรแรก", reads.slice(0, 4), true);
      sec("ผู้คนและครอบครัว", [...themeLessons(theme("people")), gram("s-be")]);
      sec("ตัวอักษรที่เหลือ", reads.slice(4, 8), true);
      sec("ตัวเลขและราคา", [...themeLessons(theme("numbers")), gram("s-articles")]);
      sec("ผสมเสียง", [...reads.slice(8), pairs("pairs"), pairs("endings"), pairs("finals"), pairs("finals2")], true);
      sec("อาหาร", [...themeLessons(theme("food")), gram("s-present")]);
      sec("ที่บ้าน", [...themeLessons(theme("home")), gram("s-question")]);
      sec("การเดินทาง", themeLessons(theme("travel")));
      sec("ชีวิตประจำวัน", [...themeLessons(theme("time")), gram("s-past")]);
      themes("small relatives numbers2 fruitveg kitchen town routine dates countries signs1 about1");
      const ready = (level, list = []) => sec(`เตรียมสอบ ${level}`, [...list.map((x) => sentences(x)), ...b.train(level)]);
      ready("A1", GRAMMAR2.en.A1);
      themes("useful describe clothes2 looks feel personality weather animals2 housework transport thaifood jobs now2 doing describe3 feel2 help2 speak3 move3 thing3");
      sec("สร้างประโยค", GRAMMAR2.en.A2.map((x) => sentences(x)));
      sec("ขั้นกลาง", [gram("s-perfect"), gram("s-link")]);
      themes("trip2 past2");
      ready("A2", GRAMMAR2.en.A2x);
      themes("small2 school work restaurant health hotel hobbies phone festival tech money beach renting fitness emergency nature2 love opinions society learn2 work2 link2 world2 people3 think3 place3 life3 link3");
      sec("ประโยคที่ยาวขึ้น", GRAMMAR2.en.B1.map((x) => sentences(x)));
      sec("ขั้นสูง", [gram("s-adv"), ...GRAMMAR2.en.C1.map((x) => sentences(x))]);
      themes("course4 mind4 world4");
      ready("B1", GRAMMAR2.en.B1x);
      themes("people5 career5 argue5 city5 letter5 story5 health5 links5");
      sec("ประโยคระดับสูง", GRAMMAR2.en.B2.map((x) => sentences(x)));
      ready("B2");
      sec("การอ่านและเรื่องสั้น", [...STORIES.filter((x) => x.level < 4).map(tale), story("r-inter"), story("r-adv"), ...STORIES.filter((x) => x.level === 4).map(tale)], true);
    },

    asks: {
      alpha(it, q, audio, v) {
        const a = it.a;
        if (v === 2 && audio) return { ...q, ask: t.listenPick, hear: a.ch, answer: a.ch, options: options(a.ch, ALPHABET_EN.map((x) => x.ch)) };
        return { ...q, ask: t.letterName, big: a.ch + a.ch.toLowerCase(), say: a.ch, answer: a.name, options: options(a.name, ALPHABET_EN.map((x) => x.name)), note: `${a.ch}: เสียง ${a.sound} เช่น ${a.word} (${a.mean})` };
      },
      pair(it, q, audio) {
        const target = Math.random() < 0.5 ? it.a : it.b;
        return { ...q, ask: audio ? t.listenPick : t.pickShown, hear: audio ? target : undefined, voice: Math.floor(Math.random() * 4), big: audio ? undefined : target, answer: target, pair: it, options: [it.a, it.b], note: it.why };
      },
    },
    /* Hear the word, pick which syllable is strong. */
    extraAsk(it, q) {
      const right = beat(it.w);
      if (!right) return null;
      const n = right.length, all = Array.from({ length: n }, (_, i) => "0".repeat(i) + "1" + "0".repeat(n - i - 1));
      return { ...q, ask: t.whichBeat, hear: it.say, say: it.say, beat: true, big: it.say, answer: right, options: all.slice(0, 4).includes(right) ? all.slice(0, 4) : all.slice(-4) };
    },
    readNote: (w) => `${w.en} อ่านว่า ${w.say} = ${w.th}`,
    readWord: (w) => ({ front: w.en, back: w.th, reading: w.say, say: w.en }),
    readOthers: (w) => readWords.filter((x) => x.en !== w.en).map((x) => ({ front: x.en, back: x.th, reading: x.say })),
    pairs: { alpha: (it) => [it.a.ch, it.a.name] },
    faces: {
      alpha: (it, { h, sound }) => [h("div", { class: "glyph" }, it.a.ch + it.a.ch.toLowerCase()), h("p", {}, `ชื่อ ${it.a.name} · เสียง ${it.a.sound}`), h("p", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(`${it.a.ch}. ${it.a.word}`)],
      pair: (it, { h, sound }) => [h("div", { class: "glyph word" }, it.a), sound(it.a), h("div", { class: "glyph word" }, it.b), sound(it.b), h("p", { class: "muted" }, it.why)],
    },
    recaps: { alpha: (it) => ({ a: it.a.ch + it.a.ch.toLowerCase(), b: it.a.name, say: it.a.ch }) },
    /* The sound gym: pairs that sound alike in several voices, then word stress. */
    gym(audio, { Quiz, learned }) {
      const all = [...Quiz.items.values()].filter((it) => it.id.startsWith("en.")), mine = learned.filter((it) => it.kind === "word"), known = mine.length > 20 ? mine : all.filter((it) => it.kind === "word").slice(0, 150);
      const steps = shuffle(all.filter((it) => it.kind === "pair")).slice(0, 8).map((it) => Quiz.question(it, audio));
      if (audio) steps.push(...shuffle(known.filter((it) => beat(it.w))).slice(0, 5).map((it) => Quiz.question(it, audio, 6)));
      return steps;
    },
    alphabet: {
      intro: "เรียนอ่านและเขียนตัวอักษรภาษาอังกฤษที่นี่", all: "🔡 ตัวอักษรทั้งหมด", letters: "🔤 ฝึกตัวอักษร", reading: "📖 ฝึกอ่าน", letterKinds: ["alpha"],
      trace: "ลากเส้นตามตัวอักษรสีเทา",
      chart: (tile, h) => h("div", { class: "lgrid" }, ALPHABET_EN.map((a) => tile(a.ch + a.ch.toLowerCase(), a.name, a.ch, "", a.ch))),
    },
  });
})(typeof window !== "undefined" ? window : globalThis);
