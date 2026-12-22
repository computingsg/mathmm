// P2 (Grade 2) Unit 4 · Calculation Power — original content, Myanmar context.
// Topics: split and make tens/hundreds; how multiplication works (split the tens and ones);
// how division works (split into easy parts); Maths Story: the magic square lantern; Maths in Life: did Uncle really earn 1,500 kyats?
import { svg, T, INK } from './draw.js';

// a number split into parts: top number, then branches to parts
export function split(n, parts, { label = '' } = {}) {
  const W = Math.max(140, parts.length * 70 + 20), cx = W / 2;
  let g = `<rect x="${cx - 34}" y="6" width="68" height="30" rx="8" fill="#fff4d1" stroke="${INK}" stroke-width="2"/>` + T(cx, 27, n, { size: 17, font: 'Cabin, sans-serif' });
  parts.forEach((p, i) => {
    const x = cx + (i - (parts.length - 1) / 2) * 70;
    g += `<line x1="${cx}" y1="36" x2="${x}" y2="58" stroke="${INK}" stroke-width="2"/><rect x="${x - 28}" y="58" width="56" height="28" rx="8" fill="#e2f6ff" stroke="${INK}" stroke-width="2"/>` + T(x, 78, p, { size: 16, font: 'Cabin, sans-serif' });
  });
  return svg(`0 0 ${W} 92`, g, label || `${n} split into ${parts.join(' and ')}`, `style="max-width:${W}px"`);
}
// an area-style split for multiplication: (tens + ones) × m drawn as two boxes
function areaSplit(tens, ones, m, { label = '' } = {}) {
  const s = 9, w1 = tens * s, w2 = Math.max(ones * s, 30), h = 60, W = w1 + w2 + 40;
  let g = `<rect x="20" y="24" width="${w1}" height="${h}" fill="#f0c56b" stroke="${INK}" stroke-width="2"/><rect x="${20 + w1}" y="24" width="${w2}" height="${h}" fill="#b8e6ff" stroke="${INK}" stroke-width="2"/>`;
  g += T(20 + w1 / 2, 18, tens, { size: 14 }) + T(20 + w1 + w2 / 2, 18, ones, { size: 14 }) + T(10, 24 + h / 2 + 5, m, { size: 14 });
  g += T(20 + w1 / 2, 24 + h / 2 + 6, `${tens} × ${m} = ${tens * m}`, { size: 13 }) + T(20 + w1 + w2 / 2, 24 + h / 2 + 6, `${ones * m}`, { size: 13 });
  return svg(`0 0 ${W} ${h + 30}`, g, label || `A rectangle ${tens + ones} by ${m} split into a ${tens} by ${m} part and a ${ones} by ${m} part`, `style="max-width:${Math.min(W, 380)}px"`);
}
// a 3 by 3 magic square; cells: array of 9 values, null for a blank, string label for a lettered blank
export function magic(cells, { label = '', hl = [] } = {}) {
  const s = 52, W = 3 * s + 16;
  let g = '';
  cells.forEach((v, i) => {
    const x = 8 + (i % 3) * s, y = 8 + Math.floor(i / 3) * s, blank = v === null || typeof v === 'string';
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${hl.includes(i) ? '#fff4d1' : blank ? '#f3f6fb' : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== null) g += T(x + s / 2, y + s / 2 + 8, v, { size: 22, font: 'Cabin, sans-serif', fill: typeof v === 'string' ? '#cf3f2e' : INK });
  });
  return svg(`0 0 ${W} ${W}`, g, label || `A 3 by 3 square with the numbers ${cells.map(v => (v === null ? 'blank' : v)).join(', ')}`, `style="max-width:${W + 20}px"`);
}
// a trade chain: rows of [buy/sell, amount]
function trades(rows, { label = '' } = {}) {
  const h = 34, W = 300;
  let g = '';
  rows.forEach(([kind, amt], i) => {
    const y = 6 + i * h, buy = kind === 'buy';
    g += `<rect x="8" y="${y}" width="90" height="${h - 6}" rx="8" fill="${buy ? '#ffe3ec' : '#e3fbf4'}" stroke="${INK}" stroke-width="1.6"/>` + T(53, y + 19, buy ? 'buys for' : 'sells for', { size: 13, fill: buy ? '#d8473a' : '#1a9e5a' });
    g += T(130, y + 20, `${amt.toLocaleString('en-US')} kyats`, { size: 17, font: 'Cabin, sans-serif', anchor: 'start' });
  });
  return svg(`0 0 ${W} ${rows.length * h + 8}`, g, label, 'style="max-width:260px"');
}

