/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Small helpers shared by the questions and the language packs. Pure functions. */
(function (g) {
  "use strict";
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  /** The answer and up to n - 1 random others. */
  const options = (answer, pool, n = 4) => shuffle([answer, ...shuffle(uniq(pool).filter((x) => x && x !== answer)).slice(0, n - 1)]);
  /** Like options(), but the pool is ranked and the closest few are kept. */
  const closest = (answer, ranked, n = 4) => { const out = []; for (const x of ranked) { if (x && x !== answer && !out.includes(x)) out.push(x); if (out.length === n - 1) break; } return shuffle([answer, ...out]); };
  /** Letters without their marks: "khâaw" is "khaaw", "café" is "cafe". */
  const bare = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  /** Words with notes in brackets taken out, and the first of "house / home". */
  const speakable = (s) => s.replace(/\(.*?\)/g, "").trim();
  const oneOf = (s) => speakable(s).split(" / ")[0];
  /** How many letters have to change to make a into b. */
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  g.Pick = { shuffle, uniq, options, closest, bare, speakable, oneOf, dist };
})(typeof window !== "undefined" ? window : globalThis);
