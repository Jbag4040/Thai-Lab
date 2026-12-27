/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Keeps Thai Lab working without a connection. The program itself comes from the network when there is one, so a
 * new version shows at once, and from the last copy when there is not. Voice clips and typefaces never change
 * under the same name, so they are kept after the first use. When a clip is replaced by a recording, the number in
 * AUDIO goes up, here and in js/app.js (tools/voice/import_recordings.py does it), and every copy is fetched again. */
"use strict";
let weak = 0; /* until when the saved copy is used, because the connection is too slow */
const SHELL = "thailab-shell-6", AUDIO = "thailab-audio-4";
const named = (html) => [...html.matchAll(/(?:src|href)="((?:js|css|fonts|icons)\/[^"]+)"/g)].map((m) => m[1]);
/* A new page is kept only together with every file it names, so that a start without a connection never finds a page
 * whose program is missing. The program of the version before it is then no longer needed. */
async function keepPage(request, r) {
  if (!r.ok || r.status !== 200) return;
  const box = await caches.open(SHELL), files = named(await r.clone().text());
  await Promise.all(files.map(async (f) => { if (!(await box.match(f))) await box.add(f); }));
  await box.put(request, r);
  for (const k of await box.keys()) { const m = k.url.match(/js\/all\.\w+\.js$/); if (m && files.some((f) => f.startsWith("js/all.")) && !files.includes(m[0])) await box.delete(k); }
}
self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const html = await (await fetch("./", { cache: "no-store" })).text(), box = await caches.open(SHELL), files = named(html);
    const css = await (await fetch("css/styles.css", { cache: "no-store" })).text();
    const fonts = [...css.matchAll(/url\("?\.\.\/(fonts\/[^")]+)/g)].map((m) => m[1]);
    await Promise.all(["./", "manifest.webmanifest", ...new Set([...files, ...fonts])].map((f) => box.add(f)));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("thailab-") && k !== SHELL && k !== AUDIO) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url), scope = new URL(self.registration.scope);
  if (e.request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname) || e.request.headers.has("range")) return;
  const path = url.pathname.slice(scope.pathname.length);
  const keep = async (box, r) => { if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(box).then((c) => c.put(e.request, copy)).catch(() => {}); } return r; };
  const saved = async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" ? caches.match("./") : null);
  if (/^(audio|fonts)\//.test(path)) return e.respondWith(caches.match(e.request).then((hit) => hit || fetch(path.startsWith("audio") ? new Request(e.request, { cache: "no-cache" }) : e.request).then((r) => keep(path.startsWith("audio") ? AUDIO : SHELL, r))));
  /* One bar of signal is worse than none: if the page itself has not come after three seconds, the whole program starts
   * from the saved copy, so that old and new files are never mixed. */
  const page = e.request.mode === "navigate";
  let kept = null, saving = () => {};
  if (page) e.waitUntil(new Promise((r) => { saving = r; }));
  e.respondWith((async () => {
    const net = fetch(e.request).then((r) => { if (!page) return keep(SHELL, r); kept = keepPage(e.request, r.clone()); return r; });
    net.then(() => kept).catch(() => {}).then(saving);
    if (page) weak = 0;
    if (Date.now() < weak) { const hit = await saved(); if (hit) return hit; }
    try {
      const r = page ? await Promise.race([net, new Promise((done) => setTimeout(done, 3000))]) : await net;
      if (r) return r;
      const hit = await saved();
      if (!hit) return await net;
      weak = Date.now() + 30000;
      return hit;
    } catch (err) { return (await saved()) || Response.error(); }
  })());
});
