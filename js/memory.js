/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the learner remembers, item by item, and when each one should come back.
 *
 * Every word and letter that has been taught is on the schedule, not only the missed ones: a word answered
 * correctly today still fades, and the only way to keep it is to recall it again shortly before it is lost.
 * So does a choice of whole sentences (`review` in js/path.js): knowing the words is not yet being able to use them.
 *
 * The model is FSRS (open-spaced-repetition, version 5, published default weights). Each item has a stability
 * (days until the chance of recalling it falls to 90%) and a difficulty from 1 to 10. A correct answer after a
 * long gap raises stability a lot; one after a short gap hardly does; a miss cuts it.
 *
 * state.mem["th.w.ข้าว"] = [stability, difficulty, last day, due day, correct in a row, misses]
 * Days count from 1970 in the learner's own time zone. Short arrays keep the synced copy small.
 * Pure functions: tests/memorytest.js runs them. */
(function (g) {
  "use strict";
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898];
  const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4;
  const TARGET = 0.9, MAX = 365, S = 0, LAST = 2, DUE = 3, REPS = 4, LAPSES = 5;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const round = (x) => Math.round(x * 100) / 100;
  const day = (ms = Date.now()) => { const d = new Date(ms); return Math.floor((ms - d.getTimezoneOffset() * 60000) / 864e5); };
  const valid = (m) => Array.isArray(m) && m.length >= 6 && m.every((x) => typeof x === "number" && isFinite(x));

  /** Chance of recalling it today, 0 to 1. */
  const recall = (m, today = day()) => Math.pow(1 + (19 / 81) * Math.max(0, today - m[LAST]) / Math.max(0.1, m[S]), -0.5);
  const startD = (grade) => clamp(W[4] - Math.exp(W[5] * (grade - 1)) + 1, 1, 10);
  function nextD(d, grade) {
    const moved = d - W[6] * (grade - 3) * (10 - d) / 9;
    return clamp(W[7] * startD(EASY) + (1 - W[7]) * moved, 1, 10);
  }
  /* A little scatter, the same for the same item, so words learned together do not all return together. */
  const scatter = (id, days) => { if (days < 3) return days; let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997; return Math.max(2, Math.round(days * (0.92 + 0.16 * h / 996))); };

  /** The record after an answer. grade: 1 missed, 2 right with trouble, 3 right, 4 right and quick. */
  function answer(id, old, grade, today = day()) {
    if (!valid(old)) {
      /* First day: whatever the score, it is seen again tomorrow. One night is the first real test. */
      return [round(W[grade - 1]), round(startD(grade)), today, today + 1, grade > AGAIN ? 1 : 0, grade > AGAIN ? 0 : 1];
    }
    const [s, d, last, , reps, lapses] = old;
    if (today <= last) {
      /* Same day: the answer is still in short-term memory, so getting it right proves nothing. A miss still counts. */
      if (grade > AGAIN) return old;
      return [round(Math.min(s, Math.max(0.4, s * 0.5))), round(nextD(d, AGAIN)), last, today + 1, 0, lapses + (reps ? 1 : 0)];
    }
    const r = recall(old, today);
    if (grade === AGAIN) {
      const lost = W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
      return [round(clamp(Math.min(lost, s), 0.4, MAX)), round(nextD(d, AGAIN)), today, today + 1, 0, lapses + 1];
    }
    const gain = Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (grade === HARD ? W[15] : grade === EASY ? W[16] : 1);
    const grown = clamp(s * (1 + gain), 0.4, MAX);
    return [round(grown), round(nextD(d, grade)), today, today + scatter(id, Math.max(1, Math.round(grown))), reps + 1, lapses];
  }

  const isDue = (m, today = day()) => valid(m) && m[DUE] <= today;
  /** Due items of one course, the most faded first. `has` drops items no longer in the course. */
  const due = (mem, course, has, today = day()) => Object.keys(mem || {}).filter((id) => id.startsWith(course + ".") && isDue(mem[id], today) && has(id)).sort((a, b) => recall(mem[a], today) - recall(mem[b], today));
  /** 0 not met, 1 new, 2 learning, 3 familiar, 4 strong. */
  const strength = (m) => (!valid(m) ? 0 : m[S] < 3 || !m[REPS] ? 1 : m[S] < 10 ? 2 : m[S] < 35 ? 3 : 4);
  /** How many fall due on each of the next `n` days; anything overdue counts today. */
  function forecast(mem, course, has, n = 7, today = day()) {
    const out = new Array(n).fill(0);
    for (const id of Object.keys(mem || {})) if (id.startsWith(course + ".") && valid(mem[id]) && has(id)) { const k = Math.max(0, mem[id][DUE] - today); if (k < n) out[k]++; }
    return out;
  }
  /* A lesson finished before this schedule existed, or skipped by the placement check: assume it is known, and
   * spread the first look over two weeks so nobody opens the site to hundreds of reviews. */
  function seed(id, stability, today = day(), learned = today, spread = 14) {
    let h = 3; for (const c of id) h = (h * 33 + c.charCodeAt(0)) % 1009;
    /* Dated to when the lesson was done, so that a real answer from another device always wins over it. */
    return [stability, 5, Math.min(today, Math.max(0, learned)), today + 1 + (h % spread), 1, 0];
  }
  /* How much to take on today. Every new word is a promise of about eight reviews, and they come due in a wave some
   * weeks later. When more is waiting than two sittings can clear, new words wait instead: `hold`.
   * `size` is one sitting; it stretches a little when there is a backlog. */
  const CAP = { 20: 12, 40: 20, 80: 35 };
  function pace(waiting, goal = 40) {
    const cap = CAP[goal] || 20;
    return { size: waiting > cap * 1.5 ? Math.round(cap * 1.5) : cap, hold: waiting > cap * 1.5 };
  }
  /** Take over the old list of missed answers (state.weak, js/review.js). */
  function adopt(mem, weak, today = day()) {
    for (const rec of Object.values(weak || {})) {
      if (!rec || typeof rec.sid !== "string" || mem[rec.sid]) continue;
      const s = [0.5, 1.2, 3, 7, 16, 35, 60][clamp(rec.reps || 0, 0, 6)];
      mem[rec.sid] = [s, 6, day(rec.last || Date.now()), rec.due ? Math.max(today, day(rec.due)) : today + 60, rec.reps || 0, rec.misses || 1];
    }
    return mem;
  }
  /** Two devices: the record answered last wins. On the same day a miss does, whichever came first: it sets the count of
   * right answers back to nothing, so the number of misses is looked at before anything else. */
  const pick = (a, b) => {
    if (!valid(b)) return a;
    if (!valid(a)) return b;
    for (const at of [LAST, LAPSES, REPS]) if (a[at] !== b[at]) return b[at] > a[at] ? b : a;
    return b[S] < a[S] ? b : a;
  };

  g.Memory = { AGAIN, HARD, GOOD, EASY, TARGET, day, answer, recall, isDue, due, strength, forecast, pace, seed, adopt, pick, valid };
})(typeof window !== "undefined" ? window : globalThis);
