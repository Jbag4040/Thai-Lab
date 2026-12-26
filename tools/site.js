/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Puts together what is published:  node tools/site.js [folder, _site if none is named]
 * Only what the app needs goes out: no tests, tools, notes or server code. The scripts index.html lists become one file,
 * in the same order, so that a first visit asks for one file and not sixty, and a phone can never have half of an old
 * version and half of a new one. Its name changes whenever anything in it does. Working on the program needs none of
 * this: `npm start` serves the files as they are. .github/workflows/pages.yml runs it after every push. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto"), ROOT = path.join(__dirname, "..");
const WHOLE = ["css", "fonts", "splash", "audio", "workbooks", "js/vendor"], ONE = ["manifest.webmanifest", "sw.js", "LICENSE"];
const SCRIPT = /[ \t]*<script src="(js\/[^"]+)"><\/script>\r?\n/g;

/** Write the site to `out`. `skip`: folders to leave out, for a quick test. */
function make(out, skip = []) {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), files = [...html.matchAll(SCRIPT)].map((m) => m[1]);
  if (files.length < 20 || (html.match(/<script/g) || []).length !== files.length) throw new Error("index.html: a script tag this tool does not know");
  const all = files.map((f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^\/\* Thai Lab ©.*\*\/\r?\n/, "")).join(";\n");
  const name = `js/all.${crypto.createHash("sha256").update(all).digest("hex").slice(0, 10)}.js`;
  fs.mkdirSync(path.join(out, "js"), { recursive: true });
  fs.writeFileSync(path.join(out, name), "/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n" + all);
  let first = true;
  const page = html.replace(SCRIPT, () => (first ? ((first = false), `  <script src="${name}"></script>\n`) : ""));
  fs.writeFileSync(path.join(out, "index.html"), page);
  for (const d of WHOLE) if (!skip.includes(d)) fs.cpSync(path.join(ROOT, d), path.join(out, d), { recursive: true });
  for (const f of ONE) fs.copyFileSync(path.join(ROOT, f), path.join(out, f));
  /* Icons: only the ones something asks for. */
  const asked = new Set([...(page + fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8")).matchAll(/icons\/[\w.-]+/g)].map((m) => m[0]));
  fs.mkdirSync(path.join(out, "icons"), { recursive: true });
  for (const f of asked) fs.copyFileSync(path.join(ROOT, f), path.join(out, f));
  for (const [, f] of page.matchAll(/(?:src|href)="((?:js|css|fonts|icons|splash)\/[^"?]+)/g)) if (!skip.includes(f.split("/")[0]) && !fs.existsSync(path.join(out, f))) throw new Error("missing: " + f);
  return { name, files };
}
module.exports = { make };
if (require.main === module) { const out = path.resolve(process.argv[2] || "_site"), { name, files } = make(out); console.log(`${out}: ${files.length} scripts in ${name}`); }
