// P6 Unit 9 · Challenge Zone — original mixed problems, Myanmar context.
import { svg, T, INK } from './draw.js';

// a 1 × n path of tiles; pattern: list of tile lengths, colours by index
function tilePath(pattern, { s = 34, label = '', cols = { 1: '#ffffff', 2: '#3f7fb0', 3: '#cf3f2e' }, alt = null } = {}) {
  let x = 10, g = '';
  pattern.forEach((t, i) => {
    const len = typeof t === 'number' ? t : t.n, col = typeof t === 'number' ? cols[t] : t.c;
    g += `<rect x="${x}" y="10" width="${len * s}" height="${s}" rx="4" fill="${col}" stroke="${INK}" stroke-width="2.5"/>`;
    x += len * s;
  });
  const n = pattern.reduce((a, t) => a + (typeof t === 'number' ? t : t.n), 0);
  for (let k = 0; k <= n; k++) g += T(10 + k * s, s + 28, String(k), { size: 11, fill: '#4a5670' });
  return svg(`0 0 ${x + 10} ${s + 34}`, g, alt || label || `A path ${n} squares long covered with tiles of lengths ${pattern.map(t => typeof t === 'number' ? t : t.n).join(', ')}`, `style="max-width:${Math.min(x + 10, 420)}px"`);
}

