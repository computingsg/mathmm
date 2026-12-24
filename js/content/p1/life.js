// Grade 1 "Maths in Life": making ten at the tea shop, and two ways to write a number.
import { tenStools, digitChart, card, keep } from '../life-draw.js';

const columns = (tens, ones) => `<table class="tbl"><thead><tr><th>Tens</th><th>Ones</th></tr></thead><tbody><tr><td>${keep(tens)}</td><td>${keep(ones)}</td></tr></tbody></table>`;

const L5 = {
  id: 'p1L5',
  title: 'Maths in Life: Stools at the Tea Shop',
  intro: 'Tea shops in Myanmar have low tables and small stools. Min Thu helps his aunt set them out. A quick way to count them is to <b>make ten</b> first.',
  skills: ['Make ten', 'Add past ten', 'Take away'],
  img: { src: 'img/p1/l5.webp', alt: 'Min Thu carries small red stools to a low table outside his aunt’s tea shop' },
  explore: {
    setup: 'The big table has room for <b>10</b> stools. There are <b>8</b> red stools at it. Min Thu brings <b>5</b> blue stools. How many stools are there now?',
    art: () => tenStools(8, 5),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I can count them all: 1, 2, 3, 4… That is slow!' },
      { who: 'leo', mood: 'teach', text: 'Look for a <b>ten</b>. How many places at the big table are empty?' },
      { who: 'aisyah', mood: 'happy', text: 'Two! So 2 of the blue stools go there. <b>8 + 2 = 10</b>.' },
      { who: 'weiming', mood: 'think', text: 'I had 5 blue stools and used 2. There are <b>3</b> left.', art: () => tenStools(10, 3) },
      { who: 'leo', mood: 'happy', text: '10 and 3 more is <b>13</b>. So 8 + 5 = 13. No slow counting!' },
    ],
  },
  keys: [
    { title: 'Friends of ten', text: '1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5 make 10.' },
    { title: 'Split the small number', text: '8 + 5: split 5 into 2 and 3. Then 8 + 2 + 3 = 13.' },
    { title: 'Ten and some more', text: '10 + 3 = 13. The 1 in 13 means one ten.' },
    { title: 'Three numbers', text: 'Look for two that make ten and add them first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The table has room for 10 stools. How many more stools are needed?', art: tenStools(7),
      template: '{0} stools', blanks: [{ answer: 3 }], hint: 'Count the empty places.', solution: ['7 and <b>3</b> make 10.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which two plates have <b>10</b> samusas altogether?', options: ['6 and 4', '7 and 4', '5 and 4', '8 and 3'], answer: 0,
      hint: 'Think of the friends of ten.', solution: ['<b>6 and 4</b> make 10.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'There are <b>9</b> cups on the tray. Aunt puts <b>4</b> more on it. How many cups are there?',
      template: '{0} cups', blanks: [{ answer: 13 }], hint: '9 needs only 1 more to make 10.', solution: ['9 + 1 = 10. There are 3 more.', '10 + 3 = <b>13</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Fill in the missing numbers to work out <b>8 + 6</b>.', art: tenStools(8, 6),
      template: '8 + {0} = 10<br>10 + {1} = 14', blanks: [{ answer: 2, size: 'sm' }, { answer: 4, size: 'sm' }], hint: 'Split 6 into two parts. One part fills the table.', solution: ['8 + <b>2</b> = 10', '6 is 2 and 4, so 10 + <b>4</b> = 14.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>15</b> people come for tea. <b>10</b> sit at the big table. The others sit at the small table. How many sit at the small table?',
      template: '{0} people', blanks: [{ answer: 5 }], hint: '15 is ten and how many more?', solution: ['15 − 10 = <b>5</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'There are <b>16</b> cups to wash. Min Thu washes <b>9</b> of them. How many are left?',
      template: '{0} cups', blanks: [{ answer: 7 }], hint: 'Take away 6 first to get to 10. Then take away 3 more.', solution: ['16 − 6 = 10', '10 − 3 = <b>7</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Three tables have <b>7</b>, <b>5</b> and <b>3</b> guests. How many guests are there?',
      template: '{0} guests', blanks: [{ answer: 15 }], hint: 'Which two numbers make ten?', solution: ['7 + 3 = 10', '10 + 5 = <b>15</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A big table has <b>10</b> stools. A small table has <b>4</b> stools. Aunt sets out <b>2</b> big tables and <b>1</b> small table. How many stools does she need?',
      template: '{0} stools', blanks: [{ answer: 24 }], hint: 'Two tens, and 4 more.', solution: ['10 + 10 = 20', '20 + 4 = <b>24</b>'] },
  ],
  adult: '<b>What it builds:</b> adding past ten by filling up a ten first, which is quicker and safer than counting one by one.<br><b>Common mistakes:</b> adding the whole second number again after making ten (8 + 2 = 10, then 10 + 5); losing one when counting on fingers.<br><b>Tip:</b> set out 8 cups at home and ask how many more make 10. Do the same with 7, 6 and 9 until the answer comes at once.',
};

const L6 = {
  id: 'p1L6',
  title: 'Maths in Life: Two Ways to Write a Number',
  intro: 'In Myanmar you can see numbers written in <b>two ways</b>: with Burmese digits and with the digits 1, 2, 3. They look different, but they mean the same.',
  skills: ['Read Burmese digits', 'Tens and ones', 'Compare numbers'],
  img: { src: 'img/p1/l6.webp', alt: 'Thiri and Saw Htoo wait at a bus stop under a big shady tree as a red bus arrives' },
  explore: {
    setup: `Thiri and Saw Htoo wait for a bus. The sign on the bus says <b>${keep('၃၆')}</b>. Which number is that?`,
    art: digitChart,
    steps: [
      { who: 'chloe', mood: 'happy', text: `The top digit in each box is Burmese. ${keep('၃')} is 3 and ${keep('၆')} is 6.` },
      { who: 'arjun', mood: 'think', text: 'So is it 36 or 63?' },
      { who: 'leo', mood: 'teach', text: `Both ways are read from left to right. The <b>tens</b> come first, then the <b>ones</b>. ${keep('၃၆')} has 3 tens and 6 ones.`, art: () => card('၃၆') },
      { who: 'arjun', mood: 'happy', text: 'It is bus <b>36</b>. Only the shapes of the digits are different!' },
      { who: 'leo', mood: 'happy', text: `You need just <b>ten</b> shapes to write every number. Zero is ${keep('၀')}, a round circle.` },
    ],
  },
  keys: [
    { title: 'Ten shapes', text: `${keep('၀ ၁ ၂ ၃ ၄ ၅ ၆ ၇ ၈ ၉')} are the digits from 0 to 9.` },
    { title: 'Tens first', text: `${keep('၃၆')} is 3 tens and 6 ones. ${keep('၆၃')} is 6 tens and 3 ones.` },
    { title: 'Look closely', text: `${keep('၁')} has an opening. ${keep('၀')} is closed all the way round.` },
    { title: 'Same number', text: 'The number of mangoes does not change when you write it in another way.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'What is the number of this bus?', art: card('၄၇'), options: ['47', '74', '41', '17'].map(keep), answer: 0,
      hint: `Put each shape in its column. The digit on the <b>left</b> counts the tens.${columns('၄', '၇')}`, solution: ['4 tens and 7 ones: <b>47</b>', `74 has the same two digits in the other order: ${keep('၇၄')}. That is 7 tens and 4 ones.`] },
    { id: 'i', level: 1, type: 'mcq', prompt: `A new sign says <b>${keep('၅၈')}</b>. How much is the digit on the <b>left</b> worth?`, options: ['50', '5', '8', '80'].map(keep), answer: 0,
      hint: 'The digit on the left counts tens. How many tens are there?', solution: [`${keep('၅')} is 5. It is in the tens place, so it is worth <b>50</b>.`, `${keep('၈')} is 8 ones. 50 + 8 = 58`] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'A steamed bun has this price in kyats. How much is it?', art: card('၃၀၀'), options: ['300', '30', '800', '100'].map(keep), answer: 0,
      hint: 'There are two zeros.', solution: ['3, then 0, then 0: <b>300</b> kyats'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `Which card shows <b>${keep('26')}</b>?`, options: ['၂၆', '၆၂', '၂၉', '၅၆'].map(keep), answer: 0,
      hint: '2 tens and 6 ones.', solution: [`<b>${keep('၂၆')}</b> has 2 tens and 6 ones.`, `${keep('၆၂')} is 62: the tens and ones have changed places. ${keep('၂၉')} is 29: look at the last shape again.`] },
    { id: 'j', level: 2, type: 'mcq', prompt: 'Saw Htoo ties sticks into bundles of <b>ten</b>. He has <b>5</b> bundles and <b>2</b> single sticks. Which card shows how many sticks he has?', options: ['၂၅', '၅၂', '၅၀', '၇'].map(keep), answer: 1,
      hint: 'Each bundle is one ten. Which place do the bundles go in?', solution: ['5 bundles are 5 tens: 50 sticks.', `50 + 2 = 52, and 52 is <b>${keep('၅၂')}</b>.`] },
    { id: 'd', level: 2, type: 'blanks', prompt: `Work it out: <b>${keep('၇ + ၅')}</b>`, template: '= {0}', blanks: [{ answer: 12 }],
      hint: 'It is 7 + 5. Make ten first.', solution: ['7 + 3 = 10, and 2 more.', '10 + 2 = <b>12</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which number is the <b>biggest</b>?', options: ['၁၉', '၃၁', '၂၈', '၁၃'].map(keep), answer: 1,
      hint: 'Compare the tens.', solution: [`They are 19, 31, 28 and 13. <b>${keep('၃၁')}</b> has the most tens.`] },
    { id: 'f', level: 2, type: 'blanks', prompt: `The houses in a lane are numbered in order: <b>${keep('၁၇၊ ၁၈၊ ၁၉')}</b>. What is the next number?`, template: '{0}', blanks: [{ answer: 20 }],
      hint: 'What comes after 19?', solution: ['17, 18, 19, <b>20</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: `Thiri has three cards: <b>${keep('၃')}</b>, <b>${keep('၁')}</b> and <b>${keep('၄')}</b>. She uses two of them to make the <b>smallest</b> two-digit number. What is it?`, template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Put the smallest digit in the tens place.', solution: ['The cards are 3, 1 and 4.', '1 ten and 3 ones: <b>13</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: `Saw Htoo writes every number from 1 to 12 in Burmese digits. How many times does he write <b>${keep('၁')}</b>?`, template: '{0} times', blanks: [{ answer: 5 }],
      hint: 'Look at 1, 10, 11 and 12. One of them has two.', solution: ['1 has one, 10 has one, 11 has two and 12 has one.', '1 + 1 + 2 + 1 = <b>5</b>'] },
  ],
  adult: `<b>What it builds:</b> reading Burmese digits and 0 to 9 side by side, and seeing that place value works the same way in both.<br><b>Common mistakes:</b> swapping tens and ones; mixing up ${keep('၃')} and ${keep('၁')}, or ${keep('၆')} and ${keep('၉')}. These need different help. A child who reads ${keep('၄၇')} as 74 knows the shapes but has swapped the places. A child who reads it as 41 or 17 has mixed up a shape.<br><b>Tip:</b> ask your child to build 47 with 4 bundles of ten sticks and 7 single sticks, then to write it both ways with the digit chart covered. Look for both kinds of digits on calendars, price cards and buses, and ask your child to read them aloud. The ${keep('၁၂၃')} button at the top of the page changes every other page to Burmese digits.`,
};

export default { p1L5: L5, p1L6: L6 };
