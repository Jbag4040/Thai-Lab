/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* A mouth from the side, drawn from a few words: where the tongue is, what the lips do, where the air goes, and whether
 * the throat buzzes. draw({ tongue, lips, air, voice, nose }) returns SVG text. Used by js/drills.js. */
(function (g) {
  "use strict";
  /* The top of the tongue from back to tip. */
  const TONGUE = {
    rest: [[171, 142], [150, 121], [118, 117], [90, 124], [71, 133]],
    teeth: [[172, 146], [150, 130], [118, 124], [86, 121], [45, 115]],
    ridge: [[172, 146], [150, 130], [118, 124], [88, 113], [66, 98]],
    near: [[172, 146], [150, 127], [118, 118], [88, 110], [67, 106]],
    palate: [[173, 144], [154, 116], [124, 87], [94, 88], [73, 114]],
    front: [[173, 146], [156, 124], [126, 95], [96, 96], [72, 124]],
    soft: [[170, 128], [158, 88], [130, 94], [98, 124], [76, 138]],
    curl: [[172, 142], [152, 124], [122, 122], [100, 112], [87, 93]],
    side: [[172, 146], [150, 132], [118, 127], [88, 114], [65, 97]],
    flat: [[172, 152], [150, 142], [118, 140], [90, 142], [72, 144]],
    backup: [[170, 130], [156, 97], [130, 103], [100, 125], [78, 137]],
  };
  const LIPS = { closed: [0, 0], open: [13, 0], wide: [22, 0], round: [9, -9], bite: [0, 0], small: [7, 0] };
  const spline = (p) => { let d = ""; for (let i = 0; i < p.length - 1; i++) { const [a, b, c, e] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } return d.replace(/(\d+\.\d)\d+/g, "$1"); };
  const arrow = (x1, y1, x2, y2, cls = "") => { const a = Math.atan2(y2 - y1, x2 - x1), p = (u, v) => `${(x2 + Math.cos(a) * u - Math.sin(a) * v).toFixed(1)} ${(y2 + Math.sin(a) * u + Math.cos(a) * v).toFixed(1)}`; return `<path class="mair ${cls}" d="M${x1} ${y1}L${p(-5, 0)}"/><path class="mtip" d="M${p(2, 0)}L${p(-7, 4.5)}L${p(-7, -4.5)}Z"/>`; };
  function draw({ tongue = "rest", lips = "open", air = "", voice = false, nose = false, label = "" } = {}) {
    const [gap, out] = LIPS[lips] || LIPS.open, bite = lips === "bite", T = TONGUE[tongue] || TONGUE.rest, jaw = Math.max(0, gap - 6) * 0.7;
    const up = 108, low = up + gap + 1, x = 36 + out;
    const skin = `M96 6C74 14 62 32 60 48L31 77C28 84 36 88 47 87L47 92C38 95 ${x - 4} 98 ${x - 4} 103C${x - 3} 108 ${x + 8} ${up + 1} 52 ${up}L58 ${up - 2}` +
      `C62 99 66 95 72 91C88 78 112 72 138 73${nose ? "C156 75 166 86 170 104C172 111 168 113 164 107C160 95 152 86 138 84" : "C160 73 178 78 192 74C188 84 182 92 178 104C175 109 171 107 171 101C170 92 160 85 138 84"}C112 83 92 88 76 99L60 ${up + 6}`;
    /* lower lip, chin, neck */
    const lx = bite ? 48 : x - 3, ly = bite ? up + 4 : low;
    const chin = `M60 ${ly + 14 + jaw * 0.2}L54 ${ly + 3}C48 ${ly - 1} ${lx} ${ly - 1} ${lx - 1} ${ly + 6}C${lx} ${ly + 13} 42 ${ly + 15} 45 ${ly + 20}C40 ${ly + 30} 40 ${ly + 44} 58 ${ly + 50}C80 ${ly + 55} 104 ${ly + 54} 116 ${ly + 62}C122 206 122 220 120 238`;
    const body = `M196 238C194 210 190 178 ${T[0][0]} ${T[0][1]}${spline(T)}C${T[4][0] - 3} ${T[4][1] + 6} ${T[4][0] + 6} ${T[4][1] + 11} ${T[4][0] + 16} ${T[4][1] + 14}C96 ${150 + jaw} 92 ${158 + jaw} 84 ${163 + jaw}C110 ${168 + jaw} 136 176 142 200C144 214 142 226 142 238Z`;
    const teeth = `<path class="mtooth" d="M53 ${up - 1}L63 ${up - 6}C64 ${up + 3} 60 ${up + 9} 56 ${up + 10}C53 ${up + 8} 52 ${up + 4} 53 ${up - 1}Z"/><path class="mtooth" d="M57 ${low + 14 + (bite ? 6 : 0)}C56 ${low + 6 + (bite ? 6 : 0)} 58 ${low + 2 + (bite ? 6 : 0)} 61 ${low + 1 + (bite ? 6 : 0)}C64 ${low + 4 + (bite ? 6 : 0)} 66 ${low + 10 + (bite ? 6 : 0)} 66 ${low + 16 + (bite ? 6 : 0)}Z"/>`;
    const my = up + gap / 2 + 1, wind = air === "puff" ? arrow(28, my, 4, my - 10) + arrow(28, my + 2, 0, my + 2) + arrow(28, my + 4, 4, my + 14) : air === "stream" ? arrow(28, my, 2, my) : air === "nose" ? arrow(30, 88, 10, 104) : air === "hold" ? `<path class="mstop" d="M22 ${my - 11}V${my + 11}"/>` : "";
    const buzz = voice ? `<path class="mbuzz" d="M152 214q4 -8 8 0t8 0t8 0t8 0"/><path class="mbuzz" d="M152 224q4 -8 8 0t8 0t8 0t8 0"/>` : "";
    return `<svg class="mouth" viewBox="-6 0 232 238" role="img" aria-label="${label.replace(/"/g, "")}"><path class="mback" d="M216 6C214 60 212 160 218 238"/><path class="mthroat" d="M206 66C204 110 204 170 208 238"/><path class="mtongue" d="${body}"/>${teeth}<path class="mskin" d="${skin}"/><path class="mskin" d="${chin}"/>${buzz}${wind}</svg>`;
  }
  g.Mouth = { draw, TONGUE, LIPS };
})(typeof window !== "undefined" ? window : globalThis);
