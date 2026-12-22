// Lists the English words drawn inside diagrams and tables (SVG <text> and HTML in `art`), and checks that
// js/i18n/labels.js has Burmese for each. Usage: node tools/i18n/labels.mjs   
//   --list prints them all;  --file js/content/p1/unit1.js prints that file's labels as a JSON skeleton for a translator;
//   --check js/content/p1/unit1.js i18n/my/labels/p1-unit1.json checks one translator file
import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const argv = process.argv.slice(2);
const oneFile = ['--file', '--check'].includes(argv[0]) ? argv[1] : null;
const TOPICS = oneFile ? (await import(path.resolve(oneFile))).default : (await import(ROOT + '/js/content/index.js')).TOPICS;
const { labelKey, needsBurmese, LABELS } = await import(ROOT + '/js/i18n/labels.js');
const seen = new Map();
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&times;/g, '×').replace(/&amp;/g, '&');
function scan(id, html, all) {
  const h = html.replace(/<title>[\s\S]*?<\/title>/g, '');
  const parts = all ? [h] : h.match(/<svg[\s\S]*?<\/svg>/g) || [];
  for (const p of parts) for (const s of p.split(/<[^>]*>/)) {
    const k = labelKey(decode(s)).key;
    if (needsBurmese(k) && !seen.has(k)) seen.set(k, `${id}: ${decode(s).trim()}`);
  }
}
function walk(id, v, key) {
  if (typeof v === 'function') { if (key === 'art') scan(id, v(), true); return; }
  if (typeof v === 'string') { if (key === 'art' || v.includes('<svg')) scan(id, v, key === 'art'); return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(id, x, k);
}
for (const [id, t] of Object.entries(TOPICS)) walk(id, t, '');
if (argv[0] === '--file') { console.log(JSON.stringify(Object.fromEntries([...seen.keys()].map(k => [k, ''])), null, 1)); process.exit(0); }
if (argv[0] === '--check') {
  const d = JSON.parse((await import('fs')).readFileSync(path.resolve(argv[2]), 'utf8')), n = s => (s.match(/#/g) || []).length;
  let bad = 0;
  for (const k of seen.keys()) if (!d[k]) { bad++; console.log('MISSING  ' + k); }
  for (const [k, v] of Object.entries(d)) { if (!seen.has(k)) console.log('note: not in this file: ' + k); if (n(k) !== n(v)) { bad++; console.log(`NUMBERS  ${k} → ${v}`); } }
  console.log(`${seen.size} labels, ${bad} problems`); process.exit(bad ? 1 : 0);
}
if (process.argv.includes('--list')) for (const [k, w] of seen) console.log(`${k}\t${w}`);
const holes = s => (s.match(/#/g) || []).length;
let bad = 0;
for (const [k, w] of seen) if (!LABELS[k]) { bad++; console.log(`MISSING  ${k}   (${w})`); }
for (const [k, my] of Object.entries(LABELS)) {
  if (!seen.has(k)) console.log(`note: not used in a page's static drawings: ${k}`);
  if (holes(k) !== holes(my)) { bad++; console.log(`NUMBERS  ${k} → ${km}`); }
}
console.log(`diagram labels: ${seen.size} needed, ${Object.keys(LABELS).length} in the dictionary, ${bad} problems`);
process.exit(bad ? 1 : 0);
