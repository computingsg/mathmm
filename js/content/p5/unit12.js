// P5 Unit 12 · Think About the Worst Case — original content, Myanmar context.
import { T, INK, svg } from './draw.js';

// boxes (drawers) with items listed inside
function drawers(items, { w = 70, label = 'boxes', size = 13 } = {}) {
  let g = ''; items.forEach((it, i) => { const x = 10 + i * (w + 12);
    g += `<rect x="${x}" y="20" width="${w}" height="60" rx="8" fill="#fff6e4" stroke="${INK}" stroke-width="2.2"/><rect x="${x + w / 2 - 10}" y="72" width="20" height="5" rx="2" fill="${INK}"/>` + T(x + w / 2, 55, it, { size }); });
  const W = 20 + items.length * (w + 12);
  return svg(`0 0 ${W} 90`, g, label, `style="max-width:${Math.min(360, W)}px"`);
}
// hair ribbons tied in bows
function ribbons(cols) {
  let g = '', x = 24;
  cols.forEach(([n, c]) => { for (let i = 0; i < n; i++) {
    g += `<g fill="${c}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"><path d="M${x} 30 l-9 26 l7 -2 l4 4 l2 -28 z"/><path d="M${x} 30 l9 26 l-7 -2 l-4 4 l-2 -28 z"/><path d="M${x} 28 q-10 -16 -15 -10 q-3 10 0 20 q5 6 15 -10 z"/><path d="M${x} 28 q10 -16 15 -10 q3 10 0 20 q-5 6 -15 -10 z"/><rect x="${x - 4}" y="23" width="8" height="10" rx="3"/></g>`; x += 36; } x += 10; });
  return svg(`0 0 ${x - 24} 74`, g, 'Hair ribbons: five red and five yellow', `style="max-width:${Math.min(400, x)}px"`);
}
// round plates with samusas (triangles); counts = how many on each plate
function plates(counts, label) {
  const w = 104; let g = '';
  counts.forEach((n, i) => { const cx = 58 + i * (w + 10);
    g += `<ellipse cx="${cx}" cy="58" rx="50" ry="24" fill="#fff6e4" stroke="${INK}" stroke-width="2.4"/><ellipse cx="${cx}" cy="56" rx="38" ry="16" fill="none" stroke="#1f7a74" stroke-width="2"/>`;
    for (let k = 0; k < n; k++) { const x = cx + (k - (n - 1) / 2) * 25; g += `<path d="M${x - 12} 62 L${x} 38 L${x + 12} 62 Z" fill="#e8b341" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`; } });
  return svg(`0 0 ${6 + counts.length * (w + 10)} 90`, g, label, 'style="max-width:360px"');
}

