/* ───────────────────────────────────────────────────────────────────────────────────
 * The review scheduler.
 *
 * The lab has always recorded mistakes. Every graded chunk you miss lands in
 * `state.weak` under `<sentence id>:<chunk index>`, and the journal lists the open ones.
 * What it never did was bring them back. A chunk was marked `resolved` the first time
 * you got it right — which, in practice, was thirty seconds later on the retry, with the
 * answer still on the screen behind you. Getting something right while it is still in
 * your short-term memory proves nothing about whether you will have it next week, so the
 * flag was recording the wrong event, and the review list was a pile you had to
 * remember to visit.
 *
 * This file replaces that flag with a schedule. A missed chunk comes back tomorrow, then
 * in three days, then a week, and so on up a fixed ladder; each clean recall pushes it
 * further out, and a miss drops it to the bottom and starts again.
 *
 * Two decisions worth stating, because both could reasonably have gone the other way.
 *
 * It is a fixed ladder, not SM-2. The well-known algorithms tune an ease factor per item
 * from a four- or five-point self-grade — again / hard / good / easy. This lab has no
 * such grade: a chunk either matched its spec or it did not, and that is one bit. An
 * ease factor derived from one bit is a number with a decimal point and no information
 * in it, so the ladder below is honest about what the data supports.
 *
 * The unit is the chunk, but the queue is the sentence. Mistakes are recorded per chunk,
 * which is the right grain for knowing what you are weak at. But you cannot practise
 * half a sentence — the grader marks a whole answer — so a sentence is due when any of
 * its chunks is, and answering it can settle several at once. That is also why one
 * session of review moves more than it appears to.
 * ─────────────────────────────────────────────────────────────────────────────────── */
