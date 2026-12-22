// Grade 4 "Maths in Life": viss and ticals, and the rain in Yangon and Mandalay (graphs).
import { scales, rainGraph, rainTable } from './life-draw.js';

const L3 = {
  id: 'L3',
  title: 'Maths in Life: Viss and Ticals',
  intro: 'At the market, tomatoes, onions and fish are weighed in <b>viss</b> and <b>ticals</b>. Packets in a shop are marked in kilograms. A clever shopper can use both.',
  skills: ['Change units', 'Decimals of a viss', 'Compare prices'],
  img: { src: 'img/p4/l3.webp', alt: 'A market seller weighs red tomatoes on a brass balance while Nang Kham and Min Thu watch' },
  explore: {
    setup: 'Tomatoes cost <b>2,400 kyats for 1 viss</b>. Nang Kham needs <b>1 viss and 25 ticals</b>. How much must she pay?',
    art: () => scales(['1 viss', '25'], ['?']),
    steps: [
      { who: 'weiming', mood: 'think', text: 'How big is a tical?' },
      { who: 'leo', mood: 'teach', text: '<b>1 viss = 100 ticals</b>. So 25 ticals is [[f:25/100]] = [[f:1/4]] of a viss, or <b>0.25 viss</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'A quarter of 2,400 kyats is 2,400 ÷ 4 = <b>600 kyats</b>.' },
      { who: 'aisyah', mood: 'happy', text: '1 viss costs 2,400 kyats, and 25 ticals cost 600 kyats. Together that is <b>3,000 kyats</b>.' },
      { who: 'weiming', mood: 'think', text: 'And how much is that in kilograms?' },
      { who: 'leo', mood: 'teach', text: '1 viss is about <b>1.6 kg</b>. So 1.25 viss is about 1.25 × 1.6 = <b>2 kg</b>.' },
    ],
  },
  keys: [
    { title: '100 ticals', text: '1 viss = 100 ticals. So 3 viss 25 ticals = 325 ticals = 3.25 viss.' },
    { title: 'Easy parts', text: '50 ticals is a half, 25 ticals a quarter and 10 ticals a tenth of a viss.' },
    { title: 'Viss to kilograms', text: '1 viss is about 1.6 kg. Multiply the viss by 1.6.' },
    { title: 'Compare fairly', text: 'Change both prices to the same unit before you choose.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A bag of onions weighs <b>3 viss 25 ticals</b>. How many ticals is that?', template: '{0} ticals', blanks: [{ answer: 325 }],
      hint: '1 viss is 100 ticals.', solution: ['3 × 100 = 300', '300 + 25 = <b>325</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Change to ticals.', template: '0.5 viss = {0} ticals &nbsp;&nbsp; 1.75 viss = {1} ticals', blanks: [{ answer: 50 }, { answer: 175 }],
      hint: 'Multiply by 100.', solution: ['0.5 × 100 = <b>50</b>', '1.75 × 100 = <b>175</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Limes cost <b>4,000 kyats</b> for 1 viss. How much do <b>25 ticals</b> cost?', template: '{0} kyats', blanks: [{ answer: 1000 }],
      hint: '25 ticals is a quarter of a viss.', solution: ['4,000 ÷ 4 = <b>1,000</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A sack of beans weighs <b>5 viss</b>. About how many kilograms is that? Use 1 viss = 1.6 kg.', template: '{0} kg', blanks: [{ answer: 8 }],
      hint: '5 × 1.6 is half of 10 × 1.6.', solution: ['5 × 1.6 = <b>8</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which is <b>heavier</b>? Use 1 viss = 1.6 kg.', options: ['1 kg', '50 ticals', 'They weigh the same.'], answer: 0,
      hint: '50 ticals is half a viss. How many kilograms is that?', solution: ['50 ticals = 0.5 viss = 0.8 kg', '<b>1 kg</b> is heavier.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tomatoes cost <b>2,400 kyats</b> for 1 viss. Saw Htoo buys <b>1 viss 50 ticals</b>. He pays with a 5,000 kyat note. How much change does he get?', template: '{0} kyats', blanks: [{ answer: 1400 }],
      hint: 'First find the price of 1.5 viss.', solution: ['2,400 + 1,200 = 3,600 kyats', '5,000 − 3,600 = <b>1,400</b>'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Stall A sells onions for <b>3,200 kyats a viss</b>. Stall B sells the same onions for <b>2,100 kyats a kilogram</b>. Which is cheaper? Use 1 viss = 1.6 kg.', options: ['Stall A', 'Stall B', 'They cost the same.'], answer: 0,
      hint: 'How much does 1 kg cost at Stall A?', solution: ['Stall A: 3,200 ÷ 1.6 = 2,000 kyats for 1 kg.', '2,000 is less than 2,100, so <b>Stall A</b> is cheaper.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A seller has four weights: <b>5, 10, 20 and 50 ticals</b>, one of each. She puts weights on one pan only. How many <b>different</b> amounts can she weigh?', template: '{0} amounts', blanks: [{ answer: 15 }],
      hint: 'Each weight is on the pan or not on the pan.', solution: ['Each weight has 2 choices: 2 × 2 × 2 × 2 = 16.', 'One of these is “no weight at all”. 16 − 1 = <b>15</b>, and all the totals are different.'] },
  ],
  adult: '<b>What it builds:</b> changing between units, decimals as parts of 100, and comparing prices fairly.<br><b>Common mistakes:</b> writing 3 viss 5 ticals as 3.5 viss (it is 3.05); comparing a price for a viss with a price for a kilogram.<br><b>Tip:</b> take your child to the market and ask for the price of 25 or 50 ticals before the seller says it.<br><b>Where the idea comes from:</b> a viss is 1.633 kg, so 1.6 kg is a rounded value for quick sums. The prices are made up.',
};

const L4 = {
  id: 'L4',
  title: 'Maths in Life: Rain in Yangon and Mandalay',
  intro: 'Yangon is near the sea. Mandalay lies in the dry middle of Myanmar. A <b>line graph</b> shows how different their rain is. The numbers are real.',
  skills: ['Read a line graph', 'Read a table', 'Find an average'],
  img: { src: 'img/p4/l4.webp', alt: 'Thiri and Min Thu share a painted parasol in the rain on a Yangon street lined with old buildings and trees' },
  explore: {
    setup: 'Min Thu lives in Yangon and Thiri’s home is near Mandalay. They compare a whole year of rain. When is the rainy season, and who gets more rain?',
    art: () => rainGraph(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The months go along the bottom. The rain in millimetres goes up the side.' },
      { who: 'leo', mood: 'teach', text: 'The rainy season starts where the lines <b>climb</b> and ends where they <b>fall</b>. Look at May and October.' },
      { who: 'weiming', mood: 'happy', text: 'In Yangon the line is highest in <b>July</b>, at about 600 mm. In January it is at 0!' },
      { who: 'chloe', mood: 'think', text: 'Our line is much lower. In July it even goes <b>down</b>, and it climbs again in August.' },
      { who: 'leo', mood: 'teach', text: 'For exact numbers, use the <b>table</b>. For the shape of the year, use the <b>graph</b>.', art: rainTable },
      { who: 'chloe', mood: 'happy', text: 'July: 606 mm in Yangon and 75 mm in Mandalay. That is about <b>8 times</b> as much rain!' },
    ],
  },
  keys: [
    { title: 'Read the scale', text: 'On this graph each line up is 100 mm more rain.' },
    { title: 'Steep means fast', text: 'A steep line shows a big change from one month to the next.' },
    { title: 'Graph or table?', text: 'The graph shows the shape. The table gives exact numbers.' },
    { title: 'Average', text: 'Add all the months and divide by 12.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which month has the <b>most</b> rain in Yangon?', art: rainGraph(['Yangon']), options: ['June', 'July', 'August', 'September'], answer: 1,
      hint: 'Find the highest point.', solution: ['The highest point is at <b>July</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How much <b>more</b> rain falls in Yangon in July than in June?', art: rainTable(), template: '{0} mm', blanks: [{ answer: 40 }],
      hint: 'Read both numbers in the Yangon row.', solution: ['606 − 566 = <b>40</b>'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'In which months does Yangon have <b>more than 500 mm</b> of rain?', art: rainGraph(['Yangon']), options: ['May', 'June', 'July', 'August', 'September'], answer: [1, 2, 3],
      hint: 'Look for the points above the 500 line.', solution: ['<b>June, July and August</b> are above the 500 line.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In Mandalay, how much more rain falls in <b>September</b> than in <b>July</b>?', art: rainTable(), template: '{0} mm', blanks: [{ answer: 82 }],
      hint: 'Read the Mandalay row.', solution: ['157 − 75 = <b>82</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'What happens to the rain in <b>Mandalay</b> from May to September?', art: rainGraph(['Mandalay']), options: ['It falls first, then it rises.', 'It rises all the time.', 'It falls all the time.', 'It stays the same.'], answer: 0,
      hint: 'Follow the line from May to July, and then to September.', solution: ['130, 100, 75, 133, 157', '<b>It falls first, then it rises.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How much rain falls in Yangon in <b>June, July and August</b> altogether?', art: rainTable(), template: '{0} mm', blanks: [{ answer: 1743 }],
      hint: 'Add 566, 606 and 571.', solution: ['566 + 606 = 1,172', '1,172 + 571 = <b>1,743</b>'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'In August, about <b>how many times</b> as much rain falls in Yangon as in Mandalay?', art: rainTable(), options: ['2 times', '4 times', '10 times', '40 times'], answer: 1,
      hint: 'Round 571 and 133 to easy numbers.', solution: ['571 is about 560 and 133 is about 140.', '560 ÷ 140 = 4, so about <b>4 times</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Yangon’s rain for the whole year is <b>2,784 mm</b>. What is the average for one month? How many months have <b>more</b> than the average?', art: rainTable(), template: 'Average: {0} mm &nbsp;&nbsp; Months above it: {1}', blanks: [{ answer: 232, label: 'Average' }, { answer: 5, size: 'sm', label: 'Months above it' }],
      hint: 'Divide by 12. Then compare every month with your answer.', solution: ['2,784 ÷ 12 = <b>232</b>', 'May, June, July, August and September are above 232, so <b>5</b> months.'] },
  ],
  adult: '<b>What it builds:</b> reading a line graph and a table, describing a trend and using an average.<br><b>Common mistakes:</b> reading the wrong line; thinking that the average is what a usual month looks like. In Yangon no month is close to it except October.<br><b>Tip:</b> put a straight-sided jar outside in the rainy season and measure the water each morning. Draw the graph together.<br><b>Where the idea comes from:</b> the numbers are averages for 1981 to 2010, rounded to whole millimetres, from the climate tables on Wikipedia, which cite the Norwegian Meteorological Institute.',
};

export default { L3, L4 };
