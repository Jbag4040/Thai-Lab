/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The English here is American: spelling, vocabulary, flag and letter names. Fails if a British form slips in. */
"use strict";
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const p = dir + "/" + e.name;
    if (e.isDirectory()) { if (e.name !== "vendor") walk(p); } else if (/\.js$/.test(e.name)) files.push(p);
  }
})("js");
files.push("worker/src/worker.js", "index.html");
const BRITISH = [
  /\u{1F1EC}\u{1F1E7}/u, /en-GB/, /\b(colour|favour|flavour|neighbour|behaviour|honour|humour)/i, /\b(centre|metre|litre|theatre|programme|cheque|grey|mould|pyjamas|jewellery|tyre)s?\b/i,
  /\b(practise|practising|travell(ing|ed|er)|cancell(ing|ed)|learnt|spelt|whilst|maths)\b/i, /(?<![;-])\bmum\b/i, /* not the romanized มุม */ /(roman|recogn|organ|real|apolog|memor|special)is(e|ed|es|ing|ation)\b/i, /analys(e|ed|er|ing)\b/i,
  /\b(trousers|pupils?|lorry|petrol|pavement|rubbish|autumn|fortnight|postcode|aeroplane|football|cinema|queueing)\b/i, /\bthe lift\b/i, /\bshall (we|I)\b/i, /แซด\|/,
];
let checks = 0, fails = 0;
for (const f of files) fs.readFileSync(path.join(root, f), "utf8").split("\n").forEach((line, i) => {
  if (/"practise"/.test(line) && f === "js/app.js") line = line.replace(/"practise"/g, ""); /* the old address of the Practice tab still works */
  line = line.replace(/createAnalyser/g, ""); /* the browser's own name for it */
  for (const re of BRITISH) { checks++; const m = line.match(re); if (m) { fails++; console.log(`FAIL ${f}:${i + 1} "${m[0]}"`); } }
});
/* What is said aloud is what people say: "I'm", not "I am"; "my brother", not "my sibling"; "my mom", not "Mother". The rule is
 * tools/everyday.js. */
const spoken = require("child_process").execFileSync(process.execPath, [path.join(root, "tools/voice/list-en.js")], { encoding: "utf8", maxBuffer: 1 << 26 }).trim().split("\n").map((l) => JSON.parse(l).t);
const { stiff } = require("../tools/everyday.js");
for (const t of spoken) { checks++; const m = stiff(t); if (m) { fails++; console.log(`FAIL nobody says "${m}": ${t}`); } }
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