// ---------- t06 · Split and make tens ----------
const t06 = {
  id: 'p2t06',
  title: 'Split and Make Tens',
  intro: 'Numbers that end in <b>0</b> are easy to add and subtract. So <b>split</b> a number into easy parts, or <b>round</b> it to a nearby ten or hundred and then fix the difference. For example, 98 is 100 − 2, so <b>438 + 98 = 438 + 100 − 2</b>.',
  skills: ['Split into hundreds, tens and ones', 'Round, then fix', 'Make tens'],
  explore: {
    setup: 'A village library near Pyin Oo Lwin has <b>438</b> books. At the end of the rainy season, a family brings <b>98</b> more books for the children. How many books are there now? Can you do it in your head?',
    art: () => split(98, ['100', '− 2'], { label: '98 shown as 100 take away 2' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '438 + 98… I need to carry twice. That\'s hard in my head.' },
      { who: 'leo', mood: 'teach', text: '98 is very close to <b>100</b>. Add 100 instead: 438 + 100 = 538.' },
      { who: 'aisyah', text: 'But we added 2 too many, so take 2 away: 538 − 2 = <b>536</b>.' },
      { who: 'leo', mood: 'teach', text: 'You can also <b>split</b> a number. 226 + 305 = 226 + 300 + 5 = 526 + 5 = <b>531</b>.' },
      { who: 'chloe', mood: 'happy', text: 'And for taking away: 352 − 99 = 352 − 100 + 1 = <b>253</b>. Take away 1 too many, so give 1 back!' },
    ],
  },
  keys: [
    { title: 'Split', text: '226 + 305 = 226 + 300 + 5. Add the hundreds first, then the rest.' },
    { title: 'Round up, then fix', text: '+ 98 is the same as + 100 − 2.' },
    { title: 'Subtract and give back', text: '− 99 is the same as − 100 + 1.' },
    { title: 'Make tens', text: '37 + 48 + 3: add 37 + 3 = 40 first, then 40 + 48 = 88.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split the second number to add.',
      template: '245 + 302 = 245 + 300 + 2 = {0}', blanks: [{ answer: 547 }],
      hint: '245 + 300 = 545.', solution: ['245 + 300 = 545, then 545 + 2 = <b>547</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Round up, then fix.',
      template: '167 + 99 = 167 + 100 − 1 = {0}', blanks: [{ answer: 266 }],
      hint: '167 + 100 = 267.', solution: ['267 − 1 = <b>266</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Make a ten first.',
      template: '26 + 38 + 4 = {0}', blanks: [{ answer: 68 }],
      hint: '26 + 4 = 30.', solution: ['26 + 4 = 30, then 30 + 38 = <b>68</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Subtract and give back.',
      template: '453 − 98 = {0}', blanks: [{ answer: 355 }],
      hint: 'Take away 100, then give back 2.', solution: ['453 − 100 = 353.', 'We took away 2 too many, so 353 + 2 = <b>355</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find a clever way.',
      template: '199 + 199 = {0}', blanks: [{ answer: 398 }],
      hint: 'Each 199 is 200 − 1.', solution: ['200 + 200 = 400.', 'Each was 1 too many: 400 − 2 = <b>398</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Group the numbers to make tens.',
      template: '17 + 25 + 13 + 5 = {0}', blanks: [{ answer: 60 }],
      hint: '17 + 13 = 30 and 25 + 5 = 30.', solution: ['(17 + 13) + (25 + 5) = 30 + 30 = <b>60</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Before the Thadingyut festival of lights, a shop has <b>500</b> paper lanterns. It sells <b>198</b> on Saturday and <b>49</b> on Sunday. How many lanterns are left?',
      template: '{0} lanterns', blanks: [{ answer: 253 }],
      hint: '198 is 200 − 2 and 49 is 50 − 1.', solution: ['198 + 49 = 200 + 50 − 3 = 247.', '500 − 247 = <b>253</b> lanterns.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add them all.',
      template: '9 + 99 + 999 = {0}', blanks: [{ answer: 1107 }],
      hint: 'Each number is 1 less than 10, 100 and 1000.', solution: ['10 + 100 + 1000 = 1110.', 'We added 3 too many: 1110 − 3 = <b>1107</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Find a clever way.',
      template: '600 − 297 − 103 = {0}', blanks: [{ answer: 200 }],
      hint: 'Taking away 297 and then 103 is the same as taking away 297 + 103.', solution: ['297 + 103 = 400.', '600 − 400 = <b>200</b>.'] },
  ],
  adult: '<b>What it builds:</b> adding and subtracting in the head by using a nearby ten or hundred, then fixing the difference. The last addition, 9 + 99 + 999, goes just past 1,000.<br><b>Common mistakes:</b> fixing in the wrong direction (for + 98, adding 100 and then adding 2 more instead of taking 2 away).<br><b>Tip:</b> ask "Did we add too much or too little?" before fixing. Shop prices such as 900 or 1,900 kyats are good practice: think of 1,000 or 2,000 and give 100 back.',
};

// ---------- t07 · How multiplication works ----------
const t07 = {
  id: 'p2t07',
  title: 'How Multiplication Works',
  intro: 'To multiply a bigger number, <b>split</b> it into tens and ones, multiply each part, then <b>add</b>. For example, 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42. This is how the written method works too.',
  skills: ['Split into tens and ones', 'Multiply each part', 'Add the parts'],
  img: { src: 'img/p2/p2t07.webp', alt: 'Nang Kham, Min Thu, Saw Htoo and Thiri watch a giant paper balloon rise over the Shan hills' },
  explore: {
    setup: 'It is Tazaungdaing. Nang Kham\'s school in Nyaungshwe is taking pupils to Taunggyi to see the giant hot-air balloons. <b>3</b> small buses each carry <b>14</b> pupils. How many pupils are going? She only knows her tables up to 10 × 3.',
    art: () => areaSplit(10, 4, 3, { label: 'A rectangle 14 wide and 3 tall split into a 10 by 3 part making 30 and a 4 by 3 part making 12' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '14 × 3 isn\'t in my tables. Do I have to add 14 + 14 + 14?' },
      { who: 'leo', mood: 'teach', text: 'You could, but here\'s a faster way. Split 14 into <b>10</b> and <b>4</b>.' },
      { who: 'arjun', text: '10 × 3 = 30. And 4 × 3 = 12.' },
      { who: 'leo', mood: 'teach', text: 'Now add the two parts: 30 + 12 = <b>42</b> pupils. The picture shows both parts.' },
      { who: 'chloe', mood: 'happy', text: 'It works for bigger numbers too: 23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = <b>92</b>.' },
    ],
  },
  keys: [
    { title: 'Split the big number', text: '14 = 10 + 4. Keep the small number whole.' },
    { title: 'Multiply each part', text: '10 × 3 = 30 and 4 × 3 = 12.' },
    { title: 'Add the parts', text: '30 + 12 = 42, so 14 × 3 = 42.' },
    { title: 'Tens are easy', text: '20 × 4 is 2 tens × 4 = 8 tens = 80.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and multiply.',
      template: '12 × 4 = 10 × 4 + 2 × 4 = {0} + {1} = {2}', blanks: [{ answer: 40 }, { answer: 8 }, { answer: 48 }],
      hint: '10 × 4 = 40.', solution: ['10 × 4 = 40 and 2 × 4 = 8.', '40 + 8 = <b>48</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '30 × 5 = {0} &nbsp;&nbsp; 40 × 2 = {1}', blanks: [{ answer: 150 }, { answer: 80 }],
      hint: '30 × 5 is 3 tens × 5.', solution: ['3 tens × 5 = 15 tens = <b>150</b>.', '4 tens × 2 = 8 tens = <b>80</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out by splitting.',
      template: '13 × 3 = {0}', blanks: [{ answer: 39 }],
      hint: '10 × 3 + 3 × 3.', solution: ['30 + 9 = <b>39</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A parasol maker in Pathein uses <b>24</b> bamboo ribs for each parasol. How many ribs does she need for <b>5</b> parasols?',
      template: '{0} ribs', blanks: [{ answer: 120 }],
      hint: '20 × 5 and 4 × 5.', solution: ['20 × 5 = 100 and 4 × 5 = 20.', '100 + 20 = <b>120</b> ribs.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '16 × 2 = 10 × 2 + {0} × 2', blanks: [{ answer: 6 }],
      hint: '16 = 10 + ?', solution: ['16 = 10 + 6, so the missing number is <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a tea shop, one cup of milk tea costs <b>1,500 kyats</b>. Thiri\'s father buys <b>4</b> cups for his friends. How much does he pay?',
      template: '{0} kyats', blanks: [{ answer: 6000 }],
      hint: 'Split 1,500 into 1,000 and 500. Then find 1,000 × 4 and 500 × 4.', solution: ['1,000 × 4 = 4,000 and 500 × 4 = 2,000.', '4,000 kyats + 2,000 kyats = <b>6,000 kyats</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '123 × 3 = {0}', blanks: [{ answer: 369 }],
      hint: '100 × 3 + 20 × 3 + 3 × 3.', solution: ['300 + 60 + 9 = <b>369</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Min Thu says: "19 × 5 is 20 fives take away one five." Use his idea.',
      template: '19 × 5 = {0}', blanks: [{ answer: 95 }],
      hint: '20 × 5 = 100.', solution: ['20 × 5 = 100, and one five less: 100 − 5 = <b>95</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A village puts out chairs for an evening marionette show. There are <b>4</b> sections. Each section has <b>12</b> rows of <b>5</b> chairs. How many chairs are there?',
      template: '{0} chairs', blanks: [{ answer: 240 }],
      hint: 'First find the chairs in one section: 12 × 5.', solution: ['One section: 12 × 5 = 50 + 10 = 60 chairs.', '4 sections: 60 × 4 = <b>240</b> chairs.'] },
  ],
  adult: '<b>What it builds:</b> splitting a number into tens and ones, which is the reason the written method works.<br><b>Common mistakes:</b> multiplying only the ones (14 × 3 = 12); forgetting to add the parts.<br><b>Tip:</b> draw the rectangle, because each part of it is one easy multiplication. Or lay out 3 rows of 14 beans or tamarind seeds, and slide a chopstick in after the 10th bean in each row.',
};

// ---------- t08 · How division works ----------
const t08 = {
  id: 'p2t08',
  title: 'How Division Works',
  intro: 'To divide a bigger number, <b>split</b> it into parts that are easy to divide, divide each part, then <b>add</b> the answers. For example, 48 ÷ 2 = 40 ÷ 2 + 8 ÷ 2 = 20 + 4 = 24. Check by multiplying back: 24 × 2 = 48.',
  skills: ['Split into easy parts', 'Divide each part', 'Check by multiplying'],
  explore: {
    setup: '<b>2</b> teams want to play <i>phan khone</i>, jumping over a long rope made of rubber bands. They share <b>48</b> rubber bands equally to make their ropes. How many rubber bands does each team get?',
    art: () => split(48, ['40', '8'], { label: '48 split into 40 and 8' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '48 ÷ 2 is bigger than my tables go. Hmm.' },
      { who: 'leo', mood: 'teach', text: 'Split 48 into <b>40</b> and <b>8</b>. Both are easy to share by 2.' },
      { who: 'weiming', text: '40 ÷ 2 = 20 (4 tens shared by 2 is 2 tens). 8 ÷ 2 = 4.' },
      { who: 'leo', mood: 'teach', text: 'Add them: 20 + 4 = <b>24</b> rubber bands each. Check: 24 × 2 = 48 ✓' },
      { who: 'arjun', mood: 'happy', text: 'Sometimes a different split works better: 52 ÷ 4 = 40 ÷ 4 + 12 ÷ 4 = 10 + 3 = <b>13</b>.' },
    ],
  },
  keys: [
    { title: 'Split', text: 'Choose parts that divide easily, like 40 and 8 for ÷ 2.' },
    { title: 'Divide each part', text: '40 ÷ 2 = 20 and 8 ÷ 2 = 4.' },
    { title: 'Add', text: '20 + 4 = 24, so 48 ÷ 2 = 24.' },
    { title: 'Check', text: 'Multiply back: 24 × 2 = 48 ✓' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and divide.',
      template: '64 ÷ 2 = 60 ÷ 2 + 4 ÷ 2 = {0} + {1} = {2}', blanks: [{ answer: 30 }, { answer: 2 }, { answer: 32 }],
      hint: '6 tens shared by 2 is 3 tens.', solution: ['30 + 2 = <b>32</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '80 ÷ 4 = {0} &nbsp;&nbsp; 90 ÷ 3 = {1}', blanks: [{ answer: 20 }, { answer: 30 }],
      hint: '8 tens ÷ 4 = 2 tens.', solution: ['8 tens ÷ 4 = 2 tens = <b>20</b>.', '9 tens ÷ 3 = 3 tens = <b>30</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'For the sports day march, <b>36</b> pupils line up in <b>3</b> equal lines. How many pupils are in each line?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: '30 ÷ 3 + 6 ÷ 3.', solution: ['10 + 2 = <b>12</b> pupils.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Choose a good split.',
      template: '56 ÷ 4 = {0}', blanks: [{ answer: 14 }],
      hint: 'Try 40 and 16.', solution: ['40 ÷ 4 = 10 and 16 ÷ 4 = 4.', '10 + 4 = <b>14</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '{0} ÷ 5 = 12', blanks: [{ answer: 60 }],
      hint: 'Multiply back: 12 × 5.', solution: ['12 × 5 = 60, so the missing number is <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A shop in Yangon\'s Chinatown has <b>75</b> red envelopes for Chinese New Year. The shopkeeper puts them into bundles of <b>5</b>. How many bundles are there?',
      template: '{0} bundles', blanks: [{ answer: 15 }],
      hint: '50 ÷ 5 + 25 ÷ 5.', solution: ['10 + 5 = <b>15</b> bundles.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '248 ÷ 2 = {0}', blanks: [{ answer: 124 }],
      hint: '200 ÷ 2 + 40 ÷ 2 + 8 ÷ 2.', solution: ['100 + 20 + 4 = <b>124</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> friends eat Shan noodles and samusas together. The bill is <b>5,100 kyats</b>, and they share it equally. How much does each friend pay?',
      template: '{0} kyats', blanks: [{ answer: 1700 }],
      hint: 'Try 3,000 and 2,100.', solution: ['3,000 ÷ 3 = 1,000 and 2,100 ÷ 3 = 700.', '1,000 kyats + 700 kyats = <b>1,700 kyats</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A number divided by 4 is <b>23</b>. What is the number divided by 2?',
      template: '{0}', blanks: [{ answer: 46 }],
      hint: 'First find the number: 23 × 4.', solution: ['The number is 23 × 4 = 92.', '92 ÷ 2 = <b>46</b>.'] },
  ],
  adult: '<b>What it builds:</b> dividing a bigger number in easy parts. This is the idea behind long division.<br><b>Common mistakes:</b> splitting into parts that do not divide exactly (50 and 6 for ÷ 4); forgetting to add the answers.<br><b>Tip:</b> use real rubber bands or matchsticks in bundles of ten: share out the bundles first, then open a bundle if you need to. Always check by multiplying back.',
};

// ---------- S1 · Maths Story: the magic square lantern ----------
const S1 = {
  id: 'p2S1',
  title: 'The Magic Square Lantern',
  intro: 'A <b>magic square</b> is a grid of numbers where every <b>row</b>, every <b>column</b> and both <b>diagonals</b> add up to the <b>same total</b>. People have loved them for more than 2000 years. In a 3 × 3 square using 1 to 9, the magic total is <b>15</b> and the middle number is <b>5</b>.',
  skills: ['Find the magic total', 'Fill in missing numbers', 'Check every line'],
  explore: {
    setup: 'It is Thadingyut, the festival of lights. Min Thu and his friends visit his neighbour Grandpa Tun Tun to pay their respects. By his door hangs a paper lantern with a number puzzle on it. "Put 1 to 9 in the grid so that every row, column and diagonal adds up to the same number." Some numbers are already there. What are A, B and C?',
    art: () => magic([8, 'A', 6, 3, 5, 'B', 4, 'C', 2], { label: 'A 3 by 3 magic square: top row 8, A, 6; middle row 3, 5, B; bottom row 4, C, 2' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'First I need to know the magic total.' },
      { who: 'leo', mood: 'teach', text: 'Look for a full line. The diagonal 8, 5, 2 adds up to <b>15</b>. So every line must make 15.' },
      { who: 'weiming', text: 'Top row: 8 + A + 6 = 15, so A = <b>1</b>.' },
      { who: 'aisyah', text: 'Middle row: 3 + 5 + B = 15, so B = <b>7</b>. Bottom row: 4 + C + 2 = 15, so C = <b>9</b>.' },
      { who: 'leo', mood: 'happy', text: 'Check a column: 1 + 5 + 9 = 15 ✓. Every number 1 to 9 is used once. Grandpa Tun Tun will be proud!' },
    ],
  },
  keys: [
    { title: 'Magic total', text: 'Find one full line and add it up. Every line has the same total.' },
    { title: 'One blank at a time', text: 'Choose a line with only one missing number. Total − the others = the missing number.' },
    { title: '1 to 9 square', text: 'The total of 1 to 9 is 45. Three rows share it, so each row is 45 ÷ 3 = 15.' },
    { title: 'Check', text: 'Check every row, column and diagonal at the end.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Grandpa Tun Tun shows the children another lantern. Every line of its magic square adds up to <b>15</b>. What is A?',
      art: magic([2, 7, 6, 9, 5, 1, 4, 'A', 8], { label: 'Magic square: 2, 7, 6; 9, 5, 1; 4, A, 8' }),
      template: 'A = {0}', blanks: [{ answer: 3 }],
      hint: 'Bottom row: 4 + A + 8 = 15.', solution: ['4 + 8 = 12, and 15 − 12 = <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the magic total of this square?',
      art: magic([4, 9, 2, 3, 5, 7, 8, 1, 6], { label: 'Magic square: 4, 9, 2; 3, 5, 7; 8, 1, 6' }),
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Add any row.', solution: ['4 + 9 + 2 = <b>15</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Find A and B.',
      art: magic([6, 1, 8, 'A', 5, 3, 2, 'B', 4], { label: 'Magic square: 6, 1, 8; A, 5, 3; 2, B, 4' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 9, label: 'B' }],
      hint: 'Middle row for A, bottom row for B.', solution: ['A + 5 + 3 = 15, so A = <b>7</b>.', '2 + B + 4 = 15, so B = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This square uses 2 to 10. Every line has the same total. Find the total, then A.',
      art: magic([9, 'A', 7, 4, 6, 8, 5, 10, 3], { label: 'Magic square: 9, A, 7; 4, 6, 8; 5, 10, 3' }),
      template: 'total = {0}, A = {1}', blanks: [{ answer: 18, label: 'total' }, { answer: 2, label: 'A' }],
      hint: 'Add the middle row to get the total.', solution: ['4 + 6 + 8 = 18.', '9 + A + 7 = 18, so A = <b>2</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Fill in the missing numbers A, B and C.',
      art: magic([8, 3, 'A', 1, 'B', 9, 'C', 7, 2], { label: 'Magic square: 8, 3, A; 1, B, 9; C, 7, 2' }),
      template: 'A = {0}, B = {1}, C = {2}', blanks: [{ answer: 4, label: 'A' }, { answer: 5, label: 'B' }, { answer: 6, label: 'C' }],
      hint: 'Top row gives A. Middle row gives B.', solution: ['8 + 3 + A = 15, so A = 4.', '1 + B + 9 = 15, so B = 5.', 'C + 7 + 2 = 15, so C = 6. Check the diagonal 4 + 5 + 6 = 15 ✓'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Min Thu paints this square on his own paper lantern. Is it a magic square? Check every row, column and diagonal.',
      art: magic([2, 9, 4, 7, 5, 3, 6, 1, 8], { label: 'Square: 2, 9, 4; 7, 5, 3; 6, 1, 8' }),
      options: ['Yes', 'No'], answer: 0,
      hint: 'Rows, then columns, then the two diagonals.', solution: ['Rows: 15, 15, 15. Columns: 15, 15, 15.', 'Diagonals: 2 + 5 + 8 = 15 and 4 + 5 + 6 = 15. <b>Yes</b>, it is magic.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A magic square uses 1 to 9. The total of 1 + 2 + 3 + … + 9 is 45. Each row adds up to the same number. What is it?',
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Three rows share 45 equally.', solution: ['45 ÷ 3 = <b>15</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Thiri adds <b>10</b> to every number in a 1-to-9 magic square. It is still magic! What is the new magic total?',
      template: '{0}', blanks: [{ answer: 45 }],
      hint: 'Each line has 3 numbers, and each number got 10 bigger.', solution: ['Each line gets 3 × 10 = 30 bigger.', '15 + 30 = <b>45</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Only three numbers are given, and every line adds up to <b>15</b>. Find A (top right).',
      art: magic([2, null, 'A', null, 5, null, null, 3, null], { label: 'Square with 2 in the top left, 5 in the middle, 3 in the bottom middle, and A in the top right' }),
      template: 'A = {0}', blanks: [{ answer: 6 }],
      hint: 'First find the top middle number, using the middle column.',
      solution: ['Middle column: top middle + 5 + 3 = 15, so the top middle is 7.', 'Top row: 2 + 7 + A = 15, so A = <b>6</b>.'] },
  ],
  adult: '<b>What it builds:</b> adding three small numbers, finding a missing number, and checking every line patiently.<br><b>Common mistakes:</b> checking only the rows; forgetting the diagonals.<br><b>Tip:</b> write 1 to 9 on small pieces of paper so your child can move them around. There is really only one 1-to-9 magic square (with its turns and flips), and 5 is always in the middle.<br><b>Where the idea comes from:</b> in an old Chinese legend, the 3 × 3 magic square, called the <i>Lo Shu</i>, was seen on the back of a turtle.',
};

// ---------- L1 · Maths in Life: did Uncle really earn 1,500 kyats? ----------
const L1 = {
  id: 'p2L1',
  title: 'Did Uncle Really Earn 1,500 Kyats?',
  intro: 'When someone buys and sells the same thing several times, it is easy to get muddled. The trick is to add up <b>all the money that came in</b> and take away <b>all the money that went out</b>. Then the answer is clear.',
  skills: ['Money in, money out', 'Count each trade', 'Check with a table'],
  explore: {
    setup: 'At a weekend market in Yangon, Uncle Soe has a little stall of old things. He <b>buys</b> a small old marionette for <b>3,000 kyats</b> and <b>sells</b> it for <b>3,500 kyats</b>. Then he misses it, so he <b>buys</b> it back for <b>4,000 kyats</b> and finally <b>sells</b> it for <b>4,500 kyats</b>. Uncle says he earned 1,500 kyats. Auntie says he only earned 500 kyats. Who is right?',
    art: () => trades([['buy', 3000], ['sell', 3500], ['buy', 4000], ['sell', 4500]], { label: 'Uncle buys for 3,000 kyats, sells for 3,500 kyats, buys for 4,000 kyats, sells for 4,500 kyats' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Uncle thinks: 4,500 − 3,000 = 1,500. Auntie thinks the first 500 kyats was lost when he paid 4,000.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s count the money. Money <b>out</b>: 3,000 + 4,000 = <b>7,000</b> kyats. Money <b>in</b>: 3,500 + 4,500 = <b>8,000</b> kyats.' },
      { who: 'aisyah', text: '8,000 − 7,000 = <b>1,000</b> kyats. So they are both wrong!' },
      { who: 'leo', mood: 'teach', text: 'Another way: the first trade earned 3,500 − 3,000 = 500 kyats. The second trade earned 4,500 − 4,000 = 500 kyats. Altogether <b>1,000 kyats</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Uncle forgot he paid 4,000 kyats, not 3,000, the second time. Auntie forgot that each trade earned 500 kyats!' },
    ],
  },
  keys: [
    { title: 'Money in − money out', text: 'Add all the selling prices and all the buying prices, then subtract.' },
    { title: 'Trade by trade', text: 'Each buy-then-sell pair earns (sell − buy). Add the pairs.' },
    { title: 'A loss', text: 'If you sell for less than you paid, that trade loses money.' },
    { title: 'Write it down', text: 'A table of buys and sells stops you mixing things up.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Thiri buys a second-hand storybook for <b>600 kyats</b> and sells it for <b>900 kyats</b>. How much does she earn?',
      template: '{0} kyats', blanks: [{ answer: 300 }], hint: 'Selling price − buying price.', solution: ['900 kyats − 600 kyats = <b>300 kyats</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In the story, how much money did Uncle Soe <b>pay out</b> altogether?',
      template: '{0} kyats', blanks: [{ answer: 7000 }], hint: 'He bought the marionette twice.', solution: ['3,000 kyats + 4,000 kyats = <b>7,000 kyats</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How much money did Uncle Soe <b>take in</b> altogether?',
      template: '{0} kyats', blanks: [{ answer: 8000 }], hint: 'He sold the marionette twice.', solution: ['3,500 kyats + 4,500 kyats = <b>8,000 kyats</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Saw Htoo buys a kite for <b>2,000 kyats</b>, sells it for <b>2,500 kyats</b>, buys it back for <b>2,800 kyats</b> and sells it for <b>3,000 kyats</b>. How much does he earn altogether?',
      art: trades([['buy', 2000], ['sell', 2500], ['buy', 2800], ['sell', 3000]], { label: 'Buys for 2,000 kyats, sells for 2,500 kyats, buys for 2,800 kyats, sells for 3,000 kyats' }),
      template: '{0} kyats', blanks: [{ answer: 700 }], hint: 'Money in − money out.', solution: ['Money in: 2,500 + 3,000 = 5,500 kyats. Money out: 2,000 + 2,800 = 4,800 kyats.', '5,500 − 4,800 = <b>700 kyats</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Min Thu buys a spinning top for <b>500 kyats</b> and sells it for <b>800 kyats</b>. He buys it back for <b>1,000 kyats</b> and sells it for <b>900 kyats</b>. Did he earn or lose money, and how much?',
      options: ['Earned 200 kyats', 'Earned 400 kyats', 'Lost 100 kyats', 'Lost 200 kyats'], answer: 0,
      hint: 'First trade: 800 − 500. Second trade: 1,000 is more than 900.', solution: ['First trade: earned 300 kyats.', 'Second trade: lost 100 kyats.', 'Altogether: 300 − 100 = <b>earned 200 kyats</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nang Kham and her mother sell <i>khaw pote</i> (Shan sticky-rice cakes) at the five-day market. They pay <b>12,000 kyats</b> for the ingredients and sell <b>10</b> cakes at <b>2,000 kyats</b> each. How much do they earn?',
      template: '{0} kyats', blanks: [{ answer: 8000 }], hint: 'Money in: 10 × 2,000 kyats.', solution: ['Money in: 10 × 2,000 kyats = 20,000 kyats.', '20,000 kyats − 12,000 kyats = <b>8,000 kyats</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Uncle Soe buys an old lacquerware cup for <b>4,000 kyats</b>. He sells it for <b>5,000 kyats</b>, buys it back for <b>4,500 kyats</b> and sells it again for <b>6,000 kyats</b>. How much does he earn?',
      template: '{0} kyats', blanks: [{ answer: 2500 }], hint: 'Two trades: 5,000 − 4,000 and 6,000 − 4,500.', solution: ['1,000 + 1,500 = <b>2,500 kyats</b>.', 'Check: money in 11,000 kyats, money out 8,500 kyats, 11,000 − 8,500 = 2,500 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Thiri\'s uncle bought a cane chinlone ball, sold it for <b>8,000 kyats</b> and earned <b>1,500 kyats</b>. How much did he pay for it?',
      template: '{0} kyats', blanks: [{ answer: 6500 }], hint: 'Buying price + earnings = selling price.', solution: ['8,000 kyats − 1,500 kyats = <b>6,500 kyats</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In the hot season, a stall owner buys <b>3</b> palm-leaf fans at <b>1,500 kyats</b> each. She sells <b>2</b> of them at <b>2,000 kyats</b> each, and the last one at <b>1,000 kyats</b>. How much does she earn?',
      template: '{0} kyats', blanks: [{ answer: 500 }], hint: 'Money out: 3 × 1,500 kyats.', solution: ['Money out: 3 × 1,500 = 4,500 kyats.', 'Money in: 2 × 2,000 + 1,000 = 5,000 kyats.', '5,000 − 4,500 = <b>500 kyats</b>.'] },
  ],
  adult: '<b>What it builds:</b> keeping track of money in and money out, step by step.<br><b>Common mistakes:</b> subtracting the first buying price from the last selling price; thinking that the second purchase "cancels" the first profit.<br><b>Tip:</b> act it out with paper notes you draw together (500, 1,000 and 5,000 kyats). Let one person be the shop, make each trade, and count the notes at the end.<br><b>Where the idea comes from:</b> this is a classic "buy and sell twice" puzzle that has confused grown-ups for generations.',
};

export default { p2t06: t06, p2t07: t07, p2t08: t08, p2S1: S1, p2L1: L1 };
