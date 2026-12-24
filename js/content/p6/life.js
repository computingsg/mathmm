// Grade 6 "Maths in Life": percentages and a pie chart in a tea shop, and ratio with rice measures.
import { pie, measures } from '../life-draw.js';

const shop = () => pie([['Milk tea', 50, 'red'], ['Snacks', 30, 'teal'], ['Noodles', 20, 'plum']]);
const L5 = {
  id: 'p6L5',
  title: 'Maths in Life: Running a Tea Shop',
  intro: 'Min Thu’s aunt runs a tea shop. She must know what sells, what it costs her and what is left at the end. She thinks in <b>percentages</b>.',
  skills: ['Percentages', 'Read a pie chart', 'Profit'],
  img: { src: 'img/p6/l5.webp', alt: 'Min Thu’s aunt pours milk tea from a height into a cup at her tea shop counter while Min Thu writes in a notebook' },
  explore: {
    setup: 'On Saturday the shop takes in <b>240,000 kyats</b>. The pie chart shows where the money comes from. How much comes from noodles? How big is the noodle part of the circle?',
    art: shop,
    steps: [
      { who: 'weiming', mood: 'happy', text: 'The whole circle is <b>100%</b>. That is all 240,000 kyats.' },
      { who: 'weiming', mood: 'think', text: 'Noodles are 20%. 10% is 24,000 kyats, so 20% is <b>48,000 kyats</b>.' },
      { who: 'leo', mood: 'teach', text: 'And the angle? The whole circle is 360°. 20% of 360° is 0.2 × 360° = <b>72°</b>.' },
      { who: 'aisyah', mood: 'think', text: 'So does your aunt keep all 240,000 kyats?' },
      { who: 'weiming', mood: 'happy', text: 'No! Tea, milk, sugar, wages and rent cost <b>180,000 kyats</b>. The <b>profit</b> is 60,000 kyats.' },
      { who: 'leo', mood: 'teach', text: '60,000 out of 240,000 is a quarter. So <b>25%</b> of the sales is profit.' },
    ],
  },
  keys: [
    { title: 'Start with 10%', text: 'Divide by 10. Then 20%, 5% and 15% are easy to build.' },
    { title: 'Pie charts', text: '100% is 360°, so 1% is 3.6°.' },
    { title: 'Profit', text: 'Profit = money in − costs. Say clearly: percent of the sales, or percent of the cost?' },
    { title: 'Percent of what?', text: '10% up and then 10% down does not bring you back, because the second 10% is of a new number.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The shop takes in <b>240,000 kyats</b>. How much comes from <b>milk tea</b>?', art: shop(), template: '{0} kyats', blanks: [{ answer: 120000 }],
      hint: '50% is a half.', solution: ['240,000 ÷ 2 = <b>120,000</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How big is the angle of the <b>Snacks</b> part?', art: shop(), template: '{0}°', blanks: [{ answer: 108 }],
      hint: '10% of 360° is 36°.', solution: ['30% of 360° = 3 × 36° = <b>108°</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A cup of milk tea costs <b>2,000 kyats</b>. The price goes up by <b>10%</b>. What is the new price?', template: '{0} kyats', blanks: [{ answer: 2200 }],
      hint: 'Find 10% of 2,000 and add it.', solution: ['10% of 2,000 = 200', '2,000 + 200 = <b>2,200</b>'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Later the new price, <b>2,200 kyats</b>, goes <b>down by 10%</b>. How does it compare with the old price of 2,000 kyats?', options: ['It is the same.', 'It is 20 kyats less.', 'It is 20 kyats more.', 'It is 200 kyats less.'], answer: 1,
      hint: '10% of 2,200 is not 200.', solution: ['10% of 2,200 = 220, and 2,200 − 220 = 1,980.', '<b>It is 20 kyats less.</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The things for a bowl of noodles cost aunt <b>1,250 kyats</b>. She sells the bowl for <b>2,000 kyats</b>. What is the profit as a percentage of the <b>cost</b>?', template: '{0}%', blanks: [{ answer: 60 }],
      hint: 'The profit is 750 kyats. Divide it by the cost.', solution: ['2,000 − 1,250 = 750', '750 ÷ 1,250 = 0.6 = <b>60%</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Aunt makes <b>150</b> samusas, and <b>20%</b> of them are not sold. How many are sold?', template: '{0} samusas', blanks: [{ answer: 120 }],
      hint: 'If 20% are left, 80% are sold.', solution: ['80% of 150 = 0.8 × 150 = <b>120</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Each of the 150 samusas costs <b>200 kyats</b> to make. The 120 samusas that are sold cost <b>400 kyats</b> each. What is the profit in kyats, and as a percentage of the cost?', template: '{0} kyats, {1}%', blanks: [{ answer: 18000 }, { answer: 60 }],
      hint: 'Aunt pays for all 150 samusas but earns only from 120.', solution: ['Cost: 150 × 200 = 30,000. Money in: 120 × 400 = 48,000.', 'Profit: <b>18,000</b> kyats. 18,000 ÷ 30,000 = <b>60%</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On the day of a school fair the shop takes in <b>276,000 kyats</b>. That is <b>15% more</b> than on a usual day. How much does it take in on a usual day?', template: '{0} kyats', blanks: [{ answer: 240000 }],
      hint: '276,000 is 115% of the usual amount.', solution: ['115% = 276,000, so 1% = 276,000 ÷ 115 = 2,400.', '100% = <b>240,000</b>'] },
  ],
  adult: '<b>What it builds:</b> percentages of an amount, percentage change, profit and the angles of a pie chart.<br><b>Common mistakes:</b> taking the percentage of the wrong amount; working out question 8 as 276,000 minus 15%.<br><b>Tip:</b> ask your child to plan a snack stall for a day: costs, prices, how many may be left over, and the profit.<br><b>Where the idea comes from:</b> tea shops are meeting places all over Myanmar. The prices and sales are made up.',
};

const L6 = {
  id: 'p6L6',
  title: 'Maths in Life: Rice by the Milk Tin',
  intro: 'In Myanmar, rice is often measured by how much space it fills. A basket called a <b>tin</b> is the big measure, a <b>pyi</b> is smaller, and an empty condensed <b>milk tin</b> is the smallest.',
  skills: ['Change measures', 'Ratio', 'Volume of a cylinder'],
  img: { src: 'img/p6/l6.webp', alt: 'A rice seller fills a small red lacquer measure from a big basket of white rice while Saw Htoo holds a cloth bag' },
  explore: {
    setup: 'Saw Htoo’s family cooks <b>5 milk tins</b> of rice every day. They have just bought <b>half a tin</b> of rice. How many days will it last?',
    art: measures,
    steps: [
      { who: 'arjun', mood: 'happy', text: '1 tin is 16 pyi, so half a tin is <b>8 pyi</b>.' },
      { who: 'arjun', mood: 'happy', text: '1 pyi is 8 milk tins. 8 pyi is 8 × 8 = <b>64 milk tins</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now divide by 5 milk tins a day: 64 ÷ 5 = 12 remainder 4.' },
      { who: 'chloe', mood: 'think', text: 'So 12 full days, and on day 13 there are only 4 milk tins.' },
      { who: 'leo', mood: 'teach', text: 'For cooking you need a <b>ratio</b>. If rice : water is 2 : 3, then 5 milk tins of rice need 7.5 milk tins of water.' },
    ],
  },
  keys: [
    { title: 'Three measures', text: '1 tin = 16 pyi, and 1 pyi = 8 milk tins.' },
    { title: 'Multiply down', text: 'From a big measure to a small one, multiply. From small to big, divide.' },
    { title: 'Ratio', text: '2 : 3 means 2 parts to 3 parts. Multiply both numbers by the same amount.' },
    { title: 'Volume', text: 'Cylinder: π × radius × radius × height. 1,000 cm³ is 1 litre.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A shop buys <b>3 tins</b> of rice. How many <b>pyi</b> is that?', art: measures(), template: '{0} pyi', blanks: [{ answer: 48 }],
      hint: '1 tin is 16 pyi.', solution: ['3 × 16 = <b>48</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many <b>milk tins</b> of rice are in <b>1 tin</b>?', art: measures(), template: '{0} milk tins', blanks: [{ answer: 128 }],
      hint: 'First to pyi, then to milk tins.', solution: ['16 × 8 = <b>128</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Rice costs <b>3,600 kyats</b> for 1 pyi. How much does <b>1 tin</b> cost at this price?', template: '{0} kyats', blanks: [{ answer: 57600 }],
      hint: '16 × 3,600 is 16 × 36 hundreds.', solution: ['16 × 3,600 = <b>57,600</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A cook uses rice and water in the ratio <b>2 : 3</b>. How many milk tins of water go with <b>6</b> milk tins of rice?', template: '{0} milk tins', blanks: [{ answer: 9 }],
      hint: '6 is 3 times 2.', solution: ['2 : 3 = 6 : 9, so <b>9</b> milk tins of water'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For a festival snack, sticky rice and plain rice are mixed in the ratio <b>1 : 4</b>. The mix is <b>10 pyi</b>. How many pyi of each are there?', template: 'Sticky rice: {0}<br>Plain rice: {1}', blanks: [{ answer: 2, unit: 'pyi', size: 'sm', label: 'Sticky rice' }, { answer: 8, unit: 'pyi', size: 'sm', label: 'Plain rice' }],
      hint: 'There are 1 + 4 = 5 parts.', solution: ['10 ÷ 5 = 2 pyi for one part.', 'Sticky rice: <b>2</b>. Plain rice: 4 × 2 = <b>8</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A family eats <b>4 milk tins</b> of rice a day. How many days does <b>half a tin</b> of rice last?', template: '{0} days', blanks: [{ answer: 16 }],
      hint: 'Half a tin is 8 pyi, or 64 milk tins.', solution: ['64 ÷ 4 = <b>16</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A milk tin is a cylinder with a radius of <b>3.5 cm</b> and a height of <b>8 cm</b>. What is its volume? Use π = [[f:22/7]].', template: '{0} cm³', blanks: [{ answer: 308 }],
      hint: '3.5 × 3.5 = 12.25', solution: ['[[f:22/7]] × 12.25 × 8 = 22 × 1.75 × 8 = <b>308</b>', 'That is about 0.3 litres.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A seller has only a <b>5-pyi</b> basket and a <b>3-pyi</b> basket, both without marks, and a big heap of rice. She wants to measure exactly <b>4 pyi</b>. Filling a basket, emptying a basket and pouring from one basket into the other each count as one step. What is the <b>smallest</b> number of steps?', template: '{0} steps', blanks: [{ answer: 6 }],
      hint: 'Start by filling the 5-pyi basket and pouring from it into the 3-pyi basket.', solution: ['1: fill the 5. 2: pour into the 3, so 2 are left. 3: empty the 3.', '4: pour the 2 into the 3. 5: fill the 5 again. 6: pour 1 into the 3 to fill it, so 4 are left in the 5. That is <b>6</b> steps.'] },
  ],
  adult: '<b>What it builds:</b> changing between measures, sharing in a ratio and the volume of a cylinder.<br><b>Common mistakes:</b> mixing up the tin (a big basket) and the milk tin; in a ratio of 1 : 4, taking a quarter instead of a fifth.<br><b>Tip:</b> measure the rice for dinner with a cup and work out together how long the bag will last.<br><b>Where the idea comes from:</b> 1 tin is 16 pyi and 1 pyi is 8 condensed-milk tins. A pyi is about 2.56 litres, so a real milk tin holds about 0.32 litres.',
};

export default { p6L5: L5, p6L6: L6 };
