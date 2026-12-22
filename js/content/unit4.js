// Unit 4 · Logical Thinking (part 1: t09–t11) — original content, Myanmar context.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HF = 'font-family="Cabin, sans-serif" font-weight="800"';
const NF = 'font-family="Cabin, sans-serif" font-weight="800"';

/* ===================== shared helpers ===================== */
// Simple HTML table. head: [..], rows: [[..],..]; cells may be {v, cls}
function tbl(head, rows, caption = '', compact = false) {
  const pad = compact ? ' style="padding:5px 7px"' : '';
  const cell = (c, tag) => (c && typeof c === 'object') ? `<${tag} class="${c.cls || ''}"${pad}>${c.v}</${tag}>` : `<${tag}${pad}>${c}</${tag}>`;
  return `<table class="tbl"${compact ? ' style="font-size:15px"' : ''}>${head ? `<thead><tr>${head.map(h => cell(h, 'th')).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => cell(c, i === 0 ? 'th' : 'td')).join('')}</tr>`).join('')}</tbody></table>${caption ? `<small>${caption}</small>` : ''}`;
}
const YES = { v: '<b style="color:#0f7a73;font-size:1.2em">✓</b>', cls: 'hl' }, NO = '<b style="color:#d6453a;font-size:1.2em">✗</b>';

// Step pictures must not widen the speech bubble on phones: this wrapper adds no width of its own.
const fit = html => `<div style="width:0;min-width:100%;overflow-x:auto">${html}</div>`;

/* ---------- t09 helpers ---------- */
// Gantt / timeline chart. rows: [{label, bars:[{s,e,t,c}]}], T: total minutes
function gantt(rows, T, { unit = 34, label = 'Timeline', end = true, tick = 1, maxw } = {}) {
  const L = Math.max(60, 18 + 9.5 * Math.max(...rows.map(r => r.label.length))), rh = 36, gap = 10, top = 10;
  const W = L + T * unit + 26, axisY = top + rows.length * (rh + gap) + 2, H = axisY + 34;
  let g = '';
  rows.forEach((r, i) => {
    const y = top + i * (rh + gap);
    g += `<text x="${L - 10}" y="${y + rh / 2 + 6}" text-anchor="end" ${NF} font-size="17" fill="${INK}">${r.label}</text>`;
    g += `<rect x="${L}" y="${y}" width="${T * unit}" height="${rh}" rx="6" fill="#f4f6fb"/>`;
    for (const b of r.bars) {
      const x = L + b.s * unit, w = (b.e - b.s) * unit;
      g += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${rh - 2}" rx="6" fill="${b.c}" stroke="${INK}" stroke-width="2.2"/>`;
      if (b.t) g += `<text x="${x + w / 2}" y="${y + rh / 2 + 5}" text-anchor="middle" ${NF} font-size="${b.fs || 15}" fill="${b.light ? '#fff' : INK}">${b.t}</text>`;
    }
  });
  g += `<line x1="${L}" y1="${axisY}" x2="${L + T * unit}" y2="${axisY}" stroke="${INK}" stroke-width="2.5"/>`;
  for (let m = 0; m <= T; m += tick) {
    const x = L + m * unit;
    g += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 6}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${axisY + 22}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${m}</text>`;
  }
  g += `<text x="${L - 10}" y="${axisY + 22}" text-anchor="end" ${NF} font-size="15" fill="#5d6b88">min</text>`;
  if (end) g += `<line x1="${L + T * unit}" y1="${top - 6}" x2="${L + T * unit}" y2="${axisY}" stroke="#d6453a" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${maxw || Math.round(W * 1.1)}px"`);
}
const C = { hand: '#e8b341', mach: '#9fd8ff', wait: '#ffd2cc', ok: '#bfe9e6', grape: '#d9d0ff', leaf: '#c8efd5' };

function kettle(x, y, s = 1, steam = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${steam ? `<path d="M58 -18 q-8 -10 0 -20 q8 -10 0 -20 M72 -14 q-8 -10 0 -20" fill="none" stroke="#b9c3d6" stroke-width="4" stroke-linecap="round"/>` : ''}
    <path d="M10 70 q-6 -50 18 -62 h28 q24 12 18 62z" fill="#e8eef8" ${S}/>
    <path d="M74 34 q20 -6 26 -26 l6 4 q-4 26 -30 34z" fill="#e8eef8" ${S}/>
    <path d="M24 8 q20 -26 40 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M24 8 q20 -26 40 0" fill="none" stroke="#cf3f2e" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="34" y="0" width="16" height="9" rx="3" fill="#cf3f2e" ${S} stroke-width="2.4"/>
    <rect x="2" y="68" width="82" height="10" rx="4" fill="#5d6b88" ${S} stroke-width="2.4"/>
    <circle cx="20" cy="60" r="3.5" fill="#5b8f3a"/></g>`;
}
function pan(x, y, s = 1, n = 2) {
  const k = n === 3 ? .74 : 1;
  const pr = (cx, cy) => `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})"><ellipse cx="${cx}" cy="${cy}" rx="30" ry="15" fill="#f2b65a" stroke="#b77a2a" stroke-width="2.4"/><path d="M${cx - 16} ${cy} q16 -9 32 0 M${cx - 9} ${cy + 6} q9 -5 18 0" fill="none" stroke="#d8933b" stroke-width="2.2" stroke-linecap="round"/></g>`;
  const spots = n === 3 ? [[-47, 2], [0, 2], [47, 2]] : [[-33, 2], [33, 2]];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="78" y="-6" width="58" height="14" rx="7" fill="#3b3f58" ${S}/>
    <ellipse cx="0" cy="6" rx="86" ry="38" fill="#3b3f58" ${S}/><ellipse cx="0" cy="2" rx="74" ry="30" fill="#5d6b88"/>
    ${spots.slice(0, n).map(([dx, dy]) => pr(dx, dy)).join('')}</g>`;
}
function bridgeArt() {
  const ppl = [['Eh Wah', 1, '#3f7fb0'], ['Saw Htoo', 2, '#cf3f2e'], ['Uncle', 6, '#5b8f3a'], ['Grandma', 8, '#7a3f7d']];
  return svg('0 0 460 170', `<rect width="460" height="170" rx="16" fill="#1f2a48"/>
    <circle cx="420" cy="30" r="16" fill="#fff3b0"/><circle cx="413" cy="25" r="16" fill="#1f2a48"/>
    <path d="M196 122 q80 -10 150 0 v48 h-150z" fill="#2f6fb3"/><path d="M0 110 h204 v60 h-204z M338 110 h122 v60 h-122z" fill="#2f7a4a"/>
    <rect x="194" y="98" width="154" height="12" rx="4" fill="#c98b55" ${S}/>${[0, 1, 2, 3, 4].map(i => `<line x1="${214 + i * 28}" y1="98" x2="${214 + i * 28}" y2="110" stroke="${INK}" stroke-width="2"/>`).join('')}
    <path d="M196 98 v-26 M346 98 v-26 M196 76 q75 14 150 0" fill="none" stroke="#c98b55" stroke-width="4"/>
    ${ppl.map(([n, t, c], i) => `<circle cx="22" cy="${20 + i * 22}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/><text x="36" y="${25 + i * 22}" ${NF} font-size="15" fill="#fff">${n}: ${t} min</text>`).join('')}
    <g transform="translate(140 132) rotate(-15)"><rect x="-6" y="-6" width="34" height="13" rx="4" fill="#e8b341" ${S} stroke-width="2"/><path d="M28 -8 l22 -10 v28 l-22 -6z" fill="#fff3b0" opacity=".8"/></g>
    <text x="64" y="150" text-anchor="middle" ${NF} font-size="14" fill="#fff">1 torch</text>
    <text x="271" y="158" text-anchor="middle" ${HF} font-size="15" fill="#fff">at most 2 on the bridge</text>`, 'Four people, one torch and a narrow bamboo bridge at night', 'style="max-width:470px"');
}
const panArt = (n, label) => svg('0 0 330 100', `${pan(100, 46, .8, n)}<text x="270" y="40" text-anchor="middle" ${HF} font-size="17" fill="${INK}">each side</text><text x="270" y="66" text-anchor="middle" ${HF} font-size="24" fill="#d6453a">2 min</text>`, label, 'style="max-width:340px"');
function clock(x, y, r, mins = 10) {
  const a = mins / 60 * 2 * Math.PI - Math.PI / 2;
  let t = '';
  for (let i = 0; i < 12; i++) { const b = i * Math.PI / 6; t += `<line x1="${x + (r - 6) * Math.cos(b)}" y1="${y + (r - 6) * Math.sin(b)}" x2="${x + (r - 2) * Math.cos(b)}" y2="${y + (r - 2) * Math.sin(b)}" stroke="${INK}" stroke-width="2"/>`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S}/>${t}
    <line x1="${x}" y1="${y}" x2="${x + (r - 10) * Math.cos(a)}" y2="${y + (r - 10) * Math.sin(a)}" stroke="#cf3f2e" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="${x}" y1="${y}" x2="${x}" y2="${y - r * .45}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`;
}
function stove(x, y, w = 200) {
  return `<rect x="${x}" y="${y}" width="${w}" height="16" rx="6" fill="#c9cfdc" ${S}/><rect x="${x + 10}" y="${y + 16}" width="${w - 20}" height="44" rx="6" fill="#eef1f7" ${S}/>
    <circle cx="${x + 34}" cy="${y + 38}" r="7" fill="#fff" ${S} stroke-width="2.4"/><circle cx="${x + 60}" cy="${y + 38}" r="7" fill="#fff" ${S} stroke-width="2.4"/>`;
}
function bucket(x, y, c = '#3f7fb0') { return `<path d="M${x} ${y} h34 l-5 34 h-24z" fill="${c}" ${S}/><path d="M${x + 2} ${y} q15 -16 30 0" fill="none" ${S} stroke-width="2.4"/>`; }

