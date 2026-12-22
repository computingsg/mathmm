// Grade 5 "Maths in Life": angles in a Pathein parasol, and a ride on Yangon's circular train.
import { ribs, table } from '../life-draw.js';

const L4 = {
  id: 'p5L4',
  title: 'Maths in Life: The Pathein Parasol',
  intro: 'The town of Pathein is known for its painted parasols. The maker must space the bamboo <b>ribs</b> evenly, or the parasol will not open well. That is a question about angles.',
  skills: ['Angles round a point', 'Regular polygons', 'Turning patterns'],
  img: { src: 'img/p5/l4.webp', alt: 'A parasol maker in Pathein fits bamboo ribs while rows of painted parasols dry in the sun' },
  explore: {
    setup: 'A parasol has <b>16 ribs</b>, all evenly spaced. What is the angle between two ribs that are next to each other?',
    art: () => ribs(16, { mark: [0, 1], label: '?' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I could measure it with a protractor. But is there a way to be exact?' },
      { who: 'leo', mood: 'teach', text: 'All the angles meet at one point. Together they make a full turn: <b>360°</b>.' },
      { who: 'arjun', mood: 'happy', text: '16 ribs make 16 equal gaps. 360° ÷ 16 = <b>22.5°</b>.' },
      { who: 'chloe', mood: 'think', text: 'Then 4 gaps make 4 × 22.5° = 90°. There are right angles in the parasol!', art: () => ribs(16, { mark: [0, 4], label: '?' }) },
      { who: 'leo', mood: 'teach', text: 'Join the ends of the ribs with straight lines and you get a <b>regular polygon</b> with 16 sides.', art: () => ribs(16, { chord: true }) },
    ],
  },
  keys: [
    { title: 'A full turn', text: 'The angles round a point add up to 360°.' },
    { title: 'Equal gaps', text: 'n ribs make n gaps. Each gap is 360° ÷ n.' },
    { title: 'Backwards', text: 'If you know the gap, the number of ribs is 360° ÷ gap.' },
    { title: 'Equal sides', text: 'Two ribs and the line that joins their ends make an isosceles triangle.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A small parasol has <b>12</b> evenly spaced ribs. What is the angle between two ribs next to each other?', art: ribs(12, { mark: [0, 1] }), template: '{0}°', blanks: [{ answer: 30 }],
      hint: 'Share 360° equally.', solution: ['360° ÷ 12 = <b>30°</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'On the same parasol with <b>12</b> ribs, how big is the marked angle?', art: ribs(12, { mark: [0, 3], label: '?' }), template: '{0}°', blanks: [{ answer: 90 }],
      hint: 'How many gaps are inside the marked angle?', solution: ['3 gaps: 3 × 30° = <b>90°</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'On a big parasol the angle between two ribs is <b>18°</b>. How many ribs does it have?', template: '{0} ribs', blanks: [{ answer: 20 }],
      hint: 'How many times does 18° fit into 360°?', solution: ['360 ÷ 18 = <b>20</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A painter paints <b>8</b> identical flowers, evenly spaced round the edge. What is the <b>smallest turn</b> that makes the pattern look exactly the same again?', template: '{0}°', blanks: [{ answer: 45 }],
      hint: 'Each flower must land on the next flower.', solution: ['360° ÷ 8 = <b>45°</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A maker wants evenly spaced ribs, and two of the ribs must make a <b>right angle</b>. How many ribs can she use?', options: ['10', '12', '15', '18'], answer: 1,
      hint: 'A quarter of the ribs must be a whole number.', solution: ['90° is a quarter of a full turn, so the number of ribs must divide by 4.', 'Only <b>12</b> does.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The ends of <b>8</b> evenly spaced ribs are joined with straight lines. Look at one of the triangles. How big are its angles?', art: ribs(8, { chord: true, mark: [0, 1] }), template: 'At the centre: {0}° &nbsp;&nbsp; At the edge: {1}°', blanks: [{ answer: 45, label: 'At the centre' }, { answer: 67.5, label: 'At the edge' }],
      hint: 'The two ribs are equally long, so the two angles at the edge are equal.', solution: ['360° ÷ 8 = <b>45°</b>', '180° − 45° = 135°, and 135° ÷ 2 = <b>67.5°</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A parasol has <b>24</b> ribs, numbered 1 to 24. A painter puts a flower on every <b>3rd</b> rib (3, 6, 9…) and a leaf on every <b>4th</b> rib (4, 8, 12…). How many ribs have <b>both</b>? How many have <b>neither</b>?', template: 'Both: {0} &nbsp;&nbsp; Neither: {1}', blanks: [{ answer: 2, size: 'sm', label: 'Both' }, { answer: 12, size: 'sm', label: 'Neither' }],
      hint: 'Both means a multiple of 3 and of 4.', solution: ['Multiples of 12: 12 and 24, so <b>2</b> ribs have both.', 'Flowers: 8. Leaves: 6. Ribs with something: 8 + 6 − 2 = 12. Neither: 24 − 12 = <b>12</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A maker has fewer than <b>20</b> ribs. The angle between two ribs must be a <b>whole number</b> of degrees and <b>smaller than 25°</b>. How many ribs does she use? Find both answers, the smaller one first.', template: '{0} or {1}', blanks: [{ answer: 15, size: 'sm' }, { answer: 18, size: 'sm' }],
      hint: '360 ÷ 25 is more than 14. Try 15, 16, 17, 18 and 19.', solution: ['360 ÷ 15 = 24 ✓ and 360 ÷ 18 = 20 ✓', '16, 17 and 19 do not divide 360. The answers are <b>15</b> and <b>18</b>.'] },
  ],
  adult: '<b>What it builds:</b> angles round a point, isosceles triangles and patterns that repeat when they turn.<br><b>Common mistakes:</b> counting one gap too few, as if the ribs stood in a row; dividing 180° instead of 360°.<br><b>Tip:</b> open an umbrella at home, count the ribs and work out the angle. Then check it with a protractor.<br><b>Where the idea comes from:</b> Pathein parasols have a bamboo frame and a hand-painted cotton or silk cover. Real parasols have different numbers of ribs; the numbers here were chosen for the maths.',
};

const TRAINS = [['Yangon Central', '09:15', '13:40'], ['Insein', '10:02', '14:27'], ['Mingaladon', '10:38', '15:03'], ['Yangon Central', '12:20', '16:45']];
const trainTable = () => table(['Station', 'Train A', 'Train B'], TRAINS);
const L5 = {
  id: 'p5L5',
  title: 'Maths in Life: Round Yangon by Train',
  intro: 'Yangon’s circular train goes all the way round the city and comes back to where it started. The loop is about <b>46 km</b> long and has <b>39</b> stations.',
  skills: ['24-hour time', 'Distance, speed and time', 'Counting on a loop'],
  img: { src: 'img/p5/l5.webp', alt: 'Min Thu and Saw Htoo look out of the window of the circular train as it passes gardens, palm trees and vegetable baskets' },
  explore: {
    setup: 'Min Thu and Saw Htoo want to ride the whole loop on <b>Train A</b>. How long does it take? How fast does the train go on average?',
    art: trainTable,
    steps: [
      { who: 'weiming', mood: 'happy', text: 'Train A leaves Yangon Central at 09:15 and is back at 12:20.' },
      { who: 'arjun', mood: 'think', text: 'From 09:15 to 12:15 is 3 hours. Then 5 more minutes: <b>3 h 5 min</b>.' },
      { who: 'leo', mood: 'teach', text: 'Average speed is distance ÷ time. Take 3 hours to make it easy: 46 ÷ 3 is about <b>15 km/h</b>.' },
      { who: 'weiming', mood: 'think', text: 'A bicycle goes that fast! Why is the train so slow?' },
      { who: 'arjun', mood: 'happy', text: 'It stops at every station so that people can get on with their baskets. The average counts the stops too.' },
      { who: 'leo', mood: 'teach', text: 'Train B leaves at <b>13:40</b>. After 12:59 the clock goes on to 13:00. Take away 12 to get <b>1:40 p.m.</b>' },
    ],
  },
  keys: [
    { title: '24-hour clock', text: 'After noon, take away 12: 16:45 is 4:45 p.m.' },
    { title: 'How long?', text: 'Count on to the full hour first. 09:15 → 10:00 → 10:02 is 45 + 2 = 47 minutes.' },
    { title: 'Average speed', text: 'Speed = distance ÷ time. Stops count as time.' },
    { title: 'On a loop', text: 'A closed loop has as many gaps as stations.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A train leaves at <b>14:35</b>. What time is that on the 12-hour clock?', template: '{0} : {1} p.m.', blanks: [{ answer: 2, size: 'sm' }, { answer: 35, size: 'sm' }],
      hint: 'Take away 12 from the hours.', solution: ['14 − 12 = 2, so it is <b>2:35 p.m.</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How long does <b>Train A</b> take from Yangon Central to <b>Insein</b>?', art: trainTable(), template: '{0} minutes', blanks: [{ answer: 47 }],
      hint: 'From 09:15 to 10:00, and then 2 minutes more.', solution: ['45 + 2 = <b>47</b> minutes'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'How long does <b>Train B</b> take from <b>Insein to Mingaladon</b>?', art: trainTable(), template: '{0} minutes', blanks: [{ answer: 36 }],
      hint: 'From 14:27 to 15:00, and then 3 minutes more.', solution: ['33 + 3 = <b>36</b> minutes'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'The loop has <b>39</b> stations. How many <b>gaps</b> between stations does the train travel in one full loop?', options: ['38', '39', '40', '78'], answer: 1,
      hint: 'Draw a loop with 3 stations and count its gaps.', solution: ['On a closed loop the last station joins the first one.', 'So there are as many gaps as stations: <b>39</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'The loop is <b>46 km</b> long and has 39 gaps between stations. About how far apart are two stations on average?', options: ['0.4 km', '1.2 km', '3.9 km', '12 km'], answer: 1,
      hint: '39 gaps of 1 km would be 39 km.', solution: ['46 ÷ 39 is a little more than 1, so about <b>1.2 km</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A faster train goes round the <b>46 km</b> loop in <b>2.5 hours</b>. What is its average speed?', template: '{0} km/h', blanks: [{ answer: 18.4 }],
      hint: '46 ÷ 2.5 is the same as 92 ÷ 5.', solution: ['46 ÷ 2.5 = <b>18.4</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two trains leave Yangon Central at the same time and go round the <b>46 km</b> loop in <b>opposite</b> directions, one at <b>22 km/h</b> and the other at <b>24 km/h</b>. After how many minutes do they meet?', template: '{0} minutes', blanks: [{ answer: 60 }],
      hint: 'How many kilometres do they travel together in one hour?', solution: ['Together they travel 22 + 24 = 46 km in one hour.', 'That is the whole loop, so they meet after 1 hour = <b>60</b> minutes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A full loop takes <b>3 hours</b>. Thiri gets on at <b>11:40</b>, gets off after <b>one third</b> of the loop, visits her aunt for <b>25 minutes</b> and rides the rest of the way. When does she arrive? Use the 24-hour clock.', template: '{0} : {1}', blanks: [{ answer: 15, size: 'sm' }, { answer: 5, size: 'sm' }],
      hint: 'A third of 3 hours is 1 hour. How long is the rest?', solution: ['11:40 + 1 h = 12:40, and 25 minutes later it is 13:05.', 'The rest takes 2 hours: 13:05 + 2 h = <b>15:05</b>'] },
  ],
  adult: '<b>What it builds:</b> the 24-hour clock, working out how long something takes, and average speed.<br><b>Common mistakes:</b> treating an hour as 100 minutes; using 38 gaps on a loop with 39 stations.<br><b>Tip:</b> on your next bus or train ride, write down the time at the start and at the end and work out how long it took.<br><b>Where the idea comes from:</b> the length of the loop, the number of stations and the ride of about 3 hours are real (Wikipedia, Yangon Circular Railway). The timetable on this page is made up, so do not use it for travel.',
};

export default { p5L4: L4, p5L5: L5 };
