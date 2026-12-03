// Illustrated, gently animated backgrounds (pure SVG, works offline). One scene per part of the app.
const W = 400, H = 800;
const wrap = (defs, body) => `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>${defs}</defs>${body}</svg>`;
const cloud = (x, y, s = 1, cls = 'drift') => `<g class="${cls}" style="--d:${30 + Math.round(x / 10)}s"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95">
  <ellipse cx="0" cy="0" rx="42" ry="18"/><circle cx="-16" cy="-12" r="18"/><circle cx="12" cy="-18" r="22"/><circle cx="34" cy="-6" r="14"/></g></g>`;
const tree = (x, y, s = 1, c = '#3fa34d') => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-5" y="0" width="10" height="34" rx="4" fill="#8d5a3b"/>
  <circle cx="0" cy="-8" r="24" fill="${c}"/><circle cx="-16" cy="4" r="16" fill="${c}"/><circle cx="16" cy="4" r="16" fill="${c}"/>
  <circle cx="-6" cy="-14" r="6" fill="#fff" opacity=".18"/></g>`;
const flower = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-1" y="0" width="2" height="12" fill="#3a8f3a"/>
  ${[0, 72, 144, 216, 288].map((a) => `<circle cx="${Math.cos(a * Math.PI / 180) * 5}" cy="${Math.sin(a * Math.PI / 180) * 5}" r="4" fill="${c}"/>`).join('')}
  <circle r="3" fill="#ffd93b"/></g>`;
const stars = (n, h, seed = 1) => {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let k = 0; k < n; k++) {
    const x = rnd() * W, y = rnd() * h, r = 0.8 + rnd() * 1.8;
    out += `<circle class="twinkle" style="--d:${(1.5 + rnd() * 3).toFixed(1)}s;--o:${(rnd() * 2).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff"/>`;
  }
  return out;
};