/* ---------- t10 helpers ---------- */
// A small wooden house on posts; (x, y) is the ground under its middle.
function house(x, y, c = '#ffe3b3', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${[-14, -2, 10].map(p => `<rect x="${p}" y="-13" width="4" height="13" fill="#8a5a3c" stroke="${INK}" stroke-width="1.6"/>`).join('')}
    <rect x="-18" y="-33" width="36" height="21" rx="2" fill="${c}" ${S} stroke-width="2.4"/><rect x="-13" y="-28" width="8" height="8" fill="#fff7e6" stroke="${INK}" stroke-width="1.6"/><rect x="3" y="-29" width="9" height="17" fill="#7a5638" stroke="${INK}" stroke-width="1.6"/>
    <path d="M-24 -31 L-13 -48 H13 L24 -31z" fill="#c9603f" ${S} stroke-width="2.4"/></g>`;
}
function busStop(x, y, s = 1, word = 'BUS') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-52" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-15" y="-74" width="30" height="26" rx="6" fill="#1f7a74" ${S} stroke-width="2.4"/>
    <text x="0" y="-55" text-anchor="middle" ${HF} font-size="14" fill="#fff">${word}</text></g>`;
}
const BC = ['#ffe3b3', '#cdeee0', '#ffd2cc', '#dcecff', '#efe3ff', '#fff3b0'];
// pts: [{p, name, sub?, n?}] positions in m. len = road length shown.
function road(pts, len, { W = 560, stop = null, range = null, label = 'Points on a straight road', icon = 'house', showM = true, maxw, gapLabel = null, pad = 40, fs = 17 } = {}) {
  const x0 = pad, x1 = W - pad, X = p => x0 + p / len * (x1 - x0);
  const ry = 92;
  const hasN = pts.some(q => q.n);
  let g = `<rect x="16" y="${ry}" width="${W - 32}" height="22" rx="11" fill="#c9cfdc" ${S}/>
    <line x1="30" y1="${ry + 11}" x2="${W - 30}" y2="${ry + 11}" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>`;
  if (range) g += `<rect x="${X(range[0])}" y="${ry - 4}" width="${X(range[1]) - X(range[0])}" height="30" rx="8" fill="#5b8f3a" opacity=".45" stroke="#2c9654" stroke-width="2.5"/>`;
  pts.forEach((q, i) => {
    const x = X(q.p);
    if (icon === 'house') g += house(x, ry - 4, q.c || BC[i % BC.length], .9);
    else if (icon === 'dot') g += `<circle cx="${x}" cy="${ry - 16}" r="10" fill="${q.c || '#cf3f2e'}" ${S} stroke-width="2.4"/>`;
    if (q.n) g += `<rect x="${x - 22}" y="${ry - 86}" width="44" height="24" rx="12" fill="#7a3f7d" ${S} stroke-width="2"/><text x="${x}" y="${ry - 68}" text-anchor="middle" ${NF} font-size="14" fill="#fff">${q.n}</text>`;
    g += `<circle cx="${x}" cy="${ry + 11}" r="5" fill="${INK}"/>`;
    g += `<text x="${x}" y="${ry + 44}" text-anchor="middle" ${NF} font-size="${fs}" fill="${INK}">${q.name}</text>`;
    if (showM) g += `<text x="${x}" y="${ry + 63}" text-anchor="middle" ${NF} font-size="14" fill="#5d6b88">${q.sub ?? q.p + ' m'}</text>`;
  });
  if (stop != null) g += busStop(X(stop) + 34, ry + 2, .9, 'CAR');
  if (gapLabel) { const [a, b, t] = gapLabel, ya = ry - 40; g += `<path d="M${X(a)} ${ya + 8} v-8 h${X(b) - X(a)} v8" fill="none" stroke="${INK}" stroke-width="2.5"/><text x="${(X(a) + X(b)) / 2}" y="${ya - 8}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${t}</text>`; }
  const top = hasN ? 0 : gapLabel ? 34 : icon === 'dot' ? 56 : 34;
  return svg(`0 ${top} ${W} ${ry + 72 - top}`, g, label, `style="max-width:${maxw || W}px"`);
}

/* ---------- t11 helpers ---------- */
function magnifier(x, y, s = 1, rot = -35) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-8" y="34" width="16" height="56" rx="7" fill="#a86f3f" ${S}/>
    <circle cx="0" cy="0" r="38" fill="#dff3ff" opacity=".85"/><circle cx="0" cy="0" r="38" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="0" cy="0" r="38" fill="none" stroke="#e8b341" stroke-width="6"/>
    <path d="M-20 -14 q8 -14 22 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
}
function detHat(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 q40 -16 80 0 q-6 8 -40 8 q-34 0 -40 -8z" fill="#a8693d" ${S}/>
    <path d="M-28 -4 q2 -30 28 -32 q26 2 28 32 q-28 8 -56 0z" fill="#c98b55" ${S}/><path d="M-27 -10 q27 8 54 0" fill="none" stroke="#7a4a26" stroke-width="5"/></g>`;
}
function speech(x, y, w, text, c = '#fff', fs = 14) {
  return `<rect x="${x}" y="${y}" width="${w}" height="30" rx="12" fill="${c}" ${S} stroke-width="2.4"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" ${NF} font-size="${fs}" fill="${INK}">${text}</text>`;
}
// Who-said-what table
const says = rows => tbl(null, rows.map(([w, t]) => [w, `<span style="display:block;text-align:left">"${t}"</span>`]));
// Logic grid as an HTML table; marks: {'row|col': '✓' or '✗'}
function lgrid(rows, cols, marks = {}) {
  return fit(tbl(['', ...cols.map(c => c.replace(' ', '<br>'))], rows.map(r => [r.replace(' ', '&nbsp;'), ...cols.map(c => { const m = marks[r + '|' + c]; return m === '✓' ? YES : m === '✗' ? NO : '&nbsp;'; })]), '', true));
}

