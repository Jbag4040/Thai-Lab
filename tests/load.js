/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Loads the parts of the program that need no browser, in the order index.html lists them. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const SCREEN = /^js\/(scenes|guide|account|device|ai|aiviews|count|sound|voice|studio|workshop|missions|tales|checkup|exam|pad|chimes|app)\.js$/;
for (const [, f] of fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/src="(js\/[^"]+)"/g)) if (!SCREEN.test(f)) require(path.join(root, f));