(function (global) {
  "use strict";

  const DAY = 86400000;

  /* Days until a chunk is due again, by how many clean recalls it has in a row. Index 0
     is a chunk that has just been missed: due immediately, which in practice means the
     next session. The steps grow by roughly 2.2× — slack enough that a month of daily
     practice does not bury you, tight enough that nothing sits unseen for a term. */
  const LADDER = [0, 1, 3, 7, 16, 35];

  /* Six clean recalls, the last of them more than a month after the one before, is as
     much as this lab can honestly claim to know. Past that a chunk stops being
     scheduled; it keeps its history so the journal can still show it was once a
     problem. */
  const GRADUATED = LADDER.length;

  /* Answering again inside this window is the same sitting, not a recall. Passing a
     chunk here clears the lapse and takes it out of today's queue, but does not advance
     the ladder: the point of the schedule is the gap, and there has not been one. */
  const SAME_SESSION_MS = 10 * 60 * 1000;

  const nowOf = (now) => (typeof now === "number" ? now : Date.now());

  /* A chunk's record. `misses` is kept for the whole of its life, because "missed six
     times, finally graduated" is a different fact from "missed once", and the journal
     shows both. */
  function blank(sid, idx, now) {
    return { sid, idx, misses: 0, reps: 0, due: nowOf(now), last: 0 };
  }

  /* state.weak comes out of localStorage, which anybody can edit and anything can
     corrupt, and the queue is read on every header render. A truthiness check is not
     enough: the string "nonsense" is truthy, and `"nonsense".due || 0` is 0, which reads
     as due — so junk would reach the view and crash it on `.sid`. Insist on the shape. */
  const valid = (rec) => !!rec && typeof rec === "object" && typeof rec.sid === "string";

  const isGraduated = (rec) => valid(rec) && rec.reps >= GRADUATED;

  /* Due means "scheduled, and the time has come". A graduated chunk is never due. */
  function isDue(rec, now) {
    if (!valid(rec) || isGraduated(rec)) return false;
    return (rec.due || 0) <= nowOf(now);
  }

  /* When a chunk's next showing is, as a timestamp; null once it has graduated. */
  const nextAt = (rec) => (isGraduated(rec) ? null : rec.due || 0);

  function onMiss(rec, now) {
    const t = nowOf(now);
    rec.misses = (rec.misses || 0) + 1;
    rec.reps = 0;                 // a miss costs the whole ladder, not one rung
    rec.last = t;
    rec.due = t;                  // back in the queue straight away
    return rec;
  }

  function onPass(rec, now) {
    const t = nowOf(now);
    /* Same sitting: clear it out of today's queue without pretending it was recalled. */
    if (rec.last && t - rec.last < SAME_SESSION_MS) {
      rec.due = rec.last + SAME_SESSION_MS;
      rec.last = t;
      return rec;
    }
    rec.reps = Math.min(GRADUATED, (rec.reps || 0) + 1);
    rec.last = t;
    rec.due = isGraduated(rec) ? null : t + LADDER[rec.reps] * DAY;
    return rec;
  }

  /* ───────── migration ─────────
     Records written before this file existed carry `resolved` and nothing else. A
     `resolved: true` chunk is treated as graduated rather than dragged back into a
     queue: the person was told it was settled, and resurrecting a few hundred of them
     on the strength of a change they did not ask for would be a nasty surprise to open
     the app to. An unresolved one becomes due now, which is where it already was. */
  function migrate(weak, now) {
    const t = nowOf(now);
    let changed = 0;
    for (const k of Object.keys(weak || {})) {
      const rec = weak[k];
      if (!valid(rec)) { delete weak[k]; changed++; continue; }
      if (typeof rec.reps === "number") continue;          // already migrated
      const wasResolved = rec.resolved === true;
      rec.reps = wasResolved ? GRADUATED : 0;
      rec.last = 0;
      rec.due = wasResolved ? null : t;
      rec.misses = rec.misses || 0;
      delete rec.resolved;
      changed++;
    }
    return changed;
  }

  /* ───────── the queue ─────────
     `index` is a Map from sentence id to anything; it is only consulted to drop records
     whose sentence no longer exists, which happens when passage data is edited between
     visits. Without that check the queue would offer sentences it cannot render. */

  /* Every live record, oldest-due first, with dead ones skipped. */
  function dueChunks(weak, index, now) {
    const t = nowOf(now);
    return Object.keys(weak || {})
      .map((k) => weak[k])
      .filter((rec) => valid(rec) && (!index || index.has(rec.sid)) && isDue(rec, t))
      .sort((a, b) => (a.due || 0) - (b.due || 0) || (b.misses || 0) - (a.misses || 0));
  }

  /* The queue proper: one entry per sentence, ordered by its most overdue chunk, with
     the worst-missed sentence first where two came due together. */
  function dueSentences(weak, index, now) {
    const bySid = new Map();
    for (const rec of dueChunks(weak, index, now)) {
      const cur = bySid.get(rec.sid);
      if (cur) { cur.chunks.push(rec); cur.misses += rec.misses || 0; }
      else bySid.set(rec.sid, { sid: rec.sid, due: rec.due || 0, misses: rec.misses || 0, chunks: [rec] });
    }
    return [...bySid.values()].sort((a, b) => a.due - b.due || b.misses - a.misses);
  }

  /* What the badge and the journal report.
     `learning` is everything on the ladder but not yet due — work in hand, not work
     owed — so the three numbers add up to the whole pile with nothing hidden. */
  function counts(weak, index, now) {
    const t = nowOf(now);
    let due = 0, learning = 0, graduated = 0;
    for (const k of Object.keys(weak || {})) {
      const rec = weak[k];
      if (!valid(rec) || (index && !index.has(rec.sid))) continue;
      if (isGraduated(rec)) graduated++;
      else if (isDue(rec, t)) due++;
      else learning++;
    }
    return { due, learning, graduated, total: due + learning + graduated };
  }

  /* The soonest a chunk falls due, for "nothing now — next on Tuesday". Null when
     nothing is scheduled at all. */
  function nextDueAt(weak, index, now) {
    let soonest = null;
    for (const k of Object.keys(weak || {})) {
      const rec = weak[k];
      if (!valid(rec) || isGraduated(rec) || (index && !index.has(rec.sid))) continue;
      const at = rec.due || 0;
      if (soonest === null || at < soonest) soonest = at;
    }
    return soonest;
  }

  /* "in 3 days" / "tomorrow", for the empty queue. Deliberately coarse: an exact hour
     would be false precision about when somebody will sit down. */
  function whenWord(at, now) {
    if (at === null || at === undefined) return "";
    const t = nowOf(now);
    const days = Math.ceil((at - t) / DAY);
    if (days <= 0) return "now";
    if (days === 1) return "tomorrow";
    if (days < 7) return `in ${days} days`;
    const weeks = Math.round(days / 7);
    return weeks === 1 ? "in a week" : `in ${weeks} weeks`;
  }

  global.LR = {
    DAY, LADDER, GRADUATED, SAME_SESSION_MS,
    blank, valid, isDue, isGraduated, nextAt, onMiss, onPass,
    migrate, dueChunks, dueSentences, counts, nextDueAt, whenWord,
  };
})(typeof window !== "undefined" ? window : globalThis);
