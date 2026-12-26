/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Local preview server, using only Node. Listens on this computer only. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const port = Number(process.env.PORT) || 8080; /* sign-in only works on 8080 */

http.createServer((req, res) => {
  let file;
  try { file = path.join(root, decodeURIComponent(req.url.split("?")[0])); } catch (e) { res.writeHead(400).end(); return; }
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  if (file === root || file === root + path.sep) file = path.join(root, "index.html");
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, { "Content-Type": (types[path.extname(file)] || "application/octet-stream") + (/^\.(html|js|css|json|svg|webmanifest)$/.test(path.extname(file)) ? "; charset=utf-8" : ""), "Cache-Control": "no-store" }).end(data);
  });
}).listen(port, "localhost", () => console.log(`Thai Lab is at http://localhost:${port}  (Ctrl+C to stop)`));
