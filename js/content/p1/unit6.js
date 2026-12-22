// P1 Unit 6 · Logical Thinking — original content, Myanmar context.
// Topics: number patterns; shape patterns (repeating and growing); missing digits in + and −.
import { svg, T, INK } from './draw.js';
import { column } from '../p2/unit6.js';

// a row of tokens: 'c' circle, 's' square, 't' triangle, 'h' heart, '?' dashed box; optional colours per token
const TOK = {
  c: (x, y, f) => `<circle cx="${x}" cy="${y}" r="13" fill="${f || '#5b8f3a'}" stroke="${INK}" stroke-width="1.8"/>`,
  s: (x, y, f) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="${f || '#3f7fb0'}" stroke="${INK}" stroke-width="1.8"/>`,
  t: (x, y, f) => `<polygon points="${x},${y - 14} ${x + 14},${y + 11} ${x - 14},${y + 11}" fill="${f || '#c98a1b'}" stroke="${INK}" stroke-width="1.8"/>`,
  h: (x, y, f) => `<path d="M${x} ${y + 12} C${x - 18} ${y - 2} ${x - 10} ${y - 16} ${x} ${y - 6} C${x + 10} ${y - 16} ${x + 18} ${y - 2} ${x} ${y + 12} z" fill="${f || '#cf3f2e'}" stroke="${INK}" stroke-width="1.6"/>`,
  '?': (x, y) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="5" fill="#fff4d1" stroke="#cf3f2e" stroke-width="1.8" stroke-dasharray="4 3"/>` + T(x, y + 6, '?', { size: 16, fill: '#cf3f2e' }),
};
export function tokens(seq, { label = '', colors = [] } = {}) {
  const W = seq.length * 36 + 12;
  let g = '';
  [...seq].forEach((k, i) => { g += TOK[k](24 + i * 36, 26, colors[i]); });
  return svg(`0 0 ${W} 52`, g, label || 'a pattern of shapes', `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// matchstick squares in a row: k squares
function matchSquares(ks, { label = '' } = {}) {
  let g = '', x = 10;
  ks.forEach(k => {
    const s = 22;
    for (let i = 0; i < k; i++) {
      const xx = x + i * s;
      g += `<line x1="${xx}" y1="14" x2="${xx + s}" y2="14" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/><line x1="${xx}" y1="${14 + s}" x2="${xx + s}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
      g += `<line x1="${xx + s}" y1="14" x2="${xx + s}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    g += `<line x1="${x}" y1="14" x2="${x}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
    x += k * s + 30;
  });
  return svg(`0 0 ${x} 50`, g, label || 'matchstick squares', `style="max-width:${Math.min(x * 1.3, 420)}px"`);
}
// triangle numbers of dots: rows 1..n for each n in ns
function dotTriangles(ns, { label = '' } = {}) {
  let g = '', x = 10;
  ns.forEach(n => {
    for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) g += `<circle cx="${x + (n - 1 - r) * 7 + c * 14 + 7}" cy="${12 + r * 13}" r="5" fill="#cf3f2e" stroke="${INK}" stroke-width="1"/>`;
    x += n * 14 + 20;
  });
  const H = Math.max(...ns) * 13 + 12;
  return svg(`0 0 ${x} ${H}`, g, label || 'triangles of dots', `style="max-width:${Math.min(x * 1.3, 380)}px"`);
}

