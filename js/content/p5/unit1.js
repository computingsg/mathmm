// P5 Unit 1 · Number Sense — original content, Myanmar context.
// Topic: the whole part [x] and the decimal part {x} of a number (Gauss's brackets / the floor function).
import * as A from '../../art.js';
import { frac } from '../../format.js';
const { svg } = A;

// [x] and {x} with bold, coloured brackets so they stand out from ordinary brackets.
const W = s => `<span class="gx gw">[</span>${s}<span class="gx gw">]</span>`;
const D = s => `<span class="gx gd">{</span>${s}<span class="gx gd">}</span>`;
const F = (a, b) => frac(a, b);

// A number line from a to b (whole numbers) with a marked point x; shows [x] and {x}.
function wholeDecLine(x, a, b, label = '') {
  const L = 30, R = 330, sx = v => L + (v - a) * (R - L) / (b - a);
  const n = Math.floor(x), px = sx(x), pn = sx(n);
  let ticks = '';
  for (let v = a; v <= b; v++) ticks += `<path d="M${sx(v)} 62 v16" stroke="${A.ink}" stroke-width="3"/><text x="${sx(v)}" y="100" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="16" fill="${A.ink}">${v}</text>`;
  for (let v = a; v < b; v += .1) { const t = sx(v); if (Math.abs(v - Math.round(v)) > 1e-6) ticks += `<path d="M${t.toFixed(1)} 66 v8" stroke="${A.ink}" stroke-width="1.5" opacity=".5"/>`; }
  return svg('0 0 360 150', `
    <path d="M${L - 12} 70 H${R + 14}" stroke="${A.ink}" stroke-width="3" stroke-linecap="round"/>${ticks}
    <path d="M${pn} 48 H${px}" stroke="#cf3f2e" stroke-width="7" stroke-linecap="round"/>
    <text x="${(pn + px) / 2}" y="40" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="15" fill="#d6453a">decimal part ${label ? '{' + label + '}' : ''}</text>
    <circle cx="${pn}" cy="70" r="9" fill="#1f7a74" stroke="${A.ink}" stroke-width="3"/>
    <text x="${pn}" y="128" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="15" fill="#155c57">whole part [${label}]</text>
    <path d="M${px} 56 v26" stroke="#cf3f2e" stroke-width="3"/><circle cx="${px}" cy="70" r="7" fill="#cf3f2e" stroke="${A.ink}" stroke-width="2.5"/>
    <text x="${px}" y="22" text-anchor="middle" font-family="Cabin, sans-serif" font-weight="800" font-size="18" fill="${A.ink}">${label} = ${x}</text>`,
  `Number line: ${x} lies between ${n} and ${n + 1}`, 'style="max-width:420px"');
}

// Trays of six mont lone yay paw (white rice balls topped with shredded coconut): `full` complete trays and `left` loose pieces.
function montTrays(full, left) {
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#fffdf4" stroke="${A.ink}" stroke-width="2"/><path d="M${x - 4} ${y - 2} l3 -2 M${x + 1} ${y - 4} l3 2 M${x - 2} ${y + 2} l4 -1" stroke="#d9b98a" stroke-width="1.6" stroke-linecap="round"/>`;
  const box = (x, y) => `<g transform="translate(${x} ${y})"><rect width="70" height="48" rx="8" fill="#7fae5a" stroke="${A.ink}" stroke-width="2.5"/><path d="M5 24 H65" stroke="#5b8f3a" stroke-width="2"/>${[0, 1, 2].map(c => [0, 1].map(r => ball(14 + c * 21, 13 + r * 22)).join('')).join('')}</g>`;
  let g = '';
  for (let i = 0; i < full; i++) g += box(10 + (i % 4) * 80, 10 + Math.floor(i / 4) * 58);
  const rows = Math.ceil(full / 4);
  for (let j = 0; j < left; j++) g += ball(30 + j * 22, 30 + rows * 58);
  return svg(`0 0 340 ${48 + rows * 58}`, g + `<text x="${40 + left * 22}" y="${36 + rows * 58}" font-family="Cabin, sans-serif" font-weight="800" font-size="15" fill="#d6453a">${left} left over</text>`,
    `${full} full trays of 6 rice balls and ${left} left over`, 'style="max-width:380px"');
}

