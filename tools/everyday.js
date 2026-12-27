/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* English that people write but do not say: "I am" for "I'm", "sibling" for brother or sister, "Mother" for my mom. Used by tests/ustest.js
 * for what is spoken and by tools/check-pack.js for a pack's sentences. Full forms are left to the lesson about am, is and are,
 * and to formal letters. */
"use strict";
const FULL = new Set(["I am a student", "She is very tired", "We are at home", "They are my friends"]);
const STIFF = [/(?<!\b(?:where|what|who|how|when|why|whoever|than|as|which|that|of|or|if) )\b(?:I am|(?:you|we|they) are|(?:he|she|it|that|there) is|(?:do|does|did|is|are|was|were|has|have|had|could|should|would|will) not|cannot) \w/i,
  /\bsiblings?\b/i, /(?<!^|[.?!"] )\b(Mother|Father)\b/, /\bfaithfully\b/i, /\bwhat a pity\b/i, /\btelephone\b/i];
/** The stiff words in a sentence, or null when somebody would say it. */
function stiff(text) {
  if (FULL.has(text) || /\bI am writing\b/.test(text)) return null;
  for (const re of STIFF) { const m = text.match(re); if (m) return m[0]; }
  return null;
}
module.exports = { stiff };
