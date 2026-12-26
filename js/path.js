/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Builds each course's lesson path. A section is { title, color, lessons }; a lesson is
 * { id, title, icon, items, tip?, kind? }. Items are teach-then-drill units. */
(function (g) {
  "use strict";
  const { Thai, DICT, STORIES, THEMES, READ_TH, READ_EN, COURSE_TH, COURSE_EN, ALPHABET_EN, GRAMMAR2 } = g;
  const items = new Map();
  const add = (it) => { if (!items.has(it.id)) items.set(it.id, it); return items.get(it.id); };
  const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); if (out.length > 1 && out[out.length - 1].length < 3) out[out.length - 2].push(...out.pop()); return out; };
  const VOWEL_OF = { "า": "อา", "ี": "อี", "ู": "อู", "ิ": "อิ", "ั": "อะ", "เ": "เอ", "แ": "แอ", "โ": "โอ", "ไ": "ไอ", "ใ": "ใอ", "ำ": "อำ", "ื": "อือ" };
  const MARK = { "่": "mai ek", "้": "mai tho", "๊": "mai tri", "๋": "mai chattawa" };
  /* Thai words with no English equivalent (particles, counting words) are not taught as English words. */
  const THAI_ONLY = /^classifier|particle|^polite word|^o'clock in the evening|have the strength/;
  const word = (w) => add({ id: "th.w." + w.th, kind: "word", w });
  const enword = (w) => add({ id: "en.w." + w.th, kind: "enword", w });
  const note = (course, id) => ((g.CULTURE || {})[course] || {})[id] || null; /* js/data/culture.js */
  /* Section colors, all dark enough for white text on them. */
  const colors = ["#0b6e5b", "#5b3fb0", "#b4460f", "#b3246b", "#1c63a8", "#8a3a86", "#2f7038", "#8a5a00"];

  function thPath() {
    const sections = [];
    const sec = (title, lessons, abc) => sections.push({ title, lessons, abc: !!abc });

    const readLesson = (p, i) => {
      const letters = [];
      for (const ch of p.adds) {
        if (Thai.BY.has(ch)) letters.push(add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch) }));
        if (VOWEL_OF[ch] && !(i > 2 && ch === "ี")) { const f = VOWEL_OF[ch]; letters.push(add({ id: "th.v." + f, kind: "vowel", v: Thai.VOWELS.find((v) => v.form === f) })); }
        if (MARK[ch]) letters.push(add({ id: "th.m." + ch, kind: "mark", ch, name: MARK[ch] }));
      }
      const read = p.words.map((w) => add({ id: "th.r." + w.th + "." + w.en, kind: "read", w }));
      return { id: "read" + i, title: p.title, icon: p.adds[0] || "อ่าน", tip: p.tip, items: [...letters, ...read] };
    };
    const themeLessons = (t) => {
      const words = t.topics.flatMap((k) => DICT.TOPICS[k]);
      const out = chunk(words, 5).map((ws, i) => ({ id: `${t.id}-w${i}`, title: `${t.title.th}: words ${i + 1}`, icon: t.icon, items: ws.map(word) }));
      chunk(t.sentences.map((s, i) => add({ id: `th.s.${t.id}.${i}`, kind: "sent", s, pool: t.sentences })), 3)
        .forEach((ss, i) => out.push({ id: `${t.id}-s${i}`, title: `${t.title.th}: sentences ${i + 1}`, icon: "💬", items: ss }));
      out.push({ id: t.id + "-talk", title: t.title.th + ": conversation", icon: "🗣️", kind: "talk", talk: t.talk, tip: note("th", t.id), culture: true, items: t.talk.map((l, i) => add({ id: `th.d.${t.id}.${i}`, kind: "sent", s: l, pool: t.talk })) });
      (t.more || []).forEach((talk, n) => out.push({ id: `${t.id}-talk${n + 2}`, title: `${t.title.th}: conversation ${n + 2}`, icon: "🗣️", kind: "talk", talk, items: talk.map((l, i) => add({ id: `th.d.${t.id}${n + 2}.${i}`, kind: "sent", s: l, pool: talk })) }));
      return out;
    };
    const reads = READ_TH.map(readLesson);
    const theme = (id) => THEMES.find((t) => t.id === id);
    const old = (id) => COURSE_TH.find((u) => u.id === id);
    const tone = (id, title, rules) => {
      const pool = [...DICT.WORDS.values()].filter((w) => !w.syl.includes("|") && Thai.analyze(w.syl));
      const picks = pool.filter((_, i) => i % Math.max(1, Math.floor(pool.length / 12)) === 0).slice(0, 12);
      return { id, title, icon: "🎵", tip: old(rules ? "tone-rules" : "tones-ear").notes.join("\n"), items: picks.map((w) => add({ id: (rules ? "th.tr." : "th.t.") + w.th, kind: "tone", w, rules })) };
    };

    sec("Say hello", [...themeLessons(theme("hello")), tone("tones-ear", "Hear the five tones", false)]);
    sec("Start reading", reads.slice(0, 7), true);
    sec("People", themeLessons(theme("people")));
    sec("Whole syllables", reads.slice(7, 13), true);
    sec("Numbers and shopping", themeLessons(theme("numbers")));
    sec("High and low letters", reads.slice(13, 17), true);
    sec("Food", themeLessons(theme("food")));
    sec("Tones on the page", [...reads.slice(17, 23), tone("tone-rules", "The tone rules", true)], true);
    const themes = (...ids) => { for (const id of ids) sec(theme(id).title.th, themeLessons(theme(id))); };
    themes("home", "travel", "time", "small", "relatives", "numbers2", "fruitveg", "kitchen", "town", "routine", "dates", "countries");
    themes("useful", "describe", "clothes2", "looks", "feel", "personality", "weather", "animals2");
    const rare = old("rare").letters.map((ch) => add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch) }));
    sec("The rest of the alphabet", chunk(rare, 4).map((ls, i) => ({ id: "rare" + i, title: "Rare letters " + (i + 1), icon: ls[0].c.ch, tip: old("rare").notes.join("\n"), items: ls })), true);
    const sentLesson = (u, icon) => ({ id: u.id, title: u.title, icon, tip: u.notes.join("\n"), items: u.sentences.map((s, i) => add({ id: `th.s.${u.id}.${i}`, kind: "sent", s, pool: u.sentences })) });
    const readingLesson = (u) => ({ id: u.id, title: u.title, icon: "📖", tip: u.notes.join("\n"), kind: "story", read: u.read, items: [] });
    sec("How sentences work", ["s-order", "s-question", "s-negation", "s-time", "s-want", "s-class"].map((id) => sentLesson(old(id), "🧩")));
    themes("housework", "transport", "thaifood", "jobs", "now2", "doing", "describe3", "feel2", "help2");
    const more = (x) => ({ id: x.id, title: x.title, icon: x.icon, tip: x.notes.join("\n"), items: x.sentences.map((s, i) => add({ id: `th.s.${x.id}.${i}`, kind: "sent", s, pool: x.sentences })) });
    sec("Building sentences", GRAMMAR2.th.A2.map(more));
    sec("Intermediate", ["s-compare", "s-link"].map((id) => sentLesson(old(id), "🔗")));
    themes("small2", "school", "work", "restaurant", "health", "hotel", "hobbies", "phone", "festival", "tech", "money", "beach", "renting", "fitness", "emergency", "nature2", "love", "opinions", "society", "learn2", "work2", "link2", "world2");
    sec("Longer sentences", GRAMMAR2.th.B1.map(more));
    const tale = (x) => ({ id: x.id, title: x.title.th, icon: "📖", kind: "story", items: [], read: { th: x.th, en: x.en, q: x.qEn } });
    sec("Advanced", [sentLesson(old("s-formal"), "📰"), ...GRAMMAR2.th.C1.map(more)]);
    sec("Reading and stories", [...STORIES.filter((x) => x.level < 4).map(tale), readingLesson(old("r-inter")), readingLesson(old("r-adv")), ...STORIES.filter((x) => x.level === 4).map(tale)], true);
    return sections;
  }

  function enPath() {
    const sections = [];
    const sec = (title, lessons, abc) => sections.push({ title, lessons, abc: !!abc });
    const theme = (id) => THEMES.find((t) => t.id === id);
    const old = (id) => COURSE_EN.find((u) => u.id === id);
    const letter = (ch) => add({ id: "en.a." + ch, kind: "alpha", a: ALPHABET_EN.find((a) => a.ch === ch) });

    const reads = READ_EN.map((p, i) => ({
      id: "read" + i, title: p.adds ? "ตัวอักษร " + p.adds.toUpperCase().split("").join(" ") : "อ่านคำ: ชุดที่ " + (i + 1), icon: p.adds ? p.adds[0].toUpperCase() : "Aa", tip: p.tip,
      items: [...p.adds.toUpperCase().split("").map(letter), ...p.words.map((w) => add({ id: "en.r." + w.en, kind: "enread", w }))],
    }));
    const themeLessons = (t) => {
      const words = t.topics.flatMap((k) => DICT.TOPICS[k]).filter((w) => !THAI_ONLY.test(w.en));
      const out = chunk(words, 5).map((ws, i) => ({ id: `${t.id}-w${i}`, title: `${t.title.en}: คำศัพท์ ${i + 1}`, icon: t.icon, items: ws.map(enword) }));
      chunk(t.sentences.map((s, i) => add({ id: `en.s.${t.id}.${i}`, kind: "ensent", s: { en: s.en, th: s.th.join(""), words: s.th }, pool: t.sentences })), 3)
        .forEach((ss, i) => out.push({ id: `${t.id}-s${i}`, title: `${t.title.en}: ประโยค ${i + 1}`, icon: "💬", items: ss }));
      out.push({ id: t.id + "-talk", title: t.title.en + ": บทสนทนา", icon: "🗣️", kind: "talk", talk: t.talk, tip: note("en", t.id), culture: true, items: t.talk.map((l, i) => add({ id: `en.d.${t.id}.${i}`, kind: "ensent", s: { en: l.en, th: l.th.join(""), words: l.th }, pool: t.talk })) });
      (t.more || []).forEach((talk, n) => out.push({ id: `${t.id}-talk${n + 2}`, title: `${t.title.en}: บทสนทนา ${n + 2}`, icon: "🗣️", kind: "talk", talk, items: talk.map((l, i) => add({ id: `en.d.${t.id}${n + 2}.${i}`, kind: "ensent", s: { en: l.en, th: l.th.join(""), words: l.th }, pool: talk })) }));
      return out;
    };
    const pairs = (u) => ({ id: u.id, title: u.title, icon: "👂", tip: u.notes.join("\n"), items: u.pairs.map(([a, b, why]) => add({ id: `en.p.${a}-${b}`, kind: "pair", a, b, why })) });
    const grammar = (u) => ({ id: u.id, title: u.title, icon: "🧩", tip: u.notes.join("\n"), items: u.sentences.map((s, i) => add({ id: `en.g.${u.id}.${i}`, kind: "ensent", s, pool: u.sentences })) });
    const story = (u) => ({ id: u.id, title: u.title, icon: "📖", tip: u.notes.join("\n"), kind: "story", read: u.read, items: [] });

    sec("ทักทาย", themeLessons(theme("hello")));
    sec("ตัวอักษรแรก", reads.slice(0, 4), true);
    sec("ผู้คนและครอบครัว", [...themeLessons(theme("people")), grammar(old("s-be"))]);
    sec("ตัวอักษรที่เหลือ", reads.slice(4, 8), true);
    sec("ตัวเลขและราคา", [...themeLessons(theme("numbers")), grammar(old("s-articles"))]);
    sec("ผสมเสียง", [...reads.slice(8), pairs(old("pairs")), pairs(old("endings")), pairs(old("finals")), pairs(old("finals2"))], true);
    sec("อาหาร", [...themeLessons(theme("food")), grammar(old("s-present"))]);
    sec("ที่บ้าน", [...themeLessons(theme("home")), grammar(old("s-question"))]);
    sec("การเดินทาง", themeLessons(theme("travel")));
    sec("ชีวิตประจำวัน", [...themeLessons(theme("time")), grammar(old("s-past"))]);
    const themes = (...ids) => { for (const id of ids) sec(theme(id).title.en, themeLessons(theme(id))); };
    const more = (x) => ({ id: x.id, title: x.title, icon: x.icon, tip: x.notes.join("\n"), items: x.sentences.map((s, i) => add({ id: `en.g.${x.id}.${i}`, kind: "ensent", s, pool: x.sentences })) });
    themes("small", "relatives", "numbers2", "fruitveg", "kitchen", "town", "routine", "dates", "countries");
    themes("useful", "describe", "clothes2", "looks", "feel", "personality", "weather", "animals2", "housework", "transport", "thaifood", "jobs", "now2", "doing", "describe3", "feel2", "help2");
    sec("สร้างประโยค", GRAMMAR2.en.A2.map(more));
    sec("ขั้นกลาง", [grammar(old("s-perfect")), grammar(old("s-link"))]);
    themes("small2", "school", "work", "restaurant", "health", "hotel", "hobbies", "phone", "festival", "tech", "money", "beach", "renting", "fitness", "emergency", "nature2", "love", "opinions", "society", "learn2", "work2", "link2", "world2");
    sec("ประโยคที่ยาวขึ้น", GRAMMAR2.en.B1.map(more));
    const tale = (x) => ({ id: x.id, title: x.title.en, icon: "📖", kind: "story", items: [], read: { th: x.th, en: x.en, q: x.qTh } });
    sec("ขั้นสูง", [grammar(old("s-adv")), ...GRAMMAR2.en.C1.map(more)]);
    sec("การอ่านและเรื่องสั้น", [...STORIES.filter((x) => x.level < 4).map(tale), story(old("r-inter")), story(old("r-adv")), ...STORIES.filter((x) => x.level === 4).map(tale)], true);
    return sections;
  }

  /* Every word is taught before a sentence uses it. The small words that hold sentences together (have, be, at,
   * "ไหม") belong to no topic, and some others have theirs much later: both kinds get a lesson in the section whose
   * sentences need them first, just before those sentences. */
  const USEFUL = { th: (title, n) => `${title}: words you'll need${n}`, en: (title, n) => `${title}: คำที่ต้องใช้${n}` };
  /* Thai words whose English is a description, not a word to learn. */
  const NO_ENGLISH = new Set("กำลัง ซึ่ง โดย การ หน่อย นะ ละ ไหม ว่า โมง ต้น เคย รู้จัก กระทง เลย".split(" "));
  /* Counting is learned in order, so "one" and "five" stay in their row even when a sentence needed them earlier. */
  const COUNT = new Set("หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า สิบ".split(" "));
  function useful(course, sections) {
    const kind = course === "en" ? "enword" : "word", make = course === "en" ? enword : word, taught = new Set(), later = new Map();
    const wordsOf = (it) => (it.kind === "sent" ? it.s.th : it.kind === "ensent" ? it.s.words || [] : []);
    for (const s of sections) for (const l of s.lessons) for (const it of l.items) if (it.kind === kind && !later.has(it.w.th)) later.set(it.w.th, l);
    for (const s of sections) {
      if (s.abc) continue;
      for (const l of s.lessons) for (const it of l.items) if (it.kind === kind) taught.add(it.w.th);
      const talk = s.lessons.findIndex((l) => l.kind === "talk"), cut = talk < 0 ? s.lessons.length : talk + 1; /* up to the first conversation, and after it */
      const blocks = [s.lessons.slice(0, cut), s.lessons.slice(cut)].map((ls) => {
        const out = [];
        for (const l of ls) for (const it of l.items) for (const th of wordsOf(it)) {
          const w = DICT.WORDS.get(th);
          if (!w || taught.has(th) || (course === "en" && (!w.enth || NO_ENGLISH.has(th) || THAI_ONLY.test(w.en)))) continue;
          taught.add(th); out.push(w);
          const l2 = later.get(th); /* taught here instead of there */
          if (l2 && !COUNT.has(th)) l2.items = l2.items.filter((x) => x.w.th !== th);
        }
        return out;
      });
      if (blocks[1].length < 3 || blocks[0].length < 3) { blocks[0].push(...blocks[1]); blocks[1] = []; }
      const all = blocks[0].length + blocks[1].length, last = s.lessons.filter((l) => !l.kind && l.items.every((it) => it.kind === kind)).pop();
      if (!all) continue;
      if (all < 3 && last) { last.items.push(...blocks[0].map(make)); continue; }
      const id = s.lessons[0].id.replace(/-w0$/, ""), title = s.title;
      let n = 0;
      const lessons = blocks.map((ws) => (ws.length ? chunk(ws, 5) : []).map((c) => { n++; return { id: `${id}-u${n - 1}`, title: USEFUL[course](title, n > 1 ? " " + n : ""), icon: "🧷", useful: true, items: c.map(make) }; }));
      s.lessons.splice(cut, 0, ...lessons[1]);
      const first = s.lessons.findIndex((l) => l.items.some((it) => wordsOf(it).length));
      s.lessons.splice(Math.max(0, first), 0, ...lessons[0]);
    }
    /* A word belonging to two topics is taught in the first; a lesson left with one or two words joins its neighbor. */
    const met = new Set();
    for (const s of sections) for (const l of s.lessons) if (!s.abc) l.items = l.items.filter((it) => it.kind !== kind || COUNT.has(it.w.th) || (!met.has(it.w.th) && met.add(it.w.th)));
    for (const s of sections) {
      const plain = s.lessons.filter((l) => !l.kind && !l.useful && l.items.every((it) => it.kind === kind));
      plain.forEach((l, i) => { const to = plain[i - 1] && plain[i - 1].items.length ? plain[i - 1] : plain[i + 1]; if (l.items.length < 3 && to) { to.items = i && to === plain[i - 1] ? [...to.items, ...l.items] : [...l.items, ...to.items]; l.items = []; } });
      s.lessons = s.lessons.filter((l) => l.items.length || l.kind === "story");
    }
  }

  const MIN = 8;
  const NAMES = {
    th: { recall: "Recall", match: "Matching pairs", listen: "Listen and pick", type: "Type from memory", build: "Build sentences", fill: "Fill in the blank", mix: "Mixed practice", check: "Section checkpoint" },
    en: { recall: "ทบทวนคำ", match: "จับคู่", listen: "ฟังแล้วเลือก", type: "พิมพ์จากความจำ", build: "แต่งประโยค", fill: "เติมคำที่หายไป", mix: "ฝึกรวม", check: "ทดสอบท้ายหมวด" },
  };
  const ICONS = { recall: "🧠", match: "🔗", listen: "🎧", type: "⌨️", build: "🧱", fill: "✏️", mix: "🎯", check: "🏆" };
  /* Every section has at least MIN lessons: short ones end with practice on their own material. */
  const fill = (course, sections) => sections.forEach((s, si) => {
    const pool = [...new Set(s.lessons.flatMap((l) => l.items))];
    const short = MIN - s.lessons.length;
    if (short <= 0 || !pool.length) return;
    const pairs = pool.some((it) => !["sent", "ensent", "tone", "mark", "vowel", "pair"].includes(it.kind));
    const order = (pairs ? ["recall", "match", "listen", "mix", "recall", "match", "listen"] : ["mix", "recall", "listen", "mix", "recall", "listen", "mix"]).slice(0, short - 1);
    const seen = {};
    for (const mode of [...order, "check"]) {
      seen[mode] = (seen[mode] || 0) + 1;
      s.lessons.push({ id: `${s.lessons[0].id}-${mode}${seen[mode]}`, title: NAMES[course][mode] + (seen[mode] > 1 ? " " + seen[mode] : ""), icon: ICONS[mode], kind: "practice", mode, items: pool });
    }
  });
  /* Practice in every section, next to what it practices: words after the word lessons, sentences after the
   * sentence lessons, and everything at the end. Lessons that fill() already added are kept as they are. */
  const WORDS = ["word", "enword"], SENTS = ["sent", "ensent"], FLAT = ["tone", "mark", "vowel", "pair"];
  const practice = (course, sections) => sections.forEach((s) => {
    const pool = [...new Set(s.lessons.flatMap((l) => l.items))];
    if (pool.length < 5) return;
    const only = (kinds) => pool.filter((it) => kinds.includes(it.kind));
    const words = only(WORDS), sents = only(SENTS), script = pool.filter((it) => ![...WORDS, ...SENTS, ...FLAT].includes(it.kind));
    const first = s.lessons[0].id, has = (mode) => s.lessons.some((l) => l.mode === mode);
    const make = (modes, items) => modes.filter((m) => !has(m)).map((mode) => ({ id: `${first}-${mode}1`, title: NAMES[course][mode], icon: ICONS[mode], kind: "practice", mode, items }));
    /* Put lessons after the last one made only of these kinds of item. */
    const after = (kinds, lessons) => {
      let at = -1;
      s.lessons.forEach((l, i) => { if (!l.kind && l.items.length && l.items.every((it) => kinds.includes(it.kind))) at = i; });
      s.lessons.splice(at + 1 || s.lessons.length, 0, ...lessons);
    };
    if (words.length >= 5) after(WORDS, make(["match", "listen", "recall"], words));
    if (sents.length >= 4) after(SENTS, make(["fill", "build"], sents));
    const end = [...(script.length >= 5 ? make(["match", "listen", "recall"], script) : []), ...(words.length >= 5 ? make(["type"], words) : []), ...make(["mix"], pool)];
    const check = s.lessons.findIndex((l) => l.mode === "check");
    s.lessons.splice(check < 0 ? s.lessons.length : check, 0, ...end);
    s.lessons.push(...make(["check"], pool));
  });
  /* After every three word sections, a section that brings them back together. */
  const REVIEW = {
    th: { title: (n) => "Review " + n, can: (names) => `I still remember: ${names.join(", ")}.` },
    en: { title: (n) => "ทบทวนครั้งที่ " + n, can: (names) => `ฉันยังจำเรื่องเหล่านี้ได้: ${names.join(", ")}` },
  };
  function reviews(course, sections) {
    const ends = ((g.GOALS || {})[course] || { levels: [] }).levels.map((l) => l.last), out = [];
    let group = [], n = 0;
    for (const s of sections) {
      out.push(s);
      if (s.abc) continue;
      group.push(s);
      if (ends.includes(s.title)) { group = []; continue; } /* the level's checkpoint covers these */
      if (group.length < 3) continue;
      const pool = [...new Set(group.flatMap((x) => x.lessons.flatMap((l) => l.items)))], words = pool.filter((it) => WORDS.includes(it.kind)), sents = pool.filter((it) => SENTS.includes(it.kind));
      const id = "rev-" + group[0].lessons[0].id;
      const lesson = (mode, items, k) => ({ id: `${id}-${mode}${k}`, title: NAMES[course][mode] + (k > 1 ? " " + k : ""), icon: ICONS[mode], kind: "practice", mode, items });
      const lessons = [...(words.length >= 5 ? [lesson("match", words, 1), lesson("listen", words, 1)] : []), lesson("fill", sents, 1), ...(words.length >= 5 ? [lesson("recall", words, 1), lesson("type", words, 1)] : []), lesson("build", sents, 1), lesson("mix", pool, 1), lesson("mix", pool, 2), lesson("check", pool, 1)];
      out.push({ title: REVIEW[course].title(++n), can: REVIEW[course].can(group.map((x) => x.title)), lessons, abc: false, review: true });
      group = [];
    }
    return out;
  }
  const paint = (s) => s.map((x, i) => ({ ...x, color: colors[i % colors.length] }));
  /* What the path asks for: words, sentences, conversations, grammar, stories and level checkpoints. The practice
   * lessons go over the same words again, which the daily review does better, so they are extra: listed under the
   * section they belong to, never in the way of the next lesson. */
  const core = (l) => l.kind !== "practice";
  /* Each section's "can do" goal and level; a checkpoint test ends each level (js/data/goals.js). */
  const CHECK = { th: (id, name) => `Level checkpoint: ${name}`, en: (id, name) => `ทดสอบ: ${name}` };
  function levels(course, sections) {
    const G = (g.GOALS || {})[course];
    if (!G) return;
    let at = 0, mine = [];
    for (const s of sections) {
      s.can = s.can || G.can[s.title] || ((g.CANS || {})[course] || {})[s.title] || null;
      if (s.abc) continue;
      const lvl = G.levels[at];
      if (!lvl) continue;
      s.level = lvl.id;
      mine.push(s);
      if (s.title !== lvl.last) continue;
      const pool = [...new Set(mine.flatMap((x) => x.lessons.flatMap((l) => l.items)))].filter((it) => ["word", "enword", "sent", "ensent"].includes(it.kind));
      s.lessons.push({ id: "check-" + lvl.id, title: CHECK[course](lvl.id, lvl.name), icon: "🏅", kind: "checkpoint", level: lvl.id, items: pool });
      at++; mine = [];
    }
  }
  let th = thPath(), en = enPath();
  useful("th", th); useful("en", en);
  fill("th", th); fill("en", en);
  practice("th", th); practice("en", en);
  th = reviews("th", th); en = reviews("en", en);
  levels("th", th); levels("en", en);
  g.PATH = { th: paint(th), en: paint(en), items, core, levels: { th: (g.GOALS || {}).th, en: (g.GOALS || {}).en } };
})(typeof window !== "undefined" ? window : globalThis);
