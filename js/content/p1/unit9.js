// P1 Unit 9 · Work Backwards — original content, Myanmar context.
// Topic: undoing number sentences (start from the end, undo each step).
import { flow } from '../p2/unit9.js';

// ---------- t25 · Undoing number sentences ----------
const t25 = {
  id: 'p1t25',
  title: 'Undoing Number Sentences',
  intro: 'If you know the <b>end</b> of a story but not the start, work <b>backwards</b>. Undo each step in reverse order: the opposite of <b>+</b> is <b>−</b>, and the opposite of <b>−</b> is <b>+</b>. Then check by going forwards.',
  skills: ['Start at the end', '+ undoes −, − undoes +', 'Check forwards'],
  img: { src: 'img/p1/p1t25.webp', alt: 'Min Thu’s grandma lowers a basket on a string from her balcony to a lime seller in Yangon' },
  explore: {
    setup: 'Grandma lives upstairs in an old Yangon building. She lowers her basket from the balcony on a string. There are some limes in it. The lime seller <b>puts in 5</b> more. Min Thu <b>takes out 3</b> for a neighbour. Now there are <b>10</b> limes in the basket. How many were there at first?',
    art: () => flow([['+ 5', '− 5'], ['− 3', '+ 3']], 10, { label: 'Flow chart: a number, add 5, take away 3, gives 10; undo by adding 3 then taking away 5' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Guess and check? Maybe 6? 6 + 5 = 11, 11 − 3 = 8. No…' },
      { who: 'leo', mood: 'teach', text: 'Start at the <b>end</b>: 10 limes. The last step was "take out 3". Undo it: <b>put 3 back</b>. 10 + 3 = 13.' },
      { who: 'aisyah', text: 'Before that the seller put in 5. Undo it: <b>take 5 away</b>. 13 − 5 = <b>8</b>.' },
      { who: 'leo', mood: 'teach', text: 'Check forwards: 8 + 5 = 13, 13 − 3 = 10 ✓. There were <b>8</b> limes at first.' },
      { who: 'weiming', mood: 'happy', text: 'The basket goes down and comes back up. We can go back through the steps too!' },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Begin with the answer you know.' },
    { title: 'Undo', text: 'Change + into −, and − into +.' },
    { title: 'Reverse order', text: 'Undo the last step first.' },
    { title: 'Check', text: 'Go forwards with your answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} + 4 = 11', blanks: [{ answer: 7 }],
      hint: 'Undo + 4: 11 − 4.', solution: ['11 − 4 = <b>7</b>. Check: 7 + 4 = 11 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} − 6 = 9', blanks: [{ answer: 15 }],
      hint: 'Undo − 6: 9 + 6.', solution: ['9 + 6 = <b>15</b>. Check: 15 − 6 = 9 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Thiri gave her friends <b>5</b> tamarind sweets. Now she has <b>8</b> left. How many did she have at first?',
      template: '{0} sweets', blanks: [{ answer: 13 }], hint: 'Undo giving away: add them back.', solution: ['8 + 5 = <b>13</b> sweets.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Saw Htoo thinks of a number. He adds <b>3</b>, then takes away <b>2</b>, and gets <b>9</b>. What is his number?',
      art: flow([['+ 3', '− 3'], ['− 2', '+ 2']], 9), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Undo − 2 first, then undo + 3.', solution: ['9 + 2 = 11. 11 − 3 = <b>8</b>.', 'Check: 8 + 3 = 11, 11 − 2 = 9 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Some people are on a YBS bus in Yangon. At the first stop, <b>4</b> get off and <b>6</b> get on. Now there are <b>15</b> people. How many were on the bus at first?',
      template: '{0} people', blanks: [{ answer: 13 }], hint: 'Undo: 6 get off, then 4 get back on.', solution: ['15 − 6 = 9. 9 + 4 = <b>13</b>.', 'Check: 13 − 4 = 9, 9 + 6 = 15 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nang Kham thinks of a number. She adds <b>7</b>, then takes away <b>3</b>, and gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 8 }], hint: '12 + 3, then − 7.', solution: ['12 + 3 = 15. 15 − 7 = <b>8</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Min Thu thinks of a number. He adds <b>5</b>, adds <b>5</b> again, then takes away <b>4</b>. He gets <b>14</b>. What is his number?',
      art: flow([['+ 5', '− 5'], ['+ 5', '− 5'], ['− 4', '+ 4']], 14), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Undo in reverse order: + 4, − 5, − 5.', solution: ['14 + 4 = 18. 18 − 5 = 13. 13 − 5 = <b>8</b>.', 'Check: 8 + 5 + 5 − 4 = 14 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Thiri plays marbles under the tamarind tree. She wins <b>6</b>, loses <b>9</b>, then wins <b>2</b>. Now she has <b>10</b>. How many marbles did she have at the start?',
      template: '{0} marbles', blanks: [{ answer: 11 }], hint: 'Start at 10 and undo each step, last one first.', solution: ['Undo "wins 2": 10 − 2 = 8. Undo "loses 9": 8 + 9 = 17. Undo "wins 6": 17 − 6 = 11.', 'She had <b>11</b> marbles. Check: 11 + 6 − 9 + 2 = 10 ✓.'] },
  ],
  adult: '<b>What it builds:</b> seeing that adding and taking away undo each other, and working from the end of a story to its start.<br><b>Common mistakes:</b> undoing the steps in the same order instead of in reverse order; forgetting to change + into −.<br><b>Tip:</b> play it with a basket or a rice pot and some limes. Put some in, take some out, show what is left, and ask how many there were at first. Then act it out forwards to check.',
};

export default { p1t25: t25 };
