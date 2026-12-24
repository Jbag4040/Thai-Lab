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
  function mergeState(mine, theirs, theirsNewer) {
    if (!theirs || typeof theirs !== "object") return mine;
    const day = String(mine.lastDay || "") >= String(theirs.lastDay || "") ? mine : theirs;
    return Object.assign({}, mine, theirs, {
      xp: Math.max(num(mine.xp), num(theirs.xp)),
      lastDay: day.lastDay || null,
      streak: mine.lastDay === theirs.lastDay ? Math.max(num(mine.streak), num(theirs.streak)) : num(day.streak),
      best: mergeMap(mine.best, theirs.best, (x, y) => (num(y && y.pct) > num(x && x.pct) ? y : x)),
      weak: mergeMap(mine.weak, theirs.weak, (x, y) => {
        const newer = num(y && y.last) > num(x && x.last) ? y : x;
        return Object.assign({}, newer, { misses: Math.max(num(x && x.misses), num(y && y.misses)) });
      }),
      daily: String((mine.daily || {}).day || "") > String((theirs.daily || {}).day || "") ? mine.daily
        : (mine.daily || {}).day === (theirs.daily || {}).day ? { day: (mine.daily || {}).day, xp: Math.max(num((mine.daily || {}).xp), num((theirs.daily || {}).xp)) } : theirs.daily,
      settings: (theirsNewer ? theirs.settings : mine.settings) || mine.settings,
      part: mergeMap(mine.part, theirs.part, (x, y) => (num(y && y.at) > num(x && x.at) ? y : x)), /* unfinished lessons: the latest wins */
      certs: mergeMap(mine.certs, theirs.certs, (x, y) => (num(y && y.pct) > num(x && x.pct) ? y : x)),
      gym: String(((mine.gym || {}).day) || "") >= String(((theirs.gym || {}).day) || "") ? mine.gym : theirs.gym,
      freezes: day.freezes, freezeWeek: String(mine.freezeWeek || "") >= String(theirs.freezeWeek || "") ? mine.freezeWeek : theirs.freezeWeek,
    });
  }
  g.TSync = { mergeState };
})(typeof window !== "undefined" ? window : globalThis);
