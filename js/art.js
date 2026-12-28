// Original SVG illustration kit for MM Maths Thinkers.
// Flat, rounded, outlined style. All functions return SVG markup strings.
const INK = '#2b1b17';
const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
let uid = 0;
const limb = (d, c, w = 10) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const id = p => `${p}${++uid}`;
// Without a label the drawing is decoration, and screen readers skip it.
export const svg = (vb, inner, label = '', extra = '') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} ${extra}>${label ? `<title>${label}</title>` : ''}${inner}</svg>`;

/* ---------------- Shwe Zee the golden owl (mascot): gold with cinnabar lacquer patterns, like the lucky owls of Myanmar ---------------- */
const OWL = { gold: '#efb93c', deep: '#c98a1b', pale: '#fdeec2', red: '#c8372a', green: '#3f7a55', eye: '#fffaf0' };
function leoHead(mood = 'happy') {
  const eye = x => mood === 'happy'
    ? `<circle cx="${x}" cy="-4" r="13" fill="${OWL.eye}" ${S} stroke-width="2.6"/><path d="M${x - 7} -2 q7 -9 14 0" fill="none" ${S} stroke-width="3.4"/>`
    : `<circle cx="${x}" cy="-4" r="13" fill="${OWL.eye}" ${S} stroke-width="2.6"/><circle cx="${x + (mood === 'think' ? 2 : 0)}" cy="${mood === 'think' ? -7 : -4}" r="7" fill="${INK}"/><circle cx="${x + 2.5}" cy="-8" r="2.4" fill="#fff"/>`;
  const petals = [-50, -25, 0, 25, 50].map(r => `<path d="M0 -17 q-4 -8 0 -14 q4 6 0 14z" fill="${r ? OWL.red : OWL.green}" stroke="${INK}" stroke-width="1.2" transform="rotate(${r} 0 -16)"/>`).join('');
  return `<path d="M-30 -10 L-35 -40 Q-22 -38 -14 -29z M30 -10 L35 -40 Q22 -38 14 -29z" fill="${OWL.deep}" ${S}/>
    <ellipse cx="0" cy="-2" rx="35" ry="31" fill="${OWL.gold}" ${S}/>
    <path d="M-31 6 q4 18 20 21 M31 6 q-4 18 -20 21" fill="none" stroke="${OWL.red}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 5"/>
    ${petals}${eye(-14)}${eye(14)}
    ${mood === 'think' ? `<path d="M6 -22 q8 -5 16 0" fill="none" ${S}/>` : ''}
    <path d="M-6 6 q6 -5 12 0 q-1 10 -6 13 q-5 -3 -6 -13z" fill="${OWL.red}" ${S} stroke-width="2.4"/>
    <circle cx="-25" cy="12" r="4.5" fill="${OWL.pale}"/><circle cx="25" cy="12" r="4.5" fill="${OWL.pale}"/>`;
}
export function leoFace(mood = 'happy') {
  return svg('-50 -50 100 100', `<circle r="48" fill="${mood === 'happy' ? '#7d1f1a' : mood === 'think' ? '#2b1b17' : '#2f5d50'}"/><circle r="44" fill="none" stroke="#e8b341" stroke-width="1.6" stroke-dasharray="2 4"/><g transform="translate(0 5) scale(.9)">${leoHead(mood)}</g>`, 'Shwe Zee the golden owl');
}
// full-body Shwe Zee. pose: 'wave' | 'point' | 'stand'
export function leo({ x = 0, y = 0, s = 1, mood = 'happy', pose = 'wave' } = {}) {
  const wing = (d, t = '') => `<g ${t}><path d="${d}" fill="${OWL.deep}" ${S}/></g>`;
  const armR = pose === 'wave' ? wing('M24 42 q14 -10 24 -46 q14 26 2 46 q-10 16 -26 16z')
    : pose === 'point' ? wing('M24 42 q22 -10 48 -12 q-10 20 -30 28 q-10 4 -18 2z')
      : wing('M26 38 q18 14 10 46 q-12 -6 -16 -22z');
  const row = (y0, n, c) => Array.from({ length: n }, (_, i) => `<path d="M${(i - n / 2) * 11} ${y0} q5.5 10 11 0" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-14 104 q-6 8 -12 6 M-14 104 v9 M-14 104 q6 8 10 6 M14 104 q-6 8 -10 6 M14 104 v9 M14 104 q6 8 12 6" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-30 30 q-14 46 6 68 q24 14 48 0 q20 -22 6 -68z" fill="${OWL.gold}" ${S}/>
    <path d="M-19 40 q-10 34 5 52 q14 8 28 0 q15 -18 5 -52 q-19 -10 -38 0z" fill="${OWL.pale}" stroke="${OWL.red}" stroke-width="2"/>
    ${row(48, 3, OWL.red)}${row(60, 4, OWL.gold)}${row(72, 3, OWL.green)}${row(83, 2, OWL.gold)}
    ${wing('M-26 38 q-18 14 -10 46 q12 -6 16 -22z')}
    ${armR}
    <g transform="translate(0 4)">${leoHead(mood)}</g></g>`;
}
/* ---------------- Kids ---------------- */
// Longyi patterns: 'check' for the boys, 'wave' (acheik) and 'stripe' for the girls.
export const KIDS = {
  // Code keys kept from the original site: weiming = Min Thu, aisyah = Nang Kham, arjun = Saw Htoo, chloe = Thiri.
  weiming: { name: 'Min Thu', skin: '#d5a077', hair: 'short', hairC: '#1f1714', shirt: '#fff8ea', bottom: '#3f6f9c', cloth: 'check' },
  aisyah: { name: 'Nang Kham', skin: '#e0b088', hair: 'bun', hairC: '#1f1714', shirt: '#e58a9b', bottom: '#5f3a78', cloth: 'stripe' },
  arjun: { name: 'Saw Htoo', skin: '#bf8a60', hair: 'soft', hairC: '#1d1512', shirt: '#b5302a', bottom: '#2b5a4c', cloth: 'check', woven: true },
  chloe: { name: 'Thiri', skin: '#d3a07a', hair: 'long', hairC: '#1f1714', shirt: '#e8b341', bottom: '#8c2b3a', cloth: 'wave' },
};
function kidHead(k, mood = 'happy') {
  const { skin, hair, hairC } = k;
  let back = '', front = '';
  if (hair === 'short') front = `<path d="M-31 -4 q-4 -36 31 -36 q34 0 31 36 q-6 -14 -14 -20 q-20 8 -40 2 q-6 6 -8 18z" fill="${hairC}" ${S}/>`;
  if (hair === 'soft') front = `<path d="M-32 0 q-6 -20 4 -30 q12 -14 30 -11 q22 0 29 18 q4 10 1 23 q-5 -12 -12 -16 q-6 6 -14 2 q-8 6 -16 0 q-12 4 -22 14z" fill="${hairC}" ${S}/>`;
  if (hair === 'bun') {
    back = `<circle cx="0" cy="-40" r="14" fill="${hairC}" ${S}/>`;
    front = `<path d="M-32 4 q-4 -42 32 -42 q36 0 32 42 q-6 -22 -32 -28 q-26 6 -32 28z" fill="${hairC}" ${S}/>${[0, 72, 144, 216, 288].map(r => `<circle cx="20" cy="-39" r="4.4" fill="#fff" stroke="${INK}" stroke-width="1.4" transform="rotate(${r} 20 -34)"/>`).join('')}<circle cx="20" cy="-34" r="3" fill="#e8b341"/>`;
  }
  if (hair === 'long') {
    back = `<path d="M-34 -8 q-4 -32 34 -32 q38 0 34 32 q6 30 0 46 h-68 q-6 -16 0 -46z" fill="${hairC}" ${S}/>`;
    front = `<path d="M-31 2 q-4 -40 31 -40 q35 0 31 40 q-10 -16 -14 -26 q-22 10 -48 26z" fill="${hairC}" ${S}/><path d="M-29 -20 q4 -6 9 -9" stroke="#cf3f2e" stroke-width="5" stroke-linecap="round"/>`;
  }
  if (hair === 'tudung') { // for a friend who wears a headscarf
    back = `<path d="M-38 6 q-6 -52 38 -52 q44 0 38 52 q4 30 -8 44 h-60 q-12 -14 -8 -44z" fill="${hairC}" ${S}/>`;
    front = `<path d="M-30 -6 q2 -28 30 -28 q28 0 30 28" fill="none" stroke="${hairC}" stroke-width="8"/>`;
  }
  const eyes = mood === 'happy'
    ? `<path d="M-15 2 q5 -6 10 0 M5 2 q5 -6 10 0" fill="none" ${S}/>`
    : `<circle cx="-10" cy="2" r="4" fill="${INK}"/><circle cx="10" cy="2" r="4" fill="${INK}"/><circle cx="-8.6" cy=".6" r="1.4" fill="#fff"/><circle cx="11.4" cy=".6" r="1.4" fill="#fff"/>`;
  const mouth = mood === 'think' ? `<circle cx="4" cy="17" r="3.5" fill="#b0453c"/>` : `<path d="M-8 13 q8 9 16 0z" fill="#b0453c" ${S} stroke-width="2.4"/>`;
  const ears = hair === 'tudung' ? '' : `<circle cx="-31" cy="6" r="6" fill="${skin}" ${S}/><circle cx="31" cy="6" r="6" fill="${skin}" ${S}/>`;
  // thanaka: the pale yellow paste many children wear on their cheeks
  const thanaka = `<circle cx="-18" cy="11" r="6.4" fill="#f7e6ae" opacity=".92"/><circle cx="18" cy="11" r="6.4" fill="#f7e6ae" opacity=".92"/>`;
  return `${back}<circle r="31" fill="${skin}" ${S}/>${front}${ears}${thanaka}${eyes}${mouth}`;
}
function longyi(k) {
  const d = 'M-23 70 h46 l3 38 q-26 6 -52 0z';
  const deco = k.cloth === 'check' ? `<path d="M-13 71 v38 M0 71 v40 M13 71 v38 M-25 80 h50 M-25 91 h51 M-26 102 h52" stroke="#fff" stroke-opacity=".38" stroke-width="1.8"/>`
    : k.cloth === 'wave' ? [80, 90, 100].map((y, i) => `<path d="M-24 ${y} q4 -6 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="${['#f0c56b', '#fff', '#f0c56b'][i]}" stroke-width="2"/>`).join('')
      : `<path d="M-25 82 h50 M-25 86 h50 M-26 98 h52 M-26 102 h52" stroke="#f0c56b" stroke-width="1.8"/>`;
  return `<path d="${d}" fill="${k.bottom}" ${S}/>${deco}<path d="M0 71 q5 6 2 14" fill="none" stroke="${INK}" stroke-width="2"/>`;
}
export function kid(key, { x = 0, y = 0, s = 1, mood = 'happy', pose = 'stand', flip = false } = {}) {
  const k = KIDS[key] || key;
  const armL = `${limb("M-20 44 q-14 16 -12 34", k.skin, 10)}`;
  const armR = pose === 'wave'
    ? `${limb("M20 44 q20 -8 22 -36", k.skin, 10)}<circle cx="42" cy="6" r="7" fill="${k.skin}" ${S}/>`
    : pose === 'cheer'
      ? `${limb("M20 44 q16 -16 14 -40", k.skin, 10)}${limb("M-20 44 q-16 -16 -14 -40", k.skin, 10)}`
      : pose === 'think'
        ? `${limb("M20 44 q14 4 -2 -18", k.skin, 10)}`
        : `${limb("M20 44 q14 16 12 34", k.skin, 10)}`;
  const woven = k.woven ? `<path d="M-23 50 h47 M-23 54 h47 M-24 64 h49 M-24 68 h49" stroke="#fdf3dc" stroke-width="2"/><path d="M-7 35 l7 13 l7 -13" fill="${k.skin}" stroke="#fdf3dc" stroke-width="2.4"/>` : `<path d="M-8 34 q8 7 16 0 M0 38 v34" fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="2"/>`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <ellipse cx="-11" cy="112" rx="10" ry="4.5" fill="#7a3b22" ${S} stroke-width="2.4"/><ellipse cx="11" cy="112" rx="10" ry="4.5" fill="#7a3b22" ${S} stroke-width="2.4"/>
    ${longyi({ cloth: 'check', ...k })}
    ${pose === 'cheer' ? '' : armL}${armR}
    <path d="M-24 36 q24 -10 48 0 l2 38 h-52z" fill="${k.shirt}" ${S}/>${woven}
    <g transform="translate(0 0)">${kidHead(k, mood)}</g></g>`;
}
export function kidFace(key, mood = 'happy') {
  const k = KIDS[key];
  return svg('-50 -50 100 100', `<circle r="48" fill="#fdf3dc"/><g transform="translate(0 6) scale(.95)">${kidHead(k, mood)}</g>`, k.name);
}

/* ---------------- scenery bits ---------------- */
export function cloud(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity=".95"><path d="M0 20 q-2 -20 20 -18 q6 -16 26 -10 q16 -10 28 6 q18 0 16 22z" fill="#fff"/></g>`;
}
export function tree(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 q2 -30 -2 -50 h14 q-4 20 -2 50z" fill="#8a5a3c" ${S}/>
   <path d="M-52 -46 q-6 -26 22 -30 q8 -22 34 -16 q24 -12 40 8 q26 2 18 30 q-4 10 -20 10 h-80 q-14 0 -14 -2z" fill="#5b8f3a" ${S}/>
   <path d="M-30 -60 q10 -8 20 -4 M14 -66 q12 -4 22 6" fill="none" stroke="#46702c" stroke-width="3" stroke-linecap="round"/></g>`;
}
// Toddy palm, seen all over central Myanmar: tall bare trunk, round crown of fan leaves.
export function palm(x, y, s = 1) {
  let fans = '';
  for (let i = 0; i < 9; i++) { const a = -170 + i * 20; fans += `<path d="M0 0 l-6 -30 q6 -6 12 0z" fill="#5b8f3a" ${S} stroke-width="2" transform="rotate(${a + 90})"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0 q-2 -60 2 -120 h6 q4 60 2 120z" fill="#8a5a3c" ${S}/>
    <g transform="translate(1 -120)">${fans}<circle r="7" fill="#46702c" ${S} stroke-width="2"/></g></g>`;
}
// An old Yangon shophouse: tiled roof, shuttered windows, a balcony on each upper floor, and a shop with an awning below.
export function shophouse(x, y, w, h, c, floors) {
  const n = Math.min(floors, 4), fh = h / n, roof = Math.min(20, h * .16), cols = Math.max(2, Math.floor(w / 26)), cw = w / cols;
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" ${S}/>
    <path d="M${x - 5} ${y + 3} l9 ${-roof} h${w - 8} l9 ${roof}z" fill="#c9603f" ${S}/>`;
  for (let f = 0; f < n - 1; f++) {
    const top = y + f * fh + fh * .2, hh = fh * .5;
    for (let i = 0; i < cols; i++) {
      const cx = x + (i + .5) * cw;
      g += `<rect x="${cx - 4}" y="${top}" width="8" height="${hh}" fill="#fff7e6"/><rect x="${cx - 8}" y="${top}" width="4" height="${hh}" fill="#3f8f86"/><rect x="${cx + 4}" y="${top}" width="4" height="${hh}" fill="#3f8f86"/>`;
    }
    g += `<path d="M${x} ${y + (f + 1) * fh - 1} h${w}" stroke="${INK}" stroke-width="2.4"/><path d="M${x + 3} ${y + (f + 1) * fh - fh * .22} h${w - 6}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  const gy = y + (n - 1) * fh;
  return g + `<rect x="${x + 5}" y="${gy + fh * .34}" width="${w - 10}" height="${fh * .66}" fill="#7a5638"/>
    <path d="M${x - 3} ${gy + 4} h${w + 6} l-3 ${fh * .3} h${-w}z" fill="#ff8f6b" ${S} stroke-width="2"/>`;
}
// A wooden house on stilts, with a stair and a clay water jar; (x, y) is the ground at its left post.
export function stiltHouse(x, y, s = 1, c = '#c98b55') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${[4, 38, 72, 104].map(p => `<rect x="${p}" y="-52" width="6" height="52" fill="#8a5a3c" ${S} stroke-width="2"/>`).join('')}
    <rect x="-2" y="-104" width="118" height="54" rx="2" fill="${c}" ${S}/>${[-90, -77, -64].map(p => `<path d="M0 ${p} h114" stroke="#8a5a3c" stroke-width="1.6"/>`).join('')}
    <rect x="16" y="-92" width="20" height="22" fill="#fff3c9" ${S} stroke-width="2"/><rect x="80" y="-92" width="20" height="22" fill="#fff3c9" ${S} stroke-width="2"/><rect x="48" y="-94" width="20" height="44" fill="#6e4a2c" ${S} stroke-width="2"/>
    <path d="M-14 -102 L22 -142 H92 L128 -102z" fill="#c9603f" ${S}/>
    <path d="M48 -50 L30 0 M66 -50 L48 0 M45 -40 h18 M41 -28 h18 M36 -15 h18" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M82 0 q-10 -13 2 -22 h12 q12 9 2 22z" fill="#b9653f" ${S} stroke-width="2"/></g>`;
}
export function mrt(x, y, s = 1) {
  const car = cx => `<rect x="${cx}" y="0" width="96" height="36" rx="12" fill="#f4f6fb" ${S}/>
    <rect x="${cx}" y="22" width="96" height="6" fill="#e1484b"/>
    <rect x="${cx + 10}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/><rect x="${cx + 38}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/><rect x="${cx + 66}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${car(0)}${car(100)}${car(200)}
    <path d="M296 0 q20 0 22 30 v6 h-24z" fill="#f4f6fb" ${S}/></g>`;
}

/* ---------------- Hero (home) ---------------- */
export function heroScene() {
  const g = id('sky');
  return svg('0 0 520 400', `
  <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd9a0"/><stop offset="1" stop-color="#fff3d6"/></linearGradient></defs>
  <rect width="520" height="400" rx="28" fill="url(#${g})"/>
  <circle cx="440" cy="70" r="34" fill="#f0c56b"/><circle cx="440" cy="70" r="46" fill="#f0c56b" opacity=".25"/>
  ${cloud(40, 50, 1.1)}${cloud(250, 30, .8)}${cloud(330, 100, .7)}
  ${stiltHouse(48, 300, 1.15)}${stiltHouse(376, 300, 1.05, '#d9a566')}
  ${palm(250, 300, 1.1)}${palm(310, 304, .9)}
  <path d="M0 300 q130 -20 260 0 t260 0 v100 h-520z" fill="#a8bf6a"/>
  <path d="M0 330 q130 -14 260 0 t260 0 v70 h-520z" fill="#86a84f"/>
  ${tree(470, 330, .8)}${tree(46, 335, .7)}
  ${kid('aisyah', { x: 72, y: 250, s: .95, pose: 'wave' })}
  ${kid('weiming', { x: 166, y: 258, s: .9, pose: 'cheer' })}
  ${kid('arjun', { x: 362, y: 254, s: .92, pose: 'think', mood: 'think' })}
  ${kid('chloe', { x: 452, y: 260, s: .88, pose: 'wave', flip: true })}
  <g class="float">${leo({ x: 264, y: 246, s: .98, pose: 'wave' })}</g>
  <g font-family="Cabin, sans-serif" font-weight="800">
    <text x="230" y="150" font-size="34" fill="#cf3f2e">+</text><text x="330" y="150" font-size="30" fill="#7a3f7d">×</text>
    <text x="20" y="110" font-size="30" fill="#1f7a74">½</text><text x="292" y="120" font-size="34" fill="#c98a1b">?</text>
    <text x="455" y="150" font-size="26" fill="#3f7fb0">0.5</text>
  </g>`, 'Pupils and Shwe Zee the golden owl in a Myanmar village');
}

/* ---------------- Unit icons ---------------- */
export const UNIT_ICONS = {
  number: () => svg('0 0 64 64', `<rect x="6" y="10" width="52" height="44" rx="10" fill="#fff"/><text x="32" y="42" text-anchor="middle" font-family="Cabin" font-weight="800" font-size="22" fill="#1f7a74">1.5</text><circle cx="46" cy="20" r="3" fill="#cf3f2e"/>`, ''),
  calc: () => svg('0 0 64 64', `<rect x="10" y="6" width="44" height="52" rx="8" fill="#fff"/><rect x="16" y="12" width="32" height="12" rx="3" fill="#f3d9b0"/><g fill="#cf3f2e"><circle cx="22" cy="34" r="4"/><circle cx="32" cy="34" r="4"/><circle cx="42" cy="34" r="4"/><circle cx="22" cy="46" r="4"/><circle cx="32" cy="46" r="4"/></g><rect x="38" y="42" width="8" height="8" rx="2" fill="#e8b341"/>`, ''),
  geometry: () => svg('0 0 64 64', `<polygon points="14,48 30,14 46,48" fill="#e8b341" ${S} stroke-width="2.5"/><rect x="34" y="30" width="22" height="22" rx="3" fill="#3f7fb0" ${S} stroke-width="2.5"/><circle cx="16" cy="18" r="8" fill="#cf3f2e" ${S} stroke-width="2.5"/>`, ''),
  logic: () => svg('0 0 64 64', `<path d="M32 8 a18 18 0 0 1 10 33 v7 h-20 v-7 a18 18 0 0 1 10 -33z" fill="#f3cf73" ${S} stroke-width="2.5"/><rect x="24" y="50" width="16" height="6" rx="2" fill="#fff" ${S} stroke-width="2.5"/><path d="M28 30 l4 4 l4 -4" fill="none" ${S} stroke-width="2.5"/>`, ''),
  model: () => svg('0 0 64 64', `<path d="M8 42 h48 l-8 12 h-32z" fill="#cf3f2e" ${S} stroke-width="2.5"/><path d="M32 8 v34" ${S} stroke-width="2.5"/><path d="M33 10 l18 26 h-18z" fill="#fff" ${S} stroke-width="2.5"/><path d="M4 58 q8 -4 14 0 t14 0 t14 0 t14 0" fill="none" stroke="#fff" stroke-width="3"/>`, ''),
  bar: () => svg('0 0 64 64', `<rect x="6" y="14" width="40" height="14" rx="3" fill="#e8b341" ${S} stroke-width="2.5"/><rect x="6" y="36" width="52" height="14" rx="3" fill="#3f7fb0" ${S} stroke-width="2.5"/><path d="M46 36 v14" ${S} stroke-width="2.5"/>`, ''),
  back: () => svg('0 0 64 64', `<path d="M50 34 a18 18 0 1 1 -6 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M46 8 l0 12 l-12 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, ''),
  suppose: () => svg('0 0 64 64', `<rect x="8" y="10" width="48" height="36" rx="12" fill="#fff"/><path d="M20 46 l-4 10 l14 -10" fill="#fff"/><text x="32" y="38" text-anchor="middle" font-family="Cabin" font-weight="800" font-size="24" fill="#7a3f7d">if…</text>`, ''),
  add: () => svg('0 0 64 64', `<circle cx="32" cy="32" r="24" fill="#fff"/><path d="M32 18 v28 M18 32 h28" stroke="#5b8f3a" stroke-width="8" stroke-linecap="round"/>`, ''),
  mult: () => svg('0 0 64 64', `<g fill="#fff">${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${14 + c * 12}" cy="${18 + r * 14}" r="5"/>`).join('')).join('')}</g>`, ''),
  venn: () => svg('0 0 64 64', `<circle cx="24" cy="26" r="15" fill="#e8b341" opacity=".85"/><circle cx="40" cy="26" r="15" fill="#cf3f2e" opacity=".75"/><circle cx="32" cy="40" r="15" fill="#3f7fb0" opacity=".75"/>`, ''),
  pigeon: () => svg('0 0 64 64', `<rect x="6" y="30" width="16" height="22" rx="3" fill="#fff"/><rect x="24" y="30" width="16" height="22" rx="3" fill="#fff"/><rect x="42" y="30" width="16" height="22" rx="3" fill="#fff"/><circle cx="14" cy="22" r="6" fill="#e8b341"/><circle cx="32" cy="22" r="6" fill="#e8b341"/><circle cx="50" cy="22" r="6" fill="#e8b341"/><circle cx="50" cy="10" r="6" fill="#cf3f2e"/>`, ''),
  star: () => svg('0 0 64 64', `<path d="M32 6 l8 17 l18 2 l-14 12 l4 19 l-16 -9 l-16 9 l4 -19 l-14 -12 l18 -2z" fill="#f3cf73" ${S} stroke-width="2.5"/>`, ''),
};

/* ---------------- Maths visuals ---------------- */
// circle cut into `parts`, first `shaded` parts filled
export function fractionCircle(parts, shaded, { r = 40, color = '#e8b341', x = 0, y = 0 } = {}) {
  let p = '';
  for (let i = 0; i < parts; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
    const big = parts === 1 ? 1 : 0;
    if (parts === 1) { p += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i < shaded ? color : '#fff'}" ${S}/>`; break; }
    const x0 = x + r * Math.cos(a0), y0 = y + r * Math.sin(a0), x1 = x + r * Math.cos(a1), y1 = y + r * Math.sin(a1);
    p += `<path d="M${x} ${y} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${i < shaded ? color : '#fff'}" ${S} stroke-width="2.5"/>`;
  }
  return p;
}
// several circles each cut into `parts`, total shaded `num` parts
export function fractionCircles(parts, num, count, { color = '#e8b341', label = '' } = {}) {
  const r = 38, gap = 96;
  let g = '';
  for (let i = 0; i < count; i++) g += fractionCircle(parts, Math.max(0, Math.min(parts, num - i * parts)), { r, color, x: 50 + i * gap, y: 50 });
  return svg(`0 0 ${count * gap + 4} 100`, g, label, `style="max-width:${count * 120}px"`);
}
// prata: round flatbread with crispy swirl, cut into parts, `eaten` parts missing
export function prata(x, y, parts, eaten = 0, r = 46) {
  let p = `<ellipse cx="${x}" cy="${y + 8}" rx="${r + 14}" ry="${r * .55 + 8}" fill="#fff" ${S}/>`;
  for (let i = eaten; i < parts; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
    const pt = a => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * .55 * Math.sin(a)).toFixed(1)}`;
    p += `<path d="M${x} ${y} L${pt(a0)} A${r} ${r * .55} 0 0 1 ${pt(a1)} Z" fill="#f2b65a" stroke="#b77a2a" stroke-width="2"/>`;
  }
  if (eaten < parts) p += `<path d="M${x - r * .5} ${y} q${r * .5} -${r * .32} ${r} 0 M${x - r * .3} ${y + 8} q${r * .3} -${r * .2} ${r * .6} 0" fill="none" stroke="#d8933b" stroke-width="2.2"/>`;
  return p;
}
export function cup(x, y, level, { w = 40, h = 56, color = '#dc7a93' } = {}) {
  const c = id('cup');
  const d = `M${x} ${y} h${w} l-5 ${h} h-${w - 10}z`;
  return `<defs><clipPath id="${c}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#fff"/>
    <rect x="${x - 2}" y="${y + h * (1 - level)}" width="${w + 4}" height="${h * level + 2}" fill="${color}" clip-path="url(#${c})"/>
    <path d="${d}" fill="none" ${S}/>`;
}
export function bottle(x, y, { color = '#dc7a93', label = '1 L' } = {}) {
  return `<g transform="translate(${x} ${y})"><path d="M14 0 h20 v14 q14 8 14 26 v66 q0 10 -10 10 h-32 q-10 0 -10 -10 v-66 q0 -18 14 -26z" fill="#fff" ${S}/>
    <path d="M3 50 h42 v56 q0 7 -7 7 h-28 q-7 0 -7 -7z" fill="${color}"/><path d="M14 0 h20 v14 q14 8 14 26 v66 q0 10 -10 10 h-32 q-10 0 -10 -10 v-66 q0 -18 14 -26z" fill="none" ${S}/>
    <rect x="12" y="-8" width="24" height="10" rx="3" fill="#1f7a74" ${S}/>
    <rect x="6" y="62" width="36" height="22" rx="5" fill="#fff"/><text x="24" y="78" text-anchor="middle" font-family="Cabin" font-weight="800" font-size="14" fill="${INK}">${label}</text></g>`;
}
// matchstick squares in a row
export function matchSquares(n, { unit = 46, x0 = 14, y0 = 14 } = {}) {
  const stick = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b98a4a" stroke-width="10" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f3d29b" stroke-width="6.5" stroke-linecap="round"/>`;
  let s = '';
  for (let i = 0; i <= n; i++) s += stick(x0 + i * unit, y0 + unit - 4, x0 + i * unit, y0 + 4);
  for (let i = 0; i < n; i++) { s += stick(x0 + i * unit + 4, y0, x0 + (i + 1) * unit - 4, y0); s += stick(x0 + i * unit + 4, y0 + unit, x0 + (i + 1) * unit - 4, y0 + unit); }
  return s;
}
export function matchPattern(ns = [1, 2, 3]) {
  let x = 0, g = '';
  const u = 40;
  for (const n of ns) {
    g += `<g transform="translate(${x} 0)">${matchSquares(n, { unit: u })}<text x="${14 + n * u / 2}" y="${u + 48}" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="16" fill="${INK}">${n} square${n > 1 ? 's' : ''}</text></g>`;
    x += n * u + 50;
  }
  return svg(`0 0 ${x} ${u + 60}`, g, 'Squares made with ice-cream sticks', `style="max-width:${x * 1.15}px"`);
}
// labelled bar for simple bar models
export function bars(rows, { unitW = 26, label = '' } = {}) {
  // rows: [{name, units, color, extra:'text'}]
  const h = 30, gap = 16, x0 = 90;
  let g = '';
  rows.forEach((r, i) => {
    const y = 10 + i * (h + gap);
    g += `<text x="${x0 - 10}" y="${y + 21}" text-anchor="end" font-family="Cabin" font-weight="800" font-size="15" fill="${INK}">${r.name}</text>`;
    for (let u = 0; u < r.units; u++) g += `<rect x="${x0 + u * unitW}" y="${y}" width="${unitW}" height="${h}" fill="${r.color}" ${S} stroke-width="2.2"/>`;
    if (r.tail) g += `<rect x="${x0 + r.units * unitW}" y="${y}" width="${r.tail.w}" height="${h}" fill="${r.tail.color || '#fff'}" ${S} stroke-width="2.2" stroke-dasharray="${r.tail.dash ? '5 4' : ''}"/>`;
    if (r.extra) g += `<text x="${x0 + r.units * unitW + (r.tail ? r.tail.w : 0) + 10}" y="${y + 21}" font-family="Cabin" font-weight="800" font-size="15" fill="${INK}">${r.extra}</text>`;
  });
  const W = x0 + Math.max(...rows.map(r => r.units * unitW + (r.tail ? r.tail.w : 0))) + 120;
  return svg(`0 0 ${W} ${rows.length * (h + gap) + 10}`, g, label);
}
export const ink = INK;
export const stroke = S;

/* ---------------- extra props ---------------- */
export function balance(left, right, tilt = -8) {
  // tilt < 0: right side lower (right heavier)
  const r = tilt * Math.PI / 180, L = 120;
  const lx = 160 - L * Math.cos(r), ly = 70 - L * Math.sin(r), rx = 160 + L * Math.cos(r), ry = 70 + L * Math.sin(r);
  const pan = (x, y, t) => `<path d="M${x} ${y} l-34 50 M${x} ${y} l34 50" stroke="${INK}" stroke-width="2.5"/>
    <path d="M${x - 46} ${y + 50} h92 q-6 22 -46 22 q-40 0 -46 -22z" fill="#f0c56b" ${S}/>
    <rect x="${x - 40}" y="${y + 6}" width="80" height="38" rx="10" fill="#fff" ${S}/>
    <text x="${x}" y="${y + 33}" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="${String(t).length > 4 ? 17 : 22}" fill="${INK}">${t}</text>`;
  return `<path d="M130 230 h60 l-12 -150 h-36z" fill="#7a3f7d" ${S}/><rect x="110" y="226" width="100" height="14" rx="6" fill="#552a58" ${S}/>
    <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#d8a9c8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="160" cy="70" r="10" fill="#f0c56b" ${S}/>${pan(lx, ly, left)}${pan(rx, ry, right)}`;
}
export function kopi(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h44 l-6 46 h-32z" fill="#fff" ${S}/><path d="M3 8 h38 l-4 34 h-30z" fill="#a8693d"/>
   <path d="M44 12 q16 2 10 18 q-4 6 -12 4" fill="none" ${S}/><ellipse cx="22" cy="50" rx="34" ry="6" fill="#fff" ${S}/>
   <path d="M14 -10 q-6 -8 0 -14 M28 -10 q-6 -8 0 -14" fill="none" stroke="#b9c3d6" stroke-width="3" stroke-linecap="round"/></g>`;
}
export function kayaToast(x, y, s = 1) {
  const slice = dy => `<path d="M0 ${dy} h70 q8 0 8 -8 v-4 q0 -14 -14 -14 h-58 q-14 0 -14 14 v4 q0 8 8 8z" fill="#f6c779" ${S}/><path d="M4 ${dy - 9} h62" stroke="#3c9a5f" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="38" cy="8" rx="56" ry="10" fill="#fff" ${S}/>${slice(0)}${slice(-16)}</g>`;
}
export function eggs(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="24" ry="9" fill="#fff" ${S}/><ellipse cx="-8" cy="-6" rx="9" ry="7" fill="#fff8e6" ${S} stroke-width="2"/><ellipse cx="9" cy="-6" rx="9" ry="7" fill="#fff8e6" ${S} stroke-width="2"/><circle cx="-8" cy="-6" r="3" fill="#f2b632"/><circle cx="9" cy="-6" r="3" fill="#f2b632"/></g>`;
}
export function mysteryBox(x, y, label = 'n', s = 1, color = '#7a3f7d') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14 l40 -14 l40 14 v52 l-40 14 l-40 -14z" fill="${color}" ${S}/><path d="M0 14 l40 14 l40 -14 M40 28 v52" fill="none" ${S}/>
    <path d="M0 14 l40 14 v52 l-40 -14z" fill="#fff" opacity=".18"/>
    <text x="20" y="62" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="30" fill="#fff" font-style="italic">${label}</text>
    <text x="60" y="62" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="26" fill="#fff">?</text></g>`;
}
// kueh pieces
export const KUEH = {
  ondeh: (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4fae5a" ${S} stroke-width="2"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .22}" fill="#fff" opacity=".8"/><circle cx="${x + r * .2}" cy="${y + r * .1}" r="${r * .18}" fill="#fff" opacity=".8"/>`,
  lapis: (x, y, r = 9) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="3" fill="#dc7a93" ${S} stroke-width="2"/><path d="M${x - r} ${y - r / 3} h${2 * r} M${x - r} ${y + r / 3} h${2 * r}" stroke="#fff" stroke-width="2.4"/>`,
  tart: (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3c46b" ${S} stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="#e98a1f"/>`,
};
export function kuehBox(x, y, counts, { w = 120, h = 74, title = '' } = {}) {
  // counts: {ondeh, lapis, tart}
  let items = [];
  for (const k of ['ondeh', 'lapis', 'tart']) for (let i = 0; i < (counts[k] || 0); i++) items.push(k);
  const cols = Math.max(1, Math.ceil(Math.sqrt(items.length * w / h)));
  const sx = (w - 16) / cols, rows = Math.ceil(items.length / cols), sy = rows ? (h - 16) / rows : 0;
  const r = Math.min(9, sx * .42, sy * .42 || 9);
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff6e4" ${S}/>`;
  items.forEach((k, i) => { const cx = x + 8 + sx * (i % cols) + sx / 2, cy = y + 8 + sy * Math.floor(i / cols) + sy / 2; g += KUEH[k](cx, cy, r); });
  if (title) g += `<text x="${x + w / 2}" y="${y + h + 20}" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="15" fill="${INK}">${title}</text>`;
  return g;
}

export function table(x, y, w = 260) {
  return `<rect x="${x}" y="${y}" width="${w}" height="14" rx="6" fill="#c98b55" ${S}/><rect x="${x + 20}" y="${y + 14}" width="12" height="60" fill="#a86f3f" ${S}/><rect x="${x + w - 32}" y="${y + 14}" width="12" height="60" fill="#a86f3f" ${S}/>`;
}
export function puddle(x, y, w = 90) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 8}" fill="#8cc9ff" ${S} stroke-width="2"/><path d="M${x - w / 4} ${y - 2} q8 -4 16 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
}
