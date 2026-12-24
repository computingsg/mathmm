// P5 Unit 8 · Use Equations — original content, Myanmar context.
import { T, INK, svg } from './draw.js';
import { frac } from '../../format.js';

// simple bar model: rows of [label, [[width, colour, text], ...]]
function bars(rows, { u = 26, w = 340, label = 'Bar model' } = {}) {
  let g = '', y = 8;
  rows.forEach(([lab, segs]) => {
    g += T(4, y + 19, lab, { size: 12, anchor: 'start' });
    let x = 86;
    segs.forEach(([n, c, t]) => { g += `<rect x="${x}" y="${y}" width="${n * u}" height="28" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`; if (t) g += T(x + n * u / 2, y + 19, t, { size: 12 }); x += n * u; });
    y += 40;
  });
  return svg(`0 0 ${w} ${y}`, g, label, `style="max-width:${w + 10}px"`);
}
// a straight road with two travellers and a meeting point
function road(len, la, lb, { mid = 'meet', w = 340 } = {}) {
  const g = `<line x1="20" y1="40" x2="${w - 20}" y2="40" stroke="${INK}" stroke-width="3"/>`
    + `<circle cx="20" cy="40" r="8" fill="#e58d7b" stroke="${INK}" stroke-width="2"/><circle cx="${w - 20}" cy="40" r="8" fill="#8cc7bf" stroke="${INK}" stroke-width="2"/>`
    + T(20, 24, la, { size: 12, anchor: 'start' }) + T(w - 20, 24, lb, { size: 12, anchor: 'end' })
    + `<path d="M40 56 L120 56" stroke="#cf3f2e" stroke-width="2.5" marker-end="url(#ah)"/><path d="M${w - 40} 56 L${w - 120} 56" stroke="#1f7a74" stroke-width="2.5" marker-end="url(#ah)"/>`
    + `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${INK}"/></marker></defs>`
    + T(w / 2, 80, len, { size: 13 }) + T(w / 2, 34, mid, { size: 11, fill: '#7a6a00' });
  return svg(`0 0 ${w} 90`, g, 'Two travellers on a straight road moving towards each other', `style="max-width:${w + 10}px"`);
}
const Y = '#e8b341', P = '#e58d7b', G = '#8cc7bf';

