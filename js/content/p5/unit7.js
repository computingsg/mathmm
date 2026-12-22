// P5 Unit 7 · Make a Supposition — original content, Myanmar context.
import { T, INK, svg } from './draw.js';
import { frac } from '../../format.js';

// bar showing a job split into equal parts, with shaded parts per worker per day
function jobBar(parts, segs, { w = 330, label = 'Whole job' } = {}) {
  const u = (w - 20) / parts; let g = '', x = 10;
  segs.forEach(([n, c, l]) => { for (let i = 0; i < n; i++) { g += `<rect x="${x}" y="22" width="${u}" height="34" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`; x += u; } if (l) g += T(x - n * u / 2, 74, l, { size: 12 }); });
  for (; x < w - 10 - 0.1; x += u) g += `<rect x="${x}" y="22" width="${u}" height="34" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  g += T(w / 2, 15, label, { size: 13 });
  return svg(`0 0 ${w} 82`, g, label, `style="max-width:${w + 10}px"`);
}
// grass model: two bars (original + growth)
function grassBars(rows, { unit = 1.6 } = {}) {
  let g = '', y = 26;
  rows.forEach(([lab, orig, grow]) => {
    g += T(10, y - 6, lab, { size: 12, anchor: 'start' });
    g += `<rect x="10" y="${y}" width="${orig * unit}" height="22" fill="#a9cc87" stroke="${INK}" stroke-width="1.8"/>`;
    g += `<rect x="${10 + orig * unit}" y="${y}" width="${grow * unit}" height="22" fill="#e8b341" stroke="${INK}" stroke-width="1.8"/>`;
    g += T(10 + orig * unit / 2, y + 16, 'grass at the start', { size: 11 }) + T(10 + orig * unit + grow * unit / 2, y + 16, `grew ${grow}`, { size: 11 });
    y += 52;
  });
  return svg(`0 0 340 ${y - 8}`, g, 'Bar model of grass at the start and grass that grew', 'style="max-width:360px"');
}

/* ===================== Topic 18: Taking the Whole Job as 1 ===================== */
const t18 = {
  id: 'p5t18',
  title: 'Taking the Whole Job as 1',
  intro: 'U Ba can paint the school wall in 6 days. Daw Lin can paint it in 3 days. How long if they work together? We don\'t know how big the wall is… and we don\'t need to! Call the whole job <b>1</b>.',
  skills: ['Fractions of a job', 'Working together', 'Rates per day'],
  explore: {
    setup: 'It is the last week of May. The new school year starts in June, so parents in Nyaungshwe are giving the long wall of Nang Kham\'s school a fresh coat of white paint. U Ba alone would take <b>6 days</b>. Daw Lin alone would take <b>3 days</b>. Nang Kham and her friends bring them cold sugarcane juice. If U Ba and Daw Lin work together, how many days will it take?',
    steps: [
      { who: 'weiming', mood: 'think', text: 'We don\'t know how long the wall is. How can we work anything out?' },
      { who: 'leo', text: 'Call the whole wall <b>1</b>. U Ba paints ' + frac(1, 6) + ' of the wall each day, and Daw Lin paints ' + frac(1, 3) + ' of the wall each day.' },
      { who: 'aisyah', text: 'Together they paint ' + frac(1, 6) + ' + ' + frac(1, 3) + ' = ' + frac(1, 6) + ' + ' + frac(2, 6) + ' = ' + frac(3, 6) + ' = <b>' + frac(1, 2) + '</b> of the wall each day.', art: () => jobBar(6, [[1, '#8cc7bf', 'U Ba'], [2, '#e58d7b', 'Daw Lin']], { label: 'Work done in one day (the wall = 6 equal parts)' }) },
      { who: 'chloe', text: 'Half a wall a day, so the whole wall takes 1 ÷ ' + frac(1, 2) + ' = <b>2 days</b>!' },
      { who: 'leo', mood: 'think', text: 'Check with a real number: imagine the wall is 6 m long. He paints 1 m a day, she paints 2 m a day, so together 3 m a day and 6 ÷ 3 = 2 days ✓. Whatever size we choose, the answer is the same. That is why we can call the whole job "1".' },
    ],
  },
  keys: [
    { title: 'The whole job is 1', text: 'If someone takes n days for a job, they do ' + frac(1, 'n') + ' of it each day.' },
    { title: 'Working together', text: 'Add the fractions done each day. Time together = 1 ÷ (fraction done together per day).' },
    { title: 'Working against', text: 'A pump that fills and a leak that empties: subtract the leak\'s fraction from the pump\'s.' },
    { title: 'Check with a number', text: 'Choose a whole job size that every time divides into (a common multiple) and check with whole numbers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In the hot season, a village near Bagan pumps its water up from a deep well into one big tank. Pump A fills the tank in <b>10</b> hours. Pump B fills it in <b>15</b> hours. How long do the two pumps take together?',
      template: '{0} hours', blanks: [{ answer: 6 }],
      hint: 'Each hour: ' + frac(1, 10) + ' + ' + frac(1, 15) + ' of the tank.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' = ' + frac(1, 6) + ' per hour.', '1 ÷ ' + frac(1, 6) + ' = <b>6 hours</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A copy shop in Yangon prints ' + frac(3, 5) + ' of the programmes for school sports day in <b>6 minutes</b>. How long does it take to print all of them?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'How long does ' + frac(1, 5) + ' of the job take?',
      solution: [frac(1, 5) + ' takes 6 ÷ 3 = 2 minutes.', 'The whole job (' + frac(5, 5) + ') takes 5 × 2 = <b>10 minutes</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'At Thingyan, Daw Mya and Auntie Thida wrap <i>mont phet htoke</i> (coconut rice cakes in banana leaf) to give to the whole street. Together they finish in <b>8 hours</b>. Daw Mya alone would take <b>12 hours</b>. How long would Auntie Thida take alone?',
      template: '{0} hours', blanks: [{ answer: 24 }],
      hint: 'Together they do ' + frac(1, 8) + ' per hour. Take away Daw Mya\'s ' + frac(1, 12) + '.',
      solution: [frac(1, 8) + ' − ' + frac(1, 12) + ' = ' + frac(3, 24) + ' − ' + frac(2, 24) + ' = ' + frac(1, 24) + ' per hour.', 'Auntie Thida alone: <b>24 hours</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'After the holidays, three friends pick up the litter on a stretch of Chaungtha beach. Working alone, they would take <b>10</b>, <b>15</b> and <b>30</b> hours. How long do they take together?',
      template: '{0} hours', blanks: [{ answer: 5 }],
      hint: 'Add three fractions: use 30 as the common denominator.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' + ' + frac(1, 30) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' + ' + frac(1, 30) + ' = ' + frac(6, 30) + ' = ' + frac(1, 5) + '.', 'Together: <b>5 hours</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The rains have washed holes in the earth road to a village, and the villagers are mending it before the rice harvest. Team A could mend the whole road in <b>20</b> days and Team B in <b>30</b> days. Team A works alone for <b>5</b> days, then both teams finish it together. How many days does the whole job take?',
      template: '{0} days', blanks: [{ answer: 14 }],
      hint: 'In 5 days Team A does 5 × ' + frac(1, 20) + ' of the road. Then the rest is done at ' + frac(1, 20) + ' + ' + frac(1, 30) + ' per day.',
      solution: ['Team A in 5 days: ' + frac(5, 20) + ' = ' + frac(1, 4) + '. Left: ' + frac(3, 4) + '.', 'Together: ' + frac(3, 60) + ' + ' + frac(2, 60) + ' = ' + frac(1, 12) + ' per day.', frac(3, 4) + ' ÷ ' + frac(1, 12) + ' = 9 days.', 'Total: 5 + 9 = <b>14 days</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A pump fills the water tank on a school roof in <b>6 hours</b>. But the old tank has a crack: when it is full and the pump is off, all the water leaks out in <b>10 hours</b>. Suppose the leak always runs at the same speed. If the pump runs and nobody mends the crack, how long does it take to fill the empty tank?',
      template: '{0} hours', blanks: [{ answer: 15 }],
      hint: 'Each hour the tank gains ' + frac(1, 6) + ' and loses ' + frac(1, 10) + '.',
      solution: [frac(1, 6) + ' − ' + frac(1, 10) + ' = ' + frac(5, 30) + ' − ' + frac(3, 30) + ' = ' + frac(1, 15) + ' per hour.', 'It takes <b>15 hours</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Zaw Zaw and Mi Cho are painting a mural of boats at sunset on the wall of a Mawlamyine library. Together they could paint it in <b>10</b> days. Instead, Zaw Zaw paints alone for <b>5</b> days, then Mi Cho finishes it alone in <b>20</b> more days. How long would Mi Cho take on her own?',
      template: '{0} days', blanks: [{ answer: 30 }],
      hint: 'Think of it as: both worked 5 days together (' + frac(5, 10) + ' of the job), then Mi Cho worked 15 more days alone.',
      solution: ['Imagine Mi Cho had also worked the first 5 days: then both worked 5 days, doing ' + frac(1, 2) + ' of the job.', 'So Mi Cho\'s other 15 days did the other ' + frac(1, 2) + '.', 'Mi Cho alone: 15 × 2 = <b>30 days</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A village wants a new wooden bridge over its stream. Carpenter A could build it alone in <b>75</b> days, and Carpenter B in <b>50</b> days. They start together, but A goes home for some days to help bring in the rice harvest. The bridge is finished <b>40</b> days after they started. How many days was A away?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'B worked all 40 days. How much of the job did B do? The rest was done by A.',
      solution: ['B: 40 × ' + frac(1, 50) + ' = ' + frac(4, 5) + ' of the job.', 'A did ' + frac(1, 5) + ', which takes A ' + frac(1, 5) + ' × 75 = 15 days.', 'Days A was away: 40 − 15 = <b>25 days</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A rice mill has two machines but only enough electricity to run one at a time. Alone, Machine A would mill a boatload of paddy in <b>12 hours</b> and Machine B in <b>18 hours</b>. They take turns: A runs for 1 hour, then B for 1 hour, then A, and so on. How long does it take to mill the whole load?',
      template: '{0} hours', blanks: [{ answer: 14.5 }],
      hint: 'In every 2 hours they do ' + frac(1, 12) + ' + ' + frac(1, 18) + ' = ' + frac(5, 36) + ' of the job. How many full rounds fit, and what is left?',
      solution: ['Every 2-hour round does ' + frac(5, 36) + '. 6 rounds (12 h) do ' + frac(30, 36) + '; ' + frac(6, 36) + ' is left.', 'A works hour 13: ' + frac(3, 36) + ' done, ' + frac(3, 36) + ' left.', 'B needs ' + frac(3, 36) + ' ÷ ' + frac(2, 36) + ' = 1.5 hours.', 'Total: 12 + 1 + 1.5 = <b>14.5 hours</b>.'] },
  ],
  adult: '<b>What it builds:</b> using fractions to describe how fast a job gets done, even when the size of the job is unknown. This is challenge work: it uses adding, subtracting and dividing fractions.<br><b>Common mistakes:</b> adding the times (6 + 3 days) instead of the fractions done each day; forgetting to subtract a leak; in turn-taking problems, assuming the last turn is a full hour.<br><b>Tip:</b> try it with a real job, such as shelling a bowl of peanuts. Time your child alone, time yourself alone, and work out together how long the two of you should need. Then shell a bowl together and see how close you were.',
};

/* ===================== Topic 19: Grass That Keeps Growing ===================== */
const t19 = {
  id: 'p5t19',
  title: 'Grass That Keeps Growing',
  intro: 'Goats eat the grass, but the grass keeps growing! Ticket sellers serve the queue, but people keep joining it. These "growing" problems look impossible until you find the hidden growth.',
  skills: ['Supposition', 'Growth per day', 'Comparing two cases'],
  img: { src: 'img/p5/p5t19.webp', alt: 'Goats graze on a grassy island in the Ayeyarwady while new grass grows, and Saw Htoo and Shwe Zee watch' },
  explore: {
    setup: 'When the rains end, the Ayeyarwady falls and grassy islands appear in the river near Mandalay. A goat herder takes his goats across by boat to one of them. The grass there grows at a steady rate. <b>10 goats</b> would finish it in <b>20 days</b>. <b>15 goats</b> would finish it in <b>10 days</b>. How long would <b>25 goats</b> take to eat all the grass?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'More goats should finish faster… but the grass grows while they eat. How do we deal with that?' },
      { who: 'leo', text: 'Suppose one goat eats <b>1 share</b> of grass a day. 10 goats × 20 days = <b>200 shares</b> eaten. 15 goats × 10 days = <b>150 shares</b> eaten.' },
      { who: 'aisyah', text: 'Both started with the same grass. The first case ate 50 more because the grass grew for <b>10 extra days</b>. So the grass grows 50 ÷ 10 = <b>5 shares a day</b>.', art: () => grassBars([['10 goats, 20 days: 200 shares', 100, 100], ['15 goats, 10 days: 150 shares', 100, 50]]) },
      { who: 'weiming', text: 'Grass at the start: 200 − 20 × 5 = <b>100 shares</b>. (Check: 150 − 10 × 5 = 100 ✓.)' },
      { who: 'chloe', text: 'With 25 goats: 5 of them just eat the new growth each day. The other 20 eat the 100 shares at the start: 100 ÷ 20 = <b>5 days</b>!' },
      { who: 'leo', mood: 'think', text: 'The queue at a busy bus station works the same way: people keep joining (the "growth") while the ticket sellers serve them (the "goats").' },
    ],
  },
  keys: [
    { title: 'Use shares', text: 'Suppose one goat (or one ticket counter, one pump) deals with 1 share each day (or minute, or hour).' },
    { title: 'Find the growth', text: 'Growth per day = (difference in shares eaten) ÷ (difference in days).' },
    { title: 'Find the start', text: 'Shares at the start = shares eaten − growth × days.' },
    { title: 'Share the work', text: 'Some goats just keep up with the growth; the rest eat the starting grass. Time = start ÷ (goats − growth).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A field beside a village near Bagan feeds <b>10</b> goats for <b>12</b> days, or <b>8</b> goats for <b>16</b> days. The grass grows steadily. How many shares does it grow each day, and how long would it feed <b>6</b> goats?',
      template: 'Growth: {0} shares a day &nbsp; 6 goats: {1} days', blanks: [{ answer: 2, label: 'growth per day' }, { answer: 24, label: 'days for 6 goats' }],
      hint: '10 × 12 = 120 shares and 8 × 16 = 128 shares. The extra 8 shares grew in the extra 4 days.',
      solution: ['Growth: (128 − 120) ÷ (16 − 12) = <b>2</b> shares a day.', 'Start: 120 − 12 × 2 = 96 shares.', '6 goats: 2 keep up with growth, 4 eat the 96: 96 ÷ 4 = <b>24 days</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In a growing-grass problem, why do <b>more</b> goats finish the field in <b>fewer</b> days but eat <b>fewer</b> shares altogether?',
      options: ['Because each goat eats less.', 'Because the grass has fewer days to grow.', 'Because the field gets smaller.'], answer: 1,
      hint: 'Total eaten = grass at the start + grass that grew. Which part changes?',
      solution: 'The grass at the start is the same. With fewer days, <b>less new grass grows</b>, so fewer shares are eaten in total.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'It is the day before the Thingyan holidays, and everyone is going home. At a big bus station in Yangon, travellers join the ticket queue at a steady rate. Each counter serves one person a minute. With <b>5</b> counters open the queue clears in <b>30</b> minutes; with <b>6</b> counters it clears in <b>20</b> minutes. To clear it in <b>12</b> minutes, how many counters are needed?',
      template: '{0} counters', blanks: [{ answer: 8 }],
      hint: 'In the two cases 5 × 30 = 150 and 6 × 20 = 120 people are served. Find how many join per minute and how many were waiting at the start.',
      solution: ['Joining rate: (150 − 120) ÷ (30 − 20) = 3 people a minute.', 'Waiting at the start: 150 − 30 × 3 = 60.', 'In 12 minutes: 60 + 12 × 3 = 96 people must be served. 96 ÷ 12 = <b>8 counters</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the hot season near Meiktila there is no rain, and the grass in a field <b>dries up</b> at a steady rate. The field would feed <b>30</b> goats for <b>15</b> days, or <b>42</b> goats for <b>12</b> days. How long would it feed <b>12</b> goats?',
      template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'This time the grass shrinks, so the longer case eats <b>less</b> in total. 30 × 15 = 450 and 42 × 12 = 504.',
      solution: ['Grass lost per day: (504 − 450) ÷ (15 − 12) = 18 shares.', 'Start: 450 + 15 × 18 = 720 shares.', 'Each day 12 goats eat 12 shares and 18 shares dry up: 720 ÷ (12 + 18) = <b>24 days</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Villagers near Kalaw are emptying their pond to clean out the mud, but a spring keeps adding water steadily. <b>8</b> pumps can empty it in <b>6</b> hours; <b>5</b> pumps can empty it in <b>12</b> hours. How long would <b>3</b> pumps take?',
      template: '{0} hours', blanks: [{ answer: 36 }],
      hint: '8 × 6 = 48 and 5 × 12 = 60 shares of water pumped.',
      solution: ['Spring: (60 − 48) ÷ (12 − 6) = 2 shares an hour.', 'Start: 48 − 6 × 2 = 36 shares.', '3 pumps: 36 ÷ (3 − 2) = <b>36 hours</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Saw Htoo\'s uncle has a field near Hpa-An. It feeds <b>12</b> goats for <b>16</b> days or <b>9</b> goats for <b>24</b> days. How many goats could graze there <b>forever</b> without the grass running out, if it keeps growing like this?',
      template: '{0} goats', blanks: [{ answer: 3 }],
      hint: 'Goats can graze forever if they eat exactly what grows each day.',
      solution: ['12 × 16 = 192 and 9 × 24 = 216.', 'Growth: (216 − 192) ÷ (24 − 16) = 3 shares a day.', '<b>3</b> goats eat only the new growth, so the field never runs out.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Before a football match at Thuwunna Stadium in Yangon, fans join the entrance queue steadily. With <b>4</b> gates open the queue clears in <b>40</b> minutes; with <b>6</b> gates it clears in <b>20</b> minutes. How long with <b>10</b> gates?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: '4 × 40 = 160 and 6 × 20 = 120 shares. Then think: how many gates just keep up with the new arrivals?',
      solution: ['Joining: (160 − 120) ÷ (40 − 20) = 2 gate-shares a minute.', 'Waiting at the start: 160 − 40 × 2 = 80.', '2 gates keep up with new arrivals; the other 8 clear the 80: 80 ÷ 8 = <b>10 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In a village near Pyay, cows and goats share one field. One cow eats as much as <b>4</b> goats. The field feeds <b>20</b> cows for <b>15</b> days, or <b>50</b> goats for <b>30</b> days. How long would it feed <b>7</b> cows and <b>28</b> goats together?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'Change everything into goat-shares: 20 cows eat like 80 goats.',
      solution: ['80 × 15 = 1200 and 50 × 30 = 1500 goat-shares.', 'Growth: 300 ÷ 15 = 20 a day. Start: 1200 − 15 × 20 = 900.', '7 cows + 28 goats = 28 + 28 = 56 goat-shares a day.', '900 ÷ (56 − 20) = <b>25 days</b>.'] },
  ],
  adult: '<b>What it builds:</b> comparing two cases to find something hidden, using only whole numbers and bar models. This goes beyond ordinary primary school work, so take it slowly.<br><b>Common mistakes:</b> ignoring the growth and dividing directly; using the number of goats instead of goats × days; forgetting that grass can also dry up.<br><b>Tip:</b> fill a cup with water, then scoop it out with a spoon while you pour in a thin, steady stream. Ask: "How many spoonfuls just keep up with the new water?" That is the idea of the whole topic.<br><b>Where the idea comes from:</b> the English scientist Isaac Newton put a puzzle about cows and growing grass in a book about 300 years ago.',
};

export default { p5t18: t18, p5t19: t19 };
