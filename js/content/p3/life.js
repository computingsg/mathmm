// Grade 3 "Maths in Life": the five-day market (remainders), and words for chance.
import { marketRing, marketTable, PLACES, bag, spinner } from '../life-draw.js';

const at = (...i) => i.map(k => PLACES[k]);
const L5 = {
  id: 'p3L5',
  title: 'Maths in Life: The Five-Day Market',
  intro: 'In Shan State a big market moves from place to place. It comes back to each place <b>every five days</b>. If you know the pattern, you can find the market on any day.',
  skills: ['Repeating patterns', 'Divide with a remainder', 'Plan with a calendar'],
  img: { src: 'img/p3/l5.webp', alt: 'Long wooden boats loaded with vegetables and flowers arrive at a lakeside market in the early morning' },
  explore: {
    setup: 'Nang Kham’s mother sells tomatoes at the market. This is this month’s plan. Where will the market be on <b>day 23</b>?',
    art: marketRing,
    steps: [
      { who: 'aisyah', mood: 'happy', text: 'Day 1 is in our town, Nyaungshwe. After Indein on day 5, it starts again.', art: marketTable },
      { who: 'arjun', mood: 'think', text: 'We could write all 23 days in a row…' },
      { who: 'leo', mood: 'teach', text: 'Or divide! One round has <b>5 days</b>. How many full rounds are in 23?' },
      { who: 'aisyah', mood: 'think', text: '23 ÷ 5 = 4 remainder 3. That is 4 full rounds and <b>3 days</b> more.' },
      { who: 'aisyah', mood: 'happy', text: 'Day 3 of a round is in <b>Heho</b>. So the market is in Heho on day 23!' },
      { who: 'leo', mood: 'happy', text: 'And if the remainder is <b>0</b>, a round has just ended. Then the market is at the last place, Indein.' },
    ],
  },
  keys: [
    { title: 'Find the round', text: 'The pattern has 5 places, so it repeats after 5 days.' },
    { title: 'Use the remainder', text: 'Day number ÷ 5. The remainder tells you the place in the round.' },
    { title: 'Remainder 0', text: 'It means the last place, not the first.' },
    { title: 'The same place again', text: 'Add 5 each time: 2, 7, 12, 17…' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The market is in Nampan on <b>day 2</b>. On which three days is it there <b>next</b>?', art: marketTable(), template: '{0}, {1}, {2}', blanks: [{ answer: 7, size: 'sm' }, { answer: 12, size: 'sm' }, { answer: 17, size: 'sm' }],
      hint: 'Add 5 each time.', solution: ['2 + 5 = <b>7</b>, 7 + 5 = <b>12</b>, 12 + 5 = <b>17</b>'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Where is the market on <b>day 20</b>?', art: marketTable(), options: at(0, 3, 4, 1), answer: 2,
      hint: '20 ÷ 5 has no remainder.', solution: ['20 ÷ 5 = 4, remainder 0. The round has just ended, so it is in <b>Indein</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Where is the market on <b>day 34</b>?', art: marketTable(), options: at(3, 4, 2, 0), answer: 0,
      hint: '30 days are 6 full rounds.', solution: ['34 ÷ 5 = 6 remainder 4', 'Day 4 of a round is in <b>Kalaw</b>.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Mother sells <b>45</b> bunches of flowers on each market day. How many bunches does she sell in <b>6</b> market days?', template: '{0} bunches', blanks: [{ answer: 270 }],
      hint: '6 × 40 and 6 × 5', solution: ['6 × 40 = 240 and 6 × 5 = 30', '240 + 30 = <b>270</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The market comes to Heho on <b>3 June</b>, and then every five days. June has <b>30</b> days. How many market days does Heho have in June?', template: '{0} market days', blanks: [{ answer: 6 }],
      hint: 'Write the dates: 3, 8, 13…', solution: ['3, 8, 13, 18, 23, 28', 'That is <b>6</b> market days.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mother goes to <b>every</b> market except the one in Kalaw. How many market days does she work in <b>30</b> days?', template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'How many days does she work in one round?', solution: ['She works 4 days in each round of 5. 30 ÷ 5 = 6 rounds.', '6 × 4 = <b>24</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The market is in town every <b>5</b> days. Nang Kham is free every <b>7</b> days, on Sunday. Today is Sunday <b>and</b> market day in town. After how many days will that happen again?', template: '{0} days', blanks: [{ answer: 35 }],
      hint: 'Which number is in the 5 times table and in the 7 times table?', solution: ['5, 10, 15, 20, 25, 30, <b>35</b>', '7, 14, 21, 28, <b>35</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Look at days 1 to 30. The market is in Nyaungshwe on days 1, 6, 11… Saw Htoo visits on days <b>7, 14, 21, 28</b>. On which day does he find the market in Nyaungshwe?', art: marketTable(), template: 'Day {0}', blanks: [{ answer: 21 }],
      hint: 'Nyaungshwe has the day numbers that end in 1 or 6.', solution: ['The days in Nyaungshwe are 1, 6, 11, 16, 21, 26.', 'Only <b>21</b> is also a day when Saw Htoo comes.'] },
  ],
  adult: '<b>What it builds:</b> using division with a remainder to look far ahead in a repeating pattern.<br><b>Common mistakes:</b> treating remainder 0 as the first place; counting the first day twice.<br><b>Tip:</b> ask the same question about things that repeat at home, such as whose turn it is to sweep on day 20.<br><b>Where the idea comes from:</b> the rotating five-day markets of Shan State are real, and sellers from Intha, Pa-O, Taungyoe and other communities come to them. The order of places on this page is made up. Local people know the real plan.',
};

const WORDS = ['Certain', 'Likely', 'Unlikely', 'Impossible'];
const L6 = {
  id: 'p3L6',
  title: 'Maths in Life: Will It Happen?',
  intro: 'Will it rain? Will I pull out a red one? We cannot always know, but we can say how <b>likely</b> it is.',
  skills: ['Words for chance', 'Compare chances', 'Think about every result'],
  img: { src: 'img/p3/l6.webp', alt: 'Nang Kham reaches into a cloth bag of coloured thread beside a wooden loom, while Thiri watches' },
  explore: {
    setup: 'Nang Kham’s aunt weaves cloth. Her bag has <b>6 red</b>, <b>3 gold</b> and <b>1 green</b> ball of thread. Nang Kham takes one <b>without looking</b>. Which colour will it be?',
    art: () => bag([['red', 6], ['gold', 3], ['green', 1]]),
    steps: [
      { who: 'chloe', mood: 'think', text: 'It will be red! There are lots of red ones.' },
      { who: 'leo', mood: 'teach', text: 'Red is <b>likely</b>: 6 of the 10 balls are red. But we cannot be sure.' },
      { who: 'aisyah', mood: 'think', text: 'Green can happen too, but only 1 of the 10 is green. That is <b>unlikely</b>.' },
      { who: 'chloe', mood: 'happy', text: 'And blue is <b>impossible</b>. There is no blue ball in the bag!' },
      { who: 'leo', mood: 'happy', text: 'What is <b>certain</b>? That she takes a ball that is red, gold or green. Nothing else is in there.' },
    ],
  },
  keys: [
    { title: 'Certain', text: 'It must happen. Every result fits.' },
    { title: 'Likely or unlikely', text: 'More than half of the results fit: likely. Fewer than half: unlikely.' },
    { title: 'An even chance', text: 'Exactly half of the results fit, such as 4 red and 4 blue.' },
    { title: 'Impossible', text: 'It cannot happen. No result fits.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'You take one ball without looking. How likely is it that the ball is <b>red</b>?', art: bag([['red', 5]]), options: WORDS, answer: 0,
      hint: 'Is there any other colour in the bag?', solution: ['Every ball is red, so it is <b>certain</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'How likely is it that the ball is <b>blue</b>?', art: bag([['red', 7], ['blue', 1]]), options: WORDS, answer: 2,
      hint: 'How many of the 8 balls are blue?', solution: ['Only 1 of the 8 balls is blue. It can happen, but it is <b>unlikely</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which bag gives an <b>even chance</b> of red and blue?', options: ['4 red and 4 blue', '5 red and 3 blue', '8 red', '1 red and 7 blue'], answer: 0,
      hint: 'There must be as many red as blue.', solution: ['<b>4 red and 4 blue</b>: half of the balls are red.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which of these is <b>certain</b>?', options: ['The day after Friday is Saturday.', 'It will rain tomorrow.', 'The first person I meet is called Thiri.', 'My school team wins its next match.'], answer: 0,
      hint: 'Which one is always true?', solution: ['<b>The day after Friday is always Saturday.</b> The others may or may not happen.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'You spin this parasol. Which colour stops at the pointer about <b>half</b> of the time?', art: spinner(['red', 'gold', 'red', 'green', 'red', 'gold', 'red', 'blue']), options: ['Red', 'Gold', 'Green', 'Blue'], answer: 0,
      hint: 'There are 8 equal parts. Which colour has 4 of them?', solution: ['4 of the 8 parts are red. That is half, so it is <b>red</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'This bag has 6 red, 3 gold and 1 green ball. How many <b>green</b> balls must you add so that green is <b>as likely as red</b>?', art: bag([['red', 6], ['gold', 3], ['green', 1]]), template: '{0} balls', blanks: [{ answer: 5 }],
      hint: 'There must be as many green balls as red balls.', solution: ['6 − 1 = <b>5</b>'] },
    { id: 'g', level: 3, type: 'mcq', think: 'data', prompt: 'Saw Htoo takes a ball, writes down its colour and puts it back. He does this <b>20 times</b>: 14 times red and 6 times gold. Which bag does he <b>most likely</b> have?', options: ['7 red and 3 gold', '3 red and 7 gold', '5 red and 5 gold', '10 gold'], answer: 0,
      hint: 'Red came more than twice as often as gold.', solution: ['14 of 20 is the same as 7 of 10.', 'It is most likely the bag with <b>7 red and 3 gold</b>. We still cannot be certain.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bag has 3 red, 3 gold and 3 green balls. You take balls without looking. How many must you take to be <b>certain</b> of two balls of the <b>same colour</b>?', art: bag([['red', 3], ['gold', 3], ['green', 3]]), template: '{0} balls', blanks: [{ answer: 4 }],
      hint: 'Think of the unluckiest start: all different.', solution: ['The first 3 balls could be red, gold and green.', 'The next ball must match one of them, so <b>4</b> balls are enough.'] },
  ],
  adult: '<b>What it builds:</b> the words certain, likely, unlikely and impossible, and comparing chances by counting the possible results.<br><b>Common mistakes:</b> saying “impossible” for something that is only unlikely; expecting a colour because it has not come up for a while.<br><b>Tip:</b> put coloured buttons in a bag, guess first, then take one out 20 times and compare with your guess.',
};

export default { p3L5: L5, p3L6: L6 };
