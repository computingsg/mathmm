// Drawings for the "Maths in Life" pages. Words are written in English; the Burmese comes from i18n/my/labels/life.json.
import { svg } from '../art.js';
import { dataTable } from '../datatable.js';
export { svg };
export const INK = '#2b1b17';
export const C = { red: '#cf3f2e', gold: '#e8b341', green: '#5b8f3a', blue: '#3f7fb0', plum: '#7a3f7d', teal: '#1f7a74', ochre: '#c98a1b', cream: '#fff8e6', wood: '#b9793f' };
const S = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
export const T = (x, y, s, { size = 16, fill = INK, a = 'middle', w = 700 } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Cabin, sans-serif" font-weight="${w}" font-size="${size}" fill="${fill}">${s}</text>`;
export const table = (head, rows, cls = '') => `<table class="tbl${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;

// ---- tea shop ----
const stool = (x, y, c) => `<path d="M${x - 11} ${y + 6} l-5 22 M${x + 11} ${y + 6} l5 22 M${x - 13} ${y + 19} h26" fill="none" ${S}/><rect x="${x - 17}" y="${y - 5}" width="34" height="12" rx="5" fill="${c}" ${S}/>`;
// Ten places in two rows of five; n of them have a stool. extra stools stand apart on the right.
export function tenStools(n, extra = 0, label = '') {
  let g = `<rect x="6" y="6" width="258" height="118" rx="12" fill="${C.cream}" ${S}/>`;
  for (let i = 0; i < 10; i++) {
    const x = 34 + (i % 5) * 51, y = 28 + Math.floor(i / 5) * 56;
    g += i < n ? stool(x, y, C.red) : `<rect x="${x - 17}" y="${y - 8}" width="34" height="38" rx="6" fill="none" stroke="${C.ochre}" stroke-width="2" stroke-dasharray="4 5"/>`;
  }
  for (let i = 0; i < extra; i++) g += stool(304 + (i % 3) * 48, 28 + Math.floor(i / 3) * 56, C.blue);
  const W = extra ? 304 + Math.min(extra, 3) * 48 - 18 : 270;
  return svg(`0 0 ${W} 130`, g, label || `Ten places with ${n} red stools${extra ? ` and ${extra} blue stools beside them` : ''}`, `style="max-width:${W * 1.15}px"`);
}

// ---- number cards: keep = show the digits exactly as written, whichever digits the page uses ----
export const keep = s => `<span data-keep-digits>${s}</span>`;
export function digitChart() {
  const g = [...'0123456789'].map((d, i) => {
    const x = 8 + (i % 5) * 68, y = 8 + Math.floor(i / 5) * 92;
    return `<rect x="${x}" y="${y}" width="60" height="84" rx="10" fill="${C.cream}" ${S}/><path d="M${x} ${y + 48} h60" stroke="${C.gold}" stroke-width="2"/>${T(x + 30, y + 31, String.fromCharCode(0x1040 + i), { size: 26, fill: C.red })}${T(x + 30, y + 74, d, { size: 24 })}`;
  }).join('');
  return svg('0 0 348 192', `<g data-keep-digits>${g}</g>`, 'The ten Burmese digits above the digits 0 to 9', 'style="max-width:420px"');
}
export const card = s => svg('0 0 150 74', `<g data-keep-digits><rect x="6" y="6" width="138" height="62" rx="10" fill="${C.red}" ${S}/><rect x="13" y="13" width="124" height="48" rx="6" fill="none" stroke="${C.gold}" stroke-width="2"/>${T(75, 41, s, { size: 31, fill: '#fff8e6' })}</g>`, 'A sign with a number in Burmese digits', 'style="max-width:190px"');

// ---- eight signs, seven days ----
export const SIGNS = [['Sunday', 'garuda', C.gold], ['Monday', 'tiger', C.ochre], ['Tuesday', 'lion', C.red], ['Wednesday morning', 'elephant with tusks', C.teal], ['Wednesday afternoon', 'elephant without tusks', C.blue], ['Thursday', 'rat', C.plum], ['Friday', 'guinea pig', C.green], ['Saturday', 'naga', '#4a5a8a']];
export function signChart() {
  const g = SIGNS.map(([d, a, c], i) => {
    const x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 62;
    return `<rect x="${x}" y="${y}" width="188" height="54" rx="10" fill="${C.cream}" ${S}/><rect x="${x}" y="${y}" width="12" height="54" rx="5" fill="${c}" ${S}/>${T(x + 100, y + 23, d, { size: 15 })}${T(x + 100, y + 43, a, { size: 14, w: 600, fill: '#6b554b' })}`;
  }).join('');
  return svg('0 0 400 256', g, 'Eight cards: each day of the week with its animal, and two cards for Wednesday', 'data-roomy style="max-width:470px"');
}

// ---- picture graph: rows [label, value]; one cup stands for `key` ----
const cup = (x, y, half) => { const c = half ? `<clipPath id="hc${x}${y}"><rect x="${x - 16}" y="${y - 16}" width="16" height="34"/></clipPath>` : ''; return `${c}<g ${half ? `clip-path="url(#hc${x}${y})"` : ''}><path d="M${x - 11} ${y - 8} h22 l-3 18 q-8 4 -16 0z" fill="#e7b987" ${S}/><path d="M${x - 11} ${y - 8} h22" ${S}/><path d="M${x + 10} ${y - 4} q8 1 -1 9" fill="none" ${S}/></g>`; };
const cups = n => `${Math.floor(n)}${n % 1 ? '½' : ''}`;
export function pictograph(rows, key) {
  let g = `<rect x="4" y="4" width="412" height="${rows.length * 44 + 52}" rx="12" fill="${C.cream}" ${S}/><path d="M128 14 v${rows.length * 44 + 2}" ${S}/>`;
  rows.forEach(([l, v], r) => {
    const y = 36 + r * 44; g += T(118, y + 5, l, { a: 'end', size: 15 });
    for (let i = 0; i < Math.floor(v / key); i++) g += cup(152 + i * 38, y, false);
    if (v % key) g += cup(152 + Math.floor(v / key) * 38, y, true);
  });
  const y = rows.length * 44 + 36; g += cup(150, y, false) + T(172, y + 6, `= ${key} orders`, { a: 'start', size: 15 });
  return svg(`0 0 420 ${rows.length * 44 + 60}`, g, `Picture graph of tea shop orders. ${rows.map(([l, v]) => `${l}: ${cups(v / key)}`).join(', ')}. One cup stands for ${key} orders.`, 'style="max-width:480px"')
    + dataTable(['Food or drink', 'Cups in the graph'], rows.map(([l, v]) => [l, cups(v / key)]), `One cup stands for ${key} orders.`);
}
export function tally(n) {
  let g = '', x = 14;
  for (let k = 0; k < n; k += 5) { const m = Math.min(5, n - k); for (let i = 0; i < Math.min(m, 4); i++) g += `<path d="M${x + i * 12} 10 v40" ${S} stroke-width="4"/>`; if (m === 5) g += `<path d="M${x - 7} 42 L${x + 43} 16" ${S} stroke-width="4"/>`; x += 72; }
  return svg(`0 0 ${x} 60`, g, 'Tally marks', `style="max-width:${x * 1.1}px"`);
}

// ---- five-day market ----
export const PLACES = ['Nyaungshwe', 'Nampan', 'Heho', 'Kalaw', 'Indein'];
export const marketTable = () => table(['Market day', '1', '2', '3', '4', '5', '6', '7'], [['Place', ...PLACES, 'Nyaungshwe', 'Nampan']], ' tight');
export function marketRing() {
  const cols = [C.red, C.gold, C.green, C.blue, C.plum];
  const g = PLACES.map((p, i) => { const a = (i * 72 - 90) * Math.PI / 180, x = 180 + 118 * Math.cos(a), y = 150 + 104 * Math.sin(a); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-40 -6 L0 -34 L40 -6z" fill="${cols[i]}" ${S}/><rect x="-32" y="-6" width="64" height="34" fill="${C.cream}" ${S}/>${T(0, 19, i + 1, { size: 20 })}${T(0, 46, p, { size: 15 })}</g>`; }).join('');
  const arrow = Array.from({ length: 5 }, (_, i) => { const a = (i * 72 - 54) * Math.PI / 180; return `<g transform="translate(${(180 + 62 * Math.cos(a)).toFixed(1)} ${(152 + 56 * Math.sin(a)).toFixed(1)}) rotate(${i * 72 + 36})"><path d="M-9 -7 L7 0 L-9 7" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`; }).join('');
  return svg('0 0 360 300', g + arrow, 'Five market stalls in a ring, numbered 1 to 5', 'style="max-width:400px"');
}

