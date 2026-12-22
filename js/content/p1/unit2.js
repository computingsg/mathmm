// P1 Unit 2 · Sense of Size — original content, Myanmar context.
// Topics: comparing length, comparing mass (balances and swapping), comparing speed;
// Maths Stories: weighing a baby elephant (swap for equal things), planning time (do things at the same time).
import { svg, T, INK } from './draw.js';
import { balance } from '../p2/unit2.js';

// bars on squared paper; rows: [{ name, len, from = 0, color }]
export function rods(rows, { n = 12, label = '', s = 24 } = {}) {
  const nameW = 84, W = nameW + n * s + 16, H = rows.length * 34 + 16;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 6}" stroke="#d6dde8" stroke-width="1"/>`;
  rows.forEach((r, k) => {
    const y = 12 + k * 34, from = r.from || 0;
    g += T(nameW - 8, y + 16, r.name, { size: 12, anchor: 'end' });
    g += `<rect x="${nameW + from * s}" y="${y + 3}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#cf3f2e', '#3f7fb0', '#5b8f3a', '#c98a1b'][k % 4]}" stroke="${INK}" stroke-width="1.6"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'bars on squared paper', `style="max-width:${Math.min(W, 440)}px"`);
}
// tasks on a time line; rows: [{ name, from, len, color }]
export function timeline(rows, { n = 10, label = '', s = 30, unit = 'min' } = {}) {
  const nameW = 96, W = nameW + n * s + 20, H = rows.length * 30 + 40;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 22}" stroke="#d6dde8" stroke-width="1"/>` + T(nameW + i * s, H - 6, i, { size: 11 });
  g += T(nameW - 8, H - 6, unit, { size: 11, anchor: 'end' });
  rows.forEach((r, k) => {
    const y = 10 + k * 30;
    g += T(nameW - 8, y + 15, r.name, { size: 11, anchor: 'end' });
    g += `<rect x="${nameW + r.from * s}" y="${y + 2}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#cf3f2e', '#3f7fb0', '#5b8f3a', '#c98a1b', '#7a3f7d'][k % 5]}" stroke="${INK}" stroke-width="1.4"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'time line', `style="max-width:${Math.min(W, 460)}px"`);
}

// two rafts in water sinking to the same red line: left carries a big animal, right carries n sacks
function rafts(n, { label = '', animal = 'elephant' } = {}) {
  const water = (x) => `<rect x="${x}" y="78" width="150" height="40" fill="#bfe6ff"/>`;
  const raft = (x) => `<rect x="${x + 20}" y="70" width="110" height="14" rx="3" fill="#c98b4a" stroke="${INK}" stroke-width="1.6"/><line x1="${x + 6}" y1="82" x2="${x + 144}" y2="82" stroke="#ff3b30" stroke-width="2" stroke-dasharray="6 4"/>`;
  let g = water(6) + water(176) + raft(6) + raft(176);
  g += `<ellipse cx="81" cy="48" rx="40" ry="22" fill="#9aa6ba" stroke="${INK}" stroke-width="1.6"/><circle cx="118" cy="40" r="13" fill="#9aa6ba" stroke="${INK}" stroke-width="1.6"/><path d="M128 44 q10 12 2 22" fill="none" stroke="${INK}" stroke-width="3"/><rect x="58" y="62" width="8" height="10" fill="#9aa6ba" stroke="${INK}"/><rect x="96" y="62" width="8" height="10" fill="#9aa6ba" stroke="${INK}"/>`;
  for (let i = 0; i < n; i++) {
    const x = 200 + (i % 5) * 20, y = 54 - Math.floor(i / 5) * 15;
    g += `<rect x="${x}" y="${y}" width="18" height="14" rx="4" fill="#d9c49a" stroke="${INK}" stroke-width="1.2"/>`;
  }
  g += T(81, 112, animal, { size: 12 }) + T(251, 112, `${n} sacks`, { size: 12 });
  return svg('0 0 332 122', g, label || `Two rafts sinking to the same red line: one carries the ${animal}, the other ${n} sacks`, 'style="max-width:360px"');
}

const IT = {
  mango: { c: '#ffd84a', t: 'Ma' }, pine: { c: '#c98a1b', t: 'Pi' }, durian: { c: '#9cc95a', t: 'Du' }, orange: { c: '#ff9a4a', t: 'Or' },
};
const many = (k, n) => Array(n).fill(IT[k]);

// ---------- t04 · Longer or shorter ----------
const t04 = {
  id: 'p1t04',
  title: 'Longer or Shorter?',
  intro: 'To compare lengths fairly, line things up at <b>one end</b> and see which one sticks out further at the other end. If you can\'t line them up, count how many <b>squares</b>, <b>seeds</b> or <b>hand-spans</b> long each one is. More of the same unit means longer.',
  skills: ['Line up one end', 'Count squares', 'Taller than, shorter than'],
  explore: {
    setup: 'The windy cool season has come, and Min Thu, Nang Kham and Saw Htoo are making kites. Each has cut a thin strip of bamboo for the frame, and each says, "Mine is the <b>longest</b>!" They all hold their strips up high. How can they find out fairly, without quarrelling?',
    art: () => rods([{ name: 'Min Thu', len: 8 }, { name: 'Nang Kham', len: 10 }, { name: 'Saw Htoo', len: 7 }], { n: 11, label: 'Three bamboo strips on squared paper, lined up at the left: Min Thu 8 squares, Nang Kham 10 squares, Saw Htoo 7 squares' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Mine looks longest when I hold it up high!' },
      { who: 'leo', mood: 'teach', text: 'Holding it higher doesn\'t make it longer! Put all three on the floor and <b>line up the left ends</b>.' },
      { who: 'aisyah', text: 'Now look at the right ends. Mine sticks out the furthest, so mine is the <b>longest</b>.' },
      { who: 'leo', mood: 'teach', text: 'On squared paper we can also count: Nang Kham 10 squares, Min Thu 8, Saw Htoo 7.' },
      { who: 'weiming', mood: 'happy', text: 'So Nang Kham\'s is 2 squares longer than mine, and Saw Htoo\'s is the <b>shortest</b>.' },
    ],
  },
  keys: [
    { title: 'Line up', text: 'Put one end of each thing at the same starting line.' },
    { title: 'Look at the other end', text: 'The one that reaches furthest is the longest.' },
    { title: 'Count units', text: 'Squares, seeds or hand-spans: more units means longer.' },
    { title: 'Chain clues', text: 'If A is longer than B and B is longer than C, then A is longer than C.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Thiri lays three hair ribbons on squared paper. Which ribbon is the <b>shortest</b>?',
      art: rods([{ name: 'red', len: 6 }, { name: 'blue', len: 9 }, { name: 'green', len: 4 }], { n: 10, label: 'Three ribbons lined up at the left: red 6 squares, blue 9 squares, green 4 squares' }),
      options: ['red', 'blue', 'green'], answer: 2, hint: 'They are lined up at the left. Look at the right ends.', solution: ['Green is only 4 squares long.', 'The <b>green</b> ribbon is the shortest.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many squares <b>longer</b> is the blue ribbon than the red ribbon?',
      art: rods([{ name: 'red', len: 6 }, { name: 'blue', len: 9 }], { n: 10, label: 'Red ribbon 6 squares, blue ribbon 9 squares' }),
      template: '{0} squares', blanks: [{ answer: 3 }], hint: 'Count both, then subtract.', solution: ['Blue is 9 squares, red is 6 squares.', '9 − 6 = <b>3</b> squares longer.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Saw Htoo is taller than Min Thu. Min Thu is taller than Thiri. Who is the <b>tallest</b>?',
      options: ['Saw Htoo', 'Min Thu', 'Thiri'], answer: 0, hint: 'Line them up in your head from tallest to shortest.', solution: ['Saw Htoo > Min Thu > Thiri.', '<b>Saw Htoo</b> is the tallest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Nang Kham lays tamarind seeds in a line to measure her things. Her pencil is <b>9</b> seeds long. Her eraser is <b>2</b> seeds long. How many seeds <b>longer</b> is the pencil?',
      template: '{0} seeds', blanks: [{ answer: 7 }], hint: '9 take away 2.', solution: ['9 − 2 = <b>7</b> seeds longer.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Nang Kham is shorter than Thiri. Thiri is shorter than Saw Htoo. Min Thu is taller than Saw Htoo. Who is the <b>shortest</b>?',
      options: ['Nang Kham', 'Thiri', 'Saw Htoo', 'Min Thu'], answer: 0, hint: 'Put them in order: Min Thu > Saw Htoo > Thiri > ?', solution: ['From tallest: Min Thu, Saw Htoo, Thiri, Nang Kham.', '<b>Nang Kham</b> is the shortest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The friends made a long skipping rope from rubber bands. They fold it in <b>half</b>. Folded, it is <b>8</b> hand-spans long. How long is it when it is opened out?',
      template: '{0} hand-spans', blanks: [{ answer: 16 }], hint: 'Folded in half means two equal parts lie on top of each other.', solution: ['Each half is 8 hand-spans.', '8 + 8 = <b>16</b> hand-spans.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'A hand-span (<i>htwa</i>) goes from the tip of your thumb to the tip of your middle finger. Thiri measures the teacher\'s desk: <b>10</b> hand-spans. Min Thu measures the same desk: <b>8</b> hand-spans. Whose hand-span is <b>longer</b>?',
      options: ['Thiri\'s', 'Min Thu\'s', 'They are the same'], answer: 1, hint: 'Bigger steps need fewer steps to cross the same distance.', solution: ['The desk is the same length for both of them.', 'Min Thu needs fewer spans, so each of his spans is longer: <b>Min Thu\'s</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Three kites have long tails. The red tail is <b>3</b> hand-spans longer than the blue tail. The blue tail is <b>2</b> hand-spans longer than the green tail. The green tail is <b>4</b> hand-spans long. How long is the red tail?',
      template: '{0} hand-spans', blanks: [{ answer: 9 }], hint: 'Start with green, then work out blue, then red.', solution: ['Blue = 4 + 2 = 6 hand-spans.', 'Red = 6 + 3 = <b>9</b> hand-spans.'] },
  ],
  adult: '<b>What it builds:</b> comparing lengths fairly, first side by side and then by counting equal units. Putting clues in order (c, e, h) is extra reasoning practice.<br><b>Common mistakes:</b> comparing without lining up the ends; thinking a bigger number of hand-spans always means a longer object, even when different people measure.<br><b>Tip:</b> measure the sleeping mat or the low table in <i>htwa</i> (hand-spans) and <i>taung</i> (elbow to fingertip). Let your child measure, then you, and talk about why the numbers differ.',
};

// ---------- t05 · Heavier or lighter ----------
const t05 = {
  id: 'p1t05',
  title: 'Heavier or Lighter?',
  intro: 'On a balance, the <b>heavier</b> side goes <b>down</b> and the lighter side goes up. When the two sides are <b>level</b>, they weigh the same. Then you can <b>swap</b> one side for the other: if 1 pineapple balances 3 mangoes, a pineapple can be swapped for 3 mangoes.',
  skills: ['Heavier side goes down', 'Level means equal', 'Swap equal things'],
  explore: {
    setup: 'Nang Kham is visiting Saw Htoo in Hpa-An, where the market is full of fruit. A seller plays with her balance: <b>1 pineapple</b> balances <b>3 mangoes</b>. Then <b>1 durian</b> balances <b>2 pineapples</b>. How many mangoes would balance the durian?',
    art: () => balance([IT.pine], many('mango', 3), { label: 'A level balance: 1 pineapple on the left, 3 mangoes on the right' }) + balance([IT.durian], many('pine', 2), { label: 'A level balance: 1 durian on the left, 2 pineapples on the right' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no mangoes next to the durian. How can I tell?' },
      { who: 'leo', mood: 'teach', text: 'The durian balances 2 pineapples. And each pineapple can be <b>swapped</b> for 3 mangoes.' },
      { who: 'chloe', text: 'So swap both pineapples: 3 mangoes + 3 mangoes = <b>6 mangoes</b>.' },
      { who: 'leo', mood: 'teach', text: 'Yes! 1 durian balances <b>6 mangoes</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'So I can weigh a durian with mangoes. And nobody has to hold the prickly one for long!' },
    ],
  },
  keys: [
    { title: 'Goes down', text: 'The heavier side of a balance or seesaw goes down.' },
    { title: 'Level', text: 'Level means both sides weigh the same.' },
    { title: 'Swap', text: 'Things that balance can be swapped for each other.' },
    { title: 'Size can trick you', text: 'A big bag of puffed rice can be lighter than a small stone.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is <b>heavier</b>?',
      art: balance([IT.pine], [IT.mango], { tilt: 1, label: 'A balance tipped down on the left: a pineapple on the left, a mango on the right' }),
      options: ['the pineapple', 'the mango'], answer: 0, hint: 'Which side goes down?', solution: ['The pineapple side is lower.', 'The <b>pineapple</b> is heavier.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>1</b> pineapple balances <b>3</b> mangoes. How many mangoes balance <b>2</b> pineapples?',
      template: '{0} mangoes', blanks: [{ answer: 6 }], hint: 'Swap each pineapple for 3 mangoes.', solution: ['2 pineapples = 3 + 3 mangoes.', 'That is <b>6</b> mangoes.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'At the market, things are weighed in <b>viss</b>. Which is heavier: a bag holding <b>1 viss</b> of fluffy kapok for pillows or a bag holding <b>1 viss</b> of iron nails?',
      options: ['the kapok', 'the iron nails', 'They weigh the same'], answer: 2, hint: 'Read the numbers, not the pictures in your head!', solution: ['Both bags hold 1 viss.', 'They <b>weigh the same</b>, even though the kapok bag is much bigger.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>2</b> mangoes balance <b>4</b> oranges. How many oranges balance <b>3</b> mangoes?',
      art: balance(many('mango', 2), many('orange', 4), { label: 'A level balance: 2 mangoes on the left, 4 oranges on the right' }),
      template: '{0} oranges', blanks: [{ answer: 6 }], hint: 'First find how many oranges balance 1 mango.', solution: ['2 mangoes = 4 oranges, so 1 mango = 2 oranges.', '3 mangoes = 2 + 2 + 2 = <b>6</b> oranges.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Three Shan bags are packed for school. The red bag is heavier than the blue bag. The green bag is heavier than the red bag. Which bag is the <b>lightest</b>?',
      options: ['red', 'blue', 'green'], answer: 1, hint: 'Order them: green > red > ?', solution: ['Green is heavier than red, and red is heavier than blue.', 'The <b>blue</b> bag is the lightest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>3</b> oranges balance <b>1</b> pomelo. <b>2</b> pomelos balance <b>1</b> watermelon. How many oranges balance <b>1</b> watermelon?',
      template: '{0} oranges', blanks: [{ answer: 6 }], hint: 'Swap each pomelo for 3 oranges.', solution: ['1 watermelon = 2 pomelos.', 'Each pomelo = 3 oranges, so 1 watermelon = 3 + 3 = <b>6</b> oranges.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Here is a bigger pineapple. The pineapple and <b>2</b> mangoes balance <b>6</b> mangoes. How many mangoes does the pineapple balance?',
      art: balance([IT.pine, IT.mango, IT.mango], many('mango', 6), { label: 'A level balance: a pineapple and 2 mangoes on the left, 6 mangoes on the right' }),
      template: '{0} mangoes', blanks: [{ answer: 4 }], hint: 'Take 2 mangoes off both sides. It stays level.', solution: ['Take 2 mangoes off each side: it is still level.', 'Left: the pineapple. Right: 6 − 2 = <b>4</b> mangoes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>1</b> durian balances <b>2</b> pineapples. <b>1</b> pineapple balances <b>3</b> mangoes. Thiri puts <b>1</b> durian and <b>1</b> pineapple on one side. How many mangoes balance them?',
      template: '{0} mangoes', blanks: [{ answer: 9 }], hint: 'Change everything into mangoes.', solution: ['1 durian = 2 pineapples = 6 mangoes.', '1 durian + 1 pineapple = 6 + 3 = <b>9</b> mangoes.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'At the tea shop, a cup and a spoon together weigh the same as a plate. A spoon weighs the same as <b>2</b> forks. Which is <b>heavier</b>: the plate or the cup?',
      options: ['the plate', 'the cup', 'They weigh the same'], answer: 0, hint: 'The plate balances the cup and something else.', solution: ['Plate = cup + spoon.', 'The spoon weighs something, so the <b>plate</b> is heavier than the cup.'] },
  ],
  adult: '<b>What it builds:</b> reading a balance, and swapping things of equal weight, which is an early taste of algebra.<br><b>Common mistakes:</b> thinking bigger things are always heavier; forgetting to change every item to the same kind when swapping.<br><b>Tip:</b> hang two plastic bags from the ends of a clothes hanger to make a balance. Compare onions, limes and spoons. At the market, let your child watch the scale and say which side is heavier.',
};

// ---------- t06 · Faster or slower ----------
const t06 = {
  id: 'p1t06',
  title: 'Faster or Slower?',
  intro: 'Two ways to tell who is faster. If two people go the <b>same distance</b>, the one who takes <b>less time</b> is faster. If two people move for the <b>same time</b>, the one who goes <b>further</b> is faster.',
  skills: ['Same distance: less time wins', 'Same time: further wins', 'Making a fair comparison'],
  explore: {
    setup: 'On school sports day, Saw Htoo and Min Thu both run <b>50 m</b>. Saw Htoo takes <b>10 seconds</b>. Min Thu takes <b>12 seconds</b>. Who is faster? Then Thiri and Nang Kham each cycle round the field for <b>5 minutes</b>: Thiri goes <b>3</b> laps and Nang Kham goes <b>4</b> laps. Who is faster?',
    art: () => rods([{ name: 'Saw Htoo', len: 10 }, { name: 'Min Thu', len: 12 }], { n: 12, label: 'Time bars for a 50 m race: Saw Htoo 10 seconds, Min Thu 12 seconds' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'My number is bigger, 12. Doesn\'t that mean I won?' },
      { who: 'leo', mood: 'teach', text: 'You both ran the <b>same distance</b>. The one who needs <b>less time</b> gets there first.' },
      { who: 'arjun', text: '10 seconds is less than 12 seconds, so I am <b>faster</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now the bikes. Thiri and Nang Kham rode for the <b>same time</b>. The one who goes <b>further</b> is faster.' },
      { who: 'aisyah', mood: 'happy', text: '4 laps is more than 3 laps, so I am faster on the bike!' },
    ],
  },
  keys: [
    { title: 'Same distance', text: 'Less time means faster.' },
    { title: 'Same time', text: 'More distance means faster.' },
    { title: 'Big number trap', text: 'A bigger time is slower; a bigger distance is faster.' },
    { title: 'Be fair', text: 'Only compare when either the distance or the time is the same.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Thiri and Nang Kham both walk from the boat jetty to the five-day market. Thiri takes <b>4</b> minutes. Nang Kham stops to greet an auntie and takes <b>6</b> minutes. Who gets there faster?',
      options: ['Thiri', 'Nang Kham'], answer: 0, hint: 'Same distance: less time is faster.', solution: ['4 minutes is less than 6 minutes.', '<b>Thiri</b> is faster.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In <b>1 minute</b>, a snail crawls <b>2</b> squares and a star tortoise walks <b>6</b> squares. Which is faster?',
      art: rods([{ name: 'snail', len: 2 }, { name: 'tortoise', len: 6 }], { n: 7, label: 'Distance in 1 minute: snail 2 squares, tortoise 6 squares' }),
      options: ['the snail', 'the tortoise'], answer: 1, hint: 'Same time: who goes further?', solution: ['Both move for 1 minute.', 'The <b>tortoise</b> goes further, so it is faster.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Saw Htoo runs from the school gate to the big rain tree and back in <b>30</b> seconds. Min Thu does it in <b>27</b> seconds. How many seconds <b>faster</b> is Min Thu?',
      template: '{0} seconds', blanks: [{ answer: 3 }], hint: '30 − 27.', solution: ['30 − 27 = <b>3</b> seconds faster.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'It is the sports day final! Four friends run 50 m. Times: Saw Htoo <b>11 s</b>, Thiri <b>9 s</b>, Min Thu <b>12 s</b>, Nang Kham <b>10 s</b>. Who comes in <b>second</b>?',
      options: ['Saw Htoo', 'Thiri', 'Min Thu', 'Nang Kham'], answer: 3, hint: 'Order the times from smallest to biggest.', solution: ['Thiri 9 s, Nang Kham 10 s, Saw Htoo 11 s, Min Thu 12 s.', '<b>Nang Kham</b> comes second.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Shwe Zee the owl hops <b>3</b> squares every minute. How many squares does he hop in <b>4</b> minutes?',
      template: '{0} squares', blanks: [{ answer: 12 }], hint: 'Add 3 four times.', solution: ['3 + 3 + 3 + 3 = <b>12</b> squares.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Going from Min Thu\'s house to Bogyoke Market takes <b>40</b> minutes on foot and <b>10</b> minutes by bus. Which is faster?',
      options: ['walking', 'the bus'], answer: 1, hint: 'Same trip: less time is faster.', solution: ['The trip is the same.', 'The <b>bus</b> takes less time, so it is faster.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'On Inle Lake, Thiri\'s boat goes <b>2</b> times round a floating garden in <b>4</b> minutes. Saw Htoo\'s boat goes <b>3</b> times round it in <b>9</b> minutes. Whose boat is faster?',
      options: ['Thiri\'s', 'Saw Htoo\'s', 'They are just as fast'], answer: 0, hint: 'How long does each boat take to go round <b>once</b>?', solution: ['Thiri\'s boat: 2 times in 4 minutes, so once takes 2 minutes.', 'Saw Htoo\'s boat: 3 times in 9 minutes, so once takes 3 minutes. <b>Thiri\'s</b> boat is faster.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Grandma tells the story of the tortoise and the hare. Their race is <b>20 m</b>. The tortoise walks <b>2 m</b> every minute without stopping. The hare runs <b>10 m</b> every minute, but takes a <b>9</b>-minute nap. How long does each take?',
      template: 'tortoise {0} minutes, hare {1} minutes', blanks: [{ answer: 10 }, { answer: 11 }],
      hint: 'Tortoise: count 2, 4, 6, … up to 20. Hare: running time + nap.', solution: ['Tortoise: 20 m at 2 m a minute takes 10 minutes.', 'Hare: 2 minutes of running + 9 minutes of sleep = 11 minutes. The tortoise wins!'] },
  ],
  adult: '<b>What it builds:</b> a feeling for speed: over the same distance, less time means faster. Working out speed with a formula comes much later; here children only compare.<br><b>Common mistakes:</b> thinking the bigger time is the winner; comparing when neither the time nor the distance is the same.<br><b>Tip:</b> time short races in the yard or lane with a phone stopwatch and write the times in a list. Ask "Who was faster? How do you know?"',
};

// ---------- S1 · Maths Story: Weighing the Baby Elephant ----------
const S1 = {
  id: 'p1S1',
  title: 'Maths Story: Weighing the Baby Elephant',
  intro: 'Sometimes a thing is too big to weigh. The trick is to <b>swap</b> it for many small things that weigh <b>the same</b>, then weigh the small things one by one.',
  skills: ['Swap for equal things', 'Count in tens', 'Make a fair test'],
  img: { src: 'img/p1/p1S1.webp', alt: 'Min Thu watches a baby elephant stand on a floating raft at Yangon Zoo' },
  explore: {
    title: 'The Floating Raft',
    setup: 'At Yangon Zoo, the keepers want to know how heavy the baby elephant is. Their scale only weighs things up to <b>20 kg</b>! Min Thu has an idea. The baby elephant steps onto a wooden raft in the pool, and the raft sinks down to a red line. The elephant steps off. The keepers load sacks of rice, <b>10 kg</b> each, until the raft sinks to the <b>same red line</b>. It takes <b>15</b> sacks. How heavy is the baby elephant?',
    art: () => rafts(15, { label: 'Two rafts sinking to the same red line: one carries the baby elephant, the other carries 15 sacks of rice' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The raft sank to the same line both times. So the sacks push it down just as much as the elephant did.' },
      { who: 'leo', mood: 'teach', text: 'Exactly! The elephant and the sacks weigh <b>the same</b>. We have <b>swapped</b> the elephant for sacks.' },
      { who: 'aisyah', text: 'Each sack is small enough for the scale: 10 kg. Let\'s count in tens: 10, 20, 30, … 15 sacks.' },
      { who: 'arjun', text: '10 sacks is 100 kg, and 5 more sacks is 50 kg. So 100 + 50 = <b>150 kg</b>!' },
      { who: 'leo', mood: 'happy', text: 'The baby elephant weighs <b>150 kg</b>. A clever swap solved a giant problem!' },
    ],
  },
  keys: [
    { title: 'Swap', text: 'Replace something big with small things that weigh the same.' },
    { title: 'Same mark', text: 'The raft must sink to the same line both times.' },
    { title: 'Count in tens', text: '10, 20, 30, … makes counting sacks quick.' },
    { title: 'Fair test', text: 'Use the same raft and the same water both times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each sack is <b>10 kg</b>. How heavy are <b>6</b> sacks?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'Count in tens: 10, 20, 30, …', solution: ['10, 20, 30, 40, 50, 60.', '6 sacks weigh <b>60 kg</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Why must the raft sink to the <b>same red line</b> both times?',
      options: ['So the raft looks nice', 'So the sacks weigh the same as the elephant', 'So the water stays warm'], answer: 1,
      hint: 'What does sinking to the same line tell us?', solution: ['Sinking to the same line means the raft carries the same weight.', 'So the sacks <b>weigh the same as the elephant</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A young deer pushes the raft down to a line. It takes <b>8</b> sacks of <b>10 kg</b> to reach the same line. How heavy is the deer?',
      template: '{0} kg', blanks: [{ answer: 80 }], hint: '8 tens.', solution: ['8 sacks × 10 kg: 10, 20, … 80.', 'The deer weighs <b>80 kg</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The keepers only have <b>5 kg</b> bags of sand. The otter family pushes the raft to a line, and it takes <b>7</b> bags to reach it. How heavy are the otters altogether?',
      template: '{0} kg', blanks: [{ answer: 35 }], hint: 'Count in fives: 5, 10, 15, …', solution: ['5, 10, 15, 20, 25, 30, 35.', 'The otters weigh <b>35 kg</b> altogether.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'To match the crocodile, the keepers use <b>9</b> sacks of <b>10 kg</b> and <b>4</b> bags of <b>1 kg</b>. How heavy is the crocodile?',
      template: '{0} kg', blanks: [{ answer: 94 }], hint: '9 tens and 4 ones.', solution: ['9 sacks = 90 kg, 4 bags = 4 kg.', '90 + 4 = <b>94 kg</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Min Thu tries again, but this time the raft sinks <b>lower</b> with the sacks than with the elephant. What does that tell him?',
      options: ['The sacks are heavier than the elephant', 'The sacks are lighter than the elephant', 'They weigh the same'], answer: 0,
      hint: 'Heavier things push the raft down further.', solution: ['Sinking lower means more weight.', 'The <b>sacks are heavier</b>, so he should take some sacks off.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'U Ba, a rice farmer by the Ayeyarwady, tries the same trick with a bigger raft and his water buffalo. It takes <b>40</b> sacks of <b>10 kg</b> to sink the raft to the buffalo\'s line. How heavy is the buffalo?',
      template: '{0} kg', blanks: [{ answer: 400 }], hint: '10 sacks = 100 kg.', solution: ['10 sacks = 100 kg, so 40 sacks = 100 + 100 + 100 + 100.', 'The buffalo weighs <b>400 kg</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'With the baby elephant <b>and</b> a keeper on the raft, it takes <b>21</b> sacks of <b>10 kg</b>. The baby elephant alone took <b>15</b> sacks. How heavy is the keeper?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'How many extra sacks did the keeper need?', solution: ['21 − 15 = 6 extra sacks.', '6 sacks × 10 kg = <b>60 kg</b>.'] },
  ],
  adult: '<b>What it builds:</b> swapping one big unknown for many equal known amounts, and counting in tens. Some answers go past 100.<br><b>Common mistakes:</b> counting the sacks but forgetting that each one is 10 kg; thinking a raft that sinks lower is carrying less.<br><b>Tip:</b> float a plastic bowl in a basin of water. Put a toy in it, mark the water line, then take the toy out and match the line with limes or small stones.<br><b>Where the idea comes from:</b> an old Chinese story about a boy called Cao Chong, who weighed an elephant with a boat and stones. This retelling is set at Yangon Zoo.',
};

// ---------- S2 · Maths Story: Breakfast in Record Time ----------
const S2 = {
  id: 'p1S2',
  title: 'Maths Story: Breakfast in Record Time',
  intro: 'When you have many jobs to do, look for jobs that can happen <b>at the same time</b>. While the kettle is boiling, your hands are free for other jobs. Planning the order can save lots of time!',
  skills: ['Do jobs at the same time', 'Find the longest job', 'Draw a time line'],
  explore: {
    title: 'Green Tea for Grandpa',
    setup: 'On Saturday morning, Thiri and her mum want to make a pot of hot green tea for Grandpa. The jobs are: fill the kettle (<b>1</b> min), boil the water (<b>8</b> min), wash the cups (<b>2</b> min), find the dry tea leaves (<b>1</b> min), and pour the hot water on the leaves (<b>1</b> min, Mum\'s job). Doing them one by one takes 13 minutes. Can they be faster?',
    art: () => timeline([{ name: 'fill kettle', from: 0, len: 1 }, { name: 'boil water', from: 1, len: 8 }, { name: 'wash cups', from: 1, len: 2 }, { name: 'find tea', from: 3, len: 1 }, { name: 'pour water', from: 9, len: 1 }], { n: 10, label: 'Time line: fill kettle 0 to 1, boil water 1 to 9, wash cups 1 to 3, find tea leaves 3 to 4, pour water 9 to 10' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '1 + 8 + 2 + 1 + 1 = 13 minutes. That\'s a long wait for Grandpa.' },
      { who: 'leo', mood: 'teach', text: 'While the water boils, do you have to stand and watch the kettle?' },
      { who: 'chloe', text: 'No! I can wash the cups and find the tea leaves while it boils.' },
      { who: 'leo', mood: 'teach', text: 'So: fill the kettle (1 min), boil (8 min, and wash and find during it), then pour (1 min). That\'s 1 + 8 + 1 = <b>10 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'We saved 3 minutes, and Grandpa gets his tea sooner!' },
    ],
  },
  keys: [
    { title: 'Waiting jobs', text: 'Boiling, steaming and soaking go on by themselves.' },
    { title: 'Fill the wait', text: 'Do small jobs while a waiting job is running.' },
    { title: 'Order matters', text: 'Some jobs must come first: fill the kettle before it can boil.' },
    { title: 'Time line', text: 'Draw each job as a bar to see what overlaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which job can be done <b>while</b> the pot of rice is cooking?',
      options: ['Washing the rice', 'Setting the table', 'Eating the rice'], answer: 1,
      hint: 'Which job does not need the rice?', solution: ['The rice must be washed before cooking, and eaten after.', '<b>Setting the table</b> can be done while it cooks.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Before school, Thiri brushes her teeth (<b>2</b> min), washes her face (<b>1</b> min) and puts on thanaka (<b>3</b> min). Done one after another, how long is that?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Add them up.', solution: ['2 + 1 + 3 = <b>6</b> minutes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Corn is boiling in a pot for <b>9</b> minutes by itself. While it boils, Min Thu folds up his mosquito net (<b>2</b> min) and packs his bag (<b>3</b> min). How long until <b>all</b> three jobs are done?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'His two jobs fit inside the 9 minutes.', solution: ['2 + 3 = 5 minutes, which fits inside the 9 minutes.', 'Everything is done after <b>9</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At her tea shop, Min Thu\'s aunt warms up steamed buns: put the buns in the steamer (<b>1</b> min), steam them (<b>4</b> min), put them on a plate (<b>1</b> min). While they steam, she pours a cup of green tea (<b>1</b> min) and gets a plate (<b>1</b> min). What is the <b>shortest</b> time for everything?',
      art: timeline([{ name: 'put buns in', from: 0, len: 1 }, { name: 'steam', from: 1, len: 4 }, { name: 'pour tea', from: 1, len: 1 }, { name: 'get plate', from: 2, len: 1 }, { name: 'serve buns', from: 5, len: 1 }], { n: 7, label: 'Time line: put buns in 0 to 1, steam 1 to 5, pour tea 1 to 2, get plate 2 to 3, serve buns 5 to 6' }),
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'The tea and the plate fit inside the steaming time.', solution: ['Put buns in (1) + steam (4) + put on a plate (1) = 6 minutes.', 'The tea and the plate happen during the steaming: <b>6</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mum fries eggs to go with fried rice and peas. Her pan holds <b>2</b> eggs. Each egg needs <b>3</b> minutes to fry. How long does it take to fry <b>4</b> eggs?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Fry 2 at a time.', solution: ['First 2 eggs: 3 minutes. Next 2 eggs: 3 minutes.', '3 + 3 = <b>6</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandpa has 3 jobs: wait for the kettle (<b>5</b> min), read the newspaper (<b>5</b> min) and drink his tea (<b>4</b> min). He can read while the kettle boils, but he can only drink after the kettle has boiled. He never reads while he drinks. What is the shortest time?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'Reading fits inside the kettle time.', solution: ['Kettle and reading together: 5 minutes.', 'Then the tea: 5 + 4 = <b>9</b> minutes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a breakfast stall by the market, the pan holds <b>2</b> palatas (flat, flaky breads). Each palata needs <b>1</b> minute on <b>each side</b>. What is the shortest time to cook <b>3</b> palatas?',
      template: '{0} min', blanks: [{ answer: 3 }], hint: 'Call them A, B, C. Don\'t leave a space empty on the pan!', solution: ['Minute 1: A side 1, B side 1. Minute 2: A side 2, C side 1.', 'Minute 3: B side 2, C side 2. All done in <b>3</b> minutes (not 4).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Saw Htoo washes his green school longyi by hand. He must put it in soapy water (<b>1</b> min), let it soak (<b>10</b> min), then rinse it and hang it up (<b>3</b> min). He also wants to do homework (<b>8</b> min). What is the shortest time to finish everything?',
      template: '{0} min', blanks: [{ answer: 14 }], hint: 'Do the homework while the longyi soaks.', solution: ['1 min to put it in, then 10 min of soaking: homework fits inside.', 'Then rinse and hang: 1 + 10 + 3 = <b>14</b> minutes.'] },
  ],
  adult: '<b>What it builds:</b> planning jobs that can overlap and jobs that must wait their turn.<br><b>Common mistakes:</b> adding every job\'s time even when jobs overlap; overlapping jobs that must come in order.<br><b>Tip:</b> plan the school morning together: washing, thanaka, breakfast, packing the Shan bag and the tiffin carrier. Cut a paper strip for each job and slide the strips side by side. Keep children away from boiling water.<br><b>Where the idea comes from:</b> a classic puzzle about making tea in the shortest time.',
};

export default { p1t04: t04, p1t05: t05, p1t06: t06, p1S1: S1, p1S2: S2 };
