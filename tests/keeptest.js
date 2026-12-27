/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Progress is stored under the name of each word, letter and sentence. Rewording must never change a name: every name in
 * tests/kept.txt (made short) must still exist. After adding content: node tests/keeptest.js --save */
"use strict";
const fs = require("fs"), path = require("path"), file = path.join(__dirname, "kept.txt");
require("./load.js");
const { PATH } = globalThis, short = (id) => require("crypto").createHash("sha1").update(id).digest("hex").slice(0, 8);
const now = new Set([...PATH.items.keys()].map(short)), kept = fs.existsSync(file) ? fs.readFileSync(file, "utf8").match(/\w{8}/g) || [] : [];
const gone = kept.filter((k) => !now.has(k)), added = [...now].filter((k) => !kept.includes(k));
if (gone.length) console.log(`FAIL ${gone.length} names are gone, and with them the learners' progress. Give the item its old name back (as "dad;father" in js/data/reading.js).`);
else if (process.argv.includes("--save")) fs.writeFileSync(file, [...now].sort().join("").replace(/.{120}/g, "$&\n") + "\n");
else if (added.length) console.log(`note: ${added.length} new names; keep them with node tests/keeptest.js --save`);
console.log(`${kept.length} names kept, ${gone.length} failures`);
process.exit(gone.length ? 1 : 0);
