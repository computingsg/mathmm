// Unit 8 · Make a Supposition (t21, t22) and the Maths Story S3 — original content, Myanmar context.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HF = 'font-family="Cabin, sans-serif" font-weight="800"';
const NF = 'font-family="Cabin, sans-serif" font-weight="800"';

/* ===================== shared helpers ===================== */
function tbl(head, rows, caption = '', compact = false) {
  const pad = compact ? ' style="padding:5px 8px"' : '';
  const cell = (c, tag) => (c && typeof c === 'object') ? `<${tag} class="${c.cls || ''}"${pad}>${c.v}</${tag}>` : `<${tag}${pad}>${c}</${tag}>`;
  return `<table class="tbl"${compact ? ' style="font-size:15px"' : ''}>${head ? `<thead><tr>${head.map(h => cell(h, 'th')).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => cell(c, i === 0 ? 'th' : 'td')).join('')}</tr>`).join('')}</tbody></table>${caption ? `<small>${caption}</small>` : ''}`;
}
const H = v => ({ v, cls: 'hl' });
// Step pictures must not widen the speech bubble on phones: this wrapper adds no width of its own.
const fit = html => `<div style="width:0;min-width:100%;overflow-x:auto">${html}</div>`;

/* ---------- t21 helpers: chickens and rabbits ---------- */
function chicken(x, y, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-6 18 v16 m-6 4 l6 -4 l6 4 M8 18 v16 m-6 4 l6 -4 l6 4" fill="none" stroke="#e08a1e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-18 -2 q-16 -16 -10 -30 q8 10 18 16z" fill="#fff" ${S}/>
    <ellipse cx="0" cy="4" rx="24" ry="18" fill="#fff" ${S}/>
    <path d="M-12 0 q10 16 22 2" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M12 -26 q2 -10 7 -4 q3 -9 7 -2 q6 -5 5 5z" fill="#cf3f2e" ${S} stroke-width="2"/>
    <circle cx="20" cy="-16" r="11" fill="#fff" ${S}/>
    <path d="M30 -19 l10 3 l-10 4z" fill="#e8b341" ${S} stroke-width="2"/>
    <path d="M30 -11 q3 9 -4 7z" fill="#cf3f2e"/>
    <circle cx="23" cy="-18" r="2.4" fill="${INK}"/></g>`;
}
function rabbit(x, y, s = 1, flip = false) {
  const fur = '#e9e4f2', dk = '#d3cce3';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${[-18, -8, 6, 15].map(lx => `<rect x="${lx - 4}" y="14" width="9" height="22" rx="4" fill="${dk}" ${S} stroke-width="2.4"/>`).join('')}
    <circle cx="-24" cy="2" r="7" fill="#fff" ${S} stroke-width="2.4"/>
    <ellipse cx="0" cy="6" rx="25" ry="16" fill="${fur}" ${S}/>
    <ellipse cx="13" cy="-36" rx="5.5" ry="16" transform="rotate(-14 13 -36)" fill="${fur}" ${S} stroke-width="2.4"/>
    <ellipse cx="13" cy="-36" rx="2.2" ry="10" transform="rotate(-14 13 -36)" fill="#ffb3c4"/>
    <ellipse cx="26" cy="-34" rx="5.5" ry="16" transform="rotate(14 26 -34)" fill="${fur}" ${S} stroke-width="2.4"/>
    <ellipse cx="26" cy="-34" rx="2.2" ry="10" transform="rotate(14 26 -34)" fill="#ffb3c4"/>
    <circle cx="20" cy="-10" r="12" fill="${fur}" ${S}/>
    <circle cx="24" cy="-12" r="2.4" fill="${INK}"/><circle cx="31" cy="-7" r="2.6" fill="#d9707a"/>
    <path d="M30 -4 l9 -2 M30 -3 l9 3" stroke="${INK}" stroke-width="1.4"/></g>`;
}
// A row of heads. The first r animals get 2 extra (coral) legs: the "swap" picture of the supposition method.
function legsPic(n, r = 0, label = '') {
  const w = 31, W = n * w + 12;
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 6 + w * i + w / 2, rab = i < r;
    g += `<path d="M${x - 4} 28 L${x - 5} 58 M${x + 4} 28 L${x + 5} 58" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (rab) g += `<path d="M${x - 8} 26 L${x - 11} 58 M${x + 8} 26 L${x + 11} 58" stroke="#cf3f2e" stroke-width="3.5" stroke-linecap="round"/>
      <text x="${x}" y="76" text-anchor="middle" ${NF} font-size="13" fill="#d6453a">+2</text>`;
    g += rab ? `<ellipse cx="${x - 4}" cy="4" rx="3" ry="8" fill="#e9e4f2" ${S} stroke-width="2"/><ellipse cx="${x + 4}" cy="4" rx="3" ry="8" fill="#e9e4f2" ${S} stroke-width="2"/>`
      : `<path d="M${x - 5} 10 q2 -8 5 -3 q3 -7 6 1z" fill="#cf3f2e" ${S} stroke-width="1.8"/>`;
    g += `<circle cx="${x}" cy="19" r="10" fill="${rab ? '#e9e4f2' : '#fff3b0'}" ${S} stroke-width="2.4"/>`;
  }
  return svg(`0 -6 ${W} ${r ? 90 : 72}`, g, label, `style="max-width:${Math.round(W * 1.05)}px"`);
}
function fence(x, y, w, h = 56) {
  let g = `<rect x="${x}" y="${y + 10}" width="${w}" height="9" rx="3" fill="#d9a36b" ${S} stroke-width="2.4"/><rect x="${x}" y="${y + h - 22}" width="${w}" height="9" rx="3" fill="#d9a36b" ${S} stroke-width="2.4"/>`;
  for (let px = x + 6; px <= x + w - 6; px += 38) g += `<rect x="${px - 5}" y="${y}" width="10" height="${h}" rx="3" fill="#c98b55" ${S} stroke-width="2.4"/>`;
  return g;
}
function bike(x, y, s = 1, three = false, c = '#3f7fb0') {
  const wh = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`;
  // three: a trishaw (sai-kar), a bicycle with a side car: two seats back to back on a third wheel
  const side = `<path d="M-27 2 h54 l-5 -18 h-44z" fill="#e8b341" ${S} stroke-width="2.6"/><path d="M-3 -34 h6 v18 h-6z" fill="#c98b55" ${S} stroke-width="2.4"/><path d="M-20 -16 h16 M4 -16 h16" stroke="#cf3f2e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="8" r="12" fill="#fffdf6"/>${wh(0, 8, 12)}`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${wh(-34, 0, 15)}${wh(34, 0, 15)}
    <path d="M-34 0 L-6 0 L18 -30 L-18 -30 Z M-6 0 L-21 -39 M34 0 L21 -41" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-29 -41 h16 M15 -43 l12 -4" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>${three ? side : ''}</g>`;
}