/* ===================== Topic 20: Journey Problems with Equations ===================== */
const t20 = {
  id: 'p5t20',
  title: 'Journey Problems with Equations',
  intro: 'When a journey problem has an unknown distance or time, give it a name: a box ▢ or a letter. Then write what you know as an equation and solve it step by step.',
  skills: ['Distance = speed × time', 'Writing an equation', 'Two-part journeys'],
  img: { src: 'img/p5/p5t20.webp', alt: 'Nang Kham and Thiri walk towards each other from two ends of U Bein Bridge at sunrise' },
  explore: {
    setup: 'It is the hot-season holiday and Min Thu is staying with his cousins in a village near Pyay. He cycles along the river road at <b>12 km/h</b> to take a bag of mangoes to Grandma Khin. When he is ready to leave, his tyre is flat! He doesn\'t fuss: he pushes his bicycle back along the same road at <b>4 km/h</b>. He spends <b>2 hours</b> on the road altogether. How far away is Grandma Khin\'s house?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'We know the speeds and the total time, but not the distance or each part\'s time.' },
      { who: 'leo', text: 'Call the distance <b>d km</b>. Time = distance ÷ speed. Going takes <b>d ÷ 12</b> hours and coming back takes <b>d ÷ 4</b> hours.' },
      { who: 'aisyah', text: 'The two times add up to 2 hours: <b>d ÷ 12 + d ÷ 4 = 2</b>.' },
      { who: 'arjun', text: 'd ÷ 4 is the same as 3 lots of d ÷ 12. So 4 lots of (d ÷ 12) make 2 hours, and d ÷ 12 = ' + frac(1, 2) + ' hour. That means d = 12 × ' + frac(1, 2) + ' = <b>6 km</b>!' },
      { who: 'leo', mood: 'think', text: 'Check: 6 km at 12 km/h takes ' + frac(1, 2) + ' h, and 6 km at 4 km/h takes 1' + frac(1, 2) + ' h. Together: 2 h ✓. Naming the unknown turned a puzzle into an equation.' },
    ],
  },
  keys: [
    { title: 'Name the unknown', text: 'Choose what you don\'t know (a distance or a time) and call it ▢ or a letter.' },
    { title: 'Speed, distance, time', text: 'Distance = speed × time. Time = distance ÷ speed. Write each part of the journey this way.' },
    { title: 'Find what is equal', text: 'Look for two things that must be equal: the same distance, the same total time, or the same meeting time.' },
    { title: 'Check in the story', text: 'Put your answer back into every sentence of the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nang Kham and Thiri stand <b>900 m</b> apart on U Bein Bridge, the long teak footbridge at Amarapura. They walk towards each other, Nang Kham at <b>40 m/min</b> and Thiri at <b>60 m/min</b>. After how many minutes do they meet?',
      template: '{0} minutes', blanks: [{ answer: 9 }],
      art: road('900 m', 'Nang Kham 40 m/min', 'Thiri 60 m/min'),
      hint: 'Let the time be t minutes. Together they cover 40t + 60t metres.',
      solution: ['40 × t + 60 × t = 900, so 100 × t = 900.', 't = <b>9 minutes</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'An old bus leaves Hpa-An bus station at <b>600 m/min</b>. <b>10 minutes</b> later a pick-up truck leaves the same station on the same road at <b>900 m/min</b>. How many minutes after it sets off does the pick-up catch the bus?',
      template: '{0} minutes', blanks: [{ answer: 20 }],
      hint: 'Let the pick-up drive for t minutes. The bus has then driven for t + 10 minutes. Both have gone the same distance.',
      solution: ['900 × t = 600 × (t + 10) = 600 × t + 6000.', '300 × t = 6000, so t = <b>20 minutes</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Saw Htoo cycles up a long hill road at <b>10 km/h</b> and back down the same road at <b>15 km/h</b>. What is his <b>average speed</b> for the whole up-and-down trip?',
      template: '{0} km/h', blanks: [{ answer: 12 }],
      hint: 'It is not (10 + 15) ÷ 2! Choose a length for the road, say 30 km, and find the total time.',
      solution: ['Suppose the hill road is 30 km (any length works).', 'Up: 30 ÷ 10 = 3 h. Down: 30 ÷ 15 = 2 h.', 'Average speed = total distance ÷ total time = 60 ÷ 5 = <b>12 km/h</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Ja Seng lives in a village near Myitkyina. On a cool morning she jogs from home to the bank of the Ayeyarwady at <b>10 km/h</b> and walks back along the same path at <b>5 km/h</b>. The round trip takes <b>1' + frac(1, 2) + ' hours</b>. How far is the river from her home?',
      template: '{0} km', blanks: [{ answer: 5 }],
      hint: 'd ÷ 10 + d ÷ 5 = 1' + frac(1, 2) + '. The walk back takes twice as long as the jog.',
      solution: ['The walk takes twice as long as the jog, so the jog is ' + frac(1, 3) + ' of 1' + frac(1, 2) + ' h = ' + frac(1, 2) + ' h.', 'd = 10 × ' + frac(1, 2) + ' = <b>5 km</b>.', 'Check: 5 ÷ 5 = 1 h back; ' + frac(1, 2) + ' + 1 = 1' + frac(1, 2) + ' h ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'School starts soon! If Min Thu walks to school at <b>80 m/min</b>, he arrives exactly on time. If he walks at <b>60 m/min</b>, he is <b>5 minutes late</b>. How far is his school?',
      template: '{0} m', blanks: [{ answer: 1200 }],
      hint: 'Let the on-time journey take t minutes. Then 80 × t = 60 × (t + 5).',
      solution: ['80 × t = 60 × t + 300, so 20 × t = 300 and t = 15 minutes.', 'Distance = 80 × 15 = <b>1200 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Lian and Su Su cycle towards each other from the two ends of a straight <b>4 km</b> road through the rice fields, at <b>5 km/h</b> and <b>7 km/h</b>. Su Su\'s dog Nyo Lay ("Little Brown") runs at <b>15 km/h</b>, back and forth between them, until they meet. When do they meet, and how far does Nyo Lay run altogether?',
      template: 'They meet after {0} minutes. Nyo Lay runs {1} km.', blanks: [{ answer: 20, label: 'minutes' }, { answer: 5, label: 'km run by Nyo Lay' }],
      hint: 'Don\'t follow Nyo Lay back and forth! First find how long the cycling lasts. Nyo Lay runs for exactly that long.',
      solution: ['Together they close 5 + 7 = 12 km every hour. 4 ÷ 12 = ' + frac(1, 3) + ' h = <b>20 minutes</b>.', 'Nyo Lay runs for ' + frac(1, 3) + ' h at 15 km/h: 15 × ' + frac(1, 3) + ' = <b>5 km</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A ferry on the Ayeyarwady goes downstream at <b>80 m/min</b> and upstream at <b>60 m/min</b>. Its engine works just as hard both ways. What is its speed in still water, and how fast is the current?',
      template: 'Still water: {0} m/min &nbsp; Current: {1} m/min', blanks: [{ answer: 70, label: 'still-water speed' }, { answer: 10, label: 'current' }],
      hint: 'Downstream = boat + current. Upstream = boat − current.',
      solution: ['Boat + current = 80 and boat − current = 60.', 'Adding: 2 × boat = 140, so boat = <b>70 m/min</b> and current = <b>10 m/min</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On a windy day, Nanda cycles <b>against</b> the wind at <b>12 km/h</b> from his village to Chaungtha beach, then rides back <b>with</b> the wind at <b>20 km/h</b>. The round trip takes <b>2 hours</b>. How far is the beach from his home?',
      template: '{0} km', blanks: [{ answer: 15 }],
      hint: 'd ÷ 12 + d ÷ 20 = 2. Use 60 as a common multiple: d ÷ 12 is 5 sixtieths of d.',
      solution: ['d ÷ 12 + d ÷ 20 = 5d ÷ 60 + 3d ÷ 60 = 8d ÷ 60 = 2.', '8d = 120, so d = <b>15 km</b>.', 'Check: 15 ÷ 12 = 1¼ h, 15 ÷ 20 = ¾ h, total 2 h ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A Yangon class is going by bus to visit a mango farm near Bago. At <b>60 km/h</b> it arrives <b>10 minutes late</b>. At <b>80 km/h</b> it arrives <b>5 minutes early</b>. How far is the farm?',
      template: '{0} km', blanks: [{ answer: 60 }],
      hint: 'The two journeys differ by 15 minutes = ' + frac(1, 4) + ' hour. So d ÷ 60 − d ÷ 80 = ' + frac(1, 4) + '.',
      solution: ['d ÷ 60 − d ÷ 80 = 4d ÷ 240 − 3d ÷ 240 = d ÷ 240.', 'd ÷ 240 = ' + frac(1, 4) + ', so d = <b>60 km</b>.', 'Check: 60 km takes 1 h at 60 km/h and 45 min at 80 km/h: 15 min apart ✓'] },
  ],
  adult: '<b>What it builds:</b> giving a name to an unknown distance or time, then writing the story as an equation. Solving equations with letters goes beyond primary school; children can reason with a box ("4 lots of ▢ make 2") or draw bars instead.<br><b>Common mistakes:</b> averaging two speeds directly (question c); forgetting the head start in time (b, e); following the dog back and forth (f).<br><b>Tip:</b> time a walk you both know, such as to the market and back, once at a normal pace and once slowly. Then ask your child to say the equation as a sentence: "time going plus time coming back equals the whole time".',
};

/* ===================== Topic 21: Heads and Legs with Equations ===================== */
const t21 = {
  id: 'p5t21',
  title: 'Heads and Legs with Equations',
  intro: 'Chickens and goats, trishaws and bicycles, right and wrong answers: two kinds of things mixed together. Name one unknown, write the total, and the equation does the rest.',
  skills: ['Supposition', 'One unknown', 'Checking both totals'],
  explore: {
    setup: 'Nang Kham is visiting Saw Htoo\'s family in a village near Hpa-An. When the rain pours down, all the chickens and goats run to keep dry under the wooden house, which stands on tall posts. Nang Kham peeps under the floor and counts <b>20 heads</b>. Saw Htoo counts <b>56 legs</b>. How many of each animal are there?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Every animal has one head, but chickens have 2 legs and goats have 4.' },
      { who: 'leo', text: 'Way 1, suppose: if all 20 were chickens, there would be 40 legs. We have 16 more. Each goat adds 2 legs, so 16 ÷ 2 = <b>8 goats</b>.', art: () => bars([['20 chickens?', [[10, Y, '40 legs']]], ['really', [[10, Y, '40 legs'], [4, P, '+16']]]], { u: 16, label: 'Comparing 40 legs with 56 legs' }) },
      { who: 'weiming', text: 'Way 2, equation: call the number of goats <b>g</b>. Then there are 20 − g chickens. Legs: 4 × g + 2 × (20 − g) = 56.' },
      { who: 'chloe', text: 'That is 4g + 40 − 2g = 56, so 2g = 16 and g = 8. Goats: <b>8</b>. Chickens: 20 − 8 = <b>12</b>.' },
      { who: 'leo', mood: 'think', text: 'Check both totals: 8 + 12 = 20 heads ✓ and 32 + 24 = 56 legs ✓. Both ways give the same answer; the equation is just the supposition written down.' },
    ],
  },
  keys: [
    { title: 'Suppose all the same', text: 'Pretend everything is the first kind. The difference in the total tells you how many of the second kind.' },
    { title: 'Or name one unknown', text: 'Call one kind ▢ or a letter. The other kind is (total − ▢).' },
    { title: 'Penalties count too', text: 'For marks with penalties, each wrong answer loses the marks you would have got and the penalty.' },
    { title: 'Check both totals', text: 'Your answer must fit the number of heads (or items) and the number of legs (or marks).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Khun Aung\'s family keeps ducks and goats: <b>15</b> heads and <b>48</b> legs. How many of each?',
      template: '{0} ducks, {1} goats', blanks: [{ answer: 6, label: 'ducks' }, { answer: 9, label: 'goats' }],
      hint: 'If all 15 were ducks: 30 legs. How many legs short?',
      solution: ['All ducks: 30 legs. Short by 48 − 30 = 18.', 'Each goat adds 2: 18 ÷ 2 = <b>9 goats</b>, 15 − 9 = <b>6 ducks</b>.', 'Check: 9 × 4 + 6 × 2 = 36 + 12 = 48 legs ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Outside a busy market in Mandalay, <b>30</b> cars and motorcycles are parked, with <b>100</b> wheels altogether. How many of each?',
      template: '{0} cars, {1} motorcycles', blanks: [{ answer: 20, label: 'cars' }, { answer: 10, label: 'motorcycles' }],
      hint: 'Call the number of cars c: 4 × c + 2 × (30 − c) = 100.',
      solution: ['4c + 60 − 2c = 100, so 2c = 40.', 'c = <b>20</b> cars and 30 − 20 = <b>10</b> motorcycles.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'After the rain, Sai Lin looks for spiders (8 legs) and beetles (6 legs) in the school garden. He finds <b>18</b> of them, with <b>124</b> legs altogether. How many of each?',
      template: '{0} spiders, {1} beetles', blanks: [{ answer: 8, label: 'spiders' }, { answer: 10, label: 'beetles' }],
      hint: 'If all were beetles: 18 × 6 = 108 legs.',
      solution: ['All beetles: 108 legs. Extra: 124 − 108 = 16.', 'Each spider adds 2: 16 ÷ 2 = <b>8 spiders</b>, 18 − 8 = <b>10 beetles</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At a school in Mawlamyine, the class maths quiz has <b>20</b> questions. Each correct answer earns <b>5</b> marks and each wrong answer <b>loses 2</b> marks. Mi Cho answers all of them and scores <b>72</b>. How many did she get right?',
      template: '{0} correct', blanks: [{ answer: 16 }],
      hint: 'All correct would be 100 marks. Each wrong answer costs 5 + 2 = 7 marks.',
      solution: ['All right: 100. Lost: 100 − 72 = 28.', 'Each wrong answer costs 7, so 28 ÷ 7 = 4 wrong.', 'Correct: 20 − 4 = <b>16</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Thiri buys <b>25</b> snacks at a tea shop to share with her class. Samusas cost <b>300 kyats</b> each and <i>e kya kway</i> (fried dough sticks) cost <b>500 kyats</b> each. She pays <b>10,500 kyats</b>. How many <i>e kya kway</i> did she buy?',
      template: '{0} <i>e kya kway</i>', blanks: [{ answer: 15 }],
      hint: 'If all 25 were samusas, she would pay 7,500 kyats. How much more did she really pay?',
      solution: ['All samusas: 25 × 300 = 7,500 kyats. Extra: 10,500 − 7,500 = 3,000 kyats.', 'Each <i>e kya kway</i> costs 200 kyats more than a samusa: 3,000 ÷ 200 = <b>15</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'U Kyaw takes <b>100</b> big clay water jars from the potteries of Twante to Yangon by boat. He earns <b>3,000 kyats</b> for each jar that arrives safely but must pay <b>9,000 kyats</b> for each jar that breaks. He ends up with <b>216,000 kyats</b>. How many jars broke?',
      template: '{0} jars', blanks: [{ answer: 7 }],
      hint: 'With no breakages he would earn 300,000 kyats. Each broken jar costs him 3,000 + 9,000 = 12,000 kyats.',
      solution: ['300,000 − 216,000 = 84,000 kyats less.', '84,000 ÷ 12,000 = <b>7</b> broken jars.', 'Check: 93 × 3,000 − 7 × 9,000 = 279,000 − 63,000 = 216,000 kyats ✓'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A repair shop in Pathein is mending <b>30</b> bicycles and trishaws. A trishaw (<i>sai-kar</i>) has 3 wheels. There are <b>72</b> wheels in the shop. How many of each?',
      template: '{0} trishaws, {1} bicycles', blanks: [{ answer: 12, label: 'trishaws' }, { answer: 18, label: 'bicycles' }],
      hint: 'If all were bicycles: 60 wheels.',
      solution: ['All bicycles: 60 wheels. Extra: 12.', 'Each trishaw adds 1: <b>12</b> trishaws and <b>18</b> bicycles.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Outside a school gate at home time there are <b>18</b> vehicles: cars (4 wheels), bicycles (2 wheels) and trishaws (3 wheels), with <b>52</b> wheels altogether. There is <b>one more bicycle than trishaws</b>. How many of each?',
      template: '{0} cars, {1} bicycles, {2} trishaws', blanks: [{ answer: 5, label: 'cars' }, { answer: 7, label: 'bicycles' }, { answer: 6, label: 'trishaws' }],
      hint: 'Call the trishaws t. Then there are t + 1 bicycles and 18 − t − (t + 1) cars. Write the wheel total.',
      solution: ['Trishaws t, bicycles t + 1, cars 17 − 2t.', 'Wheels: 3t + 2(t + 1) + 4(17 − 2t) = 3t + 2t + 2 + 68 − 8t = 70 − 3t.', '70 − 3t = 52, so t = 6: <b>6</b> trishaws, <b>7</b> bicycles, <b>5</b> cars.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Eh Wah looks after his family\'s <b>15</b> ducks and buffaloes. The buffaloes have <b>6 more legs</b> altogether than the ducks. How many buffaloes are there?',
      template: '{0} buffaloes', blanks: [{ answer: 6 }],
      hint: 'Call the buffaloes b. Buffalo legs: 4b. Duck legs: 2 × (15 − b).',
      solution: ['4b = 2(15 − b) + 6 = 36 − 2b.', '6b = 36, so b = <b>6</b> buffaloes (and 9 ducks).', 'Check: 24 buffalo legs, 18 duck legs, difference 6 ✓'] },
  ],
  adult: '<b>What it builds:</b> the "suppose they are all the same" method, and seeing that an equation says the same thing in letters. The arithmetic is ordinary whole numbers and money; the equations go beyond primary school.<br><b>Common mistakes:</b> forgetting that a wrong answer loses both the marks it could have earned <i>and</i> the penalty (d, f); checking only one total.<br><b>Tip:</b> use beans and matchsticks. Put down beans for the heads, give every bean 2 legs, then hand out the matchsticks that are left, 2 at a time. The beans with 4 legs are the goats.',
};

/* ===================== Maths Story 3: Counting Across the River ===================== */
const s3 = {
  id: 'p5S3',
  title: 'Maths Story: Counting Across the River',
  intro: 'Two groups of friends shout to each other across a little river near Hpa-An. "Send one over and we\'ll be equal!" Can you find how many are in each group?',
  skills: ['Giving and taking', 'Ages', 'Two unknowns'],
  explore: {
    setup: 'In the cool season, when the river is low, a bamboo bridge joins two villages near Hpa-An. After school, Zaw Zaw\'s group and Su Su\'s group play on opposite banks. Zaw Zaw calls: "If one of you crosses the bridge to us, our groups will be <b>equal</b>!" Su Su replies: "If one of <i>you</i> crosses to us, we\'ll have <b>twice as many</b> as you!" How many are in each group?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'Two unknowns again. Where do we start?' },
      { who: 'leo', text: 'If one child moving from Su Su\'s group makes them equal, Su Su\'s group has <b>2 more</b> than Zaw Zaw\'s (she loses 1 and he gains 1).' },
      { who: 'chloe', text: 'Now one moves the other way. Zaw Zaw\'s group loses 1, Su Su\'s gains 1, so the gap becomes 2 + 2 = <b>4</b>. And then Su Su\'s group is twice Zaw Zaw\'s.', art: () => bars([['Zaw Zaw − 1', [[4, G, '1 part']]], ['Su Su + 1', [[4, G, '1 part'], [4, P, '4']]]], { u: 22, label: 'After one child crosses to Su Su: her group is twice Zaw Zaw\'s, and 4 more' }) },
      { who: 'weiming', text: 'Twice as many and 4 more means one part is 4. Zaw Zaw\'s group then has 4, so before it had <b>5</b>. Su Su\'s had 4 + 4 − 1 = <b>7</b>.' },
      { who: 'leo', mood: 'think', text: 'Check: 7 − 1 = 6 and 5 + 1 = 6, equal ✓. 5 − 1 = 4 and 7 + 1 = 8 = 2 × 4 ✓. Puzzles like this have been told for hundreds of years, often about shepherds and sheep; ours happens beside a bamboo bridge.' },
    ],
  },
  keys: [
    { title: 'Moving one changes the gap by two', text: 'When 1 moves from one group to the other, one loses 1 and the other gains 1, so the difference changes by 2.' },
    { title: 'Find the difference first', text: '"Equal after moving" tells you the difference before moving.' },
    { title: 'Ages keep the gap', text: 'Two people\'s age difference never changes. Use it as the known part of a bar model.' },
    { title: 'Check every sentence', text: 'Test your answer in each condition of the story.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two teams line up for tug-of-war on school sports day. If <b>2</b> pupils move from Team B to Team A, the two teams are equal. How many more pupils does Team B have than Team A?',
      template: '{0} more', blanks: [{ answer: 4 }],
      hint: 'Team B loses 2 and Team A gains 2.',
      solution: 'Moving 2 closes a gap of 2 + 2 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Thiri is <b>11</b> and her mum is <b>39</b>. In how many years will Mum be exactly <b>3 times</b> as old as Thiri?',
      template: '{0} years', blanks: [{ answer: 3 }],
      hint: 'The difference stays 28. When Mum is 3 times as old, the difference is 2 times Thiri\'s age.',
      solution: ['Difference: 39 − 11 = 28 years, always.', 'Mum = 3 parts, Thiri = 1 part, so 2 parts = 28 and Thiri will be 14.', '14 − 11 = <b>3 years</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'If Zaw Zaw gives Su Su <b>2</b> marbles, they have the same number. If Su Su gives Zaw Zaw <b>2</b> marbles, Zaw Zaw has <b>3 times</b> as many as she does. How many marbles does each have?',
      template: 'Su Su: {0} &nbsp; Zaw Zaw: {1}', blanks: [{ answer: 6, label: 'Su Su' }, { answer: 10, label: 'Zaw Zaw' }],
      hint: 'Zaw Zaw has 4 more. After Su Su gives 2, the gap is 8.',
      solution: ['Zaw Zaw has 4 more than Su Su.', 'After Su Su gives 2, the gap is 8, and Zaw Zaw has 3 parts to her 1 part: 2 parts = 8, 1 part = 4.', 'Su Su had 4 + 2 = <b>6</b>; Zaw Zaw had <b>10</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'U Kyaw carves marionettes in Mandalay, and his son helps to paint them. U Kyaw is <b>24</b> years older than his son. He is also <b>4 times</b> as old as his son. How old are they?',
      template: 'Son: {0} &nbsp; U Kyaw: {1}', blanks: [{ answer: 8, unit: 'years', label: 'son' }, { answer: 32, unit: 'years', label: 'U Kyaw' }],
      hint: 'Father = 4 parts, son = 1 part. The 3 extra parts are 24 years.',
      solution: ['3 parts = 24, so 1 part = 8.', 'Son <b>8</b>, father <b>32</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mi Cho\'s aunt is packing rambutans for the market in Mawlamyine. Basket A has <b>3 times</b> as many as Basket B. After <b>20</b> are moved from A to B, the baskets have the same number. How many were in each at first?',
      template: 'A: {0} &nbsp; B: {1}', blanks: [{ answer: 60, label: 'Basket A' }, { answer: 20, label: 'Basket B' }],
      hint: 'Moving 20 makes them equal, so A had 40 more than B.',
      solution: ['A − B = 40, and A is 3 parts, B is 1 part, so 2 parts = 40.', 'B = <b>20</b>, A = <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two buses carry <b>100</b> pupils altogether to Yangon Zoo. If <b>26</b> pupils move from Bus B to Bus A, both buses have the same number. How many are in each bus at first?',
      template: 'Bus A: {0} &nbsp; Bus B: {1}', blanks: [{ answer: 24, label: 'Bus A' }, { answer: 76, label: 'Bus B' }],
      hint: 'When they are equal, each bus has 50.',
      solution: ['After moving, each has 50.', 'Bus A had 50 − 26 = <b>24</b>; Bus B had 50 + 26 = <b>76</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Three friends share <b>120</b> rubber bands to make long ropes for <i>phan khone</i>, the jumping game. Nang Kham and Min Thu get the same number, and Saw Htoo gets <b>15 more</b> than each of them. How many does each get?',
      template: 'Nang Kham: {0} &nbsp; Min Thu: {1} &nbsp; Saw Htoo: {2}', blanks: [{ answer: 35, label: 'Nang Kham' }, { answer: 35, label: 'Min Thu' }, { answer: 50, label: 'Saw Htoo' }],
      hint: 'Take away Saw Htoo\'s extra 15 first; then the rest splits into 3 equal shares.',
      solution: ['120 − 15 = 105, and 105 ÷ 3 = 35.', 'Nang Kham <b>35</b>, Min Thu <b>35</b>, Saw Htoo 35 + 15 = <b>50</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Back at the river: "If <b>3</b> of you cross to us, we\'ll be equal," says Zaw Zaw. "If <b>3</b> of you cross to us, we\'ll have <b>twice</b> as many as you," says Su Su. How many are in each group now?',
      template: 'Zaw Zaw\'s group: {0} &nbsp; Su Su\'s group: {1}', blanks: [{ answer: 15, label: 'Zaw Zaw' }, { answer: 21, label: 'Su Su' }],
      hint: 'Su Su\'s group has 6 more. After 3 cross the other way, the gap is 12.',
      solution: ['Su Su\'s group has 3 + 3 = 6 more.', 'After 3 cross from Zaw Zaw\'s group, the gap is 6 + 6 = 12 and Su Su has 2 parts to his 1 part. So 1 part = 12.', 'Zaw Zaw had 12 + 3 = <b>15</b>; Su Su had 24 − 3 = <b>21</b>.', 'Check: 21 − 3 = 18 = 15 + 3 ✓'] },
  ],
  adult: '<b>About this story:</b> "If you give me one, we\'ll be equal" puzzles are very old, often told about shepherds and their sheep. This page retells the idea with two groups of friends and a bamboo bridge.<br><b>What it builds:</b> thinking clearly about "before" and "after", with small numbers and bar models.<br><b>Common mistakes:</b> thinking moving 1 item changes the gap by 1 (it changes by 2); in age problems, forgetting that both people get older.<br><b>Tip:</b> act it out with two bowls of tamarind seeds. Move one seed across and ask, "How much did the difference change?" Your child will soon see why the answer is 2.',
};

export default { p5t20: t20, p5t21: t21, p5S3: s3 };
