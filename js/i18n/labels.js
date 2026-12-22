// Burmese for the words drawn inside diagrams and tables (js/labels.js puts them on the page).
// Each key is the English label with every number written as #, so '# cans' covers "5 cans" and "12 cans".
// The Burmese must have the same number of # signs, in the same order: they are filled in from left to right.
// Units (cm, km/h), letters that name things (A, B) and place-value headings (H, T, O, Th, TTh) stay as they are.
// The words themselves are in js/i18n/labels-data.js, built from i18n/my/labels/*.json by tools/i18n/build.mjs.
// Check with: node tools/i18n/labels.mjs
import { LABELS } from './labels-data.js';
export { LABELS };
const NUM = /\d+(?:,\d{3})*(?:\.\d+)?/g;

export function labelKey(s) {
  const nums = [];
  const key = s.replace(/\s+/g, ' ').trim().replace(NUM, n => { nums.push(n); return '#'; });
  return { key, nums };
}

// Labels made only of numbers, signs, units and single letters need no Burmese.
const PLAIN = /^(?:[^A-Za-z]|(?<![A-Za-z])(?:cm|mm|km|kg|mL|ml|m|g|L|h|[A-Za-z])(?![A-Za-z]))*$/;
export const needsBurmese = k => /[A-Za-z]{2}/.test(k) && !PLAIN.test(k);
