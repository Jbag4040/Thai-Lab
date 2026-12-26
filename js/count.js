/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Anonymous counts: which lesson was started, finished, or left halfway and at which step, so the ones that lose
 * people can be mended. Nothing about the learner goes with it: no name, account, answer, time or device id, no
 * cookie, and the worker keeps only totals per lesson and month. Off when the learner says so on the Me page, when
 * the browser asks not to be tracked, and on a developer's own computer. */
(function (g) {
  "use strict";
  const once = new Set();
  const quiet = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || location.protocol !== "https:" || !g.LabAI;
  function send(what, course, lesson, step, on) {
    const id = [what, course, lesson].join();
    if (!on || quiet() || (what === "start" && once.has(id))) return;
    once.add(id);
    fetch(g.LabAI.base + "/api/count", { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true, body: JSON.stringify({ what, course, lesson, step }) }).catch(() => {});
  }
  g.Count = { send };
})(window);
