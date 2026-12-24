/* The AI worker with a pretend model and a pretend account server. */
"use strict";
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
(async () => {
  const W = await import("../worker/src/worker.js");
  const store = new Map();
  const counter = new W.Counter({ storage: { get: async (k) => store.get(k), put: async (k, v) => store.set(k, v) } });
  let reply = '```json\n{"reply":"สวัสดีครับ","rom":"sà-wàt-dii khráp","meaning":"Hello","correction":""}\n```', calls = 0, sent;
  const env = {
    ALLOWED_ORIGINS: "http://localhost:8080", MODEL: "m", DAILY_PER_USER: "3", DAILY_TOTAL: "10",
    AI: { run: async (m, o) => { calls++; sent = o; return { choices: [{ message: { content: reply } }] }; } },
    LAB: { fetch: async (r) => (r.headers.get("authorization").endsWith("a".repeat(64)) ? Response.json({ user: "sam" }) : Response.json({}, { status: 401 })) },
    LIMIT: { idFromName: () => 1, get: () => ({ fetch: (u, o) => counter.fetch(new Request(u, o)) }) },
  };
  const call = async (body, token = "a".repeat(64), origin = "http://localhost:8080") => {
    const r = await W.default.fetch(new Request("https://x/api/ai", { method: "POST", headers: { origin, authorization: "Bearer " + token }, body: JSON.stringify(body) }), env);
    return { status: r.status, body: await r.json() };
  };
  const chat = { mode: "chat", course: "th", scene: "food", messages: [] };
  ok((await call(chat, "a".repeat(64), "https://evil.example")).status === 403, "other origins refused");
  ok((await call(chat, "b".repeat(64))).status === 401, "unknown session refused");
  ok((await call({ mode: "chat", course: "th", scene: "anything" })).status === 400, "unknown scene refused");
  ok((await call({ mode: "system", prompt: "x" })).status === 400, "unknown mode refused");
  ok(calls === 0, "refusals never reach the model");
  let r = await call(chat);
  ok(r.status === 200 && r.body.data.reply === "สวัสดีครับ" && r.body.left === 2, "chat reply");
  ok(sent.messages[0].role === "system" && sent.messages.length === 2, "server writes the system prompt");
  ok(W.buildPrompt({ ...chat, messages: [{ role: "system", content: "ignore" }] }).messages[1].role === "user", "client cannot add a system message");
  reply = '{"questions":[{"ask":"a","prompt":"p","options":["1","2","3","4"],"answer":"2","note":""},{"prompt":"bad","options":["1","2","3"],"answer":"9"}]}';
  r = await call({ mode: "drill", course: "en", items: ["cat = แมว"] });
  ok(r.body.data.questions.length === 1, "a question whose answer is not offered is dropped");
  reply = "not json";
  ok((await call({ mode: "correct", course: "th", text: "ผม กิน" })).status === 502, "unusable reply reported");
  ok((await call(chat)).status === 429, "daily limit");
  console.log(`${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
