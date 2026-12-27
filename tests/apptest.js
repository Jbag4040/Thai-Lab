/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Thai Lab as an app on a phone's Home Screen: what index.html promises exists, and the saved copy starts it. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
const text = (f) => fs.readFileSync(path.join(root, f), "utf8"), html = text("index.html");
/* Width and height from a PNG's header; color type 6 has transparency. */
const png = (f) => { const b = fs.readFileSync(path.join(root, f)); return [b.readUInt32BE(16), b.readUInt32BE(20), b[25]]; };

ok(text("sw.js").match(/thailab-audio-\d+/)[0] === text("js/app.js").match(/thailab-audio-\d+/)[0], "the saved voices have one name in sw.js and app.js");
ok(/viewport-fit=cover/.test(html) && /apple-mobile-web-app-capable" content="yes"/.test(html) && /apple-mobile-web-app-title" content="Thai Lab"/.test(html), "opens full screen under its own name");
const icon = png("icons/icon-180.png");
ok(/apple-touch-icon" sizes="180x180" href="icons\/icon-180\.png(\?v=\d+)?"/.test(html) && icon[0] === 180 && icon[1] === 180 && icon[2] !== 6, "icon: 180 px, without transparent corners, which an iPhone would turn black");
const starts = [...html.matchAll(/href="(splash\/(\d+)x(\d+)\.png)(?:\?v=\d+)?" media="\(device-width: (\d+)px\) and \(device-height: (\d+)px\) and \(-webkit-device-pixel-ratio: (\d)\)/g)];
ok(starts.length > 10, "launch pictures");
for (const [, f, w, h, dw, dh, d] of starts) { const s = png(f); ok(s[0] === +w && s[1] === +h && dw * d === +w && dh * d === +h, f + " fits its screen"); }
for (const [, f, w] of html.matchAll(/rel="icon" href="([^"?]+)[^"]*" type="image\/png" sizes="(\d+)x/g)) ok(png(f)[0] === +w, f + " size");
const m = JSON.parse(text("manifest.webmanifest"));
ok(m.display === "standalone" && m.icons.every((i) => fs.existsSync(path.join(root, i.src.split("?")[0]))), "manifest");
ok(/env\(safe-area-inset-top/.test(text("css/styles.css")) && /env\(safe-area-inset-bottom/.test(text("css/styles.css")), "keeps clear of the clock and the home bar");

/* ── sw.js with a pretend network ── */
(async () => {
  const on = {}, store = new Map(), base = "https://x.test/Thai-Lab/";
  const at = (r) => (r.url || (/^https:/.test(r) ? r : base + r));
  const box = { put: async (r, res) => { store.set(at(r), res); }, add: async (f) => { store.set(base + f, await net({ url: base + f })); }, match: async (f) => store.get(at(f)), keys: async () => [...store.keys()].map((url) => ({ url })), delete: async (r) => store.delete(at(r)) };
  let net = () => Promise.reject(new Error("offline")), now = 0, waits = [];
  const reply = (body) => ({ ok: true, status: 200, body, clone: () => reply(body), text: async () => body });
  const ctx = { URL, Promise, Set, Response: { error: () => "error" }, Date: { now: () => now }, setTimeout: (fn, ms) => { waits.push([ms, fn]); }, fetch: (r) => net(r),
    caches: { open: async () => box, match: async (r) => store.get(r.url || base), keys: async () => [], delete: async () => {} }, self: { registration: { scope: base }, addEventListener: (n, f) => { on[n] = f; } } };
  vm.runInNewContext(text("sw.js"), ctx);
  const get = async (p, mode = "no-cors") => { let out = null; on.fetch({ request: { url: base + p, method: "GET", mode, headers: { has: () => false } }, respondWith: (x) => { out = x; }, waitUntil: () => {} }); const r = out && Promise.resolve(out); await new Promise((d) => setImmediate(d)); for (const [, fn] of waits.splice(0)) fn(); return r; };
  net = async (r) => reply("new " + r.url.slice(base.length));
  ok((await get("", "navigate")).body === "new " && (await get("js/app.js")).body === "new js/app.js", "with a connection: the newest version");
  await new Promise((d) => setImmediate(d));
  net = () => Promise.reject(new Error("offline"));
  ok((await get("", "navigate")).body === "new " && (await get("js/app.js")).body === "new js/app.js" && (await get("js/none.js")) === "error", "without: the saved copy");
  net = () => new Promise(() => {});
  ok((await get("", "navigate")).body === "new " && (await get("js/app.js")).body === "new js/app.js", "too slow: all of it from the saved copy");
  net = async () => reply("newer");
  ok((await get("js/app.js")).body === "new js/app.js", "and not mixed with newer files half way");
  now = 40000;
  ok((await get("js/app.js")).body === "newer", "later: the newest again");
  /* A page is kept only with the files it names; then the program before it goes. */
  const settle = async () => { for (let i = 0; i < 20; i++) await new Promise((d) => setImmediate(d)); }, page = (n) => `<script src="js/all.${n}.js"></script>`;
  net = async (r) => reply(r.url === base ? page("aaa") : "program aaa");
  await get("", "navigate"); await settle();
  ok(store.get(base).body === page("aaa") && store.has(base + "js/all.aaa.js"), "the page and its program are kept together");
  net = async (r) => { if (r.url === base) return reply(page("bbb")); throw new Error("the connection went"); };
  await get("", "navigate"); await settle();
  ok(store.get(base).body === page("aaa") && store.has(base + "js/all.aaa.js"), "a page whose program did not come is not kept");
  net = async (r) => reply(r.url === base ? page("bbb") : "program bbb");
  await get("", "navigate"); await settle();
  ok(store.get(base).body === page("bbb") && store.has(base + "js/all.bbb.js") && !store.has(base + "js/all.aaa.js"), "the program before it goes");
  ok((await get("../Latin-Lab/", "navigate")) === null, "leaves the other labs alone");
  console.log(`${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
