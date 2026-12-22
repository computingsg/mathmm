// Unit 6 (Part B) · Draw a Model: t18, t19, S2 — original content, Myanmar context.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const F = 'font-family="Cabin, sans-serif" font-weight="800"';
const FB = 'font-family="Cabin, sans-serif" font-weight="800"';
const tx = (x, y, t, { size = 14, fill = INK, anchor = 'middle', b = false } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" ${b ? FB : F} font-size="${size}" fill="${fill}">${t}</text>`;
let uid = 0;
const nid = p => `u6b${p}${++uid}`;
const r1 = v => Math.round(v * 10) / 10;
const TEAL = '#1f7a74', CORAL = '#cf3f2e', SUN = '#e8b341', GRAPE = '#7a3f7d', LEAF = '#5b8f3a', SKY = '#3f7fb0';

// rounded panel with clipped contents
function panel(W, H, inner, bg = '#f3faff') {
  const c = nid('pc');
  return `<defs><clipPath id="${c}"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs><g clip-path="url(#${c})"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</g>`;
}
// square bracket with label. up=false: label below; up=true: label above
function bracket(x1, x2, y, label, { up = false, color = INK, size = 14 } = {}) {
  const d = up ? 6 : -6;
  return `<path d="M${r1(x1)} ${y + d} V${y} H${r1(x2)} V${y + d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` +
    (label ? tx(r1((x1 + x2) / 2), up ? y - 7 : y + 18, label, { size, fill: color }) : '');
}
const tri = c => `<span style="color:${c}">▲</span>`;
const dot = c => `<span style="color:${c}">●</span>`;

/* ===================== Item icons (drawn in a ~30 × 30 box around 0,0) ===================== */
const ICON = {
  palata: `<ellipse cx="0" cy="3" rx="13" ry="10" fill="#f2c877" ${S} stroke-width="2.4"/><path d="M0 3 q4 -4 -1 -5.5 q-8 0 -7 6 q2 7 10 5.5 q9 -2.5 7 -9 q-3 -7 -12 -5.5" fill="none" stroke="#b77a2a" stroke-width="2" stroke-linecap="round"/>`,
  ekya: `<g transform="rotate(28)"><path d="M-7 -13 q3.5 -5 7 -1 q3.5 -4 7 1 v25 q-3.5 5 -7 1 q-3.5 4 -7 -1z" fill="#e0a04a" ${S} stroke-width="2.2" stroke-linejoin="round"/><path d="M0 -12 v24" stroke="#a8652f" stroke-width="2" stroke-linecap="round"/></g>`,
  pen: `<g transform="rotate(-35)"><rect x="-3.5" y="-15" width="7" height="23" rx="2" fill="${SKY}" ${S} stroke-width="2"/><path d="M-3.5 8 L0 15 L3.5 8Z" fill="#ffe3b3" ${S} stroke-width="2"/><rect x="-3.5" y="-15" width="7" height="6" rx="2" fill="${INK}"/></g>`,
  file: `<path d="M-12 -11 h8 l3 3 h13 v19 h-24z" fill="#c98a1b" ${S} stroke-width="2"/><rect x="-12" y="-5" width="24" height="16" rx="1.5" fill="${SUN}" ${S} stroke-width="2"/>`,
  book: `<rect x="-9" y="-13" width="19" height="26" rx="2" fill="${CORAL}" ${S} stroke-width="2"/><rect x="-4" y="-7" width="11" height="7" rx="1.5" fill="#fff"/><path d="M-12 -8 h5 M-12 -2 h5 M-12 4 h5 M-12 10 h5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
  rice: `<ellipse cx="0" cy="7" rx="15" ry="5.5" fill="#fff" ${S} stroke-width="2"/><path d="M-11 6 q0 -15 11 -15 q11 0 11 15z" fill="#ffd98a" ${S} stroke-width="2"/><path d="M-4 -4 q7 -4 12 3 l-2 5 h-12z" fill="#f2b65a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`,
  lime: `<path d="M-8 -11 h16 l-2.5 23 h-11z" fill="#c8f0b0" ${S} stroke-width="2"/><path d="M-6 -4 h12" stroke="#fff" stroke-width="2" opacity=".8"/><circle cx="7" cy="-11" r="4.5" fill="#7ac74f" ${S} stroke-width="1.6"/>`,
};
const icon = (k, x, y, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${ICON[k]}</g>`;

/* Purchases lined up row by row.
   rows: [{who, items:[[iconKey, count], …], price, boxes:[[from, to, 'same'|'extra'], …]}] */
function orderRows(rows, { W = 340, iw = 33, note = '', noteColor = '#d6453a', label = 'Two purchases lined up' } = {}) {
  const rh = 76, top = 4;
  let g = '';
  rows.forEach((r, i) => {
    const y = top + i * rh;
    g += tx(12, y + 18, r.who, { anchor: 'start', size: 15, fill: '#0f7a73' }) + tx(W - 12, y + 19, r.price, { anchor: 'end', size: 18, b: true });
    const icons = r.items.flatMap(([k, n]) => Array(n).fill(k));
    (r.boxes || []).forEach(([a, b, kind]) => {
      const c = kind === 'same' ? ['#d9f3ef', TEAL] : ['#ffe1dd', CORAL];
      g += `<rect x="${10 + a * iw}" y="${y + 26}" width="${(b - a) * iw + 4}" height="44" rx="10" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    });
    icons.forEach((k, j) => { g += icon(k, 12 + j * iw + iw / 2, y + 48, iw / 28); });
  });
  let H = top + rows.length * rh + 4;
  if (note) { g += tx(W / 2, H + 16, note, { size: 17, fill: noteColor, b: true }); H += 30; }
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffaf0'), label, `style="max-width:${W + 40}px"`);
}

