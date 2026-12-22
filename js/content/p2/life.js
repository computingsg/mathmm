// Grade 2 "Maths in Life": days and animal signs (counting in sevens), and a picture graph of tea shop orders.
import { signChart, pictograph, tally, table } from '../life-draw.js';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pick = (...i) => i.map(k => DAYS[k]);
const BORN = [['Sunday', 3], ['Monday', 4], ['Tuesday', 2], ['Wednesday morning', 1], ['Wednesday afternoon', 3], ['Thursday', 5], ['Friday', 4], ['Saturday', '?']];
const bornTable = () => table(['Born on', 'Children'], BORN, ' tight');
const L6 = {
  id: 'p2L6',
  title: 'Maths in Life: Eight Animals, Seven Days',
  intro: 'In Myanmar many people know the <b>day of the week</b> they were born on. Each day has its own animal. There are 7 days, but <b>8</b> animals. How can that be?',
  skills: ['Count in sevens', 'Use a remainder', 'Read a table'],
  img: { src: 'img/p2/l6.webp', alt: 'Thiri shows Nang Kham a lacquer box painted with a tiger, a lion, an elephant and a rat' },
  explore: {
    setup: 'Thiri has a chart of the eight animals. She was born on a <b>Tuesday</b>. Her cousin was born <b>10 days</b> later. What is the cousin’s animal?',
    art: signChart,
    steps: [
      { who: 'chloe', mood: 'happy', text: 'Wednesday has two animals: an elephant with tusks for the morning and one without tusks for the afternoon. 6 days with one animal and 1 day with two: 6 + 2 = <b>8</b>.' },
      { who: 'aisyah', mood: 'think', text: 'Now the cousin. Count 10 days on from Tuesday: Wednesday, Thursday, Friday…' },
      { who: 'leo', mood: 'teach', text: 'Here is a shortcut. After <b>7 days</b> it is Tuesday again. So take a whole week away first.' },
      { who: 'aisyah', mood: 'happy', text: '10 − 7 = 3. I only count <b>3 days</b> on: Wednesday, Thursday, <b>Friday</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Friday is the <b>guinea pig</b>! A lion and a guinea pig in one family.' },
    ],
  },
  keys: [
    { title: 'Seven days', text: 'The same day comes back after 7, 14, 21, 28… days.' },
    { title: 'Take away the weeks', text: '10 days is 1 week and 3 days. Only the 3 days change the day.' },
    { title: 'Count on', text: '1 day after Tuesday is Wednesday. Do not count Tuesday itself.' },
    { title: 'Two halves', text: 'Wednesday is split at noon, so 7 days have 8 animals.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Look at the chart. Saw Htoo’s animal is the <b>tiger</b>. On which day was he born?', art: signChart(), options: pick(1, 2, 0, 6), answer: 0,
      hint: 'Find the tiger, then read the day above it.', solution: ['The tiger is the animal of <b>Monday</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Today is <b>Thursday</b>. Which day is it in <b>14 days</b>?', options: pick(4, 5, 3, 0), answer: 0,
      hint: '14 days is 2 whole weeks.', solution: ['After 7 days it is Thursday, and after 14 days it is <b>Thursday</b> again.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Today is <b>Sunday</b>. Which day is it in <b>10 days</b>?', options: pick(2, 3, 4, 1), answer: 1,
      hint: '10 days is 1 week and how many days?', solution: ['10 − 7 = 3', '3 days after Sunday is <b>Wednesday</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Teacher asks <b>24</b> children which day they were born on. One number is missing. How many were born on a Saturday?', art: bornTable(),
      template: '{0} children', blanks: [{ answer: 2 }], hint: 'Add the numbers you can see. Then take the sum away from 24.', solution: ['3 + 4 + 2 + 1 + 3 + 5 + 4 = 22', '24 − 22 = <b>2</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Use the same table. How many children were born on a <b>Wednesday</b>?', art: bornTable(),
      template: '{0} children', blanks: [{ answer: 4 }], hint: 'Wednesday has two rows.', solution: ['1 + 3 = <b>4</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandmother’s visit lasts <b>3 weeks and 4 days</b>. How many days is that?',
      template: '{0} days', blanks: [{ answer: 25 }], hint: 'One week is 7 days.', solution: ['3 × 7 = 21', '21 + 4 = <b>25</b>'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'The <b>1st</b> of the month is a <b>Monday</b>. Which day is the <b>20th</b>?', options: pick(5, 6, 0, 1), answer: 1,
      hint: 'From the 1st to the 20th is 19 days.', solution: ['19 days is 2 weeks and 5 days.', '5 days after Monday is <b>Saturday</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A month has <b>30</b> days and starts on a <b>Sunday</b>. How many Sundays does it have, and how many Tuesdays?',
      template: 'Sundays: {0} &nbsp;&nbsp; Tuesdays: {1}', blanks: [{ answer: 5, size: 'sm', label: 'Sundays' }, { answer: 4, size: 'sm', label: 'Tuesdays' }], hint: 'Write the dates: 1, 8, 15… for Sunday and 3, 10, 17… for Tuesday.', solution: ['Sundays: 1, 8, 15, 22, 29, so <b>5</b>', 'Tuesdays: 3, 10, 17, 24, so <b>4</b>. The next one would be the 31st.'] },
  ],
  adult: '<b>What it builds:</b> counting in sevens and using what is left over, which is the start of division with a remainder.<br><b>Common mistakes:</b> counting today as day 1; forgetting that Wednesday has two animals.<br><b>Tip:</b> ask your child which day a birthday falls on this year, and let them check on the calendar.<br><b>Where the idea comes from:</b> the eight signs are a living custom in Myanmar. The page uses them only as a calendar chart and says nothing about fortune or belief.',
};

const ORDERS = [['Milk tea', 12], ['Green tea', 8], ['Samusas', 10], ['Buns', 5]];
const graph = () => pictograph(ORDERS, 2);
const L7 = {
  id: 'p2L7',
  title: 'Maths in Life: What Did Everyone Order?',
  intro: 'It is a busy morning at the tea shop. Min Thu’s aunt wants to know what people like best. A <b>picture graph</b> shows it at once.',
  skills: ['Read a picture graph', 'Use a key', 'Count with tally marks'],
  img: { src: 'img/p2/l7.webp', alt: 'A busy tea shop in the morning, with cups of milk tea, samusas and steamed buns on the low tables' },
  explore: {
    setup: 'Min Thu writes a mark for every order. Then he draws a picture graph. In his graph <b>one cup stands for 2 orders</b>. How many people ordered milk tea?',
    art: graph,
    steps: [
      { who: 'weiming', mood: 'happy', text: 'I made one mark for each order. The fifth mark goes across, so I can count in fives.', art: () => tally(12) },
      { who: 'arjun', mood: 'think', text: 'The milk tea row has 6 cups. So 6 people ordered milk tea?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>key</b> below the graph! One cup means 2 orders. Count in twos: 2, 4, 6, 8, 10, 12.' },
      { who: 'arjun', mood: 'happy', text: '<b>12</b> orders of milk tea. It matches the marks!' },
      { who: 'weiming', mood: 'happy', text: 'The buns have 2 cups and <b>half a cup</b>. Half of 2 is 1, so that is 2 + 2 + 1 = <b>5</b> buns.' },
    ],
  },
  keys: [
    { title: 'Read the key first', text: 'The key tells you how many one picture stands for.' },
    { title: 'Half a picture', text: 'If one picture means 2, half a picture means 1.' },
    { title: 'Tally marks', text: 'Four marks and one across make 5.' },
    { title: 'How many more?', text: 'Find both numbers. Then take the smaller one away.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many orders of <b>green tea</b> are there?', art: graph(), template: '{0} orders', blanks: [{ answer: 8 }],
      hint: 'Count the cups in twos.', solution: ['4 cups: 4 × 2 = <b>8</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many orders do these marks show?', art: tally(13), template: '{0} orders', blanks: [{ answer: 13 }],
      hint: 'Count the fives first.', solution: ['5 + 5 + 3 = <b>13</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'What was ordered <b>most often</b>?', art: graph(), options: ['Milk tea', 'Green tea', 'Samusas', 'Buns'], answer: 0,
      hint: 'Which row is the longest?', solution: ['<b>Milk tea</b> has the longest row.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>more</b> samusas than buns were ordered?', art: graph(), template: '{0} more', blanks: [{ answer: 5 }],
      hint: 'There are 10 samusas. How many buns?', solution: ['10 − 5 = <b>5</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many orders are there <b>altogether</b>?', art: graph(), template: '{0} orders', blanks: [{ answer: 35 }],
      hint: 'Add 12, 8, 10 and 5. Look for tens.', solution: ['12 + 8 = 20', '20 + 10 + 5 = <b>35</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Min Thu adds a row for <b>14</b> orders of palata. How many cups must he draw?', template: '{0} cups', blanks: [{ answer: 7 }],
      hint: 'One cup stands for 2 orders.', solution: ['14 ÷ 2 = <b>7</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In another graph <b>one cup stands for 5 orders</b>. The noodle row has <b>4</b> cups. How many orders is that? How many cups must be added to show <b>35</b> orders?', template: 'Orders: {0} &nbsp;&nbsp; Cups to add: {1}', blanks: [{ answer: 20, size: 'sm', label: 'Orders' }, { answer: 3, size: 'sm', label: 'Cups to add' }],
      hint: 'Count in fives. How many fives are in 35?', solution: ['4 × 5 = <b>20</b>', '35 ÷ 5 = 7 cups, and 7 − 4 = <b>3</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'There were <b>30</b> orders in one day. Find the missing number.', art: table(['', 'Morning', 'Afternoon'], [['Drinks', 9, 6], ['Snacks', '?', 7]]), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Add 9, 6 and 7 first.', solution: ['9 + 6 + 7 = 22', '30 − 22 = <b>8</b>'] },
  ],
  adult: '<b>What it builds:</b> collecting information with tally marks and reading a picture graph with a key.<br><b>Common mistakes:</b> counting the pictures and forgetting the key; reading half a picture as one whole order.<br><b>Tip:</b> ask the family what they want to drink, make tally marks together, and draw your own graph with one picture for 2 people.',
};

export default { p2L6: L6, p2L7: L7 };
