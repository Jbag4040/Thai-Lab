/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The language packs. Everything the program knows about a language is in its pack (js/lang/); the rest of the code
 * asks the pack and names no language itself. docs/new-language.md explains how to make a pack, and
 * `node tools/check-pack.js` says what one is still missing.
 *
 * What a pack holds:
 *   id        short name, also the start of every item's id and the folder of its voice clips (audio/<id>/)
 *   flag, name, pick   for the first screen: [title, line below it]
 *   page      language of the interface, for screen readers; ui: the interface texts
 *   speech    what the browser's speech service calls the language, such as "th-TH"
 *   script    a pattern that matches the language's letters
 *   ownScript true if new words are shown in the learner's letters until the script is learned
 *   joiner    what goes between word tiles: " " or ""
 *   meanLang  the language of the meanings, for the voice: "en"
 *   type, meanType   CSS class for text in the language and for its meaning
 *   dict      { WORDS: Map, TOPICS: { topic: [words] } }, themes, grammar, stories, goals, notes, listen, usage, clips
 *   series    optional: [{ id, after: theme id, title, lines }], a long story in episodes (js/tales.js)
 *   key(w)    the word's name in the dictionary
 *   word(w)   { front, back, reading, say, typed, spoken }; note(it): one line that sums the word up
 *   line(l)   a sentence: { text, mean, tiles, reading, say, words }
 *   teachable(w), little(w)   which words can be taught, and which are too small to be shown as examples
 *   gap(tile), meaning(tile)  which words can be left out of a sentence, and what a tile means
 *   uses(w)       a test for whether a sentence uses the word
 *   typedKey(s), spokenKey(s)   text as compared when the learner types or speaks
 *   split(text)   a story in words: { t, k } with k the word's key, or { t, sep: true }
 *   find(k)       the meaning of a word in a story: { front, back, reading } or null
 *   number(n)     { say, text }
 *   names         titles of the lessons that are built automatically
 *   sections(b)   the lesson path, made with the builder in js/path.js
 *   asks, faces, recaps, pairs   questions, cards, summary lines and matching pairs for kinds of item only this language has
 * Optional: aiText (which texts of js/aiviews.js to use), tune (a tone language: the melody line), beats (word stress), gym(x), chart(x), tools. */
(function (g) {
  "use strict";
  const packs = new Map();
  let now = null;
  g.Langs = {
    add: (p) => { packs.set(p.id, p); return p; },
    get: (id) => packs.get(id),
    all: () => [...packs.values()],
    ids: () => [...packs.keys()],
    /** The pack whose letters a text is written in; the course being taken comes first, for languages that share letters. */
    of: (text) => (now && packs.get(now).script.test(text) ? packs.get(now) : [...packs.values()].find((p) => p.script.test(text)) || packs.values().next().value),
    use: (id) => { now = packs.has(id) ? id : null; },
    /** The language an item belongs to: "th.w.…" is Thai. */
    ofItem: (id) => packs.get(id.slice(0, id.indexOf("."))),
    /** Interface texts for a new language, from ones that exist: { Thai: "Spanish" } swaps the words everywhere. */
    texts(from, swap, more) {
      const words = Object.entries(swap), put = (s) => words.reduce((a, [x, y]) => a.split(x).join(y), s);
      const go = (v) => (typeof v === "string" ? put(v) : typeof v === "function" ? (...a) => go(v(...a)) : Array.isArray(v) ? v.map(go) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, go(x)])) : v);
      return Object.assign(go(from), more);
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
