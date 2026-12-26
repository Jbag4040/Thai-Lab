/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Talks to the AI worker in worker/. Needs a signed-in Lab account. */
(function (g) {
  "use strict";
  const BASE = g.THAILAB_AI || "https://thai-lab-ai.jmayo-dev.workers.dev";
  const token = () => { try { const s = JSON.parse(localStorage.getItem("linuxlab-session") || "null"); return s && /^[0-9a-f]{64}$/.test(s.token) ? s.token : null; } catch (e) { return null; } };
  async function ask(body) {
    const t = token();
    if (!t) throw new Error("session");
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), body.mode === "mark" ? 75000 : 40000);
    let res, out;
    try {
      res = await fetch(BASE + "/api/ai", { method: "POST", signal: ctrl.signal, headers: { "content-type": "application/json", authorization: "Bearer " + t }, body: JSON.stringify(body) });
      out = await res.json();
    } catch (e) { throw new Error("offline"); } finally { clearTimeout(timer); }
    if (!res.ok) throw new Error(out.error || "server");
    return out.data;
  }
  g.LabAI = { base: BASE, ready: () => !!token(), ask };
})(window);
