/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The engine knows no language: a third one, made only of a pack, gets a full path, questions, grading and stories.
 * Also: the engine files name no language, and every pack passes tools/check-pack.js. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
require("./load.js");
const { Langs, Pick, I18N } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };

const pick = (rows) => rows.trim().split("\n").map((r) => r.split("|"));
const WORDS = new Map(), TOPICS = {};
for (const [topic, es, en] of pick(`
hola|hola|hello
hola|adiós|goodbye
hola|gracias|thank you
hola|por favor|please
hola|sí|yes
hola|no|no
hola|bien|well
hola|amigo|friend
casa|casa|house
casa|mesa|table
casa|silla|chair
casa|puerta|door
casa|agua|water
casa|pan|bread
casa|gato|cat
casa|perro|dog
casa|grande|big
casa|nueva|new
nada|la|the
nada|es|is
nada|tengo|I have
nada|un|a`)) { const w = { es, en }; WORDS.set(es, w); (TOPICS[topic] = TOPICS[topic] || []).push(w); }
const line = (es, en, who) => ({ es, en, who });
const theme = (id, title, topic, lines) => ({ id, title: { en: title }, icon: "🏠", topics: [topic], sentences: lines, talk: lines.slice(0, 4).map((l, i) => ({ ...l, who: i % 2 ? "m" : "f" })) });
const words = (s) => s.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
Langs.add({
  id: "es", flag: "🇪🇸", name: "Spanish", pick: ["Learn Spanish", "From zero, in English"], page: "en", meanLang: "en",
  ui: Langs.texts(I18N.th, { Thai: "Spanish", thai: "Spanish" }), speech: "es-ES", script: /[A-Za-zÀ-ÿ]/, ownScript: false, joiner: " ", type: "", meanType: "",
  dict: { WORDS, TOPICS }, notes: {}, cans: {}, usage: {}, clips: {}, sample: "Hola",
  themes: [theme("hola", "Hello", "hola", [line("Hola, amigo.", "Hello, friend."), line("Bien, gracias.", "Well, thank you."), line("Sí, por favor.", "Yes, please."), line("Adiós, amigo.", "Goodbye, friend.")]), theme("casa", "Home", "casa", [line("La casa es grande.", "The house is big."), line("La mesa es nueva.", "The table is new."), line("Tengo un gato.", "I have a cat."), line("Tengo un perro grande.", "I have a big dog.")])],
  goals: { can: { Hello: "I can say hello.", Home: "I can talk about my home." }, levels: [{ id: "A1", name: "Beginner", last: "Home" }] },
  title: (x) => x.en, key: (w) => w.es, word: (w) => ({ front: w.es, back: w.en, reading: "", say: w.es, typed: w.es, spoken: w.es }), note: (it) => `${it.front} = ${it.back}`,
  line: (l) => ({ text: l.es, mean: l.en, tiles: l.es.replace(/[.,¿?¡!]/g, "").split(" "), reading: null, say: l.es, words: words(l.es) }), story: (x) => ({ text: x.es, mean: x.en, q: x.q }),
  teachable: () => true, little: () => false, gap: (x) => x.length > 2 && WORDS.has(x), meaning: (x) => (WORDS.has(x) ? WORDS.get(x).en : null), uses: (w) => (it) => it.words.includes(w.es), sounds: (w) => w.es,
  typedKey: (s) => Pick.bare(s).replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim(), spokenKey: (s) => Pick.bare(s).replace(/[^a-z ]/g, "").trim(),
  split: (t) => t.split(/([\p{L}]+)/u).filter(Boolean).map((x) => (/\p{L}/u.test(x) ? { t: x, k: x.toLowerCase() } : { t: x, sep: true })), find: (k) => { const w = WORDS.get(k); return w ? { front: w.es, back: w.en, reading: "" } : null; },
  grammarId: "g", names: Langs.get("th").names,
  sections(b) { b.themes("hola casa"); b.sec("Reading", [b.tale({ id: "t1", title: { en: "The cat" }, es: "Tengo un gato. La casa es grande.", en: "I have a cat. The house is big.", q: [["What do I have?", ["a cat", "a dog", "a table"]]] })], true); },
});
for (const f of ["path", "quiz"]) { delete require.cache[require.resolve(`../js/${f}.js`)]; require(`../js/${f}.js`); }
const { PATH, Quiz, Reader } = globalThis, L = Langs.get("es");
ok(PATH.th.length > 80 && PATH.en.length > 80, "the other languages are still there");
ok(PATH.es.length === 3 && PATH.es[0].can && PATH.es[1].level === "A1", "sections, goals and levels");
const lessons = PATH.es.flatMap((s) => s.lessons);
ok(lessons.some((l) => l.useful && l.items.some((it) => it.front === "tengo")), "little words are taught before the sentences that need them");
ok(lessons.some((l) => l.kind === "checkpoint") && lessons.some((l) => l.kind === "practice") && lessons.some((l) => l.kind === "talk"), "practice, conversations and a checkpoint");
Quiz.setMic(true);
for (const it of PATH.items.values()) if (it.id.startsWith("es.")) for (const audio of [true, false]) for (const v of [0, 1, 2, 3, 4, 5, 6]) {
  const q = Quiz.question(it, audio, v);
  ok(q.ask && q.answer && !/undefined|Thai/.test(JSON.stringify(q)), `${it.id} v${v} ${JSON.stringify(q).slice(0, 200)}`);
  ok(q.type === "choice" ? q.options.includes(q.answer) : Quiz.correct(q, q.answer) && !Quiz.correct(q, "zzzz"), `${it.id} v${v} grading`);
}
for (const l of lessons) if (l.kind !== "story") ok(Quiz.lesson(l, true, [], []).every(Boolean), l.id + " steps");
ok(Quiz.grade(Quiz.question(PATH.items.get("es.w.adiós"), false, 3), "adios").ok, "accents are not needed when typing");
ok(Quiz.close("tengo un gato", L.themes[1].sentences[2], L) === 1, "a whole line");
const story = lessons.find((l) => l.kind === "story");
ok(Math.abs(Reader.coverage(L.split(story.read.text), new Set(["tengo", "un", "gato"]), L.counts) - 3 / 7) < 1e-9, "how much of a story is known");

/* The engine names no language. */
for (const f of ["path", "quiz", "studio", "resume", "memory", "sync", "tales", "checkup", "exam", "exams", "hand", "sheets", "sheetviews", "pad", "writeviews", "drills", "phones", "mouth"]) {
  const file = path.join(root, "js", f + ".js"); if (!fs.existsSync(file)) continue;
  const code = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/h\("th"/g, ""); /* a table heading */
  ok(!/[\u0E00-\u0E7F]|"th"|"en"|\bThai\./.test(code), `js/${f}.js names a language`);
}
for (const id of ["th", "en", "es"]) { const missing = require("../tools/check-pack.js").check(Langs.get(id)); ok(!missing.length, `${id}: ${missing.join("; ")}`); }
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
