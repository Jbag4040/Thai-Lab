/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Names for the voice clips, shared by the app, tools/voice/ and tests. A clip is audio/<th or en>/<voice>/<key>.mp3,
 * where the key is a short hash of the text, so a clip can be replaced by a recording of a person
 * under the same name (tools/voice/script.csv lists every Thai text beside its file). */
(function (g) {
  "use strict";
  /* What is spoken: no spaces between words, no Latin letters or punctuation. A letter's name keeps its space. */
  const thai = (t) => /[\u0E00-\u0E7F]/.test(t);
  /* English: the first of "house / home", without notes in brackets, in small letters. */
  const cleanEn = (t) => String(t).replace(/\(.*?\)/g, "").split(" / ")[0].toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9'? ]/g, " ").replace(/\s+/g, " ").trim();
  const clean = (t) => (thai(t) ? String(t).replace(/[^\u0E00-\u0E7F ]/g, " ").replace(/\s+/g, " ").trim() : cleanEn(t));
  function key(t) {
    let a = 0x811c9dc5, b = 0x1000193;
    for (const ch of clean(t)) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ (c * 31), 0x85ebca6b) >>> 0; }
    return a.toString(36).padStart(7, "0") + (b % 46656).toString(36).padStart(3, "0");
  }
  /* English sentences take turns between a woman and a man.
   * Thai lines only a man would say are read by the male voice. "ผม" is also hair, as in หวีผม and เส้นผม. */
  const voiceOf = (t) => (!thai(t) ? (clean(t).split(" ").length > 2 && key(t).charCodeAt(9) % 2 ? "m" : "f") : /ครับ|ผม/.test(String(t).replace(/(หวี|เส้น|สระ)ผม/g, "")) ? "m" : "f"); /* no lookbehind: older iPhones cannot read it */
  /* A story in pieces short enough to follow along with. */
  function parts(text) {
    if (!thai(text)) return (String(text).match(/[^.!?]+[.!?]*["”]?/g) || []).map((x) => x.trim()).filter(Boolean);
    const out = [];
    for (const p of String(text).split(/\s+/).filter(Boolean)) {
      if (out.length && out[out.length - 1].replace(/\s/g, "").length < 12) out[out.length - 1] += " " + p; else out.push(p);
    }
    if (out.length > 1 && out[out.length - 1].length < 8) { const last = out.pop(); out[out.length - 1] += " " + last; }
    return out;
  }
  g.VoiceKey = { thai, clean, key, voiceOf, parts };
})(typeof window !== "undefined" ? window : globalThis);
