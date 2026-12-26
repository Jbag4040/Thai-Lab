/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Shows where learners leave, and how check-ups come out: node tools/stats.js [2026-12]   (needs the worker's STATS_KEY in the environment)
 *   Windows PowerShell:  $env:STATS_KEY = "..."; node tools/stats.js */
"use strict";
const key = process.env.STATS_KEY, month = process.argv[2] || new Date().toISOString().slice(0, 7);
if (!key) { console.error("Set STATS_KEY first: the password you gave to  npx wrangler secret put STATS_KEY"); process.exit(1); }
fetch(`${process.env.THAILAB_AI || "https://thai-lab-ai.jmayo-dev.workers.dev"}/api/stats?month=${month}`, { headers: { authorization: "Bearer " + key } }).then(async (r) => {
  if (!r.ok) throw new Error(r.status === 401 ? "Wrong STATS_KEY." : r.status === 404 || r.status === 403 ? "The worker does not know STATS_KEY yet, or has not been deployed since counting was added." : "The worker answered " + r.status);
  const all = Object.entries(await r.json()), tests = all.filter(([id]) => id.includes(".test-"));
  /* Check-ups come as bare scores: words in steps of 25, the rest in steps of 5%. */
  if (tests.length) console.table(tests.sort().map(([id, c]) => { const [, course, day, part] = id.match(/^(\w+)\.test-d(\d+)-(\w+)$/) || [], each = Object.entries(c.left), n = each.reduce((a, x) => a + x[1], 0), size = part === "words" ? 25 : 5; return { course, day: Number(day), part, "check-ups": n, average: Math.round(size * each.reduce((a, [k, v]) => a + k * v, 0) / Math.max(1, n)) + (part === "words" ? " words" : "%") }; }));
  const rows = all.filter(([id]) => !id.includes(".test-")).map(([id, c]) => { const left = Object.entries(c.left).sort((a, b) => b[1] - a[1]); return { lesson: id, started: c.start, finished: c.done, "finished %": c.start ? Math.round(100 * c.done / c.start) : null, "left halfway": left.reduce((a, x) => a + x[1], 0), "mostly at step": left.length ? Number(left[0][0]) + 1 : null }; });
  if (!rows.length) return console.log("Nothing counted in " + month + ".");
  rows.sort((a, b) => b["left halfway"] - a["left halfway"] || b.started - a.started);
  console.log(`${month}: ${rows.length} lessons, the ones left most often first`); console.table(rows.slice(0, 40));
}).catch((e) => { console.error(e.message); process.exit(1); });
