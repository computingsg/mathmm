// Units a pupil may type after (or, for money, before) a number, in English or Burmese.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box (in either language), or from `unit` on the blank.
import { t, isMy } from './i18n.js?v=mm5';
import { myDigits } from './format.js';

export const UNITS = {
  kyats: ['kyat', 'kyats', 'k', 'ks', 'mmk', 'ကျပ်'], $: ['$', 'us$', 'dollar', 'dollars', 'ဒေါ်လာ'], '%': ['%', 'percent', 'per cent', 'ရာခိုင်နှုန်း'],
  viss: ['viss', 'ပိဿာ'], ticals: ['tical', 'ticals', 'ကျပ်သား'], pyi: ['pyi', 'ပြည်'], tins: ['tin', 'tins', 'တင်း'],
  mm: ['mm', 'millimetre', 'millimetres', 'မီလီမီတာ'], cm: ['cm', 'centimetre', 'centimetres', 'စင်တီမီတာ'], m: ['m', 'metre', 'metres', 'meter', 'meters', 'မီတာ'], km: ['km', 'kilometre', 'kilometres', 'ကီလိုမီတာ'],
  'mm²': ['mm²', 'စတုရန်းမီလီမီတာ'], 'cm²': ['cm²', 'စတုရန်းစင်တီမီတာ'], 'm²': ['m²', 'စတုရန်းမီတာ'], 'km²': ['km²', 'စတုရန်းကီလိုမီတာ'], 'cm³': ['cm³', 'ကုဗစင်တီမီတာ'], 'm³': ['m³', 'ကုဗမီတာ'],
  g: ['g', 'gram', 'grams', 'ဂရမ်'], kg: ['kg', 'kilogram', 'kilograms', 'ကီလိုဂရမ်'],
  ml: ['ml', 'millilitre', 'millilitres', 'မီလီလီတာ'], l: ['l', 'litre', 'litres', 'လီတာ'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'စက္ကန့်'], min: ['min', 'mins', 'minute', 'minutes', 'မိနစ်'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'နာရီ'],
  days: ['day', 'days', 'ရက်'], weeks: ['week', 'weeks', 'ပတ်', 'သီတင်းပတ်'], months: ['month', 'months', 'လ'], years: ['year', 'years', 'နှစ်'],
  'km/h': ['km/h', 'kmh', 'kph'], 'm/s': ['m/s'], 'm/min': ['m/min'], 'cm/s': ['cm/s'], 'km/min': ['km/min'],
  '°': ['°', 'degree', 'degrees', 'ဒီဂရီ'], '°c': ['°c'],
};
// Burmese counting words. After a plain count any of them is fine: "၅ ခု" and "၅ လုံး" both mean five.
const COUNTERS = new Set('ခု လုံး ယောက် ဦး ကောင် ချောင်း ချပ် ရွက် အုပ် ပင် စီး စင်း လက် ထည် ပွဲ ကြိမ် ခါ နည်း မျိုး တုံး တန်း ကွက် ပိုင်း ပုံ ထုပ် ဘူး စေ့ ကွင်း စုံ ခွက် စည်း ပွင့် မှတ် တိုင် ဆ မျက်နှာ စာမျက်နှာ'.split(' '));
const MONEY_BEFORE = /^([-−–]?)\s*(mmk|kyats?|ks?|us\$|\$|ကျပ်)\.?\s*(?=[\d.])/;
const SHOW = { l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', $: 'dollars' };
// A box's own name. Names with no Burmese are left out in Burmese mode (the words before the box are used instead).
export function boxLabel(b) {
  const s = b.label ? t(b.label) : '';
  return isMy && s === b.label && /[a-z]{2}/i.test(s) ? '' : s;
}
export const showUnit = u => (u ? t(SHOW[u] || u) : '');

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
// Burmese puts endings straight after a unit ("ကျပ်ပါ", "မိနစ်အကြာ"), so look for the longest unit the text starts with.
// လ (month) also starts many other words, so it only counts on its own.
const MY_UNITS = [...ALIAS.keys()].filter(n => /^[\u1000-\u109F]/.test(n)).sort((a, b) => b.length - a.length);
const myUnitAt = s => MY_UNITS.find(n => s.startsWith(n) && !/^[\p{M}]/u.test(s.slice(n.length)) && (n !== 'လ' || !/^[\p{L}\p{M}]/u.test(s.slice(1))));
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([ckm]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([ckm]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([ckm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/(စတုရန်း|ကုဗ)\s+(?=(?:စင်တီ|ကီလို|မီလီ)?မီတာ)/g, '$1')
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "K500" -> { num: '500', unit: 'kyats' }   "၈ လုံး" -> { num: '8', word: 'လုံး' }
export function splitUnit(raw) {
  let s = tidy(myDigits(raw).trim()).replace(/(\d)\s*[.။]$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.။]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word, raw: word };
  return { num: m[1], unit: known || '', word: known ? '' : word, raw: word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/\*\*/g, '').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// The unit a piece of printed text starts with.
function unitAt(text) {
  if (/^\s*Min Thu\b/.test(text)) return ''; // our friend, not minutes
  // Only a word right beside the box can be its unit: after a wide gap or on the next line comes the next box's label, and "five {0}s" is a plural.
  if (/^s(?![\w/])/.test(text) || /^\s{3}/.test(text)) return '';
  const s = tidy(text.split('\n')[0]).trim(), w = s.match(/^([a-z°¢²³/%$]+)(?![a-z²³/])/);
  return ALIAS.get(w ? w[1] : myUnitAt(s)) || '';
}
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((tk, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, tk.index)), after = plain(tpl.slice(tk.index + tk[0].length, toks[k + 1]?.index ?? tpl.length));
    const unit = unitAt(after);
    for (const i of tk[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (typed.word && COUNTERS.has(typed.word) && !box?.unit) return '';
  if (!box) return typed.word ? 'word' : '';
  // the Burmese word printed next to the box is always fine: ပတ် may be weeks or turns
  const one = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u)[0].replace(/s$/, '');
  const a = one(typed.raw || ''), b = one(box.after || '');
  if (/^[\u1000-\u109F]/.test(a) && (typed.unit ? myUnitAt(b) === a : b.startsWith(a) && !/^\p{M}/u.test(b.slice(a.length)))) return '';
  if (typed.word) return a && a === b ? '' : 'word';
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