// ---- chance: a bag of thread balls, and a parasol to spin ----
export function bag(list) {
  let i = 0; const balls = [];
  for (const [c, n] of list) for (let k = 0; k < n; k++) balls.push(c);
  const g = balls.map(c => { const x = 48 + (i % 5) * 30, y = 128 - Math.floor(i / 5) * 30; i++; return `<circle cx="${x}" cy="${y}" r="13" fill="${C[c]}" ${S}/><path d="M${x - 9} ${y - 4} q9 7 18 0 M${x - 9} ${y + 5} q9 -7 18 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>`; }).join('');
  return svg('0 0 216 160', `<path d="M30 40 Q14 150 46 152 H170 Q202 150 186 40 Q108 56 30 40z" fill="#f3dfb8" ${S}/><path d="M30 40 Q108 22 186 40 Q108 58 30 40z" fill="#e2c68e" ${S}/>${g}`, 'A cloth bag with coloured balls of thread', 'style="max-width:230px"');
}
export function spinner(list) {
  const n = list.length, p = a => `${(90 * Math.sin(a)).toFixed(1)} ${(-90 * Math.cos(a)).toFixed(1)}`;
  const g = list.map((c, i) => `<path d="M0 0 L${p(i * 2 * Math.PI / n)} A90 90 0 0 1 ${p((i + 1) * 2 * Math.PI / n)}z" fill="${C[c]}" ${S}/>`).join('');
  return svg('-100 -116 200 216', `${g}<circle r="10" fill="${INK}"/><path d="M-10 -114 h20 l-10 20z" fill="${INK}"/>`, 'A parasol with eight coloured parts, and a pointer above it', 'style="max-width:210px"');
}