/* ===================== Topic 18 ===================== */
const t18 = {
  id: 't18',
  title: 'Matching Quantities',
  intro: 'Two orders, two bills, but no price list! Line the purchases up, match what is the same, and the difference tells you the price of one item.',
  skills: ['Comparing', 'Money', 'Bar models'],
  art: () => svg('0 0 360 220', panel(360, 220, `
    <rect x="0" y="0" width="360" height="44" fill="${TEAL}"/>
    ${tx(180, 30, 'SCHOOL BOOKSHOP', { size: 20, fill: '#fff', b: true })}
    <rect x="18" y="58" width="250" height="52" rx="10" fill="#fff" ${S}/>
    ${[0, 1].map(j => icon('pen', 42 + j * 32, 84, 1.05)).join('')}${icon('book', 120, 84, 1.05)}
    <rect x="18" y="122" width="250" height="52" rx="10" fill="#fff" ${S}/>
    ${[0, 1].map(j => icon('pen', 42 + j * 32, 148, 1.05)).join('')}${icon('book', 120, 148, 1.05)}
    <rect x="144" y="127" width="114" height="42" rx="9" fill="#ffe1dd" stroke="${CORAL}" stroke-width="2.2" stroke-dasharray="5 4"/>
    ${[0, 1, 2].map(j => icon('pen', 164 + j * 36, 148, 1.05)).join('')}
    <g transform="translate(286 66)"><path d="M0 0 h60 v30 h-60 l-10 -15z" fill="${SUN}" ${S}/><circle cx="2" cy="15" r="3" fill="#fff" ${S} stroke-width="1.6"/>${tx(32, 21, '4,600 K', { size: 13.5 })}</g>
    <g transform="translate(286 130)"><path d="M0 0 h60 v30 h-60 l-10 -15z" fill="${SUN}" ${S}/><circle cx="2" cy="15" r="3" fill="#fff" ${S} stroke-width="1.6"/>${tx(32, 21, '8,200 K', { size: 13.5 })}</g>
    ${tx(180, 204, '3 more pens cost 3,600 kyats more!', { size: 17, fill: '#d6453a', b: true })}`, '#fff8e6'), 'Two sets of pens and notebooks: 3 extra pens cost 3,600 kyats more'),
  explore: {
    setup: 'A rain shower has washed the prices off the chalkboard at the Yangon tea shop of Min Thu\'s aunt, and she is out at the market! Four friends remember what they ordered and what they paid. Can they work out the price of <b>one palata</b> (flaky flatbread) and <b>one <i>e kya kway</i></b> (fried dough stick)?',
    art: () => svg('0 0 340 300', panel(340, 300, `
      <rect x="0" y="0" width="340" height="40" fill="${CORAL}"/>
      ${tx(170, 28, 'TEA SHOP', { size: 19, fill: '#fff', b: true })}
      <rect x="66" y="50" width="208" height="70" rx="6" fill="#35544c" stroke="#8a5a3c" stroke-width="6"/>
      ${icon('palata', 92, 72, 1)}${tx(112, 78, 'Palata', { anchor: 'start', size: 14, fill: '#fff' })}${tx(260, 78, '? kyats', { anchor: 'end', size: 15, fill: '#cfd8d2' })}
      ${icon('ekya', 92, 102, .9)}${tx(112, 108, 'E kya kway', { anchor: 'start', size: 14, fill: '#fff' })}${tx(260, 108, '? kyats', { anchor: 'end', size: 15, fill: '#cfd8d2' })}
      <ellipse cx="226" cy="74" rx="34" ry="12" fill="#8fc8ff" opacity=".4"/><ellipse cx="232" cy="104" rx="30" ry="11" fill="#8fc8ff" opacity=".4"/>
      ${kid('aisyah', { x: 82, y: 168, s: .72, pose: 'wave' })}
      ${kid('weiming', { x: 250, y: 168, s: .72, pose: 'think', mood: 'think' })}
      <rect x="0" y="262" width="340" height="38" fill="#e9d8b8"/>
      ${A.table(150, 238, 160).replace(/height="60"/g, 'height="40"')}
      ${icon('palata', 180, 228, .9)}${icon('palata', 212, 228, .9)}${icon('ekya', 250, 226, .85)}${icon('ekya', 276, 226, .85)}<g transform="translate(158 236)"><path d="M-8 -14 h16 l-2 14 h-12z" fill="#d59a5b" ${S} stroke-width="2"/><path d="M8 -11 q7 1 0 8" fill="none" ${S} stroke-width="2"/></g>`, '#fff4ec'), 'A tea shop with its chalk prices washed away; Nang Kham waves and Min Thu is thinking, with palata, e kya kway and a cup of tea on the table'),
    steps: [
      { who: 'aisyah', text: 'I had <b>2 palatas and 1 e kya kway: 3,700 kyats</b>. Saw Htoo had <b>2 palatas and 3 e kya kway: 5,500 kyats</b>. Let\'s line them up, one under the other.',
        art: () => orderRows([
          { who: 'Nang Kham', items: [['palata', 2], ['ekya', 1]], price: '= 3,700 kyats', boxes: [[0, 3, 'same']] },
          { who: 'Saw Htoo', items: [['palata', 2], ['ekya', 3]], price: '= 5,500 kyats', boxes: [[0, 3, 'same'], [3, 5, 'extra']] },
        ], { note: '2 more e kya kway ↔ 1,800 kyats more', label: 'Nang Kham: 2 palatas and 1 e kya kway cost 3,700 kyats. Saw Htoo: 2 palatas and 3 e kya kway cost 5,500 kyats' }) },
      { who: 'arjun', text: 'The green parts are exactly the same. I only had <b>2 more e kya kway</b>, and paid <b>1,800 kyats more</b>. So the extra e kya kway must cost the extra money!' },
      { who: 'leo', mood: 'teach', text: 'That\'s <b>matching quantities</b>: a difference in <b>quantity</b> matches a difference in <b>money</b>. 2 e kya kway cost 1,800 kyats, so 1 costs 1,800 ÷ 2 = <b>900 kyats</b>. Then 2 palatas cost 3,700 − 900 = 2,800 kyats, so 1 palata costs <b>1,400 kyats</b>.' },
      { who: 'weiming', mood: 'think', text: 'My bill is trickier: <b>1 palata and 2 e kya kway: 3,200 kyats</b>. Thiri bought for her family: <b>3 palatas and 4 e kya kway: 7,800 kyats</b>. Nothing matches!',
        art: () => orderRows([
          { who: 'Min Thu', items: [['palata', 1], ['ekya', 2]], price: '= 3,200 kyats' },
          { who: 'Thiri', items: [['palata', 3], ['ekya', 4]], price: '= 7,800 kyats' },
        ], { note: 'Nothing lines up!', noteColor: '#5a43d6', label: 'Min Thu: 1 palata and 2 e kya kway cost 3,200 kyats. Thiri: 3 palatas and 4 e kya kway cost 7,800 kyats' }) },
      { who: 'chloe', text: 'Then <b>make</b> them match! Imagine Min Thu ordering the same thing <b>3 times</b>: 3 palatas and 6 e kya kway. Remember to triple the money too: 3 × 3,200 = 9,600 kyats.',
        art: () => orderRows([
          { who: 'Min Thu\'s order × 3', items: [['palata', 3], ['ekya', 6]], price: '= 9,600 kyats', boxes: [[0, 7, 'same'], [7, 9, 'extra']] },
          { who: 'Thiri', items: [['palata', 3], ['ekya', 4]], price: '= 7,800 kyats', boxes: [[0, 7, 'same']] },
        ], { note: '2 more e kya kway ↔ 1,800 kyats more', label: 'Min Thu\'s order times 3 lined up with Thiri\'s order' }) },
      { who: 'leo', mood: 'teach', text: 'Now the palatas match. 2 more e kya kway cost 1,800 kyats more, so 1 e kya kway is <b>900 kyats</b>, the same as before! Min Thu\'s 2 e kya kway cost 1,800 kyats, so his palata cost 3,200 − 1,800 = <b>1,400 kyats</b>.',
        art: () => `<table class="tbl" style="font-size:15px"><thead><tr><th></th><th>Palata</th><th>E kya kway</th><th>Kyats</th></tr></thead><tbody>
          <tr><th>Min Thu × 3</th><td>3</td><td>6</td><td>9,600</td></tr>
          <tr><th>Thiri</th><td>3</td><td>4</td><td>7,800</td></tr>
          <tr><th>Extra</th><td>0</td><td class="hl">2</td><td class="hl">1,800</td></tr></tbody></table>` },
      { who: 'weiming', text: 'Let me check Thiri\'s bill: 3 × 1,400 + 4 × 900 = 4,200 + 3,600 = 7,800 kyats ✓. The prices work for every bill. Now I can chalk them back on the board!' },
    ],
  },
  keys: [
    { title: 'Line them up', text: 'Write the two purchases one under the other, so the same kind of item sits in the same place. A table or a row of pictures helps.' },
    { title: 'Match the difference', text: 'Cross out what is the same. The <b>extra items</b> cost the <b>extra money</b>. 4 more pencils cost 2,000 kyats more, so 1 pencil costs 2,000 ÷ 4 = 500 kyats.' },
    { title: 'Make it match', text: 'If nothing matches, multiply a <b>whole</b> purchase so that one item has the same quantity. Multiply the money too!' },
    { title: 'Check every line', text: 'Put your prices back into <b>every</b> purchase. If they all work, you have found the answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `The same shapes stand for the same number. Find the numbers.<br>${tri(CORAL)} + ${tri(CORAL)} + ${tri(CORAL)} + ${dot(SKY)} = 31<br>${tri(CORAL)} + ${dot(SKY)} = 15`,
      template: `${tri(CORAL)} = {0} &nbsp;&nbsp; ${dot(SKY)} = {1}`, blanks: [{ answer: 8, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: `Both lines have one ${dot(SKY)}. How many more ${tri(CORAL)} does the first line have? How much bigger is its total?`,
      solution: [`Both lines have one ${dot(SKY)}. The first line has 2 more ${tri(CORAL)}.`, 'Its total is 31 − 15 = 16 more.', `So 2 ${tri(CORAL)} = 16, and ${tri(CORAL)} = 16 ÷ 2 = <b>8</b>.`, `${dot(SKY)} = 15 − 8 = <b>7</b>.`, 'Check: 8 + 8 + 8 + 7 = 31 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Before school opens in June, Su Su pays <b>6,100 kyats</b> for 3 pens and 1 file. Zaw Zaw pays <b>8,700 kyats</b> for 5 pens and 1 file of the same kinds. Find the cost of 1 pen and 1 file.',
      art: orderRows([
        { who: 'Su Su', items: [['pen', 3], ['file', 1]], price: '= 6,100 kyats' },
        { who: 'Zaw Zaw', items: [['pen', 5], ['file', 1]], price: '= 8,700 kyats' },
      ], { label: 'Su Su: 3 pens and 1 file for 6,100 kyats. Zaw Zaw: 5 pens and 1 file for 8,700 kyats' }),
      template: '1 pen: {0} kyats &nbsp;&nbsp; 1 file: {1} kyats', blanks: [{ answer: 1300 }, { answer: 2200 }],
      hint: 'Both bought 1 file. What is different about Zaw Zaw\'s purchase, and how much more did he pay?',
      solution: ['Both bought 1 file. Zaw Zaw bought 5 − 3 = 2 more pens.', 'He paid 8,700 − 6,100 = 2,600 kyats more.', 'So 2 pens cost 2,600 kyats, and 1 pen costs 2,600 ÷ 2 = <b>1,300 kyats</b>.', 'Su Su\'s 3 pens cost 3 × 1,300 = 3,900 kyats, so 1 file costs 6,100 − 3,900 = <b>2,200 kyats</b>.', 'Check Zaw Zaw: 5 × 1,300 + 2,200 = 6,500 + 2,200 = 8,700 kyats ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'During Ramadan, a street market in Yangon fills with evening snacks. Mariam and her friend Ja Seng buy <i>sanwin makin</i> (baked semolina cake). Ja Seng buys <b>4 more pieces</b> than Mariam and pays <b>3,400 kyats more</b>. Mariam buys 7 pieces. How much does 1 piece cost? How much does Mariam pay?',
      art: svg('0 0 340 124', panel(340, 124, `
        ${tx(64, 34, 'Mariam', { anchor: 'end', size: 15 })}
        ${[...Array(7)].map((_, i) => `<rect x="${72 + i * 22}" y="14" width="22" height="30" fill="#f3cf86" ${S} stroke-width="2.2"/>`).join('')}
        ${tx(236, 35, '? kyats', { anchor: 'start', size: 16, b: true })}
        ${tx(64, 82, 'Ja Seng', { anchor: 'end', size: 15 })}
        ${[...Array(11)].map((_, i) => `<rect x="${72 + i * 22}" y="62" width="22" height="30" fill="${i < 7 ? '#f3cf86' : '#ffb3ab'}" ${S} stroke-width="2.2"/>`).join('')}
        ${bracket(226, 314, 100, '', { color: '#d6453a' })}${tx(314, 117, '4 more: 3,400 kyats', { anchor: 'end', size: 14, fill: '#d6453a' })}`, '#fffaf0'), 'Bar model: Mariam 7 units; Ja Seng 11 units, the extra 4 units cost 3,400 kyats', 'style="max-width:380px"'),
      template: '1 piece: {0} kyats &nbsp;&nbsp; Mariam pays: {1} kyats', blanks: [{ answer: 850 }, { answer: 5950 }],
      hint: 'Look at the bar model. The extra 4 pieces match the extra 3,400 kyats.',
      solution: ['The extra 4 pieces cost the extra 3,400 kyats.', '1 piece costs 3,400 ÷ 4 = <b>850 kyats</b>.', 'Mariam pays 7 × 850 = <b>5,950 kyats</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'U Ba is sending storybooks by bus to a village library. A carton with <b>8</b> identical storybooks in it weighs <b>3.9 kg</b>. The same carton with only <b>5</b> of the storybooks weighs <b>2.7 kg</b>. Find the mass of 1 storybook and the mass of the empty carton.',
      template: '1 storybook: {0} kg &nbsp;&nbsp; Empty carton: {1} kg', blanks: [{ answer: 0.4 }, { answer: 0.7 }],
      hint: 'The carton is the same both times. How many storybooks were taken out, and how much lighter did it get?',
      solution: ['The carton is the same, so the difference is 8 − 5 = 3 storybooks.', '3 storybooks weigh 3.9 − 2.7 = 1.2 kg.', '1 storybook weighs 1.2 ÷ 3 = <b>0.4 kg</b>.', '8 storybooks weigh 8 × 0.4 = 3.2 kg, so the empty carton weighs 3.9 − 3.2 = <b>0.7 kg</b>.', 'Check: 0.7 + 5 × 0.4 = 0.7 + 2 = 2.7 kg ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At a food shop near Bogyoke Market, U Kumar pays <b>14,000 kyats</b> for 1 plate of <i>danbauk</i> (chicken biryani) and 2 cups of lime juice. Daw Mya pays <b>27,000 kyats</b> for 3 plates of danbauk and 1 cup of lime juice. Find the price of 1 plate of danbauk and 1 cup of lime juice.',
      art: orderRows([
        { who: 'U Kumar', items: [['rice', 1], ['lime', 2]], price: '= 14,000 kyats' },
        { who: 'Daw Mya', items: [['rice', 3], ['lime', 1]], price: '= 27,000 kyats' },
      ], { label: 'U Kumar: 1 danbauk and 2 lime juice for 14,000 kyats. Daw Mya: 3 danbauk and 1 lime juice for 27,000 kyats' }),
      template: 'Danbauk: {0} kyats &nbsp;&nbsp; Lime juice: {1} kyats', blanks: [{ answer: 8000 }, { answer: 3000 }],
      hint: 'Nothing matches yet. What if U Kumar bought his whole order 3 times? Remember to multiply the money too.',
      solution: ['Make the danbauk match: U Kumar\'s order × 3 is 3 plates of danbauk and 6 lime juice, costing 3 × 14,000 = 42,000 kyats.', 'Compare with Daw Mya: the same 3 plates of danbauk, but 6 − 1 = 5 more lime juice, and 42,000 − 27,000 = 15,000 kyats more.', '5 lime juice cost 15,000 kyats, so 1 lime juice costs 15,000 ÷ 5 = <b>3,000 kyats</b>.', 'U Kumar\'s 2 lime juice cost 6,000 kyats, so 1 plate of danbauk costs 14,000 − 6,000 = <b>8,000 kyats</b>.', 'Check Daw Mya: 3 × 8,000 + 3,000 = 24,000 + 3,000 = 27,000 kyats ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a souvenir stall outside Yangon Zoo:<br>• a cap and a keychain cost <b>15,000 kyats</b> together,<br>• a keychain and a mug cost <b>17,000 kyats</b> together,<br>• a cap and a mug cost <b>22,000 kyats</b> together.<br>Find the price of each item.',
      template: 'Cap: {0} kyats<br>Keychain: {1} kyats<br>Mug: {2} kyats', blanks: [{ answer: 10000 }, { answer: 5000 }, { answer: 12000 }],
      hint: 'Add all three totals. How many caps, keychains and mugs is that?',
      solution: ['Add all three: 2 caps + 2 keychains + 2 mugs = 15,000 + 17,000 + 22,000 = 54,000 kyats.', 'So 1 cap + 1 keychain + 1 mug = 54,000 ÷ 2 = 27,000 kyats.', 'Cap: 27,000 − (keychain + mug) = 27,000 − 17,000 = <b>10,000 kyats</b>.', 'Keychain: 27,000 − (cap + mug) = 27,000 − 22,000 = <b>5,000 kyats</b>.', 'Mug: 27,000 − (cap + keychain) = 27,000 − 15,000 = <b>12,000 kyats</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a noodle shop in Taunggyi, 2 bowls of Shan noodles and 3 cups of avocado shake cost <b>21,000 kyats</b>. 3 bowls of Shan noodles and 2 cups of avocado shake cost <b>24,000 kyats</b>. Find the price of 1 bowl of Shan noodles and 1 cup of avocado shake.',
      template: 'Shan noodles: {0} kyats &nbsp;&nbsp; Avocado shake: {1} kyats', blanks: [{ answer: 6000 }, { answer: 3000 }],
      hint: 'Put both orders together. How many bowls of noodles and cups of shake is that? What do 1 bowl + 1 shake cost?',
      solution: ['Both orders together: 5 noodles + 5 shakes = 21,000 + 24,000 = 45,000 kyats.', 'So 1 noodles + 1 shake = 45,000 ÷ 5 = 9,000 kyats.', 'The second order is 2 sets of (noodles + shake) plus 1 more bowl of noodles.', '2 sets cost 2 × 9,000 = 18,000 kyats, so 1 bowl of noodles = 24,000 − 18,000 = <b>6,000 kyats</b>.', '1 shake = 9,000 − 6,000 = <b>3,000 kyats</b>.', 'Check the first order: 2 × 6,000 + 3 × 3,000 = 12,000 + 9,000 = 21,000 kyats ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Hla Hla has 5 glitter stickers. Kyaw Kyaw has 8 animal stickers. Altogether their stickers are worth <b>6,300 kyats</b>. If Hla Hla gives Kyaw Kyaw 1 glitter sticker and he gives her 1 animal sticker, their stickers will be worth the <b>same</b> amount. How much is 1 glitter sticker worth? How much is 1 animal sticker worth?',
      template: 'Glitter sticker: {0} kyats &nbsp;&nbsp; Animal sticker: {1} kyats', blanks: [{ answer: 700 }, { answer: 350 }],
      hint: 'After the swap, Hla Hla has 4 glitter + 1 animal, and Kyaw Kyaw has 7 animal + 1 glitter. These are worth the same. Take away what matches on both sides.',
      solution: ['After the swap: Hla Hla has 4 glitter + 1 animal. Kyaw Kyaw has 1 glitter + 7 animal. Both are worth the same.', 'Take away 1 glitter and 1 animal from both: 3 glitter are worth the same as 6 animal.', 'So 1 glitter sticker is worth the same as 2 animal stickers.', 'At the start: 5 glitter + 8 animal = 10 animal + 8 animal = 18 animal stickers\' worth = 6,300 kyats.', '1 animal sticker = 6,300 ÷ 18 = <b>350 kyats</b>. 1 glitter sticker = 2 × 350 = <b>700 kyats</b>.', 'Check: after the swap each has 3,150 kyats\' worth (4 × 700 + 350 = 3,150 and 7 × 350 + 700 = 3,150) ✓'] },
  ],
  adult: '<b>What it builds:</b> comparing two purchases to find a price: what is the same cancels out, and the extra items explain the extra money. Questions 5 to 8 are really simultaneous equations in disguise, so they go beyond usual primary school work.<br><br><b>Common mistakes:</b> multiplying the items but forgetting to multiply the money; dividing the extra money by <i>all</i> the items instead of only the <i>extra</i> items; stopping after one price without checking the other purchase.<br><br><b>Tip:</b> at a tea shop or market stall, compare two real bills together. At home, let your child draw the items in two rows and circle what is the same.',
};

/* ===================== Topic 19 ===================== */
function can(x, y, w = 24, h = 28, c = CORAL) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#dfe4ee" ${S} stroke-width="2"/><rect x="${x + 1.5}" y="${y + h * .3}" width="${w - 3}" height="${h * .42}" fill="${c}"/><ellipse cx="${x + w / 2}" cy="${y + 2}" rx="${w / 2 - 1.5}" ry="2.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
}
// Row 1 → Row 2 → Row 3 → … → Row n with jumps of +d
function jumpLine({ first, d, n, word = 'Row', W = 336, H = 156 }) {
  const xs = [36, 108, 180, 300], bw = 52, y = 58;
  const vals = [first, first + d, first + 2 * d, '?'];
  const labs = [`${word} 1`, `${word} 2`, `${word} 3`, `${word} ${n}`];
  let g = '';
  xs.forEach((x, i) => {
    g += `<rect x="${x - bw / 2}" y="${y}" width="${bw}" height="36" rx="9" fill="${i === 3 ? '#fff3c4' : '#d9f3ef'}" ${S} stroke-width="2.4"/>` +
      tx(x, y + 26, vals[i], { size: 19, b: true, fill: i === 3 ? '#c77d00' : INK }) + tx(x, y + 56, labs[i], { size: 15 });
  });
  for (let i = 0; i < 2; i++) {
    const a = xs[i] + 8, b = xs[i + 1] - 8;
    g += `<path d="M${a} ${y - 4} Q${(a + b) / 2} ${y - 34} ${b} ${y - 4}" fill="none" stroke="${CORAL}" stroke-width="2.6"/><path d="M${b - 7} ${y - 11} L${b} ${y - 4} L${b - 9} ${y - 2}" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      tx((a + b) / 2, y - 24, `+${d}`, { size: 15, fill: '#d6453a' });
  }
  g += `<path d="M196 ${y - 4} Q240 ${y - 34} 284 ${y - 4}" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-dasharray="5 5"/>` + tx(240, y - 24, `+${d} …`, { size: 15, fill: '#d6453a' }) + tx(240, y + 24, '…', { size: 22, b: true });
  g += bracket(xs[0], xs[3], 130, `${n - 1} jumps of ${d}`, { color: GRAPE, size: 17 });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `${word} 1 has ${first}; each ${word.toLowerCase()} adds ${d}; ${word} ${n} is ${n - 1} jumps after ${word} 1`, `style="max-width:${W + 40}px"`);
}
// staircase of n rows plus a turned-round copy, making a rectangle
function pairRect({ first, d, n, u = 5, W = 336 }) {
  const last = first + (n - 1) * d, rh = 9, x0 = 14, y0 = 34;
  let g = tx(x0, 21, 'hall', { anchor: 'start', size: 15, fill: '#0f7a73' }) + `<rect x="${x0 + 36}" y="10" width="14" height="12" fill="#9fe3dc" ${S} stroke-width="1.6"/>` +
    tx(x0 + 66, 21, 'copy turned round', { anchor: 'start', size: 15, fill: '#d6453a' }) + `<rect x="${x0 + 208}" y="10" width="14" height="12" fill="#ffc2bb" ${S} stroke-width="1.6"/>`;
  for (let i = 0; i < n; i++) {
    const a = first + i * d, y = y0 + i * rh;
    g += `<rect x="${x0}" y="${y}" width="${a * u}" height="${rh}" fill="#9fe3dc" stroke="${INK}" stroke-width="1.2"/><rect x="${x0 + a * u}" y="${y}" width="${(first + last - a) * u}" height="${rh}" fill="#ffc2bb" stroke="${INK}" stroke-width="1.2"/>`;
  }
  const R = x0 + (first + last) * u;
  g += `<rect x="${x0}" y="${y0}" width="${(first + last) * u}" height="${n * rh}" fill="none" ${S} stroke-width="2.6"/>`;
  g += tx(R + 5, y0 + 10, `${first}+${last}`, { anchor: 'start', size: 15 }) + tx(R + 5, y0 + n * rh, `${last}+${first}`, { anchor: 'start', size: 15 });
  g += bracket(x0, R, y0 + n * rh + 10, `${first} + ${last} = ${first + last} in every row`, { color: GRAPE, size: 17 });
  const H = y0 + n * rh + 44;
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffdf6'), `Each row as a bar, plus a copy turned round: every row makes ${first + last}, ${n} rows`, `style="max-width:${W + 40}px"`);
}
// weekly savings bars: weeks 1..k then … then week n with '?'
function saveBars({ first, d, k = 4, n = 12, unit = 3.2, W = 370, H = 200 }) {
  const base = 168, bw = 40, gap = 20, x0 = 20;
  let g = `<path d="M10 ${base} H${W - 10}" ${S}/>`;
  for (let i = 0; i < k; i++) {
    const v = first + i * d, h = v * unit, x = x0 + i * (bw + gap);
    g += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="4" fill="${i % 2 ? '#9fe3dc' : '#c9f0eb'}" ${S} stroke-width="2.2"/>` + tx(x + bw / 2, base - h - 8, `${v},000`, { size: 13, b: true }) + tx(x + bw / 2, base + 20, `Wk ${i + 1}`, { size: 13 });
    if (i) g += tx(x - gap / 2, base - h - 30, `+${d},000`, { size: 13, fill: '#d6453a', b: true });
  }
  const xd = x0 + k * (bw + gap);
  g += tx(xd + 10, base - 30, '…', { size: 24, b: true });
  const xl = xd + 44, last = first + (n - 1) * d, hl = last * unit;
  g += `<rect x="${xl}" y="${base - hl}" width="${bw}" height="${hl}" rx="4" fill="#fff3c4" stroke="${INK}" stroke-width="2.2" stroke-dasharray="6 4"/>` + tx(xl + bw / 2, base - hl / 2 + 8, '?', { size: 24, b: true, fill: '#c77d00' }) + tx(xl + bw / 2, base + 20, `Wk ${n}`, { size: 13 });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `Savings: week 1 ${first},000 kyats, each week ${d},000 kyats more; week ${n} unknown`, `style="max-width:${W + 40}px"`);
}
// stack of cans: rows listed top to bottom; null = gap row
function canStack(rows, { W = 340, cw = 18, ch = 20 } = {}) {
  let g = '', y = 14;
  rows.forEach(r => {
    if (r === null) { g += tx(W / 2, y + 16, '⋮', { size: 24, b: true }); y += 30; return; }
    const x0 = W / 2 - r * cw / 2;
    for (let i = 0; i < r; i++) g += can(x0 + i * cw, y, cw, ch, i % 2 ? CORAL : SUN);
    y += ch + 2;
  });
  g += `<rect x="10" y="${y}" width="${W - 20}" height="8" rx="3" fill="#c98b55" ${S} stroke-width="2"/>`;
  return { g, y };
}
function ringsArt() {
  const cx = 112, cy = 118, W = 360, H = 236;
  let g = '';
  const rs = [[100, false], [80, true], [60, true], [38, false]];
  rs.forEach(([r, dash]) => {
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${dash ? '#9aa6bd' : TEAL}" stroke-width="${dash ? 2.4 : 3.2}" ${dash ? 'stroke-dasharray="6 6"' : ''}/>`;
    const k = Math.round(r / 6.5);
    if (!dash) for (let i = 0; i < k; i++) { const a = i * 2 * Math.PI / k; g += `<circle cx="${r1(cx + r * Math.cos(a))}" cy="${r1(cy + r * Math.sin(a))}" r="4.5" fill="${r < 50 ? SUN : CORAL}" stroke="${INK}" stroke-width="1.6"/>`; }
  });
  // the big drum in the middle: a wooden barrel with a skin on top and rope lacing
  g += `<path d="M${cx - 15} ${cy - 10} q-6 14 2 27 h26 q8 -13 2 -27z" fill="#a8552f" ${S} stroke-width="2.4"/><path d="M${cx - 14} ${cy - 5} l7 20 l7 -20 l7 20 l7 -20" fill="none" stroke="${SUN}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy - 10}" rx="15.5" ry="6" fill="#fff1d6" ${S} stroke-width="2.4"/>`;
  g += `<path d="M${cx + 30} ${cy + 24} L236 ${cy + 60}" stroke="${INK}" stroke-width="1.6"/>` + tx(240, cy + 58, 'inner ring:', { anchor: 'start', size: 14 }) + tx(240, cy + 76, '20 pupils', { anchor: 'start', size: 15, b: true, fill: '#c77d00' });
  g += `<path d="M${cx + 86} ${cy - 50} L236 ${cy - 62}" stroke="${INK}" stroke-width="1.6"/>` + tx(240, cy - 70, 'outer ring:', { anchor: 'start', size: 14 }) + tx(240, cy - 52, '56 pupils', { anchor: 'start', size: 15, b: true, fill: '#d6453a' });
  g += tx(240, cy + 6, 'rings in', { anchor: 'start', size: 14, fill: '#5d6b88' }) + tx(240, cy + 24, 'between: ?', { anchor: 'start', size: 14, fill: '#5d6b88' });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f2fbf4'), 'Rings of pupils around a big drum: inner ring 20, outer ring 56, rings in between unknown', 'style="max-width:400px"');
}
const t19 = {
  id: 't19',
  title: 'Number Patterns with a Common Difference',
  intro: 'Seats in a school hall, milk cans in a tea shop, money saved each week: when the same amount is added every time, a few clever rules tell you any number in the pattern, and even the total, without listing them all!',
  skills: ['Number patterns', 'Counting jumps', 'Adding in pairs'],
  art: () => {
    const st = canStack([3, 4, 5, 6, 7], { W: 230, cw: 26, ch: 28 });
    return svg('0 0 360 220', panel(360, 220, `
      <rect x="0" y="0" width="360" height="12" fill="${LEAF}"/>
      <g transform="translate(6 20)">${st.g}</g>
      ${[3, 4, 5, 6, 7].map((v, i) => tx(262, 56 + i * 30, `${v}`, { size: 20, b: true, fill: i % 2 ? '#d6453a' : '#0f7a73' })).join('')}
      ${[0, 1, 2, 3].map(i => tx(300, 72 + i * 30, '+1', { size: 14, fill: GRAPE })).join('')}
      ${tx(282, 28, 'cans', { size: 15 })}
      ${tx(130, 212, 'Each row has 1 more can', { size: 16, b: true, fill: '#0f7a73' })}`, '#fff8ec'), 'A stack of condensed-milk cans with 3, 4, 5, 6 and 7 cans in its rows');
  },
  img: { src: 'img/p4/t19.webp', alt: 'U Ba stacks condensed-milk cans in a pyramid at a tea shop while Thiri and Saw Htoo watch' },
  explore: {
    setup: 'The school hall is being set up for the prize-giving concert at the end of the school year. Row 1 has <b>12</b> seats, and each row has <b>2 more</b> seats than the row in front of it. There are <b>15</b> rows.',
    art: () => {
      let chairs = '';
      for (let r = 0; r < 5; r++) {
        const n = 12 + 2 * r, y = 92 + r * 30, w = 10, x0 = 170 - n * w / 2;
        for (let i = 0; i < n; i++) chairs += `<rect x="${x0 + i * w + 2}" y="${y}" width="${w - 4}" height="16" rx="4" fill="${r % 2 ? '#7b9cff' : '#9fb4ff'}" ${S} stroke-width="2"/><rect x="${x0 + i * w + 2}" y="${y + 13}" width="${w - 4}" height="5" rx="2" fill="#5a6fd6"/>`;
      }
      return svg('0 0 340 300', panel(340, 300, `
        <rect x="0" y="0" width="340" height="300" fill="#fdf2e2"/>
        <rect x="40" y="10" width="260" height="58" fill="#ffe7b0" ${S}/>
        <path d="M40 10 h50 q-8 30 0 58 h-50z M300 10 h-50 q8 30 0 58 h50z" fill="#e0282e" ${S}/>
        ${tx(170, 46, 'School Concert', { size: 17, b: true, fill: '#c0392b' })}
        <rect x="30" y="66" width="280" height="10" fill="#c98b55" ${S} stroke-width="2"/>
        ${chairs}
        ${tx(104, 106, 'Row 1', { anchor: 'end', size: 13, fill: '#5d6b88' })}
        ${kid('chloe', { x: 34, y: 222, s: .58, pose: 'wave' })}${kid('arjun', { x: 306, y: 222, s: .58, pose: 'think', mood: 'think' })}`, '#fdf2e2'), 'A school hall with rows of seats; each row has more seats than the one in front');
    },
    steps: [
      { who: 'chloe', text: 'Row 1 has 12 seats, Row 2 has 14, Row 3 has 16, Row 4 has 18… The same number, 2, is added every time. We call 2 the <b>common difference</b>.' },
      { who: 'arjun', mood: 'think', text: 'How many seats are in <b>Row 15</b>? Do I have to list all 15 rows?' },
      { who: 'leo', mood: 'teach', text: 'No need! Count the <b>jumps</b>. From Row 1 to Row 15 there are only <b>14 jumps</b>, because there is always one jump fewer than rows. Row 15 = 12 + 14 × 2 = <b>40</b> seats.',
        art: () => jumpLine({ first: 12, d: 2, n: 15 }) },
      { who: 'aisyah', text: 'How many seats are there <b>altogether</b>? Here\'s a trick: draw each row as a bar, then add a copy of the hall turned round. Row 1 + Row 15 = 12 + 40 = 52, Row 2 + Row 14 = 14 + 38 = 52… every row makes <b>52</b>!',
        art: () => pairRect({ first: 12, d: 2, n: 15 }) },
      { who: 'leo', mood: 'teach', text: 'Together they make a rectangle: 15 rows of 52 = 780 seats. That is <b>two halls\' worth</b>, so the hall has 780 ÷ 2 = <b>390</b> seats.<br><b>Sum = (first + last) × number of rows ÷ 2</b>' },
      { who: 'weiming', text: 'It works the other way too. If the last row had <b>50</b> seats, that is 50 − 12 = 38 more than Row 1, which is 38 ÷ 2 = 19 jumps. So there would be 19 + 1 = <b>20</b> rows.',
        art: () => `<table class="tbl"><thead><tr><th>To find…</th><th>Do this</th></tr></thead><tbody>
          <tr><td><i>n</i>th number</td><td>first + (<i>n</i> − 1) × difference</td></tr>
          <tr><td>how many numbers</td><td>(last − first) ÷ difference + 1</td></tr>
          <tr><td>the total</td><td>(first + last) × how many ÷ 2</td></tr></tbody></table>` },
    ],
  },
  keys: [
    { title: 'Common difference', text: 'The same amount is added (or taken away) each time. In 5, 8, 11, 14, … the common difference is 3.' },
    { title: 'Any number in the pattern', text: '<i>n</i>th number = first + (<i>n</i> − 1) × difference. There is always <b>one jump fewer</b> than numbers.' },
    { title: 'How many numbers?', text: 'Count the jumps, then add 1: (last − first) ÷ difference + 1.' },
    { title: 'Add them all', text: 'Pair the first with the last: total = (first + last) × how many ÷ 2.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these number patterns have a <b>common difference</b>?',
      options: ['5, 9, 13, 17, 21', '2, 4, 8, 16, 32', '30, 26, 22, 18, 14', '1, 3, 6, 10, 15'], answer: [0, 2],
      hint: 'Work out the difference between each number and the next. Is it the same every time?',
      solution: ['5, 9, 13, 17, 21: add 4 every time ✓', '2, 4, 8, 16, 32: the gaps are 2, 4, 8, 16. They change (each number doubles) ✗', '30, 26, 22, 18, 14: take away 4 every time ✓ (a pattern can go down too)', '1, 3, 6, 10, 15: the gaps are 2, 3, 4, 5. They grow ✗'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at this number pattern: <b>7, 11, 15, 19, …</b><br>What is the common difference? What is the <b>20th</b> number?',
      template: 'Common difference = {0} &nbsp;&nbsp; 20th number = {1}', blanks: [{ answer: 4, size: 'sm' }, { answer: 83 }],
      hint: 'From the 1st number to the 20th number, how many jumps are there?',
      solution: ['Each number is 4 more than the one before, so the common difference is <b>4</b>.', 'From the 1st to the 20th number there are 20 − 1 = 19 jumps.', '20th number = 7 + 19 × 4 = 7 + 76 = <b>83</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Khine saves <b>5,000 kyats</b> in her clay money pot in the first week. Each week after that, she saves <b>3,000 kyats more</b> than the week before. How much does she save in week 12?',
      art: saveBars({ first: 5, d: 3 }),
      template: '{0} kyats', blanks: [{ answer: 38000 }],
      hint: 'From week 1 to week 12, how many times does she add 3,000 kyats?',
      solution: ['From week 1 to week 12 there are 12 − 1 = 11 jumps of 3,000 kyats.', 'Week 12: 5,000 + 11 × 3,000 = 5,000 + 33,000 = <b>38,000 kyats</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In Myanmar, people set clay pots of drinking water by the road for anyone who is thirsty. On a cycling route across the Bagan plain, the first water-pot stand is <b>1.8 km</b> from the start. After that, there is a stand every <b>1.2 km</b>. How far from the start is the <b>9th</b> stand?',
      template: '{0} km', blanks: [{ answer: 11.4 }],
      hint: 'The 1st stand is at 1.8 km. How many 1.2 km gaps are there between the 1st and the 9th stand?',
      solution: ['Between the 1st and the 9th stand there are 9 − 1 = 8 gaps.', '8 × 1.2 km = 9.6 km', '9th stand: 1.8 + 9.6 = <b>11.4 km</b> from the start.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Uncle Tun looks after a long wooden footbridge. Its posts are numbered, and he paints a green mark on posts <b>4, 10, 16, 22, …, 154</b> (every 6th post) to show which ones he has checked. How many marks does he paint? Post 100 has a mark. Which mark is it (1st, 2nd, 3rd, …)?',
      template: '{0} marks &nbsp;&nbsp; Post 100 has mark number {1}', blanks: [{ answer: 26 }, { answer: 17 }],
      hint: 'How many jumps of 6 take you from 4 to 154? Remember: there is one more number than jumps.',
      solution: ['The common difference is 6.', 'From 4 to 154: (154 − 4) ÷ 6 = 150 ÷ 6 = 25 jumps, so there are 25 + 1 = <b>26</b> marks.', 'From 4 to 100: (100 − 4) ÷ 6 = 96 ÷ 6 = 16 jumps, so post 100 has mark number 16 + 1 = <b>17</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the total: <b>1 + 3 + 5 + 7 + … + 59</b> (all the odd numbers from 1 to 59).',
      template: '{0} numbers are added. &nbsp; Total = {1}', blanks: [{ answer: 30 }, { answer: 900 }],
      hint: 'First count the numbers: (last − first) ÷ 2 + 1. Then pair the first with the last.',
      solution: ['How many numbers: (59 − 1) ÷ 2 + 1 = 29 + 1 = <b>30</b>.', 'First + last = 1 + 59 = 60, and every pair adds up to 60.', 'Total = 60 × 30 ÷ 2 = <b>900</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A tea shop in Mandalay stacks its cans of condensed milk in rows. The top row has <b>4</b> cans. Each row has 1 more can than the row above it. The bottom row has <b>15</b> cans. How many rows are there? How many cans are there altogether?',
      art: (() => { const st = canStack([4, 5, 6, null, 15]); return svg(`0 0 340 ${st.y + 30}`, panel(340, st.y + 30, st.g + tx(250, 32, '← 4 cans', { anchor: 'start', size: 14 }) + tx(260, 54, '← 5 cans', { anchor: 'start', size: 14 }) + tx(268, 76, '← 6 cans', { anchor: 'start', size: 14 }) + tx(170, st.y + 25, 'bottom row: 15 cans', { size: 14 }), '#fff8ec'), 'A stack of cans: rows of 4, 5, 6 cans and so on down to 15 cans', 'style="max-width:380px"'); })(),
      template: '{0} rows &nbsp;&nbsp; {1} cans', blanks: [{ answer: 12 }, { answer: 114 }],
      hint: 'Rows: (15 − 4) ÷ 1 + 1. Then add the rows in pairs: top row + bottom row.',
      solution: ['Number of rows: (15 − 4) ÷ 1 + 1 = 11 + 1 = <b>12</b>.', 'Top + bottom = 4 + 15 = 19. The 2nd row + the 2nd-last row = 5 + 14 = 19, and so on.', 'Total = 19 × 12 ÷ 2 = <b>114</b> cans.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On school sports day, <b>380</b> pupils do exercises to the beat of a big drum. They stand in rings around the drum, one ring inside another. The inner ring has <b>20</b> pupils and the outer ring has <b>56</b> pupils. Each ring has the same number of pupils more than the ring inside it. How many rings are there? How many more pupils does each ring have than the ring inside it?',
      art: ringsArt(),
      template: '{0} rings &nbsp;&nbsp; {1} more pupils in each ring', blanks: [{ answer: 10 }, { answer: 4 }],
      hint: 'Use total = (first + last) × number of rings ÷ 2. What is first + last here?',
      solution: ['Inner + outer = 20 + 56 = 76.', 'Total = 76 × number of rings ÷ 2 = 380, so 76 × number of rings = 760.', 'Number of rings = 760 ÷ 76 = <b>10</b>.', 'From the inner ring to the outer ring there are 10 − 1 = 9 jumps, and 56 − 20 = 36 pupils are added.', 'Each ring has 36 ÷ 9 = <b>4</b> more pupils than the ring inside it.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kyaw Kyaw is saving for a second-hand bicycle for 9 weeks. In week 1 he saves <b>6,000 kyats</b>. Each week he saves the same amount more than the week before. He saves <b>198,000 kyats</b> altogether. How much more does he save each week? How much does he save in week 9?',
      template: '{0} kyats more each week<br>Week 9: {1} kyats', blanks: [{ answer: 4000 }, { answer: 38000 }],
      hint: 'Total = (week 1 + week 9) × 9 ÷ 2. Use the total to find week 1 + week 9 first.',
      solution: ['(Week 1 + week 9) × 9 ÷ 2 = 198,000, so (week 1 + week 9) × 9 = 396,000.', 'Week 1 + week 9 = 396,000 ÷ 9 = 44,000, so week 9 = 44,000 − 6,000 = <b>38,000 kyats</b>.', 'From week 1 to week 9 there are 8 jumps: 38,000 − 6,000 = 32,000.', 'Each jump: 32,000 ÷ 8 = <b>4,000 kyats</b> more each week.', 'Check, in thousands: 6 + 10 + 14 + 18 + 22 + 26 + 30 + 34 + 38 = 198 ✓'] },
  ],
  adult: '<b>What it builds:</b> seeing that a pattern with a common difference grows in equal jumps, so any number in it, and even the total, can be found without a long list. The rules for the <i>n</i>th number and the total go beyond primary school.<br><br><b>Where the idea comes from:</b> the pairing trick is often told as a story about the mathematician Carl Friedrich Gauss as a schoolboy.<br><br><b>Common mistakes:</b> using <i>n</i> × difference instead of (<i>n</i> − 1) × difference (a fence has one gap fewer than posts); forgetting the +1 when counting numbers; forgetting to halve when pairing.<br><br><b>Tip:</b> lay out rows of beans or matchsticks, each row 2 longer than the last. Write down the first few numbers, then test the rule on them before trusting it.',
};

/* ===================== Maths Story: Counting the Sports Day March ===================== */
// The four sports-day teams: the colour is worn as a headband and a neck scarf over the school uniform.
const TEAM = { red: CORAL, gold: SUN, blue: SKY, plum: GRAPE };
const TEAMS = ['red', 'gold', 'blue', 'plum'];
const SKIN = ['#f6d2b0', '#d9a77d', '#a8714f', '#f3cfae', '#8a5a3c'];
const LONGYI = '#2f6b45';
// a pupil in the march, about 50 units tall at s = 1 (head centre at y = -5, sandals at y = 32):
// white school top, green longyi, headband and scarf in the team colour
function marcher(x, y, s = 1, { g = 'red', skin = SKIN[0], longHair = false } = {}) {
  const c = TEAM[g];
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">
    <ellipse cx="-3.8" cy="32" rx="4.4" ry="2.3" fill="${INK}"/><ellipse cx="3.8" cy="32" rx="4.4" ry="2.3" fill="${INK}"/>
    <path d="M-8.5 16 h17 l1 15 h-19z" fill="${LONGYI}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M1 18 l-2 12" stroke="#1e4a2f" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-9.5 4 q9.5 -3.5 19 0 l1 14 h-21z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-5 3.5 l5 8 l5 -8z" fill="${c}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    ${longHair ? `<path d="M5 -9 q8 1 7 13 q-2 4 -5 1 q1 -7 -3 -9z" fill="#2b2321" stroke="${INK}" stroke-width="1.6"/>` : ''}
    <circle cx="0" cy="-5" r="7" fill="${skin}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="-2.5" cy="-3.6" r="1.1" fill="${INK}"/><circle cx="2.5" cy="-3.6" r="1.1" fill="${INK}"/>
    <path d="M-7.5 -6 q-1 -9 7.5 -9 q8.5 0 7.5 9 q-7.5 -4 -15 0z" fill="#2b2321" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-7.4 -8 q7.4 -3.6 14.8 0" fill="none" stroke="${c}" stroke-width="3"/>
  </g>`;
}
// small head with a team headband (for counting diagrams)
const marcherHead = (x, y, g, hi = false) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(.78)">${hi ? `<circle r="10.5" fill="${CORAL}" opacity=".55"/>` : ''}<circle cy="1" r="6.5" fill="${SKIN[(Math.round(x) >> 4) % 5]}" stroke="${INK}" stroke-width="1.8"/><path d="M-7.2 0 q-1 -9.5 7.2 -9.5 q8.2 0 7.2 9.5 q-7.2 -4 -14.4 0z" fill="#2b2321" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-7 -2.6 q7 -3.4 14 0" fill="none" stroke="${TEAM[g]}" stroke-width="3.2"/></g>`;
// Eh Wah, who leads the march: school uniform, red headband and a whistle on a cord
function leader(x, y, s) {
  const k = { skin: '#a8714f', hair: 'short', hairC: '#1d1716', shirt: '#ffffff', bottom: LONGYI };
  return kid(k, { x, y, s, pose: 'wave' }) + `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30 -13 q30 -14 60 0" fill="none" stroke="${INK}" stroke-width="10"/><path d="M-30 -13 q30 -14 60 0" fill="none" stroke="${CORAL}" stroke-width="6"/>
    <path d="M-12 36 q12 22 24 0" fill="none" stroke="${SUN}" stroke-width="3"/><rect x="-6" y="46" width="13" height="8" rx="3" fill="${SUN}" ${S} stroke-width="2"/></g>`;
}
// the school's sports-day flag: teal with a gold sun and a row of woven diamonds
function schoolFlag(x, y, w = 54) {
  const h = r1(w * 2 / 3), n = 6, d = w / n;
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${TEAL}"/><circle cx="${w / 2}" cy="${r1(h * .4)}" r="${r1(h * .22)}" fill="${SUN}"/>
    <path d="${[...Array(n)].map((_, i) => `M${r1(i * d)} ${r1(h - 5)} l${r1(d / 2)} -4 l${r1(d / 2)} 4 l${r1(-d / 2)} 4z`).join(' ')}" fill="#fff1d6"/>
    <rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
}
// Mount Zwegabin near Hpa-An: a long steep limestone ridge rising from flat fields, base at y
const zwegabin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0 C-90 -14 -78 -22 -66 -44 L-54 -58 L-42 -54 L-26 -80 L-12 -74 L4 -88 L20 -70 L34 -72 L48 -46 L64 -40 C76 -18 92 -10 112 0z" fill="#8fae9c" stroke="#5f8270" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M-42 -52 l-6 22 M-12 -70 l-6 30 M20 -66 l5 28 M48 -42 l6 18" stroke="#5f8270" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
// clue panels: rows of k with r left over (unknown total, so only a few rows are shown)
function lineUps(clues, { W = 340, unitWord = 'rows', label = 'Lining up in rows, with some left over', heads = false } = {}) {
  const sp = 16, pads = 16, gs = TEAMS;
  const widths = clues.map(([k]) => Math.max(k * sp + pads, 92));
  const gap = (W - widths.reduce((a, b) => a + b, 0)) / (clues.length + 1);
  const item = (cx, cy, j, hi) => heads ? marcherHead(cx, cy, gs[j % 4], hi) : `<circle cx="${r1(cx)}" cy="${cy}" r="6" fill="${hi ? CORAL : '#9fe3dc'}" stroke="${INK}" stroke-width="1.8"/>`;
  let g = '', x = gap;
  clues.forEach(([k, r, title], i) => {
    const w = widths[i], cx = x + w / 2, x0 = cx - (k - 1) * sp / 2;
    g += `<rect x="${r1(x)}" y="8" width="${r1(w)}" height="150" rx="12" fill="#fff" stroke="#c9d3e6" stroke-width="2"/>`;
    g += tx(r1(cx), 30, title || `${unitWord} of ${k}`, { size: 15, b: true, fill: '#0f7a73' });
    for (let row = 0; row < 2; row++) for (let j = 0; j < k; j++) g += item(x0 + j * sp, 48 + row * 20, j + row, false);
    g += tx(r1(cx), 104, '⋮', { size: 20, b: true });
    for (let j = 0; j < r; j++) g += item(x0 + j * sp, 120, j + 1, true);
    g += tx(r1(cx), 148, r === 0 ? 'none left over' : `${r} left over`, { size: 14, fill: '#d6453a' });
    x += w + gap;
  });
  return svg(`0 0 ${W} 166`, panel(W, 166, g, '#f3f6fb'), label, `style="max-width:${W + 40}px"`);
}
// number line from 0 to max: hops of d from start; the range lo..hi is shaded
function hopLine({ start, d, max = 200, lo = 150, hi = 200, good = [], faded = [], W = 340 }) {
  const x0 = 22, x1 = 318, ay = 84, H = 146, X = v => r1(x0 + (x1 - x0) * v / max);
  const vals = []; for (let v = start; v <= max; v += d) vals.push(v);
  let g = `<rect x="${X(lo)}" y="${ay - 50}" width="${r1(X(hi) - X(lo))}" height="84" rx="8" fill="#fff3c4" stroke="#c98a1b" stroke-width="2" stroke-dasharray="5 4"/>`;
  g += tx(X((lo + hi) / 2), ay + 54, `${lo} to ${hi}`, { size: 14, fill: '#c77d00', b: true });
  g += `<path d="M${x0} ${ay} H${x1 + 8}" ${S} stroke-width="2.6"/><path d="M${x1 + 2} ${ay - 6} l7 6 l-7 6" fill="none" ${S} stroke-width="2.6"/><path d="M${x0} ${ay - 7} v14" ${S} stroke-width="2.6"/>` + tx(x0, ay + 26, '0', { size: 14, fill: '#5d6b88' });
  const arc = (a, b, dash) => { const m = r1((a + b) / 2), c = dash ? '#9aa6bd' : CORAL; return `<path d="M${a + 6} ${ay - 9} Q${m} ${ay - 44} ${b - 6} ${ay - 9}" fill="none" stroke="${c}" stroke-width="2.6" ${dash ? 'stroke-dasharray="5 5"' : ''}/><path d="M${r1(b - 13)} ${ay - 15} L${r1(b - 6)} ${ay - 9} L${r1(b - 15)} ${ay - 7}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; };
  for (let i = 0; i + 1 < vals.length; i++) { const fd = faded.includes(vals[i + 1]); g += arc(X(vals[i]), X(vals[i + 1]), fd) + tx(r1((X(vals[i]) + X(vals[i + 1])) / 2), ay - 32, `+${d}`, { size: 14, fill: fd ? '#7d8aa6' : '#d6453a' }); }
  vals.forEach(v => { const ok = good.includes(v), fd = faded.includes(v); g += `<circle cx="${X(v)}" cy="${ay}" r="7" fill="${ok ? LEAF : fd ? '#dfe4ee' : '#9fe3dc'}" stroke="${fd ? '#7d8aa6' : INK}" stroke-width="2"/>` + tx(X(v), ay + 26, v, { size: 15, b: true, fill: ok ? '#1f8a4c' : fd ? '#7d8aa6' : INK }); });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `Number line from 0 to ${max}: ${vals.join(', ')}, jumps of ${d}; the range ${lo} to ${hi} is shaded`, `style="max-width:${W + 40}px"`);
}
const remTable = (rows, heads) => `<table class="tbl" style="font-size:15px"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${r.ok && i === r.length - 1 ? 'hl' : ''}" style="white-space:nowrap">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const mk = (arr, ok) => Object.assign(arr, { ok });
const remRow = (n, d, want) => { const q = Math.floor(n / d), r = n % d; return mk([`${n}`, `${n} ÷ ${d} = ${q} r ${r}`, r === want ? '✓' : '✗'], r === want); };

const S2 = {
  id: 'S2',
  title: 'Counting the Sports Day March',
  intro: 'How many pupils are marching on sports day? Nobody has time to count them one by one! Ask them to line up in rows a few times. The pupils left over each time are all the clues you need.',
  skills: ['Remainders', 'Common multiples', 'List and test'],
  art: () => {
    const mix = [['red', 0], ['gold', 2], ['blue', 3], ['plum', 1], ['red', 4], ['blue', 0], ['gold', 1], ['plum', 3], ['red', 2], ['gold', 4], ['blue', 1], ['plum', 0]];
    let march = '', k = 0;
    [86, 110, 134, 158].forEach(y => [214, 246, 278].forEach(x => { const [g, sk] = mix[k]; march += marcher(x, y + 6, .64, { g, skin: SKIN[sk], longHair: k % 2 === 0 }); k++; }));
    march += marcher(214, 188, .64, { g: 'gold', skin: SKIN[3] }) + marcher(246, 188, .64, { g: 'red', skin: SKIN[1], longHair: true });
    return svg('0 0 360 220', panel(360, 220, `
      <rect x="0" y="0" width="360" height="220" fill="#dff1ff"/>
      ${A.cloud(250, 52, .6)}
      ${zwegabin(118, 114, .95)}
      <path d="M0 112 ${[...Array(12)].map(() => 'q15 -12 30 0').join(' ')} V120 H0z" fill="#6fcf87"/>
      <rect x="0" y="112" width="360" height="108" fill="#9edcaa"/>
      <path d="M0 204 H360" stroke="#fff" stroke-width="4"/>
      <path d="M30 206 V18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M30 206 V18" stroke="#c9cfdc" stroke-width="2"/><circle cx="30" cy="16" r="4" fill="${SUN}" ${S} stroke-width="2"/>
      ${schoolFlag(32, 22, 54)}
      ${leader(138, 124, .5)}
      ${march}
      <rect x="194" y="175" width="72" height="38" rx="10" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-dasharray="6 4"/>
      ${tx(314, 190, '2 left', { size: 15, b: true, fill: '#d6453a' })}${tx(314, 206, 'over!', { size: 15, b: true, fill: '#d6453a' })}
      <path d="M170 46 L152 96 L190 46z" fill="#fff" ${S}/>
      <rect x="146" y="10" width="200" height="38" rx="19" fill="#fff" ${S}/><path d="M168 46 h24" stroke="#fff" stroke-width="5"/>
      ${tx(246, 36, 'Rows of 3, line up!', { size: 18, b: true, fill: '#c0392b' })}`, '#dff1ff'), 'With Mount Zwegabin behind the school field, Eh Wah calls the marchers into rows of 3 beside the school sports flag; 2 pupils are left over');
  },
  explore: {
    title: 'The Story',
    setup: 'It is <b>sports day</b> at Saw Htoo\'s school in Hpa-An, with Mount Zwegabin standing behind the field! The red, gold, blue and plum teams will open the day by marching round the field together, and Saw Htoo\'s cousin <b>Eh Wah</b> leads them. Just before the march, somebody knocks the water jar over the name list of <b>Teacher Khin Khin</b>. She must tell the headteacher how many pupils are marching, and all she remembers is that there are <b>between 150 and 200</b>.',
    art: () => svg('0 0 340 300', panel(340, 300, `
      <rect x="0" y="0" width="340" height="300" fill="#eaf6ff"/>
      <path d="M0 6 Q170 30 340 6" fill="none" stroke="${INK}" stroke-width="1.6"/>
      ${[...Array(11)].map((_, i) => { const x = 14 + i * 30, y = r1(6 + 24 * (1 - Math.pow((x - 170) / 170, 2)) * .75); return `<path d="M${x - 8} ${y} h16 l-8 13z" fill="${TEAM[TEAMS[i % 4]]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`; }).join('')}
      <circle cx="300" cy="48" r="17" fill="#ffd45c"/><circle cx="300" cy="48" r="25" fill="#ffd45c" opacity=".25"/>
      ${zwegabin(170, 254, 1.5)}
      <rect x="0" y="252" width="340" height="48" fill="#9edcaa"/>
      <g transform="translate(26 82) rotate(-4)">
        <rect width="134" height="122" rx="10" fill="#c98b55" ${S}/>
        <rect x="10" y="14" width="114" height="100" rx="3" fill="#fff" stroke="${INK}" stroke-width="2"/>
        <rect x="47" y="-6" width="40" height="16" rx="4" fill="#c9cfdc" ${S} stroke-width="2.4"/>
        ${tx(67, 34, 'NAME LIST', { size: 13, b: true })}
        ${[0, 1, 2].map(i => `<path d="M20 ${48 + i * 16} h40 M70 ${48 + i * 16} h40" stroke="#c9d3e6" stroke-width="3" stroke-linecap="round"/>`).join('')}
        <ellipse cx="52" cy="58" rx="28" ry="12" fill="#3f7fb0" opacity=".35"/><ellipse cx="92" cy="72" rx="22" ry="10" fill="#3f7fb0" opacity=".3"/>
        ${tx(67, 104, 'Total: ???', { size: 15, b: true, fill: '#d6453a' })}
      </g>
      <g transform="translate(182 76) rotate(3)">
        <rect width="142" height="126" rx="8" fill="#fff8d6" ${S}/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${22 + i * 20}" cy="2" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join('')}
        ${tx(71, 28, 'Clues', { size: 16, b: true, fill: '#0f7a73' })}
        ${tx(71, 52, 'rows of 3 → 2 left', { size: 13 })}
        ${tx(71, 74, 'rows of 5 → 3 left', { size: 13 })}
        ${tx(71, 96, 'rows of 7 → 4 left', { size: 13 })}
        ${tx(71, 116, '150 to 200 pupils', { size: 12, fill: '#5d6b88' })}
      </g>
      ${kid('chloe', { x: 62, y: 230, s: .52, pose: 'wave' })}
      ${leo({ x: 168, y: 230, s: .47, pose: 'point' })}
      ${kid('weiming', { x: 282, y: 230, s: .52, pose: 'think', mood: 'think' })}`, '#eaf6ff'), 'A water-soaked name list with the total smudged, next to a notepad of three clues; Thiri, Shwe Zee and Min Thu are ready to help'),
    steps: [
      { who: 'arjun', text: 'Eh Wah has a plan. "Rows of 3, line up!" <b>2</b> pupils are left over. "Rows of 5!" <b>3</b> are left over. "Rows of 7!" <b>4</b> are left over. Teacher Khin Khin is still counting heads one by one. Can we beat her?',
        art: () => lineUps([[3, 2], [5, 3], [7, 4]], { heads: true, label: 'Rows of 3: 2 pupils left over. Rows of 5: 3 left over. Rows of 7: 4 left over' }) },
      { who: 'leo', mood: 'teach', text: 'Each group left over is a <b>remainder</b> clue: the number ÷ 3 leaves 2, ÷ 5 leaves 3 and ÷ 7 leaves 4. Start with the <b>biggest</b> divisor, 7, because its list has the fewest numbers to test. Start at 4, then add 7 each time: 4, 11, 18, 25, 32, …' },
      { who: 'chloe', text: 'Now test them with the rows-of-5 clue. Which one leaves <b>3</b> when divided by 5?',
        art: () => remTable([remRow(4, 5, 3), remRow(11, 5, 3), remRow(18, 5, 3)], ['Number', '÷ 5', 'r 3?']) },
      { who: 'weiming', text: '<b>18</b> fits both clues! To find the next one, jump by <b>35</b>. 35 is a multiple of both 5 and 7, so adding 35 pupils just adds full rows of 5 and full rows of 7. The left-overs stay the same: 18, 53, 88, 123, 158, 193.',
        art: () => hopLine({ start: 18, d: 35 }) },
      { who: 'aisyah', text: 'Last clue: which of these leave <b>2</b> when divided by 3?',
        art: () => remTable([18, 53, 88, 123, 158, 193].map(n => remRow(n, 3, 2)), ['Number', '÷ 3', 'r 2?']) },
      { who: 'leo', mood: 'teach', text: '<b>53</b> is the smallest number that fits all three clues, and <b>158</b> is the next. They are 105 apart, because 3 × 5 × 7 = <b>105</b> is a common multiple of 3, 5 and 7. So the numbers that fit go 53, 158, 263, … Only <b>158</b> is between 150 and 200. The range picks the one answer!',
        art: () => hopLine({ start: 53, d: 105, max: 300, good: [53, 158], faded: [263] }) },
      { who: 'weiming', text: 'Let me check: 158 ÷ 3 = 52 r <b>2</b> ✓, 158 ÷ 5 = 31 r <b>3</b> ✓, 158 ÷ 7 = 22 r <b>4</b> ✓. Teacher Khin Khin reports <b>158 pupils</b> just as the drum starts, and her head count a few minutes later agrees.' },
    ],
  },
  keys: [
    { title: 'Remainders are clues', text: '"In rows of 5, 3 are left over" means: the number ÷ 5 leaves a <b>remainder</b> of 3.' },
    { title: 'List, then test', text: 'List the numbers that fit one clue (the <b>biggest</b> divisor gives the shortest list). Test each one against the next clue.' },
    { title: 'Jump, then use the range', text: 'Once a number fits two clues, add a <b>common multiple</b> to find the next one (for 5 and 7, jump by 35). The range then tells you which one is the answer.' },
    { title: 'All short by the same?', text: 'If every grouping is short by the same amount, the number is a common multiple minus that amount. ÷ 3 r 2 and ÷ 4 r 3: both are 1 short, so try 12 − 1 = 11.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Daw Mya fries samusas for a tea shop and packs them into bags of 4. She has <b>1</b> samusa left over. How many could she have made?',
      options: ['18', '21', '24', '26'], answer: 1,
      hint: 'Divide each number by 4. Which one leaves a remainder of 1?',
      solution: ['18 ÷ 4 = 4 r 2 ✗', '21 ÷ 4 = 5 r <b>1</b> ✓', '24 ÷ 4 = 6 r 0 ✗', '26 ÷ 4 = 6 r 2 ✗', 'So she could have made <b>21</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Saw Htoo has fewer than 12 marbles. When he puts them in groups of 3, <b>2</b> are left over. When he puts them in groups of 4, <b>1</b> is left over. How many marbles does he have?',
      template: '{0} marbles', blanks: [{ answer: 5, size: 'sm' }],
      hint: 'List the numbers under 12 that leave 1 when divided by 4: 1, 5, 9. Which one leaves 2 when divided by 3?',
      solution: ['Numbers under 12 that leave 1 when divided by 4: 1, 5, 9.', '1 ÷ 3 = 0 r 1 ✗ &nbsp; 5 ÷ 3 = 1 r 2 ✓ &nbsp; 9 ÷ 3 = 3 r 0 ✗', 'Saw Htoo has <b>5</b> marbles.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Between 30 and 40 pupils come to play football after school. When they line up in rows of 5, <b>4</b> are left over. When they get into pairs, <b>1</b> pupil has no partner. How many pupils are there?',
      art: lineUps([[5, 4], [2, 1, 'pairs']], { unitWord: 'rows', label: 'Rows of 5: 4 left over. Pairs: 1 left over' }),
      template: '{0} pupils', blanks: [{ answer: 39 }],
      hint: 'Which numbers between 30 and 40 leave 4 when divided by 5? Which of them is odd?',
      solution: ['Between 30 and 40, the numbers that leave 4 when divided by 5 are 34 and 39.', '1 left over in pairs means the number is <b>odd</b>. 34 is even, 39 is odd.', 'There are <b>39</b> pupils. Check: 39 ÷ 5 = 7 r 4 ✓, 39 ÷ 2 = 19 r 1 ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Khine collects small shells on the beach to make bracelets for her friends. When she sorts her shells into groups of 3, <b>2</b> are left over. In groups of 5, <b>4</b> are left over. What is the <b>smallest</b> number of shells she could have?',
      template: '{0} shells', blanks: [{ answer: 14 }],
      hint: 'List numbers that leave 4 when divided by 5: 4, 9, 14, … Test each one with ÷ 3.',
      solution: ['Numbers that leave 4 when divided by 5: 4, 9, 14, 19, …', '4 ÷ 3 = 1 r 1 ✗ &nbsp; 9 ÷ 3 = 3 r 0 ✗ &nbsp; 14 ÷ 3 = 4 r 2 ✓', 'The smallest number is <b>14</b> shells.', 'Another way: both clues are 1 short of a full group, so the number is 1 less than a multiple of 15: 15 − 1 = 14.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Auntie Mya makes between 30 and 50 <i>mont pyar thalet</i> (little honeycomb pancakes) for a family gathering. When she packs them in boxes of 6, <b>4</b> are left over. In boxes of 8, <b>6</b> are left over. How many pancakes does she make?',
      art: lineUps([[6, 4], [8, 6]], { unitWord: 'boxes', label: 'Boxes of 6: 4 left over. Boxes of 8: 6 left over' }),
      template: '{0} pancakes', blanks: [{ answer: 46 }],
      hint: 'How many more pancakes would fill the last box each time? Is it the same for both?',
      solution: ['Boxes of 6 with 4 left over: 2 more pancakes would fill another box.', 'Boxes of 8 with 6 left over: 2 more would fill another box too.', 'So the number + 2 is a common multiple of 6 and 8: 24, 48, 72, …', 'The number is 22, 46, 70, … Only <b>46</b> is between 30 and 50.', 'Check: 46 ÷ 6 = 7 r 4 ✓, 46 ÷ 8 = 5 r 6 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Between 100 and 150 Grade 4 pupils line up for the school assembly. In rows of 8, <b>5</b> are left over. In rows of 10, <b>7</b> are left over. How many Grade 4 pupils are there?',
      template: '{0} pupils', blanks: [{ answer: 117 }],
      hint: 'Rows of 10 with 7 left over: the number ends in 7. Which of 107, 117, 127, 137, 147 leaves 5 when divided by 8?',
      solution: ['7 left over in rows of 10 means the number ends in 7: 107, 117, 127, 137 or 147.', '107 ÷ 8 = 13 r 3 ✗ &nbsp; 117 ÷ 8 = 14 r 5 ✓ &nbsp; 127 ÷ 8 = 15 r 7 ✗ &nbsp; 137 ÷ 8 = 17 r 1 ✗ &nbsp; 147 ÷ 8 = 18 r 3 ✗', 'There are <b>117</b> pupils.', 'Shortcut: both rows are 3 short of full, so the number is 3 less than a multiple of 40: 120 − 3 = 117.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Musa helps his uncle tie up rambutans to sell at the market in Mawlamyine. In bundles of 3, <b>1</b> is left over. In bundles of 4, <b>2</b> are left over. In bundles of 5, <b>3</b> are left over. What is the <b>smallest</b> number of rambutans they could have?',
      template: '{0} rambutans', blanks: [{ answer: 58 }],
      hint: 'In each case, how many more would make a full group? Is it the same every time?',
      solution: ['÷ 3 r 1: 2 short of a full group. ÷ 4 r 2: 2 short. ÷ 5 r 3: 2 short.', 'So the number + 2 is a common multiple of 3, 4 and 5.', 'The smallest common multiple of 3, 4 and 5 is 60.', 'The number is 60 − 2 = <b>58</b> rambutans.', 'Check: 58 ÷ 3 = 19 r 1 ✓, 58 ÷ 4 = 14 r 2 ✓, 58 ÷ 5 = 11 r 3 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For the Tazaungdaing festival in November, a village near Taunggyi hangs up paper lanterns. Counted in 3s, <b>2</b> are left over. Counted in 5s, <b>4</b> are left over. Counted in 7s, <b>5</b> are left over. What is the <b>smallest</b> possible number of lanterns?',
      template: '{0} lanterns', blanks: [{ answer: 89 }],
      hint: 'First find the numbers that fit the 3s and 5s clues (they go up in 15s). Then test them with ÷ 7.',
      solution: ['3s clue and 5s clue: both are 1 short, so the numbers are 15 − 1 = 14, then 29, 44, 59, 74, 89, … (jumps of 15).', 'Test with ÷ 7: 14 r 0, 29 r 1, 44 r 2, 59 r 3, 74 r 4, 89 r <b>5</b> ✓', 'The smallest number is <b>89</b> lanterns.', 'Check: 89 ÷ 3 = 29 r 2 ✓, 89 ÷ 5 = 17 r 4 ✓, 89 ÷ 7 = 12 r 5 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'On a Thadingyut night, Hla Hla\'s family and their neighbours light between 100 and 200 candles along the lane in their village. In rows of 3, <b>1</b> candle is left over. In rows of 4, <b>1</b> is left over. In rows of 7, <b>none</b> are left over. How many candles are there?',
      art: lineUps([[3, 1], [4, 1], [7, 0]], { label: 'Rows of 3: 1 left over. Rows of 4: 1 left over. Rows of 7: none left over' }),
      template: '{0} candles', blanks: [{ answer: 133 }],
      hint: 'If 1 is left over in rows of 3 and in rows of 4, then the number is 1 more than a multiple of 12. List those numbers and test them with ÷ 7.',
      solution: ['1 left over in rows of 3 and of 4 means the number is 1 more than a common multiple of 3 and 4 (a multiple of 12): 13, 25, 37, 49, …', 'Test with ÷ 7: 13 ✗, 25 ✗, 37 ✗, 49 = 7 × 7 ✓', '49 is the smallest. Now jump by 12 × 7 = 84 to keep all the clues: 49, 133, 217, …', 'Only <b>133</b> is between 100 and 200.', 'Check: 133 ÷ 3 = 44 r 1 ✓, 133 ÷ 4 = 33 r 1 ✓, 133 ÷ 7 = 19 r 0 ✓'] },
  ],
  adult: '<b>What it builds:</b> using remainders as clues, listing numbers in order, and testing them one clue at a time. Adding a common multiple of 5 and 7 adds whole rows of 5 and whole rows of 7, so the numbers left over do not change.<br><br><b>Common mistakes:</b> stopping after checking only one or two clues; jumping by the product when a smaller common multiple works (for groups of 6 and 8, jump by 24, not 48); forgetting to use the given range to pick the answer.<br><br><b>Tip:</b> hide a small handful of beans or tamarind seeds, fewer than 15. Let your child put them in 3s, then in 5s, and tell you only what is left over. See if you can say the number!<br><br><b>Where the idea comes from:</b> Eh Wah and the march are made up, but "find the number from its remainders" puzzles are well over a thousand years old. Mathematicians call the idea the <b>Chinese Remainder Theorem</b>. Questions 4 to 9 go beyond usual primary school work, so work on them together.',
};

export default { t18, t19, S2 };
