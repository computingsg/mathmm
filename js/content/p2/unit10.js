// P2 Unit 10 · Challenge Zone — original content, Myanmar context. Mixed problems from the whole Grade 2 (P2) course.
import { treeRow } from './unit7.js';
import * as A from '../../art.js';

// banner fallback: Shwe Zee and the four friends cheering under a star
const czBanner = () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#e6f4ff"/>${A.cloud(60, 40)}${A.cloud(280, 30, .8)}<path d="M180 18 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#ffd200" stroke="#2b2d42" stroke-width="2.5"/><rect x="0" y="190" width="360" height="30" fill="#b8e6c4"/>${A.kid('aisyah', { x: 50, y: 96, s: .8, pose: 'cheer' })}${A.kid('weiming', { x: 115, y: 98, s: .8, pose: 'wave' })}${A.leo({ x: 180, y: 98, s: .82, pose: 'wave' })}${A.kid('arjun', { x: 245, y: 98, s: .8, pose: 'wave', flip: true })}${A.kid('chloe', { x: 310, y: 96, s: .8, pose: 'cheer' })}`, 'Shwe Zee the little golden owl and four friends cheer under a shining star');

const CZ = {
  id: 'p2CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Grade 2 toolbox now: odd and even numbers, units of length and mass, brackets, clever adding, cube puzzles, number patterns, tree-planting gaps, bar models and working backwards. These problems don\'t tell you which tool to use. Read carefully, choose a strategy, and check your answer.',
  skills: ['Choosing a strategy', 'Drawing a picture', 'Checking'],
  art: czBanner,
  explore: {
    title: 'Which Tool?',
    setup: 'By the river in Botahtaung, Yangon, a straight walk has a bench at <b>both ends</b> and a bench every <b>6 m</b>. There are <b>8</b> benches. Nang Kham walks from the first bench to the last. Then she walks back to the <b>middle</b> of the walk. How far does she walk altogether?',
    art: () => treeRow(8, { ends: 'both', gapText: '6 m', bench: true, label: '8 benches along a riverside walk with 7 gaps of 6 m' }),
    steps: [
      { who: 'leo', mood: 'teach', text: '1. Understand. We need the length of the walk first, then add the walk back to the middle.' },
      { who: 'aisyah', mood: 'think', text: '2. Plan. Benches at both ends: it\'s a gaps problem! 8 benches have <b>7</b> gaps.' },
      { who: 'weiming', text: '3. Do it. The walk is 7 × 6 = <b>42 m</b>. Back to the middle is half of 42 = <b>21 m</b>.' },
      { who: 'chloe', text: 'Altogether: 42 + 21 = <b>63 m</b>.' },
      { who: 'leo', mood: 'happy', text: '4. Check. 8 benches, 7 gaps ✓. Half of 42 is 21 ✓. Choosing the right tool is half the job!' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw a model, a row of trees, a table or a flow chart.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What is the sum of all the <b>even</b> numbers from 2 to 10?',
      template: '{0}', blanks: [{ answer: 30 }], hint: '2 + 4 + 6 + 8 + 10. Pair them up!', solution: ['(2 + 8) + (4 + 6) + 10 = 10 + 10 + 10 = <b>30</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A bamboo strip <b>1 m</b> long is cut into pieces of <b>20 cm</b> to weave a small basket. How many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 4 }], hint: '1 m = 100 cm. How many pieces?', solution: ['100 ÷ 20 = 5 pieces.', '5 − 1 = <b>4</b> cuts.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.',
      template: '(25 − 5) ÷ 4 + 3 × 2 = {0}', blanks: [{ answer: 11 }], hint: 'Brackets first, then × and ÷, then +.', solution: ['(20) ÷ 4 = 5 and 3 × 2 = 6.', '5 + 6 = <b>11</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Thiri and Saw Htoo pick up <b>36</b> shells on Chaungtha beach. Thiri has <b>2 times</b> as many as Saw Htoo. Thiri gives Saw Htoo <b>6</b> shells. How many does Saw Htoo have now?',
      template: '{0}', blanks: [{ answer: 18 }], hint: 'First find how many Saw Htoo had: 3 units = 36.', solution: ['1 unit = 12: Saw Htoo had 12, Thiri had 24.', 'After: Saw Htoo has 12 + 6 = <b>18</b> (and Thiri 18, the same!).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A hill stairway has numbered rest shelters. Min Thu climbs from shelter 2 to shelter 6 in <b>8</b> minutes. At the same speed, how long does it take to climb from shelter 1 to shelter 10?',
      template: '{0} minutes', blanks: [{ answer: 18 }], hint: 'Shelter 2 to 6 is 4 flights.', solution: ['4 flights in 8 minutes: 2 minutes per flight.', 'Shelter 1 to 10 is 9 flights: 9 × 2 = <b>18</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 3, 7, 15, 31, ?</b>',
      template: '{0}', blanks: [{ answer: 63 }], hint: 'The steps are +2, +4, +8, +16… or: double and add 1.', solution: ['Each number is double the one before, plus 1: 31 × 2 + 1 = <b>63</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nang Kham spends <b>half</b> of her savings on a book, then <b>3,000 kyats</b> on a bowl of Shan noodles. Then she spends <b>half</b> of what is left on a gift for her brother. She has <b>4,000 kyats</b> left. How much money did she have at first?',
      template: '{0} kyats', blanks: [{ answer: 22000 }], hint: 'Work backwards: × 2, + 3,000, × 2.', solution: ['4,000 × 2 = 8,000 kyats (before the gift).', '8,000 + 3,000 = 11,000 kyats (before the noodles).', '11,000 × 2 = <b>22,000 kyats</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On a market scale, <b>3</b> papayas weigh the same as <b>6</b> mangoes. <b>1</b> mango weighs <b>250 g</b>. How much do <b>2</b> papayas weigh?',
      template: '{0} g', blanks: [{ answer: 1000 }], hint: '1 papaya = 2 mangoes.', solution: ['1 papaya = 2 mangoes = 500 g.', '2 papayas = <b>1000 g</b> = 1 kg.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Put + or − between <b>1 2 3 4 5 6</b> (the 1 has + in front). Can you make <b>0</b>? If not, what is the <b>smallest</b> total you can make that is 0 or more?',
      template: '{0}', blanks: [{ answer: 1 }], hint: '1 + 2 + … + 6 = 21, which is odd. Changing signs keeps the total odd.', solution: ['The total is always odd, so 0 is impossible.', 'Can we make 1? We need the numbers with − to add up to 10: 4 + 6 = 10. 1 + 2 + 3 − 4 + 5 − 6 = 1 ✓', 'The smallest is <b>1</b>.'] },
  ],
  adult: '<b>What it builds:</b> choosing a method without being told which one. The page reviews all of this site’s Grade 2 topics, and several problems (brackets, gaps, two-step bar models) go beyond the usual work for this age.<br><b>Common mistakes:</b> rushing to calculate before understanding the question; forgetting to check.<br><b>Tip:</b> before solving, ask your child "which topic does this remind you of?" One problem a day, talked through over a cup of plain tea, is plenty.',
};

export default { p2CZ: CZ };
