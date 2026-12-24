// P2 Unit 8 · Draw a Diagram — original content, Myanmar context.
// Topics: queue problems; sum and times; difference and times; Maths Story: crossing every bridge once;
// Maths in Life: how many times can you fold paper?
import { svg, T, INK } from './draw.js';

const COLS = ['#f0c56b', '#9fd8ff', '#ffb3a8', '#b8e6c4', '#d9ccff'];
// bar model: rows of { name, segs: [{ n, text, fill, dash }], right }, braces: { row, from, to, text, top }
export function bars(rows, { u = 22, braces = [], label = 'bar model', maxw = 440, nameW = 78 } = {}) {
  const rh = 30, gap = 34, x0 = nameW + 10;
  const tops = rows.map((_, i) => 26 + i * (rh + gap));
  let g = '', maxX = 0;
  rows.forEach((r, i) => {
    const y = tops[i];
    g += T(nameW, y + rh / 2 + 5, r.name, { size: 14, anchor: 'end' });
    let x = x0;
    r.segs.forEach((s, k) => {
      const w = s.n * u;
      g += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${s.fill || COLS[k % 5]}" stroke="${INK}" stroke-width="2" ${s.dash ? 'stroke-dasharray="5 4" fill-opacity="0.35"' : ''}/>`;
      if (s.text) g += T(x + w / 2, y + rh / 2 + 5, s.text, { size: 13 });
      x += w;
    });
    if (r.right) g += T(x + 8, y + rh / 2 + 5, r.right, { size: 13, anchor: 'start', fill: '#4a5670' });
    maxX = Math.max(maxX, x + (r.right ? 8 + r.right.length * 7.4 : 0));
  });
  braces.forEach(b => {
    const a = x0 + b.from * u, c = x0 + b.to * u, y = b.top ? tops[b.row] - 6 : tops[b.row] + rh + 6, d = b.top ? -6 : 6;
    g += `<path d="M${a} ${y} V${y + d} H${c} V${y}" fill="none" stroke="#cf3f2e" stroke-width="2"/>` + T((a + c) / 2, y + d + (b.top ? -5 : 16), b.text, { size: 13, fill: '#cf3f2e' });
  });
  const W = Math.max(maxX, ...braces.map(b => x0 + b.to * u)) + 14, H = tops[rows.length - 1] + rh + 30;
  return svg(`0 0 ${W.toFixed(0)} ${H}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
const units = (n, fill) => Array.from({ length: n }, () => ({ n: 3, fill }));
// a queue of people: n figures with one highlighted (1-based from the front)
export function queue(n, { hl = [], label = '' } = {}) {
  const s = Math.min(30, 380 / n), W = n * s + 40;
  let g = T(14, 20, 'front', { size: 11, anchor: 'start', fill: '#4a5670' });
  for (let i = 0; i < n; i++) {
    const x = 20 + i * s + s / 2, on = hl.includes(i + 1);
    g += `<circle cx="${x}" cy="34" r="${s * 0.22}" fill="${on ? '#cf3f2e' : '#f0c56b'}" stroke="${INK}" stroke-width="1.4"/><rect x="${x - s * 0.25}" y="${34 + s * 0.24}" width="${s * 0.5}" height="${s * 0.7}" rx="4" fill="${on ? '#cf3f2e' : '#9fd8ff'}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(`0 0 ${W} ${40 + s}`, g, label || `A queue of ${n} people`, `style="max-width:${Math.min(W, 420)}px"`);
}
// islands and bridges graph: nodes {id: [x,y,label]}, edges [[a,b,bend]]
export function bridges(nodes, edges, { label = '', w = 320, h = 200 } = {}) {
  let g = `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#cdeffd"/>`;
  const seen = {};
  edges.forEach(([a, b, bend = 0]) => {
    const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
    g += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#e7b57a" stroke-width="3" stroke-linecap="round"/>`;
    seen[a] = (seen[a] || 0) + 1; seen[b] = (seen[b] || 0) + 1;
  });
  Object.entries(nodes).forEach(([k, [x, y, name]]) => {
    g += `<ellipse cx="${x}" cy="${y}" rx="26" ry="18" fill="#b8e6c4" stroke="${INK}" stroke-width="2"/>` + T(x, y + 5, name || k, { size: 14 });
  });
  return svg(`0 0 ${w} ${h}`, g, label, `style="max-width:${w}px"`);
}

// ---------- t20 · Queue problems ----------
const t20 = {
  id: 'p2t20',
  title: 'Queue Problems',
  intro: 'In a queue, being <b>5th from the front</b> means 4 people are in front of you. To count everyone, add the people in front, the people behind, and <b>yourself</b>. Drawing the queue stops you from counting someone twice or not at all.',
  skills: ['Draw the queue', 'Count yourself once', 'From the front and from the back'],
  explore: {
    setup: 'At break time, pupils queue for hot mohinga at Daw Mya\'s stall by the school gate. Thiri is <b>6th from the front</b> and <b>4th from the back</b>. How many pupils are in the queue?',
    art: () => queue(9, { hl: [6], label: 'A queue of 9 pupils; the 6th from the front, who is also 4th from the back, is highlighted' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '6 + 4 = 10 pupils?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it. 6th from the front: 5 people in front of Thiri. 4th from the back: 3 people behind her.' },
      { who: 'aisyah', text: '5 in front + Thiri + 3 behind = 5 + 1 + 3 = <b>9</b>.' },
      { who: 'leo', mood: 'teach', text: 'When you add 6 + 4, Thiri is counted <b>twice</b>. So it\'s 6 + 4 − 1 = <b>9</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Ah, I was in both counts. Count me only once, please!' },
    ],
  },
  keys: [
    { title: 'People in front', text: '5th from the front: 4 people in front.' },
    { title: 'Total', text: 'Front position + back position − 1 = total.' },
    { title: 'Between two people', text: 'Between the 3rd and the 8th: 8 − 3 − 1 = 4 people.' },
    { title: 'Draw it', text: 'A quick row of circles makes these questions easy.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Min Thu waits for the ferry at Botahtaung in Yangon. He is <b>7th</b> from the front of the queue. How many people are in front of him?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Don\'t count Min Thu himself.', solution: ['7 − 1 = <b>6</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Nang Kham queues for shwe yin aye, a cold coconut milk dessert. She has <b>4</b> people in front of her and <b>5</b> people behind her. How many people are in the queue?',
      template: '{0}', blanks: [{ answer: 10 }], hint: 'Remember to count Nang Kham.', solution: ['4 + 1 + 5 = <b>10</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Saw Htoo queues for sugarcane juice. He is <b>3rd</b> from the front and <b>3rd</b> from the back. How many people are in the queue?',
      art: queue(5, { hl: [3] }), template: '{0}', blanks: [{ answer: 5 }], hint: '3 + 3 − 1.', solution: ['3 + 3 − 1 = <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>12</b> pupils walk in a line across U Bein Bridge on a class trip. Thiri is <b>5th</b> from the front. What is her position from the back?',
      template: '{0}th from the back', blanks: [{ answer: 8 }], hint: 'Front position + back position − 1 = 12.', solution: ['5 + back − 1 = 12, so back = <b>8</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'People queue for tickets for the Yangon circular train. How many people are between the <b>4th</b> person and the <b>10th</b> person?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'Count the 5th, 6th, … 9th.', solution: ['10 − 4 − 1 = <b>5</b> people (the 5th to the 9th).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Pupils stand in one line for a class photo. Counting from the left, Min Thu is <b>8th</b>. Counting from the right, Nang Kham is <b>8th</b>. There are <b>3</b> pupils between them, and Min Thu is to the left of Nang Kham. How many pupils are there?',
      template: '{0}', blanks: [{ answer: 19 }], hint: 'Draw it: 7 people, Min Thu, 3 people, Nang Kham, 7 people.', solution: ['7 + 1 + 3 + 1 + 7 = <b>19</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Now another group of pupils lines up for a photo. Counting from the left, Min Thu is <b>8th</b>. Counting from the right, Nang Kham is <b>8th</b>. There are <b>3</b> pupils between them, but this time Nang Kham is to the <b>left</b> of Min Thu. How many pupils are there?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Now the two counts overlap. Find Nang Kham\'s place from the left first.', solution: ['Min Thu is 8th from the left. Nang Kham is to his left with 3 pupils between them, so she is 8 − 4 = 4th from the left.', 'Nang Kham is 4th from the left and 8th from the right: 4 + 8 − 1 = <b>11</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>5</b> rows of pupils stand for morning assembly in their white tops and green longyis, with the same number in each row. Saw Htoo is <b>3rd</b> from the left and <b>4th</b> from the right in his row. How many pupils are there altogether?',
      template: '{0}', blanks: [{ answer: 30 }], hint: 'First find how many are in one row.', solution: ['One row: 3 + 4 − 1 = 6 pupils.', '5 rows: 5 × 6 = <b>30</b> pupils.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>15</b> dancers line up for a Thingyan show. Every 3rd dancer (the 3rd, 6th, 9th, …) carries a red paper parasol. How many red parasols are there?',
      art: queue(15, { hl: [3, 6, 9, 12, 15], label: 'A line of 15 dancers with every 3rd dancer highlighted' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3, 6, 9, 12, 15.', solution: ['15 ÷ 3 = <b>5</b> red parasols.'] },
  ],
  adult: '<b>What it builds:</b> using position words (1st, 2nd, 3rd …) and drawing a simple picture to solve a problem.<br><b>Common mistakes:</b> adding the two positions without taking away the person counted twice; counting the end people when the question says "between".<br><b>Tip:</b> line up bottle caps, or the cups on the tea tray, and act the questions out. Let one special cup be "me".',
};

// ---------- t21 · Sum and times ----------
const t21 = {
  id: 'p2t21',
  title: 'Sum and Times',
  intro: 'If one amount is <b>a few times</b> another, draw the smaller amount as <b>1 unit</b> and the bigger one as several units. The <b>total</b> (sum) is then a number of equal units. Find 1 unit first: <b>1 unit = total ÷ number of units</b>.',
  skills: ['Draw 1 unit', 'Count the units', 'Total ÷ units = 1 unit'],
  explore: {
    setup: 'Saw Htoo and Nang Kham want to make a skipping rope for <i>phan khone</i>, so they put their rubber bands together. They have <b>24</b> rubber bands altogether. Saw Htoo has <b>3 times</b> as many as Nang Kham. How many rubber bands does each of them have?',
    art: () => bars([{ name: 'Nang Kham', segs: units(1) }, { name: 'Saw Htoo', segs: units(3) }], { braces: [{ row: 1, from: 0, to: 9, text: '24 altogether' }], label: 'Bar model: Nang Kham has 1 unit, Saw Htoo has 3 units; together they have 24' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Saw Htoo has more, but how much more?' },
      { who: 'leo', mood: 'teach', text: 'Draw Nang Kham\'s rubber bands as <b>1 unit</b>. Saw Htoo has 3 times as many, so he has <b>3 units</b>.' },
      { who: 'chloe', text: 'Altogether that\'s 1 + 3 = <b>4 units</b>, and 4 units = 24.' },
      { who: 'leo', mood: 'teach', text: '1 unit = 24 ÷ 4 = <b>6</b>. So Nang Kham has 6 and Saw Htoo has 3 × 6 = <b>18</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Check: 6 + 18 = 24 ✓ and 18 is 3 times 6 ✓' },
    ],
  },
  keys: [
    { title: '1 unit', text: 'The smaller amount is 1 unit.' },
    { title: 'Times', text: '"3 times as many" means 3 units.' },
    { title: 'Units altogether', text: 'Add the units: 1 + 3 = 4 units.' },
    { title: 'Find 1 unit', text: 'Total ÷ units = 1 unit. Then multiply for the bigger amount.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Thiri and Min Thu have <b>15</b> marbles altogether. Min Thu has <b>2 times</b> as many as Thiri. How many does Thiri have?',
      art: bars([{ name: 'Thiri', segs: units(1) }, { name: 'Min Thu', segs: units(2) }], { braces: [{ row: 1, from: 0, to: 6, text: '15 altogether' }], label: 'Thiri 1 unit, Min Thu 2 units, 15 altogether' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3 units = 15.', solution: ['1 unit = 15 ÷ 3 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A Shan bag has a red stripe and a blue stripe. Together the stripes are <b>20 cm</b> wide. The blue stripe is <b>4 times</b> as wide as the red one. How wide is the blue stripe?',
      template: '{0} cm', blanks: [{ answer: 16 }], hint: '5 units = 20 cm.', solution: ['1 unit = 20 ÷ 5 = 4 cm.', 'Blue = 4 × 4 = <b>16 cm</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Grandpa keeps <b>30</b> chickens and ducks under and around his house on posts. There are <b>5 times</b> as many chickens as ducks. How many ducks are there?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '6 units = 30.', solution: ['1 unit = 30 ÷ 6 = <b>5</b> ducks.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mi Cho and her mother pick <b>40</b> rambutans in their garden near Mawlamyine. Her mother picks <b>3 times</b> as many as Mi Cho. How many <b>more</b> does her mother pick?',
      template: '{0}', blanks: [{ answer: 20 }], hint: '4 units = 40. The difference is 2 units.', solution: ['1 unit = 40 ÷ 4 = 10.', 'Mother has 2 units more: 2 × 10 = <b>20</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At Bogyoke Market, a woven bag and a cap cost <b>36,000 kyats</b> together. The bag costs <b>2 times</b> as much as the cap. How much does the bag cost?',
      template: '{0} kyats', blanks: [{ answer: 24000 }], hint: '3 units = 36,000 kyats.', solution: ['1 unit = 36,000 ÷ 3 = 12,000 kyats.', 'Bag = 2 × 12,000 = <b>24,000 kyats</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>3</b> classes come to stir <i>htamanè</i> (sticky rice) together. Class A and Class B each have the <b>same</b> number of pupils, and Class C has <b>2 times</b> as many as Class A. Altogether there are <b>80</b> pupils. How many are in Class C?',
      art: bars([{ name: 'Class A', segs: units(1) }, { name: 'Class B', segs: units(1) }, { name: 'Class C', segs: units(2) }], { label: 'Class A 1 unit, Class B 1 unit, Class C 2 units' }),
      template: '{0}', blanks: [{ answer: 40 }], hint: '1 + 1 + 2 = 4 units.', solution: ['4 units = 80, so 1 unit = 20.', 'Class C = 2 × 20 = <b>40</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At Thadingyut, Min Thu and his big sister pay respect to their elders and are given some 1,000-kyat notes. His sister has <b>4 times</b> as many notes as Min Thu. If his sister gives him <b>6</b> notes, they will have the <b>same</b> number. How many notes does Min Thu have?',
      template: '{0}', blanks: [{ answer: 4 }], hint: 'The difference is 3 units. Giving 6 notes makes them equal, so the difference is 12.', solution: ['Difference = 4 units − 1 unit = 3 units.', 'Giving 6 makes them equal, so the difference was 6 + 6 = 12.', '3 units = 12, 1 unit = <b>4</b>. Check: 4 and 16; after giving 6: 10 and 10 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A small Pathein parasol and a paper fan cost <b>12,000 kyats</b> together. The parasol costs <b>3 times</b> as much as the fan. Thiri buys <b>2</b> parasols. How much does she pay?',
      template: '{0} kyats', blanks: [{ answer: 18000 }], hint: 'Find the cost of one parasol first.', solution: ['4 units = 12,000 kyats, so 1 unit = 3,000 kyats.', 'One parasol = 9,000 kyats. Two parasols: <b>18,000 kyats</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Saw Htoo\'s father is <b>4 times</b> as old as Saw Htoo. Their ages add up to <b>40</b>. How old will Saw Htoo be in <b>5</b> years?',
      template: '{0}', blanks: [{ answer: 13, unit: 'years' }], hint: '5 units = 40.', solution: ['1 unit = 8, so Saw Htoo is 8 now.', 'In 5 years: <b>13</b>.'] },
  ],
  adult: '<b>What it builds:</b> seeing "times as many" as equal parts in a bar model, which gets children ready for ratio.<br><b>Common mistakes:</b> dividing the total by the "times" number (24 ÷ 3) instead of by all the units (24 ÷ 4).<br><b>Tip:</b> share out peanuts or beans: one small pile for you, three piles of the same size for your child. Count the piles first, then the peanuts.',
};

// ---------- t22 · Difference and times ----------
const t22 = {
  id: 'p2t22',
  title: 'Difference and Times',
  intro: 'If one amount is a few times another and you know the <b>difference</b>, draw units again. Bigger − smaller is a number of units: for "3 times", the difference is <b>3 − 1 = 2 units</b>. Find 1 unit: <b>difference ÷ (times − 1)</b>.',
  skills: ['Draw units', 'Difference in units', 'Difference ÷ units = 1 unit'],
  explore: {
    setup: 'Min Thu visits Thiri\'s family workshop in Bagan and helps to polish small lacquer bowls. Thiri is quick: she polishes <b>4 times</b> as many bowls as Min Thu. That is <b>9 more</b> than he does. How many bowls does each of them polish?',
    art: () => bars([{ name: 'Min Thu', segs: units(1) }, { name: 'Thiri', segs: units(4) }], { braces: [{ row: 1, from: 3, to: 12, text: '9 more' }], label: 'Bar model: Min Thu 1 unit, Thiri 4 units; the extra 3 units are 9' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I don\'t know the total this time. Only the difference.' },
      { who: 'leo', mood: 'teach', text: 'Draw it the same way: Min Thu 1 unit, Thiri 4 units. Thiri\'s extra part is <b>3 units</b>.' },
      { who: 'aisyah', text: 'And her extra part is 9 bowls. So 3 units = 9, and 1 unit = <b>3</b>.' },
      { who: 'leo', mood: 'teach', text: 'Min Thu polished <b>3</b> bowls and Thiri polished 4 × 3 = <b>12</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Check: 12 − 3 = 9 ✓' },
    ],
  },
  keys: [
    { title: 'Same drawing', text: 'Smaller amount 1 unit, bigger amount several units.' },
    { title: 'Difference', text: '"4 times as many" gives a difference of 3 units.' },
    { title: 'Find 1 unit', text: 'Difference ÷ (times − 1) = 1 unit.' },
    { title: 'Check', text: 'Subtract your two answers. Do you get the difference?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At the five-day market on Inle Lake, a watermelon is <b>2 times</b> as heavy as a papaya. It is <b>3 kg</b> heavier. How heavy is the papaya?',
      art: bars([{ name: 'papaya', segs: units(1) }, { name: 'watermelon', segs: units(2) }], { nameW: 92, braces: [{ row: 1, from: 3, to: 6, text: '3 kg more' }], label: 'Papaya 1 unit, watermelon 2 units; the extra unit is 3 kg' }),
      template: '{0} kg', blanks: [{ answer: 3 }], hint: 'The difference is 1 unit.', solution: ['2 − 1 = 1 unit = 3 kg. The papaya is <b>3 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Saw Htoo and Nang Kham collect tamarind seeds for a game. Saw Htoo has <b>4 times</b> as many as Nang Kham. He has <b>15</b> more. How many does Nang Kham have?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'The difference is 3 units.', solution: ['3 units = 15, so 1 unit = <b>5</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A toddy palm is <b>5 times</b> as tall as the banana plant beside it. It is <b>8 m</b> taller. How tall is the toddy palm?',
      template: '{0} m', blanks: [{ answer: 10 }], hint: '4 units = 8 m.', solution: ['1 unit = 2 m.', 'The toddy palm = 5 × 2 = <b>10 m</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Lian\'s choir in Hakha is practising Christmas songs. There are <b>3 times</b> as many girls as boys. There are <b>16</b> more girls than boys. How many children are in the choir?',
      template: '{0}', blanks: [{ answer: 32 }], hint: '2 units = 16. The choir has 4 units.', solution: ['1 unit = 8.', 'Choir = 4 units = <b>32</b> children.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mum is <b>4 times</b> as old as Thiri. Mum is <b>24</b> years older. How old is Mum?',
      template: '{0}', blanks: [{ answer: 32, unit: 'years' }], hint: '3 units = 24.', solution: ['1 unit = 8 (Thiri\'s age).', 'Mum = 4 × 8 = <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a stall by the school gate, a sticky rice cake costs <b>3 times</b> as much as a tamarind sweet. The cake costs <b>400 kyats</b> more than the sweet. How much do they cost together?',
      template: '{0} kyats', blanks: [{ answer: 800 }], hint: '2 units = 400 kyats.', solution: ['1 unit = 200 kyats (the sweet). The cake is 600 kyats.', 'Together: 200 + 600 = <b>800 kyats</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Auntie packs duck eggs for the market. Basket A has <b>2 times</b> as many eggs as Basket B. After <b>10</b> eggs are moved from A to B, they have the <b>same</b> number. How many eggs were in Basket A?',
      template: '{0}', blanks: [{ answer: 40 }], hint: 'Moving 10 makes them equal, so the difference was 20.', solution: ['Difference = 10 + 10 = 20 = 1 unit (2 units − 1 unit).', 'Basket A = 2 × 20 = <b>40</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Min Thu\'s savings are <b>5 times</b> Saw Htoo\'s. If Min Thu spends <b>12,000 kyats</b>, they will have the same amount. How much does Saw Htoo have?',
      template: '{0} kyats', blanks: [{ answer: 3000 }], hint: 'The difference is 12,000 kyats = 4 units.', solution: ['4 units = 12,000 kyats, so 1 unit = <b>3,000 kyats</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Nang Kham is threading red and blue beads to decorate a bag. There are <b>3 times</b> as many red beads as blue beads. After she adds <b>6</b> blue beads, there are <b>10</b> more red beads than blue beads. How many red beads are there?',
      template: '{0}', blanks: [{ answer: 24 }], hint: 'Before adding, the difference was 10 + 6 = 16.', solution: ['Before: difference = 16 = 2 units, so 1 unit = 8 blue beads.', 'Red = 3 × 8 = <b>24</b>. Check: blue becomes 14, and 24 − 14 = 10 ✓'] },
  ],
  adult: '<b>What it builds:</b> comparing two amounts with a bar model when only the difference is known.<br><b>Common mistakes:</b> dividing the difference by the "times" number (12 ÷ 3) instead of by one less (12 ÷ 2).<br><b>Tip:</b> shade the extra part of the longer bar and write the difference on it. You can also build both bars on the table with matchboxes or dominoes.',
};

// ---------- S3 · Maths Story: crossing every bridge once ----------
const KB = { N: [160, 32, 'North'], S: [160, 170, 'South'], I: [100, 100, 'Isle'], E: [260, 100, 'East'] };
const S3 = {
  id: 'p2S3',
  title: 'Crossing Every Bridge Once',
  intro: 'About 300 years ago, in the city of Königsberg, people tried to take a walk that crosses each of the city\'s <b>seven bridges</b> exactly <b>once</b>. Nobody could. The mathematician Leonhard Euler showed why: count how many bridges touch each piece of land. If <b>more than two</b> pieces of land have an <b>odd</b> number of bridges, the walk is impossible.',
  skills: ['Count bridges at each place', 'Odd and even', 'Plan a route'],
  img: { src: 'img/p2/p2S3.webp', alt: 'Nang Kham and Saw Htoo plan a walk over the wooden footbridges of a lake village' },
  explore: {
    setup: 'Nang Kham draws a map of a make-believe lake village, with wooden houses on posts like those on Inle. The village has four parts, North, South, the Isle and East, joined by <b>7</b> wooden footbridges, just like old Königsberg. Saw Htoo traces a walk with his finger. Can he cross every bridge exactly once?',
    art: () => bridges(KB, [['N', 'I', 14], ['N', 'I', -14], ['S', 'I', 14], ['S', 'I', -14], ['I', 'E', 0], ['N', 'E', 0], ['S', 'E', 0]], { label: 'A map with four places: North, South, Isle and East. North and the Isle are joined by 2 bridges, South and the Isle by 2 bridges, and East is joined to the Isle, North and South by 1 bridge each.' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I tried three times and always missed a bridge!' },
      { who: 'leo', mood: 'teach', text: 'Count the bridges at each place. The Isle has <b>5</b>. North has <b>3</b>, South has <b>3</b> and East has <b>3</b>.' },
      { who: 'chloe', text: 'They are all odd!' },
      { who: 'leo', mood: 'teach', text: 'Every time you walk <b>through</b> a place, you use 2 bridges: one in, one out. So only the <b>start</b> and the <b>end</b> can have an odd number. Here 4 places are odd, so it\'s <b>impossible</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'That\'s just what Euler found in 1736!' },
    ],
  },
  keys: [
    { title: 'Count at each place', text: 'Count the bridges touching each piece of land.' },
    { title: 'All even', text: 'You can start anywhere and come back to the start.' },
    { title: 'Exactly two odd', text: 'Start at one odd place and finish at the other.' },
    { title: 'More than two odd', text: 'The walk is impossible.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On Nang Kham\'s map, how many bridges touch the Isle?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '2 to North, 2 to South, 1 to East.', solution: ['2 + 2 + 1 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Three islands, A, B and C, are joined in a triangle: one bridge A–B, one bridge B–C and one bridge C–A. Can you cross every bridge once?',
      art: bridges({ A: [70, 150, 'A'], B: [250, 150, 'B'], C: [160, 40, 'C'] }, [['A', 'B'], ['B', 'C'], ['C', 'A']], { label: 'Three islands joined in a triangle by three bridges' }),
      options: ['Yes', 'No'], answer: 0, hint: 'Each island has 2 bridges.', solution: ['All three have an even number (2), so <b>yes</b>: A → B → C → A.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A walk goes <b>through</b> a place (in and out) 3 times. How many bridges at that place does it use?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Each time through uses 2 bridges.', solution: ['3 × 2 = <b>6</b> bridges.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'On Nang Kham\'s map, the rains wash away one of the two bridges between North and the Isle. Can you now cross every bridge that is <b>left</b> exactly once?',
      options: ['Yes', 'No'], answer: 0,
      hint: 'Count again: North and the Isle each lose one bridge.', solution: ['Now North has 2, the Isle has 4, South has 3 and East has 3.', 'Only two places are odd (South and East), so <b>yes</b>: start at South and finish at East (or the other way).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In question 4, the walk must start at one odd place and end at the other. If it starts at South, where must it end?',
      template: '{0}', blanks: [{ answer: ['east', 'အရှေ့', 'အရှေ့ဘက်'], kind: 'text' }], hint: 'The two odd places are South and East.', solution: ['It must end at <b>East</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Four islands each have exactly <b>2</b> bridges. Which is true?',
      options: ['You can cross every bridge once and end where you started.', 'You must start and end at different islands.', 'It is impossible.'], answer: 0,
      hint: 'All the numbers are even.', solution: ['All even: you can start anywhere and <b>come back to the start</b> (if every island is joined up).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Go back to the first map with all 7 bridges. The village wants to build some <b>new</b> bridges. What is the <b>smallest</b> number of new bridges needed so that the walk becomes possible?',
      template: '{0}', blanks: [{ answer: 1 }], hint: 'A new bridge changes two places from odd to even.', solution: ['4 places are odd. One new bridge (for example, between North and South) makes both of them even.', 'Then only 2 odd places are left, so the walk is possible: <b>1</b> new bridge.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A map has <b>5</b> places. The numbers of bridges at them are 2, 4, 3, 3 and 2. How many places could the walk <b>start</b> from, if it must cross every bridge exactly once?',
      template: '{0}', blanks: [{ answer: 2 }], hint: 'With exactly two odd places, you must start at one of them.', solution: ['Only the two places with 3 bridges are odd.', 'The walk must start at one of them: <b>2</b> places.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Can a map have exactly <b>one</b> place with an odd number of bridges?',
      options: ['Yes', 'No'], answer: 1,
      hint: 'Every bridge has two ends. Add up all the numbers of bridges at all the places.', solution: ['Every bridge is counted twice (once at each end), so the total is even.', 'If only one number were odd, the total would be odd. So <b>no</b>.'] },
  ],
  adult: '<b>What it builds:</b> careful counting, odd and even numbers, and giving a reason why something is impossible. This goes beyond primary school: it is a first taste of graph theory.<br><b>Where the idea comes from:</b> Leonhard Euler solved the Seven Bridges of Königsberg puzzle in 1736. The city is now called Kaliningrad.<br><b>Common mistakes:</b> trying routes at random instead of counting; thinking that the shape of the land matters.<br><b>Tip:</b> draw the places as dots and the bridges as lines, then trace them with a finger without lifting it.',
};

// ---------- L5 · Maths in Life: how many times can you fold paper? ----------
const L5 = {
  id: 'p2L5',
  title: 'How Many Times Can You Fold Paper?',
  intro: 'Fold a sheet of paper in half and it is <b>2</b> layers thick. Fold again: <b>4</b>. Then <b>8</b>, <b>16</b>, <b>32</b>… The thickness <b>doubles</b> every time, so it grows very fast. Most people cannot fold a normal sheet more than about <b>7</b> times!',
  skills: ['Doubling', 'Count the folds', 'Very fast growth'],
  explore: {
    setup: 'On a rainy afternoon, Min Thu and Thiri stay indoors and take turns folding a sheet of old newspaper in half. After each fold they count the layers. It gets harder each time, but they keep trying. How many layers are there after <b>5</b> folds?',
    steps: [
      { who: 'weiming', text: 'One fold: 2 layers. Two folds: 4 layers.' },
      { who: 'leo', mood: 'teach', text: 'Each fold puts one half on top of the other, so the layers <b>double</b>: 2, 4, 8, 16, <b>32</b>.' },
      { who: 'chloe', mood: 'think', text: 'After 6 folds it would be 64 layers, and after 7 folds 128! It\'s getting really hard to fold.' },
      { who: 'leo', mood: 'teach', text: 'And each fold also makes the paper <b>half</b> as big, so it is short and thick. That is why it gets so hard.' },
      { who: 'arjun', mood: 'happy', text: 'In 2002, a student called Britney Gallivan folded a very long roll of special paper <b>12</b> times!' },
    ],
  },
  keys: [
    { title: 'Doubling', text: 'Layers after each fold: 2, 4, 8, 16, 32, 64, 128, …' },
    { title: 'Halving', text: 'The folded paper gets half as big each time.' },
    { title: 'Fast growth', text: 'Doubling grows faster than adding the same number each time.' },
    { title: 'Count folds', text: 'To reach 64 layers you need 6 folds.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many layers after <b>3</b> folds?',
      template: '{0}', blanks: [{ answer: 8 }], hint: '2, 4, …', solution: ['2 → 4 → <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many layers after <b>6</b> folds?',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Double 32.', solution: ['2, 4, 8, 16, 32, <b>64</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many folds give <b>16</b> layers?',
      template: '{0} folds', blanks: [{ answer: 4 }], hint: '2, 4, 8, 16.', solution: ['<b>4</b> folds.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A stack of <b>10</b> sheets of paper is <b>1 mm</b> thick. A single sheet is folded <b>7</b> times. How many layers does it have now? Is it thicker or thinner than 1 cm (10 mm)?',
      template: '{0} layers', blanks: [{ answer: 128 }], hint: 'Keep doubling, once for each fold. Every 10 layers are 1 mm thick.', solution: ['7 folds: <b>128</b> layers.', '128 layers is about 13 mm: thicker than 1 cm!'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>1</b> person in a village hears good news: a puppet show is coming! Each hour, everyone who knows tells <b>one</b> new person. How many people know after <b>5</b> hours?',
      template: '{0} people', blanks: [{ answer: 32 }], hint: 'The number of people doubles each hour.', solution: ['1 → 2 → 4 → 8 → 16 → <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the smallest number of folds that makes <b>more than 100</b> layers?',
      template: '{0} folds', blanks: [{ answer: 7 }], hint: '2, 4, 8, 16, 32, 64, …', solution: ['6 folds give 64, which is not enough.', '7 folds give 128: <b>7</b> folds.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Which is bigger: <b>doubling</b> 1 six times (1 → 2 → 4 → …), or <b>adding 10</b> to 1 six times (1 → 11 → 21 → …)? Give the bigger answer.',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Doubling: 2, 4, 8, 16, 32, 64. Adding 10: 11, 21, 31, 41, 51, 61.', solution: ['Doubling six times gives 64; adding 10 six times gives 61.', 'The bigger answer is <b>64</b>, and doubling pulls further ahead after that.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A square of handmade Pindaya paper is <b>32 cm</b> wide. Min Thu folds it in half again and again, always across the longer side. After <b>4</b> folds, what are the length and width of the folded paper?',
      template: '{0} cm by {1} cm', blanks: [{ answer: 8, label: 'length' }, { answer: 8, label: 'width' }],
      hint: 'Each fold halves the longer side: 32 × 32 → 32 × 16 → …', solution: ['32 × 32 → 32 × 16 → 16 × 16 → 16 × 8 → 8 × 8.', 'After 4 folds: <b>8 cm by 8 cm</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Water lilies are growing on a village pond near Bago. The patch doubles in size every day. On day <b>10</b> it covers the whole pond. On which day did it cover <b>a quarter</b> of the pond?',
      template: 'day {0}', blanks: [{ answer: 8 }], hint: 'Go backwards: half on day 9.', solution: ['Day 10: whole. Day 9: half. Day 8: a quarter.', 'So <b>day 8</b>.'] },
  ],
  adult: '<b>What it builds:</b> doubling and halving, and a feeling for how fast doubling grows. The powers behind it go beyond primary school.<br><b>Where the idea comes from:</b> people used to say that paper cannot be folded more than 7 times. In 2002 Britney Gallivan, a high-school student in the USA, folded a 1.2 km strip of paper 12 times and worked out a formula for it.<br><b>Common mistakes:</b> adding 2 for each fold (2, 4, 6, 8) instead of doubling (2, 4, 8, 16).<br><b>Tip:</b> try it with a big sheet of old newspaper and count the layers at the edge after each fold.',
};

export default { p2t20: t20, p2t21: t21, p2t22: t22, p2S3: S3, p2L5: L5 };