/* ===================== Topic 26: Planning for the Worst Case ===================== */
const t26 = {
  id: 'p5t26',
  title: 'Planning for the Worst Case',
  intro: '"At least how many must I take to be <b>sure</b>?" To be sure, imagine you are as <b>unlucky</b> as possible. Count the worst case, then add one more.',
  skills: ['Worst case', 'Guarantees', 'Making "boxes"'],
  img: { src: 'img/p5/p5t26.webp', alt: 'Nang Kham feels inside a cloth bag for matching hair ribbons before dawn at Inle Lake' },
  explore: {
    setup: 'It is market day on Inle Lake, and the boat leaves before sunrise. In the dark, Nang Kham puts her hand into a cloth bag with <b>5 red</b> and <b>5 yellow</b> hair ribbons, all mixed up. She needs two of the same colour for her two plaits. How many ribbons must she take out to be <b>sure</b> of a matching pair?',
    art: () => ribbons([[5, '#cf3f2e'], [5, '#e8b341']]),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'If I\'m lucky, 2 ribbons are enough. But I need to be <b>sure</b>.' },
      { who: 'leo', text: 'Imagine the unluckiest picks. The first two could be one red and one yellow: no pair yet.' },
      { who: 'chloe', text: 'The third ribbon must be red or yellow, so it matches one of them. <b>3 ribbons</b> make sure!' },
      { who: 'weiming', text: 'What if she wants two <b>different</b> colours instead? Worst case: she pulls out all 5 of one colour first. So she needs <b>6</b>.' },
      { who: 'leo', mood: 'think', text: 'The recipe: <b>worst case + 1</b>. Ask "how badly could it go?" and then take one more.' },
    ],
  },
  keys: [
    { title: 'Be unlucky on purpose', text: 'Imagine every pick goes as badly as possible.' },
    { title: 'Worst case + 1', text: 'Count the most you could take WITHOUT success, then add 1.' },
    { title: 'Make boxes', text: 'Group things so each box can hold at most one "safe" item, e.g. pairs that add to 10.' },
    { title: 'Small groups first', text: 'When the colours have different amounts, the unlucky picks use up small groups completely.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zaw Zaw keeps his marbles in an old milk tin. There are lots of them, in <b>4</b> colours. How many must he take, without looking, to be sure of <b>2</b> of the same colour?',
      template: '{0} marbles', blanks: [{ answer: 5 }],
      hint: 'Worst case: one of each colour first.',
      solution: '4 different colours first (unlucky!), then the next one must match: 4 + 1 = <b>5</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A tailor at Bogyoke Market has a tin with <b>3</b> red, <b>5</b> green and <b>7</b> blue buttons. How many must she take, without looking, to be sure of having <b>all three</b> colours?',
      template: '{0} buttons', blanks: [{ answer: 13 }],
      hint: 'Worst case: she takes every button of the two biggest colours first.',
      solution: '7 blue + 5 green = 12 with no red. The next one must be red: <b>13</b>.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A picture-card game has <b>54</b> cards: 13 mangoes, 13 bananas, 13 papayas, 13 pomelos and <b>2 blank cards</b>. The cards lie face down. How many must you turn over to be sure of <b>4</b> cards with the same fruit?',
      template: '{0} cards', blanks: [{ answer: 15 }],
      hint: 'Worst case: the 2 blank cards, and 3 of every fruit.',
      solution: '2 blank cards + 3 × 4 = 14 cards without 4 of a fruit. One more: <b>15</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Su Su collects rubber bands to make a skipping rope for <i>phan khone</i>. Her bag has <b>2</b> green, <b>4</b> blue, <b>10</b> red and <b>12</b> yellow bands. How many must she take, without looking, to be sure of <b>7</b> bands of the same colour?',
      template: '{0} rubber bands', blanks: [{ answer: 19 }],
      hint: 'Green and blue can never give 7. Take them all. Then take as many red and yellow ones as you can without reaching 7 of either.',
      solution: '2 + 4 + 6 + 6 = 18 without 7 of a colour. The next band gives 7 red or 7 yellow: <b>19</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'From the numbers <b>1 to 9</b>, how many must you pick to be sure that two of them add up to <b>10</b>?',
      art: drawers(['1, 9', '2, 8', '3, 7', '4, 6', '5'], { w: 56, label: 'Five boxes: 1 and 9, 2 and 8, 3 and 7, 4 and 6, and 5 alone' }), template: '{0} numbers', blanks: [{ answer: 6 }],
      hint: 'Make "boxes" of numbers that add to 10. Worst case: one number from each box.',
      solution: ['Boxes: {1, 9}, {2, 8}, {3, 7}, {4, 6}, {5}.', 'Unlucky: one number from each box (5 numbers), e.g. 1, 2, 3, 4, 5.', 'The 6th number completes a pair: <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'When the rains begin, a school shares out young trees among <b>20</b> classes for planting. To be sure that at least one class gets <b>6 or more</b> trees, at least how many trees must there be?',
      template: '{0} trees', blanks: [{ answer: 101 }],
      hint: 'Worst case: every class gets 5.',
      solution: '20 × 5 = 100 trees could be shared with nobody getting 6. So <b>101</b>.' },
    { id: 'g', level: 2, type: 'blanks', prompt: 'U Ba, a Grade 5 teacher, shares <b>168</b> small lumps of jaggery among his class on the last day of school. However he shares them, some pupil will get at least <b>6</b>. At most how many pupils are in the class?',
      template: '{0} pupils', blanks: [{ answer: 33 }],
      hint: 'If there were enough pupils, everyone could get 5 or fewer. How many pupils does that need?',
      solution: ['If each pupil got at most 5, the class would need at least 168 ÷ 5 = 33.6, so 34 pupils.', 'So the class has at most <b>33</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'From the numbers <b>1 to 20</b>, Nang Kham wants to pick as many as possible so that <b>no two</b> of her numbers differ by <b>4</b>. What is the most she can pick?',
      template: '{0} numbers', blanks: [{ answer: 12 }],
      hint: 'Make chains where neighbours differ by 4: 1, 5, 9, 13, 17. In each chain she can\'t pick two neighbours.',
      solution: ['Four chains: 1-5-9-13-17, 2-6-10-14-18, 3-7-11-15-19, 4-8-12-16-20.', 'In a chain of 5, she can pick at most 3 (1st, 3rd, 5th).', '4 × 3 = <b>12</b> numbers, e.g. 1, 9, 17, 2, 10, 18, 3, 11, 19, 4, 12, 20.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At a school fun day, a big clay pot holds lots of red, yellow and blue balls. Each child takes out <b>2</b> balls without looking. How many children must play to be sure that at least <b>4</b> children get exactly the same colour combination?',
      template: '{0} children', blanks: [{ answer: 19 }],
      hint: 'List the combinations first: red-red, red-yellow, … How many are there?',
      solution: ['Combinations: RR, YY, BB, RY, RB, YB: 6 kinds.', 'Worst case: 3 children for each kind: 18 children.', 'The 19th child makes 4 of one kind: <b>19</b>.'] },
  ],
  adult: '<b>What it builds:</b> careful "what if" thinking: the child must plan for the unluckiest case, not hope for the lucky one. This kind of puzzle is enrichment and is often met in maths competitions.<br><b>Common mistakes:</b> answering with the lucky case; forgetting the "+1"; when the groups are uneven, not using up the small groups completely.<br><b>Tip:</b> act it out. Put buttons, rubber bands or marbles of two or three colours in a Shan bag, take them out with eyes closed, and count how many it takes.',
};

/* ===================== Maths Story 4: The Pigeonhole Principle at Break Time ===================== */
const s4 = {
  id: 'p5S4',
  title: 'Maths Story: The Pigeonhole Principle at Break Time',
  intro: 'At break time, Daw Lin at the snack stall by the school gate puts <b>8</b> samusas onto <b>3</b> plates. Thiri says: "However you do it, one plate will have at least 3!" Is she right?',
  skills: ['Pigeonhole principle', 'Sharing as evenly as possible', 'Rounding up'],
  explore: {
    setup: 'Daw Lin has <b>8</b> hot samusas and <b>3</b> plates. Thiri claims that <b>however</b> they are placed, some plate gets at least 3. How can she be so sure?',
    art: () => plates([3, 3, 2], 'Three plates with 3, 3 and 2 samusas'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Daw Lin could put 6 on one plate… then it definitely has at least 3.' },
      { who: 'chloe', text: 'Try to <b>beat</b> my claim: spread them out as evenly as you can. 2 on each plate uses 6. There are 2 left over…' },
      { who: 'aisyah', text: 'Those 2 must go somewhere, so some plate gets a 3rd samusa. Thiri wins!' },
      { who: 'leo', text: 'This is the <b>pigeonhole principle</b>. 8 ÷ 3 = 2 remainder 2, so some plate has at least 2 + 1 = <b>3</b>.' },
      { who: 'leo', mood: 'think', text: 'The German mathematician Peter Dirichlet used this idea nearly 200 years ago. It sounds simple, but it can prove surprising things, like "two people in Yangon have exactly the same number of hairs on their heads"!' },
    ],
  },
  keys: [
    { title: 'Share evenly first', text: 'Divide the items by the number of boxes. The quotient is what every box can get.' },
    { title: 'Leftovers push one up', text: 'If there is any remainder, some box gets (quotient + 1).' },
    { title: 'No remainder', text: 'If it divides exactly, some box has at least the quotient.' },
    { title: 'Find the boxes', text: 'The hard part is deciding what the "boxes" are: plates, months, stalls, hand signs…' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'U Kyaw\'s <b>17</b> pigeons fly home to a wooden pigeon house with <b>5</b> holes. At least how many pigeons must be in the fullest hole?',
      template: 'at least {0} pigeons', blanks: [{ answer: 4 }],
      hint: '17 ÷ 5 = 3 remainder 2.',
      solution: '17 ÷ 5 = 3 remainder 2, so some hole has at least 3 + 1 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the smallest number of pupils in a group that makes <b>sure</b> two of them were born in the same month?',
      template: '{0} pupils', blanks: [{ answer: 13 }],
      hint: 'The months are the boxes.',
      solution: 'With 12 pupils, each could be born in a different month. <b>13</b> makes sure.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Before a game of chinlone, some friends play "scissors, paper, stone" to choose who starts. Each person shows one sign. At least how many people are needed to be sure that <b>3</b> of them show the same sign?',
      template: '{0} people', blanks: [{ answer: 7 }],
      hint: 'There are 3 signs. Worst case: 2 people for each sign.',
      solution: '3 signs × 2 people = 6 without 3 the same. The 7th makes sure: <b>7</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'On a hot day, <b>50</b> pupils each buy one drink from the <b>4</b> stalls by the school gate: sugarcane juice, lime juice, cold milk tea and <i>shwe yin aye</i>. At least how many pupils buy from the busiest stall?',
      template: 'at least {0} pupils', blanks: [{ answer: 13 }],
      hint: '50 ÷ 4 = 12 remainder 2.',
      solution: '50 ÷ 4 = 12 remainder 2, so the busiest stall has at least <b>13</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Thiri brings <b>100</b> tamarind sweets from Bagan to share among <b>15</b> children. However they are shared, at least one child gets at least how many?',
      template: '{0} sweets', blanks: [{ answer: 7 }],
      hint: '100 ÷ 15 = 6 remainder 10.',
      solution: '15 × 6 = 90, with 10 left over, so some child gets at least <b>7</b>.' },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A school has <b>1000</b> pupils. A year has at most 366 days. At least how many pupils must share a birthday (same day and month)?',
      template: 'at least {0} pupils', blanks: [{ answer: 3 }],
      hint: '1000 ÷ 366 = 2 remainder ….',
      solution: '366 × 2 = 732, and 1000 − 732 = 268 left over. So some birthday is shared by at least <b>3</b> pupils.' },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A village library puts <b>100</b> books on <b>12</b> shelves. Each shelf holds <b>at most 10</b> books. At least how many shelves must have <b>8 or more</b> books?',
      template: 'at least {0} shelves', blanks: [{ answer: 6 }],
      hint: 'Worst case: as many shelves as possible have only 7. The others are full with 10.',
      solution: ['Suppose k shelves have 8 or more (at most 10 each) and the rest have at most 7.', 'Then 100 ≤ 10k + 7(12 − k) = 84 + 3k, so 3k ≥ 16 and k ≥ 6.', 'With 6 shelves of 10 and 6 shelves of 7 (= 102 places) it works, so the answer is <b>6</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Five dots are drawn inside a square of side 2 cm. Which must be true?',
      options: ['Some two dots are at most about 1.42 cm apart.', 'All five dots are at least 1 cm apart.', 'Some three dots lie on a straight line.'], answer: 0,
      hint: 'Cut the square into 4 small squares of side 1 cm. These are the boxes.',
      solution: ['4 small squares, 5 dots: some small square holds 2 dots.', 'Two dots in a 1 cm square are at most one diagonal apart (about 1.42 cm). So the <b>first</b> statement must be true.'] },
  ],
  adult: '<b>What it builds:</b> a powerful way to prove that something <b>must</b> happen, using only division with a remainder. The idea goes beyond primary school, but the sums do not.<br><b>Where the idea comes from:</b> the German mathematician Peter Gustav Lejeune Dirichlet used it clearly in the 1800s and called it the "drawer principle".<br><b>Common mistakes:</b> giving the quotient instead of quotient + 1 when there is a remainder; mixing up "at least" and "at most".<br><b>Tip:</b> most families in Myanmar know the day of the week each person was born on. Ask your child how many people you need to be sure that two were born on the same day of the week (8), then check it with your own relatives.',
};

export default { p5t26: t26, p5S4: s4 };