// ---- viss and ticals ----
export function scales(left, right) {
  const pan = (x, s) => `<path d="M${x} 62 L${x - 44} 126 H${x + 44}z" fill="none" ${S}/><path d="M${x - 50} 126 h100 q-6 22 -50 22 q-44 0 -50 -22z" fill="${C.gold}" ${S}/>${s.map((l, i) => `<rect x="${x - s.length * 23 + i * 46 + 2}" y="92" width="42" height="33" rx="6" fill="${i % 2 ? C.teal : C.red}" ${S}/>${T(x - s.length * 23 + i * 46 + 23, 114, l, { size: l.length > 3 ? 11 : 15, fill: '#fff' })}`).join('')}`;
  return svg('0 0 340 216', `<path d="M170 34 V196 M120 200 H220" ${S} stroke-width="8"/><path d="M70 62 H270" ${S} stroke-width="7"/><circle cx="170" cy="50" r="13" fill="${C.gold}" ${S}/>${pan(78, left)}${pan(262, right)}`, 'Balance scales with weights on both pans', 'style="max-width:360px"');
}

// ---- rain (whole millimetres, 1981 to 2010 averages) ----
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const RAIN = { Yangon: [0, 3, 12, 38, 328, 566, 606, 571, 394, 200, 59, 7], Mandalay: [1, 4, 6, 40, 130, 100, 75, 133, 157, 131, 36, 5] };
export function rainGraph(cities = ['Yangon', 'Mandalay']) {
  const X = i => 58 + i * 34, Y = v => 236 - v / 3; let g = '';
  for (let v = 0; v <= 600; v += 100) g += `<path d="M46 ${Y(v)} H446" stroke="#d9c39a" stroke-width="1.2"/>${T(40, Y(v) + 5, v, { size: 13, a: 'end', w: 600 })}`;
  MONTHS.forEach((m, i) => { g += T(X(i), 256, m, { size: 12.5, w: 600 }); });
  const col = { Yangon: C.blue, Mandalay: C.red };
  cities.forEach((c, k) => {
    g += `<path d="M${RAIN[c].map((v, i) => `${X(i)} ${Y(v).toFixed(1)}`).join(' L')}" fill="none" stroke="${col[c]}" stroke-width="3.4" stroke-linejoin="round"/>` + RAIN[c].map((v, i) => (k ? `<rect x="${X(i) - 4}" y="${(Y(v) - 4).toFixed(1)}" width="8" height="8" fill="${col[c]}"/>` : `<circle cx="${X(i)}" cy="${Y(v).toFixed(1)}" r="4.6" fill="${col[c]}"/>`)).join('');
    g += `<rect x="${330}" y="${18 + k * 24}" width="16" height="6" fill="${col[c]}"/>` + T(352, 26 + k * 24, c, { size: 14, a: 'start', fill: col[c] });
  });
  return svg('0 0 456 268', `<rect width="456" height="268" rx="12" fill="${C.cream}"/>${g}${T(46, 20, 'Rain (mm)', { size: 13, a: 'start' })}<path d="M46 30 V236 H446" fill="none" ${S}/>`, 'Line graph of the rain each month in ' + cities.join(' and ') + '. The scale goes from 0 to 600 mm in steps of 100. The table below has the numbers.', 'style="max-width:560px"')
    + dataTable(['Rain (mm)', ...cities], MONTHS.map((m, i) => [m, ...cities.map(c => RAIN[c][i])]));
}
export const rainTable = () => table(['Rain (mm)', ...MONTHS], Object.entries(RAIN).map(([c, v]) => [c, ...v]), ' tight');

