// P2 (Grade 2) Unit 7 · Maths Modelling — original content, Myanmar context.
// Topics: planting trees in a row (gaps and trees); climbing stairs (floors and flights); cutting logs (cuts and pieces);
// Maths Story: counting oranges in 3s, 5s and 7s (remainders).
import { svg, T, INK } from './draw.js';

// a path of length L with trees every d; ends: 'both' | 'none' | 'one'
export function treeRow(n, { ends = 'both', label = '', gapText = '', bench = false } = {}) {
  const gaps = ends === 'both' ? n - 1 : ends === 'none' ? n + 1 : n, gw = Math.min(56, 360 / gaps), W = gaps * gw + 40;
  let g = `<line x1="20" y1="70" x2="${20 + gaps * gw}" y2="70" stroke="#c98b4a" stroke-width="5" stroke-linecap="round"/>`;
  g += `<line x1="20" y1="60" x2="20" y2="80" stroke="${INK}" stroke-width="2"/><line x1="${20 + gaps * gw}" y1="60" x2="${20 + gaps * gw}" y2="80" stroke="${INK}" stroke-width="2"/>`;
  const start = ends === 'none' ? 1 : 0;
  for (let i = 0; i < n; i++) {
    const x = 20 + (start + i) * gw;
    if (bench) g += `<path d="M${x - 11} 68 v-12 M${x + 11} 68 v-12 M${x - 11} 56 v-14 M${x + 11} 56 v-14" stroke="${INK}" stroke-width="2.4"/><rect x="${x - 14}" y="53" width="28" height="5" rx="2" fill="#8a5a2b" stroke="${INK}" stroke-width="1.2"/><rect x="${x - 14}" y="41" width="28" height="7" rx="2" fill="#c98b4a" stroke="${INK}" stroke-width="1.2"/>`;
    else g += `<rect x="${x - 2}" y="46" width="4" height="22" fill="#8a5a2b"/><circle cx="${x}" cy="38" r="${Math.min(13, gw / 2 - 2)}" fill="#5b8f3a" stroke="${INK}" stroke-width="1.6"/>`;
  }
  if (gapText) for (let i = 0; i < gaps; i++) g += T(20 + (i + 0.5) * gw, 94, gapText, { size: 11, fill: '#4a5670' });
  return svg(`0 0 ${W} 102`, g, label || `${n} trees along a path, ${gaps} gaps`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a hill stairway with rest shelters 1 to n and a flight of stairs between each pair
function shelters(n, { label = '', mark = [] } = {}) {
  const fh = 30, W = 220, H = n * fh + 16;
  let g = '';
  for (let f = 1; f <= n; f++) {
    const y = H - 8 - (f - 1) * fh;
    g += `<line x1="20" y1="${y}" x2="110" y2="${y}" stroke="${INK}" stroke-width="2.4"/>` + T(130, y + 5, `Shelter ${f}`, { size: 13, anchor: 'start', fill: mark.includes(f) ? '#cf3f2e' : INK });
    if (f < n) g += `<path d="M30 ${y} l12 -7 l12 -7 l12 -7 l12 -7" fill="none" stroke="#3f7fb0" stroke-width="2.4"/>`;
  }
  return svg(`0 0 ${W} ${H}`, g, label || `A stairway with rest shelters 1 to ${n} and a flight of stairs between each pair`, 'style="max-width:220px"');
}
// a log with k cuts
function logCuts(k, { label = '' } = {}) {
  const W = 340, L = 300;
  let g = `<rect x="20" y="20" width="${L}" height="36" rx="18" fill="#c98b4a" stroke="${INK}" stroke-width="2"/><ellipse cx="${20 + L - 6}" cy="38" rx="10" ry="18" fill="#e7b57a" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 1; i <= k; i++) { const x = 20 + (L * i) / (k + 1); g += `<line x1="${x}" y1="12" x2="${x}" y2="64" stroke="#cf3f2e" stroke-width="3" stroke-dasharray="5 4"/>`; }
  return svg(`0 0 ${W} 72`, g, label || `A log with ${k} cuts marked, making ${k + 1} pieces`, 'style="max-width:340px"');
}
// oranges in groups of g with r left over
function groupsOf(n, gsize, { label = '' } = {}) {
  const full = Math.floor(n / gsize), left = n % gsize, r = 6;
  let g = '', x = 8;
  for (let k = 0; k < full; k++) {
    const w = Math.min(gsize, 4) * 14 + 8, rows = Math.ceil(gsize / 4);
    g += `<rect x="${x}" y="6" width="${w}" height="${rows * 14 + 8}" rx="8" fill="#fff7e8" stroke="#c9a96b" stroke-width="1.4"/>`;
    for (let i = 0; i < gsize; i++) g += `<circle cx="${x + 11 + (i % 4) * 14}" cy="${17 + Math.floor(i / 4) * 14}" r="${r}" fill="#ffb347" stroke="${INK}" stroke-width="1.2"/>`;
    x += w + 6;
  }
  for (let i = 0; i < left; i++) g += `<circle cx="${x + 10 + i * 15}" cy="17" r="${r}" fill="#cf3f2e" stroke="${INK}" stroke-width="1.2"/>`;
  x += left * 15 + 16;
  return svg(`0 0 ${x} ${Math.ceil(gsize / 4) * 14 + 20}`, g, label || `${n} oranges in groups of ${gsize}, with ${left} left over`, `style="max-width:${Math.min(x, 420)}px"`);
}

// ---------- t17 · Planting trees in a row ----------
const t17 = {
  id: 'p2t17',
  title: 'Planting Trees in a Row',
  intro: 'When things are placed along a line at equal distances, count the <b>gaps</b> first: gaps = length ÷ distance. If there is a tree at <b>both ends</b>, trees = gaps + 1. If there are <b>no</b> trees at the ends, trees = gaps − 1. Around a <b>circle</b>, trees = gaps.',
  skills: ['Count the gaps', 'Both ends: + 1', 'No ends: − 1'],
  explore: {
    setup: 'The rains have come, and Saw Htoo\'s school in Hpa-An has a tree-planting day. The pupils plant star-flower trees along one side of a <b>20 m</b> path. There is a tree at <b>both ends</b>, and the trees are <b>5 m</b> apart. How many trees do they plant?',
    art: () => treeRow(5, { ends: 'both', gapText: '5 m', label: '5 trees along a 20 m path with a tree at both ends and 4 gaps of 5 m' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '20 ÷ 5 = 4, so 4 trees?' },
      { who: 'leo', mood: 'teach', text: 'Careful! 20 ÷ 5 = 4 counts the <b>gaps</b>, not the trees. Let\'s draw it.' },
      { who: 'chloe', text: 'Tree, gap, tree, gap, tree, gap, tree, gap, tree. There\'s an extra tree at the end: <b>5 trees</b>.' },
      { who: 'leo', mood: 'teach', text: 'With trees at both ends, trees = gaps + 1. With no trees at the ends, trees = gaps − 1 = 3.' },
      { who: 'aisyah', mood: 'happy', text: 'Just like my fingers: 5 fingers have 4 gaps between them!' },
    ],
  },
  keys: [
    { title: 'Gaps first', text: 'Number of gaps = length ÷ distance between trees.' },
    { title: 'Both ends', text: 'Trees = gaps + 1.' },
    { title: 'No ends', text: 'Trees = gaps − 1.' },
    { title: 'Round a circle', text: 'The start and end are the same place, so trees = gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'It is school sports day. Small coloured flags are placed along a <b>30 m</b> running track, <b>10 m</b> apart, with a flag at both ends. How many flags?',
      template: '{0} flags', blanks: [{ answer: 4 }], hint: '30 ÷ 10 = 3 gaps.', solution: ['3 gaps, flags at both ends: 3 + 1 = <b>4</b> flags.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Near Bagan, <b>6</b> toddy palms stand in a row beside a field, with <b>5 m</b> between each pair. How far is it from the first palm to the last?',
      art: treeRow(6, { ends: 'both', label: '6 toddy palms in a row with 5 gaps' }),
      template: '{0} m', blanks: [{ answer: 25 }], hint: '6 palms have 5 gaps.', solution: ['5 gaps × 5 m = <b>25 m</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two village houses stand <b>24 m</b> apart. Coconut palms are planted in a line from one house to the other, every <b>4 m</b>, with <b>no</b> palm right beside a house. How many palms?',
      art: treeRow(5, { ends: 'none', label: 'Palms in a line between two houses, with no palms at the ends' }),
      template: '{0} palms', blanks: [{ answer: 5 }], hint: '24 ÷ 4 = 6 gaps.', solution: ['6 gaps, no palms at the ends: 6 − 1 = <b>5</b> palms.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>8</b> pupils in white tops and green longyis line up in the school yard, <b>1 m</b> apart. How long is the line from the first pupil to the last?',
      template: '{0} m', blanks: [{ answer: 7 }], hint: '8 pupils, 7 gaps.', solution: ['7 gaps × 1 m = <b>7 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A round lotus pond in a park measures <b>36 m</b> all the way around. Clay pots of flowers are placed around the edge, every <b>3 m</b>. How many pots?',
      template: '{0} pots', blanks: [{ answer: 12 }], hint: 'Around a circle, pots = gaps.', solution: ['36 ÷ 3 = 12 gaps, so <b>12</b> pots.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In Pyin Oo Lwin, cherry trees are planted on <b>both sides</b> of a <b>40 m</b> lane, every <b>10 m</b>, with trees at both ends. How many trees altogether?',
      template: '{0} trees', blanks: [{ answer: 10 }], hint: 'Work out one side first.', solution: ['One side: 40 ÷ 10 = 4 gaps, 4 + 1 = 5 trees.', 'Both sides: 5 × 2 = <b>10</b> trees.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On a rubber farm near Mawlamyine, a row has <b>10</b> rubber trees, with a tree at both ends. The trees are <b>3 m</b> apart. How long is the row?',
      template: '{0} m', blanks: [{ answer: 27 }], hint: 'How many gaps do 10 trees have?', solution: ['10 trees, 9 gaps.', '9 × 3 m = <b>27 m</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Thiri walks along a row of shady tamarind trees. It takes her <b>8</b> seconds to walk from the 1st tree to the 5th tree. At the same speed, how long does it take from the 1st tree to the 9th tree?',
      template: '{0} seconds', blanks: [{ answer: 16 }], hint: '1st to 5th is 4 gaps.', solution: ['4 gaps take 8 seconds, so 1 gap takes 2 seconds.', '1st to 9th is 8 gaps: 8 × 2 = <b>16</b> seconds.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>20 m</b> path in a park has a tree every <b>10 m</b>, with a tree at both ends. The gardeners want trees every <b>5 m</b> instead. How many <b>more</b> trees must they plant?',
      template: '{0} more', blanks: [{ answer: 2 }], hint: 'Count the trees needed every 5 m, then take away the trees already there.', solution: ['Every 10 m: 20 ÷ 10 + 1 = 3 trees.', 'Every 5 m: 20 ÷ 5 + 1 = 5 trees.', '5 − 3 = <b>2</b> more.'] },
  ],
  adult: '<b>What it builds:</b> drawing a picture before calculating. Counting gaps in this way goes a little beyond the usual work for this age.<br><b>Common mistakes:</b> answering with the number of gaps instead of trees; forgetting that a circle has no ends.<br><b>Tip:</b> try it with small stones: put one stone every hand-span along a table edge, then count the stones and the gaps.',
};

// ---------- t18 · Climbing stairs ----------
const t18 = {
  id: 'p2t18',
  title: 'Climbing Stairs',
  intro: 'A long stairway up a hill has numbered rest shelters. From shelter 1 to shelter 3, you climb <b>2</b> flights of stairs, not 3! The number of flights = top number − bottom number. Like the gaps between trees, the <b>flights</b> are what take time and steps.',
  skills: ['Flights = top − bottom', 'Time per flight', 'Work it out for any shelter'],
  img: { src: 'img/p2/p2t18.webp', alt: 'Min Thu carries a tiffin carrier up a long hill stairway with rest shelters near Hpa-An' },
  explore: {
    setup: 'Min Thu is visiting Hpa-An. A long stairway climbs a hill there, with a shady rest shelter (<i>zayat</i>) after every flight. Shelter 1 is at the foot of the hill. He carries the tiffin carrier up from shelter <b>1</b> to shelter <b>4</b> in <b>6</b> minutes. Everyone is waiting for lunch at shelter 7! At the same speed, how long will it take him to walk from shelter 1 to shelter <b>7</b>?',
    art: () => shelters(7, { mark: [1, 4, 7], label: 'A hill stairway from shelter 1 to shelter 7: 3 flights to shelter 4 and 6 flights to shelter 7' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Shelter 4 in 6 minutes… so each shelter takes 6 ÷ 4 minutes?' },
      { who: 'leo', mood: 'teach', text: 'From shelter 1 to shelter 4, how many <b>flights</b> did you climb? You started on shelter 1, so it\'s 4 − 1 = <b>3</b> flights.' },
      { who: 'chloe', text: '3 flights in 6 minutes means <b>2 minutes</b> per flight.' },
      { who: 'leo', mood: 'teach', text: 'Shelter 1 to shelter 7 is 7 − 1 = <b>6</b> flights. 6 × 2 = <b>12 minutes</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Not 6 ÷ 4 × 7. I start at shelter 1, so there is nothing to climb to get there!' },
    ],
  },
  keys: [
    { title: 'Count flights', text: 'Shelter 1 to shelter n has n − 1 flights.' },
    { title: 'Per flight', text: 'Time for one flight = time ÷ number of flights.' },
    { title: 'Between two shelters', text: 'Shelter 3 to shelter 8: 8 − 3 = 5 flights.' },
    { title: 'Steps', text: 'Total steps = steps per flight × number of flights.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many flights of stairs are there from shelter 1 to shelter 5?',
      template: '{0} flights', blanks: [{ answer: 4 }], hint: '5 − 1.', solution: ['5 − 1 = <b>4</b> flights.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Each flight has <b>10</b> steps. How many steps from shelter 1 to shelter 4?',
      template: '{0} steps', blanks: [{ answer: 30 }], hint: 'Shelter 1 to shelter 4 is 3 flights.', solution: ['3 × 10 = <b>30</b> steps.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Nang Kham climbs <b>1</b> flight in <b>2</b> minutes. How long from shelter 1 to shelter 6?',
      template: '{0} minutes', blanks: [{ answer: 10 }], hint: '5 flights.', solution: ['6 − 1 = 5 flights; 5 × 2 = <b>10</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Saw Htoo walks from shelter 1 to shelter 3 in <b>4</b> minutes. How long will he take from shelter 1 to shelter 9?',
      template: '{0} minutes', blanks: [{ answer: 16 }], hint: 'Shelter 1 to 3 is 2 flights.', solution: ['2 flights in 4 minutes: 2 minutes per flight.', 'Shelter 1 to 9 is 8 flights: 8 × 2 = <b>16</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Thiri is at shelter <b>8</b>. Her friend is resting at shelter <b>3</b>. Each flight has <b>12</b> steps. How many steps does Thiri walk down to meet her friend?',
      template: '{0} steps', blanks: [{ answer: 60 }], hint: '8 − 3 = 5 flights.', solution: ['5 × 12 = <b>60</b> steps.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'From shelter 1, Min Thu climbs <b>45</b> steps. Each flight has <b>15</b> steps. Which shelter is he at now?',
      template: 'shelter {0}', blanks: [{ answer: 4 }], hint: '45 ÷ 15 = 3 flights. Start counting from shelter 1.', solution: ['3 flights up from shelter 1 is shelter 1 + 3 = <b>shelter 4</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A swallow flies up beside the stairs. It takes <b>3</b> seconds from one shelter to the next. How long does it take from shelter 2 to shelter 10?',
      template: '{0} seconds', blanks: [{ answer: 24 }], hint: '10 − 2 = 8 gaps to fly.', solution: ['8 × 3 = <b>24</b> seconds.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nang Kham climbs from shelter 1 to shelter 5 in <b>8</b> minutes. Her brother is twice as fast. How long does he take from shelter 1 to shelter 9?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: 'First, how long does one flight take Nang Kham?', solution: ['Nang Kham: 4 flights in 8 minutes, 2 minutes per flight.', 'Her brother: 1 minute per flight.', 'Shelter 1 to 9 is 8 flights: <b>8</b> minutes.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In Grandpa\'s village, the night watchman strikes an iron bar to tell the hour. At 4 o\'clock he strikes it <b>4</b> times, and it takes <b>6</b> seconds from the first strike to the last. If he keeps the same beat, how long do <b>7</b> strikes at 7 o\'clock take?',
      template: '{0} seconds', blanks: [{ answer: 12 }], hint: 'Count the gaps between strikes, like flights between shelters.', solution: ['4 strikes have 3 gaps: 6 ÷ 3 = 2 seconds per gap.', '7 strikes have 6 gaps: 6 × 2 = <b>12</b> seconds.'] },
  ],
  adult: '<b>What it builds:</b> the same "gaps" idea as Planting Trees in a Row, now with time and steps.<br><b>Common mistakes:</b> dividing by the shelter number (4) instead of the number of flights (3).<br><b>Tip:</b> climb some real stairs together and count the flights aloud. If there are none near you, draw the shelters as lines and the flights as the spaces between them.',
};

// ---------- t19 · Cutting logs ----------
const t19 = {
  id: 'p2t19',
  title: 'Cutting Logs',
  intro: 'Cutting a log <b>once</b> makes <b>2</b> pieces. Each extra cut adds one more piece, so <b>pieces = cuts + 1</b> and <b>cuts = pieces − 1</b>. If each cut takes the same time, the total time depends on the number of <b>cuts</b>.',
  skills: ['Pieces = cuts + 1', 'Time per cut', 'Draw the log'],
  explore: {
    setup: 'It is February, time to make <i>htamanè</i>. The big pan of sticky rice needs a good fire, so Uncle saws a log into <b>4</b> pieces of firewood. Each cut takes <b>3</b> minutes. How long does he spend sawing?',
    art: () => logCuts(3, { label: 'A log with 3 cut lines, making 4 pieces' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '4 pieces × 3 minutes = 12 minutes?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s look at the picture. To get 4 pieces, how many <b>cuts</b> do you need?' },
      { who: 'arjun', text: 'One, two, three cuts! The last piece doesn\'t need a cut.' },
      { who: 'leo', mood: 'teach', text: 'Yes: cuts = pieces − 1 = <b>3</b>. So the time is 3 × 3 = <b>9 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'It\'s the trees-and-gaps idea again: the cuts are like the gaps!' },
    ],
  },
  keys: [
    { title: 'One cut, two pieces', text: 'Each cut adds one piece.' },
    { title: 'Pieces = cuts + 1', text: '5 cuts make 6 pieces.' },
    { title: 'Cuts = pieces − 1', text: 'For 8 pieces, make 7 cuts.' },
    { title: 'Time', text: 'Total time = number of cuts × time for one cut.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A log is cut <b>5</b> times. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 6 }], hint: 'Pieces = cuts + 1.', solution: ['5 + 1 = <b>6</b> pieces.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The juice seller cuts a long stick of sugarcane into <b>7</b> pieces. How many cuts does she make?',
      template: '{0} cuts', blanks: [{ answer: 6 }], hint: 'Cuts = pieces − 1.', solution: ['7 − 1 = <b>6</b> cuts.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Each cut takes <b>2</b> minutes. How long does it take to cut a log into <b>5</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: '5 pieces need 4 cuts.', solution: ['4 cuts × 2 minutes = <b>8</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A <b>12 m</b> bamboo pole is cut into pieces that are each <b>2 m</b> long to make a fence. How many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 5 }], hint: 'First, how many pieces?', solution: ['12 ÷ 2 = 6 pieces.', '6 − 1 = <b>5</b> cuts.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Uncle cuts a log into <b>3</b> pieces in <b>10</b> minutes. How long will it take him to cut another log into <b>6</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 25 }], hint: '3 pieces is 2 cuts.', solution: ['2 cuts take 10 minutes, so 1 cut takes 5 minutes.', '6 pieces need 5 cuts: 5 × 5 = <b>25</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Thiri is making paper lanterns for Thadingyut. She cuts a long strip of coloured paper <b>4</b> times. Then she cuts <b>every</b> piece once more. How many pieces does she have now?',
      template: '{0} pieces', blanks: [{ answer: 10 }], hint: 'After 4 cuts she has 5 pieces. Each of those becomes 2.', solution: ['4 cuts: 5 pieces.', 'Cutting each piece once: 5 × 2 = <b>10</b> pieces.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A boat builder on Inle Lake took <b>24</b> minutes to saw a teak log into pieces. Each cut takes <b>4</b> minutes. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 7 }], hint: 'Number of cuts first: 24 ÷ 4.', solution: ['24 ÷ 4 = 6 cuts.', '6 + 1 = <b>7</b> pieces.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A <b>round</b> <i>bein mont</i> (rice pancake) is cut from the centre to the edge <b>6</b> times. How many slices are there?',
      template: '{0} slices', blanks: [{ answer: 6 }], hint: 'Like trees round a circle: the start joins up with the end.', solution: ['Around a circle, slices = cuts: <b>6</b> slices.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two men are sawing logs for a new wooden house near Hpa-An. Eh Wah cuts a log into <b>4</b> pieces in <b>9</b> minutes. Aung Aung cuts a log into <b>3</b> pieces in <b>8</b> minutes. Who is faster, and how many minutes does a cut take him?',
      template: 'the faster one takes {0} minutes per cut', blanks: [{ answer: 3 }], hint: 'Eh Wah makes 3 cuts. Aung Aung makes 2 cuts.', solution: ['Eh Wah: 9 ÷ 3 = 3 minutes per cut.', 'Aung Aung: 8 ÷ 2 = 4 minutes per cut.', 'Eh Wah is faster: <b>3</b> minutes per cut.'] },
  ],
  adult: '<b>What it builds:</b> the third "gaps" idea after trees and stairs, using × and ÷.<br><b>Common mistakes:</b> using the number of pieces instead of the number of cuts.<br><b>Tip:</b> let your child help when you slice a cucumber or a long bean. Count the cuts and the pieces together.',
};

// ---------- S2 · Maths Story: counting oranges in 3s, 5s and 7s ----------
const S2 = {
  id: 'p2S2',
  title: 'Counting Oranges in 3s, 5s and 7s',
  intro: 'Nearly 1700 years ago, a Chinese maths book asked: "There are some things. Counting in 3s leaves 2. Counting in 5s leaves 3. Counting in 7s leaves 2. How many things?" You can solve it by <b>listing</b> the numbers that fit each clue and finding the <b>first</b> number on every list.',
  skills: ['Left over when grouping', 'List the numbers that fit', 'Find the number on every list'],
  explore: {
    setup: 'Chinese New Year is near, and Yangon\'s Chinatown is bright with red lanterns. Min Thu helps Auntie Lin at her fruit stall, where she packs mandarin oranges. "If I pack them in <b>3s</b>, <b>2</b> are left over. In <b>5s</b>, <b>3</b> are left over. In <b>7s</b>, <b>2</b> are left over. I have fewer than 50," says Auntie Lin. How many oranges does she have?',
    art: () => groupsOf(23, 5, { label: '23 oranges in groups of 5: 4 groups with 3 left over' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Three clues at once! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>7s</b>, because there are fewer numbers to try. In 7s with 2 left over: 2, 9, 16, 23, 30, 37, 44.' },
      { who: 'aisyah', text: 'Now check the 5s clue: which of them leave 3? 23 (4 fives and 3) and… 44? No, 44 leaves 4. Only 23!' },
      { who: 'leo', mood: 'teach', text: 'Check the 3s: 23 = 7 threes and <b>2</b> left over ✓. So Auntie Lin has <b>23</b> oranges.' },
      { who: 'chloe', mood: 'happy', text: 'The next answer would be 23 + 105 = 128, because 3 × 5 × 7 = 105. But she has fewer than 50!' },
    ],
  },
  keys: [
    { title: 'Left over', text: '23 in 5s is 4 fives and 3 left over.' },
    { title: 'List one clue', text: 'Write the numbers that fit the biggest group size first.' },
    { title: 'Test the others', text: 'Cross out the numbers that break a clue.' },
    { title: 'Repeats', text: 'Answers repeat every 3 × 5 × 7 = 105.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>17</b> oranges are packed in <b>5s</b>. How many bags, and how many are left over?',
      art: groupsOf(17, 5, { label: '17 oranges in groups of 5: 3 groups with 2 left over' }),
      template: '{0} bags and {1} left over', blanks: [{ answer: 3, label: 'bags' }, { answer: 2, label: 'left over' }], hint: '5, 10, 15…', solution: ['3 fives = 15, and 17 − 15 = <b>2</b> left over.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Which number <b>less than 20</b> leaves <b>1</b> when grouped in <b>3s</b> and <b>1</b> when grouped in <b>5s</b>? (Not 1.)',
      template: '{0}', blanks: [{ answer: 16 }], hint: 'In 5s leaving 1: 6, 11, 16.', solution: ['6 in 3s leaves 0. 11 in 3s leaves 2. 16 in 3s leaves 1 ✓', 'The answer is <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A number less than 15 leaves <b>2</b> in 3s and <b>2</b> in 4s. What is it? (Not 2.)',
      template: '{0}', blanks: [{ answer: 14 }], hint: 'Numbers that leave 2 in 4s: 2, 6, 10, 14.', solution: ['6 and 10 in 3s leave 0 and 1. 14 in 3s leaves 2 ✓', 'The answer is <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Thiri\'s class lines up. In rows of <b>2</b>, <b>1</b> pupil is left. In rows of <b>5</b>, none are left. There are between 20 and 30 pupils. How many?',
      template: '{0} pupils', blanks: [{ answer: 25 }], hint: 'Multiples of 5 between 20 and 30: 20, 25, 30. Which is odd?', solution: ['20 and 30 are even. <b>25</b> is odd, so rows of 2 leave 1 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A number leaves <b>3</b> in 4s and <b>3</b> in 5s. It is between 20 and 30. What is it?',
      template: '{0}', blanks: [{ answer: 23 }], hint: 'If both leave 3, then the number − 3 is in both the 4 and 5 times tables.', solution: ['Number − 3 must be a multiple of 4 and of 5: 20.', 'So the number is 20 + 3 = <b>23</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Some marbles are shared among <b>3</b> friends, and <b>1</b> is left. Shared among <b>4</b> friends, <b>1</b> is left. What is the smallest number of marbles, if there are more than 10?',
      template: '{0}', blanks: [{ answer: 13 }], hint: 'Number − 1 is in both the 3 and 4 times tables.', solution: ['Number − 1 = 12 (in both tables).', 'The number is <b>13</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In the story, what is the <b>second</b> smallest number of oranges that fits all three clues?',
      template: '{0}', blanks: [{ answer: 128 }], hint: 'Answers repeat every 3 × 5 × 7.', solution: ['3 × 5 × 7 = 105.', '23 + 105 = <b>128</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A number leaves <b>1</b> in 2s, <b>2</b> in 3s and <b>3</b> in 4s. What is the smallest such number?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Each time, it is 1 less than a full group. So number + 1 fits 2s, 3s and 4s exactly.', solution: ['Number + 1 is in the 2, 3 and 4 times tables: 12.', 'Number = <b>11</b>. Check: 11 = 5 twos + 1, 3 threes + 2, 2 fours + 3 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A shop in Mandalay has made fewer than 40 pieces of <i>htoe mont</i> (sticky-rice sweet). Packed in boxes of <b>6</b>, <b>4</b> are left. Packed in boxes of <b>5</b>, <b>3</b> are left. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 28 }], hint: 'Boxes of 6 with 4 left: 4, 10, 16, 22, 28, 34.', solution: ['Check boxes of 5: 4 (left 4), 10 (0), 16 (1), 22 (2), 28 (3 ✓), 34 (4).', 'The shop has <b>28</b> pieces.'] },
  ],
  adult: '<b>What it builds:</b> the times tables and the idea of a remainder. Putting three clues together goes beyond the usual work for this age.<br><b>Common mistakes:</b> stopping after checking only two clues.<br><b>Where the idea comes from:</b> the problem is from the <i>Sunzi Suanjing</i>, a Chinese book from about the 3rd to 5th century. Its method became the Chinese Remainder Theorem, still used in computer science today.<br><b>Tip:</b> use beans or tamarind seeds and actually make the groups. See what is left over each time.',
};

export default { p2t17: t17, p2t18: t18, p2t19: t19, p2S2: S2 };
