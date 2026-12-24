/* Builds each course's lesson path. A section is { title, color, lessons }; a lesson is
 * { id, title, icon, items, tip?, kind? }. Items are teach-then-drill units. */
(function (g) {
  "use strict";
  const { Thai, DICT, STORIES, THEMES, READ_TH, READ_EN, COURSE_TH, COURSE_EN, ALPHABET_EN } = g;
  const items = new Map();
  const add = (it) => { if (!items.has(it.id)) items.set(it.id, it); return items.get(it.id); };
  const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); if (out.length > 1 && out[out.length - 1].length < 3) out[out.length - 2].push(...out.pop()); return out; };
  const VOWEL_OF = { "า": "อา", "ี": "อี", "ู": "อู", "ิ": "อิ", "ั": "อะ", "เ": "เอ", "แ": "แอ", "โ": "โอ", "ไ": "ไอ", "ใ": "ใอ", "ำ": "อำ", "ื": "อือ" };
  const MARK = { "่": "mai ek", "้": "mai tho", "๊": "mai tri", "๋": "mai chattawa" };
  const word = (w) => add({ id: "th.w." + w.th, kind: "word", w });
  const enword = (w) => add({ id: "en.w." + w.th, kind: "enword", w });
  const colors = ["#12a594", "#7c5cff", "#ff7a45", "#e5484d", "#0090ff", "#d6409f", "#46a758", "#f5a524"];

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
      out.push({ id: t.id + "-talk", title: t.title.th + ": conversation", icon: "🗣️", kind: "talk", talk: t.talk, items: t.talk.map((l, i) => add({ id: `th.d.${t.id}.${i}`, kind: "sent", s: l, pool: t.talk })) });
      (t.more || []).forEach((talk, n) => out.push({ id: `${t.id}-talk${n + 2}`, title: `${t.title.th}: conversation ${n + 2}`, icon: "🗣️", kind: "talk", talk, items: talk.map((l, i) => add({ id: `th.d.${t.id}${n + 2}.${i}`, kind: "sent", s: l, pool: talk })) }));
      return out;
    };
    const reads = READ_TH.map(readLesson);
    const theme = (id) => THEMES.find((t) => t.id === id);
    const old = (id) => COURSE_TH.find((u) => u.id === id);
    const tone = (id, title, rules) => {
      const pool = [...DICT.WORDS.values()].filter((w) => !w.syl.includes("|") && Thai.analyse(w.syl));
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
    for (const id of ["home", "travel", "time", "describe", "feel", "weather"]) sec(theme(id).title.th, themeLessons(theme(id)));
    const rare = old("rare").letters.map((ch) => add({ id: "th.c." + ch, kind: "cons", c: Thai.BY.get(ch) }));
    sec("The rest of the alphabet", chunk(rare, 4).map((ls, i) => ({ id: "rare" + i, title: "Rare letters " + (i + 1), icon: ls[0].c.ch, tip: old("rare").notes.join("\n"), items: ls })), true);
    const sentLesson = (u, icon) => ({ id: u.id, title: u.title, icon, tip: u.notes.join("\n"), items: u.sentences.map((s, i) => add({ id: `th.s.${u.id}.${i}`, kind: "sent", s, pool: u.sentences })) });
    const readingLesson = (u) => ({ id: u.id, title: u.title, icon: "📖", tip: u.notes.join("\n"), kind: "story", read: u.read, items: [] });
    sec("How sentences work", ["s-order", "s-question", "s-negation", "s-time", "s-want", "s-class"].map((id) => sentLesson(old(id), "🧩")));
    sec("Intermediate", ["s-compare", "s-link"].map((id) => sentLesson(old(id), "🔗")));
    for (const id of ["school", "work", "restaurant", "health", "hotel", "hobbies", "phone", "festival"]) sec(theme(id).title.th, themeLessons(theme(id)));
    const tale = (x) => ({ id: x.id, title: x.title.th, icon: "📖", kind: "story", items: [], read: { th: x.th, en: x.en, q: x.qEn } });
    sec("Advanced", [sentLesson(old("s-formal"), "📰")]);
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
      const words = t.topics.flatMap((k) => DICT.TOPICS[k]);
      const out = chunk(words, 5).map((ws, i) => ({ id: `${t.id}-w${i}`, title: `${t.title.en}: คำศัพท์ ${i + 1}`, icon: t.icon, items: ws.map(enword) }));
      chunk(t.sentences.map((s, i) => add({ id: `en.s.${t.id}.${i}`, kind: "ensent", s: { en: s.en, th: s.th.join("") }, pool: t.sentences })), 3)
        .forEach((ss, i) => out.push({ id: `${t.id}-s${i}`, title: `${t.title.en}: ประโยค ${i + 1}`, icon: "💬", items: ss }));
      out.push({ id: t.id + "-talk", title: t.title.en + ": บทสนทนา", icon: "🗣️", kind: "talk", talk: t.talk, items: t.talk.map((l, i) => add({ id: `en.d.${t.id}.${i}`, kind: "ensent", s: { en: l.en, th: l.th.join("") }, pool: t.talk })) });
      (t.more || []).forEach((talk, n) => out.push({ id: `${t.id}-talk${n + 2}`, title: `${t.title.en}: บทสนทนา ${n + 2}`, icon: "🗣️", kind: "talk", talk, items: talk.map((l, i) => add({ id: `en.d.${t.id}${n + 2}.${i}`, kind: "ensent", s: { en: l.en, th: l.th.join("") }, pool: talk })) }));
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
    sec("ผสมเสียง", [...reads.slice(8), pairs(old("pairs")), pairs(old("endings"))], true);
    sec("อาหาร", [...themeLessons(theme("food")), grammar(old("s-present"))]);
    sec("ที่บ้าน", [...themeLessons(theme("home")), grammar(old("s-question"))]);
    sec("การเดินทาง", themeLessons(theme("travel")));
    sec("ชีวิตประจำวัน", [...themeLessons(theme("time")), grammar(old("s-past"))]);
    for (const id of ["describe", "feel", "weather"]) sec(theme(id).title.en, themeLessons(theme(id)));
    sec("ขั้นกลาง", [grammar(old("s-perfect")), grammar(old("s-link"))]);
    for (const id of ["school", "work", "restaurant", "health", "hotel", "hobbies", "phone", "festival"]) sec(theme(id).title.en, themeLessons(theme(id)));
    const tale = (x) => ({ id: x.id, title: x.title.en, icon: "📖", kind: "story", items: [], read: { th: x.th, en: x.en, q: x.qTh } });
    sec("ขั้นสูง", [grammar(old("s-adv"))]);
    sec("การอ่านและเรื่องสั้น", [...STORIES.filter((x) => x.level < 4).map(tale), story(old("r-inter")), story(old("r-adv")), ...STORIES.filter((x) => x.level === 4).map(tale)], true);
    return sections;
  }

  const MIN = 8;
  const NAMES = {
    th: { recall: "Recall", match: "Matching pairs", listen: "Listen and pick", mix: "Mixed practice", check: "Section checkpoint" },
    en: { recall: "ทบทวนคำ", match: "จับคู่", listen: "ฟังแล้วเลือก", mix: "ฝึกรวม", check: "ทดสอบท้ายหมวด" },
  };
  const ICONS = { recall: "🧠", match: "🔗", listen: "🎧", mix: "🎯", check: "🏆" };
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
  const paint = (s) => s.map((x, i) => ({ ...x, color: colors[i % colors.length] }));
  /* Each section's "can do" goal and level; a checkpoint test ends each level (js/data/goals.js). */
  const CHECK = { th: (id, name) => `${id} checkpoint: ${name}`, en: (id, name) => `ทดสอบระดับ ${id}: ${name}` };
  function levels(course, sections) {
    const G = (g.GOALS || {})[course];
    if (!G) return;
    let at = 0, mine = [];
    for (const s of sections) {
      s.can = G.can[s.title] || null;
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
  const th = thPath(), en = enPath();
  fill("th", th); fill("en", en);
  levels("th", th); levels("en", en);
  g.PATH = { th: paint(th), en: paint(en), items, levels: { th: (g.GOALS || {}).th, en: (g.GOALS || {}).en } };
})(typeof window !== "undefined" ? window : globalThis);
