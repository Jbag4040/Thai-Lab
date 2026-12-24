/* The photo downloader against a pretend Wikimedia, and the drawn scenes. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path");
const { main, pick } = require("../tools/fetch-photos.js");
require("../js/scenes.js");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
const info = (license, extra) => [{ mime: "image/jpeg", width: 2000, thumburl: "https://img/x.jpg", descriptionurl: "https://page", extmetadata: { LicenseShortName: { value: license }, Artist: { value: "<a>Somchai</a>" } }, ...extra }];
(async () => {
  const got = pick({ 1: { title: "File:A temple.jpg", imageinfo: info("CC BY-SA 4.0") }, 2: { title: "File:Map of Thailand.jpg", imageinfo: info("CC0") },
    3: { title: "File:B.jpg", imageinfo: info("All rights reserved") }, 4: { title: "File:C.jpg", imageinfo: info("CC BY-NC 2.0") }, 5: { title: "File:D.jpg", imageinfo: info("CC0", { width: 300 }) } }, new Set());
  ok(got.length === 1 && got[0].artist === "Somchai", "only open-licence, large, non-map photos are kept");

  const root = fs.mkdtempSync(path.join(os.tmpdir(), "thai-"));
  fs.mkdirSync(path.join(root, "js", "data"), { recursive: true });
  let n = 0;
  global.fetch = async (url) => ({ ok: true, json: async () => ({ query: { pages: { 1: { title: `File:${++n}.jpg`, imageinfo: info("CC0") } } } }), arrayBuffer: async () => new ArrayBuffer(4) });
  const log = console.log; console.log = () => {};
  const first = await main(root, [], 5, 0);
  const second = await main(root, ["--drop", "2"], 5, 0);
  console.log = log;
  ok(first.length === 5 && fs.readdirSync(path.join(root, "img", "photos")).filter((f) => f.endsWith(".jpg")).length === 5, "downloads the number asked for");
  ok(second.length === 5 && !second.some((p) => p.title === first[1].title), "a dropped photo is replaced");

  const art = new Set();
  for (let i = 0; i < 300; i++) art.add(globalThis.Scenes.art(i));
  ok(art.size === 300 && ![...art].some((s) => /NaN|undefined/.test(s)), "every slot has its own drawn scene");
  console.log(`${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