// ---------- t16 · Number patterns ----------
const t16 = {
  id: 'p1t16',
  title: 'Number Patterns',
  intro: 'In a number pattern, look at how each number <b>changes</b> to the next one. Does it go up by the same amount each time? Down? Does the jump get bigger? Write the jumps between the numbers, and the rule will pop out.',
  skills: ['Find the jump', 'Jumps that grow', 'Two patterns mixed together'],
  explore: {
    setup: 'Saw Htoo is staying with Nang Kham\'s family near Inle Lake. The <b>five-day market</b> moves from village to village and then comes back. This month it is in Nyaungshwe on the <b>3rd, 8th, 13th and 18th</b>. On which day is the <b>next</b> market in Nyaungshwe?',
    art: () => svg('0 0 330 70', [3, 8, 13, 18].map((n, i) => `<rect x="${10 + i * 64}" y="12" width="48" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + T(34 + i * 64, 40, n, { size: 20, font: 'Cabin, sans-serif' })).join('') + `<rect x="266" y="12" width="48" height="40" rx="6" fill="#fff4d1" stroke="#cf3f2e" stroke-width="2" stroke-dasharray="5 4"/>` + T(290, 40, '?', { size: 20, fill: '#cf3f2e' }), 'Market days 3, 8, 13, 18 and a missing next number', 'style="max-width:340px"'),
    steps: [
      { who: 'arjun', mood: 'think', text: '3, 8, 13, 18… they skip some days.' },
      { who: 'leo', mood: 'teach', text: 'Find the <b>jump</b> between neighbours: 3 to 8 is +5. 8 to 13 is +5. 13 to 18 is +5.' },
      { who: 'aisyah', text: 'The jump is always <b>+5</b>. So the next market day is 18 + 5 = <b>23</b>: the 23rd.' },
      { who: 'leo', mood: 'teach', text: 'And the one after that is 23 + 5 = 28. Once you know the rule, you can keep going.' },
      { who: 'arjun', mood: 'happy', text: 'Then I\'ll get up early on the 23rd!' },
    ],
  },
  keys: [
    { title: 'Write the jumps', text: 'Write +3, +3, +3 (or −2, −2 …) between the numbers.' },
    { title: 'Same jump', text: 'If the jump stays the same, keep adding it.' },
    { title: 'Growing jump', text: 'Jumps can grow: +1, +2, +3, +4 …' },
    { title: 'Mixed patterns', text: 'Sometimes two patterns take turns: 1, 10, 2, 20, 3, 30 …' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At the tea shop, each plate holds 5 samusas. Min Thu counts them plate by plate. What comes next? <b>5, 10, 15, 20, ?</b>', template: '{0}', blanks: [{ answer: 25 }],
      hint: 'Count in fives.', solution: ['The jump is +5.', '20 + 5 = <b>25</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Auntie has 30 mangoes in her basket. Each customer buys 3. She counts how many are left. What comes next? <b>30, 27, 24, 21, ?</b>', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Is it going up or down? By how much?', solution: ['The jump is −3.', '21 − 3 = <b>18</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<i>Mont lin maya</i> rice cakes are sold in pairs. Thiri counts them pair by pair. Fill in the missing number: <b>2, 4, 6, 8, ?, 12</b>', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Count in twos.', solution: ['The jump is +2: 8 + 2 = <b>10</b>, and 10 + 2 = 12 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 7, 11, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Write the jumps: +1, +2, +3, …', solution: ['The jumps are +1, +2, +3, +4, so the next jump is +5.', '11 + 5 = <b>16</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What are the next two numbers? <b>1, 10, 2, 20, 3, 30, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 4 }, { answer: 40 }],
      hint: 'Look at every other number.', solution: ['One pattern goes 1, 2, 3 …; the other goes 10, 20, 30 ….', 'Next: <b>4</b>, then <b>40</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 8, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Each number is double the one before.', solution: ['1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8.', '8 + 8 = <b>16</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'What comes next? <b>3, 4, 6, 9, 13, ?</b>', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Write the jumps.', solution: ['Jumps: +1, +2, +3, +4. Next jump: +5.', '13 + 5 = <b>18</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Each number is the <b>sum of the two before it</b>. What comes next? <b>1, 1, 2, 3, 5, 8, ?</b>', template: '{0}', blanks: [{ answer: 13 }],
      hint: '5 + 8.', solution: ['1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8.', '5 + 8 = <b>13</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What are the next two numbers? <b>2, 5, 3, 6, 4, 7, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 5 }, { answer: 8 }],
      hint: 'Jumps: +3, −2, +3, −2 …', solution: ['The jumps take turns: +3, −2, +3, −2, +3.', '7 − 2 = <b>5</b>, then 5 + 3 = <b>8</b>.'] },
  ],
  adult: '<b>What it builds:</b> looking for the rule in a list of numbers and using it to say what comes next.<br><b>Common mistakes:</b> looking only at the last two numbers; not noticing that two patterns take turns.<br><b>Tip:</b> write the jumps under the numbers every time. Circle every market day, or every Sunday, on a wall calendar and read the pattern aloud.',
};

// ---------- t17 · Shape patterns ----------
const t17 = {
  id: 'p1t17',
  title: 'Shape Patterns',
  intro: 'A <b>repeating</b> pattern has a part that repeats again and again, like ○ △ ○ △. Find the part that repeats, and you can say what comes at <b>any</b> place. A <b>growing</b> pattern gets bigger each step; count how much is added each time.',
  skills: ['Find the repeating part', 'What is in the 10th place?', 'Growing patterns'],
  img: { src: 'img/p1/p1t17.webp', alt: 'Thiri threads a bracelet of red and blue beads for her grandmother' },
  explore: {
    setup: 'At Thadingyut, children thank their elders and bring them small gifts. Thiri threads a bead bracelet for her grandmother: red, blue, blue, red, blue, blue, … What colour is the <b>10th</b> bead?',
    art: () => tokens('ccccccccc?', { colors: ['#cf3f2e', '#3f7fb0', '#3f7fb0', '#cf3f2e', '#3f7fb0', '#3f7fb0', '#cf3f2e', '#3f7fb0', '#3f7fb0'], label: 'Beads: red, blue, blue, red, blue, blue, red, blue, blue, then a missing 10th bead' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I could keep drawing beads until I get to 10…' },
      { who: 'leo', mood: 'teach', text: 'Find the part that <b>repeats</b>: red, blue, blue. It has <b>3</b> beads.' },
      { who: 'aisyah', text: 'So beads 1 to 3 are one group, 4 to 6 the next, 7 to 9 the next. Each group starts with red.' },
      { who: 'leo', mood: 'teach', text: 'Bead 10 starts the <b>4th group</b>, so it is <b>red</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Groups of 3 make it easy. Red starts every group!' },
    ],
  },
  keys: [
    { title: 'Find the unit', text: 'Find the shortest part that repeats, like red-blue-blue.' },
    { title: 'Count in groups', text: 'Split the places into groups the size of the unit.' },
    { title: 'Place in the group', text: 'The 1st place of each group is always the same shape.' },
    { title: 'Growing', text: 'For growing patterns, find what is added each step.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('ctctc?'), options: ['circle', 'triangle', 'square'], answer: 1,
      hint: 'Circle, triangle, circle, triangle …', solution: ['The pattern is circle, triangle, again and again.', 'Next is a <b>triangle</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Thiri paints shapes round the edge of a lacquer bowl. What comes next?', art: tokens('ccsccsc?'), options: ['circle', 'square', 'triangle'], answer: 0,
      hint: 'The repeating part is circle, circle, square.', solution: ['Circle, circle, square repeats. After one circle comes another circle.', 'Next is a <b>circle</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Nang Kham sews shapes along the strap of a Shan bag. What comes next?', art: tokens('shtshts?'), options: ['square', 'heart', 'triangle'], answer: 1,
      hint: 'Square, heart, triangle, then again.', solution: ['The unit is square, heart, triangle.', 'After the square comes the <b>heart</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Min Thu makes squares from matchsticks in a row. 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10. How many sticks for <b>4</b> squares?',
      art: matchSquares([1, 2, 3], { label: 'Matchstick squares in a row: 1 square, 2 squares, 3 squares' }),
      template: '{0} sticks', blanks: [{ answer: 13 }], hint: 'Each new square adds 3 sticks.', solution: ['4, 7, 10 … each step adds 3.', '10 + 3 = <b>13</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Khin Khin lays small red seeds in triangles: 1, 3, 6, … How many seeds are in the <b>next</b> triangle?',
      art: dotTriangles([1, 2, 3], { label: 'Triangles of red seeds: 1 seed, 3 seeds, 6 seeds' }),
      template: '{0} seeds', blanks: [{ answer: 10 }], hint: 'Each new triangle adds a longer row.', solution: ['1, 1 + 2 = 3, 3 + 3 = 6. Next we add a row of 4.', '6 + 4 = <b>10</b> seeds.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'For Thadingyut, Zaw Zaw hangs a row of paper lanterns along the front of his family\'s house in Bago. They go green, green, red, green, green, red, … How many <b>red</b> lanterns are there in the first <b>12</b>?',
      template: '{0} red lanterns', blanks: [{ answer: 4 }], hint: 'Each group of 3 has 1 red lantern.', solution: ['12 lanterns make 4 groups of 3.', 'Each group has 1 red lantern: <b>4</b> red lanterns.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'The letters go A, B, C, A, B, C, … What is the <b>20th</b> letter?', options: ['A', 'B', 'C'], answer: 1,
      hint: 'Groups of 3: the 18th letter ends the 6th group.', solution: ['3, 6, 9, 12, 15, 18 are all C.', 'The 19th is A and the 20th is <b>B</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nang Kham builds bigger and bigger staircases from wooden blocks. The 1st uses 1 block, the 2nd uses 3 blocks, the 3rd uses 6 blocks and the 4th uses 10 blocks. How many blocks does the <b>5th</b> staircase use?',
      template: '{0} blocks', blanks: [{ answer: 15 }], hint: 'The jumps are +2, +3, +4, …', solution: ['1, 3, 6, 10: the jumps are +2, +3, +4. Next jump: +5.', '10 + 5 = <b>15</b> blocks.'] },
  ],
  adult: '<b>What it builds:</b> finding the part that repeats, and using it to say what comes at a place far along.<br><b>Common mistakes:</b> choosing a repeating part that is too short (red-blue instead of red-blue-blue); counting the groups wrongly.<br><b>Tip:</b> lay tamarind seeds, buttons and bottle tops in a pattern and ask "What will the 15th one be?" before checking. The patterns on longyis and Shan bags are good to talk about too.',
};

// ---------- t18 · Missing digits in + and − ----------
const t18 = {
  id: 'p1t18',
  title: 'Missing Digits in + and −',
  intro: 'Some digits in a column sum are hidden. Start with the <b>ones</b> column: what digit makes it work? Then do the <b>tens</b>. Watch out for <b>carrying</b> (when the ones make 10 or more) and <b>borrowing</b> (when you subtract a bigger ones digit). Always check by working out the whole sum.',
  skills: ['Ones column first', 'Carry and borrow', 'Check the whole sum'],
  explore: {
    setup: 'Thiri does her homework at a tea-shop table and spills a little milk tea on it. She wipes it up and does not give up. Two digits are hidden: <b>3A + B4 = 59</b>. What are A and B?',
    art: () => column(['3A', 'B4', '59'], '+', { label: 'Column addition: 3 A plus B 4 equals 59' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Two hidden digits! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>ones</b> column: A + 4 = 9. So A = <b>5</b>.' },
      { who: 'arjun', text: 'No carrying, because 9 is less than 10. Tens column: 3 + B = 5, so B = <b>2</b>.' },
      { who: 'leo', mood: 'teach', text: 'Check the whole sum: 35 + 24 = 59 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Ones first, then tens, then check. A little milk tea can\'t stop me!' },
    ],
  },
  keys: [
    { title: 'Ones first', text: 'Find the ones digit before the tens.' },
    { title: 'Carry', text: 'If the ones add to 10 or more, carry 1 to the tens.' },
    { title: 'Borrow', text: 'If you can\'t take away in the ones, borrow 1 ten.' },
    { title: 'Check', text: 'Put the digits back and work out the whole sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['2A', '13', '38'], '+', { label: '2 A plus 13 equals 38' }),
      template: 'A = {0}', blanks: [{ answer: 5 }], hint: 'Ones: A + 3 = 8.', solution: ['A + 3 = 8, so A = <b>5</b>.', 'Check: 25 + 13 = 38 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['4A', '12', '31'], '−', { label: '4 A minus 12 equals 31' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A − 2 = 1.', solution: ['A − 2 = 1, so A = <b>3</b>.', 'Check: 43 − 12 = 31 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['A6', '21', '67'], '+', { label: 'A 6 plus 21 equals 67' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Tens: A + 2 = 6.', solution: ['Ones: 6 + 1 = 7 ✓. Tens: A + 2 = 6, so A = <b>4</b>.', 'Check: 46 + 21 = 67 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for carrying!)', art: column(['A7', '2B', '63'], '+', { label: 'A 7 plus 2 B equals 63' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 6 }], hint: 'Ones: 7 + B ends in 3. That means 7 + B = 13.', solution: ['7 + B = 13, so B = 6, and 1 ten is carried.', 'Tens: A + 2 + 1 = 6, so A = 3. Check: 37 + 26 = 63 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for borrowing!)', art: column(['8A', 'B4', '39'], '−', { label: '8 A minus B 4 equals 39' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 4 }], hint: 'Ones: A − 4 ends in 9, so we must borrow: A + 10 − 4 = 9.', solution: ['A + 10 − 4 = 9, so A = 3. 1 ten was borrowed.', 'Tens: 8 − 1 − B = 3, so B = 4. Check: 83 − 44 = 39 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>AB</b> is a 2-digit number. <b>AB + AB = 54</b>. What is AB?', art: column(['AB', 'AB', '54'], '+', { label: 'A B plus A B equals 54' }),
      template: 'AB = {0}', blanks: [{ answer: 27 }], hint: 'A number plus itself is 54. Half of 54?', solution: ['Two equal numbers make 54, so each is half of 54.', 'Half of 54 is <b>27</b>. Check: 27 + 27 = 54 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The same digit A is used everywhere: <b>AA + A = 36</b>. Find A.', art: column(['AA', 'A', '36'], '+', { label: 'A A plus A equals 36' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A + A ends in 6. Try A = 3 and A = 8.', solution: ['A = 3: 33 + 3 = 36 ✓. A = 8: 88 + 8 = 96 ✗.', 'So A = <b>3</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find A: <b>A5 + 5A = 99</b>.', art: column(['A5', '5A', '99'], '+', { label: 'A 5 plus 5 A equals 99' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Ones: 5 + A = 9.', solution: ['Ones: 5 + A = 9, so A = 4. Tens: 4 + 5 = 9 ✓.', 'A = <b>4</b>: 45 + 54 = 99.'] },
  ],
  adult: '<b>What it builds:</b> understanding place value in column adding and taking away, and testing an idea by checking it.<br><b>Common mistakes:</b> starting with the tens column; forgetting the ten that was carried or borrowed.<br><b>Tip:</b> after solving one, cover a different digit with a tamarind seed and ask your child to find it. Then let your child hide a digit for you.',
};

export default { p1t16: t16, p1t17: t17, p1t18: t18 };
