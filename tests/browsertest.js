/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Opens the finished site in a real Chrome and looks at it as a learner would: does every page show something, can its text be
 * read, does it fit the screen. The other tests cannot see any of that. Uses the Chrome or Edge that is installed and
 * nothing else; without one it says so and passes, except on GitHub, where it must run.
 *   node tests/browsertest.js          CHROME=/path/to/chrome node tests/browsertest.js */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http"), { spawn } = require("child_process"), root = path.join(__dirname, "..");
const env = process.env, FOUND = [env.CHROME, "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ...[env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].filter(Boolean).flatMap((d) => [path.join(d, "Google/Chrome/Application/chrome.exe"), path.join(d, "Microsoft/Edge/Application/msedge.exe")])].find((f) => f && fs.existsSync(f));
if (!FOUND || typeof WebSocket === "undefined") {
  const why = FOUND ? "Node 22 or newer is needed" : "no Chrome or Edge found";
  console.log(`browser test ${env.CI ? "FAILED" : "skipped"}: ${why}`); process.exit(env.CI ? 1 : 0);
}
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 40) console.log("FAIL " + m); } return c; };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "thailab-")), site = path.join(tmp, "site");
require("../tools/site.js").make(site, ["audio", "workbooks"]);

/* In the page: what a person would notice. */
const LOOK = `(() => {
  const out = [], app = document.querySelector("#app"), text = app.innerText.trim();
  if (text.length < 40) out.push("is blank");
  const hole = app.textContent.match(/.{0,30}(undefined|NaN|\\[object|\\bnull\\b).{0,20}/); if (hole) out.push("has a hole: " + hole[0]);
  const wide = document.documentElement.scrollWidth - innerWidth; if (wide > 0) out.push("is " + wide + " px too wide");
  if (!document.querySelector("h1,h2,h3,[role=heading]")) out.push("has no heading");
  for (const a of document.querySelectorAll("summary a, summary button, button a, a button")) out.push("a control inside another: " + a.textContent);
  const rgb = (s) => { const m = s.match(/[\\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const over = (t, b) => ({ r: t.r * t.a + b.r * (1 - t.a), g: t.g * t.a + b.g * (1 - t.a), b: t.b * t.a + b.b * (1 - t.a), a: 1 });
  const seen = new Set(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement, say = walk.currentNode.data.trim();
    if (!say || seen.has(el) || !/[\\p{L}\\p{N}]/u.test(say) || el.closest("svg, script, style, .hero, .banner, :disabled, [aria-hidden=true]") || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    seen.add(el);
    const layers = []; let faded = false, picture = false;
    for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (+s.opacity < 1) faded = true; if (s.backgroundImage !== "none") picture = true; const c = rgb(s.backgroundColor); if (c.a > 0) { layers.push(c); if (c.a === 1) break; } }
    if (faded || picture || !layers.length || layers[layers.length - 1].a < 1) continue;
    const back = layers.reverse().reduce((b, c) => over(c, b)), front = over(rgb(getComputedStyle(el).color), back), [a, b] = [lum(front), lum(back)].sort((x, y) => y - x), ratio = (a + 0.05) / (b + 0.05);
    if (ratio < 4.4) out.push("cannot be read (" + ratio.toFixed(1) + " to 1): " + say.slice(0, 40));
  }
  return out.slice(0, 4);
})()`;