const SCENES = {
  meadow: () => wrap(
    `<linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6ff"/><stop offset=".55" stop-color="#bfe8ff"/><stop offset="1" stop-color="#fff3d6"/></linearGradient>`,
    `<rect width="${W}" height="${H}" fill="url(#skyM)"/>
    <g opacity=".33" fill="none" stroke-width="12">
      ${['#ff6b6b', '#ff9f43', '#feca57', '#1dd1a1', '#54a0ff', '#a55eea'].map((c, k) => `<circle cx="40" cy="380" r="${250 - k * 12}" stroke="${c}"/>`).join('')}
    </g>
    <g class="spin" style="--d:60s"><g transform="translate(335 95)">
      ${Array.from({ length: 12 }, (_, k) => `<rect x="-3" y="-72" width="6" height="22" rx="3" fill="#ffd54a" transform="rotate(${k * 30})"/>`).join('')}</g></g>
    <circle cx="335" cy="95" r="42" fill="#ffd54a"/><circle cx="335" cy="95" r="34" fill="#ffe27a"/>
    <circle cx="323" cy="90" r="4" fill="#5b3a29"/><circle cx="347" cy="90" r="4" fill="#5b3a29"/><path d="M322 104 q13 11 26 0" stroke="#5b3a29" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cloud(60, 120, 1)}${cloud(240, 200, 0.8)}${cloud(120, 300, 0.6)}
    <path class="bird" d="M90 210 q8 -8 16 0 q8 -8 16 0" stroke="#3b2a4a" stroke-width="2.5" fill="none"/>
    <path class="bird b2" d="M200 150 q6 -6 12 0 q6 -6 12 0" stroke="#3b2a4a" stroke-width="2" fill="none"/>
    <path d="M0 560 Q 90 480 200 540 T 400 520 V 800 H 0 Z" fill="#b6e388"/>
    <g transform="translate(280 505)"><rect x="-22" y="0" width="44" height="34" fill="#fff6e6"/><path d="M-28 2 L0 -24 L28 2 Z" fill="#ff6b6b"/><rect x="-6" y="14" width="12" height="20" fill="#a0613d"/><rect x="10" y="8" width="9" height="9" fill="#8fd3ff"/></g>
    ${tree(60, 520, 0.9, '#58b368')}${tree(370, 520, 0.8)}
    <path d="M0 640 Q 120 570 230 630 T 400 610 V 800 H 0 Z" fill="#8bd16a"/>
    ${tree(150, 600, 1.1, '#3fa34d')}
    <path d="M0 720 Q 140 670 260 720 T 400 700 V 800 H 0 Z" fill="#6cbf4b"/>
    ${[[30, 712, '#ff6b9d'], [80, 735, '#fff'], [130, 705, '#feca57'], [190, 740, '#a55eea'], [250, 715, '#ff6b6b'], [310, 735, '#54a0ff'], [365, 710, '#fff']].map((f) => flower(...f)).join('')}
    <text class="float" x="60" y="660" font-size="26">🦋</text><text class="float f2" x="330" y="600" font-size="22">🐝</text>`),

  night: () => wrap(
    `<linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1650"/><stop offset=".5" stop-color="#3f2d8c"/><stop offset=".85" stop-color="#8b5cc0"/><stop offset="1" stop-color="#f3a3c4"/></linearGradient>
     <mask id="cres"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="318" cy="112" r="40" fill="#000"/></mask>`,
    `<rect width="${W}" height="${H}" fill="url(#skyN)"/>
    ${stars(70, 520, 7)}
    <circle cx="300" cy="125" r="44" fill="#ffe08a" mask="url(#cres)"/>
    ${[[50, 70], [130, 110], [210, 60]].map(([x, l], k) => `<g class="swing" style="--d:${3 + k}s;transform-origin:${x}px 0px">
      <line x1="${x}" y1="0" x2="${x}" y2="${l}" stroke="#f7c873" stroke-width="2"/>
      <g transform="translate(${x} ${l})"><path d="M-10 0 h20 l6 10 v26 l-6 10 h-20 l-6 -10 v-26z" fill="#f6b73c"/><rect x="-7" y="10" width="14" height="24" rx="3" fill="#fff1a8" opacity=".95"/>
      <path d="M-4 -6 h8 l-4 -6z" fill="#f6b73c"/></g></g>`).join('')}
    <g fill="#2a1f63">
      <path d="M0 800 V 660 Q 100 640 200 660 T 400 650 V 800 Z" fill="#3a2a7a"/>
      <rect x="110" y="600" width="180" height="200"/>
      <path d="M130 600 Q 200 500 270 600 Z"/><rect x="196" y="508" width="8" height="20"/><path d="M200 494 a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12z" fill="#ffe08a"/>
      <rect x="70" y="560" width="22" height="240"/><path d="M66 560 L81 520 L96 560 Z"/><rect x="66" y="600" width="30" height="8"/>
      <rect x="308" y="560" width="22" height="240"/><path d="M304 560 L319 520 L334 560 Z"/><rect x="304" y="600" width="30" height="8"/>
      <path d="M150 640 h20 v40 h-20z M190 640 h20 v40 h-20z M230 640 h20 v40 h-20z" fill="#ffd66b" opacity=".9"/>
      <path d="M185 800 v-60 q15 -22 30 0 v60z" fill="#ffd66b" opacity=".85"/>
    </g>`),

  sea: () => wrap(
    `<linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6ff"/><stop offset=".6" stop-color="#d8f4ff"/></linearGradient>`,
    `<rect width="${W}" height="${H}" fill="url(#skyS)"/>
    <circle cx="70" cy="90" r="40" fill="#ffd54a"/><circle cx="70" cy="90" r="30" fill="#ffe680"/>
    ${cloud(260, 110, 1)}${cloud(140, 210, 0.7)}
    ${[['#ff6b6b', 300, 300], ['#feca57', 340, 340], ['#a55eea', 60, 360], ['#1dd1a1', 110, 280]].map(([c, x, y], k) => `<g class="float" style="--d:${5 + k}s">
      <path d="M${x} ${y + 34} q -6 20 4 44" stroke="#666" stroke-width="1.5" fill="none"/><ellipse cx="${x}" cy="${y}" rx="22" ry="27" fill="${c}"/>
      <ellipse cx="${x - 8}" cy="${y - 9}" rx="5" ry="8" fill="#fff" opacity=".45"/><path d="M${x - 4} ${y + 26} h8 l-4 8z" fill="${c}"/></g>`).join('')}
    <g class="bob"><path d="M250 520 h90 l-14 22 h-62z" fill="#e05a47"/><rect x="292" y="440" width="4" height="80" fill="#6b4226"/><path d="M296 446 l40 62 h-40z" fill="#fff"/><path d="M292 452 l-32 56 h32z" fill="#feca57"/></g>
    <path class="wave" d="M-40 540 q 25 -14 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 V 800 H -40 Z" fill="#4fc3f7"/>
    <path class="wave w2" d="M-40 580 q 25 -12 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 V 800 H -40 Z" fill="#29a7ea"/>
    <text x="60" y="640" font-size="28" class="swim">🐠</text><text x="300" y="670" font-size="24" class="swim s2">🐟</text>
    <path d="M0 700 Q 200 670 400 700 V 800 H 0 Z" fill="#ffe0a3"/>
    <text x="40" y="760" font-size="24">🐚</text><text x="320" y="770" font-size="26">⭐</text><text x="190" y="785" font-size="22">🦀</text>`),

  space: () => wrap(
    `<linearGradient id="skyX" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1240"/><stop offset=".6" stop-color="#25217a"/><stop offset="1" stop-color="#4a2f96"/></linearGradient>
     <radialGradient id="pl1"><stop offset="0" stop-color="#ffc56b"/><stop offset="1" stop-color="#f0803c"/></radialGradient>
     <radialGradient id="pl2"><stop offset="0" stop-color="#7ef0d4"/><stop offset="1" stop-color="#1fa3a3"/></radialGradient>`,
    `<rect width="${W}" height="${H}" fill="url(#skyX)"/>
    ${stars(110, 800, 3)}
    <g class="spin" style="--d:90s"><g transform="translate(320 150)"><circle r="46" fill="url(#pl1)"/><ellipse rx="78" ry="16" fill="none" stroke="#ffe0a8" stroke-width="6" transform="rotate(-18)" opacity=".85"/>
      <circle cx="-14" cy="-12" r="8" fill="#fff" opacity=".2"/></g></g>
    <circle cx="70" cy="420" r="26" fill="url(#pl2)"/><circle cx="62" cy="412" r="6" fill="#fff" opacity=".25"/>
    <circle cx="340" cy="620" r="16" fill="#ff8fb1"/>
    <g class="float" style="--d:7s"><text x="40" y="200" font-size="46" transform="rotate(30 60 190)">🚀</text></g>
    <path class="comet" d="M0 0 l-90 30" stroke="#fff" stroke-width="2" opacity=".7"/>
    <g fill="#fff" opacity=".12" font-size="54" font-weight="800"><text x="250" y="420">A</text><text x="40" y="620" font-family="sans-serif">ب</text><text x="200" y="720">z</text><text x="300" y="520" font-family="sans-serif">ع</text></g>
    <path d="M0 760 Q 200 720 400 760 V 800 H 0 Z" fill="#6b5cc4"/><circle cx="90" cy="770" r="8" fill="#5a4bb0"/><circle cx="280" cy="775" r="12" fill="#5a4bb0"/>`),
};

const THEME = {
  start: 'meadow', onboard: 'meadow', home: 'meadow', learn: 'meadow', card: 'meadow', stickers: 'meadow', videos: 'meadow', parent: 'meadow',
  islam: 'night', rest: 'night', stories: 'night', story: 'night',
  play: 'sea', find: 'sea', bubbles: 'sea', pairs: 'sea', count: 'sea', sounds: 'sea', shadow: 'sea', math: 'sea', music: 'sea',
  dmap: 'space', dlesson: 'space', dplay: 'space', dresult: 'space',
};

let current = '';
export function setScene(screen) {
  const t = THEME[screen] || 'meadow';
  document.body.dataset.theme = t;
  if (t === current) return;
  current = t;
  let bg = document.getElementById('bg');
  if (!bg) { bg = document.createElement('div'); bg.id = 'bg'; document.body.prepend(bg); }
  bg.innerHTML = SCENES[t]();
}
