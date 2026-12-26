/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Merging progress from two devices. A merge never loses work and is stable when fed its own output. */
(function (g) {
  "use strict";
  const num = (x) => (typeof x === "number" && isFinite(x) ? x : 0);
  const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
  function mergeMap(a, b, pick) {
    const out = Object.assign({}, obj(a));
    for (const k of Object.keys(obj(b))) out[k] = k in out ? pick(out[k], b[k]) : b[k];
    return out;
  }
  /* Points are counted for each browser apart, in `by`: { name: points }. The same browser never counts down, so the
   * higher number is the later one, and the total is the sum of them all. Points from before this existed, or added by
   * an older version, are under "0". */
  const total = (by) => Object.values(by).reduce((a, n) => a + num(n), 0);
  function points(st) {
    const by = Object.assign({}, obj(st.by)), more = num(st.xp) - total(by);
    if (more > 0) by["0"] = num(by["0"]) + more;
    st.by = by; st.xp = total(by);
    return st;
  }
  function earn(st, name, n) { points(st); st.by[name] = num(st.by[name]) + n; st.xp = total(st.by); }
  /* What was done before signing in, to be added to an account: its points count as another browser's. */
  const guest = (g_, account) => { const n = num(points(Object.assign({}, g_)).xp); return Object.assign({}, g_, { erased: account.erased, xp: n, by: n ? { ["g" + (g_.savedAt || Date.now()).toString(36)]: n } : {} }); };
  function mergeState(mine, theirs, theirsNewer) {
    if (!theirs || typeof theirs !== "object") return mine;
    /* Erased on purpose (js/app.js, eraseBox): whatever is left from before that, on any device, is not brought back. */
    if (num(mine.erased) !== num(theirs.erased)) return num(mine.erased) > num(theirs.erased) ? mine : Object.assign({}, theirs);
    const by = mergeMap(points(Object.assign({}, mine)).by, points(Object.assign({}, theirs)).by, (x, y) => Math.max(num(x), num(y)));
    const day = String(mine.lastDay || "") >= String(theirs.lastDay || "") ? mine : theirs;
    return Object.assign({}, mine, theirs, {
      by, xp: total(by),
      lastDay: day.lastDay || null,
      streak: mine.lastDay === theirs.lastDay ? Math.max(num(mine.streak), num(theirs.streak)) : num(day.streak),
      best: mergeMap(mine.best, theirs.best, (x, y) => (num(y && y.pct) > num(x && x.pct) ? y : x)),
      weak: mergeMap(mine.weak, theirs.weak, (x, y) => {
        const newer = num(y && y.last) > num(x && x.last) ? y : x;
        return Object.assign({}, newer, { misses: Math.max(num(x && x.misses), num(y && y.misses)) });
      }),
      mem: mergeMap(mine.mem, theirs.mem, (x, y) => (g.Memory ? g.Memory.pick(x, y) : y)), /* the review schedule: the latest answer wins */
      log: mergeMap(mine.log, theirs.log, (x, y) => (num(y && y[0]) > num(x && x[0]) ? y : x)), /* what was done each day */
      saved: mergeMap(mine.saved, theirs.saved, (x, y) => (Math.abs(num(y)) > Math.abs(num(x)) ? y : x)), /* starred words: time saved, negative when removed */
      plan: String((mine.plan || {}).day || "") > String((theirs.plan || {}).day || "") ? mine.plan : (mine.plan || {}).day === (theirs.plan || {}).day ? Object.assign({}, theirs.plan, mine.plan) : theirs.plan,
      daily: String((mine.daily || {}).day || "") > String((theirs.daily || {}).day || "") ? mine.daily
        : (mine.daily || {}).day === (theirs.daily || {}).day ? { day: (mine.daily || {}).day, xp: Math.max(num((mine.daily || {}).xp), num((theirs.daily || {}).xp)) } : theirs.daily,
      settings: (theirsNewer ? theirs.settings : mine.settings) || mine.settings,
      part: mergeMap(mine.part, theirs.part, (x, y) => (num(y && y.at) > num(x && x.at) ? y : x)), /* unfinished lessons: the latest wins */
      exams: mergeMap(mine.exams, theirs.exams, (x, y) => mergeMap(x, y, (a, b) => (num(b && b[0]) > num(a && a[0]) ? b : a))), /* practice exams: the best of each paper */
      certs: mergeMap(mine.certs, theirs.certs, (x, y) => (num(y && y.pct) > num(x && x.pct) ? y : x)),
      talks: mergeMap(mine.talks, theirs.talks, (x, y) => [Math.max(num(x && x[0]), num(y && y[0])), Math.max(num(x && x[1]), num(y && y[1]))]), /* conversations: hardest role done, best listening score */
      tests: Object.values(Object.fromEntries([...(Array.isArray(mine.tests) ? mine.tests : []), ...(Array.isArray(theirs.tests) ? theirs.tests : [])].filter((x) => x && num(x.at)).map((x) => [x.course + x.at, x]))).sort((x, y) => x.at - y.at), /* check-ups: every one of them */
      gym: String(((mine.gym || {}).day) || "") >= String(((theirs.gym || {}).day) || "") ? mine.gym : theirs.gym,
      freezes: day.freezes, freezeWeek: String(mine.freezeWeek || "") >= String(theirs.freezeWeek || "") ? mine.freezeWeek : theirs.freezeWeek,
    });
  }
  g.TSync = { mergeState, points, earn, guest };
})(typeof window !== "undefined" ? window : globalThis);