/* ===================== Topic 9 ===================== */
const t09 = {
  id: 't09',
  title: 'Planning Time Wisely',
  intro: 'In a busy tea shop nobody stands around waiting: the kettle boils while the palatas fry. Learn to do jobs at the same time, keep the pan full and let the quickest go first!',
  skills: ['Timelines', 'Overlapping jobs', 'Best order'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff4dd"/>
    <rect x="0" y="0" width="360" height="60" rx="20" fill="#ffe1b0"/>
    ${clock(44, 32, 22, 20)}
    <text x="78" y="42" ${HF} font-size="26" fill="#d6453a">Save time!</text>
    ${stove(22, 132, 186)}${pan(104, 112, .72, 2)}
    ${kettle(238, 70, .86)}
    <rect x="222" y="137" width="120" height="14" rx="6" fill="#c98b55" ${S}/>
    <text x="115" y="212" text-anchor="middle" ${NF} font-size="15" fill="${INK}">2 palatas at a time</text>
    <text x="282" y="176" text-anchor="middle" ${NF} font-size="15" fill="${INK}">boils by itself</text>`, 'A pan with two palatas on a tea-shop stove, a boiling kettle and a clock'),
  explore: {
    setup: 'It is Saturday morning in Bagan, and Min Thu, Nang Kham and Saw Htoo are staying with Thiri\'s family. Thiri has bought warm sticky rice and boiled peas from the seller who calls along the lane. Now she wants breakfast ready for everyone <b>as quickly as possible</b>, with hot tea. She has 6 jobs to do.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eaf6ff"/>
      <rect x="0" y="0" width="340" height="150" rx="20" fill="#dff0ff"/>
      <rect x="226" y="24" width="90" height="70" rx="8" fill="#fff" ${S}/><path d="M271 24 v70 M226 59 h90" stroke="${INK}" stroke-width="3"/>
      ${clock(150, 48, 30, 45)}
      ${kid('chloe', { x: 78, y: 120, s: .9, pose: 'think', mood: 'think' })}
      <rect x="124" y="196" width="208" height="16" rx="6" fill="#c98b55" ${S}/><rect x="134" y="212" width="188" height="80" fill="#f3d9b8" ${S}/>
      ${kettle(130, 137, .75)}
      ${A.cup(214, 156, 0, { w: 28, h: 40 })}${A.cup(246, 156, 0, { w: 28, h: 40 })}
      <ellipse cx="300" cy="192" rx="24" ry="7" fill="#fff" ${S}/><path d="M282 190 q18 -26 36 0z" fill="#fff7e6" ${S}/>
      <text x="228" y="258" text-anchor="middle" ${HF} font-size="22" fill="#0f7a73">6 jobs</text>`, 'Thiri in the kitchen with a kettle, cups and a plate of sticky rice'),
    steps: [
      { who: 'chloe', text: 'Here are my jobs. If I do them one at a time, it takes 1 + 8 + 2 + 1 + 3 + 1 = <b>16 minutes</b>. Everyone is hungry!',
        art: () => tbl(['Job', 'Time'], [
          ['Fill the kettle and put it on', '1&nbsp;min'], ['Water boils <span class="hl">(the kettle does it by itself)</span>', '8&nbsp;min'],
          ['Wash the cups', '2&nbsp;min'], ['Tip tea mix into the cups', '1&nbsp;min'], ['Put sticky rice, peas and sesame salt on the plates', '3&nbsp;min'],
          ['Pour hot water and stir (needs boiled water)', '1&nbsp;min']]) },
      { who: 'leo', mood: 'think', text: 'Look closely. While the kettle is boiling, Thiri\'s hands are <b>free</b>! Ask two questions: Which jobs need <b>me</b>? Which jobs happen <b>by themselves</b>?' },
      { who: 'weiming', text: 'So Thiri fills the kettle first. While it boils, she washes the cups, tips in the tea mix and fills the plates: 2 + 1 + 3 = 6 minutes of work. That fits inside the 8 minutes of boiling!',
        art: () => gantt([
          { label: 'Thiri', bars: [{ s: 0, e: 1, t: 'Fill', c: C.hand }, { s: 1, e: 3, t: 'Cups', c: C.hand }, { s: 3, e: 4, t: 'Tea', c: C.hand, fs: 13 }, { s: 4, e: 7, t: 'Plates', c: C.hand }, { s: 9, e: 10, t: 'Pour', c: C.hand, fs: 12 }] },
          { label: 'Kettle', bars: [{ s: 1, e: 9, t: 'Boiling…', c: C.mach }] }], 10, { label: 'Timeline: Thiri and the kettle work at the same time' }) },
      { who: 'arjun', text: 'The water is ready at the 9-minute mark. Pouring and stirring takes 1 more minute. Total: 1 + 8 + 1 = <b>10 minutes</b>. Can it be even shorter?' },
      { who: 'leo', text: 'No! The kettle can only start after it is filled, and the pouring must wait for the boiled water. That <b>chain</b> takes 1 + 8 + 1 = 10 minutes, so 10 minutes is the <b>least</b> possible time. Thiri saved 6 minutes!' },
      { who: 'aisyah', mood: 'think', text: 'After breakfast, three of us wash our plates at <b>one</b> tap in the yard. Saw Htoo needs 1 min, I need 3 min and Min Thu needs 5 min. Each person\'s time = waiting + washing. Who should go first?',
        art: () => tbl(['Order', 'Each one finishes at', 'Total'], [
          ['Longest first:<br>5, 3, 1', '5, 8, 9', '22&nbsp;min'],
          [{ v: 'Shortest first:<br>1, 3, 5', cls: 'hl' }, { v: '1, 4, 9', cls: 'hl' }, { v: '<b>14&nbsp;min</b>', cls: 'hl' }]], 'Longest first: Min Thu, Nang Kham, Saw Htoo. Shortest first: Saw Htoo, Nang Kham, Min Thu.') },
      { who: 'chloe', text: '<b>Shortest job first!</b> The first person makes everyone else wait, so let the quickest one go first. The total time is the least.' },
    ],
  },
  keys: [
    { title: 'Use the waiting time', text: 'Spot the jobs that run by themselves (a kettle, a pot of rice, clothes drying in the sun). Do other jobs while you wait.' },
    { title: 'Find the chain', text: 'Some jobs must happen in a fixed order. That chain of jobs tells you the least possible total time.' },
    { title: 'Keep the pan full', text: 'If a pan holds 2 palatas, never leave a space empty. Count the <b>sides</b> to fry, then divide by the spaces in the pan.' },
    { title: 'Shortest job first', text: 'When people share one tap, one barber or one machine, let the quickest go first. Everyone\'s total time is then the least.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Musa helps out on Saturday morning in his family\'s upstairs home in downtown Yangon. Loading the washing machine takes him <b>5 min</b>, and then the machine washes the clothes <b>by itself</b> for <b>40 min</b>. He also has to sweep the floor (<b>10 min</b>), mop the floor (<b>15 min</b>) and hang the washed clothes on the balcony (<b>10 min</b>). What is the <b>shortest</b> time Musa needs to finish all the jobs?',
      template: '{0} minutes', blanks: [{ answer: 55 }],
      hint: 'Which job happens by itself? What can Musa do while he waits? Which job has to wait for the machine?',
      solution: ['Load the machine first: 0 to 5 min.', 'While the machine washes (5 to 45 min), Musa sweeps and mops: 10 + 15 = 25 min. This fits inside the 40 min.', 'Hanging out the clothes must wait until the wash ends: 45 to 55 min.',
        gantt([{ label: 'Musa', bars: [{ s: 0, e: 5, t: 'Load', c: C.hand }, { s: 5, e: 15, t: 'Sweep', c: C.hand }, { s: 15, e: 30, t: 'Mop', c: C.hand }, { s: 45, e: 55, t: 'Hang', c: C.hand }] }, { label: 'Machine', bars: [{ s: 5, e: 45, t: 'Washing by itself', c: C.mach }] }], 55, { unit: 8, tick: 5, label: 'Timeline for Musa' }),
        'Shortest time = 5 + 40 + 10 = <b>55 minutes</b>. (One job at a time would take 80 minutes.)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At U Kumar\'s tea shop in Yangon, the pan holds <b>2 palatas</b> (flaky flatbreads) at a time. Each side of a palata needs <b>2 min</b> to fry, and both sides must be fried. What is the shortest time needed to fry <b>4 palatas</b>?',
      art: panArt(2, 'A pan holding two palatas'),
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'Fry 2 palatas on one side, then flip them over. How many rounds of 2 minutes do you need for 4 palatas?',
      solution: ['4 palatas × 2 sides = 8 sides to fry.', 'The pan fries 2 sides at a time, so we need 8 ÷ 2 = 4 rounds.', '4 rounds × 2 min = <b>8 minutes</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Three teachers reach the little photocopy shop beside their school at the same time. Daw Mya needs <b>6 min</b>, U Ba needs <b>2 min</b> and Daw Lin needs <b>4 min</b>. Each teacher\'s time = waiting time + copying time. Which order makes the <b>total</b> time of all three teachers the least?',
      options: ['Daw Mya, Daw Lin, U Ba', 'U Ba, Daw Lin, Daw Mya', 'Daw Lin, U Ba, Daw Mya', 'Daw Mya, U Ba, Daw Lin'], answer: 1,
      hint: 'Whoever goes first makes <b>everyone else</b> wait. Who should that be?',
      solution: ['Shortest job first: U Ba (2 min), Daw Lin (4 min), Daw Mya (6 min).', 'They finish at 2 min, 2 + 4 = 6 min and 6 + 6 = 12 min. Total = 2 + 6 + 12 = 20 min.', 'Longest job first gives 6 + 10 + 12 = 28 min, which is more.', 'The answer is <b>U Ba, Daw Lin, Daw Mya</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'It is the day before school opens in June. Four boys walk into Uncle Tun\'s barber shop at the same time, and Uncle Tun is the only barber. Their haircuts take <b>15 min</b>, <b>10 min</b>, <b>20 min</b> and <b>5 min</b>. Each boy\'s time in the shop = waiting time + haircut time. What is the <b>least</b> possible total time that the four boys spend in the shop altogether?',
      template: '{0} minutes', blanks: [{ answer: 100 }],
      hint: 'Shortest haircut first. Then write down the time when each boy is finished, and add them up.',
      solution: ['Best order: 5, 10, 15, 20 min.', 'Finishing times: 5 min, 5 + 10 = 15 min, 15 + 15 = 30 min, 30 + 20 = 50 min.', 'Total = 5 + 15 + 30 + 50 = <b>100 minutes</b>.', 'Another way to see it: everyone waits for the 1st haircut, so it counts 4 times. 5 × 4 + 10 × 3 + 15 × 2 + 20 × 1 = 100.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'U Kumar\'s pan holds <b>2 palatas</b> at a time, and each side needs <b>2 min</b>. Nang Kham says, "<b>3 palatas</b> will take 8 minutes, because we need two batches." Can it be done faster? What is the <b>shortest</b> time to fry 3 palatas?',
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: 'Count the sides: 3 palatas have 6 sides. Can you keep the pan full every round? You may take a palata out and put it back later.',
      solution: ['Call the palatas A, B and C. They have 3 × 2 = 6 sides to fry.',
        tbl(['Time', 'In the pan'], [['0–2&nbsp;min', 'A1, B1'], ['2–4&nbsp;min', 'A2, C1'], ['4–6&nbsp;min', 'B2, C2']], 'A1 means side 1 of palata A. In the 2nd round, B waits on a plate.', true),
        'The pan is full in every round, so 6 sides ÷ 2 = 3 rounds.', '3 rounds × 2 min = <b>6 minutes</b>. Nang Kham\'s plan leaves the pan half-empty in the second batch.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `Khine is making lunch for her father, who is working in the rice field. She will pack it in a tiffin carrier (a stack of metal lunch boxes). These are her jobs:${tbl(['Job', 'Time'], [['Wash the rice', '3&nbsp;min'], ['Cook the rice in the rice cooker (it cooks by itself)', '25&nbsp;min'], ['Pound the chilli and fish-paste dip', '8&nbsp;min'], ['Fry the fish', '6&nbsp;min'], ['Fry the eggs', '3&nbsp;min'], ['Slice the cucumber', '2&nbsp;min'], ['Pack everything into the tiffin carrier', '2&nbsp;min']])}The rice must be washed before it is cooked. Everything must be ready before she packs it. What is the <b>shortest</b> time Khine needs?`,
      template: '{0} minutes', blanks: [{ answer: 30 }],
      hint: 'Start the rice cooker as early as you can. Add up the jobs Khine can do while the rice is cooking.',
      solution: ['Wash the rice first (0 to 3 min), then switch on the rice cooker (3 to 28 min).', 'While the rice cooks, Khine pounds the dip, fries the fish, fries the eggs and slices the cucumber: 8 + 6 + 3 + 2 = 19 min. That fits inside the 25 min.',
        gantt([{ label: 'Khine', bars: [{ s: 0, e: 3, t: 'Wash', c: C.hand, fs: 11 }, { s: 3, e: 11, t: 'Dip', c: C.hand }, { s: 11, e: 17, t: 'Fish', c: C.hand }, { s: 17, e: 20, t: 'Eggs', c: C.hand }, { s: 20, e: 22, t: 'Cuc.', c: C.hand, fs: 11 }, { s: 28, e: 30, t: 'Pack', c: C.hand, fs: 11 }] }, { label: 'Cooker', bars: [{ s: 3, e: 28, t: 'Cooking by itself', c: C.mach }] }], 30, { unit: 16, tick: 5, label: 'Timeline for Khine' }),
        'At 28 min the rice is ready. Packing the tiffin carrier takes from 28 to 30 min.', 'Shortest time = 3 + 25 + 2 = <b>30 minutes</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'After the relay on Sports Day, <b>5</b> pupils ladle drinking water for their teams from <b>2</b> big clay water pots in the shade. Only one pupil can use a pot at a time. Filling their bottles takes <b>1, 2, 3, 4</b> and <b>5 min</b>. Each pupil\'s time = waiting time + filling time. What is the <b>least</b> possible total time of all 5 pupils?',
      template: '{0} minutes', blanks: [{ answer: 22 }],
      hint: 'Shortest job first again, but now there are two pots. Send the two quickest pupils first, one to each pot. Who goes next?',
      solution: ['Put the pupils in order: 1, 2, 3, 4, 5 min. Send them in turn to the two pots.',
        gantt([{ label: 'Pot A', bars: [{ s: 0, e: 1, t: '1', c: C.ok }, { s: 1, e: 4, t: '3', c: C.ok }, { s: 4, e: 9, t: '5', c: C.ok }] }, { label: 'Pot B', bars: [{ s: 0, e: 2, t: '2', c: C.grape }, { s: 2, e: 6, t: '4', c: C.grape }] }], 9, { unit: 34, label: 'Two water pots', end: false }),
        'Pot A: pupils finish at 1, 4 and 9 min. Pot B: pupils finish at 2 and 6 min.', 'Total = 1 + 4 + 9 + 2 + 6 = <b>22 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Business is good, so U Kumar buys a bigger pan. It holds <b>3 palatas</b> at a time. Each side still needs <b>2 min</b>, and a palata cannot have both sides fried at the same time. What is the shortest time to fry <b>4 palatas</b>?',
      art: panArt(3, 'A bigger pan holding three palatas'),
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: '4 palatas have 8 sides. The pan fries 3 sides per round. How many rounds do you need at least? Can you really do it in that many?',
      solution: ['4 palatas × 2 sides = 8 sides. 8 ÷ 3 = 2 remainder 2, so we need at least <b>3</b> rounds.', 'Call the palatas A, B, C and D.',
        tbl(['Time', 'In the pan'], [['0–2&nbsp;min', 'A1, B1, C1'], ['2–4&nbsp;min', 'A2, B2, D1'], ['4–6&nbsp;min', 'C2, D2']], 'A1 means side 1 of palata A.', true),
        'So 3 rounds × 2 min = <b>6 minutes</b>. (Frying 3 first and then 1 more would take 8 min.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A family near Hpa-An is walking home at night after the Kayin New Year dancing. They reach a narrow bamboo bridge over a stream. At most <b>2</b> people can be on the bridge at a time, and they have only <b>1 torch</b>. Anyone on the bridge must have the torch, so someone has to bring it back each time. Crossing takes Eh Wah <b>1 min</b>, Saw Htoo <b>2 min</b>, Uncle <b>6 min</b> and Grandma <b>8 min</b>. Two people crossing together walk at the speed of the slower one. What is the <b>shortest</b> time for all four to cross?',
      art: bridgeArt(),
      template: '{0} minutes', blanks: [{ answer: 15 }],
      hint: 'The two slowest walkers should cross <b>together</b>, so their slow times overlap. Make sure a fast walker is waiting on the far side to bring the torch back.',
      solution: ['Eh Wah and Saw Htoo cross: 2 min.', 'Eh Wah brings the torch back: 1 min.', 'Uncle and Grandma cross together: 8 min.', 'Saw Htoo brings the torch back: 2 min.', 'Eh Wah and Saw Htoo cross again: 2 min.',
        'Total = 2 + 1 + 8 + 2 + 2 = <b>15 minutes</b>. (If Eh Wah walks with each person and brings the torch back each time, it takes 2 + 1 + 6 + 1 + 8 = 18 min.)'] },
  ],
  adult: '<b>What it builds:</b> Reading a set of jobs, deciding which can overlap and which must wait, and adding times to find the shortest plan. <b>Common mistakes:</b> Adding up all the times without noticing that some jobs overlap. In the pan questions, thinking that a palata must have both sides fried before the next one goes in. <b>Tip:</b> Before cooking a meal together, ask your child which jobs can be done while the rice cooks, and draw a timeline with one row for each person or pot. <b>Where the idea comes from:</b> People who plan factories and building work call the chain of jobs the "critical path". The questions with a bigger pan, two water pots and the bridge are extra challenges beyond ordinary school work.',
};

/* ===================== Topic 10 ===================== */
const t10 = {
  id: 't10',
  title: 'Choosing the Best Meeting Point',
  intro: 'Where should a bus stop or a village water pump go so that everyone walks the least? Not always in the middle of the road! Discover the surprising "middle person" rule.',
  skills: ['Number lines', 'Distance', 'Reasoning'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e9f7ff"/>
    ${A.cloud(20, 18, .8)}${A.cloud(250, 12, .65)}
    <path d="M0 130 h360 v70 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#9edcaa"/>
    ${A.shophouse(26, 52, 58, 88, '#ffe3b3', 5)}${A.shophouse(150, 40, 60, 100, '#cdeee0', 6)}${A.shophouse(282, 60, 56, 80, '#ffd2cc', 5)}
    <rect x="10" y="150" width="340" height="28" rx="14" fill="#c9cfdc" ${S}/><line x1="24" y1="164" x2="336" y2="164" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
    ${busStop(206, 150, 1)}
    <circle cx="55" cy="164" r="6" fill="${INK}"/><circle cx="180" cy="164" r="6" fill="${INK}"/><circle cx="310" cy="164" r="6" fill="${INK}"/>
    <text x="236" y="98" ${HF} font-size="30" fill="#cf3f2e">?</text>
    <text x="180" y="206" text-anchor="middle" ${HF} font-size="18" fill="${INK}">Where is the best spot?</text>`, 'Three shophouses along a road and a bus stop with a question mark'),
  img: { src: 'img/p4/t10.webp', alt: 'Saw Htoo, Thiri and Min Thu wave to one another from three houses along a canal road in Nyaungshwe' },
  explore: {
    setup: 'Saw Htoo, Thiri and Min Thu have come to Nyaungshwe for the five-day market. They are staying in three houses along the same straight road beside the canal to Inle Lake. They want to meet at one spot on the road and then go to the market together. Where should they meet so that their <b>total</b> walking distance is the least?',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff6e4"/>
      <path d="M0 214 q170 -24 340 0 v66 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#9edcaa"/>
      <rect x="10" y="226" width="320" height="24" rx="12" fill="#e9d8b8" ${S}/>
      ${kid('arjun', { x: 46, y: 104, s: .72, pose: 'wave' })}${kid('chloe', { x: 126, y: 104, s: .72, pose: 'think', mood: 'think' })}${kid('weiming', { x: 292, y: 104, s: .72, pose: 'wave', flip: true })}
      <rect x="150" y="36" width="128" height="40" rx="10" fill="#fff" ${S}/><text x="214" y="62" text-anchor="middle" ${HF} font-size="18" fill="#d6453a">Meet here?</text>
      <line x1="214" y1="76" x2="214" y2="226" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
      <g ${NF} font-size="13" fill="${INK}" text-anchor="middle"><text x="46" y="270">0 m</text><text x="126" y="270">200 m</text><text x="292" y="270">700 m</text><text x="214" y="270">?</text></g>`, 'Saw Htoo, Thiri and Min Thu standing along a road wondering where to meet'),
    steps: [
      { who: 'weiming', text: 'Let\'s draw a number line. Saw Htoo is at the 0 m mark, Thiri is at 200 m and I am at 700 m.',
        art: () => road([{ p: 0, name: 'Saw Htoo' }, { p: 200, name: 'Thiri' }, { p: 700, name: 'Min Thu' }], 800, { W: 500, pad: 52, fs: 16, label: 'Saw Htoo at 0 m, Thiri at 200 m, Min Thu at 700 m' }) },
      { who: 'chloe', mood: 'think', text: 'How about halfway between the two ends, at the 350 m mark? Saw Htoo walks 350 m, I walk 150 m and Min Thu walks 350 m. Total: <b>850 m</b>.' },
      { who: 'arjun', text: 'Let\'s try other spots and compare. Meeting where Thiri is staying is the best so far!',
        art: () => tbl(['Meet at', 'Saw Htoo + Thiri + Min Thu', 'Total'], [
          ['0&nbsp;m', '0 + 200 + 700', '900&nbsp;m'], ['100&nbsp;m', '100 + 100 + 600', '800&nbsp;m'],
          [{ v: '200&nbsp;m', cls: 'hl' }, { v: '200 + 0 + 500', cls: 'hl' }, { v: '<b>700&nbsp;m</b>', cls: 'hl' }],
          ['350&nbsp;m', '350 + 150 + 350', '850&nbsp;m'], ['700&nbsp;m', '700 + 500 + 0', '1200&nbsp;m']]) },
      { who: 'leo', text: 'Here\'s why. Saw Htoo and Min Thu are 700 m apart. Anywhere <b>between</b> them, those two walk 700 m altogether. The only walk we can change is Thiri\'s, and it is 0 when we meet <b>at the middle person</b>.' },
      { who: 'aisyah', text: 'Now I join them! My home is on the same road, at the 900 m mark. With 4 people there are <b>two</b> middle people: Thiri and Min Thu.',
        art: () => road([{ p: 0, name: 'Saw Htoo' }, { p: 200, name: 'Thiri' }, { p: 700, name: 'Min Thu' }, { p: 900, name: 'Nang Kham' }], 900, { W: 500, pad: 52, fs: 16, range: [200, 700], label: 'Four friends; the best meeting spots are between Thiri and Min Thu' }) },
      { who: 'leo', text: 'Pair up from the outside. Saw Htoo and Nang Kham always walk 900 m together; Thiri and Min Thu always walk 500 m together. So <b>any</b> spot in the green part gives the least total: 900 + 500 = <b>1400 m</b>.' },
      { who: 'arjun', mood: 'think', text: 'And if 3 people are staying in the same house, I count it as 3 points. Find the <b>middle person</b>, not the middle of the road!' },
    ],
  },
  keys: [
    { title: 'Odd number of points', text: 'Meet <b>at the middle point</b>. With 5 homes in a row, meet at the 3rd one.' },
    { title: 'Even number of points', text: 'Any spot <b>between the two middle points</b> (including them) gives the same least total.' },
    { title: 'Pair up from the outside', text: 'The two end people always walk the distance between them, as long as the meeting point is between them. Then pair the next two, and so on.' },
    { title: 'Count people, not places', text: 'A group of houses with 20 people counts as 20 points. Find the middle <b>person</b>, so the meeting point moves towards the bigger crowd.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Three houses stand along a straight village road. The numbers show how far each house is from the start of the road. The families will share one new water pump. Where should it go so that the <b>total</b> distance from the three houses to the pump is the least?',
      art: road([{ p: 0, name: 'House A' }, { p: 300, name: 'House B' }, { p: 800, name: 'House C' }], 800, { label: 'House A at 0 m, House B at 300 m, House C at 800 m', maxw: 520 }),
      options: ['At House A', 'At House B', 'At the 400 m mark (halfway between House A and House C)', 'At House C'], answer: 1,
      hint: 'There are 3 houses. Which one is in the middle?',
      solution: ['With 3 points, the best place is the middle point.', 'Check: at House B the total is 300 + 0 + 500 = 800 m. At the 400 m mark it is 400 + 100 + 400 = 900 m.', 'The water pump should be at <b>House B</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Using the same three houses (0 m, 300 m and 800 m), the water pump is built at the best place. One person walks from each house to the pump. How far do the three people walk altogether?',
      template: '{0} m', blanks: [{ answer: 800 }],
      hint: 'Put the pump at House B and add the three distances.',
      solution: ['House A to House B: 300 m.', 'House B to the pump: 0 m.', 'House C to House B: 800 − 300 = 500 m.', 'Total = 300 + 0 + 500 = <b>800 m</b>. It is the same as the distance between the two end houses!'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Five friends live along the same straight road in Yangon. After school they want to meet at one place to play chinlone (cane ball), so that their <b>total</b> walking distance is the least. Where should they meet?',
      art: road([{ p: 0, name: 'Musa' }, { p: 100, name: 'Mi Cho' }, { p: 250, name: 'Min Zaw' }, { p: 600, name: 'Su Su' }, { p: 900, name: 'Eh Wah' }], 900, { icon: 'dot', label: 'Musa 0 m, Mi Cho 100 m, Min Zaw 250 m, Su Su 600 m, Eh Wah 900 m', maxw: 560 }),
      options: ['At Mi Cho\'s home', 'At Min Zaw\'s home', 'At the 370 m mark (the average of their positions)', 'At the 450 m mark (halfway between Musa and Eh Wah)'], answer: 1,
      hint: '5 is an odd number. Line the friends up in order. Who is in the middle?',
      solution: ['In order: Musa, Mi Cho, <b>Min Zaw</b>, Su Su, Eh Wah. Min Zaw is 3rd of 5, the middle person.', 'If they meet anywhere else, say a little to the right of Min Zaw, then 3 friends (Musa, Mi Cho, Min Zaw) walk more and only 2 friends walk less. The total goes up.', 'The best place is <b>Min Zaw\'s home</b>. (Neither the average nor the halfway point is best!)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The five friends from the last question (at 0 m, 100 m, 250 m, 600 m and 900 m) meet at Min Zaw\'s home. What is their total walking distance?',
      template: '{0} m', blanks: [{ answer: 1400 }],
      hint: 'Pair up from the outside: Musa with Eh Wah, Mi Cho with Su Su.',
      solution: ['Musa and Eh Wah walk 900 − 0 = 900 m altogether.', 'Mi Cho and Su Su walk 600 − 100 = 500 m altogether.', 'Min Zaw walks 0 m.', 'Total = 900 + 500 + 0 = <b>1400 m</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Four lacquerware shops stand along a straight road in Bagan. A stand for horse carts will be built on the road so that the total distance from the four shops is the least. Which of these places are <b>best</b>?',
      art: road([{ p: 0, name: 'Shop A' }, { p: 200, name: 'Shop B' }, { p: 500, name: 'Shop C' }, { p: 1000, name: 'Shop D' }], 1000, { label: 'Shop A at 0 m, Shop B at 200 m, Shop C at 500 m, Shop D at 1000 m', maxw: 560 }),
      options: ['At Shop B (200 m)', 'At the 350 m mark', 'At Shop C (500 m)', 'At the 100 m mark', 'At the 750 m mark'], answer: [0, 1, 2],
      hint: 'With 4 shops there are two middle shops. What happens to the total anywhere between them?',
      solution: ['The two middle shops are Shop B (200 m) and Shop C (500 m).', 'Anywhere from 200 m to 500 m, the distances from the two end shops add up to 1000 m and the distances from the two middle shops add up to 300 m. Total = 1300 m.', 'At the 100 m mark: 100 + 100 + 400 + 900 = 1500 m. At the 750 m mark: 750 + 550 + 250 + 250 = 1800 m. Both are more.', 'Best: <b>Shop B, the 350 m mark and Shop C</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Four hamlets (small groups of houses) stand along a straight road between the rice fields. Their pupils ride to school in a line car (a pick-up with benches), which makes several trips. The purple labels show how many pupils live in each hamlet. Where should the line car pick them up so that the total walking distance of <b>all the pupils</b> is the least?',
      art: road([{ p: 0, name: 'Hamlet A', n: '15' }, { p: 300, name: 'Hamlet B', n: '10' }, { p: 600, name: 'Hamlet C', n: '12' }, { p: 1000, name: 'Hamlet D', n: '20' }], 1000, { label: 'Hamlet A 15 pupils at 0 m, Hamlet B 10 at 300 m, Hamlet C 12 at 600 m, Hamlet D 20 at 1000 m', maxw: 560 }),
      options: ['Hamlet A', 'Hamlet B', 'Hamlet C', 'Hamlet D'], answer: 2,
      hint: 'There are 57 pupils. Line them all up along the road. Where does the middle pupil (the 29th) live?',
      solution: ['Total pupils = 15 + 10 + 12 + 20 = 57. The middle pupil is the 29th (28 on each side).', 'Counting from the left: Hamlet A has pupils 1–15, Hamlet B has 16–25, Hamlet C has 26–37, Hamlet D has 38–57.', 'The 29th pupil lives in Hamlet C, so the line car should stop at <b>Hamlet C</b>.', 'Hamlet D has the most pupils, but it is not the best choice. Count people, not hamlets!'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In the last question, the line car stops at Hamlet C. Every pupil walks along the road to the stop. What is the total walking distance of all 57 pupils? Give your answer in <b>kilometres</b>.',
      art: road([{ p: 0, name: 'Hamlet A', n: '15' }, { p: 300, name: 'Hamlet B', n: '10' }, { p: 600, name: 'Hamlet C', n: '12' }, { p: 1000, name: 'Hamlet D', n: '20' }], 1000, { stop: 600, label: 'The line car stops at Hamlet C', maxw: 560 }),
      template: '{0} km', blanks: [{ answer: 20 }],
      hint: 'Each pupil in Hamlet A walks 600 m. Multiply by the number of pupils in each hamlet, add, then change metres to kilometres.',
      solution: ['Hamlet A: 15 pupils × 600 m = 9000 m', 'Hamlet B: 10 pupils × 300 m = 3000 m', 'Hamlet C: 12 pupils × 0 m = 0 m', 'Hamlet D: 20 pupils × 400 m = 8000 m', 'Total = 9000 + 3000 + 8000 = 20 000 m = <b>20 km</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For a beach clean-up at Chaungtha, 12 pupils stand at Posts 1 to 12 along the straight sand. Neighbouring posts are <b>100 m</b> apart. Afterwards, they all walk along the beach to one meeting point. What is the <b>least</b> total distance they walk altogether?',
      art: road(Array.from({ length: 12 }, (_, i) => ({ p: i * 100, name: String(i + 1), sub: '' })), 1100, { icon: 'dot', showM: false, gapLabel: [0, 100, '100 m'], label: 'Posts 1 to 12, each 100 m apart', maxw: 600 }),
      template: '{0} m', blanks: [{ answer: 3600 }],
      hint: '12 is even, so meet between the two middle posts. Pair up Post 1 with Post 12, Post 2 with Post 11, and so on.',
      solution: ['The two middle posts are Post 6 and Post 7. Meet anywhere from Post 6 to Post 7.', 'Pairs: Posts 1 and 12 are 1100 m apart; 2 and 11: 900 m; 3 and 10: 700 m; 4 and 9: 500 m; 5 and 8: 300 m; 6 and 7: 100 m.', 'Total = 1100 + 900 + 700 + 500 + 300 + 100 = <b>3600 m</b>.'] },
  ],
  adult: '<b>What it builds:</b> Working with distances on a number line, and giving reasons for a choice instead of guessing. <b>Common mistakes:</b> Choosing the spot halfway between the two ends, or the average position. In the pupils questions, choosing the hamlet with the most people instead of finding the middle person. <b>Tip:</b> Put a few bottle tops or tamarind seeds in a line on the floor as houses, try different meeting points and add the distances with a tape measure or by counting floor tiles. <b>Where the idea comes from:</b> The middle position is called the <b>median</b>. Using it to make a total distance as small as possible goes beyond primary school.',
};

/* ===================== Topic 11 ===================== */
// Explore puzzle: exactly one person lies. Statements are functions of who ate the cake.
const SUS = ['Musa', 'Su Su', 'Zaw Zaw', 'Khine'];
const SAY = [
  ['Musa', '"Khine ate it."', c => c === 'Khine'],
  ['Su Su', '"I didn\'t eat it."', c => c !== 'Su Su'],
  ['Zaw Zaw', '"Musa is telling the truth."', c => c === 'Khine'],   // true exactly when Musa\'s sentence is true
  ['Khine', '"I didn\'t eat it."', c => c !== 'Khine'],
];
function suppose() {
  const rows = SUS.map(c => {
    const liars = SAY.filter(([, , f]) => !f(c)).map(([w]) => w);
    const one = liars.length === 1;
    const cell = v => one ? { v, cls: 'hl' } : v;
    return [`If ${c.replace(' ', '&nbsp;')} ate it`, cell(liars.join(', ')), cell(one ? '<b>1</b> ✓' : `${liars.length} ✗`)];
  });
  return tbl(['Suppose…', 'Who would be lying?', 'Lies'], rows, 'Only one case gives exactly 1 liar.', true);
}
const queueArt = () => svg('0 0 470 120', `<rect x="6" y="14" width="86" height="96" rx="10" fill="#ffe1b0" ${S}/><rect x="6" y="14" width="86" height="26" rx="10" fill="#cf3f2e" ${S}/>
  <text x="49" y="33" text-anchor="middle" ${HF} font-size="14" fill="#fff">JUICE</text>${A.cup(30, 56, .7, { w: 20, h: 28, color: '#e8b341' })}${A.cup(56, 56, .7, { w: 20, h: 28, color: '#dc7a93' })}
  ${['1st', '2nd', '3rd', '4th', '5th'].map((t, i) => `<rect x="${108 + i * 72}" y="44" width="62" height="50" rx="10" fill="${i === 2 ? '#fff3b0' : '#fff'}" ${S} ${i === 2 ? '' : 'stroke-dasharray="7 6"'}/><text x="${139 + i * 72}" y="112" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${t}</text><text x="${139 + i * 72}" y="76" text-anchor="middle" ${HF} font-size="22" fill="#7a3f7d">?</text>`).join('')}`, 'A queue of five places at the sugarcane juice stall', 'style="max-width:480px"');
const g11a = ['Sai Lin', 'Ni Ni', 'Mi Cho'], f11a = ['mohinga', 'Shan noodles', 'tea-leaf salad'];
const g11d = ['Thida', 'Kyaw Kyaw', 'Min Zaw', 'Aung Aung'], f11d = ['coconut jelly', 'rice balls', 'samusas', 'gourd fritters'];
const answerTbl = sol => tbl(null, Object.entries(sol).map(([k, v]) => [k, v]), '', true);

const t11 = {
  id: 't11',
  title: 'Detective Logic Games',
  intro: 'Someone ate the last piece of semolina cake, and somebody is not telling the truth! Put on your detective hat and use clues, tables and clever "suppose" thinking to crack each case.',
  skills: ['Logic', 'Truth and lies', 'Logic grids'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#f1edff"/>
    <g transform="translate(150 30)"><rect width="180" height="150" rx="12" fill="#fff" ${S}/>
      ${[1, 2, 3].map(i => `<line x1="${i * 45}" y1="0" x2="${i * 45}" y2="150" stroke="${INK}" stroke-width="2.4"/>`).join('')}
      ${[1, 2].map(i => `<line x1="0" y1="${i * 50}" x2="180" y2="${i * 50}" stroke="${INK}" stroke-width="2.4"/>`).join('')}
      <g ${HF} font-size="26" text-anchor="middle">
        <text x="22" y="34" fill="#d6453a">✗</text><text x="67" y="34" fill="#1f7a74">✓</text><text x="112" y="34" fill="#d6453a">✗</text><text x="157" y="34" fill="#d6453a">✗</text>
        <text x="22" y="84" fill="#d6453a">✗</text><text x="67" y="84" fill="#d6453a">✗</text><text x="157" y="84" fill="#1f7a74">✓</text>
        <text x="112" y="134" fill="#1f7a74">✓</text><text x="157" y="134" fill="#d6453a">✗</text></g></g>
    ${magnifier(92, 92, 1.05)}
    <text x="78" y="108" ${HF} font-size="44" fill="#7a3f7d">?</text>
    ${detHat(70, 200, .9)}
    <text x="250" y="206" text-anchor="middle" ${HF} font-size="18" fill="${INK}">Who did it?</text>`, 'A magnifying glass and a logic grid with ticks and crosses'),
  explore: {
    setup: 'After the class party, the last piece of semolina cake (<i>sanwin makin</i>) has disappeared from the plate! One of four classmates ate it. Each of them says one sentence, and Teacher Khin Khin knows that <b>exactly one</b> of the four is lying. She hopes that the one who ate it will simply own up. Meanwhile, Thiri and Saw Htoo put on their detective hats.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff0f5"/>
      <rect x="0" y="0" width="340" height="70" rx="20" fill="#ffd8e6"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${20 + i * 54} 30 l12 18 l12 -18" fill="none" stroke="${['#cf3f2e', '#e8b341', '#5b8f3a', '#3f7fb0', '#7a3f7d', '#1f7a74'][i]}" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${kid('chloe', { x: 70, y: 110, s: .82, pose: 'stand' })}${detHat(70, 82, .72)}
      ${kid('arjun', { x: 274, y: 110, s: .82, pose: 'think', mood: 'think' })}
      ${A.table(110, 214, 130)}
      ${A.kuehBox(128, 172, {}, { w: 92, h: 42 })}
      <g fill="#dc7a93"><circle cx="146" cy="207" r="2.5"/><circle cx="172" cy="210" r="2"/><circle cx="196" cy="206" r="2.5"/><circle cx="160" cy="200" r="2"/></g>
      ${magnifier(110, 150, .5, -20)}
      <text x="175" y="160" text-anchor="middle" ${HF} font-size="30" fill="#7a3f7d">?</text>`, 'Thiri in a detective hat and Saw Htoo looking at an empty cake box'),
    steps: [
      { who: 'chloe', text: 'Here is what the four classmates said:',
        art: () => says(SAY.map(([w, s]) => [w, s.slice(1, -1)])) },
      { who: 'arjun', mood: 'think', text: 'Look at Musa and Khine. Musa says Khine ate it; Khine says she didn\'t. They say <b>opposite</b> things, so exactly one of them is true and the other is a lie!' },
      { who: 'chloe', text: 'There is only <b>one</b> liar, and it must be Musa or Khine. So Su Su and Zaw Zaw are both telling the truth.' },
      { who: 'weiming', text: 'Zaw Zaw tells the truth, and he says Musa is telling the truth. So Musa is honest… which means <b>Khine</b> ate the semolina cake, and Khine is the liar!' },
      { who: 'leo', text: 'Good detectives always <b>check</b>. Suppose each person ate it in turn, and count the liars. Only one case gives exactly one liar:', art: suppose },
      { who: 'aisyah', text: 'For "who is who" puzzles, I use a <b>logic grid</b>. I put ✗ for "no" and ✓ for "yes". Each row and each column ends up with exactly one ✓.' },
    ],
  },
  keys: [
    { title: 'Look for a clash', text: 'Two sentences that say opposite things cannot both be true or both be false: <b>exactly one</b> of them is true.' },
    { title: 'Suppose and check', text: 'Try each possibility in turn. Throw out any that break a rule, for example by giving too many liars.' },
    { title: 'Logic grids', text: 'Draw a grid for who-is-who puzzles. When you put in a ✓, put ✗ in the rest of its row and column.' },
    { title: 'Check every clue', text: 'When you think you have cracked the case, test your answer against <b>all</b> the clues.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: `Sai Lin, Ni Ni and Mi Cho each have a different favourite dish at the morning market: mohinga (fish noodle soup), Shan noodles or tea-leaf salad.<br><b>Clue 1:</b> Sai Lin\'s favourite is not tea-leaf salad.<br><b>Clue 2:</b> Mi Cho\'s favourite is Shan noodles.<br>What is Ni Ni\'s favourite dish?${lgrid(g11a, f11a)}`,
      options: ['Mohinga', 'Shan noodles', 'Tea-leaf salad'], answer: 2,
      hint: 'Put a ✓ for Mi Cho and Shan noodles first, and ✗ for everything else in that row and column. Then use Clue 1.',
      solution: ['Clue 2: Mi Cho likes Shan noodles best, so Shan noodles cannot be anyone else\'s favourite, and Mi Cho\'s favourite is not one of the others.', 'Sai Lin\'s favourite is not Shan noodles (that is Mi Cho\'s) or tea-leaf salad (Clue 1), so it is mohinga.', answerTbl({ 'Sai Lin': 'mohinga', 'Ni Ni': 'tea-leaf salad', 'Mi Cho': 'Shan noodles' }), 'The only dish left for Ni Ni is <b>tea-leaf salad</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: `A chinlone (cane ball) knocked over the orchid pot in front of Grandma Khin\'s house. One of Min Zaw, Mariam and Aung Aung kicked it.${says([['Min Zaw', 'Mariam kicked it.'], ['Mariam', 'Min Zaw is lying.'], ['Aung Aung', 'I didn\'t kick it.']])}Only <b>one</b> of them is telling the truth. Who kicked the ball?`,
      options: ['Min Zaw', 'Mariam', 'Aung Aung'], answer: 2,
      hint: 'Min Zaw and Mariam say opposite things, so exactly one of them tells the truth. What does that tell you about Aung Aung?',
      solution: ['Min Zaw and Mariam clash, so one of them tells the truth and the other lies.', 'Only one person tells the truth, so Aung Aung must be lying.', 'Aung Aung\'s "I didn\'t kick it" is false, so <b>Aung Aung</b> kicked the ball.', 'Check: Min Zaw\'s sentence is false, Mariam\'s is true, Aung Aung\'s is false. Exactly one is true ✓'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'It is hot after school. Five pupils queue at the sugarcane juice stall by the school gate: Khine, Kyaw Kyaw, Aung Aung, Zaw Zaw and Mariam.<br>• Nobody is in front of Khine.<br>• Aung Aung is right behind Kyaw Kyaw.<br>• Mariam is right behind Zaw Zaw.<br>• Zaw Zaw is not 2nd in the queue.<br>Who is <b>3rd</b> in the queue?',
      art: queueArt(),
      options: ['Kyaw Kyaw', 'Aung Aung', 'Zaw Zaw', 'Mariam'], answer: 1,
      hint: 'Khine is 1st. The other four make two pairs that stand together. Which pair can start at 2nd place?',
      solution: ['Khine is 1st, so places 2 to 5 are for the pairs "Kyaw Kyaw, Aung Aung" and "Zaw Zaw, Mariam".', 'Zaw Zaw is not 2nd, so the Zaw Zaw–Mariam pair must be 4th and 5th.', 'Then Kyaw Kyaw is 2nd and Aung Aung is 3rd.', 'The queue is Khine, Kyaw Kyaw, <b>Aung Aung</b>, Zaw Zaw, Mariam.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: `Before school closes for the hot-season holidays, the class has an early Thingyan party. Thida, Kyaw Kyaw, Min Zaw and Aung Aung each brought a different snack. Coconut jelly and rice balls (with jaggery inside) are <b>sweet</b>; samusas and gourd fritters are <b>savoury</b>.<br><b>Clue 1:</b> Thida brought something sweet.<br><b>Clue 2:</b> Aung Aung brought something savoury, but not samusas.<br><b>Clue 3:</b> Kyaw Kyaw did not bring rice balls or samusas.<br>Who brought the <b>samusas</b>?${lgrid(g11d, f11d)}`,
      options: ['Thida', 'Kyaw Kyaw', 'Min Zaw', 'Aung Aung'], answer: 2,
      hint: 'Start with Aung Aung: which savoury snack is left for him? Then look at Kyaw Kyaw.',
      solution: ['Clue 2: Aung Aung\'s snack is savoury but not samusas, so Aung Aung brought <b>gourd fritters</b>.', 'Clue 3: Kyaw Kyaw did not bring rice balls or samusas, and gourd fritters are taken, so Kyaw Kyaw brought <b>coconut jelly</b>.', 'Clue 1: Thida brought something sweet. Coconut jelly is taken, so Thida brought <b>rice balls</b>.',
        answerTbl({ Thida: 'rice balls', 'Kyaw Kyaw': 'coconut jelly', 'Min Zaw': 'samusas', 'Aung Aung': 'gourd fritters' }), '<b>Min Zaw</b> brought the samusas.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `The school keeps its cane balls and skipping ropes in a cupboard with a 3-digit padlock. The three digits of the code are all <b>different</b>. Here are some guesses and what they tell you:${tbl(['Guess', 'What we know'], [['9 5 6', 'One digit is correct and in the right place.'], ['6 8 7', 'One digit is correct but in the wrong place.'], ['7 4 3', 'Two digits are correct, but both are in the wrong place.'], ['3 2 8', 'Nothing is correct.']])}What is the code?`,
      template: 'The code is {0}', blanks: [{ answer: '974', kind: 'text' }],
      hint: 'Start with the guess where <b>nothing</b> is correct. Cross those digits out of the other guesses.',
      solution: ['3 2 8: nothing is correct, so 3, 2 and 8 are not in the code.', '7 4 3: two digits are correct. 3 is out, so <b>7 and 4</b> are in the code. Both are in the wrong place: 7 is not 1st and 4 is not 2nd.',
        '6 8 7: 8 is out and 7 is in, so 7 is the one correct digit and 6 is not in the code. 7 is in the wrong place, so 7 is not 3rd. So <b>7 is 2nd</b>.',
        '9 5 6: one digit is correct and in the right place. 6 is out, and 5 would have to be 2nd, but 7 is 2nd. So <b>9 is 1st</b> (and 5 is not in the code).', '4 is not 2nd, so 4 is 3rd. The code is <b>974</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `The monsoon rain is too heavy for football, so five friends play a truth game in the school library. Each one says one sentence.${says([['Lian', 'Exactly 1 of us is lying.'], ['Hla Hla', 'Exactly 2 of us are lying.'], ['Ei Ei', 'Exactly 3 of us are lying.'], ['Yadanar', 'Exactly 4 of us are lying.'], ['Yamin', 'All 5 of us are lying.']])}How many of them are lying?`,
      template: '{0} of them are lying.', blanks: [{ answer: 4, size: 'sm' }],
      hint: 'Can two of these sentences be true at the same time? Could all five sentences be false?',
      solution: ['The sentences give different numbers, so <b>at most one</b> of them can be true.', 'Could all five be false? Then all 5 are lying, which makes Yamin\'s sentence true. That is a clash, so no.', 'So exactly one sentence is true and the other four are lies: 4 people are lying.', 'That is what Yadanar said, so Yadanar is the one telling the truth. <b>4</b> of them are lying.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: `At Sports Day, the four teams (Red, Blue, Green and Yellow) ran a relay and came 1st, 2nd, 3rd and 4th, with no ties. Before the results, three pupils made guesses. Each pupil got <b>exactly one half</b> of their guess right.${says([['Kyaw Kyaw', 'Yellow came 3rd, and Red came 2nd.'], ['Thida', 'Yellow came 2nd, and Green came 3rd.'], ['Min Zaw', 'Yellow came 4th, and Green came 1st.']])}Which team came <b>1st</b>?`,
      options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1,
      hint: 'Suppose the first half of Kyaw Kyaw\'s guess ("Yellow came 3rd") is true. What must then be true for Thida? Is there a clash?',
      solution: ['Suppose "Yellow came 3rd" is true. Then Thida\'s "Yellow came 2nd" is false, so her other half "Green came 3rd" must be true. But Yellow is 3rd. Clash! ✗',
        'So "Yellow came 3rd" is false, and Kyaw Kyaw\'s other half is true: <b>Red came 2nd</b>.', 'Thida: "Yellow came 2nd" is false (Red is 2nd), so <b>Green came 3rd</b>.', 'Min Zaw: "Green came 1st" is false, so <b>Yellow came 4th</b>.',
        'The only place left is 1st, for <b>Blue</b>. Order: Blue, Red, Green, Yellow.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: `On the slow train from Mandalay to Pyin Oo Lwin, Ni Ni, Sai Lin and Zaw Zaw pass the time with a game. Each secretly gets a card. A <b>Truth</b> card means you must always tell the truth. A <b>Fib</b> card means you must always lie.${says([['Ni Ni', 'Sai Lin has a Fib card.'], ['Sai Lin', 'Zaw Zaw has a Fib card.'], ['Zaw Zaw', 'Ni Ni and Sai Lin both have Fib cards.']])}Who has a <b>Truth</b> card?`,
      options: ['Only Ni Ni', 'Only Sai Lin', 'Only Zaw Zaw', 'Ni Ni and Zaw Zaw', 'All three'], answer: 1,
      hint: 'Suppose Ni Ni has a Truth card. Follow what happens to Sai Lin, then Zaw Zaw. Do you reach a clash?',
      solution: ['Suppose Ni Ni has a Truth card. Then Sai Lin has Fib, so his sentence is false and Zaw Zaw has Truth. But Zaw Zaw says Ni Ni has a Fib card, which would be false. Clash! ✗',
        'So Ni Ni has a Fib card. Her sentence is false, so Sai Lin has a <b>Truth</b> card.', 'Sai Lin tells the truth, so Zaw Zaw has a Fib card.', 'Check Zaw Zaw: "Ni Ni and Sai Lin both have Fib cards" is false (Sai Lin has Truth). That suits a Fib card ✓',
        'Only <b>Sai Lin</b> has a Truth card.'] },
  ],
  adult: '<b>What it builds:</b> Careful reasoning: listing the cases, supposing that something is true, and checking the answer. <b>Common mistakes:</b> Stopping as soon as an answer fits some of the clues, without checking them all. Mixing up "the person who is lying" with "the person who did it". <b>Tip:</b> Play it at home: hide a mango under one of three bowls, give one true clue and two false ones, and ask your child to explain how they know. Help them write what they find in a table of ✓ and ✗.',
};

for (const t of [t09, t10, t11]) for (const st of t.explore.steps) if (st.art) { const f = st.art; st.art = () => fit(f()); }
// A diagram in a worked solution joins the step before it (so it is not a numbered step on its own).
for (const t of [t09, t10, t11]) for (const q of t.practice) if (Array.isArray(q.solution))
  q.solution = q.solution.reduce((acc, x) => { if (/^\s*<(svg|table|div)/.test(x) && acc.length) acc[acc.length - 1] += fit(x); else acc.push(x); return acc; }, []);

export default { t09, t10, t11 };
