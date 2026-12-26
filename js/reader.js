/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Splits story text into words, so the reading room can tell how much of a story a learner knows
 * and let them tap any word. Thai has no spaces between words: the text is split into dictionary
 * words with the fewest pieces, letters that match nothing are kept together as one unknown word.
 * Pure functions; tests/readertest.js runs them. */
(function (g) {
  "use strict";
  const { DICT, GLOSS } = g;
  /* Taught words first, then story glosses for the rest. */
  const LEX = new Map();
  for (const [th, rom, en] of GLOSS || []) LEX.set(th, { th, rom, en, gloss: true });
  for (const w of DICT.WORDS.values()) LEX.set(w.th, w);
  let longest = 0;
  for (const k of LEX.keys()) longest = Math.max(longest, k.length);
  const isThai = (ch) => ch >= "\u0E00" && ch <= "\u0E7F";

  /* One run of Thai letters into words. Cost: 1 per word found, 3 per letter that fits nothing. */
  function splitRun(t) {
    const n = t.length, cost = new Array(n + 1).fill(Infinity), back = new Array(n + 1);
    cost[0] = 0;
    for (let i = 0; i < n; i++) {
      if (cost[i] === Infinity) continue;
      for (let j = i + 1; j <= Math.min(n, i + longest); j++) if (LEX.has(t.slice(i, j)) && cost[i] + 1 < cost[j]) { cost[j] = cost[i] + 1; back[j] = i; }
      if (cost[i] + 3 < cost[i + 1]) { cost[i + 1] = cost[i] + 3; back[i + 1] = -i - 1; }
    }
    const out = [];
    for (let j = n; j > 0;) {
      const b = back[j];
      if (b >= 0) { out.unshift({ t: t.slice(b, j), w: LEX.get(t.slice(b, j)) }); j = b; } else {
        const i = -b - 1;
        if (out[0] && !out[0].w) out[0].t = t[i] + out[0].t; else out.unshift({ t: t[i], w: null });
        j = i;
      }
    }
    return out;
  }
  /** Thai text into tokens: { t, w } for words (w = dictionary entry or null), { t, sep: true } between. */
  function thai(text) {
    const out = [];
    let i = 0;
    while (i < text.length) {
      let j = i;
      if (isThai(text[i])) { while (j < text.length && isThai(text[j])) j++; out.push(...splitRun(text.slice(i, j))); } else { while (j < text.length && !isThai(text[j])) j++; out.push({ t: text.slice(i, j), sep: true }); }
      i = j;
    }
    return out;
  }
  /** English text into tokens: { t, k } for words (k = lower case), { t, sep: true } between. */
  function english(text) {
    return text.split(/([A-Za-z]+(?:'[a-z]+)?)/).filter(Boolean).map((t) => (/^[A-Za-z]/.test(t) ? { t, k: t.toLowerCase() } : { t, sep: true }));
  }
  /** Share of the counted words the learner knows. `counts(token)` says whether a word is counted at all. */
  function coverage(tokens, known, counts) {
    let all = 0, have = 0;
    for (const x of tokens) {
      if (x.sep || (counts && !counts(x))) continue;
      all++;
      if (known.has(x.w ? x.w.th : x.k || x.t)) have++;
    }
    return all ? have / all : 1;
  }
  g.Reader = { thai, english, coverage, lookup: (th) => LEX.get(th) };
})(typeof window !== "undefined" ? window : globalThis);
