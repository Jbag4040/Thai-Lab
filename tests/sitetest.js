/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What is published holds the whole program and nothing else (tools/site.js). */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), vm = require("vm"), { make } = require("../tools/site.js");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
const out = fs.mkdtempSync(path.join(os.tmpdir(), "thailab-")), { name, files } = make(out, ["audio", "splash"]);
const all = fs.readFileSync(path.join(out, name), "utf8"), page = fs.readFileSync(path.join(out, "index.html"), "utf8"), list = fs.readdirSync(out).sort();
ok(list.join() === "LICENSE,css,fonts,icons,index.html,js,manifest.webmanifest,sw.js,workbooks", "only the app: " + list);
ok(!fs.existsSync(path.join(out, "icons/source.jpg")), "the original picture stays at home");
ok((page.match(/<script/g) || []).length === 1 && page.includes(`<script src="${name}">`), "one script");
for (const f of files) ok(all.includes(fs.readFileSync(path.join(__dirname, "..", f), "utf8").replace(/^\/\* Thai Lab ©.*\*\/\r?\n/, "").trim().slice(-400)), f + " is in it");
try { new vm.Script(all); ok(true); } catch (e) { ok(false, "the script can be read: " + e.message); }
ok(make(out, ["audio", "splash"]).name === name, "the same program has the same name");
ok(fs.readFileSync(path.join(__dirname, "../.github/workflows/pages.yml"), "utf8").includes("node tools/site.js _site"), "the workflow publishes this");
fs.rmSync(out, { recursive: true });
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
