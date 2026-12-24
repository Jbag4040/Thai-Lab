/* A background for every lesson and page: a downloaded photo when there is one (js/data/photos.js),
 * otherwise a Thai scene drawn here, different for every number. */
(function (g) {
  "use strict";
  const rnd = (seed) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const SKIES = [["#ffd59e", "#ff8a65"], ["#aee1f9", "#e8f7ff"], ["#2b2d5c", "#b5527a"], ["#ffe6a7", "#8fd3c8"], ["#f7b2c4", "#fde7b0"], ["#7ec8e3", "#d7f3e3"]];
  const f = (n) => Math.round(n);
  const chedi = (x, y, s, c) => `<path fill="${c}" d="M${x - 60 * s} ${y}h${120 * s}l${-18 * s} ${-26 * s}h${-12 * s}c0 ${-50 * s} ${-18 * s} ${-60 * s} ${-24 * s} ${-70 * s}l${-6 * s} ${-90 * s}l${-6 * s} ${90 * s}c${-6 * s} ${10 * s} ${-24 * s} ${20 * s} ${-24 * s} ${70 * s}h${-12 * s}z"/>`;
  const temple = (x, y, s, c) => [0, 1, 2].map((i) => `<path fill="${c}" d="M${x - (90 - i * 22) * s} ${y - i * 34 * s}q${(90 - i * 22) * s} ${-14 * s} ${(90 - i * 22) * s} ${-62 * s}q0 ${48 * s} ${(90 - i * 22) * s} ${62 * s}z"/>`).join("") + `<rect fill="${c}" x="${x - 60 * s}" y="${y}" width="${120 * s}" height="${50 * s}"/>`;
  const palm = (x, y, s, c) => `<g stroke="${c}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"><path d="M${x} ${y}q${8 * s} ${-70 * s} ${-4 * s} ${-130 * s}"/>${[[-60, 8], [-46, -28], [0, -44], [46, -26], [60, 12]].map(([dx, dy]) => `<path d="M${x - 4 * s} ${y - 130 * s}q${(dx / 2) * s} ${(dy - 18) * s} ${dx * s} ${(dy + 16) * s}"/>`).join("")}</g>`;
  const boat = (x, y, s, c) => `<path fill="${c}" d="M${x - 90 * s} ${y - 18 * s}q${10 * s} ${28 * s} ${50 * s} ${26 * s}h${70 * s}q${40 * s} 0 ${66 * s} ${-48 * s}q${-30 * s} ${26 * s} ${-70 * s} ${22 * s}z"/><rect fill="#e5484d" x="${x + 92 * s}" y="${y - 52 * s}" width="${5 * s}" height="${16 * s}"/>`;
  const lantern = (x, y, s) => `<ellipse fill="#ffb347" cx="${x}" cy="${y}" rx="${9 * s}" ry="${13 * s}" opacity=".9"/><rect fill="#c2410c" x="${x - 5 * s}" y="${y + 11 * s}" width="${10 * s}" height="${4 * s}"/>`;

  function art(n) {
    const r = rnd(7 + (n + 1) * 7919), W = 600, H = 900, [top, low] = SKIES[n % SKIES.length];
    const hill = (y, c) => { let d = `M0 ${H}L0 ${f(y)}`; for (let x = 0; x <= W; x += 150) d += `Q${x + 75} ${f(y - 40 - r() * 130)} ${x + 150} ${f(y - r() * 40)}`; return `<path fill="${c}" d="${d}L${W} ${H}Z"/>`; };
    let out = `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s)"/>`;
    out += `<circle cx="${f(80 + r() * 440)}" cy="${f(120 + r() * 200)}" r="${f(35 + r() * 30)}" fill="#fff6d5" opacity=".9"/>`;
    out += hill(600, "#5b8f8a") + hill(680, "#3f7a63");
    const x = f(150 + r() * 300), s = 0.9 + r() * 0.6;
    out += n % 3 === 0 ? temple(x, 690, s, "#7a3b2e") : n % 3 === 1 ? chedi(x, 720, s * 1.2, "#c98a16") : chedi(x - 80, 720, s * 0.7, "#8a5a2b") + temple(x + 60, 700, s * 0.8, "#6d2f4a");
    out += `<rect y="735" width="${W}" height="165" fill="${n % 2 ? "#2f7f95" : "#3d6f8f"}"/>`;
    for (let i = 0; i < 7; i++) out += `<rect x="${f(r() * 520)}" y="${f(750 + r() * 130)}" width="${f(30 + r() * 70)}" height="3" fill="#fff" opacity=".35"/>`;
    if (r() > 0.35) out += boat(f(150 + r() * 300), f(800 + r() * 50), 0.8 + r() * 0.5, "#4a2c1d");
    out += palm(f(30 + r() * 70), 760, 1 + r() * 0.6, "#1f4d3a") + (r() > 0.4 ? palm(f(500 + r() * 80), 760, 0.8 + r() * 0.6, "#1f4d3a") : "");
    if (n % 6 === 2 || r() > 0.75) for (let i = 0; i < 6; i++) out += lantern(f(40 + r() * 520), f(60 + r() * 380), 0.8 + r());
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
  }

  /* What to show for slot n. */
  function get(n, lang) {
    const list = g.PHOTOS || [];
    if (list.length) {
      const p = list[n % list.length];
      return { url: "img/photos/" + p.file, caption: lang === "en" ? p.th : p.en, credit: `${p.artist} · ${p.license}`, page: p.page };
    }
    return { url: "data:image/svg+xml," + encodeURIComponent(art(n)), caption: "", credit: "", page: "" };
  }
  g.Scenes = { art, get };
})(typeof window !== "undefined" ? window : globalThis);