// ---- parasol ribs: n ribs; mark = [i, j] shows the angle between ribs i and j ----
export function ribs(n, { mark = null, label = '', chord = false } = {}) {
  const P = (i, r = 100) => { const a = i * 2 * Math.PI / n; return [r * Math.sin(a), -r * Math.cos(a)].map(v => v.toFixed(1)).join(' '); };
  let g = chord ? `<path d="M${Array.from({ length: n }, (_, i) => P(i)).join(' L')}z" fill="#f6d9c4" ${S}/>` : `<circle r="100" fill="#f6d9c4" ${S}/>`;
  for (let i = 0; i < n; i++) g += `<path d="M0 0 L${P(i)}" stroke="${mark && mark.includes(i) ? C.red : INK}" stroke-width="${mark && mark.includes(i) ? 5 : 2.4}"/>`;
  if (mark) g += `<path d="M0 0 L${P(mark[0], 40)} A40 40 0 0 1 ${P(mark[1], 40)}z" fill="${C.gold}" ${S}/>` + (label ? (() => { const a = (mark[0] + mark[1]) / 2 * 2 * Math.PI / n; return `<circle cx="${(62 * Math.sin(a)).toFixed(1)}" cy="${(-62 * Math.cos(a)).toFixed(1)}" r="13" fill="#fff"/>` + T((62 * Math.sin(a)).toFixed(1), (-62 * Math.cos(a) + 6).toFixed(1), label, { size: 17 }); })() : '');
  return svg('-108 -108 216 216', g + `<circle r="7" fill="${INK}"/>`, `A parasol seen from above with ${n} ribs`, 'style="max-width:240px"');
}

// ---- pie chart: parts [label, percent, colour] ----
export function pie(parts) {
  let a = 0, g = ''; const p = (t, r) => [r * Math.sin(t), -r * Math.cos(t)];
  for (const [l, v, c] of parts) {
    const b = a + v / 50 * Math.PI, m = (a + b) / 2, [x1, y1] = p(a, 100), [x2, y2] = p(b, 100), [tx, ty] = p(m, 62);
    g += `<path d="M0 0 L${x1.toFixed(1)} ${y1.toFixed(1)} A100 100 0 ${v > 50 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}z" fill="${C[c]}" ${S}/>` + T(tx.toFixed(1), ty.toFixed(1), l, { size: 15, fill: '#fff' }) + T(tx.toFixed(1), (ty + 19).toFixed(1), v + '%', { size: 16, fill: '#fff' }); a = b;
  }
  return svg('-106 -106 212 212', g, `Pie chart of a tea shop’s sales: ${parts.map(([l, v]) => `${l} ${v}%`).join(', ')}`, 'style="max-width:300px"');
}

// ---- rice measures ----
export function measures() {
  const tin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-30" width="32" height="32" fill="#d9d2c4" ${S}/><ellipse cx="0" cy="-30" rx="16" ry="5" fill="#fffdf6" ${S}/></g>`;
  return svg('0 0 420 170', `<path d="M20 44 L34 136 q46 14 92 0 L140 44z" fill="${C.wood}" ${S}/><ellipse cx="80" cy="44" rx="60" ry="15" fill="#fffdf6" ${S}/><path d="M27 84 q53 16 106 0 M31 110 q49 15 98 0" fill="none" ${S}/>
    <path d="M214 84 L222 134 q26 8 52 0 L282 84z" fill="${C.red}" ${S}/><ellipse cx="248" cy="84" rx="34" ry="9" fill="#fffdf6" ${S}/>${tin(366, 134, 1)}
    ${T(80, 164, '1 tin')}${T(248, 164, '1 pyi')}${T(366, 164, '1 milk tin')}${T(177, 100, '= 16 ×', { size: 17, fill: C.red })}${T(318, 118, '= 8 ×', { size: 17, fill: C.red })}`, 'A big basket of rice holds 16 pyi, and a pyi holds 8 milk tins', 'data-roomy style="max-width:480px"');
}
