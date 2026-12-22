// P1 Unit 10 · Challenge Zone — original content, Myanmar context. Mixed problems from the whole Grade 1 course.
import { bars } from '../p2/unit8.js';
import * as A from '../../art.js';

const U = (n, fill, text = '') => ({ n, fill, text });

const CZ = {
  id: 'p1CZ',
  title: 'Mixed Challenge Problems',
  intro: 'Your Grade 1 toolbox is full: tens and ones, balances, making tens, shapes, patterns, counting in order, queues, bar models and working backwards. These problems don\'t tell you which tool to use. Read carefully, choose a tool, and check your answer.',
  skills: ['Choosing a tool', 'Drawing a picture', 'Checking'],
  art: () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#e6f4ff"/>${A.cloud(60, 40)}${A.cloud(280, 30, .8)}<path d="M180 18 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#ffd200" stroke="#2b2d42" stroke-width="2.5"/><rect x="0" y="190" width="360" height="30" fill="#b8e6c4"/>${A.kid('aisyah', { x: 50, y: 96, s: .8, pose: 'cheer' })}${A.kid('weiming', { x: 115, y: 98, s: .8, pose: 'wave' })}${A.leo({ x: 180, y: 98, s: .82, pose: 'wave' })}${A.kid('arjun', { x: 245, y: 98, s: .8, pose: 'wave', flip: true })}${A.kid('chloe', { x: 310, y: 96, s: .8, pose: 'cheer' })}`, 'Shwe Zee the little golden owl and four friends cheer under a shining star'),
  explore: {
    title: 'Which Tool?',
    setup: 'Under a big tree in People\'s Park, Yangon, Thiri and Min Thu pick up tiny fallen star-flowers (<i>khayay</i>) to thread on a string. They have <b>16</b> altogether. Thiri has <b>4 more</b> than Min Thu. Then Thiri gives Min Thu some flowers so that they have the <b>same</b>. How many does she give him?',
    art: () => bars([{ name: 'Min Thu', segs: [U(6, '#5b8f3a', '?')] }, { name: 'Thiri', segs: [U(6, '#5b8f3a', '?'), U(2, '#cf3f2e'), U(2, '#f0c56b')] }], { u: 24, braces: [{ row: 1, from: 6, to: 10, text: '4 more', top: true }], label: 'Bar model: Min Thu one part; Thiri one part and 4 more; 16 altogether' }),
    steps: [
      { who: 'leo', mood: 'teach', text: '1. Understand. We know the total and the difference. We want the number she gives.' },
      { who: 'chloe', mood: 'think', text: '2. Plan. Sum and difference first, then "give and make equal".' },
      { who: 'weiming', text: '3. Do it. 16 − 4 = 12, half is 6: I have 6 and Thiri has 10.' },
      { who: 'chloe', text: 'To make us the same, I give half of the difference: half of 4 is <b>2</b>.' },
      { who: 'leo', mood: 'happy', text: '4. Check. 10 − 2 = 8 and 6 + 2 = 8 ✓. And 8 + 8 = 16 ✓. Two tools, one answer!' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw bars, a queue, a balance or a flow chart.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Using the digits <b>3</b> and <b>8</b> once each, what is the <b>biggest</b> 2-digit number you can make?',
      template: '{0}', blanks: [{ answer: 83 }], hint: 'Bigger digit in the tens place.', solution: ['8 in the tens place, 3 in the ones place: <b>83</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Make tens to add quickly.', template: '4 + 7 + 6 + 3 = {0}', blanks: [{ answer: 20 }],
      hint: '4 + 6 and 7 + 3.', solution: ['(4 + 6) + (7 + 3) = 10 + 10 = <b>20</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What comes next? <b>2, 5, 8, 11, ?</b>', template: '{0}', blanks: [{ answer: 14 }],
      hint: 'Find the jump.', solution: ['The jump is +3.', '11 + 3 = <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the queue at a YBS bus stop in Yangon, Saw Htoo is <b>5th</b> from the front and <b>4th</b> from the back. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 8 }], hint: '5 + 4, but Saw Htoo is counted twice.', solution: ['4 in front + Saw Htoo + 3 behind.', '4 + 1 + 3 = <b>8</b> people.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>1</b> pineapple balances <b>4</b> mangoes. <b>1</b> durian balances <b>2</b> pineapples. How many mangoes balance <b>1</b> durian?',
      template: '{0} mangoes', blanks: [{ answer: 8 }], hint: 'Swap each pineapple for 4 mangoes.', solution: ['1 durian = 2 pineapples = 4 + 4 mangoes.', 'That is <b>8</b> mangoes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Using two of the cards <b>1</b>, <b>5</b> and <b>7</b> (different cards), how many 2-digit numbers can you make?',
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Each card can be the tens digit; then 2 choices for the ones.', solution: ['15, 17, 51, 57, 71, 75.', '<b>6</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nang Kham thinks of a number. She takes away <b>7</b>, then adds <b>4</b>, and gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 15 }], hint: 'Undo + 4 first, then undo − 7.', solution: ['12 − 4 = 8. 8 + 7 = <b>15</b>.', 'Check: 15 − 7 = 8, 8 + 4 = 12 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Thiri draws a pattern for a lacquer box: a strip of <b>5</b> squares in a row. How many rectangles of any size can you find? (A square is a rectangle too.)',
      template: '{0} rectangles', blanks: [{ answer: 15 }], hint: '5 + 4 + 3 + 2 + 1.', solution: ['1-piece: 5, 2-piece: 4, 3-piece: 3, 4-piece: 2, 5-piece: 1.', '5 + 4 + 3 + 2 + 1 = <b>15</b>.'] },
  ],
  adult: '<b>What it builds:</b> choosing a method without being told which one, using four steps: understand, plan, do, check. This is a mixed review of the whole Grade 1 course, and some puzzles are harder on purpose.<br><b>Common mistakes:</b> starting to calculate before reading to the end; stopping without putting the answer back into the story.<br><b>Tip:</b> before your child starts, ask "Which tool will you use, and why?" Act out hard questions with limes, seeds or cups from the kitchen.',
};

export default { p1CZ: CZ };