/* ===================== Topic 21 ===================== */
const t21 = {
  id: 't21',
  title: 'Chickens and Rabbits',
  intro: 'Count the heads, count the legs… then work out how many of each animal there are! The <b>supposition method</b> cracks these puzzles without endless guessing.',
  skills: ['Supposition', 'Reasoning', 'Checking'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff6e4"/>
    <path d="M0 168 q180 -22 360 0 v32 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#bde6a8"/>
    <rect x="66" y="14" width="228" height="50" rx="12" fill="#fff" ${S}/>
    <text x="180" y="47" text-anchor="middle" ${HF} font-size="23" fill="${INK}">10 heads · 28 legs</text>
    ${chicken(88, 140, 1.35)}${rabbit(262, 140, 1.35, true)}
    <text x="180" y="150" text-anchor="middle" ${HF} font-size="56" fill="#7a3f7d">?</text>
    <text x="180" y="206" text-anchor="middle" ${NF} font-size="15" fill="#2c7a3e">How many of each?</text>`, 'A chicken and a rabbit under a sign saying 10 heads and 28 legs'),
  explore: {
    setup: 'In the cool season, the friends visit Mi Cho\'s grandparents in a village near <b>Mawlamyine</b>. Behind their wooden house, chickens and rabbits share one bamboo pen. Everything keeps running about! Saw Htoo counts <b>10 heads</b>. Thiri crouches down and counts <b>28 legs</b>.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#e8f6ff"/>
      ${A.cloud(14, 16, .7)}${A.cloud(236, 30, .6)}
      <path d="M0 150 q170 -18 340 0 v130 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#bde6a8"/>
      ${A.tree(170, 150, .5)}
      ${kid('arjun', { x: 70, y: 92, s: .74, pose: 'think', mood: 'think' })}${kid('chloe', { x: 270, y: 92, s: .74, pose: 'wave', flip: true })}
      ${fence(12, 146, 316, 60)}
      ${chicken(52, 262, .62)}${rabbit(118, 258, .62)}${chicken(178, 266, .62, true)}${rabbit(236, 262, .62, true)}${chicken(296, 258, .62, true)}
      <rect x="108" y="26" width="124" height="34" rx="8" fill="#fff" ${S} stroke-width="2.4"/>
      <text x="170" y="49" text-anchor="middle" ${HF} font-size="15" fill="#2c7a3e">Mi Cho\'s farm</text>`, 'Saw Htoo and Thiri beside a village pen with chickens and rabbits'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'How many chickens and how many rabbits are there? I could guess and check… but that might take ages.' },
      { who: 'leo', text: 'Let\'s make a <b>supposition</b>. Suppose all 10 animals were chickens. Each chicken has 2 legs, so there would be 10 × 2 = <b>20 legs</b>.', art: () => legsPic(10, 0, 'Ten heads, each with 2 legs: 20 legs') },
      { who: 'chloe', text: 'But I counted <b>28</b> legs. Our supposition is 28 − 20 = <b>8 legs short</b>!' },
      { who: 'leo', text: 'Now swap one chicken for a rabbit. The number of heads stays at 10, but we <b>gain 2 legs</b>, because a rabbit has 4 − 2 = 2 more legs than a chicken.',
        art: () => tbl(['Rabbits', 'Chickens', 'Legs'], [['0', '10', '20'], ['1', '9', '22'], ['2', '8', '24'], ['3', '7', '26'], [H('4'), H('6'), H('<b>28</b>')]], 'Every swap adds 2 legs.', true) },
      { who: 'weiming', text: 'We are 8 legs short, and each swap adds 2 legs. 8 ÷ 2 = 4 swaps. So there are <b>4 rabbits</b> and 10 − 4 = <b>6 chickens</b>!', art: () => legsPic(10, 4, 'Four of the animals get 2 extra legs each: 28 legs') },
      { who: 'aisyah', text: 'Check: 6 × 2 + 4 × 4 = 12 + 16 = 28 legs ✓. We can also suppose they were <b>all rabbits</b>: 10 × 4 = 40 legs. That is 12 legs too many. 12 ÷ 2 = 6 chickens. Same answer!' },
      { who: 'leo', text: 'The supposition method works whenever two kinds of things are counted together: bicycles and trishaws, small boats and big boats, 2-point and 3-point baskets… <b>Suppose</b> they are all one kind, find the <b>difference</b>, then <b>divide</b> by the change for each swap.' },
    ],
  },
  keys: [
    { title: 'Suppose they are all the same', text: 'Pretend every item is the same kind, e.g. all chickens. Work out the total you would get.' },
    { title: 'Find the difference', text: 'Compare with the real total. All chickens: 20 legs. Real: 28 legs. Difference: 8 legs.' },
    { title: 'Divide by the change per swap', text: 'One swap changes the total by 4 − 2 = 2 legs. 8 ÷ 2 = 4 swaps, so there are <b>4 of the other kind</b> (rabbits).' },
    { title: 'Check both facts', text: 'Your answer must give the right number of heads <b>and</b> the right number of legs. Careful: supposing "all chickens" finds the <b>rabbits</b> first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mi Cho\'s uncle next door also keeps chickens and rabbits in one pen. There are <b>12 heads</b> and <b>32 legs</b>. Fill in the steps.',
      template: 'If all 12 animals were chickens, there would be {0} legs.<br>That is {1} legs fewer than the real number.<br>So there are {2} rabbits and {3} chickens.',
      blanks: [{ answer: 24, size: 'sm' }, { answer: 8, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 8, size: 'sm' }],
      hint: 'All chickens: 12 × 2 legs. Each rabbit has 2 more legs than a chicken.',
      solution: ['Suppose all were chickens: 12 × 2 = 24 legs.', 'Legs short: 32 − 24 = 8.', 'Each swap from a chicken to a rabbit adds 2 legs: 8 ÷ 2 = <b>4 rabbits</b>.', 'Chickens: 12 − 4 = <b>8</b>. Check: 8 × 2 + 4 × 4 = 16 + 16 = 32 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'U Kyaw has a repair shop in <b>Pathein</b>. Today 20 bicycles and trishaws are waiting to be mended. Altogether they have <b>47 wheels</b>. How many of each are there?',
      art: svg('0 0 340 108', `${bike(84, 62, 1.05, false, '#3f7fb0')}${bike(250, 62, 1.05, true, '#cf3f2e')}<text x="84" y="101" text-anchor="middle" ${NF} font-size="15" fill="${INK}">bicycle: 2 wheels</text><text x="250" y="101" text-anchor="middle" ${NF} font-size="15" fill="${INK}">trishaw: 3 wheels</text>`, 'A bicycle with 2 wheels and a trishaw with 3 wheels', 'style="max-width:340px"'),
      template: '{0} bicycles and {1} trishaws', blanks: [{ answer: 13, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: 'Suppose all 20 were bicycles. How many wheels would that be? Each trishaw has 1 more wheel than a bicycle.',
      solution: ['Suppose all 20 were bicycles: 20 × 2 = 40 wheels.', 'Wheels short: 47 − 40 = 7.', 'Each trishaw has 3 − 2 = 1 more wheel, so there are 7 ÷ 1 = <b>7 trishaws</b>.', 'Bicycles: 20 − 7 = <b>13</b>. Check: 13 × 2 + 7 × 3 = 26 + 21 = 47 ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Before <b>Thadingyut</b>, when young people pay respect to their elders, Min Thu\'s mother buys <b>15</b> gifts for the older people in the family. Some gifts cost <b>2,000 kyats</b> each and the rest cost <b>5,000 kyats</b> each. She pays <b>51,000 kyats</b> altogether. How many of each gift does she buy?',
      template: '{0} gifts at 2,000 kyats and {1} gifts at 5,000 kyats', blanks: [{ answer: 8, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: 'Suppose all 15 gifts cost 2,000 kyats. How much money is missing? Each 5,000-kyat gift costs 3,000 kyats more than a 2,000-kyat gift.',
      solution: ['Suppose all 15 gifts cost 2,000 kyats: 15 × 2,000 = 30,000 kyats.', 'Missing: 51,000 − 30,000 = 21,000 kyats.', 'Swapping a 2,000-kyat gift for a 5,000-kyat gift adds 3,000 kyats: 21,000 ÷ 3,000 = <b>7</b> gifts at 5,000 kyats.', 'Gifts at 2,000 kyats: 15 − 7 = <b>8</b>. Check: 8 × 2,000 + 7 × 5,000 = 16,000 + 35,000 = 51,000 kyats ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At <b>Inle Lake</b>, 72 people set off in 15 boats to watch the leg-rowing races. Some boats carry <b>4</b> passengers and the rest carry <b>6</b> passengers. Every boat is full. How many of the boats carry 6 passengers?',
      template: '{0} boats with 6 passengers', blanks: [{ answer: 6, size: 'sm' }],
      hint: 'Suppose all 15 boats carried 4 passengers. How many people would be left on the jetty?',
      solution: ['Suppose all 15 boats carried 4 passengers: 15 × 4 = 60 seats.', 'People without a seat: 72 − 60 = 12.', 'Changing a 4-passenger boat into a 6-passenger boat gives 2 more seats: 12 ÷ 2 = <b>6</b> boats with 6 passengers.', 'Check: 9 boats × 4 + 6 boats × 6 = 36 + 36 = 72 ✓'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'In a basketball match between two classes, Zaw Zaw scores <b>33 points</b> from <b>14 baskets</b>. Each basket is worth either 2 points or 3 points. How many <b>3-point</b> baskets does he score?',
      options: ['5', '7', '9', '11'], answer: 0,
      hint: 'Suppose all 14 baskets were 2-pointers. How many points short is that?',
      solution: ['Suppose all 14 baskets were 2-pointers: 14 × 2 = 28 points.', 'Points short: 33 − 28 = 5.', 'Each 3-pointer is worth 1 point more, so there are 5 ÷ 1 = <b>5</b> three-point baskets (and 9 two-point baskets).', 'Check: 9 × 2 + 5 × 3 = 18 + 15 = 33 ✓ (9 is the number of 2-point baskets, a common slip!)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A <b>quiz contest</b> in the school hall in Mawlamyine has 20 questions. A correct answer earns <b>5 points</b>. A wrong answer <b>loses 2 points</b>. Mi Cho answers every question and scores <b>72 points</b>. How many questions does she get right?',
      template: '{0} correct answers', blanks: [{ answer: 16, size: 'sm' }],
      hint: 'Suppose she got all 20 right. Each wrong answer does not just miss 5 points; it also takes away 2. How much does one wrong answer cost her?',
      solution: ['Suppose all 20 answers were correct: 20 × 5 = 100 points.', 'Points short: 100 − 72 = 28.', 'Each wrong answer loses the 5 points <b>and</b> takes away 2 more: it costs 5 + 2 = 7 points.', 'Wrong answers: 28 ÷ 7 = 4. Correct answers: 20 − 4 = <b>16</b>.', 'Check: 16 × 5 − 4 × 2 = 80 − 8 = 72 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Uncle Aung Aung takes <b>300</b> small clay pots by boat from the potters of <b>Twante</b> to a shop in Yangon. He is paid <b>200 kyats</b> for each pot that arrives safely, but he must pay <b>1,000 kyats</b> for each pot that breaks. He receives <b>54,000 kyats</b> altogether. How many pots broke?',
      template: '{0} pots broke', blanks: [{ answer: 5, size: 'sm' }],
      hint: 'Suppose no pots broke. How much would he get? With one broken pot he misses the 200 kyats and also pays 1,000 kyats.',
      solution: ['Suppose all 300 pots arrived safely: 300 × 200 = 60,000 kyats.', 'He is short by 60,000 − 54,000 = 6,000 kyats.', 'Each broken pot: he misses 200 kyats and pays 1,000 kyats, so it costs him 1,200 kyats.', 'Broken pots: 6,000 ÷ 1,200 = <b>5</b>.', 'Check: 295 × 200 = 59,000, and 59,000 − 5 × 1,000 = 54,000 kyats ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In the busy month before Thingyan, U Kyaw\'s repair shop mends <b>bicycles</b> (2 wheels), <b>trishaws</b> (3 wheels) and <b>snack carts</b> (4 wheels). He mends 30 of them, with <b>78 wheels</b> altogether. There are as many trishaws as snack carts. How many <b>bicycles</b> are there?',
      template: '{0} bicycles', blanks: [{ answer: 18, size: 'sm' }],
      hint: 'Group one trishaw with one snack cart: that pair has 7 wheels. Suppose all 30 were bicycles, then swap 2 bicycles for one pair at a time.',
      solution: ['Trishaws and snack carts come in pairs: 1 trishaw + 1 snack cart have 3 + 4 = 7 wheels.', 'Suppose all 30 were bicycles: 30 × 2 = 60 wheels. Short: 78 − 60 = 18 wheels.', 'Swapping 2 bicycles (4 wheels) for one pair (7 wheels) adds 3 wheels.', 'Number of pairs: 18 ÷ 3 = 6. So 6 trishaws and 6 snack carts.', 'Bicycles: 30 − 6 − 6 = <b>18</b>. Check: 18 × 2 + 6 × 3 + 6 × 4 = 36 + 18 + 24 = 78 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A practice round for a maths contest has 15 questions. A correct answer earns <b>6 points</b>, a wrong answer <b>loses 2 points</b> and a blank earns <b>0 points</b>. Khine scores <b>62 points</b>. She left exactly as many questions blank as she got wrong. How many did she get right?',
      template: '{0} correct answers', blanks: [{ answer: 11, size: 'sm' }],
      hint: 'Wrong answers and blanks come in pairs. Suppose all 15 were correct. How many points does it cost to change 2 correct answers into 1 wrong answer and 1 blank?',
      solution: ['Suppose all 15 answers were correct: 15 × 6 = 90 points. Short: 90 − 62 = 28 points.', 'Change 2 correct answers (12 points) into 1 wrong (−2) and 1 blank (0). That costs 12 + 2 = 14 points.', 'Number of such pairs: 28 ÷ 14 = 2. So 2 wrong answers and 2 blanks.', 'Correct answers: 15 − 2 − 2 = <b>11</b>.', 'Check: 11 × 6 − 2 × 2 = 66 − 4 = 62 ✓'] },
  ],
  adult: '<b>What it builds:</b> making a sensible supposition, seeing how far it is from the facts, and correcting it step by step. This goes beyond what most Grade 4 classes meet, so take it slowly. <b>Where the idea comes from:</b> a puzzle about pheasants and rabbits in one cage appears in a Chinese maths book more than 1,500 years old. <b>Common mistakes:</b> dividing the difference by 4 (the legs of a rabbit) instead of by 2 (the <i>difference</i> for each swap); forgetting that supposing "all chickens" finds the number of <b>rabbits</b> first; in quiz-score problems, using 2 instead of 5 + 2 = 7 for the cost of one wrong answer. <b>Tip:</b> lay out 10 bottle caps as animals and give each one 2 beans for legs. Then add 2 more beans to one cap at a time until there are 28 beans. After that, let your child find the same answer by dividing.',
};

/* ---------- t22 helpers ---------- */
function star(x, y, r, c = '#e8b341', rot = 0) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; }
  return `<path d="${d}Z" fill="${c}" ${S} stroke-width="2" transform="rotate(${rot} ${x} ${y})"/>`;
}
// n equal unit squares, split into coloured segments: segs [{k, c, t}]
function unitBar(n, segs, { u = 25, label = '' } = {}) {
  let g = '', i = 0;
  const x0 = 6, W = n * u + 12;
  for (const sg of segs) {
    for (let j = 0; j < sg.k; j++) g += `<rect x="${x0 + (i + j) * u}" y="6" width="${u}" height="30" fill="${sg.c}" ${S} stroke-width="2.2"/>`;
    const a = x0 + i * u, b = x0 + (i + sg.k) * u;
    if (sg.t) g += `<path d="M${a + 2} 44 v6 h${b - a - 4} v-6" fill="none" stroke="${INK}" stroke-width="2"/><text x="${(a + b) / 2}" y="70" text-anchor="middle" ${NF} font-size="17" fill="${INK}">${sg.t}</text>`;
    i += sg.k;
  }
  return svg(`0 0 ${W} 78`, g, label, `style="max-width:${W + 20}px"`);
}

/* ===================== Topic 22 ===================== */
const t22 = {
  id: 't22',
  title: 'Trying Out Specific Numbers',
  intro: 'Some problems never tell you the total: "a tank", "a batch", "her money". The trick? <b>Suppose</b> a friendly number for it, and the problem becomes easy!',
  skills: ['Supposition', 'Common multiples', 'Rates'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e9f7ff"/>
    <rect x="14" y="34" width="132" height="12" rx="5" fill="#b9c3d6" ${S} stroke-width="2.4"/><rect x="128" y="34" width="14" height="30" rx="4" fill="#b9c3d6" ${S} stroke-width="2.4"/>
    <rect x="216" y="34" width="54" height="12" rx="5" fill="#b9c3d6" ${S} stroke-width="2.4"/><rect x="216" y="34" width="14" height="30" rx="4" fill="#b9c3d6" ${S} stroke-width="2.4"/>
    <path d="M135 66 v50 M223 66 v70" stroke="#3f7fb0" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 6"/>
    <rect x="110" y="80" width="140" height="122" rx="10" fill="#fff" ${S}/>
    <rect x="112" y="138" width="136" height="62" rx="8" fill="#8cc9ff"/>
    <path d="M112 140 q17 -7 34 0 t34 0 t34 0 t34 0" fill="none" stroke="#fff" stroke-width="3"/>
    <rect x="110" y="80" width="140" height="122" rx="10" fill="none" ${S}/>
    <text x="180" y="122" text-anchor="middle" ${HF} font-size="26" fill="${INK}">? L</text>
    <text x="22" y="26" ${NF} font-size="15" fill="${INK}">Tap A: 4 h</text><text x="206" y="26" ${NF} font-size="15" fill="${INK}">Tap B: 12 h</text>
    <g transform="rotate(6 312 132)"><rect x="268" y="92" width="88" height="82" rx="4" fill="#fff3b0" ${S} stroke-width="2.4"/>
      <text x="312" y="120" text-anchor="middle" ${HF} font-size="16" fill="#7a3f7d">Suppose</text><text x="312" y="140" text-anchor="middle" ${HF} font-size="16" fill="#7a3f7d">it holds</text><text x="312" y="162" text-anchor="middle" ${HF} font-size="20" fill="#d6453a">12 L!</text></g>`, 'Two taps filling a tank of unknown size, with a note saying suppose it holds 12 litres'),
  img: { src: 'img/p4/t22.webp', alt: 'Nang Kham and Saw Htoo fold paper stars for Thadingyut under Grandma Khin’s house on posts in Nyaungshwe' },
  explore: {
    setup: '<b>Thadingyut</b>, the festival of lights, is coming. The neighbours in Nyaungshwe want a batch of paper stars to hang among the lanterns, so everyone gathers in the shady space under Grandma Khin\'s house on posts. <b>Nang Kham</b> can fold the whole batch by herself in <b>3 hours</b>. <b>Saw Htoo</b> needs <b>6 hours</b>. Nobody has said how many stars are in the batch!',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef4fb"/>
      <rect x="0" y="0" width="340" height="40" rx="20" fill="#d9e3f2"/>
      <rect x="18" y="40" width="26" height="250" fill="#f3e3c8" ${S} stroke-width="2.4"/><rect x="296" y="40" width="26" height="250" fill="#f3e3c8" ${S} stroke-width="2.4"/>
      <path d="M44 52 q126 40 252 0" fill="none" stroke="${INK}" stroke-width="2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 62 + i * 29, y = 52 + 40 * (1 - Math.pow((x - 170) / 126, 2)) * .5; return `<path d="M${x - 10} ${y} h20 l-10 18z" fill="${['#e8b341', '#7a3f7d', '#5b8f3a', '#cf3f2e'][i % 4]}" ${S} stroke-width="2"/>`; }).join('')}
      ${kid('aisyah', { x: 100, y: 112, s: .8, pose: 'wave' })}${kid('arjun', { x: 242, y: 112, s: .8, pose: 'think', mood: 'think', flip: true })}
      ${A.table(40, 184, 260)}
      <path d="M44 196 h252 v44 q-126 10 -252 0z" fill="#fff" ${S}/><path d="M44 196 h252 v14 h-252z" fill="#1f7a74" ${S} stroke-width="2.4"/>
      ${star(96, 174, 11, '#e8b341', 10)}${star(124, 176, 9, '#cf3f2e', -8)}${star(150, 173, 11, '#7a3f7d', 4)}${star(212, 175, 10, '#5b8f3a', -12)}${star(240, 173, 11, '#3f7fb0', 6)}
      <text x="170" y="282" text-anchor="middle" ${HF} font-size="18" fill="${INK}">How many stars?</text>`, 'Nang Kham and Saw Htoo folding paper stars under a house on posts'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'If we fold together, how long will it take? We don\'t even know how many stars there are!' },
      { who: 'leo', text: 'When a number is missing, <b>suppose</b> one! Choose a number that divides nicely by both 3 and 6. Let\'s suppose the batch has <b>12 stars</b>.' },
      { who: 'aisyah', text: 'Then in 1 hour I fold 12 ÷ 3 = <b>4 stars</b>, and Saw Htoo folds 12 ÷ 6 = <b>2 stars</b>. Together we fold 4 + 2 = <b>6 stars</b> every hour.' },
      { who: 'weiming', text: '12 stars ÷ 6 stars per hour = <b>2 hours</b>. Done!' },
      { who: 'chloe', mood: 'think', text: 'But what if the real batch has 60 stars, or 300? Does the answer change? Let\'s test a few:',
        art: () => tbl(['Stars in the batch', '12', '60', '300'], [['Nang Kham in 1&nbsp;h', '4', '20', '100'], ['Saw Htoo in 1&nbsp;h', '2', '10', '50'], ['Together in 1&nbsp;h', '6', '30', '150'], ['Time together', H('2&nbsp;h'), H('2&nbsp;h'), H('2&nbsp;h')]], '', true) },
      { who: 'leo', text: 'It is <b>always 2 hours</b>! The size of the batch does not matter, so we may suppose any number we like. The smartest choice is a <b>common multiple</b> of the numbers in the problem, so that everything divides exactly.' },
      { who: 'arjun', text: 'It works for fractions too. To compare [[f:1/3]] and [[f:1/4]] of something, suppose there are 12 of them: [[f:1/3]] of 12 is 4 and [[f:1/4]] of 12 is 3.',
        art: () => unitBar(12, [{ k: 4, c: '#c9bdff', t: '⅓ → 4' }, { k: 3, c: '#ffd2cc', t: '¼ → 3' }, { k: 5, c: '#fff', t: '5 left' }], { label: 'A bar of 12 units: 4, 3 and 5 units' }) },
    ],
  },
  keys: [
    { title: 'No total? Suppose one!', text: 'If a problem only gives times, fractions or "times as much", choose a number for the unknown amount.' },
    { title: 'Pick a common multiple', text: '3 hours and 6 hours: suppose 6 or 12. [[f:1/3]] and [[f:1/4]]: suppose 12. Then everything divides exactly.' },
    { title: 'How much in 1 hour?', text: 'Total ÷ time = amount done in 1 hour. When people or taps work together, <b>add</b> the amounts for 1 hour.' },
    { title: 'Same answer every time', text: 'The answer does not depend on the number you chose. Try a second number to check!' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At the <b>five-day market</b> near Inle Lake, Daw Lin spends [[f:1/3]] of her money on rice and [[f:1/4]] of her money on fish. What fraction of her money is left? Give your answer in its simplest form.',
      template: '{f:0,1} of her money is left', blanks: [{ answer: 5, label: 'numerator' }, { answer: 12, label: 'denominator' }],
      hint: 'Suppose she has 12,000 kyats (12 can be divided by 3 and by 4). How many kyats does she spend on each thing?',
      solution: ['Suppose Daw Lin has 12,000 kyats.', 'Rice: [[f:1/3]] of 12,000 kyats = 4,000 kyats. Fish: [[f:1/4]] of 12,000 kyats = 3,000 kyats.',
        unitBar(12, [{ k: 4, c: '#c9bdff', t: '4,000' }, { k: 3, c: '#ffd2cc', t: '3,000' }, { k: 5, c: '#fff', t: '5,000 left' }], { label: 'A bar of 12,000 kyats split into 4,000, 3,000 and 5,000 kyats' }),
        'Left: 12,000 − 4,000 − 3,000 = 5,000 kyats, which is [[f:5/12]] of 12,000 kyats.', 'So <b>[[f:5/12]]</b> of her money is left. (Try supposing 24,000 kyats: 8,000 + 6,000 spent, 10,000 left, and [[f:10/24]] = [[f:5/12]] ✓)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At the shop by the school gate, an exercise book costs <b>3 times</b> as much as a pencil. A woven <b>Shan bag</b> costs <b>5 times</b> as much as an exercise book. With the money for <b>2 Shan bags</b>, how many pencils can you buy?',
      template: '{0} pencils', blanks: [{ answer: 30 }],
      hint: 'No prices are given, so suppose a pencil costs 1,000 kyats. Then work out the exercise book and the Shan bag.',
      solution: ['Suppose a pencil costs 1,000 kyats.', 'An exercise book costs 3 × 1,000 = 3,000 kyats. A Shan bag costs 5 × 3,000 = 15,000 kyats.', '2 Shan bags cost 2 × 15,000 = 30,000 kyats.', '30,000 kyats buys 30,000 ÷ 1,000 = <b>30 pencils</b>. (Supposing the pencil costs 500 kyats gives the same answer!)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A sandy road lined with toddy palms joins two villages near <b>Bagan</b>. Zaw Zaw walks the whole road in <b>12 minutes</b>. Khine cycles it in <b>4 minutes</b>. They start from opposite ends at the same time. After how many minutes do they meet?',
      template: 'They meet after {0} minutes', blanks: [{ answer: 3, size: 'sm' }],
      hint: 'Suppose the road is 1,200 m long. How many metres does each of them cover in 1 minute? How much of the gap closes every minute?',
      solution: ['Suppose the road is 1,200 m long.', 'In 1 minute, Zaw Zaw walks 1,200 ÷ 12 = 100 m and Khine cycles 1,200 ÷ 4 = 300 m.', 'Together they close 100 + 300 = 400 m of the gap every minute.', 'Time to meet: 1,200 ÷ 400 = <b>3 minutes</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the hot season, a school near <b>Mandalay</b> stores water in a big tank. <b>Tap A</b> alone fills it in <b>4 hours</b>. <b>Tap B</b> alone fills it in <b>12 hours</b>. How long do the two taps take to fill the empty tank together?',
      template: '{0} hours', blanks: [{ answer: 3, size: 'sm' }],
      hint: 'Suppose the tank holds 12 litres. How many litres does each tap pour in 1 hour?',
      solution: ['Suppose the tank holds 12 L (a multiple of both 4 and 12).', 'In 1 hour: Tap A pours 12 ÷ 4 = 3 L and Tap B pours 12 ÷ 12 = 1 L.', 'Together: 3 + 1 = 4 L every hour.', 'Time: 12 ÷ 4 = <b>3 hours</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `Guests are coming for Thingyan. Su Su\'s mother fills three jars, A, B and C, with the <b>same number</b> of <b>jaggery</b> pieces to serve with green tea. Then Su Su moves <b>12</b> pieces from Jar A to Jar B, then <b>7</b> pieces from Jar B to Jar C, and then <b>10</b> pieces from Jar C to Jar A. Which jar now has the most, which has the fewest, and how many more does the fullest jar have than the emptiest?`,
      template: 'Most: Jar {0} &nbsp; Fewest: Jar {1} &nbsp; Difference: {2} pieces', blanks: [{ answer: ['B', 'Jar B', 'ဘူး B', 'အိုး B'], kind: 'text', size: 'sm' }, { answer: ['C', 'Jar C', 'ဘူး C', 'အိုး C'], kind: 'text', size: 'sm' }, { answer: 8, size: 'sm' }],
      hint: 'We are not told how many pieces each jar had. Suppose each jar started with 50 pieces, then follow the moves one by one.',
      solution: ['Suppose each jar started with 50 pieces.',
        tbl(['', 'Jar A', 'Jar B', 'Jar C'], [['Start', '50', '50', '50'], ['A→B&nbsp;12', '38', '62', '50'], ['B→C&nbsp;7', '38', '55', '57'], ['C→A&nbsp;10', H('48'), H('55'), H('47')]], '', true),
        'Jar B has the most (55) and Jar C has the fewest (47).', 'Difference: 55 − 47 = <b>8 pieces</b>. Supposing a different starting number changes every jar by the same amount, so the answer stays the same.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Ja Seng, her brother and her sister save up for the bus trip to their grandparents\' home at Christmas. Her brother saves <b>half</b> as much as Ja Seng. Her sister saves <b>3 times</b> as much as Ja Seng. On average, the three of them save <b>30,000 kyats</b> each. How much does her sister save?',
      template: '{0} kyats', blanks: [{ answer: 60000 }],
      hint: 'Suppose her brother saves 1,000 kyats. Find what the others save and their average. How many times bigger is the real average?',
      solution: ['Suppose her brother saves 1,000 kyats. Then Ja Seng saves 2,000 kyats and her sister saves 3 × 2,000 = 6,000 kyats.', 'Total: 1,000 + 2,000 + 6,000 = 9,000 kyats. Average: 9,000 ÷ 3 = 3,000 kyats.', 'The real average is 30,000 kyats, which is 10 times as much as 3,000 kyats.', 'So everything is 10 times as much: her sister saves 10 × 6,000 = <b>60,000 kyats</b>.', 'Check: 10,000 + 20,000 + 60,000 = 90,000, and 90,000 ÷ 3 = 30,000 kyats ✓'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'In <b>Pathein</b>, a shop sells big gift boxes of <b>halawa</b>, the town\'s famous sticky-rice sweet. Before a festival, the shop <b>raises</b> the price by [[f:1/5]]. After the festival, it <b>lowers</b> the new price by [[f:1/5]]. Compared with the original price, the final price is…',
      options: ['the same as the original price', 'higher by [[f:1/25]] of the original price', 'lower by [[f:1/25]] of the original price', 'lower by [[f:1/5]] of the original price'], answer: 2,
      hint: 'Suppose the original price is 25,000 kyats (divisible by 5, and the new price will be too). Work out the price after each change.',
      solution: ['Suppose the original price is 25,000 kyats.', 'Raise by [[f:1/5]]: [[f:1/5]] of 25,000 = 5,000, so the new price is 30,000 kyats.', 'Lower by [[f:1/5]]: [[f:1/5]] of 30,000 = 6,000, so the final price is 24,000 kyats.', 'The final price is 1,000 kyats lower, and 1,000 is [[f:1/25]] of 25,000.', 'So it is <b>lower by [[f:1/25]] of the original price</b>. It is not the same, because the second [[f:1/5]] is taken from a <i>bigger</i> price.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zaw Zaw and Mi Cho paint a mural of Ayeyarwady dolphins on the school wall. Zaw Zaw alone would take <b>6 days</b>. Mi Cho alone would take <b>9 days</b>. They take turns: Zaw Zaw paints on Day 1, Mi Cho on Day 2, Zaw Zaw on Day 3, and so on. On which day is the mural finished?',
      template: 'On Day {0}', blanks: [{ answer: 7, size: 'sm' }],
      hint: 'Suppose the mural has 18 equal parts (18 is a multiple of 6 and 9). How many parts does each of them paint in a day?',
      solution: ['Suppose the mural has 18 parts. Zaw Zaw paints 18 ÷ 6 = 3 parts a day; Mi Cho paints 18 ÷ 9 = 2 parts a day.', 'Every 2 days (Zaw Zaw + Mi Cho), 3 + 2 = 5 parts are painted.',
        tbl(['Day', 'Painter', 'Parts done'], [['1', 'Zaw Zaw', '3'], ['2', 'Mi Cho', '5'], ['3', 'Zaw Zaw', '8'], ['4', 'Mi Cho', '10'], ['5', 'Zaw Zaw', '13'], ['6', 'Mi Cho', '15'], [H('7'), H('Zaw Zaw'), H('<b>18</b>')]], '', true),
        'After Day 6, 15 parts are done and 3 are left. Zaw Zaw paints exactly 3 parts on Day 7.', 'The mural is finished on <b>Day 7</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The rains have come, and it is time to plant rice. <b>Auntie Tin</b> can plant the seedlings in a small field by herself in <b>6 hours</b>. When Auntie Tin and Auntie Aye work together, they take <b>4 hours</b>. How long would <b>Auntie Aye</b> take to plant the field by herself?',
      template: '{0} hours', blanks: [{ answer: 12 }],
      hint: 'Suppose the field has 12 strips. How many strips does Auntie Tin plant in 1 hour? How many do the two of them plant in 1 hour?',
      solution: ['Suppose the field has 12 strips (12 is a multiple of 6 and 4).', 'Auntie Tin plants 12 ÷ 6 = 2 strips an hour.', 'Together they plant 12 ÷ 4 = 3 strips an hour.', 'So Auntie Aye plants 3 − 2 = 1 strip an hour.', 'By herself she needs 12 ÷ 1 = <b>12 hours</b>.'] },
  ],
  adult: '<b>What it builds:</b> the confidence to choose a friendly number when a problem leaves one out. Problems about sharing work and meeting on a road go beyond everyday Grade 4 work. Supposing 12,000 kyats in the first question also lets your child use whole numbers before learning to add [[f:1/3]] + [[f:1/4]]. <b>Common mistakes:</b> adding the times (3 h + 6 h) instead of the amounts done in one hour; thinking that "up by [[f:1/5]], then down by [[f:1/5]]" brings back the same price. <b>Tip:</b> try one while cooking: if one person peels a bowl of garlic in 3 hours and another in 6 hours, how long would they take together? Ask your child to solve it twice, with two different supposed numbers. Getting the same answer both times is a powerful check.',
};

/* ---------- S3 helpers: market stall plans and grid maps ---------- */
const pad2 = n => String(n).padStart(2, '0');
const AWNING = ['#ffb86b', '#8fdcd3', '#ffd9e2', '#c9e7a5', '#cfe0ff'];
// One section of a pretend market seen from above: rows rw[0]..rw[1] from the front aisle to the back, stalls st[0]..st[1] from left to right.
// hi: [{r, s, c, lc}] highlighted stalls (fill c, row/stall labels in colour lc). zone: {r0, r1, s0, s1, c, lamp} a shaded rectangle of stalls.
function stallPlan({ x = 0, y = 0, rw = [2, 8], st = [9, 13], cw = 32, ch = 19, front = 22, hi = [], zone = null, fs = 14, caps = true } = {}) {
  const nR = rw[1] - rw[0] + 1, nS = st[1] - st[0] + 1, W = nS * cw, Hb = nR * ch;
  const cx = s => x + (s - st[0]) * cw, cy = r => y + (rw[1] - r) * ch;
  const inZone = (r, s) => zone && r >= zone.r0 && r <= zone.r1 && s >= zone.s0 && s <= zone.s1;
  let g = `<rect x="${x - 6}" y="${y - 6}" width="${W + 12}" height="${Hb + front + 6}" rx="6" fill="#f3e6cb" ${S}/>`;
  for (let r = rw[0]; r <= rw[1]; r++) for (let s = st[0]; s <= st[1]; s++) {
    const X0 = cx(s) + 2.5, Y0 = cy(r) + 2.5, w = cw - 5, hh = ch - 5, h = hi.find(p => p.r === r && p.s === s), z = inZone(r, s);
    const c = h ? h.c : z ? zone.c : AWNING[(r * 2 + s) % AWNING.length];
    g += `<rect x="${X0}" y="${Y0}" width="${w}" height="${hh}" rx="2.5" fill="${c}"/>`; // the awning, with white stripes
    if (!(z && zone.lamp)) g += [.2, .6].map(k => `<rect x="${X0 + w * k}" y="${Y0}" width="${w * .2}" height="${hh}" fill="#fff" opacity=".55"/>`).join('');
    else { // a round paper lantern with a gold cap, base and tassel
      const lx = X0 + w / 2, ly = Y0 + hh / 2 - .5;
      g += `<path d="M${lx} ${ly + 3} v4" stroke="#7a3f7d" stroke-width="1.6"/><ellipse cx="${lx}" cy="${ly}" rx="6" ry="4.2" fill="#cf3f2e" stroke="${INK}" stroke-width="1"/><path d="M${lx - 2.2} ${ly - 3.6} q-2 3.6 0 7.2 M${lx + 2.2} ${ly - 3.6} q2 3.6 0 7.2" fill="none" stroke="#ffe08a" stroke-width=".9"/><path d="M${lx - 2.5} ${ly - 4.4} h5 M${lx - 2.5} ${ly + 4.2} h5" stroke="#8a5a12" stroke-width="1.6"/>`; }
    g += `<rect x="${X0}" y="${Y0}" width="${w}" height="${hh}" rx="2.5" fill="none" stroke="#b08a4e" stroke-width="1.2"/>`;
  }
  if (zone) g += `<rect x="${cx(zone.s0) - 2}" y="${cy(zone.r1) - 2}" width="${(zone.s1 - zone.s0 + 1) * cw + 4}" height="${(zone.r1 - zone.r0 + 1) * ch + 4}" rx="4" fill="none" stroke="#7a3f7d" stroke-width="2.6" stroke-dasharray="7 4"/>`;
  for (const p of hi) g += `<rect x="${cx(p.s) + 1}" y="${cy(p.r) + 1}" width="${cw - 2}" height="${ch - 2}" rx="3" fill="none" stroke="${p.lc}" stroke-width="3"/>`;
  g += `<text x="${x + W / 2}" y="${y + Hb + front / 2 + 3}" text-anchor="middle" ${NF} font-size="${Math.min(13, front - 7)}" fill="#8a6a35">front aisle</text>`;
  // labels
  const lab = (tx, ty, t, anc, col) => {
    const w = fs * 1.4;
    const bx = anc === 'end' ? tx - w + 2 : tx - w / 2;
    return `${col ? `<rect x="${bx - 3}" y="${ty - fs + 1}" width="${w + 4}" height="${fs + 5}" rx="7" fill="${col}" opacity=".18"/>` : ''}<text x="${tx}" y="${ty}" text-anchor="${anc}" ${NF} font-size="${fs}" fill="${col || INK}">${t}</text>`;
  };
  for (let r = rw[0]; r <= rw[1]; r++) { const h = hi.find(p => p.r === r); g += lab(x - 10, cy(r) + ch / 2 + fs * .36, pad2(r), 'end', h && h.lc); }
  for (let s = st[0]; s <= st[1]; s++) { const h = hi.find(p => p.s === s); g += lab(cx(s) + cw / 2, y + Hb + front + fs + 6, pad2(s), 'middle', h && h.lc); }
  if (caps) g += `<text x="${x - 10}" y="${y - 14}" text-anchor="end" ${NF} font-size="${fs - 1}" fill="#5d6b88">row</text>
    <text x="${x - 10}" y="${y + Hb + front + fs + 6}" text-anchor="end" ${NF} font-size="${fs - 1}" fill="#5d6b88">stall</text>`;
  return g;
}

// W×H grid, first quadrant. pts: [{x, y, t, c, at:'r'|'l'|'t'|'b', mark:'dot'|'x'}]
function grid(W, Hh, { u = 38, pts = [], rects = [], path = null, guides = [], label = 'A coordinate grid', maxw, bg = '#fff', extra = '' } = {}) {
  const L = 38, T = 28, R = 34, B = 34;
  const X = i => L + i * u, Y = j => T + (Hh - j) * u;
  let g = `<rect x="${X(0)}" y="${Y(Hh)}" width="${W * u}" height="${Hh * u}" fill="${bg}"/>`;
  for (let i = 0; i <= W; i++) g += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(Hh)}" stroke="#c9d3e6" stroke-width="1.6"/>`;
  for (let j = 0; j <= Hh; j++) g += `<line x1="${X(0)}" y1="${Y(j)}" x2="${X(W)}" y2="${Y(j)}" stroke="#c9d3e6" stroke-width="1.6"/>`;
  if (typeof extra === 'function') g += extra(X, Y);
  for (const r of rects) g += `<polygon points="${r.p.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="${r.c}" fill-opacity="${r.o ?? .55}" stroke="${r.s || INK}" stroke-width="3" stroke-linejoin="round"/>`;
  // axes
  g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(W) + 16}" y2="${Y(0)}" stroke="${INK}" stroke-width="3"/><path d="M${X(W) + 24} ${Y(0)} l-11 -6 v12z" fill="${INK}"/>
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(Hh) - 16}" stroke="${INK}" stroke-width="3"/><path d="M${X(0)} ${Y(Hh) - 24} l-6 11 h12z" fill="${INK}"/>
    <text x="${X(W) + 22}" y="${Y(0) + 24}" text-anchor="middle" font-family="Cabin, sans-serif" font-style="italic" font-weight="800" font-size="17" fill="${INK}">x</text>
    <text x="${X(0) + 16}" y="${Y(Hh) - 12}" text-anchor="middle" font-family="Cabin, sans-serif" font-style="italic" font-weight="800" font-size="17" fill="${INK}">y</text>`;
  for (let i = 0; i <= W; i++) g += `<text x="${X(i)}" y="${Y(0) + 22}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${i}</text>`;
  for (let j = 1; j <= Hh; j++) g += `<text x="${X(0) - 12}" y="${Y(j) + 5}" text-anchor="end" ${NF} font-size="15" fill="${INK}">${j}</text>`;
  for (const [a, b] of guides) g += `<path d="M${X(a)} ${Y(0)} V${Y(b)} H${X(0)}" fill="none" stroke="#d6453a" stroke-width="2.4" stroke-dasharray="6 5"/>`;
  if (path) {
    g += `<polyline points="${path.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="none" stroke="#7a3f7d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
    path.slice(1, -1).forEach(([a, b]) => { g += `<circle cx="${X(a)}" cy="${Y(b)}" r="3.5" fill="#7a3f7d"/>`; });
  }
  for (const p of pts) {
    const x = X(p.x), y = Y(p.y), c = p.c || '#cf3f2e';
    if (p.mark === 'x') g += `<path d="M${x - 8} ${y - 8} l16 16 M${x + 8} ${y - 8} l-16 16" stroke="#d6453a" stroke-width="5" stroke-linecap="round"/>`;
    else g += `<circle cx="${x}" cy="${y}" r="7" fill="${c}" ${S} stroke-width="2.4"/>`;
    if (p.t) {
      const at = p.at || 'r', fs = p.fs || 15;
      const [tx, ty, anc] = at === 'r' ? [x + 12, y + 5, 'start'] : at === 'l' ? [x - 12, y + 5, 'end'] : at === 't' ? [x, y - 13, 'middle'] : [x, y + 24, 'middle'];
      g += `<text x="${tx + (p.dx || 0)}" y="${ty + (p.dy || 0)}" text-anchor="${anc}" ${NF} font-size="${fs}" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${p.t}</text>`;
    }
  }
  const VW = L + W * u + R, VH = T + Hh * u + B;
  return svg(`0 0 ${VW} ${VH}`, g, label, `style="max-width:${maxw || VW}px"`);
}
const ZOO = [{ x: 2, y: 5, t: 'Gibbons', c: '#c98a1b' }, { x: 3, y: 6, t: 'Tigers', c: '#cf3f2e' }, { x: 6, y: 3, t: 'Elephants', c: '#9aa7c2', at: 't' }, { x: 5, y: 1, t: 'Sun bears', c: '#e8b341' }, { x: 1, y: 2, t: 'Tea stall', c: '#5b8f3a' }];
const zooMap = () => grid(8, 6, { pts: ZOO, bg: '#f2fbef', label: 'Yangon Zoo map: Gibbons (2, 5), Tigers (3, 6), Elephants (6, 3), Sun bears (5, 1), Tea stall (1, 2)', maxw: 420 });
// A big city park in Yangon: a simplified, not-to-scale grid map
const PARK = [{ x: 1, y: 1, t: 'Main Gate', c: '#7a3f7d' }, { x: 1, y: 6, t: 'Boat Jetty', c: '#a86f3f' }, { x: 4, y: 4, t: 'Padauk Tree', c: '#cf3f2e', at: 't' }, { x: 6, y: 6, t: 'Lotus Pond', c: '#3f7fb0' }, { x: 5, y: 1, t: 'Orchid Garden', c: '#e8b341', at: 'b' }, { x: 8, y: 2, t: 'Tea Garden', c: '#5b8f3a', at: 'l' }];
const parkMap = (opts = {}) => grid(9, 7, { u: 38, pts: PARK, bg: '#eef9ff', label: 'Grid map of a city park: Main Gate (1, 1), Boat Jetty (1, 6), Padauk Tree (4, 4), Lotus Pond (6, 6), Orchid Garden (5, 1), Tea Garden (8, 2)', maxw: 460, ...opts });
// Map of the streets around the market in the explore: market (1, 1), playground (4, 3), noodle stalls (3, 4)
const ESTATE = [{ x: 1, y: 1, t: 'Market', c: '#e8b341', at: 't' }, { x: 4, y: 3, t: 'Playground', c: '#cf3f2e' }, { x: 3, y: 4, t: 'Noodle stalls', c: '#3f7fb0', at: 't' }];
const estateMap = (opts = {}) => grid(6, 5, { pts: ESTATE, bg: '#f2fbef', label: 'Map of the streets round the market: market (1, 1), playground (4, 3), noodle stalls (3, 4)', maxw: 320, ...opts });

const COUSIN = { name: 'Eh Wah', skin: '#9c6a4c', hair: 'ponytail', hairC: '#1d1716', shirt: '#7a3f7d', bottom: '#dc7a93' };
// Explore scene: Saw Htoo's cousin Eh Wah in Row 12, at stall B-12-05 (fish) instead of B-05-12 (longyis)
function marketScene() {
  const fish = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-16 0 q14 -11 28 0 q-14 11 -28 0z M10 0 l10 -7 v14z" fill="${c}" ${S} stroke-width="2"/><circle cx="-9" cy="-1.5" r="1.6" fill="${INK}"/></g>`;
  return svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fbf1de"/>
    <path d="M0 240 h340 v40 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#e3d3b4"/><path d="M0 240 h340" stroke="${INK}" stroke-width="3"/>
    <rect x="22" y="92" width="6" height="148" fill="#a86f3f" ${S} stroke-width="2"/><rect x="136" y="92" width="6" height="148" fill="#a86f3f" ${S} stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${12 + i * 23.5} 84 h23.5 v24 q-11.75 12 -23.5 0z" fill="${i % 2 ? '#fff' : '#3f7fb0'}" ${S} stroke-width="2"/>`).join('')}
    <rect x="40" y="122" width="84" height="28" rx="6" fill="#fff" ${S}/><text x="82" y="142" text-anchor="middle" ${HF} font-size="18" fill="${INK}">B-12-05</text>
    <path d="M14 186 h136 l-8 54 h-120z" fill="#c98b55" ${S}/><path d="M14 186 q34 -14 68 -10 t68 10z" fill="#dff3ff" ${S} stroke-width="2"/>
    ${fish(44, 180, '#9fb8cf')}${fish(84, 176, '#ff9f8f')}${fish(122, 181, '#9fb8cf')}
    <rect x="252" y="100" width="64" height="58" rx="10" fill="#1f7a74" ${S}/>
    <text x="284" y="117" text-anchor="middle" ${NF} font-size="12" fill="#fff">ROW</text>
    <text x="284" y="150" text-anchor="middle" ${HF} font-size="32" fill="#fff">12</text>
    <rect x="281" y="158" width="6" height="82" fill="#5d6b88" ${S} stroke-width="2"/>
    ${kid(COUSIN, { x: 196, y: 132, s: .8, pose: 'think', mood: 'think', flip: true })}
    <rect x="222" y="214" width="30" height="24" rx="3" fill="#cf3f2e" ${S} stroke-width="2.4"/><path d="M230 214 q7 -12 14 0" fill="none" ${S} stroke-width="2.4"/>
    <g>
      <path d="M106 10 h160 q12 0 12 12 v30 q0 12 -12 12 h-160 q-12 0 -12 -12 v-30 q0 -12 12 -12z" fill="#fff" ${S}/>
      <circle cx="186" cy="76" r="5" fill="#fff" ${S} stroke-width="2"/><circle cx="191" cy="88" r="3" fill="#fff" ${S} stroke-width="2"/>
      <text x="186" y="33" text-anchor="middle" ${NF} font-size="13" fill="${INK}">Saw Htoo said 5 and 12…</text>
      <text x="186" y="54" text-anchor="middle" ${HF} font-size="15" fill="#7a3f7d">but this stall sells fish!</text>
    </g>`, 'Saw Htoo\'s cousin Eh Wah in Row 12 of a market, puzzled at stall B-12-05, which sells fish');
}

/* ===================== Maths Story: Two Numbers, One Place ===================== */
const TEAL = { c: '#8fdcd3', lc: '#0f7a73' }, CORAL = { c: '#ffb0a6', lc: '#d6453a' };
const S3 = {
  id: 'S3',
  title: 'Two Numbers, One Place',
  intro: 'Saw Htoo\'s aunt sells handwoven Kayin longyis at a big market in Yangon, at stall <b>B-05-12</b>. His cousin went to <b>B-12-05</b> instead and found a table full of fish! Find out why one place needs <b>two numbers</b>, and why their <b>order</b> matters so much.',
  skills: ['Order matters', 'Grids and coordinates', 'Area on a grid'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#dff1ff"/>
    ${A.cloud(250, 70, .55)}${A.cloud(150, 2, .45)}
    <path d="M0 196 h360 v4 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#9edcaa"/>
    ${stallPlan({ x: 52, y: 34, rw: [2, 8], st: [9, 13], cw: 32, ch: 19, front: 20, hi: [{ r: 5, s: 12, ...CORAL }], fs: 13, caps: false })}
    <rect x="226" y="12" width="126" height="34" rx="12" fill="#fff" ${S}/>
    <text x="289" y="35" text-anchor="middle" ${HF} font-size="16" fill="#d6453a">Stall B-05-12</text>
    <path d="M240 48 q-12 32 -52 46" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M240 48 q-12 32 -52 46" fill="none" stroke="#d6453a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M184 96 l14 -1 l-6 -10z" fill="#d6453a" stroke="#d6453a" stroke-width="2" stroke-linejoin="round"/>
    <text x="28" y="24" text-anchor="middle" ${NF} font-size="12" fill="#5d6b88">row</text><text x="26" y="206" text-anchor="middle" ${NF} font-size="12" fill="#5d6b88">stall</text>
    ${leo({ x: 300, y: 122, s: .58, pose: 'wave' })}`, 'Section B of a market from above, with numbered rows and stalls; stall B-05-12 (row 5, stall 12) is highlighted'),
  explore: {
    title: 'The Story: The Wrong Stall',
    setup: 'Saw Htoo\'s cousin <b>Eh Wah</b> comes from Hpa-An to Yangon to celebrate Kayin New Year with the family. It is her first visit. Saw Htoo is helping at his aunt\'s longyi stall in a big market, and he texts Eh Wah the stall number: <b>B-05-12</b>. A few minutes later, she calls him… from <b>Row 12</b>!',
    art: marketScene,
    steps: [
      { who: 'arjun', mood: 'think', text: 'Eh Wah remembered the numbers 5 and 12, but she went to <b>B-12-05</b>, and that is a fish stall! The fish seller there was very kind and showed her the way to Row 5.' },
      { who: 'leo', text: 'Same two numbers, but a <b>different stall</b>! In a number like B-05-12, the letter is the <b>section</b> of the market, the first number is the <b>row</b> and the second is the <b>stall</b>. B-05-12 means Section B, row 5, stall 12. B-12-05 means Section B, row 12, stall 5.',
        art: () => svg('0 0 300 296', `${stallPlan({ x: 50, y: 28, rw: [2, 12], st: [5, 12], cw: 30, ch: 16, front: 18, hi: [{ r: 5, s: 12, ...TEAL }, { r: 12, s: 5, ...CORAL }] })}
          <rect x="22" y="258" width="16" height="12" rx="3" fill="${TEAL.c}" stroke="${TEAL.lc}" stroke-width="2.4"/><text x="44" y="269" ${NF} font-size="13" fill="${INK}"><tspan fill="${TEAL.lc}">B-05-12</tspan> row 5, stall 12: longyis ✓</text>
          <rect x="22" y="278" width="16" height="12" rx="3" fill="${CORAL.c}" stroke="${CORAL.lc}" stroke-width="2.4"/><text x="44" y="289" ${NF} font-size="13" fill="${INK}"><tspan fill="${CORAL.lc}">B-12-05</tspan> row 12, stall 5: fish!</text>`,
        'A market section from above, with rows 2 to 12 and stalls 5 to 12. Stall B-05-12 (row 5, stall 12) and stall B-12-05 (row 12, stall 5) are in different places', 'style="max-width:300px"') },
      { who: 'chloe', text: 'So <b>one place needs two numbers</b>, and everybody must agree which number comes <b>first</b>. Swap them and you end up somewhere else. It\'s like addresses in downtown Yangon: No. 12, 35th Street and No. 35, 12th Street are in different places!' },
      { who: 'leo', text: 'On a <b>grid map</b>, maths has one fixed rule: <b>ACROSS first, then UP</b>. Careful! Our market\'s stall numbers are written the other way round: after the section letter, they give the row (the <b>up</b> number on the plan) first.',
        art: () => tbl(['', '1st', '2nd'], [['Stall<br>B&#8209;05&#8209;12', 'row&nbsp;5<br>(up)', 'stall&nbsp;12<br>(along)'], ['Grid<br>(4,&nbsp;3)', H('4<br>across'), H('3<br>up')]], 'On a maths grid, always say across first, then up.', true) },
      { who: 'weiming', text: 'Here\'s a grid map of the streets around the market. Start at the corner <b>(0, 0)</b>. Go <b>4 squares across</b>, then <b>3 squares up</b>: that\'s the playground, at <b>(4, 3)</b>. The noodle stalls are at <b>(3, 4)</b>. Same numbers swapped, different place, just like Eh Wah\'s mix-up!',
        art: () => estateMap({ guides: [[4, 3]] }) },
      { who: 'aisyah', text: 'To walk from the market at (1, 1) to the playground at (4, 3) along the streets, Eh Wah goes 4 − 1 = <b>3 squares across</b> and 3 − 1 = <b>2 squares up</b>. The shortest walk is 3 + 2 = <b>5 squares</b>. Any route that never turns back is just as short.',
        art: () => estateMap({ path: [[1, 1], [4, 1], [4, 3]] }) },
      { who: 'leo', mood: 'teach', text: 'Grids help with shapes too. A new chinlone court from (2, 1) to (5, 3) is 5 − 2 = 3 squares long and 3 − 1 = 2 squares wide, so it covers 3 × 2 = <b>6 squares</b>. Pairs of numbers like (4, 3) are called <b>coordinates</b>. You will meet them again when you are older!',
        art: () => grid(6, 4, { rects: [{ p: [[2, 1], [5, 1], [5, 3], [2, 3]], c: '#e8b341' }], pts: [{ x: 2, y: 1, t: '(2, 1)', at: 'b', c: INK }, { x: 5, y: 3, t: '(5, 3)', at: 't', c: INK }], bg: '#f2fbef', label: 'A rectangle from (2, 1) to (5, 3) covering 6 squares', maxw: 320 }) },
    ],
  },
  keys: [
    { title: 'Two numbers, one place', text: 'One place needs <b>two</b> numbers, and the <b>order</b> matters. B-05-12 and B-12-05 are different stalls; (4, 3) and (3, 4) are different points.' },
    { title: 'Across first, then up', text: 'On a grid, (5, 2) means go 5 squares <b>across</b> from (0, 0), then 2 squares <b>up</b>. (The market\'s stall numbers are different: section-row-stall, so the row comes before the stall.)' },
    { title: 'Moving on a grid', text: 'Moving right adds to the first number; moving up adds to the second. Left and down take away. Shortest grid distance = squares across + squares up or down.' },
    { title: 'Rectangles on a grid', text: 'Length = difference of the across numbers. Width = difference of the up numbers. Area = length × width; perimeter = 2 × (length + width).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Here is a plan of <b>Section C</b> of the market. The rows are numbered from the front aisle to the back, and the stalls are numbered from left to right. U Ba sells rice at <b>C-04-16</b> (marked). Uncle Tun\'s fruit stall is <b>directly behind</b> U Ba\'s, one row further back. What is Uncle Tun\'s stall number?',
      art: svg('0 0 250 230', stallPlan({ x: 58, y: 28, rw: [2, 8], st: [14, 18], cw: 34, ch: 20, front: 22, hi: [{ r: 4, s: 16, ...CORAL }] }), 'Section C: rows 2 to 8, stalls 14 to 18, with stall C-04-16 marked', 'style="max-width:320px"'),
      options: ['C-05-16', 'C-04-17', 'C-16-05', 'C-03-16'], answer: 0,
      hint: 'Directly behind means the next row, with the same place in the row. Which number in C-04-16 is the row?',
      solution: ['In C-04-16, C is the section, the first number is the <b>row</b> (4) and the second is the <b>stall</b> (16).', 'Directly behind: go back one row and keep the same place. Row 4 + 1 = 5, stall 16.', 'Uncle Tun is at <b>C-05-16</b>.', 'C-04-17 is next door in the same row, C-03-16 is directly in front, and C-16-05 swaps the numbers (there is no row 16 on this plan!).'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Here is a simple grid map of some animals at <b>Yangon Zoo</b>. What is at <b>(6, 3)</b>?',
      art: zooMap(),
      options: ['Tigers', 'Elephants', 'Sun bears', 'Gibbons'], answer: 1,
      hint: 'Start at (0, 0). Go 6 squares across first, then 3 squares up.',
      solution: ['(6, 3) means 6 across, then 3 up.', 'That point is the <b>Elephants</b>.', 'The Tigers are at (3, 6): 3 across and 6 up. Mixing up the order sends you to the wrong animal!'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Use the same Yangon Zoo map. What are the coordinates of the <b>Sun bears</b>?',
      art: zooMap(),
      template: 'Sun bears: ( {0} , {1} )', blanks: [{ answer: 5, size: 'sm' }, { answer: 1, size: 'sm' }],
      hint: 'From the Sun bears, look straight down to read the across number, then straight left to read the up number.',
      solution: ['Straight down from the Sun bears, the across number is 5.', 'Straight left, the up number is 1.', 'The Sun bears are at <b>(5, 1)</b>. Across first, then up.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Here is a made-up grid map of a lakeside park in <b>Yangon</b>. Su Su starts at the <b>Main Gate</b>. She moves <b>3 squares right</b> and then <b>3 squares up</b>. What are the coordinates of the place she reaches?',
      art: parkMap(),
      template: 'She reaches ( {0} , {1} )', blanks: [{ answer: 4, size: 'sm' }, { answer: 4, size: 'sm' }],
      hint: 'The Main Gate is at (1, 1). Moving right adds to the first number; moving up adds to the second.',
      solution: ['The Main Gate is at (1, 1).', '3 squares right: 1 + 3 = 4. 3 squares up: 1 + 3 = 4.', 'She reaches <b>(4, 4)</b>, which is the Padauk Tree.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On the same park map, each square is <b>100 m</b> wide. Paths run only along the grid lines. What is the <b>shortest</b> walking distance from the <b>Boat Jetty</b> to the <b>Tea Garden</b>?',
      art: parkMap(),
      template: '{0} m', blanks: [{ answer: 1100 }],
      hint: 'Find the coordinates of both places. How many squares across and how many squares down?',
      solution: ['The Boat Jetty is at (1, 6) and the Tea Garden is at (8, 2).', 'Across: 8 − 1 = 7 squares. Down: 6 − 2 = 4 squares.', 'Any shortest path along the grid lines has 7 + 4 = 11 squares (the purple path is one of them).', parkMap({ path: [[1, 6], [1, 3], [8, 3], [8, 2]] }), '11 × 100 m = <b>1,100 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Pupils at a school in <b>Kalaw</b> are digging a new vegetable plot. It is the rectangle PQRS on this grid. Each square is <b>1 m</b> by <b>1 m</b>. Find the <b>area</b> and the <b>perimeter</b> of the plot.',
      art: grid(8, 5, { rects: [{ p: [[2, 1], [7, 1], [7, 4], [2, 4]], c: '#9edcaa' }], pts: [{ x: 2, y: 1, t: 'P (2, 1)', at: 'b', c: INK }, { x: 7, y: 1, t: 'Q (7, 1)', at: 'b', c: INK }, { x: 7, y: 4, t: 'R (7, 4)', at: 't', c: INK }, { x: 2, y: 4, t: 'S (2, 4)', at: 't', c: INK }], label: 'Rectangle P (2, 1), Q (7, 1), R (7, 4), S (2, 4)', maxw: 400 }),
      template: 'Area = {0} m² &nbsp;&nbsp; Perimeter = {1} m', blanks: [{ answer: 15, size: 'sm' }, { answer: 16, size: 'sm' }],
      hint: 'Length = difference of the across numbers of P and Q. Width = difference of the up numbers of Q and R.',
      solution: ['Length PQ: 7 − 2 = 5 m. Width QR: 4 − 1 = 3 m.', 'Area = 5 × 3 = <b>15 m²</b> (count the squares to check!).', 'Perimeter = 5 + 3 + 5 + 3 = <b>16 m</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>Section D</b> of the market has rows 02 to 12. In every row, the stalls are numbered <b>41 to 46</b> from left to right. For <b>Thadingyut</b>, the festival of lights, the market office gives a paper lantern to every stall in a rectangle of the plan. One corner of the rectangle is <b>D-03-42</b>, and the opposite corner is <b>D-10-45</b>. How many rows and how many stalls in each row does the rectangle cover? How many lanterns are needed?',
      template: '{0} rows &nbsp;&nbsp; {1} stalls in each row &nbsp;&nbsp; {2} lanterns', blanks: [{ answer: 8, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 32 }],
      hint: 'Write out the rows from 3 to 10 and count them. Do the same for the stalls from 42 to 45. Careful: 10 − 3 does not count the rows!',
      solution: ['In D-03-42 and D-10-45, the first numbers are rows and the second numbers are stalls.', 'Rows: 3, 4, 5, 6, 7, 8, 9, 10. That is 10 − 3 + 1 = <b>8 rows</b>. (10 − 3 = 7 only counts the steps <i>between</i> row 3 and row 10.)', 'Stalls: 42, 43, 44, 45. That is 45 − 42 + 1 = <b>4 stalls</b> in each row.',
        svg('0 0 300 254', stallPlan({ x: 50, y: 28, rw: [2, 12], st: [41, 46], cw: 34, ch: 16, front: 18, zone: { r0: 3, r1: 10, s0: 42, s1: 45, c: '#ffe08a', lamp: true }, hi: [{ r: 3, s: 42, ...CORAL }, { r: 10, s: 45, ...CORAL }] }), 'Section D: the stalls from D-03-42 to D-10-45 form a rectangle 4 stalls wide and 8 rows deep, each with a paper lantern', 'style="max-width:300px"'),
        'Lanterns: 8 × 4 = <b>32</b>.', 'On a market plan, every stall has its own number, so we count the numbers from one end to the other, including both ends.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On <b>Inle Lake</b>, straight water channels run between the floating gardens like the lines of a grid. Nang Kham\'s uncle rows out from the jetty at (0, 0). He goes <b>3 right</b>, <b>4 up</b>, <b>2 right</b>, <b>1 down</b> and then <b>4 left</b>, and stops to pick tomatoes. Where does he stop? What is the shortest way back to the jetty along the channels, in squares?',
      art: grid(6, 5, { pts: [{ x: 0, y: 0, t: 'Jetty', at: 'r', dy: -14, c: '#5b8f3a' }], bg: '#e3f4fb', label: 'A grid of water channels with the jetty at (0, 0)', maxw: 320 }),
      template: 'He stops at ( {0} , {1} ). Shortest way back: {2} squares.', blanks: [{ answer: 1, size: 'sm' }, { answer: 3, size: 'sm' }, { answer: 4, size: 'sm' }],
      hint: 'Keep track of both numbers after each move. Right and left change the first number; up and down change the second.',
      solution: ['(0, 0) → 3 right → (3, 0) → 4 up → (3, 4) → 2 right → (5, 4) → 1 down → (5, 3) → 4 left → <b>(1, 3)</b>.',
        grid(6, 5, { path: [[0, 0], [3, 0], [3, 4], [5, 4], [5, 3], [1, 3]], pts: [{ x: 0, y: 0, t: 'Jetty', at: 'r', dy: -14, c: '#5b8f3a' }, { x: 1, y: 3, t: 'Stop (1, 3)', at: 't', c: '#cf3f2e' }], bg: '#e3f4fb', label: 'The boat\'s path ends at (1, 3)', maxw: 320 }),
        'To get back from (1, 3): 1 square left and 3 squares down.', 'Shortest distance back = 1 + 3 = <b>4 squares</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Near <b>Bago</b>, a farmer grows rice and keeps fish in the same field. His rectangular rice field (green) has opposite corners at (1, 1) and (7, 5). A square fish pond (blue) with corners (3, 2), (5, 2), (5, 4) and (3, 4) sits inside the field. Each square is <b>10 m</b> by <b>10 m</b>. What is the area left for <b>rice</b> (the field without the pond)?',
      art: grid(8, 6, { rects: [{ p: [[1, 1], [7, 1], [7, 5], [1, 5]], c: '#9edcaa' }, { p: [[3, 2], [5, 2], [5, 4], [3, 4]], c: '#8cc9ff', o: 1 }], label: 'A rice field from (1, 1) to (7, 5) with a square fish pond from (3, 2) to (5, 4)', maxw: 400 }),
      template: '{0} m²', blanks: [{ answer: 2000 }],
      hint: 'First count the grid squares: field squares minus pond squares. Then remember each square is 10 m × 10 m = 100 m².',
      solution: ['Field: (7 − 1) × (5 − 1) = 6 × 4 = 24 squares.', 'Pond: (5 − 3) × (4 − 2) = 2 × 2 = 4 squares.', 'Rice: 24 − 4 = 20 squares.', 'Each square is 10 m × 10 m = 100 m², so the rice covers 20 × 100 = <b>2,000 m²</b>.'] },
  ],
  adult: '<b>What it builds:</b> using an ordered pair of numbers to name one place, then measuring distance and area on a grid. <b>Where the idea comes from:</b> the story starts with a stall number such as <b>B-05-12</b> (section, row, stall) and moves on to <b>coordinates</b>, where the fixed order is <b>across first, then up</b>. Real markets number their stalls in many ways, so ours is a tidy made-up one. Coordinates go beyond what many Grade 4 pupils have met; questions g, h and i are there to stretch. <b>Common mistakes:</b> writing the up number first, e.g. (3, 6) for (6, 3); expecting stall numbers and grids to follow the same order (the stall number names the row, the <i>up</i> number, first); in question g, using 10 − 3 = 7 for the rows from 3 to 10 (there are 8, because both ends count). <b>Tip:</b> put a button on a checked longyi or a woven mat, and ask your child to tell you where it is with only two numbers. Then swap the two numbers and see where you land.',
};

// Keep stall numbers such as "B-05-12" and points such as (4, 3) on one line in S3's text (SVG pictures and MCQ options are left alone).
{
  const nw = x => typeof x === 'string' && !/^\s*<svg/.test(x) ? x.replace(/\b[A-Z]-\d\d-\d\d\b|\(\d+, \d+\)/g, m => `<span style="white-space:nowrap">${m}</span>`) : x;
  S3.intro = nw(S3.intro); S3.explore.setup = nw(S3.explore.setup); S3.adult = nw(S3.adult);
  for (const st of S3.explore.steps) st.text = nw(st.text);
  for (const k of S3.keys) k.text = nw(k.text);
  for (const q of S3.practice) { q.prompt = nw(q.prompt); q.hint = nw(q.hint); q.solution = Array.isArray(q.solution) ? q.solution.map(nw) : nw(q.solution); }
}
for (const t of [t21, t22, S3]) for (const st of t.explore.steps) if (st.art) { const f = st.art; st.art = () => fit(f()); }
for (const t of [t21, t22, S3]) for (const q of t.practice) if (Array.isArray(q.solution))
  q.solution = q.solution.reduce((acc, x) => { if (/^\s*<(svg|table|div)/.test(x) && acc.length) acc[acc.length - 1] += fit(x); else acc.push(x); return acc; }, []);

export default { t21, t22, S3 };