const cz = {
  id: 'p6CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Grade 6 toolbox now: clever calculation, numbers below zero, circles and solids, counting arrangements, work and clock problems, letters for unknowns, equations and extremes. These problems don\'t tell you which tool to use. Choose wisely!',
  skills: ['Choosing a strategy', 'Build up from small cases', 'Checking'],
  img: { src: 'img/p6/p6CZ.webp', alt: 'Thiri lights some of the lamps along her fence at Thadingyut while her friends watch' },
  explore: {
    title: 'Build Up from Small Cases',
    setup: 'In a village near Mawlamyine, parents and pupils are tiling a path <b>5 squares long</b> beside the school playground, so that nobody has to walk in the mud when it rains. They have <b>white</b> 1 × 1 tiles, and 1 × 2 tiles in <b>two colours</b>: blue and red. In how many different ways can the path be tiled?',
    art: () => tilePath([1, 2, { n: 2, c: '#cf3f2e' }], { label: 'One way to tile a path 5 squares long: a white 1 by 1 tile, a blue 1 by 2 tile, then a red 1 by 2 tile' }),
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> Order matters, and so do colours: "blue then red" is different from "red then blue".' },
      { who: 'arjun', mood: 'think', text: '<b>2. Plan.</b> Listing everything for length 5 is risky. Let\'s count short paths first and look for a rule.' },
      { who: 'chloe', text: '<b>3. Do it.</b> Length 1: just white, 1 way. Length 2: white-white, blue, red: 3 ways.' },
      { who: 'weiming', mood: 'think', text: 'Think about the <b>last tile</b>. If it\'s white, the rest is a path one shorter. If it\'s a 1 × 2 tile (2 colours), the rest is two shorter. So ways(n) = ways(n − 1) + 2 × ways(n − 2).' },
      { who: 'aisyah', text: 'Length 3: 3 + 2 × 1 = 5. Length 4: 5 + 2 × 3 = 11. Length 5: 11 + 2 × 5 = <b>21</b> ways.' },
      { who: 'leo', mood: 'happy', text: '<b>4. Check.</b> Length 3 by listing: WWW, W+blue, W+red, blue+W, red+W: 5 ✓. Building up from small cases turns a big listing job into a few additions.' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'Read twice. What is given? What is asked? Does order or colour matter?' },
    { title: 'Plan', text: 'Which tool fits? Try smaller cases, draw a diagram, let a part be a letter, write an equation, or think about the extremes.' },
    { title: 'Last step', text: 'For counting, look at the <b>last</b> move or tile: the count splits into smaller problems you have already solved.' },
    { title: 'Check', text: 'Test small cases by listing, and put your answer back into the story.' },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'A weaver plans a border strip <b>6 squares long</b> for a longyi. She fills it with white blocks 1 square long and coloured blocks 2 squares long, which come in <b>4 colours</b>. In how many ways can she fill the strip?',
      template: '{0} ways', blanks: [{ answer: 181 }],
      hint: 'ways(n) = ways(n − 1) + 4 × ways(n − 2). Start: length 1 → 1 way, length 2 → 5 ways.',
      solution: ['Length 1: 1. Length 2: 1 + 4 = 5.', 'Length 3: 5 + 4 × 1 = 9. Length 4: 9 + 4 × 5 = 29.', 'Length 5: 29 + 4 × 9 = 65. Length 6: 65 + 4 × 29 = <b>181</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'At Thadingyut, <b>8</b> little lamps stand in a row on the fence in front of Thiri\'s house, numbered 1 to 8. She lights some of them, but never two lamps <b>next to each other</b> (so not both 3 and 4). Lighting none at all is allowed. How many different choices are there?',
      template: '{0} choices', blanks: [{ answer: 55 }],
      hint: 'Look at lamp 8: either it is not lit (then choose from lamps 1–7), or it is lit (then lamp 7 is not, so choose from lamps 1–6).',
      solution: ['Let c(n) = the choices with n lamps. c(n) = c(n − 1) + c(n − 2).', 'c(1) = 2 (not lit, or lit); c(2) = 3.', 'c(3) = 5, c(4) = 8, c(5) = 13, c(6) = 21, c(7) = 34, c(8) = <b>55</b>'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'A path <b>8 squares long</b> through a tea-shop garden is tiled with white 1 × 2 tiles and 1 × 3 tiles in <b>2 colours</b> (red and blue). In how many ways can it be tiled?',
      art: tilePath([2, 3, { n: 3, c: '#3f7fb0' }], { cols: { 2: '#ffffff', 3: '#cf3f2e' }, alt: 'One way to tile a path 8 squares long: a white 1 by 2 tile, a red 1 by 3 tile, then a blue 1 by 3 tile' }),
      template: '{0} ways', blanks: [{ answer: 13 }],
      hint: 'ways(n) = ways(n − 2) + 2 × ways(n − 3). Length 0 counts as 1 way (nothing to do); length 1 is impossible (0 ways).',
      solution: ['w(0) = 1, w(1) = 0, w(2) = 1, w(3) = 2', 'w(4) = w(2) + 2w(1) = 1; w(5) = w(3) + 2w(2) = 4', 'w(6) = w(4) + 2w(3) = 5; w(7) = w(5) + 2w(4) = 6', 'w(8) = w(6) + 2w(5) = 5 + 8 = <b>13</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Calculate cleverly:<br>(1 + 0.2 + 0.3) × (0.2 + 0.3 + 0.4) − (1 + 0.2 + 0.3 + 0.4) × (0.2 + 0.3)',
      template: '{0}', blanks: [{ answer: 0.4 }],
      hint: 'Let x = 0.2 + 0.3. Everything else cancels.',
      solution: ['(1 + x)(x + 0.4) − (1 + x + 0.4) × x', '= x + 0.4 + x² + 0.4x − x − x² − 0.4x = <b>0.4</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In a park in Pyin Oo Lwin, a flower bed is a semicircle with a straight edge of <b>14 m</b>. A low bamboo fence goes all the way round it. How long is the fence? Take π = [[f:22/7]].',
      template: '{0} m', blanks: [{ answer: 36 }],
      hint: 'Half the circumference, plus the straight edge.',
      solution: ['Curved edge: ½ × [[f:22/7]] × 14 = 22 m', 'Fence: 22 + 14 = <b>36 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>5</b> friends sit on low stools round a small round table at a tea shop. Khine and Su Su sit together all day at school, so here they do <b>not</b> want to be <b>next to each other</b>. How many seating plans are there? (Turning the table doesn\'t make a new plan.)',
      template: '{0} plans', blanks: [{ answer: 12 }],
      hint: 'All plans minus the plans where they sit together.',
      solution: ['All: fix one person, 4 × 3 × 2 × 1 = 24', 'Together: tie them, 4 "things" round the table: 3 × 2 × 1 = 6, × 2 for swapping = 12', 'Apart: 24 − 12 = <b>12</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two taps, A and B, fill a village water tank. Together they take <b>12 hours</b>. Tap A alone takes <b>20 hours</b>. How long does tap B take alone?',
      template: '{0} hours', blanks: [{ answer: 30 }],
      hint: 'B\'s rate = together rate − A\'s rate: [[f:1/12]] − [[f:1/20]].',
      solution: ['[[f:1/12]] − [[f:1/20]] = [[f:5/60]] − [[f:3/60]] = [[f:1/30]]', 'Tap B alone: <b>30 hours</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Min Thu\'s aunt lights the stove at her tea shop before dawn, <b>between 4 and 5 o\'clock</b>. At that moment the hands of her wall clock are in a <b>straight line</b>, pointing in opposite directions. What time is it?',
      template: '4 : {m:0,1,2}', blanks: [{ answer: 54, label: 'whole minutes' }, { answer: 6, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 4:00 the minute hand is 120° behind. It must catch up 120° and then get 180° ahead.',
      solution: ['Angle to gain: 120 + 180 = 300°', '300 × [[f:2/11]] = [[f:600/11]] = [[m:54 6/11]] minutes', 'Time: <b>4:[[m:54 6/11]]</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A shop raised the price of a bicycle by <b>25%</b>. In a sale it then gave <b>20% off</b> the new price, and a customer paid <b>360,000 kyats</b>. What was the price before the increase?',
      template: '{0} kyats', blanks: [{ answer: 360000 }],
      hint: 'x × 1.25 × 0.8. What is 1.25 × 0.8?',
      solution: ['x × 1.25 × 0.8 = x × 1 = x', 'So x = <b>360,000 kyats</b>. A 25% rise followed by a 20% cut brings the price exactly back!'] },
  ],
  adult: '<b>What it builds:</b> choosing the right method when nobody says which one to use, and building a hard count up from small, easy cases. Most of these problems go beyond primary school. Questions a, b and c all use the same idea: work out the short cases first, then use them for the longer one.<br><b>Common mistakes:</b> in tiling questions, forgetting that a different colour makes a different pattern; starting with wrong small cases (check them by listing); in question i, thinking that +25% and then −20% must leave a change.<br><b>Tip:</b> lay matchsticks and beans in a row to act out the short tiling cases. Then ask your child which method they chose for each question, and why.',
};

export default { p6CZ: cz };
