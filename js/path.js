/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Builds each language's lesson path from its pack (js/lang/). A section is { title, color, lessons }; a lesson is
 * { id, title, icon, items, tip?, kind? }. Items are teach-then-drill units. */
(function (g) {
  "use strict";
  const { Langs } = g;
  const items = new Map();
  const add = (it) => { if (!items.has(it.id)) items.set(it.id, it); return items.get(it.id); };
  const chunk = (a, n) => { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); if (out.length > 1 && out[out.length - 1].length < 3) out[out.length - 2].push(...out.pop()); return out; };
  /* Section colors, all dark enough for white text on them. */
  const colors = ["#0b6e5b", "#5b3fb0", "#b4460f", "#b3246b", "#1c63a8", "#8a3a86", "#2f7038", "#8a5a00"];

  /* Items every language has. A word knows its two sides (front, back), its reading and what to say; a sentence its
   * text, meaning and tiles. Kinds only one language has (letters, tones) are made in its pack. */
  const wordItem = (L, w) => add(Object.assign({ id: `${L.id}.w.${L.key(w)}`, kind: "word", key: L.key(w), w }, L.word(w)));
  const readItem = (L, w, key) => { const x = (L.readWord || L.word)(w); return add({ id: `${L.id}.r.${key}`, kind: "read", w, front: x.front, back: x.back, reading: x.reading, say: x.say, letters: L.key(w) }); };
  const lineItem = (L, id, s, pool) => add(Object.assign({ id: `${L.id}.${id}`, kind: "sent", s, pool }, L.line(s)));

  /* The builder a pack makes its path with. */
  function build(L) {
    const sections = [], N = L.names, D = L.dict;
    const sec = (title, lessons, abc) => sections.push({ title, lessons, abc: !!abc });
    const theme = (id) => L.themes.find((x) => x.id === id);
    const themeLessons = (th) => {
      const title = L.title(th.title), words = th.topics.flatMap((k) => D.TOPICS[k]).filter(L.teachable);
      const out = chunk(words, 5).map((ws, i) => ({ id: `${th.id}-w${i}`, title: N.words(title, i + 1), icon: th.icon, items: ws.map((w) => wordItem(L, w)) }));
      chunk(th.sentences.map((s, i) => lineItem(L, `s.${th.id}.${i}`, s, th.sentences)), 3)
        .forEach((ss, i) => out.push({ id: `${th.id}-s${i}`, title: N.sentences(title, i + 1), icon: "💬", items: ss }));
      /* More sentences, for the words the rest of the course hardly repeats (js/data/extra.js). */
      if (th.extra) chunk(th.extra.map((s, i) => Object.assign(lineItem(L, `s.${th.id}.x${i}`, s, [...th.extra, ...th.sentences]), { review: true })), 4)
        .forEach((ss, i) => out.push({ id: `${th.id}-x${i}`, title: N.extra(title, i + 1), icon: "🔁", added: true, items: ss }));
      [th.talk, ...(th.more || [])].forEach((talk, n) => out.push(Object.assign({ id: `${th.id}-talk${n ? n + 1 : ""}`, title: N.talk(title, n + 1), icon: "🗣️", kind: "talk", talk, items: talk.map((l, i) => lineItem(L, `d.${th.id}${n ? n + 1 : ""}.${i}`, l, talk)) }, n ? {} : { tip: L.notes[th.id] || null, culture: true })));
      return out;
    };
    const themes = (ids) => { for (const id of ids.split(" ")) sec(L.title(theme(id).title), themeLessons(theme(id))); };
    const sentences = (x, icon) => ({ id: x.id, fresh: x.fresh, title: x.title, icon: icon || x.icon, tip: x.notes.join("\n"), items: x.sentences.map((s, i) => Object.assign(lineItem(L, `${L.grammarId}.${x.id}.${i}`, s, x.sentences), { review: true })) });
    const tale = (x) => ({ id: x.id, title: L.title(x.title), icon: "📖", kind: "story", items: [], read: L.story(x) });
    const reading = (u, title) => ({ id: u.id, title, icon: "📖", tip: u.notes.join("\n"), kind: "story", items: [], read: L.story(u.read) });
    /* Practice with every kind of task in a level's exam (js/data/train-*.js, js/exam.js). */
    const train = (level) => { const x = g.Exams.training(L.id, level); return x ? x.papers.map((p) => ({ id: `train-${level}-${p.id}`, title: L.names.train(p.id), icon: { l: "🎧", r: "📄", u: "🧩", w: "✍️", s: "🎙️" }[p.id], kind: "train", level, paper: p.id, items: [] })) : []; };
    L.sections({ train, add, chunk, sec, theme, themes, themeLessons, sentences, tale, reading, read: (w, key) => readItem(L, w, key), word: (w) => wordItem(L, w) });
    for (const th of L.themes) markKey(L, th);
    return sections;
  }
  /* Added after people had begun the course (js/app.js nextUp): the exam training, and the themes and grammar marked
   * `fresh` in their data, with the little words that belong to them. */
  function markFresh(L, sections) {
    const ids = new Set(L.themes.filter((th) => th.fresh).map((th) => th.id));
    for (const s of sections) for (const l of s.lessons) if (l.kind === "train" || ids.has(l.id.split("-")[0]) || (l.useful && s.lessons.every((x) => x.fresh || x.useful || x.kind))) l.fresh = true;
  }
  /* Whole sentences come back for review too, as single words do. Not all of them: every sentence on grammar and on
   * words again, and from each theme the three that use the most of its words. Conversations have their own practice. */
  const KEEP = 3;
  function markKey(L, th) {
    const left = new Set(th.topics.flatMap((k) => L.dict.TOPICS[k]).map(L.key)), pool = th.sentences.map((_, i) => items.get(`${L.id}.s.${th.id}.${i}`)).filter((it) => it && it.tiles.length > 2);
    for (let n = 0; n < KEEP && pool.length; n++) {
      const score = (it) => it.words.filter((w) => left.has(w)).length + it.tiles.length / 100, best = pool.reduce((a, b) => (score(b) > score(a) ? b : a));
      best.review = true; best.words.forEach((w) => left.delete(w)); pool.splice(pool.indexOf(best), 1);
    }
  }

  /* Every word is taught before a sentence uses it. The small words that hold sentences together (have, be, at,
   * "ไหม") belong to no topic, and some others have theirs much later: both kinds get a lesson in the section whose
   * sentences need them first, just before those sentences. */
  function useful(L, sections) {
    const COUNT = L.inOrder || new Set(), can = L.asUseful || L.teachable, make = (w) => wordItem(L, w), taught = new Set(), later = new Map();
    let before = null; /* the last lesson of plain words in the sections so far */
    const wordsOf = (it) => (it.kind === "sent" ? it.words : []);
    for (const s of sections) for (const l of s.lessons) for (const it of l.items) if (it.kind === "word" && !later.has(it.key)) later.set(it.key, l);
    for (const s of sections) {
      if (s.abc) continue;
      for (const l of s.lessons) for (const it of l.items) if (it.kind === "word") taught.add(it.key);
      const talk = s.lessons.findIndex((l) => l.kind === "talk"), cut = talk < 0 ? s.lessons.length : talk + 1; /* up to the first conversation, and after it */
      const blocks = [s.lessons.slice(0, cut), s.lessons.slice(cut)].map((ls) => {
        const out = [];
        for (const l of ls) for (const it of l.items) for (const th of wordsOf(it)) {
          const w = L.dict.WORDS.get(th);
          if (!w || taught.has(th) || !can(w)) continue;
          taught.add(th); out.push(w);
          const l2 = later.get(th); /* taught here instead of there */
          if (l2 && !COUNT.has(th)) l2.items = l2.items.filter((x) => x.key !== th);
        }
        return out;
      });
      if (blocks[1].length < 3 || blocks[0].length < 3) { blocks[0].push(...blocks[1]); blocks[1] = []; }
      const all = blocks[0].length + blocks[1].length, last = s.lessons.filter((l) => !l.kind && l.items.every((it) => it.kind === "word")).pop();
      if (!all) { before = last || before; continue; }
      if (all < 3 && (last || before)) { (last || before).items.push(...blocks[0].map(make)); before = last || before; continue; } /* no lesson for one or two words */
      before = last || before;
      const id = s.lessons[0].id.replace(/-w0$/, ""), title = s.title;
      let n = 0;
      const lessons = blocks.map((ws) => (ws.length ? chunk(ws, 5) : []).map((c) => { n++; return { id: `${id}-u${n - 1}`, title: L.names.useful(title, n > 1 ? " " + n : ""), icon: "🧷", useful: true, items: c.map(make) }; }));
      s.lessons.splice(cut, 0, ...lessons[1]);
      const first = s.lessons.findIndex((l) => l.items.some((it) => wordsOf(it).length));
      s.lessons.splice(Math.max(0, first), 0, ...lessons[0]);
    }
    /* A word belonging to two topics is taught in the first; a lesson left with one or two words joins its neighbor. */
    const met = new Set();
    for (const s of sections) for (const l of s.lessons) if (!s.abc) l.items = l.items.filter((it) => it.kind !== "word" || COUNT.has(it.key) || (!met.has(it.key) && met.add(it.key)));
    for (const s of sections) {
      const plain = s.lessons.filter((l) => !l.kind && !l.useful && l.items.every((it) => it.kind === "word"));
      plain.forEach((l, i) => { const to = plain[i - 1] && plain[i - 1].items.length ? plain[i - 1] : plain[i + 1]; if (l.items.length < 3 && to) { to.items = i && to === plain[i - 1] ? [...to.items, ...l.items] : [...l.items, ...to.items]; l.items = []; } });
      s.lessons = s.lessons.filter((l) => l.items.length || l.kind === "story" || l.kind === "train");
    }
  }

  /* Practice lessons are named after the first lesson of their section, and progress is kept under that name. Where the
   * first lesson has changed since (its words are taught earlier now), the old name stays. */
  const WAS = { "s-order": "s-order-u0", "small2-w1": "small2-w0", "school-w1": "school-w0", "work-s0": "work-w1", "hobbies-w1": "hobbies-w0", "phone-w1": "phone-w0", "society-w1": "society-w0" };
  const nameOf = (s) => WAS[s.lessons[0].id] || s.lessons[0].id;
  const MIN = 8;
  const ICONS = { recall: "🧠", match: "🔗", listen: "🎧", type: "⌨️", build: "🧱", fill: "✏️", mix: "🎯", check: "🏆" };
  /* Every section has at least MIN lessons: short ones end with practice on their own material. */
  const fill = (L, sections) => sections.forEach((s, si) => {
    const pool = [...new Set(s.lessons.flatMap((l) => l.items))];
    const short = MIN - s.lessons.length;
    if (short <= 0 || !pool.length) return;
    const pairs = pool.some((it) => !["sent", "tone", "mark", "vowel", "pair"].includes(it.kind));
    const order = (pairs ? ["recall", "match", "listen", "mix", "recall", "match", "listen"] : ["mix", "recall", "listen", "mix", "recall", "listen", "mix"]).slice(0, short - 1);
    const seen = {};
    for (const mode of [...order, "check"]) {
      seen[mode] = (seen[mode] || 0) + 1;
      s.lessons.push({ id: `${nameOf(s)}-${mode}${seen[mode]}`, title: L.names.modes[mode] + (seen[mode] > 1 ? " " + seen[mode] : ""), icon: ICONS[mode], kind: "practice", mode, items: pool });
    }
  });
  /* Practice in every section, next to what it practices: words after the word lessons, sentences after the
   * sentence lessons, and everything at the end. Lessons that fill() already added are kept as they are. */
  const WORDS = ["word"], SENTS = ["sent"], FLAT = ["tone", "mark", "vowel", "pair"];
  const practice = (L, sections) => sections.forEach((s) => {
    const pool = [...new Set(s.lessons.flatMap((l) => l.items))];
    if (pool.length < 5) return;
    const only = (kinds) => pool.filter((it) => kinds.includes(it.kind));
    const words = only(WORDS), sents = only(SENTS), script = pool.filter((it) => ![...WORDS, ...SENTS, ...FLAT].includes(it.kind));
    const first = nameOf(s), has = (mode) => s.lessons.some((l) => l.mode === mode);
    const make = (modes, items) => modes.filter((m) => !has(m)).map((mode) => ({ id: `${first}-${mode}1`, title: L.names.modes[mode], icon: ICONS[mode], kind: "practice", mode, items }));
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
  function reviews(L, sections) {
    const ends = (L.goals || { levels: [] }).levels.map((l) => l.last), out = [];
    let group = [], n = 0;
    for (const s of sections) {
      out.push(s);
      if (s.abc) continue;
      group.push(s);
      if (ends.includes(s.title)) { group = []; continue; } /* the level's checkpoint covers these */
      if (group.length < 3) continue;
      const pool = [...new Set(group.flatMap((x) => x.lessons.flatMap((l) => l.items)))], words = pool.filter((it) => WORDS.includes(it.kind)), sents = pool.filter((it) => SENTS.includes(it.kind));
      const id = "rev-" + nameOf(group[0]);
      const lesson = (mode, items, k) => ({ id: `${id}-${mode}${k}`, title: L.names.modes[mode] + (k > 1 ? " " + k : ""), icon: ICONS[mode], kind: "practice", mode, items });
      const lessons = [...(words.length >= 5 ? [lesson("match", words, 1), lesson("listen", words, 1)] : []), lesson("fill", sents, 1), ...(words.length >= 5 ? [lesson("recall", words, 1), lesson("type", words, 1)] : []), lesson("build", sents, 1), lesson("mix", pool, 1), lesson("mix", pool, 2), lesson("check", pool, 1)];
      out.push({ title: L.names.review(++n), can: L.names.reviewCan(group.map((x) => x.title)), lessons, abc: false, review: true });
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
  function levels(L, sections) {
    const G = L.goals;
    if (!G) return;
    let at = 0, mine = [];
    for (const s of sections) {
      s.can = s.can || G.can[s.title] || L.cans[s.title] || null;
      if (s.abc) continue;
      const lvl = G.levels[at];
      if (!lvl) continue;
      s.level = lvl.id;
      mine.push(s);
      if (s.title !== lvl.last) continue;
      const pool = [...new Set(mine.flatMap((x) => x.lessons.flatMap((l) => l.items)))].filter((it) => ["word", "sent"].includes(it.kind));
      s.lessons.push({ id: "check-" + lvl.id, title: L.names.checkpoint(lvl.id, lvl.name), icon: "🏅", kind: "checkpoint", level: lvl.id, items: pool });
      at++; mine = [];
    }
  }
  const PATH = g.PATH = { items, core, levels: {} };
  for (const L of Langs.all()) {
    let sections = build(L);
    useful(L, sections); markFresh(L, sections); fill(L, sections); practice(L, sections);
    sections = reviews(L, sections);
    levels(L, sections);
    PATH[L.id] = paint(sections);
    PATH.levels[L.id] = L.goals;
  }
})(typeof window !== "undefined" ? window : globalThis);
