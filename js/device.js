/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What is different when Thai Lab runs as an app on the Home Screen, above all on an iPhone: there is no address bar to
 * refresh with, no downloads folder, and the app may lie asleep for days between two uses. */
(function (g) {
  "use strict";
  const nav = g.navigator;
  /* An iPad calls itself a Mac, but no Mac has a touch screen. */
  const ios = /iPhone|iPad|iPod/.test(nav.userAgent) || (/Macintosh/.test(nav.userAgent) && nav.maxTouchPoints > 1);
  const installed = !!nav.standalone || g.matchMedia("(display-mode: standalone)").matches;
  document.documentElement.classList.toggle("installed", installed);
  /* Ask the browser not to clear progress and saved voices when the phone runs low on space. */
  if (installed && nav.storage && nav.storage.persist) nav.storage.persist().catch(() => {});

  /** Hand a file to the learner. On an iPhone that is the share sheet (Save to Files, AirDrop, Mail); elsewhere a download. */
  async function save(name, blob) {
    if (ios && nav.canShare) {
      const file = new File([blob], name, { type: blob.type });
      if (nav.canShare({ files: [file] })) try { return await nav.share({ files: [file] }); } catch (e) { if (e.name === "AbortError") return; /* closed the sheet */ }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  /** Call fn(seconds away) whenever the app comes back to the front. */
  let left = 0;
  const back = new Set();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { left = Date.now(); return; }
    const away = left ? (Date.now() - left) / 1000 : 0;
    for (const fn of back) fn(away);
  });
  /** Fetch the newest version and start again with it. */
  async function renew() {
    try { const r = await nav.serviceWorker.getRegistration(); if (r) await r.update(); } catch (e) { /* offline: the copy here starts again */ }
    g.location.reload();
  }
  g.Device = { ios, installed, save, renew, onReturn: (fn) => back.add(fn) };
})(window);
