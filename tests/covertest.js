/* What the exams ask for is taught before them: the words of every exam, in both courses, and every kind of task.
 * Run: node tests/covertest.js   (node tests/covertest.js 1 prints what is not taught)
 * Names of people and places are left out: the exam explains them, as a real one does. */
"use strict";
require("./load.js");
const { PATH, Exams, DICT } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };
const LEAST = { th: { A1: 0.97, A2: 0.97, B1: 0.97, B2: 0.97 }, en: { A1: 0.98, A2: 0.98, B1: 0.98, B2: 0.98 } };
const NAMES = {
  th: "เบนจามิน เบน แคนาดา ลีโอ ลีนา ลี แซม มีนา แนน แอนน์ แอน พิม พอล ทอม จิม แม็กซ์ โจ แพท เอ็มม่า นลิน ทีน่า นิดา อร กัญญา ตะวัน อารยา ประสิทธิ์ ไบรอัน บิล เจน วิน มะลิ โอ๊ต ไดอาน่า สมชัย ดาว โรบิน ใจ ปอง ชัย แต้วแล้ว".split(" "),
  en: "m p caf mr mrs dr nina lena tina sam dao ben fah mina leo nan anna lin ann joy lek tom paul jim pim max pat nok som mek khon kaen robin fon kai drew mali oat jane pong angel nida orn kanya tawan pitta prasit araya brian chai diana somchai dee spanish european canada germany".split(" "),
};
const IRREGULAR = Object.fromEntries("went:go gone:go ate:eat eaten:eat bought:buy came:come did:do done:do saw:see seen:see took:take taken:take gave:give given:give made:make knew:know known:know thought:think told:tell said:say got:get found:find left:leave felt:feel kept:keep met:meet paid:pay ran:run sat:sit sold:sell sent:send slept:sleep spoke:speak spoken:speak stood:stand taught:teach wore:wear worn:wear written:write wrote:write began:begin brought:bring built:build caught:catch chose:choose chosen:choose drank:drink drove:drive fell:fall fallen:fall forgot:forget forgotten:forget grew:grow grown:grow heard:hear held:hold lost:lose meant:mean rode:ride rang:ring sang:sing swam:swim spent:spend understood:understand woke:wake won:win shown:show children:child men:man women:woman people:person feet:foot teeth:tooth better:good best:good worse:bad worst:bad more:many most:many has:have had:have was:be were:be is:be are:be am:be been:be being:be broke:break broken:break lent:lend led:lead lay:lie wives:wife does:do having:have".split(" ").map((x) => x.split(":")));
/** A word and what it can come from: "stopped" from "stop", "easier" from "easy". */
function forms(w) {
  w = w.toLowerCase().replace(/’/g, "'").replace(/('s|s'|'|n't|'ll|'re|'ve|'d|'m)$/, "");
  const r = new Set([w, IRREGULAR[w] || w]);
  for (const [a, b] of [["ies", "y"], ["es", ""], ["s", ""], ["ied", "y"], ["ed", ""], ["ed", "e"], ["ing", ""], ["ing", "e"], ["er", ""], ["er", "e"], ["est", ""], ["est", "e"], ["ier", "y"], ["iest", "y"], ["ly", ""], ["ily", "y"]])
    if (w.endsWith(a) && w.length > a.length + 1) { const s = w.slice(0, -a.length) + b; r.add(s); if (s.length > 3 && s.at(-1) === s.at(-2)) r.add(s.slice(0, -1)); }
  return r;
}
/** The most letters of a Thai text that known words can cover, each word starting and ending where a syllable may. */
function cover(t, known, long) {
  const len = t.length, best = new Array(len + 1).fill(0), from = new Array(len + 1).fill(null), edge = (i) => i === len || !/[ะ-ฺๅ็-๎]/.test(t[i]);
  for (let i = 1; i <= len; i++) {
    best[i] = best[i - 1]; from[i] = i - 1;
    if (edge(i)) for (let k = Math.max(0, i - long); k < i; k++) if (edge(k) && best[k] + i - k > best[i] && known.has(t.slice(k, i))) { best[i] = best[k] + i - k; from[i] = k; }
  }
  const left = []; for (let i = len; i > 0; i = from[i]) if (from[i] === i - 1 && best[i] === best[i - 1]) left.unshift([i - 1, t[i - 1]]);
  return [best[len], left.reduce((a, [i, c]) => { if (a.length && a.at(-1)[0] + a.at(-1)[1].length === i) a.at(-1)[1] += c; else a.push([i, c]); return a; }, []).map((x) => x[1])];
}
const textsOf = (e) => e.papers.flatMap((p) => p.parts.flatMap((part) => [part.title, ...part.text, ...part.bank, ...part.rec, ...part.qs.flatMap((q) => [q.q, ...q.text, ...q.opts, ...q.rec, ...q.points, ...q.tasks, q.model])])).filter(Boolean).map((x) => x.t);
for (const side of Exams.SIDES) {
  const words = new Set(NAMES[side]), met = new Set(NAMES[side]), before = new Map(), kinds = new Map(); let long = 0;
  /* Everything on the path up to the checkpoint of a level. */
  for (const s of PATH[side]) for (const l of s.lessons) {
    if (l.kind === "train") kinds.set(l.level, [...(kinds.get(l.level) || []), l.paper]);
    for (const it of l.items) {
      if (it.kind === "word") { const w = DICT.WORDS.get(it.key); if (side === "th") words.add(w.th); else for (const x of w.en.replace(/\(.*?\)/g, "").match(/[A-Za-z'’]+/g) || []) for (const f of forms(x)) met.add(f); }
      else if (it.kind === "sent" && side === "en") for (const x of it.text.match(/[A-Za-z'’]+/g) || []) for (const f of forms(x)) met.add(f);
    }
    if (l.kind === "checkpoint") before.set(l.level, side === "th" ? new Set(words) : new Set(met));
  }
  for (const w of words) long = Math.max(long, w.length);
  for (const level of Exams.LEVELS) {
    const e = Exams.get(side, level), known = before.get(level), at = `${side} ${level}`, missing = new Map(); let all = 0, got = 0;
    ok(known, at + " comes after its lessons"); if (!known) continue;
    const miss = (w) => missing.set(w, (missing.get(w) || 0) + 1);
    for (const t of textsOf(e)) if (side === "th") for (const run of t.match(/[ก-๎]+/g) || []) { const [c, left] = cover(run.replace(/ๆ/g, ""), known, long); all += run.replace(/ๆ/g, "").length; got += c; left.forEach(miss); }
      else for (const w of t.match(/[A-Za-z][A-Za-z'’]*/g) || []) { all++; if ([...forms(w)].some((f) => known.has(f))) got++; else miss(w.toLowerCase()); }
    ok(got / all >= LEAST[side][level], `${at}: the lessons teach ${(100 * got / all).toFixed(1)}% of the exam, not ${100 * LEAST[side][level]}%`);
    if (process.argv[2]) console.log(at, (100 * got / all).toFixed(1) + "%", [...missing].sort((a, b) => b[1] - a[1]).map(([w, c]) => w + (c > 1 ? c : "")).join(" "));
    /* The training before the exam has every kind of task in it. */
    const tr = Exams.training(side, level), seen = new Set(tr.papers.flatMap((p) => p.parts.map((x) => x.skill + " " + x.type)));
    for (const p of e.papers) for (const x of p.parts) ok(seen.has(x.skill + " " + x.type), `${at}: no training for ${x.skill} ${x.type}`);
    for (const p of tr.papers) ok((kinds.get(level) || []).includes(p.id), `${at}: training ${p.id} is on the path`);
    /* It practices the task, not the answers: no line of it is a line of the exam (the examiner's questions are always the same). */
    const lines = new Set(textsOf(e).filter((t) => t.length > 25)); for (const p of tr.papers) for (const t of textsOf({ papers: [{ parts: p.parts.filter((x) => x.skill !== "s") }] })) ok(!lines.has(t), `${at}: training gives away "${t}"`);
  }
}
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
