// P6 Unit 4 · Logical Thinking — original content, Myanmar context.
// Topics: arrangements (order matters), choosing groups (order doesn't matter); Maths in Life: seats at a round reunion-dinner table in Yangon's Chinatown.
import { svg, T, INK } from './draw.js';

const C = ['#cf3f2e', '#3f7fb0', '#e8b341', '#5b8f3a', '#7a3f7d', '#c98a1b', '#1f7a74', '#dc7a93'];
// a row of labelled boxes (seats / slots); fill: array of labels or '' for empty
function slots(labels, { w = 54, h = 46, gap = 10, colors = null, caption = '', label = '' } = {}) {
  const n = labels.length, W = n * w + (n - 1) * gap + 20;
  let g = '';
  labels.forEach((t, i) => {
    const x = 10 + i * (w + gap);
    g += `<rect x="${x}" y="10" width="${w}" height="${h}" rx="10" fill="${colors ? colors[i] : (t ? '#fff4d1' : '#fff')}" stroke="${INK}" stroke-width="2.5" ${t ? '' : 'stroke-dasharray="5 4"'}/>` + T(x + w / 2, 10 + h / 2 + 6, t, { size: 17, font: 'Cabin, sans-serif' });
  });
  if (caption) g += T(W / 2, h + 34, caption, { size: 14, fill: '#4a5670' });
  return svg(`0 0 ${W} ${h + (caption ? 44 : 22)}`, g, label || `A row of ${n} slots: ${labels.map(x => x || 'empty').join(', ')}`, `style="max-width:${Math.min(W, 460)}px"`);
}
// gaps between items: ^ marks where things may go
function gapsFig(items, mark = '^') {
  const n = items.length, w = 46, gap = 34, W = n * w + (n + 1) * gap;
  let g = '';
  for (let i = 0; i <= n; i++) { const x = i * (w + gap) + gap / 2; g += `<path d="M${x - 9} 66 L${x} 50 L${x + 9} 66" fill="none" stroke="#cf3f2e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
  items.forEach((t, i) => { const x = gap + i * (w + gap); g += `<rect x="${x}" y="10" width="${w}" height="40" rx="9" fill="#cdeffd" stroke="${INK}" stroke-width="2.5"/>` + T(x + w / 2, 36, t, { size: 15, font: 'Cabin, sans-serif' }); });
  return svg(`0 0 ${W} 76`, g, `${n} items in a row with ${n + 1} gaps marked (between them and at both ends)`, `style="max-width:${Math.min(W, 440)}px"`);
}
// round table with n seats; labels optional
function roundTable(n, labels = [], { r = 78, label = '', colors = null } = {}) {
  const c = 120;
  let g = `<circle cx="${c}" cy="${c}" r="${r - 18}" fill="#c0392b" stroke="${INK}" stroke-width="3"/><circle cx="${c}" cy="${c}" r="${r - 40}" fill="#e05a47" stroke="${INK}" stroke-width="1.5" opacity=".7"/>`;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = c + r * Math.cos(a), y = c + r * Math.sin(a), t = labels[i] || '';
    g += `<circle cx="${(c + (r + 14) * Math.cos(a)).toFixed(1)}" cy="${(c + (r + 14) * Math.sin(a)).toFixed(1)}" r="17" fill="${t ? (colors ? colors[i] : C[i % C.length]) : '#fff'}" stroke="${INK}" stroke-width="2.5" ${t ? '' : 'stroke-dasharray="4 3"'}/>`;
    if (t) g += T(c + (r + 14) * Math.cos(a), c + (r + 14) * Math.sin(a) + 5, t, { size: 14, fill: '#fff' });
  }
  return svg('0 0 240 240', g, label || `A round table with ${n} seats${labels.length ? ': ' + labels.filter(Boolean).join(', ') : ''}`, 'style="max-width:220px"');
}
// dividers: stars and bars picture
function starsBars(n, cuts) {
  const w = 26, W = n * w + 40;
  let g = '';
  for (let i = 0; i < n; i++) g += `<circle cx="${20 + i * w + w / 2}" cy="34" r="10" fill="#e8b341" stroke="${INK}" stroke-width="2"/>`;
  cuts.forEach(k => { const x = 20 + k * w; g += `<line x1="${x}" y1="12" x2="${x}" y2="56" stroke="#d6453a" stroke-width="4" stroke-linecap="round"/>`; });
  return svg(`0 0 ${W} 66`, g, `${n} identical items in a row with ${cuts.length} dividers placed in gaps, splitting them into ${cuts.length + 1} groups`, `style="max-width:${Math.min(W, 420)}px"`);
}
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));

// ---------- t13 · Arrangements ----------
const t13 = {
  id: 'p6t13',
  title: 'Arrangements',
  intro: 'How many ways can 5 friends line up for a photo? When the <b>order matters</b>, fill the places one at a time and multiply. Then learn two clever tricks: <b>tie together</b> things that must stay side by side, and <b>use the gaps</b> for things that must stay apart.',
  skills: ['Order matters', 'Tie together', 'Use the gaps'],
  explore: {
    setup: 'Thiri is setting out <b>5 different things</b> in a row on a shelf of her family\'s lacquerware shop in Bagan: a bowl, a cup, a round box and <b>2</b> golden owls, one bigger than the other. Lucky owls come as a pair, so her mother wants the two owls <b>next to each other</b>.',
    steps: [
      { who: 'chloe', mood: 'think', text: 'First, with no rule at all: how many ways can 5 things stand in a row?' },
      { who: 'leo', mood: 'teach', text: 'Fill the places from left to right. The 1st place has <b>5</b> choices. Then 4 things are left for the 2nd place, 3 for the 3rd, 2 for the 4th and 1 for the last. Multiply: 5 × 4 × 3 × 2 × 1 = <b>120</b> ways.',
        art: () => slots(['5', '4', '3', '2', '1'], { caption: 'choices for each place: 5 × 4 × 3 × 2 × 1 = 120' }) },
      { who: 'arjun', text: 'Now the two owls must stay together. Hmm…' },
      { who: 'leo', mood: 'think', text: 'My two cousins! Tie them together with a ribbon and treat them as <b>one block</b>. Now there are only 4 things to arrange: the block and the 3 others. 4 × 3 × 2 × 1 = 24 ways.',
        art: () => slots(['O+O', 'A', 'B', 'C'], { label: 'Four boxes in a row: the two owls O and O tied together as one block, then A, B and C', colors: ['#ffd3cc', '#fff4d1', '#fff4d1', '#fff4d1'], caption: '4 things to arrange: 4 × 3 × 2 × 1 = 24' }) },
      { who: 'aisyah', mood: 'happy', text: 'But inside the block, the two owls can swap places: 2 ways. So the total is 24 × 2 = <b>48</b>.' },
      { who: 'weiming', mood: 'think', text: 'What if the shelf looks better with the owls <b>not</b> next to each other?' },
      { who: 'leo', mood: 'teach', text: 'Line up the 3 other things first: 3 × 2 × 1 = 6 ways. That leaves <b>4 gaps</b> (between them and at both ends). Put the 2 owls into 2 different gaps: 4 × 3 = 12 ways. Total 6 × 12 = <b>72</b>. Check: 48 + 72 = 120 ✓',
        art: () => gapsFig(['A', 'B', 'C']) },
    ],
  },
  keys: [
    { title: 'Fill the places', text: 'When order matters, count the choices for each place and multiply. 5 people in 5 places: 5 × 4 × 3 × 2 × 1 = 120.' },
    { title: 'Only some of the places', text: 'Choosing and ordering 3 out of 7: 7 × 6 × 5 = 210. Stop multiplying when the places run out.' },
    { title: 'Keep together: tie them', text: 'Treat the things that must stay together as one block, arrange, then multiply by the ways to arrange inside the block.' },
    { title: 'Keep apart: use the gaps', text: 'Arrange the other things first. Then put the ones that must be apart into different gaps (including the two ends).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>4</b> friends line up at Daw Lin\'s mohinga stall before school. In how many different orders can they stand?',
      template: '{0} ways', blanks: [{ answer: 24 }],
      hint: '4 choices for the front of the queue, then 3, then …',
      solution: ['4 × 3 × 2 × 1 = <b>24</b> ways'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The class needs a leader, a deputy leader and a secretary, chosen from <b>8</b> pupils. One pupil cannot hold two jobs. How many ways are there?',
      template: '{0} ways', blanks: [{ answer: 336 }],
      hint: 'Order matters here, because the three jobs are different. Fill the jobs one at a time.',
      solution: ['Leader: 8 choices; deputy leader: 7; secretary: 6.', '8 × 7 × 6 = <b>336</b> ways'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many 3-digit numbers can be made from the digits <b>1, 3, 5, 7</b> if no digit is used twice?',
      template: '{0} numbers', blanks: [{ answer: 24 }],
      hint: 'Hundreds digit: 4 choices. Tens digit: one fewer. Ones digit: one fewer again.',
      solution: ['4 × 3 × 2 = <b>24</b> numbers'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>6</b> pupils stand in a row for a class photo on the last day of school. Su Su and Sai Lin want to stand <b>next to each other</b>. How many arrangements are there?',
      template: '{0} arrangements', blanks: [{ answer: 240 }],
      hint: 'Tie Su Su and Sai Lin into one block. Now you are arranging 5 things. Don\'t forget they can swap.',
      solution: ['Block + 4 others = 5 things: 5 × 4 × 3 × 2 × 1 = 120', 'Inside the block: 2 ways', '120 × 2 = <b>240</b> arrangements'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>3</b> boys and <b>2</b> girls stand in a row to dance on the stage at Thingyan. The two girls must <b>not</b> stand next to each other. (In the picture, B is a boy.) How many arrangements are there?',
      art: gapsFig(['B', 'B', 'B']),
      template: '{0} arrangements', blanks: [{ answer: 72 }],
      hint: 'Arrange the 3 boys first. How many gaps are there for the girls?',
      solution: ['Boys: 3 × 2 × 1 = 6 ways', '3 boys make 4 gaps. The 2 girls go into 2 different gaps: 4 × 3 = 12 ways', '6 × 12 = <b>72</b> arrangements'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Using the digits <b>0, 2, 4, 6, 8</b> without repeating, how many <b>3-digit</b> numbers can be made?',
      template: '{0} numbers', blanks: [{ answer: 48 }],
      hint: 'A 3-digit number cannot start with 0. So how many choices are there for the hundreds digit?',
      solution: ['Hundreds digit: 4 choices (not 0)', 'Tens digit: 4 choices (0 is now allowed, but not the digit already used)', 'Ones digit: 3 choices', '4 × 4 × 3 = <b>48</b> numbers'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'At Thingyan in Mandalay, <b>7</b> decorated floats drive slowly along the road in a line. The float with the musicians must be <b>first or last</b>. How many orders are possible?',
      template: '{0} orders', blanks: [{ answer: 1440 }],
      hint: 'Place the musicians\' float first (2 choices). Then arrange the other 6.',
      solution: ['Musicians\' float: 2 choices (first or last)', 'Other 6 floats: 6 × 5 × 4 × 3 × 2 × 1 = 720', '2 × 720 = <b>1440</b> orders'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Uncle Ni Ni lives in Pyin Oo Lwin, a town known for its flowers. He has <b>3</b> different pots of orchids and <b>4</b> different pots of bougainvillea to put in a row along his veranda. No two orchid pots may be next to each other. How many arrangements are there?',
      template: '{0} arrangements', blanks: [{ answer: 1440 }],
      hint: 'Arrange the 4 bougainvillea first. That makes 5 gaps. Put the 3 orchids into 3 different gaps.',
      solution: ['Bougainvillea: 4 × 3 × 2 × 1 = 24', '4 pots make 5 gaps. Orchids into 3 of them, in order: 5 × 4 × 3 = 60', '24 × 60 = <b>1440</b> arrangements'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Using the digits <b>1, 2, 4, 5, 7, 8</b> without repeating, make 4-digit numbers. How many of them are <b>even</b> and <b>greater than 7000</b>?',
      template: '{0} numbers', blanks: [{ answer: 60 }],
      hint: 'The first digit must be 7 or 8. The last digit must be even (2, 4 or 8). Split into two cases, and don\'t use the same digit twice.',
      solution: ['Case 1: first digit 7. Last digit 2, 4 or 8: 3 choices. The middle two digits come from the 4 digits left: 4 × 3 = 12. Total 3 × 12 = 36.', 'Case 2: first digit 8. Last digit 2 or 4 (8 is already used): 2 choices. Middle: 4 × 3 = 12. Total 2 × 12 = 24.', '36 + 24 = <b>60</b> numbers'] },
  ],
  adult: '<b>What it builds:</b> counting in an organised way when order matters, by filling one place at a time and multiplying. This goes beyond primary school, but the skills behind it (careful listing and multiplication) are ones Grade 6 pupils already have.<br><b>Common mistakes:</b> forgetting to arrange the things <i>inside</i> a tied block; forgetting the two end gaps; allowing 0 as the first digit of a number.<br><b>Tip:</b> line up three different cups on the table and write down every order. Seeing that there are exactly 3 × 2 × 1 = 6 makes the multiplication rule easy to trust.',
};

// ---------- t14 · Choosing groups ----------
const t14 = {
  id: 'p6t14',
  title: 'Choosing Groups',
  intro: 'Picking a team of 3 is different from lining up 3 people: in a group, the <b>order does not matter</b>. Count the arrangements, then divide away the repeats.',
  skills: ['Order doesn\'t matter', 'Divide away repeats', 'Sharing with at least one each'],
  explore: {
    setup: 'It is the hot season in Yangon, and Uncle Kyaw sells <i>shwe yin aye</i>, a cold coconut-milk dessert, near Bogyoke Market. He has <b>5</b> things to put in: sago, jelly, sticky rice, green rice noodles and bread. A small bowl gets <b>2 different</b> ones. How many different bowls can he make?',
    steps: [
      { who: 'weiming', text: 'First thing: 5 choices. Second thing: 4 choices. So 5 × 4 = 20 bowls!' },
      { who: 'leo', mood: 'think', text: 'Careful. "Sago then jelly" and "jelly then sago" give the <b>same</b> bowl. In 5 × 4 = 20, every bowl was counted <b>twice</b>.' },
      { who: 'aisyah', text: 'So 20 ÷ 2 = <b>10</b> different bowls.',
        art: () => `<table class="tbl"><tbody><tr><td><b>with sago</b></td><td>jelly · sticky rice · noodles · bread</td><td>4</td></tr><tr><td><b>with jelly</b></td><td>sticky rice · noodles · bread</td><td>3</td></tr><tr><td><b>with sticky rice</b></td><td>noodles · bread</td><td>2</td></tr><tr><td><b>with noodles</b></td><td>bread</td><td>1</td></tr><tr><td></td><td style="text-align:right"><b>total</b></td><td class="hl">10</td></tr></tbody></table>` },
      { who: 'leo', mood: 'teach', text: 'For a big bowl with <b>3</b> different things: 5 × 4 × 3 = 60 ordered picks. But each set of 3 can be ordered in 3 × 2 × 1 = 6 ways, so 60 ÷ 6 = <b>10</b> bowls.' },
      { who: 'chloe', mood: 'think', text: 'Interesting: choosing 3 to put in is the same as choosing 2 to leave out. That\'s why both answers are 10!' },
      { who: 'arjun', mood: 'happy', text: 'Rule: <b>choose k from n</b> = (n × (n − 1) × … , k numbers) ÷ (k × … × 2 × 1).' },
    ],
  },
  keys: [
    { title: 'Order matters or not?', text: 'Lining up, jobs with different names, or digits in a number: order matters. A team, a handful, what goes into a bowl, or a handshake: it does not.' },
    { title: 'Divide away the repeats', text: 'Choose k from n = (n × (n − 1) × … with k numbers) ÷ (k × (k − 1) × … × 1). Choose 3 from 8 = 8 × 7 × 6 ÷ 6 = 56.' },
    { title: 'Choose or leave out', text: 'Choosing k to take is the same as choosing the rest to leave: choose 8 from 10 = choose 2 from 10 = 45.' },
    { title: 'At least one each', text: 'To share 12 identical jaggery lumps among 3 children, each getting at least 1: line up the lumps and place 2 dividers in the 11 gaps: choose 2 from 11 = 55.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Before the school football league begins, the <b>6</b> team captains meet and every pair shakes hands once. How many handshakes are there?',
      template: '{0} handshakes', blanks: [{ answer: 15 }],
      hint: 'Each handshake is a pair. 6 × 5 counts each pair twice.',
      solution: ['6 × 5 = 30 ordered pairs', 'Each handshake is counted twice: 30 ÷ 2 = <b>15</b>'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which of these situations are about <b>choosing a group</b>, where the order does <b>not</b> matter? Choose all that apply.',
      options: ['Picking 3 pupils for the quiz team', 'Giving out gold, silver and bronze medals', 'Choosing 2 different snacks to go with tea', 'Making a 4-digit code for a bicycle lock', 'Choosing 5 books to borrow'], answer: [0, 2, 4],
      hint: 'Ask: if I swap two of the chosen things, do I get something different?',
      solution: ['A quiz team, 2 snacks and 5 books: swapping changes nothing, so order does not matter ✓', 'Medals and a lock code: swapping gives a different result, so order matters ✗'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Daw Mya picks <b>3</b> pupils from <b>7</b> volunteers to fill the school\'s clay water pots each morning. How many different groups can she pick?',
      template: '{0} groups', blanks: [{ answer: 35 }],
      hint: '7 × 6 × 5 ordered picks, then divide by the 3 × 2 × 1 orders of each group.',
      solution: ['7 × 6 × 5 = 210', 'Each group is counted 3 × 2 × 1 = 6 times', '210 ÷ 6 = <b>35</b> groups'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Sports teachers in Hakha plan a volleyball league. Each of the <b>8</b> school teams plays every other team <b>once</b>. How many matches are there?',
      template: '{0} matches', blanks: [{ answer: 28 }],
      hint: 'A match is a pair of teams.',
      solution: ['Choose 2 from 8: 8 × 7 ÷ 2 = <b>28</b> matches'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>10</b> points are marked on a circle. How many different triangles can be drawn using three of the points as corners?',
      template: '{0} triangles', blanks: [{ answer: 120 }],
      hint: 'No three points on a circle lie in a straight line, so every choice of 3 points makes a triangle.',
      solution: ['Choose 3 from 10: 10 × 9 × 8 ÷ (3 × 2 × 1)', '= 720 ÷ 6 = <b>120</b> triangles'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A rice-and-curry shop in Pyay has <b>6</b> vegetable dishes and <b>4</b> meat or fish curries. A plate of rice comes with <b>2</b> different vegetables and <b>1</b> curry. How many different plates are possible?',
      template: '{0} plates', blanks: [{ answer: 60 }],
      hint: 'Count the vegetable choices and the curry choices separately, then multiply.',
      solution: ['2 vegetables from 6: 6 × 5 ÷ 2 = 15', '1 curry from 4: 4', '15 × 4 = <b>60</b> plates'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'At Thingyan, Grandma Mya shares <b>15</b> identical <i>mont lone yay paw</i> (rice balls with jaggery inside) among her <b>3</b> grandchildren. Each child gets <b>at least one</b>. In how many different ways can she share them?',
      art: starsBars(15, [4, 10]),
      template: '{0} ways', blanks: [{ answer: 91 }],
      hint: 'Line up the 15 rice balls. There are 14 gaps between them. Two dividers split them into 3 groups. Choose 2 of the 14 gaps.',
      solution: ['15 rice balls in a row have 14 gaps between them.', 'Choosing 2 gaps for dividers gives 3 non-empty groups (first child, second, third).', 'Choose 2 from 14 = 14 × 13 ÷ 2 = <b>91</b> ways'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For Thadingyut, the festival of lights, a school buys a box of <b>20</b> small electric lanterns, but <b>5</b> of them do not light up. Teacher Khin Khin picks <b>3</b> lanterns from the box. In how many ways can she pick <b>at least one</b> that does not light up?',
      template: '{0} ways', blanks: [{ answer: 685 }],
      hint: 'It is easier to count the opposite: all ways to pick 3, minus the ways where <b>all 3</b> light up.',
      solution: ['All ways: choose 3 from 20 = 20 × 19 × 18 ÷ 6 = 1140', 'All 3 light up: choose 3 from the 15 good ones = 15 × 14 × 13 ÷ 6 = 455', 'At least one does not light up: 1140 − 455 = <b>685</b> ways'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Zaw Zaw is helping his grandfather weave <b>10</b> identical bamboo baskets for the market. They want to finish them in <b>7</b> days, making at least <b>1</b> basket every day. In how many different ways can they plan it?',
      template: '{0} ways', blanks: [{ answer: 84 }],
      hint: 'Line up the 10 baskets. Place 6 dividers in the 9 gaps to split them into 7 days.',
      solution: ['10 baskets in a row: 9 gaps', '6 dividers make 7 non-empty days: choose 6 from 9', 'Choose 6 from 9 = choose 3 from 9 = 9 × 8 × 7 ÷ 6 = <b>84</b> ways'] },
  ],
  adult: '<b>What it builds:</b> telling a group from a line-up, and dividing away the repeats when order does not matter. This goes beyond primary school; it grows out of careful listing.<br><b>Common mistakes:</b> forgetting to divide (treating a group as ordered); dividing when order <i>does</i> matter; in "at least one" problems, adding many cases instead of subtracting the opposite.<br><b>Tip:</b> put out five vegetables from the kitchen and ask which two could go into a soup. For each pair ask, "If I swap them, is it a different soup?" For questions g and i, use peanuts in a row and two chopsticks as the dividers.',
};

// ---------- L2 · Reunion dinner seats ----------
const L2 = {
  id: 'p6L2',
  title: 'Seats at the Reunion Dinner',
  intro: 'On the eve of Chinese New Year, Min Thu\'s classmate Kyaw Kyaw and his family sit down to their reunion dinner at a <b>round</b> table. They are a Sino-Myanmar family in Yangon\'s Chinatown, and everyone comes home for it. A round table has no "first" seat, so seating plans that are just turned round count as the <b>same</b>.',
  skills: ['Round tables', 'Fix one person', 'Together and apart around a circle'],
  img: { src: 'img/p6/p6L2.webp', alt: 'Kyaw Kyaw’s family sit round a round table for their reunion dinner in Yangon’s Chinatown' },
  explore: {
    setup: 'Red lanterns hang over the street, and <b>6</b> members of Kyaw Kyaw\'s family sit at a round table for the reunion dinner. Two plans are the <b>same</b> if one is just the other turned round. How many different seating plans are there?',
    art: () => roundTable(6, ['A', 'B', 'C', 'D', 'E', 'F']),
    steps: [
      { who: 'weiming', mood: 'think', text: 'In a row, 6 people can sit in 6 × 5 × 4 × 3 × 2 × 1 = 720 ways. Is it the same round a table?' },
      { who: 'leo', mood: 'teach', text: 'Turn the whole table one seat. Everyone moves, but each person has the same neighbours, so it is the same plan. Each plan appears in <b>6</b> turned positions, so 720 ÷ 6 = <b>120</b>.' },
      { who: 'aisyah', text: 'Another way: Grandma Mya always sits down first. Wherever she sits, all seats look the same then, so fix her seat. The other 5 fill the remaining seats in a line: 5 × 4 × 3 × 2 × 1 = <b>120</b>.',
        art: () => roundTable(6, ['Mya', '', '', '', '', ''], { label: 'A round table with 6 seats; Grandma\'s seat at the top is fixed and the other 5 seats are empty' }) },
      { who: 'chloe', mood: 'think', text: 'What if Kyaw Kyaw must sit next to his little cousin, to help her reach the fish?' },
      { who: 'leo', mood: 'happy', text: 'Tie them together into one block! Now there are 5 "things" round the table: (5 − 1) × … = 4 × 3 × 2 × 1 = 24 plans, and the two can swap: 24 × 2 = <b>48</b>.' },
      { who: 'arjun', text: 'And if they must <b>not</b> sit together: 120 − 48 = <b>72</b>.' },
    ],
  },
  keys: [
    { title: 'Fix one person', text: 'Round a table, turning doesn\'t make a new plan. Fix one person\'s seat, then arrange the others in a line: n people → (n − 1) × (n − 2) × … × 1.' },
    { title: 'Or divide', text: 'Count as if in a row, then divide by n (the number of ways to turn the table): 6 people → 720 ÷ 6 = 120.' },
    { title: 'Together', text: 'Tie the pair into one block, seat the blocks round the table, then multiply by 2 for the swap.' },
    { title: 'Apart', text: 'Use the opposite: all plans minus the plans where they are together.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>4</b> friends sit round a low, round table at U Kumar\'s tea shop. How many different seating plans are there? (Turning the table doesn\'t make a new plan.)',
      art: roundTable(4),
      template: '{0} plans', blanks: [{ answer: 6 }],
      hint: 'Fix one friend\'s seat, then arrange the other 3.',
      solution: ['Fix one friend. The other 3: 3 × 2 × 1 = <b>6</b> plans'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'On a cool-season night in the hills near Kalaw, <b>5</b> friends sit in a circle round a fire, roasting sweet potatoes. How many different circle arrangements are there?',
      template: '{0} arrangements', blanks: [{ answer: 24 }],
      hint: 'Fix one friend, then arrange the other 4.',
      solution: ['4 × 3 × 2 × 1 = <b>24</b> arrangements'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>5</b> people can sit in a row in 120 ways. Round a table with 5 seats, each different plan appears in how many turned positions?',
      template: '{0} positions', blanks: [{ answer: 5 }],
      hint: 'How many ways can a 5-seat table be turned (including not turning it)?',
      solution: ['The table can be turned to 5 positions.', 'So 120 ÷ <b>5</b> = 24 plans.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'More cousins arrive! Now <b>7</b> members of a family sit at a round table for the reunion dinner. How many seating plans are there?',
      template: '{0} plans', blanks: [{ answer: 720 }],
      hint: 'Fix one person, arrange 6.',
      solution: ['6 × 5 × 4 × 3 × 2 × 1 = <b>720</b> plans'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>6</b> friends sit in a circle to share a big plate of tea-leaf salad. Two of them, Aung Aung (A) and Su Su (S), must sit <b>next to each other</b>, because they share one pot of tea. How many plans are there?',
      art: roundTable(6, ['A', 'S', '', '', '', '']),
      template: '{0} plans', blanks: [{ answer: 48 }],
      hint: 'Tie A and S into a block. Now 5 things sit round the table. Then the two can swap.',
      solution: ['5 things round a table: fix one, arrange 4: 4 × 3 × 2 × 1 = 24', 'A and S can swap: × 2', '24 × 2 = <b>48</b> plans'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In the same circle of <b>6</b> friends, how many plans have Aung Aung (A) and Su Su (S) <b>not</b> sitting next to each other?',
      template: '{0} plans', blanks: [{ answer: 72 }],
      hint: 'All plans minus plans with A and S together.',
      solution: ['All plans: 5 × 4 × 3 × 2 × 1 = 120', 'Together: 48', 'Apart: 120 − 48 = <b>72</b> plans'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Grandpa must sit facing the door at a round table for <b>6</b>, so his seat is fixed. Now the seats are <b>different</b> (turning the table changes who faces the door). How many plans are there for the other 5?',
      template: '{0} plans', blanks: [{ answer: 120 }],
      hint: 'With Grandpa\'s seat fixed, the other 5 seats are like places in a line.',
      solution: ['5 × 4 × 3 × 2 × 1 = <b>120</b> plans'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> boys and <b>3</b> girls sit in a circle to sing so that boys and girls <b>alternate</b> (no two boys and no two girls side by side). How many plans are there?',
      art: roundTable(6, ['B', 'G', 'B', 'G', 'B', 'G'], { colors: ['#3f7fb0', '#cf3f2e', '#3f7fb0', '#cf3f2e', '#3f7fb0', '#cf3f2e'], label: 'A round table with 6 seats: boys and girls alternate' }),
      template: '{0} plans', blanks: [{ answer: 12 }],
      hint: 'Seat the boys in the circle first (fix one boy). Then the girls fill the 3 seats between the boys.',
      solution: ['Boys in the circle: fix one, arrange 2: 2 × 1 = 2', 'The 3 seats between boys are now fixed places: girls 3 × 2 × 1 = 6', '2 × 6 = <b>12</b> plans'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kyaw Kyaw and his cousins thread <b>6</b> beads of different colours into a <b>bracelet</b> for Grandma Mya. A bracelet can be turned round <b>and flipped over</b>, so a plan and its mirror image count as the same. How many different bracelets are there?',
      template: '{0} bracelets', blanks: [{ answer: 60 }],
      hint: 'First count as a round table (turning only). Then each bracelet has been counted twice, once for each side.',
      solution: ['Turning only: fix one bead, arrange 5: 120', 'Flipping over pairs each plan with its mirror image (they are always different for 6 different beads).', '120 ÷ 2 = <b>60</b> bracelets'] },
  ],
  adult: '<b>What it builds:</b> seeing when two plans are really the same, and using that to count places round a circle. This goes beyond primary school. The reunion dinner is a Chinese New Year custom of Sino-Myanmar families, but the idea fits any family that eats round a low, round table.<br><b>Common mistakes:</b> using the row count (n × (n − 1) × …) for a round table; forgetting that a fixed special seat (facing the door) makes the seats different again; forgetting the × 2 for a tied pair.<br><b>Tip:</b> put 4 different cups round a plate and find the 6 plans by moving them. Then turn the plate, to show that turning does not make a new plan.',
};

export default { p6t13: t13, p6t14: t14, p6L2: L2 };
