// P3 Unit 5 · Logical Thinking — original content, Myanmar context.
// Topics: magic number shapes; reasoning with a table; number patterns; number tables and calendars;
// Maths in Life: the question you can't say no to (yes/no logic, truth-tellers and liars).
import { svg, T, INK } from './draw.js';

const SUN = '#fff4d1', CORAL = '#cf3f2e';

// circles joined by lines. nodes: [[x, y], …] in units (y down); vals: text per node ('' = empty, letters are highlighted)
function numShape(nodes, lines, vals, { s = 62, r = 21, label = 'number shape', maxw = 300 } = {}) {
  const xs = nodes.map(p => p[0]), ys = nodes.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), pad = r + 8;
  const P = ([x, y]) => [pad + (x - x0) * s, pad + (y - y0) * s];
  const W = (Math.max(...xs) - x0) * s + 2 * pad, H = (Math.max(...ys) - y0) * s + 2 * pad;
  let g = '';
  lines.forEach(l => { for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [P(nodes[l[i]]), P(nodes[l[i + 1]])]; g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="2.5"/>`; } });
  nodes.forEach((p, i) => {
    const [x, y] = P(p), v = vals[i] ?? '', letter = /^[A-Z?]$/.test(v);
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== '') g += T(x, y + 7, v, { size: 19, fill: letter ? CORAL : INK, font: 'Cabin, sans-serif' });
  });
  return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
// shapes used below
const Y = { nodes: [[0, 0], [0, -1], [0, -2], [-0.87, 0.5], [-1.73, 1], [0.87, 0.5], [1.73, 1]], lines: [[2, 1, 0], [0, 3, 4], [0, 5, 6]] };
const CROSS = { nodes: [[-1, 0], [0, 0], [1, 0], [0, -1], [0, 1]], lines: [[0, 1, 2], [3, 1, 4]] };
const TRI6 = { nodes: [[0, -1.6], [-1.85, 1.6], [1.85, 1.6], [-0.92, 0], [0, 1.6], [0.92, 0]], lines: [[0, 3, 1], [1, 4, 2], [2, 5, 0]] };
const TRI9 = { nodes: [[0, -2.2], [-2.5, 2.2], [2.5, 2.2], [-0.83, -0.73], [-1.67, 0.73], [-0.83, 2.2], [0.83, 2.2], [1.67, 0.73], [0.83, -0.73]], lines: [[0, 3, 4, 1], [1, 5, 6, 2], [2, 7, 8, 0]] };

// square grid of cells (strings); letters are highlighted
function cells(rows, { s = 48, label = 'grid', maxw = 240 } = {}) {
  const n = rows[0].length, m = rows.length, W = n * s + 12, H = m * s + 12;
  let g = '';
  rows.forEach((row, r) => row.forEach((v, c) => {
    if (v === null) return;
    const x = 6 + c * s, y = 6 + r * s, letter = /^[A-Z?]$/.test(v);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    if (v !== '') g += T(x + s / 2, y + s / 2 + 7, v, { size: 20, fill: letter ? CORAL : INK, font: 'Cabin, sans-serif' });
  }));
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(maxw, W)}px"`);
}
// a row of boxes for a number pattern
function seq(list, { label = '' } = {}) {
  const s = 46, W = list.length * s + 12;
  let g = '';
  list.forEach((v, i) => {
    const x = 6 + i * s, q = v === '?';
    g += `<rect x="${x}" y="6" width="${s}" height="${s}" fill="${q ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    g += T(x + s / 2, 6 + s / 2 + 7, String(v), { size: 18, fill: q ? CORAL : INK, font: 'Cabin, sans-serif' });
  });
  return svg(`0 0 ${W} ${s + 12}`, g, label || `The pattern ${list.join(', ')}`, `style="max-width:${Math.min(W, 470)}px"`);
}
// a month calendar starting on weekday `first` (0 = Monday), `days` long; hl: dates to circle
function calendar(first, days, { hl = [], hide = false, label = '' } = {}) {
  const s = 40, W = 7 * s + 12, rows = Math.ceil((first + days) / 7), H = 34 + rows * s + 8;
  const heads = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let g = `<rect x="6" y="6" width="${7 * s}" height="26" rx="6" fill="#d5ebe6" stroke="${INK}" stroke-width="2"/>`;
  heads.forEach((h, i) => { g += T(6 + i * s + s / 2, 24, h, { size: 12 }); });
  for (let d = 1; d <= days; d++) {
    const k = first + d - 1, x = 6 + (k % 7) * s, y = 34 + Math.floor(k / 7) * s, on = hl.includes(d);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${on ? SUN : '#fff'}" stroke="#b9c3d4" stroke-width="1"/>`;
    if (!hide || on) g += T(x + s / 2, y + s / 2 + 6, String(d), { size: 15, fill: on ? CORAL : INK });
  }
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// tick-and-cross reasoning table
function tickTable(rowNames, colNames, marks, { label = 'reasoning table' } = {}) {
  const cw = 86, rw = 92, h = 36, W = rw + colNames.length * cw + 12, H = h * (rowNames.length + 1) + 12;
  let g = `<rect x="6" y="6" width="${W - 12}" height="${h}" fill="#d5ebe6" stroke="${INK}" stroke-width="2"/>`;
  colNames.forEach((c, j) => { g += T(6 + rw + j * cw + cw / 2, 6 + h / 2 + 5, c, { size: 13 }); });
  rowNames.forEach((r, i) => {
    const y = 6 + (i + 1) * h;
    g += `<rect x="6" y="${y}" width="${W - 12}" height="${h}" fill="${i % 2 ? '#fff' : '#fffaf0'}" stroke="${INK}" stroke-width="1"/>`;
    g += T(6 + rw / 2, y + h / 2 + 5, r, { size: 14 });
    colNames.forEach((c, j) => { const m = marks[i][j]; if (m) g += T(6 + rw + j * cw + cw / 2, y + h / 2 + 7, m === 'y' ? '✓' : '✗', { size: 20, fill: m === 'y' ? '#1a9e5a' : CORAL }); });
  });
  for (let j = 0; j <= colNames.length; j++) g += `<line x1="${6 + rw + j * cw - (j === colNames.length ? 0 : 0)}" y1="6" x2="${6 + rw + j * cw}" y2="${H - 6}" stroke="${INK}" stroke-width="1"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 400)}px"`);
}

// ---------- t10 · Magic number shapes ----------
const t10 = {
  id: 'p3t10',
  title: 'Magic Number Shapes',
  intro: 'In a <b>number shape</b>, you place numbers in circles so that every line adds up to the same total. The secret is the circle where lines <b>meet</b>: it is counted in more than one line, so find it first.',
  skills: ['Find the shared circle', 'Total of all lines', 'Pair up what is left'],
  img: { src: 'img/p3/p3t10.webp', alt: 'Saw Htoo draws a Y shape of circles in the sand under a rain tree while Nang Kham and Shwe Zee watch' },
  explore: {
    setup: 'At break, Saw Htoo scratches this Y shape with 7 circles in the sand under the rain tree. He has 7 bottle caps numbered <b>1 to 7</b>, one for each circle. Each line of 3 caps must add up to <b>12</b>. Which cap goes in the middle?',
    art: () => numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles: a middle circle with three arms of 2 circles each. The middle circle is marked with a question mark' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'There are so many ways to place 7 caps. Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>middle</b>. It is in all 3 lines! Add up the three lines: 12 × 3 = 36.' },
      { who: 'aisyah', text: 'But the caps only add up to 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28.' },
      { who: 'leo', mood: 'teach', text: 'The extra 36 − 28 = 8 comes from the middle cap being counted <b>2 extra times</b>. So the middle is 8 ÷ 2 = <b>4</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Each arm then needs 12 − 4 = 8: <b>1 + 7</b>, <b>2 + 6</b> and <b>3 + 5</b>. Done!' },
    ],
  },
  keys: [
    { title: 'Find the shared circle', text: 'A circle in more than one line is the key. Find it first.' },
    { title: 'All lines − all numbers', text: '(Line total × number of lines) − (sum of the numbers) = the extra counting of the shared circles.' },
    { title: 'Share the extra', text: 'Divide the extra by how many extra times the circle is counted.' },
    { title: 'Pair up', text: 'With the shared circle known, pair the other numbers to make the rest of each line.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Put <b>1, 2, 3, 4, 5</b> in the circles so that the line across and the line down both add up to <b>9</b>. Which number goes in the middle?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles: a middle circle with one circle above, below, left and right' }),
      template: '{0}', blanks: [{ answer: 3 }],
      hint: '2 lines × 9 = 18. The numbers add up to 15.',
      solution: ['Two lines: 9 × 2 = 18. The numbers: 1 + 2 + 3 + 4 + 5 = 15.', 'The middle is counted once extra: 18 − 15 = <b>3</b>', 'Then 1 + 5 across and 2 + 4 down: each line is 9.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Five little clay pots hold <b>2, 4, 6, 8</b> and <b>10</b> marbles. Mi Cho puts the pots in this cross so that each line has <b>18</b> marbles. How many marbles are in the middle pot?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '18 × 2 − (2 + 4 + 6 + 8 + 10) = ?',
      solution: ['36 − 30 = <b>6</b>', 'Then 2 + 10 and 4 + 8 make each line 18.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Put <b>1 to 6</b> in the circles of this triangle so that each side adds up to <b>9</b>. What do the three <b>corner</b> numbers add up to?',
      art: numShape(TRI6.nodes, TRI6.lines, ['A', 'A', 'A', '', '', ''], { label: 'A triangle of 6 circles: 3 corners marked A and 3 circles in the middle of the sides' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Each corner is on 2 sides, so it is counted twice.',
      solution: ['Three sides: 9 × 3 = 27. The numbers: 1 + 2 + … + 6 = 21.', 'The corners are counted once extra: 27 − 21 = <b>6</b>', 'So the corners are 1, 2 and 3.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Now each side of the same triangle must add up to <b>12</b>, still using <b>1 to 6</b>. Find the sum of the corners, and the number between the corners 5 and 6.',
      art: numShape(TRI6.nodes, TRI6.lines, ['4', '5', '6', '', 'B', ''], { label: 'A triangle of 6 circles with corners 4, 5 and 6, and the circle between 5 and 6 marked B' }),
      template: 'corners: {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 15, label: 'corners' }, { answer: 1, label: 'B' }],
      hint: '12 × 3 − 21 = the corners.',
      solution: ['36 − 21 = <b>15</b> = 4 + 5 + 6', 'B: 12 − 5 − 6 = <b>1</b>', 'The others: 12 − 4 − 5 = 3 and 12 − 6 − 4 = 2.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Khun Aung sorts his tamarind seeds into 7 bags of <b>2, 4, 6, 8, 10, 12</b> and <b>14</b>. He lays the bags in this Y shape so that each line of 3 bags has <b>24</b> seeds. How many seeds are in the middle bag?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'The middle is counted 2 extra times.',
      solution: ['Lines: 24 × 3 = 72. Numbers: 2 + 4 + … + 14 = 56.', '72 − 56 = 16, and 16 ÷ 2 = <b>8</b>', 'The arms are 2 + 14, 4 + 12 and 6 + 10.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In this <b>magic square</b>, the numbers 1 to 9 are used once each. Every row, column and diagonal adds up to <b>15</b>. Find A and B.',
      art: cells([['2', 'A', '6'], ['9', '5', '1'], ['4', '3', 'B']], { label: 'A 3 by 3 magic square: top row 2, A, 6; middle row 9, 5, 1; bottom row 4, 3, B' }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 8, label: 'B' }],
      hint: 'Use the top row for A and the bottom row for B.',
      solution: ['Top row: 15 − 2 − 6 = <b>7</b>', 'Bottom row: 15 − 4 − 3 = <b>8</b>', 'Check the diagonal: 2 + 5 + 8 = 15 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Thiri puts <b>1 to 7</b> in the Y shape with <b>1</b> in the middle. Every line has the same total. What is that total?',
      art: numShape(Y.nodes, Y.lines, ['1', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with 1 in the middle' }),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'All three lines together = 28 + 1 + 1. Why?',
      solution: ['The three lines count every number once, and the middle 2 extra times: 28 + 2 × 1 = 30.', 'One line: 30 ÷ 3 = <b>10</b>', 'Arms: 2 + 7, 3 + 6, 4 + 5.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using <b>1 to 7</b> in the Y shape, every line must have the same total. What is the <b>biggest</b> number that can go in the middle?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 7 }],
      hint: '28 + 2 × middle must share equally into 3 lines. Try 7.',
      solution: ['With 7 in the middle: 28 + 14 = 42, and 42 ÷ 3 = 14 per line.', 'The arms need 14 − 7 = 7: 1 + 6, 2 + 5, 3 + 4. It works!', 'So the biggest middle is <b>7</b>. (The middle can be 1, 4 or 7.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Lian glues 9 paper circles, numbered <b>1 to 9</b>, round the edge of a triangle kite. Each side of 4 circles adds up to <b>17</b>. What do the three corners add up to?',
      art: numShape(TRI9.nodes, TRI9.lines, ['A', 'A', 'A', '', '', '', '', '', ''], { label: 'A triangle of 9 circles, 4 on each side, with the 3 corners marked A', maxw: 320 }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '17 × 3 − (1 + 2 + … + 9) = ?',
      solution: ['Sides: 17 × 3 = 51. Numbers: 1 + 2 + … + 9 = 45.', 'Corners: 51 − 45 = <b>6</b>, so they are 1, 2 and 3.', 'One way: 1, 5, 9, 2 / 2, 4, 8, 3 / 3, 6, 7, 1.'] },
  ],
  adult: '<b>What it builds:</b> finding the key piece of a puzzle, and reasoning about totals instead of guessing.<br><b>Common mistakes:</b> trying numbers at random; forgetting that a corner sits on two sides, so it is counted twice.<br><b>Tip:</b> draw the circles on paper and write the numbers on bottle caps or bits of card. Your child can move them freely and check each line.',
};

// ---------- t11 · Reasoning with a table ----------
const t11 = {
  id: 'p3t11',
  title: 'Reasoning with a Table',
  intro: 'Some puzzles give clues like "Thiri is not the one who…". Draw a <b>table</b> with people down the side and choices across the top. Put <b>✗</b> for every "no", and <b>✓</b> when only one choice is left. Each row and each column gets exactly one ✓.',
  skills: ['Turn clues into ✗', 'One ✓ per row and column', 'Fill in the last one'],
  explore: {
    setup: 'One hot afternoon at the school fair, Saw Htoo, Thiri and Min Thu each buy a different drink: <b>milk tea</b>, <b>sugarcane juice</b> or <b><i>shwe yin aye</i></b> (sweet, cold coconut milk with jelly).<br>• Thiri\'s drink is not <i>shwe yin aye</i>.<br>• Saw Htoo shares a bench with the sugarcane juice drinker.<br>• Min Thu walked to the stalls with the sugarcane juice drinker.<br>• Saw Htoo doesn\'t want <i>shwe yin aye</i>.<br>Who bought which drink?',
    art: () => tickTable(['Saw Htoo', 'Thiri', 'Min Thu'], ['milk tea', 'sugarcane', 'shwe yin aye'], [['y', 'n', 'n'], ['n', 'y', 'n'], ['n', 'n', 'y']], { label: 'A reasoning table with Saw Htoo, Thiri and Min Thu down the side and milk tea, sugarcane and shwe yin aye across the top. Saw Htoo: milk tea ticked. Thiri: sugarcane ticked. Min Thu: shwe yin aye ticked. All other boxes crossed' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Four clues, three drinks… my head is spinning.' },
      { who: 'leo', mood: 'teach', text: 'Draw a table! Clue 1: ✗ for Thiri and <i>shwe yin aye</i>. Clue 2: Saw Htoo sits <b>with</b> the sugarcane juice drinker, so that isn\'t him: ✗. Clue 3: ✗ for Min Thu and sugarcane juice. Clue 4: ✗ for Saw Htoo and <i>shwe yin aye</i>.' },
      { who: 'arjun', text: 'Look at the sugarcane juice column: Saw Htoo ✗, Min Thu ✗. So <b>Thiri</b> has sugarcane juice ✓!' },
      { who: 'leo', mood: 'teach', text: 'A ✓ means the rest of that row and column get ✗. Now look at the <i>shwe yin aye</i> column.' },
      { who: 'weiming', mood: 'happy', text: '<i>Shwe yin aye</i>: Thiri ✗, Saw Htoo ✗, so it\'s mine ✓. Saw Htoo gets the last one: <b>milk tea</b>.' },
      { who: 'aisyah', text: 'Every row and every column has exactly one ✓. That\'s how you know it\'s finished.' },
    ],
  },
  keys: [
    { title: 'Draw the table', text: 'People down the side, choices across the top.' },
    { title: '"Not" means ✗', text: '"A is with the X person" also means A is not X.' },
    { title: 'One ✓ each', text: 'When a row or column has only one empty box, it gets the ✓. Then ✗ the rest of its row and column.' },
    { title: 'Still stuck?', text: 'If two answers still fit, look for a clue you haven\'t used yet.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Nang Kham, Saw Htoo and Min Thu each choose a different sport: chinlone (cane ball), football or swimming.<br>• Nang Kham does not choose chinlone or football.<br>• Saw Htoo does not choose chinlone.<br>Who chooses <b>chinlone</b>?',
      options: ['Nang Kham', 'Saw Htoo', 'Min Thu'], answer: [2],
      hint: 'Nang Kham must swim. Who is left for chinlone?',
      solution: ['Nang Kham: not chinlone or football, so <b>swimming</b>.', 'Saw Htoo: not chinlone and not swimming (taken), so football.', '<b>Min Thu</b> chooses chinlone.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Thiri, Saw Htoo and Min Thu each feed a different animal at home: a cat, a dog or a hen.<br>• Thiri does not feed the dog.<br>• Saw Htoo does not feed the dog or the cat.<br>Who feeds the <b>cat</b>?',
      options: ['Thiri', 'Saw Htoo', 'Min Thu'], answer: [0],
      hint: 'Start with Saw Htoo.',
      solution: ['Saw Htoo: the hen.', 'Thiri: not the dog, and the hen is taken, so the <b>cat</b>.', 'Min Thu feeds the dog.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Saw Htoo, Nang Kham and Thiri each like a different fruit: durian, mango or rambutan.<br>• Nang Kham goes to the fruit stall with the durian lover.<br>• Thiri doesn\'t like mango or durian.<br>• The rambutan lover is shorter than Saw Htoo.<br>Which fruit does <b>Nang Kham</b> like?',
      options: ['Durian', 'Mango', 'Rambutan'], answer: [1],
      hint: '"Goes to the fruit stall with the durian lover" means Nang Kham is not the durian lover.',
      solution: ['Thiri: not mango, not durian → rambutan.', 'Saw Htoo is not the rambutan lover (the rambutan lover is shorter than he is), and Nang Kham is not the durian lover.', 'So Saw Htoo likes durian and Nang Kham likes <b>mango</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Min Thu, Nang Kham, Saw Htoo and Thiri are each in a different after-school club: Chess, Choir, Drawing or <i>Thaing</i> (Myanmar martial art).<br>• Nang Kham is not in Choir or Chess.<br>• Min Thu is not in Chess or Drawing.<br>• Thiri is not in Drawing or <i>Thaing</i>.<br>• Saw Htoo is not in Choir.<br>• Min Thu rides home in the same pick-up as the Choir member.<br>Who is in <b><i>Thaing</i></b>?',
      options: ['Min Thu', 'Nang Kham', 'Saw Htoo', 'Thiri'], answer: [0],
      hint: 'The last clue means Min Thu is not in Choir. What is left for him?',
      solution: ['Min Thu: not Chess, Drawing or Choir → <b><i>Thaing</i></b>.', 'Choir: not Nang Kham, Saw Htoo or Min Thu → Thiri.', 'Nang Kham: not Choir or Chess, and <i>Thaing</i> is taken → Drawing. Saw Htoo: Chess.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Eh Wah, Khun Aung and Ni Ni play marbles with Saw Htoo in his village near Hpa-An. The three of them are 8, 9 and 10 years old, one age each.<br>• Eh Wah is older than Khun Aung.<br>• Ni Ni is not the oldest.<br>• Khun Aung is not the youngest.<br>How old is Ni Ni?',
      template: '{0} years old', blanks: [{ answer: 8 }],
      hint: 'Khun Aung is not the youngest, but Eh Wah is older than him.',
      solution: ['Khun Aung is not 8, and Eh Wah is older, so Khun Aung is 9 and Eh Wah is 10.', 'Ni Ni is <b>8</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'U Sai Lin, Daw Lin and Teacher Mi Cho teach Maths, Burmese and Science at one school, one subject each.<br>• U Sai Lin and the Maths teacher are neighbours.<br>• Daw Lin is older than the Burmese teacher.<br>• The Burmese teacher is older than U Sai Lin.<br>Who teaches <b>Burmese</b>?',
      options: ['U Sai Lin', 'Daw Lin', 'Teacher Mi Cho'], answer: [2],
      hint: 'Which teachers can\'t be the Burmese teacher?',
      solution: ['Daw Lin and U Sai Lin are both compared with the Burmese teacher, so neither of them teaches Burmese.', '<b>Teacher Mi Cho</b> teaches Burmese.', 'U Sai Lin is not Maths either, so he teaches Science, and Daw Lin teaches Maths.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'On school sports day, Thiri, Min Thu, Nang Kham and Saw Htoo run in the sack race.<br>• Nang Kham beats Saw Htoo.<br>• Min Thu beats Nang Kham but not Thiri.<br>• No two runners finish together.<br>Who comes <b>second</b>?',
      options: ['Thiri', 'Min Thu', 'Nang Kham', 'Saw Htoo'], answer: [1],
      hint: 'Put them in a line: who is in front of whom?',
      solution: ['Thiri beats Min Thu, Min Thu beats Nang Kham, Nang Kham beats Saw Htoo.', 'Order: Thiri, <b>Min Thu</b>, Nang Kham, Saw Htoo.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'The four friends each buy a different snack at the night market: fried gourd, <i>nan bya</i> (hot flatbread), Shan noodles or bamboo sticky rice.<br>• Saw Htoo and Thiri both say, "No fried gourd for me!"<br>• Nang Kham doesn\'t want anything fried.<br>• The <i>nan bya</i> eater is a boy.<br>• Nang Kham sits next to the noodle eater.<br>What does <b>Thiri</b> eat?',
      options: ['Fried gourd', 'Nan bya', 'Shan noodles', 'Bamboo sticky rice'], answer: [2],
      hint: 'Who is left for the fried gourd? Then who has the <i>nan bya</i>?',
      solution: ['Fried gourd: not Saw Htoo, Thiri or Nang Kham → Min Thu.', '<i>Nan bya</i>: a boy, and Min Thu is taken → Saw Htoo.', 'Nang Kham is not the noodle eater → bamboo sticky rice. Thiri has the <b>Shan noodles</b>.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Three friends cycle along the sandy tracks of Bagan on a red, a blue and a green bicycle, one each.<br>• Thiri\'s bicycle is not red.<br>• Saw Htoo\'s bicycle is not blue.<br>• Min Thu\'s bicycle is not red or green.<br>Who rides the <b>red</b> bicycle?',
      options: ['Thiri', 'Saw Htoo', 'Min Thu'], answer: [1],
      hint: 'Start with Min Thu.',
      solution: ['Min Thu: blue.', 'Red: not Thiri, not Min Thu → <b>Saw Htoo</b>.', 'Thiri: green.'] },
  ],
  adult: '<b>What it builds:</b> turning clues into a clear record, and working out what must be true.<br><b>Common mistakes:</b> reading "A sits with the X person" without seeing that A is not X; forgetting to cross out the rest of a row and column after a ✓.<br><b>Tip:</b> make up a puzzle about your own family: who likes mohinga, who likes Shan noodles, who likes <i>ohn no khao swè</i>? At the end, check every clue against the answer, one by one.',
};

// ---------- t12 · Number patterns ----------
const t12 = {
  id: 'p3t12',
  title: 'Number Patterns',
  intro: 'A <b>number pattern</b> follows a rule. Look at the jump from each number to the next. If the jumps are messy, try looking at <b>every other number</b>, or check whether each number comes from the <b>two before it</b>.',
  skills: ['Find the jump', 'Every other number', 'Add the two before'],
  explore: {
    setup: 'Shwe Zee paints a long paper train for the classroom wall, like the slow circular train in Yangon. Each carriage gets a number: <b>3, 8, 4, 10, 5, 12, ?, ?</b>. The numbers go up and down. What comes next?',
    art: () => seq([3, 8, 4, 10, 5, 12, '?', '?'], { label: 'The number train 3, 8, 4, 10, 5, 12 followed by two blank boxes' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '3 to 8 is +5, 8 to 4 is −4, 4 to 10 is +6… The jumps don\'t follow a rule.' },
      { who: 'leo', mood: 'teach', text: 'When the numbers jump up and down, look at <b>every other number</b>. 1st, 3rd, 5th: <b>3, 4, 5</b>. 2nd, 4th, 6th: <b>8, 10, 12</b>.' },
      { who: 'aisyah', text: 'Two patterns woven together! One goes up by 1, the other goes up by 2.' },
      { who: 'weiming', mood: 'happy', text: 'So the next two are <b>6</b> and <b>14</b>.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s another kind: 1, 1, 2, 3, 5, 8… Each number is the <b>sum of the two before it</b>. Next: 5 + 8 = 13.' },
    ],
  },
  keys: [
    { title: 'Find the jump', text: 'Work out what you add, take away, multiply or divide to get from one number to the next.' },
    { title: 'Jumps that grow', text: 'Sometimes the jump itself has a pattern: +1, +2, +3, …' },
    { title: 'Every other number', text: 'If the numbers bounce up and down, split them into two patterns.' },
    { title: 'Two before', text: 'Check if each number is the sum of the two numbers before it.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nilar is weaving a longyi. Every evening she counts how many rows of her pattern are finished. Find the next two numbers.',
      art: seq([5, 12, 19, 26, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 33 }, { answer: 40 }],
      hint: 'What is the jump each time?', solution: ['Each jump is +7.', '26 + 7 = <b>33</b>, 33 + 7 = <b>40</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A tea shop fries 96 samusas in the morning. The boxes show how many are left after each hour. Find the next number.',
      art: seq([96, 88, 80, 72, '?']),
      template: '{0}', blanks: [{ answer: 64 }],
      hint: 'The numbers are going down.', solution: ['Each jump is −8.', '72 − 8 = <b>64</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Thiri folds a big sheet of thin Shan paper in half, then in half again, and so on. The boxes show how many layers there are each time. Find the next number.',
      art: seq([1, 2, 4, 8, 16, '?']),
      template: '{0}', blanks: [{ answer: 32 }],
      hint: 'The jumps are getting bigger. Try multiplying.', solution: ['Each number is double the one before.', '16 × 2 = <b>32</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Eh Wah picks up tamarind seeds to play with. Every evening she counts how many she has. Find the next number.',
      art: seq([2, 3, 5, 8, 12, 17, '?']),
      template: '{0}', blanks: [{ answer: 23 }],
      hint: 'Write down the jumps: +1, +2, …', solution: ['The jumps are +1, +2, +3, +4, +5, so the next is +6.', '17 + 6 = <b>23</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([1, 2, 3, 5, 8, 13, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 21 }, { answer: 34 }],
      hint: 'Look at 2 + 3, 3 + 5, 5 + 8…', solution: ['Each number is the sum of the two before.', '8 + 13 = <b>21</b>, 13 + 21 = <b>34</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([20, 3, 18, 6, 16, 9, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 14 }, { answer: 12 }],
      hint: 'Look at every other number.', solution: ['1st, 3rd, 5th: 20, 18, 16 (−2). Next: <b>14</b>', '2nd, 4th, 6th: 3, 6, 9 (+3). Next: <b>12</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Daw Mya sets out pots of marigolds in bigger and bigger squares. The boxes show how many pots are in each square. Find the next number.',
      art: seq([1, 4, 9, 16, 25, '?']),
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Jumps: +3, +5, +7, … Or try 1 × 1, 2 × 2, …', solution: ['The jumps are +3, +5, +7, +9, so the next is +11: 25 + 11 = <b>36</b>', 'These are 1 × 1, 2 × 2, 3 × 3, … and 6 × 6 = 36.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the next number.',
      art: seq([2, 6, 18, 54, '?']),
      template: '{0}', blanks: [{ answer: 162 }],
      hint: 'How many times bigger is each number?', solution: ['Each number is 3 times the one before.', '54 × 3 = <b>162</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The pattern <b>3, 7, 11, 15, …</b> goes on. What is the <b>20th</b> number?',
      template: '{0}', blanks: [{ answer: 79 }],
      hint: 'From the 1st to the 20th number there are 19 jumps of 4.', solution: ['19 jumps of 4: 19 × 4 = 76', '3 + 76 = <b>79</b>'] },
  ],
  adult: '<b>What it builds:</b> looking for a rule, testing it, and using it to say what comes next. "Add the two before" is the famous Fibonacci pattern.<br><b>Common mistakes:</b> counting 20 jumps to reach the 20th number (there are 19); giving up when the first two jumps differ.<br><b>Tip:</b> write the jumps under the pattern in another colour. Look for patterns at home too, in the stripes and checks of a longyi or the weave of a bamboo mat.',
};

// ---------- t13 · Number tables and calendars ----------
const t13 = {
  id: 'p3t13',
  title: 'Number Tables and Calendars',
  intro: 'A calendar is a <b>number table</b>. Moving one box <b>right</b> adds 1; moving one box <b>down</b> adds 7, because a week has 7 days. Know one date and its day, and you can work out the whole month.',
  skills: ['Right is +1, down is +7', 'Count in weeks', 'Patterns in a box of dates'],
  explore: {
    setup: 'Min Thu says, "Tell me one date and its day, and I can make the whole month\'s calendar!" Thiri is counting the days to a December trip to Chaungtha beach, so she tests him: "The <b>5th</b> of December is a <b>Monday</b>, and the month has <b>31</b> days."',
    art: () => calendar(3, 31, { hl: [5, 12, 19, 26], label: 'A 31-day month calendar with Monday first. The 1st falls on a Thursday, and the Mondays 5, 12, 19 and 26 are highlighted' }),
    steps: [
      { who: 'weiming', mood: 'happy', text: 'Monday 5th. Down one row is +7: Mondays are 5, 12, 19, 26.' },
      { who: 'chloe', mood: 'think', text: 'And the 1st? That\'s before the 5th.' },
      { who: 'weiming', text: 'Count back: 4th Sunday, 3rd Saturday, 2nd Friday, <b>1st Thursday</b>. Then fill in the rows!' },
      { who: 'leo', mood: 'teach', text: 'In a calendar, <b>right is +1</b> and <b>down is +7</b>. Up is −7 and left is −1.' },
      { who: 'chloe', mood: 'think', text: 'What day is the 31st then?' },
      { who: 'leo', mood: 'teach', text: '31 = 26 + 5. Five days after Monday is <b>Saturday</b>.' },
    ],
  },
  keys: [
    { title: 'Right +1, down +7', text: 'Across a row the dates go up by 1. Down a column they go up by 7.' },
    { title: 'Same day, every 7', text: 'Dates 7, 14, 21, 28 days apart fall on the same day of the week.' },
    { title: 'Three in a column', text: 'Three dates in a column add up to 3 × the middle one.' },
    { title: 'Other tables', text: 'In any number table, find how much you add going right and going down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'School sports day is on the <b>12th</b>, a <b>Tuesday</b>. The prizes are given out on the <b>19th</b> of the same month. What day is that?',
      options: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'], answer: [1],
      hint: '19 − 12 = ?', solution: ['19 is 7 days after 12.', 'Same day: <b>Tuesday</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mi Cho goes swimming every Friday. This month, the <b>3rd</b> is a <b>Friday</b>. What is the date of the <b>fourth</b> Friday?',
      template: '{0}th', blanks: [{ answer: 24 }],
      hint: 'Fridays: 3, 10, …', solution: ['Fridays: 3, 10, 17, 24', 'The fourth Friday is the <b>24th</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Min Thu helps at his aunt\'s tea shop every Sunday. The <b>1st</b> of a <b>30</b>-day month is a <b>Sunday</b>. On how many Sundays does he help that month?',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'List them: 1, 8, …', solution: ['Sundays: 1, 8, 15, 22, 29', 'There are <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Nang Kham circles <b>three dates in one column</b> of a calendar. They add up to <b>48</b>. What is the <b>top</b> date?',
      art: calendar(2, 30, { hl: [9, 16, 23], hide: true, label: 'A calendar with three dates highlighted, one above the other in the same column; the other dates are hidden' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The dates are middle − 7, middle and middle + 7.', solution: ['The three dates add up to 3 × the middle: middle = 48 ÷ 3 = 16', 'Top date: 16 − 7 = <b>9</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Saw Htoo draws a <b>2 by 2</b> box around four dates on a calendar. The four dates add up to <b>52</b>. What is the <b>smallest</b> date?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'If the smallest is A, the others are A + 1, A + 7 and A + 8.', solution: ['A + (A + 1) + (A + 7) + (A + 8) = 4 × A + 16 = 52', '4 × A = 36, so A = <b>9</b>', 'Check: 9 + 10 + 16 + 17 = 52 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The numbers <b>1 to 100</b> are written in a table, <b>10</b> in each row. Thiri covers five numbers with a plus-shaped card: one in the middle and the ones above, below, left and right. They add up to <b>235</b>. What is the middle number?',
      art: cells([[null, 'm−10', null], ['m−1', 'm', 'm+1'], [null, 'm+10', null]], { s: 58, label: 'A plus shape of five boxes: m in the middle, m − 10 above, m + 10 below, m − 1 on the left and m + 1 on the right' }),
      template: '{0}', blanks: [{ answer: 47 }],
      hint: 'Going down a row adds 10. The four outside numbers balance out.', solution: ['(m − 10) + (m + 10) + (m − 1) + (m + 1) + m = 5 × m', 'm = 235 ÷ 5 = <b>47</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Round Inle Lake, the <b>five-day market</b> moves from place to place and comes back every 5 days. To see where it will be, Nang Kham writes the days <b>1 to 40</b> in rows of <b>5</b>: 1 to 5 in row 1, 6 to 10 in row 2, and so on. Each column is one market place. In which row and column is day <b>33</b>?',
      template: 'row {0}, column {1}', blanks: [{ answer: 7, label: 'row' }, { answer: 3, label: 'column' }],
      hint: 'Row 6 ends at 30.', solution: ['Row 6 ends at 6 × 5 = 30, so 31 to 35 are in row <b>7</b>.', '33 is the 3rd number in that row: column <b>3</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: '<b>1 January</b> is a <b>Monday</b>. January has 31 days. What day is <b>1 February</b>?',
      options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: [2],
      hint: '1 February is 31 days after 1 January. 31 = 4 weeks + ? days.', solution: ['31 days = 4 weeks + 3 days.', 'Monday + 3 days = <b>Thursday</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In the cool season, the village holds a contest to stir the best <i>htamanè</i> (sticky rice with sesame, peanuts and coconut). It is on the <b>third Saturday</b> of February. The <b>1st</b> of February is a <b>Wednesday</b>. What is the date of the contest?',
      template: '{0}th', blanks: [{ answer: 18 }],
      hint: 'Find the first Saturday, then add weeks.', solution: ['Wednesday 1st → Thursday 2nd → Friday 3rd → Saturday 4th.', 'Saturdays: 4, 11, 18. The contest is on the <b>18th</b>.'] },
  ],
  adult: '<b>What it builds:</b> seeing how numbers are arranged in rows and columns, and a first taste of working with an unknown number.<br><b>Common mistakes:</b> counting the starting day as one of the days; mixing up +7 and +1.<br><b>Tip:</b> take an old wall calendar and play "I\'m thinking of four dates in a box that add up to…". Then take turns to be the one who asks.',
};

// ---------- L2 · Maths in Life: the question you can't say no to ----------
const L2 = {
  id: 'p3L2',
  title: 'The Question You Can\'t Say No To',
  intro: 'Logic is about what <b>must</b> be true. With a few clever yes/no questions, Thiri gets the answer she wants every time. Then try some puzzles about people who always tell the truth and people who always lie.',
  skills: ['Yes or no logic', 'If … then …', 'Truth-tellers and liars'],
  explore: {
    setup: 'Thiri wants her big brother to come and see her dance in the school show on Saturday. She says, "Answer my three questions with only <b>yes</b> or <b>no</b>, and honestly."<br>Q1: "Will you answer my next two questions honestly?" "Yes."<br>Q2: "If my third question is <i>Will you come to my show?</i>, will your answer to it be the <b>same</b> as your answer to <b>this</b> question?"<br>Q3: "Will you come to my show?"',
    steps: [
      { who: 'weiming', mood: 'think', text: 'What happens if her brother says YES to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is the <b>same</b> as his answer to Q2, which was yes. So Q3 is <b>yes</b>.' },
      { who: 'aisyah', mood: 'think', text: 'And if he says NO to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is <b>not</b> the same as his answer to Q2. Q2 was no, so Q3 is the opposite: <b>yes</b>!' },
      { who: 'chloe', mood: 'happy', text: 'Either way, he has to say yes. See you on Saturday!' },
      { who: 'leo', mood: 'think', text: 'Logic like this is a trap with no way out. Let\'s use the same careful thinking on some puzzles.' },
    ],
  },
  keys: [
    { title: 'Try every case', text: 'If something can only be yes or no, check what happens in each case.' },
    { title: 'If … then …', text: '"If it rains, the chinlone match is indoors." If the match was not indoors, it did not rain.' },
    { title: 'Truth-tellers and liars', text: 'A truth-teller\'s words are always true; a liar\'s are always false. Test each person both ways.' },
    { title: 'Look for a clash', text: 'If a guess leads to something impossible, the guess is wrong.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '"If it rains, the chinlone match moves into the school hall." The match was <b>not</b> in the hall. Did it rain?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If it had rained, where would the match be?', solution: ['Rain would have moved the match into the hall.', 'It wasn\'t in the hall, so it did <b>not</b> rain.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Everyone in the village rowing team can swim. Lian cannot swim yet. Is Lian in the rowing team?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If he were in the team, what could he do?', solution: ['Everyone in the team can swim. Lian can\'t.', 'So Lian is <b>not</b> in the rowing team.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Puzzle Island is a make-believe island in the Ayeyarwady. Everyone there is either a <b>truth-teller</b> (always tells the truth) or a <b>liar</b> (always lies). You meet Sai Lin, who says, "I am a truth-teller." What is Sai Lin?',
      options: ['A truth-teller', 'A liar', 'You can\'t tell'], answer: [2],
      hint: 'Would a truth-teller say this? Would a liar?', solution: ['A truth-teller would say it (it\'s true).', 'A liar would also say it (it\'s a lie).', 'So <b>you can\'t tell</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'On Puzzle Island, Hla Hla says, "Su Su is a liar." Su Su says, "Hla Hla and I are both truth-tellers." Who is the truth-teller?',
      options: ['Only Hla Hla', 'Only Su Su', 'Both', 'Neither'], answer: [0],
      hint: 'Suppose Su Su is telling the truth. What goes wrong?', solution: ['If Su Su told the truth, Hla Hla would be a truth-teller, so "Su Su is a liar" would be true. Clash!', 'So Su Su is a liar. Then Hla Hla\'s words are true: <b>only Hla Hla</b> is a truth-teller.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Thiri hides a little toy owl in one of three lacquer boxes and puts a label on each box. Exactly <b>one</b> label is true.<br>Box 1: "The owl is in this box."<br>Box 2: "The owl is not in this box."<br>Box 3: "The owl is not in Box 1."<br>Where is the owl?',
      options: ['Box 1', 'Box 2', 'Box 3'], answer: [1],
      hint: 'Try the owl in each box and count the true labels.', solution: ['Owl in Box 1: labels 1 and 2 are true. Two true ✗', 'Owl in Box 2: only label 3 is true ✓', 'Owl in Box 3: labels 2 and 3 are true ✗', 'The owl is in <b>Box 2</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'The plate of <i>mont lin maya</i> (little round rice cakes) is empty: someone ate the last one. Exactly <b>one</b> of the four friends is telling the truth.<br>Saw Htoo: "Thiri ate it."<br>Thiri: "Min Thu ate it."<br>Min Thu: "Thiri is lying."<br>Nang Kham: "I didn\'t eat it."<br>Who ate the last one?',
      options: ['Saw Htoo', 'Thiri', 'Min Thu', 'Nang Kham'], answer: [3],
      hint: 'Thiri and Min Thu can\'t both lie, and can\'t both tell the truth. So one of them is the truth-teller.', solution: ['Exactly one of Thiri and Min Thu tells the truth, so Saw Htoo and Nang Kham must both be lying.', 'Nang Kham is lying, so <b>Nang Kham</b> ate the last one.', 'Check: Saw Htoo ✗, Thiri ✗, Min Thu ✓, Nang Kham ✗. Exactly one true ✓'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'In Thiri\'s three-question trick, her brother answers <b>NO</b> to question 2. What must his answer to question 3 be?',
      options: ['Yes', 'No', 'It could be either'], answer: [0],
      hint: 'NO to Q2 means Q3\'s answer is NOT the same as Q2\'s.', solution: ['Q2 was "no", and Q3 must be different from Q2.', 'So Q3 is <b>yes</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'On Puzzle Island: Tun Tun says, "Ja Seng is a liar." Ja Seng says, "Lian is a liar." Lian says, "Tun Tun and Ja Seng are both liars." Who tells the truth?',
      options: ['Only Tun Tun', 'Only Ja Seng', 'Only Lian', 'Tun Tun and Lian'], answer: [1],
      hint: 'Try "Tun Tun is a truth-teller" and follow it through.', solution: ['If Tun Tun tells the truth: Ja Seng lies, so Lian tells the truth. But Lian says Tun Tun is a liar. Clash!', 'So Tun Tun lies: Ja Seng tells the truth, so Lian lies. Lian\'s "both liars" is false (Ja Seng isn\'t) ✓', '<b>Only Ja Seng</b> tells the truth.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'You are in a puzzle maze at a fair. There are two doors, and only one leads to the exit. A doorkeeper stands beside each. One always tells the truth and one always lies, but you don\'t know which is which. You ask one doorkeeper, "Which door would the <b>other</b> doorkeeper say leads to the exit?" He points to a door. What should you do?',
      options: ['Go through the door he points to', 'Go through the other door', 'Ask again'], answer: [1],
      hint: 'Try both cases: you asked the truth-teller, or you asked the liar.', solution: ['If you asked the truth-teller, he honestly reports the liar\'s wrong door.', 'If you asked the liar, he lies about the truth-teller\'s right door, so he points to the wrong one.', 'Either way he points to the wrong door: go through <b>the other door</b>.'] },
  ],
  adult: '<b>What it builds:</b> testing every case, and spotting when two statements cannot both be true.<br><b>Where the ideas come from:</b> the logician Raymond Smullyan wrote many books of truth-teller and liar puzzles; he called the two kinds of people knights and knaves. The two-doors puzzle belongs to the same family.<br><b>Common mistakes:</b> deciding after trying only one case; thinking that "I am a truth-teller" proves something.<br><b>Tip:</b> act the puzzles out as a family. The person holding the spoon is the "liar" and must say only false things.',
};

export default { p3t10: t10, p3t11: t11, p3t12: t12, p3t13: t13, p3L2: L2 };