const t01 = {
  id: 'p5t01',
  title: 'Whole Parts and Decimal Parts',
  intro: 'How many <b>full</b> trays? How many <b>whole</b> metres? Some questions only care about the whole-number part of an answer. Meet two special brackets that split a number into its whole part and its decimal part. In this lesson we use numbers from <b>zero upwards</b>.',
  skills: ['Decimals', 'Whole part [x]', 'Decimal part {x}'],
  img: { src: 'img/p5/p5t01.webp', alt: 'Nang Kham, Min Thu and Grandma put mont lone yay paw on small trays lined with banana leaf at Thingyan' },
  explore: {
    setup: 'It is Thingyan! At Nang Kham\'s house in Nyaungshwe, everyone has been rolling <i>mont lone yay paw</i>, sticky-rice balls with a piece of jaggery hidden inside. There are <b>50</b> of them to share with the neighbours. Grandma lines small trays with banana leaf, and each tray holds exactly <b>6</b>. Nang Kham and Min Thu are filling the trays.',
    art: () => montTrays(8, 2),
    steps: [
      { who: 'aisyah', text: '50 ÷ 6 = 8.333… So how many trays can we <b>fill completely</b>?' },
      { who: 'leo', text: 'Only the <b>whole-number part</b> of 8.333… counts: <b>8 full trays</b>. Mathematicians have a bracket for this. We write ' + W('8.333…') + ' = 8 and say "the whole part of 8.333… is 8".', art: () => montTrays(8, 2) },
      { who: 'weiming', mood: 'think', text: 'Isn\'t that just rounding? 8.333… rounds to 8 too.' },
      { who: 'leo', mood: 'think', text: 'Try 9.86. Rounding gives <b>10</b>, but ' + W('9.86') + ' = <b>9</b>. The whole-part bracket <b>never goes up</b>. It tells us how many <b>complete</b> units there are. The decimal part is what remains.',
        art: () => `<table class="tbl"><thead><tr><th>Number</th><th>Rounded to a whole number</th><th>Whole part [x]</th><th>Decimal part {x}</th></tr></thead><tbody>
          <tr><td>3.3</td><td>3</td><td class="hl">3</td><td>0.3</td></tr><tr><td>9.86</td><td>10</td><td class="hl">9</td><td>0.86</td></tr>
          <tr><td>0.76</td><td>1</td><td class="hl">0</td><td>0.76</td></tr><tr><td>7</td><td>7</td><td class="hl">7</td><td>0</td></tr></tbody></table>` },
      { who: 'chloe', text: 'And the curly bracket keeps only the bit <b>after</b> the decimal point: ' + D('9.86') + ' = 0.86. Put them together and you get the number back: 9.86 = 9 + 0.86.', art: () => wholeDecLine(9.86, 8, 11, 'x') },
      { who: 'arjun', text: 'For the mont lone yay paw, ' + D('8.333…') + ' = 0.333… of a tray. 0.333… × 6 = <b>2 rice balls</b> left over, the same as the remainder of 50 ÷ 6!' },
      { who: 'aisyah', mood: 'think', text: 'But if Grandma wants <b>every</b> rice ball on a tray, we need 8 full trays <b>plus 1 more</b> for the last 2: <b>9 trays</b>. "How many full?" and "how many needed?" are different questions!' },
    ],
  },
  keys: [
    { title: 'Whole part ' + W('x'), text: 'The biggest whole number that is <b>not more than</b> x: how many complete units there are. In this lesson x is never below zero, so you can drop the decimal part: ' + W('6.95') + ' = 6, ' + W('0.4') + ' = 0, ' + W('12') + ' = 12.' },
    { title: 'Decimal part ' + D('x'), text: D('x') + ' = x − ' + W('x') + '. It is always at least 0 and less than 1: ' + D('6.95') + ' = 0.95, ' + D('12') + ' = 0.' },
    { title: 'Not the same as rounding', text: 'Rounding can go up (6.95 → 7). The whole part never goes up. "How many <b>full</b>?" uses ' + W('x') + '. "How many <b>needed</b>?" is ' + W('x') + ' + 1 when there is something left over.' },
    { title: 'Work inside first', text: 'Calculate inside the brackets before taking the part: ' + W('2.5 + 3.7') + ' = ' + W('6.2') + ' = 6, but ' + W('2.5') + ' + ' + W('3.7') + ' = 2 + 3 = 5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these are <b>correct</b>?',
      options: [W('6.8') + ' = 7', W('40.07') + ' = 40', W(F(5, 8)) + ' = 0', D(F(9, 4)) + ' = 0.25', D('0.384') + ' = 0.3', D('36') + ' = 0'],
      answer: [1, 2, 3, 5],
      hint: W('x') + ' keeps only the whole-number part (it never rounds up). ' + D('x') + ' keeps <b>everything</b> after the decimal point. Change fractions to decimals first.',
      solution: [W('6.8') + ' = 6, not 7 (no rounding up). ✗', W('40.07') + ' = 40 ✓', F(5, 8) + ' = 0.625, so its whole part is 0 ✓', F(9, 4) + ' = 2.25, so its decimal part is 0.25 ✓', D('0.384') + ' = 0.384, not 0.3 (keep every decimal digit) ✗', '36 is a whole number, so its decimal part is 0 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A sweet shop in Pathein packs <b>75 pieces of Pathein halawa</b> (a soft sticky-rice sweet) into boxes of <b>8</b>.',
      template: 'Number of <b>full</b> boxes = ' + W('75 ÷ 8') + ' = {0}<br>Pieces left over = {1}',
      blanks: [{ answer: 9, label: 'full boxes' }, { answer: 3, label: 'left over' }],
      hint: '75 ÷ 8 = 9.375. Take the whole part. Then work out how many pieces are in the full boxes.',
      solution: ['75 ÷ 8 = 9.375, so ' + W('9.375') + ' = <b>9</b> full boxes.', '9 boxes hold 9 × 8 = 72 pieces.', '75 − 72 = <b>3</b> pieces are left over. (Check: ' + D('9.375') + ' × 8 = 0.375 × 8 = 3 ✓)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work these out.',
      template: W('12.6 − 4.9') + ' = {0}<br>3 × ' + W('4.5') + ' = {1}<br>' + W('2.75') + ' + ' + D('2.75') + ' = {2}',
      blanks: [{ answer: 7 }, { answer: 12 }, { answer: 2.75 }],
      hint: 'In the first one, subtract inside the bracket first. In the second, take the whole part first, then multiply.',
      solution: ['12.6 − 4.9 = 7.7, and ' + W('7.7') + ' = <b>7</b>.', W('4.5') + ' = 4, so 3 × 4 = <b>12</b>.', 'Whole part + decimal part = the number itself: 2 + 0.75 = <b>2.75</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Daw Mya weaves silk with <i>acheik</i> wave patterns in Amarapura. She cuts 3 lengths, each <b>2.6 m</b> long. Compare these two calculations.',
      template: W('2.6 × 3') + ' = {0}<br>3 × ' + W('2.6') + ' = {1}',
      blanks: [{ answer: 7 }, { answer: 6 }],
      hint: 'In the first, multiply first, then take the whole part. In the second, take the whole part of 2.6 first.',
      solution: ['2.6 × 3 = 7.8, and ' + W('7.8') + ' = <b>7</b>. (She has 7 whole metres of silk altogether.)', W('2.6') + ' = 2, and 3 × 2 = <b>6</b>. (Each piece has only 2 whole metres.)', 'The answers are different, so where you put the bracket matters!'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A school in Bago is taking <b>230 pupils</b> to Yangon Zoo. Each hired bus can take <b>45 pupils</b>. Which calculation gives the number of buses <b>needed</b>?',
      options: [W('230 ÷ 45'), W('230 ÷ 45') + ' + 1', '230 ÷ 45, rounded to the nearest whole number', D('230 ÷ 45') + ' × 45'],
      answer: 1,
      hint: '230 ÷ 45 = 5.11… Five buses carry 225 pupils. Are there pupils left behind?',
      solution: ['230 ÷ 45 = 5.11…, so ' + W('230 ÷ 45') + ' = 5 buses can be filled.', '5 full buses carry 225 pupils, so 5 pupils are left over. They need one more bus.', 'Buses needed = ' + W('230 ÷ 45') + ' + 1 = <b>6</b>. (Rounding gives 5, which leaves pupils behind! ' + D('230 ÷ 45') + ' × 45 gives the 5 pupils left over, not the number of buses.)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A car park near Bogyoke Market in Yangon charges <b>600 kyats for every 30 minutes or part of 30 minutes</b>. Uncle Tun parks from 9.40 a.m. to 11.50 a.m. How much does he pay?',
      template: 'He pays {0} kyats',
      blanks: [{ answer: 3000 }],
      hint: 'How many minutes is he parked? Any part of a 30-minute block is charged as a whole block.',
      solution: ['9.40 a.m. to 11.50 a.m. is 2 h 10 min = 130 minutes.', '130 ÷ 30 = 4.33…, so ' + W('130 ÷ 30') + ' = 4 full blocks, plus a part block.', 'He is charged for 4 + 1 = 5 blocks.', '5 × 600 = <b>3,000 kyats</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'You know that ' + W('x') + ' = 2 and ' + W('y') + ' = 5. What are the smallest and largest possible values of ' + W('x + y') + '?',
      template: 'Smallest: {0} &nbsp; Largest: {1}',
      blanks: [{ answer: 7, label: 'smallest' }, { answer: 8, label: 'largest' }],
      hint: 'x is between 2 and 3 (it could be 2 but not 3). y is between 5 and 6. So x + y is between …?',
      solution: ['2 ≤ x &lt; 3 and 5 ≤ y &lt; 6.', 'Adding: 7 ≤ x + y &lt; 9.', 'So ' + W('x + y') + ' can be <b>7</b> (e.g. 2.1 + 5.3 = 7.4) or <b>8</b> (e.g. 2.6 + 5.7 = 8.3), but never 9.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the sum<br>' + W(F('4 × 1', 7)) + ' + ' + W(F('4 × 2', 7)) + ' + ' + W(F('4 × 3', 7)) + ' + ' + W(F('4 × 4', 7)) + ' + ' + W(F('4 × 5', 7)) + ' + ' + W(F('4 × 6', 7)),
      template: 'Sum = {0}',
      blanks: [{ answer: 9 }],
      hint: 'Pair the first term with the last, the second with the fifth, and so on. In each pair the fractions add up to 4, and their decimal parts add up to exactly 1.',
      solution: ['Pair them: ' + F(4, 7) + ' + ' + F(24, 7) + ' = 4, ' + F(8, 7) + ' + ' + F(20, 7) + ' = 4, ' + F(12, 7) + ' + ' + F(16, 7) + ' = 4.', 'In each pair neither fraction is a whole number, so the two decimal parts add up to exactly 1.', 'So the two whole parts in each pair add up to 4 − 1 = 3. (Check: 0 + 3 = 3, 1 + 2 = 3, 1 + 2 = 3.)', '3 pairs × 3 = <b>9</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mi Cho thinks of a number x. She says: "' + W('x') + ' + 2 × ' + D('x') + ' = 7.4". There are <b>two</b> numbers that work. Find both.',
      template: 'Smaller x = {0} &nbsp; Larger x = {1}',
      blanks: [{ answer: 6.7, label: 'smaller x' }, { answer: 7.2, label: 'larger x' }],
      hint: 'Call the whole part n. Then 2 × ' + D('x') + ' = 7.4 − n. Since ' + D('x') + ' is between 0 and 1, 2 × ' + D('x') + ' must be at least 0 and less than 2. Which whole numbers n make that true?',
      solution: ['Let n = ' + W('x') + '. Then 2 × ' + D('x') + ' = 7.4 − n.', '0 ≤ ' + D('x') + ' &lt; 1, so 0 ≤ 7.4 − n &lt; 2. Only n = 6 or n = 7 work.', 'n = 6: 2 × ' + D('x') + ' = 1.4, so ' + D('x') + ' = 0.7 and x = <b>6.7</b>.', 'n = 7: 2 × ' + D('x') + ' = 0.4, so ' + D('x') + ' = 0.2 and x = <b>7.2</b>.', 'Check: 6 + 2 × 0.7 = 7.4 ✓ and 7 + 2 × 0.2 = 7.4 ✓'] },
  ],
  adult: '<b>What it builds:</b> understanding that a decimal is a whole number plus a part smaller than 1, and choosing the right whole number in real problems. "How many full trays?", "how many buses?" and "every 30 minutes or part of 30 minutes" are all this idea. This goes beyond primary school: [x] is the <i>floor function</i>, usually written ⌊x⌋ and met in later maths. This lesson uses only numbers from zero upwards, where dropping the decimals gives the right answer. Below zero it does not: dropping the decimals of −2.3 gives −2, but [−2.3] is −3, the greatest whole number that is not more than −2.3. Then {−2.3} = −2.3 − (−3) = 0.7, which is still between 0 and 1. Your child does not need this yet.<br><b>Common mistakes:</b> treating [x] as rounding ([6.8] is 6, not 7); taking the whole part of each number instead of working inside the bracket first ([2.6 × 3] is not the same as 3 × [2.6]); and forgetting the "+ 1" when the question asks how many are <i>needed</i>.<br><b>Tip:</b> share out mangoes or eggs into bags of 6 and ask both questions: how many full bags, and how many bags to hold them all? Then link {x} to the remainder: for 50 ÷ 6, {8.333…} × 6 = 2.',
};

export default { p5t01: t01 };