(async () => {
  const server = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(e ? "" : d); }); });
  await new Promise((go) => server.listen(0, "127.0.0.1", go));
  const home = `http://127.0.0.1:${server.address().port}/`;
  const chrome = spawn(FOUND, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${path.join(tmp, "profile")}`, "--no-first-run", "--disable-gpu", "--mute-audio", ...(env.CI || (process.getuid && process.getuid() === 0) ? ["--no-sandbox"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const done = (code) => { chrome.kill(); server.close(); setTimeout(() => { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* Windows may still hold it */ } process.exit(code); }, 300); };
  setTimeout(() => { console.log("FAIL the browser test took more than 15 minutes"); done(1); }, 900000).unref();
  const port = await new Promise((go, no) => { let s = ""; chrome.stderr.on("data", (d) => { s += d; const m = s.match(/ws:\/\/[^:]+:(\d+)/); if (m) go(m[1]); }); chrome.on("exit", () => no(new Error("Chrome did not start: " + s.slice(0, 300)))); });
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map(); let n = 0, errors = [];
  await new Promise((go) => { ws.onopen = go; });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { const [go, no] = waiting.get(m.id); waiting.delete(m.id); return m.error ? no(new Error(m.error.message)) : go(m.result); } if (m.method === "Runtime.exceptionThrown") errors.push((m.params.exceptionDetails.exception || {}).description || m.params.exceptionDetails.text); if (m.method === "Page.javascriptDialogOpening") send("Page.handleJavaScriptDialog", { accept: true }); };
  const send = (method, params = {}) => new Promise((go, no) => { waiting.set(++n, [go, no]); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async (code) => { const r = await send("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
  const wait = (ms) => new Promise((go) => setTimeout(go, ms));
  const until = async (code, ms = 6000) => { for (const end = Date.now() + ms; Date.now() < end; await wait(20)) if (await run(code).catch(() => false)) return true; return false; };
  const size = (w, h = 844) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
  const load = async () => { await run("window.old = 1"); await send("Page.reload"); await until("!window.old && document.readyState === 'complete' && !!window.PATH"); await run("window.LabAccount.pull = async () => null; Voice.speak = async () => true"); };
  /* Progress up to section `k` of the path, as if learned three weeks ago. The page is left first: some save as they close. */
  const learned = async (course, k, more = "{}") => { await run(`location.hash = "#/zz"`); await wait(60); await run(`(() => { localStorage.clear(); localStorage["thailab.course"] = JSON.stringify("${course}"); const best = {}; PATH.${course}.filter((s) => !s.abc).slice(0, ${k}).forEach((s) => s.lessons.forEach((l) => { best["${course}." + l.id] = { pct: 90, at: Date.now() - 18e8 }; })); localStorage["thailab.p.guest"] = JSON.stringify(Object.assign({ xp: 300, streak: 2, best, mem: {}, log: {}, settings: { rom: true, fx: false, goal: 40, name: "Sam" }, daily: {} }, ${more})); })()`); };
  const go = async (x) => { await run(`location.hash = "#/zz"`); await wait(30); await run(`location.hash = "#/" + ${JSON.stringify(x)}`); await wait(110); };
  const look = async (where) => { for (const p of await run(LOOK)) ok(false, `${where} ${p}`); ok(!errors.length, `${where}: ${(errors[0] || "").slice(0, 200)}`); errors = []; };
  await send("Page.enable"); await send("Runtime.enable"); await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await size(390); await send("Page.navigate", { url: home }); await until("!!window.PATH");
  await wait(200); await look("the first screen");

  const EVERY = ["", "goal", "practice", "words", "letters", "chart", "me", "ai", "progress", "talks", "talks/food.0", "hear/food.0", "listen", "phrases", "read", "speak", "check", "record", "sound", "tale", "tale/2", "speed", "test", "place", "exam", "write", "write/s1", "write/test/s1", "write/free", "write/own", "sheets", "sheets/trace", "drills", "cert/A1", "cert/none", "lesson/food-w0", "lesson/food-s0", "lesson/food-talk", "lesson/st-family", "nothing-here"];
  for (const course of await run("Langs.ids()")) { /* a new language is looked at as soon as it is there */
    const certs = `{ certs: { "${course}.A1": { pct: 92, at: 1 }, "${course}.A2": { pct: 92, at: 1 }, "${course}.B1": { pct: 92, at: 1 }, "${course}.B2": { pct: 92, at: 1 } } }`;
    await learned(course, 9, certs); await load();
    const drills = await run(`Object.keys(DRILLS.${course} || {}).length ? (location.hash = "#/drills", new Promise((r) => setTimeout(() => r([...document.querySelectorAll('a[href^="#/drills/"]')].map((a) => a.getAttribute("href").slice(2))), 150))) : []`);
    const papers = await run(`Exams.levels("${course}").flatMap((v) => Exams.get("${course}", v).papers.map((p) => [v, p.id, p.parts.length]))`), trains = await run(`PATH.${course}.flatMap((s) => s.lessons).filter((l) => l.kind === "train").map((l) => "lesson/" + l.id)`);
    for (const width of [1280, 390, 320]) {
      await size(width); await learned(course, 9, certs); await load(); /* an exam goes on where it was left */
      for (const p of [...EVERY, ...(width === 320 ? [] : drills), `word/${encodeURIComponent("น้อง")}`]) { await go(p); await look(`${course} ${width} #/${p}`); }
      if (width === 320) continue;
      for (const p of trains) { await go(p); await look(`${course} ${width} #/${p}`); }
      /* Exams: every part of every paper, then handed in. */
      for (const [v, id, parts] of papers) {
        await go(`exam/${v}`); await look(`${course} ${width} exam ${v}`); await go(`exam/${v}/${id}`); await look(`${course} ${width} exam ${v} ${id}`);
        if (id === "S") continue;
        const pick = async (i) => { await run(`(document.querySelector(".exopts button, .exletters button") || { click() {} }).click()`); await wait(20); await look(`${course} ${width} exam ${v} ${id} part ${i}, one answer chosen`); };
        await pick(1);
        for (let i = 2; i <= parts; i++) { if (!(await run(`!!document.querySelector(".exfoot .main")`))) { ok(false, `${course} ${width} exam ${v} ${id} part ${i}: no way on: ` + await run(`document.querySelector("#app").innerText.slice(0, 200)`)); break; } await run(`document.querySelector(".exfoot .main").click()`); await wait(40); await look(`${course} ${width} exam ${v} ${id} part ${i}`); await pick(i); }
        if (width === 390) { await run(`document.querySelector(".exfoot .main").click()`); await wait(150); ok(await run(`!!document.querySelector(".exscores, .exwrites")`), `${course} exam ${v} ${id}: handing in shows the marks`); await run(`document.querySelectorAll("details").forEach((d) => { d.open = true; })`); await look(`${course} exam ${v} ${id} handed in`); }
      }
    }
    await size(390);
    /* A certificate is one page, on Letter and on A4, whatever the level. */
    for (const v of ["A1", "A2", "B1", "B2"]) for (const [w, h, name] of [[8.5, 11, "Letter"], [8.27, 11.69, "A4"]]) { await go("cert/" + v); const pdf = Buffer.from((await send("Page.printToPDF", { paperWidth: w, paperHeight: h, printBackground: true })).data, "base64").toString("latin1"); ok((pdf.match(/\/Type\s*\/Page\b/g) || []).length === 1, `${course} certificate ${v} fits one ${name} page`); }
    await go("sheets/trace"); { const pdf = Buffer.from((await send("Page.printToPDF", { preferCSSPageSize: true })).data, "base64").toString("latin1"); ok((pdf.match(/\/Type\s*\/Page\b/g) || []).length === await run(`document.querySelectorAll(".papers .paper").length`), `${course} writing sheets print one to a page`); }
    /* A wrong sentence typed, then the right one from tiles: the tiles count. */
    await run(`(() => { const make = Quiz.lesson; Quiz.lesson = (...a) => (window.asked = make(...a).filter((q) => q.type === "build" && !q.recall && q.words.length > 2).slice(0, 1)); })()`);
    let tried = false;
    for (const l of ["looks-s1", "looks-s0", "food-s1", "food-s0", "home-s1"]) {
      await go("lesson/" + l); for (let i = 0; i < 3 && !(await run(`!!document.querySelector(".bank")`)); i++) { await run(`(document.querySelector(".foot .main") || { click() {} }).click()`); await wait(60); }
      if (!(await run(`!!document.querySelector(".bank") && !!window.asked.length`))) continue;
      tried = true;
      const verdict = await run(`(async () => { const $ = (s) => [...document.querySelectorAll(s)], wait = (ms) => new Promise((r) => setTimeout(r, ms)), q = asked[0]; $(".stage input")[0].value = "zzz"; $(".foot .main").pop().click(); await wait(50); if (!$(".hintbox").length) return "no hint"; for (const w of q.words) $(".bank .tile").find((b, i) => q.tiles[i] === w && !b.classList.contains("used")).click(), await wait(5); $(".foot .main").pop().click(); await wait(50); return ($(".sheet")[0] || {}).className || "no verdict"; })()`);
      ok(/right/.test(verdict), `${course}: a sentence put right with tiles after typing is marked right (${verdict})`); break;
    }
    ok(tried, `${course}: found a sentence to build`);
    /* The first page, at the start of every section of the path. */
    const all = await run(`PATH.${course}.filter((s) => !s.abc).length`); errors = [];
    for (let k = 0; k <= all; k++) { await learned(course, k); await load(); await wait(40); const has = await run(`document.querySelector("#app").innerText.length`); ok(has > 900, `${course}: the first page shows at section ${k + 1} (${has} letters)`); ok(!errors.length, `${course} first page at section ${k + 1}: ${(errors[0] || "").slice(0, 160)}`); errors = []; }
  }
  console.log(`${checks} checks in ${FOUND.split(/[\\/]/).pop()}, ${fails} failures`);
  done(fails ? 1 : 0);
})().catch((e) => { console.log("FAIL " + (e.stack || e)); process.exit(1); });
