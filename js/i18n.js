// Language: English (default) or Burmese (မြန်မာဘာသာ).
//  - The choice is kept in localStorage ('mmthinkers-lang'); ?lang=my or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Burmese version of a UI string in Burmese mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/my/catalog.json (English → Burmese), applied once at startup.
//  - Topic content: js/i18n/my/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Burmese]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'mmthinkers-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'my' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'my' ? 'my' : 'en';
}
export const LANG = detect();
export const isMy = LANG === 'my';
if (browser) document.documentElement.lang = isMy ? 'my' : 'en';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isMy && MY[s] !== undefined ? MY[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Shwe Zee the golden owl', 'Pupils and Shwe Zee the golden owl in a Myanmar village'];
export function artLabel(html) {
  if (!isMy) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${MY[s]}"`).split(`<title>${s}</title>`).join(`<title>${MY[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isMy) return;
  let d;
  try { const r = await fetch('i18n/my/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/my/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isMy || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Burmese into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isMy || done.has(id)) return;
  const [topic, map] = await Promise.all([loading, loadWords(id)]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  done.add(id);
}

// ---------- the Burmese dictionary for the site shell ----------
export const MY = {
  // top bar, footer, levels
  'Skip to content': 'အကြောင်းအရာသို့ သွားရန်',
  'MM Maths Thinkers home': 'MM Maths Thinkers ပင်မစာမျက်နှာ',
  'Home': 'ပင်မ',
  'My Stars': 'ကျွန်ုပ်၏ ကြယ်များ',
  'For Adults': 'လူကြီးများအတွက်',
  'Show digits in Burmese': 'မြန်မာဂဏန်းဖြင့် ပြပါ',
  'Show digits as 1, 2, 3': 'ဂဏန်းများကို 1, 2, 3 ဖြင့် ပြပါ',
  'Grade 1 to 6': 'ပထမတန်းမှ ဆဋ္ဌမတန်း',
  'Grade 1': 'ပထမတန်း', 'Grade 2': 'ဒုတိယတန်း', 'Grade 3': 'တတိယတန်း', 'Grade 4': 'စတုတ္ထတန်း', 'Grade 5': 'ပဉ္စမတန်း', 'Grade 6': 'ဆဋ္ဌမတန်း', 'first year of middle school': 'အလယ်တန်း ပထမနှစ်',
  'Free maths-thinking practice for Myanmar pupils from Grade 1 to Grade 6. Questions and stories are set in Myanmar. Scene illustrations are AI-generated; Shwe Zee and all maths diagrams are hand-drawn SVG.':
    'မြန်မာကျောင်းသားများအတွက် ပထမတန်းမှ ဆဋ္ဌမတန်းအထိ အခမဲ့ သင်္ချာအတွေးအခေါ် လေ့ကျင့်ခန်းများ ဖြစ်ပါသည်။ မေးခွန်းနှင့် ပုံပြင်များကို မြန်မာနိုင်ငံ နောက်ခံဖြင့် ရေးထားပါသည်။ မြင်ကွင်းပုံများကို AI ဖြင့် ဖန်တီးပြီး ရွှေဇီးနှင့် သင်္ချာပုံများကို လက်ဖြင့် ရေးဆွဲထားပါသည်။',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'ComputingSG ၏ {0} မှ ပြုပြင်ရေးသားထားပါသည် · မှတ်တမ်းကို ဤစက်ထဲတွင်သာ သိမ်းထားပါသည်။',
  'Choose a grade': 'အတန်းရွေးပါ',
  'All grades': 'အတန်းအားလုံး',
  'Loading…': 'ဖွင့်နေပါတယ်…',
  'Other countries: {0}': 'အခြားနိုင်ငံများ - {0}',
  'This page did not load. Check the internet connection, then try again.': 'ဤစာမျက်နှာကို ဖွင့်၍မရပါ။ အင်တာနက်ကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။',
  'Try again': 'ထပ်ကြိုးစားပါ',
  // lists
  'Coming soon': 'မကြာမီ',
  '{0} of 3 stars': 'ကြယ် 3 ပွင့်မှာ {0} ပွင့်',
  'Unit {0}': 'အခန်း {0}',
  'Part {0}': 'အပိုင်း {0}',
  'Topic {0}': 'ခေါင်းစဉ် {0}',
  'Topic {0}: {1}': 'ခေါင်းစဉ် {0}: {1}',
  'Maths in Life': 'ဘဝထဲက သင်္ချာ',
  'Maths Story': 'သင်္ချာပုံပြင်',
  'Method': 'တွက်နည်း',
  'Investigation': 'စူးစမ်းလေ့လာခြင်း',
  'Challenge': 'စိန်ခေါ်ပုစ္ဆာ',
  // all-levels index
  'MM Maths Thinkers · Grade 1 to Grade 6': 'MM Maths Thinkers · ပထမတန်းမှ ဆဋ္ဌမတန်း',
  'Choose where to ': 'ဘယ်က ',
  'start.': 'စကြမလဲ။',
  'Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Myanmar. Open a parasol for a whole grade, or jump straight to any topic here.':
    '<b>ပထမတန်း</b>မှ <b>ဆဋ္ဌမတန်း</b>အထိ မြန်မာနိုင်ငံ နောက်ခံနဲ့ သင်္ချာအတွေးအခေါ် လေ့ကျင့်ခန်းတွေ ဖြစ်ပါတယ်။ အတန်းတစ်တန်းလုံးအတွက် ထီးတစ်လက်ကို ဖွင့်ပါ။ ဒါမှမဟုတ် ကြိုက်တဲ့ခေါင်းစဉ်ကို ဒီမှာ တန်းရွေးပါ။',
  'Six grades, six parasols': 'အတန်းခြောက်တန်း၊ ထီးခြောက်လက်',
  'Maths around Myanmar': 'မြန်မာပြည်ထဲက သင်္ချာ',
  'Markets that move from town to town, rice measured in milk tins, a parasol with sixteen ribs. These pages start from everyday life and find the maths in it.':
    'တစ်မြို့ပြီးတစ်မြို့ ရွှေ့တဲ့ ဈေး၊ နို့ဆီဘူးနဲ့ ခြင်တဲ့ ဆန်၊ ဝါးချောင်း ဆယ့်ခြောက်ချောင်းပါတဲ့ ထီး။ ဒီစာမျက်နှာတွေက နေ့စဉ်ဘဝကနေ စပြီး အထဲက သင်္ချာကို ရှာပါတယ်။',
  'Grade': 'အတန်း',
  'Topic': 'ခေါင်းစဉ်',
  'Start here →': 'ဒီက စမယ် →',
  'For parents & teachers': 'မိဘနှင့် ဆရာများအတွက်',
  '{0} pages': '{0} မျက်နှာ',
  // level homes
  'Start with Topic {0} →': 'ခေါင်းစဉ် {0} က စမယ် →',
  'Check your answers straight away, get hints, and see worked solutions.': 'အဖြေကို ချက်ချင်း စစ်ဆေးပြီး သဲလွန်စနဲ့ တွက်နည်းအပြည့်အစုံကို ကြည့်နိုင်ပါတယ်။',
  'Shwe Zee the golden owl': 'ရွှေဇီးကွက်လေး ရွှေဇီး',
  'Pupils and Shwe Zee the golden owl in a Myanmar village': 'မြန်မာရွာတစ်ရွာက ကလေးများနှင့် ရွှေဇီးကွက်လေး ရွှေဇီး',
  'Nang Kham, Min Thu, Saw Htoo and Thiri sit in a long wooden boat on Inle Lake at sunrise, with stilt houses, floating gardens and blue hills behind':
    'နန်းခမ်း၊ မင်းသူ၊ စောထူးနဲ့ သီရိတို့ နေထွက်ချိန် အင်းလေးကန်ထဲ သစ်သားလှေရှည်ပေါ်မှာ ထိုင်နေကြပြီး နောက်ဘက်မှာ ရေပေါ်အိမ်များ၊ ကျွန်းမျောများနဲ့ တောင်ပြာများ',
  "Hello, I'm ": 'မင်္ဂလာပါ၊ ကျွန်တော်က ',
  'Shwe Zee!': 'ရွှေဇီးပါ။',
  "Let's think with ": 'အတူတူ စဉ်းစားကြမယ်၊ ကျွန်တော်က ',
  'Puzzle time with ': 'ပဟေဠိချိန် ရောက်ပြီ၊ ကျွန်တော်က ',
  'Think like a ': 'တွေးကြမယ်၊ ',
  'maths detective!': 'သင်္ချာစုံထောက်လို!',
  'Level up your ': 'တိုးတက်အောင် လုပ်ကြမယ်၊ ',
  'maths thinking!': 'သင်္ချာအတွေးအခေါ်ကို!',
  'Ready for the ': 'အဆင်သင့် ဖြစ်ပြီလား၊ ',
  'big leagues?': 'ပိုခက်တဲ့ ပုစ္ဆာတွေအတွက်',
  'Grade 1 is here! Shwe Zee the golden owl brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Myanmar.':
    'ပထမတန်း ရောက်ပါပြီ။ ရွှေဇီးကွက်လေး ရွှေဇီးက ဆယ်နဲ့ ခု၊ ချိန်ခွင်နဲ့ အပြေးပြိုင်ပွဲ၊ ပုံသဏ္ဌာန်နဲ့ ပုံစံ၊ ရေတွက်ပဟေဠိတွေကို မြန်မာပြည် နောက်ခံနဲ့ ယူလာပေးပါတယ်။',
  'Grade 2 is here! Shwe Zee the golden owl brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Myanmar.':
    'ဒုတိယတန်း ရောက်ပါပြီ။ ရွှေဇီးကွက်လေး ရွှေဇီးက မကိန်းနဲ့ စုံကိန်း၊ မှော်စတုရန်း၊ ကုဗတုံးပဟေဠိ၊ သစ်ပင်စိုက်ပုစ္ဆာ၊ ဘားတန်းပုံတွေကို မြန်မာပြည် နောက်ခံနဲ့ ယူလာပေးပါတယ်။',
  'Grade 3 is here! Shwe Zee the golden owl brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Myanmar.':
    'တတိယတန်း ရောက်ပါပြီ။ ရွှေဇီးကွက်လေး ရွှေဇီးက ပေါင်းနည်း မြှောက်နည်း အသစ်တွေ၊ မှော်ကိန်းပုံတွေ၊ လိုက်မီပုစ္ဆာ၊ ရေတွက်နည်းလှည့်ကွက်တွေကို မြန်မာပြည် နောက်ခံနဲ့ ယူလာပေးပါတယ်။',
  'Join Shwe Zee the golden owl and friends for Grade 4 puzzles set around Myanmar: the market stall, the train ride, the boats on Inle Lake and more.':
    'ရွှေဇီးကွက်လေး ရွှေဇီးနဲ့ သူငယ်ချင်းတွေနဲ့အတူ မြန်မာပြည် နောက်ခံ စတုတ္ထတန်း ပုစ္ဆာတွေကို ဖြေကြမယ်။ ဈေးဆိုင်၊ ရထားခရီး၊ အင်းလေးကန်က လှေတွေ ပါပါတယ်။',
  'Grade 5 is here! Shwe Zee the golden owl is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Myanmar.':
    'ပဉ္စမတန်း ရောက်ပါပြီ။ ရွှေဇီးကွက်လေး ရွှေဇီးက ဆခွဲကိန်း၊ ဧရိယာ၊ ခရီးသွားပုစ္ဆာ၊ ရေတွက်နည်း ပဟေဠိအသစ်တွေကို မြန်မာပြည် နောက်ခံနဲ့ ယူလာပေးပါတယ်။',
  'Grade 6 is here, the first year of middle school! Shwe Zee the golden owl brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Myanmar.':
    'အလယ်တန်း ပထမနှစ်ဖြစ်တဲ့ ဆဋ္ဌမတန်း ရောက်ပါပြီ။ ရွှေဇီးကွက်လေး ရွှေဇီးက သုညထက်ငယ်တဲ့ ကိန်း၊ စက်ဝိုင်းတွက်နည်း၊ အစီအစဉ်၊ နာရီလက်တံ၊ အတူလုပ်ငန်း ပုစ္ဆာတွေကို မြန်မာပြည် နောက်ခံနဲ့ ယူလာပေးပါတယ်။',
  'Min Thu, Nang Kham, Saw Htoo and Thiri sit on low stools at a tea shop, counting steamed buns on a tray':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ လက်ဖက်ရည်ဆိုင်က ခုံပုလေးတွေမှာ ထိုင်ပြီး ဗန်းထဲက ပေါက်စီတွေကို ရေတွက်နေကြတယ်',
  'Min Thu, Nang Kham, Saw Htoo and Thiri sort fruit into baskets at a busy open-air market':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ စည်ကားတဲ့ ဈေးမှာ သစ်သီးတွေကို ခြင်းထဲ ခွဲထည့်နေကြတယ်',
  'Min Thu, Nang Kham, Saw Htoo and Thiri ride bicycles along a sandy path between toddy palms and old brick temples in Bagan':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ ပုဂံမှာ ထန်းပင်တွေနဲ့ ရှေးဟောင်း အုတ်ဘုရားတွေကြားက သဲလမ်းပေါ် စက်ဘီးစီးနေကြတယ်',
  'Min Thu, Nang Kham, Saw Htoo and Thiri study a map in a wooden boat among the floating gardens of Inle Lake':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ အင်းလေးကန် ကျွန်းမျောတွေကြား သစ်သားလှေပေါ်မှာ မြေပုံကြည့်နေကြတယ်',
  'Min Thu, Nang Kham, Saw Htoo and Thiri watch parasol makers paint flowers in a workshop in Pathein':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ ပုသိမ်ထီးလုပ်ငန်းမှာ ပန်းပုံဆွဲနေတာကို ကြည့်နေကြတယ်',
  'Min Thu, Nang Kham, Saw Htoo and Thiri walk across a long wooden bridge at sunset, carrying notebooks':
    'မင်းသူ၊ နန်းခမ်း၊ စောထူးနဲ့ သီရိတို့ နေဝင်ချိန် သစ်သားတံတားရှည်ပေါ်မှာ မှတ်စုစာအုပ်တွေ ကိုင်ပြီး လမ်းလျှောက်နေကြတယ်',
  // topic page
  "That page isn't ready yet": 'ဒီစာမျက်နှာ အဆင်သင့် မဖြစ်သေးပါ',
  'Back to all grades': 'အတန်းအားလုံးသို့ ပြန်သွားမယ်',
  "Let's Explore": 'လေ့လာကြည့်ကြမယ်',
  'Remember': 'မှတ်ထားပါ',
  'Practise': 'လေ့ကျင့်ကြမယ်',
  'Next step ▶': 'နောက်တစ်ဆင့် ▶',
  'Show all': 'အားလုံးပြပါ',
  'Step {0} of {1}': 'အဆင့် {1} ဆင့်မှာ {0}',
  'All done ✓': 'ပြီးပါပြီ ✓',
  'Notes for parents & teachers': 'မိဘနှင့် ဆရာများအတွက် မှတ်စု',
  'Back to all topics': 'ခေါင်းစဉ်အားလုံးသို့ ပြန်သွားမယ်',
  'Start again': 'အစက ပြန်စမယ်',
  'Clear your answers for this topic?': 'ဒီခေါင်းစဉ်က အဖြေတွေကို ဖျက်မှာလား။',
  // progress page
  'My Stars · MM Maths Thinkers': 'ကျွန်ုပ်၏ ကြယ်များ · MM Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'ကြယ် {0} ပွင့် စုမိပါပြီ။ ဆက်ကြိုးစားပါ။',
  'You have collected {0} stars so far. Keep going!': 'ကြယ် {0} ပွင့် စုမိပါပြီ။ ဆက်ကြိုးစားပါ။',
  'Stars': 'ကြယ်များ',
  'Clear all my progress': 'မှတ်တမ်းအားလုံး ဖျက်ပါ',
  'Clear ALL progress on this device?': 'ဒီစက်ထဲက မှတ်တမ်းအားလုံးကို ဖျက်မှာလား။',
  // about page title
  'For Parents & Teachers · MM Maths Thinkers': 'မိဘနှင့် ဆရာများအတွက် · MM Maths Thinkers',
  // engine.js: questions
  '<b>Choose all</b> that are correct.': 'မှန်တာ <b>အားလုံးကို ရွေးပါ</b>။',
  'is less than': 'ထက် ငယ်သည်',
  'is equal to': 'နှင့် ညီသည်',
  'is greater than': 'ထက် ကြီးသည်',
  'Write your working or proof here': 'တွက်နည်း သို့မဟုတ် သက်သေပြချက်ကို ဒီမှာ ရေးပါ',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'ကိုယ့်ရှင်းလင်းချက်ကို ဒီမှာ အရင်ရေးပါ။ ပြီးမှ နမူနာအဖြေကို ဖွင့်ကြည့်ပြီး ပါတဲ့အချက်တွေကို အမှန်ခြစ်ပါ။',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'အဖြေတစ်ခုထက် ပိုရင် အားလုံးရိုက်ပါ၊ ဥပမာ <code>3 or -5</code>။',
  'Type a pair like <code>(2, -1)</code>.': '<code>(2, -1)</code> လို အစုံလိုက် ရိုက်ပါ။',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    '<code>m &lt; 2</code> သို့မဟုတ် <code>-1 &lt;= x &lt; 3</code> လို မညီမျှခြင်းကို ရိုက်ပါ (≤ အတွက် &lt;= သုံးပါ)။',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': '<code>3x - 4</code> သို့မဟုတ် <code>a^2 + 2ab</code> လို ကိန်းတန်းကို ရိုက်ပါ။',
  'Reveal model answer': 'နမူနာအဖြေ ဖွင့်ကြည့်မယ်',
  'Check my answer': 'အဖြေစစ်မယ်',
  'Show me how': 'တွက်နည်းပြပါ',
  '↻ Try it again': '↻ ပြန်ကြိုးစားမယ်',
  'Finish first!': 'အရင် ဖြေပါဦး!',
  'Pick an answer, then press <b>Check</b>.': 'အဖြေတစ်ခု ရွေးပြီး <b>အဖြေစစ်မယ်</b> ကို နှိပ်ပါ။',
  'Fill in every answer first.': 'အဖြေကွက်အားလုံးကို အရင်ဖြည့်ပါ။',
  'Nearly there!': 'နီးစပ်နေပါပြီ!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'အပိုင်းကိန်းရဲ့ တန်ဖိုး မှန်ပါတယ်။ ဒါပေမဲ့ <b>အငယ်ဆုံးပုံစံ</b> မဖြစ်သေးပါ။ ပိုင်းဝေနဲ့ ပိုင်းခြေကို ဘုံဆခွဲကိန်းနဲ့ စားပြီး ပြန်စစ်ပါ။',
  '<b>Hint:</b> {0}': '<b>သဲလွန်စ:</b> {0}',
  'Read the question again carefully.': 'မေးခွန်းကို သေချာ ပြန်ဖတ်ပါ။',
  'Model answer': 'နမူနာအဖြေ',
  '<b>Check your own answer:</b>': '<b>ကိုယ့်အဖြေကို ကိုယ်တိုင် စစ်ပါ:</b>',
  'Hide solution': 'တွက်နည်း ဖျောက်မယ်',
  'Show solution': 'တွက်နည်း ပြပါ',
  "Let's look at it together": 'အတူတူ ကြည့်ကြမယ်',
  "Here's how to do it": 'ဒီလို တွက်ရပါတယ်',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'အဆင့်တွေကို ဖတ်ပြီး <b>ပြန်ကြိုးစားမယ်</b> ကို နှိပ်ပါ။',
  'Worked solution': 'တွက်နည်းအပြည့်အစုံ',
  'Self-check': 'ကိုယ်တိုင်စစ်',
  'Not tried': 'မဖြေရသေး',
  '✓ Self-checked': '✓ ကိုယ်တိုင်စစ်ပြီး',
  '✓ First try!': '✓ ပထမအကြိမ် မှန်!',
  '{0} of {1} questions solved': 'မေးခွန်း {1} ခုမှာ {0} ခု ဖြေနိုင်ပြီ',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.': 'မေးခွန်းတွေ ဖြေနိုင်ရင် ကြယ်ရပါတယ်။ ကိုယ်တိုင် ပထမအကြိမ်မှာ မှန်ရင် အများဆုံး ရပြီး တွက်နည်း ဖွင့်ကြည့်ရုံနဲ့ ကြယ်မရပါ။ ★★★ = 90% နဲ့ အထက်။',
  'Solved': 'ဖြေနိုင်ပြီ',
  'This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.': 'ဒါက ဒီဘရောက်ဇာထဲမှာ သိမ်းထားတဲ့ မှတ်တမ်း ဖြစ်ပါတယ်။ ဒီစက်ကို ကလေးအများ သုံးရင် မှတ်တမ်းတွေ ရောနေပါမယ်။ ဒါကြောင့် ကြယ်တွေကို ကလေးတစ်ယောက်ရဲ့ အရည်အချင်း မှတ်တမ်းအဖြစ် မသုံးပါနဲ့။',
  // store.js: the score line
  '{0} on your own': 'ကိုယ်တိုင် {0} ခု',
  '{0} with help': 'အကူအညီနဲ့ {0} ခု',
  '{0} solution opened': 'တွက်နည်း ဖွင့်ကြည့်ထား {0} ခု',
  '{0} solutions opened': 'တွက်နည်း ဖွင့်ကြည့်ထား {0} ခု',
  '{0} left': 'ကျန် {0} ခု',
  // engine.js: levels, names of the answer boxes for screen readers, tags
  'Warm-up': 'အစပျိုး',
  'Practice': 'လေ့ကျင့်',
  // lesson.js: the strip of section links
  'On this page': 'ဒီစာမျက်နှာမှာ',
  'Example': 'ဥပမာ',
  'Key idea': 'အဓိကအချက်',
  'Question {0}': 'မေးခွန်း {0}',
  'Question {0}, choices': 'မေးခွန်း {0}၊ ရွေးစရာများ',
  'answer': 'အဖြေ',
  'answer {0} of {1}': 'အဖြေ {1} ခုမှာ {0}',
  'in {0}': '{0} ဖြင့်',
  'whole number': 'ကိန်းပြည့်',
  'numerator': 'ပိုင်းဝေ',
  'denominator': 'ပိုင်းခြေ',
  'sign': 'သင်္ကေတ',
  'first sign': 'ပထမ သင်္ကေတ',
  'second sign': 'ဒုတိယ သင်္ကေတ',
  'third sign': 'တတိယ သင်္ကေတ',
  '✓ Solved with help': '✓ အကူအညီနဲ့ ဖြေနိုင်ပြီ',
  'Solution opened': 'တွက်နည်း ဖွင့်ကြည့်ပြီး',
  'Not solved yet': 'မဖြေနိုင်သေး',
  'Check what you typed': 'ရိုက်ထားတာကို ပြန်ကြည့်ပါ',
  'That is the same answer as before': 'ဒါက ခုနက အဖြေအတိုင်းပါပဲ',
  'It has not used up your second try. What would you like to do?': 'ဒုတိယအကြိမ်အဖြစ် မရေတွက်ပါဘူး။ ဘာဆက်လုပ်မလဲ။',
  'Try a different answer': 'အဖြေအသစ် စမ်းမယ်',
  'See the working': 'တွက်နည်း ကြည့်မယ်',
  'Have another go': 'ထပ်ကြိုးစားကြည့်ပါ',
  // marking.js: what is said about a wrong answer. {box} is "အဖြေ 2" or the name of the box
  'Answer {n}': 'အဖြေ {n}',
  '{box} is not right yet.': '{box} မမှန်သေးပါ။',
  '{box} is right.': '{box} မှန်ပါတယ်။',
  '{typed} does not have the right value.': '{typed} ရဲ့ တန်ဖိုး မမှန်သေးပါ။',
  '{box}: {typed} does not have the right value.': '{box}: {typed} ရဲ့ တန်ဖိုး မမှန်သေးပါ။',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': '{box} ရဲ့ တန်ဖိုး မှန်ပါတယ်။ ဒါပေမဲ့ <b>အငယ်ဆုံးပုံစံ</b> မဖြစ်သေးပါ။',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'အပိုင်းကိန်းက အဖြေနဲ့ တန်ဖိုးတူပါတယ်။ ဒါပေမဲ့ မေးခွန်းက တခြားပုံစံနဲ့ ဖြေခိုင်းထားပါတယ်။ မေးခွန်းကို ပြန်ဖတ်ပါ။',
  '{box} is equal to the answer, but the question asks for another form.': '{box} က တန်ဖိုးတူပါတယ်။ ဒါပေမဲ့ မေးခွန်းက တခြားပုံစံနဲ့ ဖြေခိုင်းထားပါတယ်။',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'ကိန်းတန်းက အဖြေနဲ့ တူပါတယ်။ ဒါပေမဲ့ ကွင်းတွေ ကျန်နေပါသေးတယ်။ ကွင်းဖြေပြီး ရှင်းပါ။',
  '{box} is equal to the answer, but it still has brackets.': '{box} က အဖြေနဲ့ တူပါတယ်။ ဒါပေမဲ့ ကွင်းတွေ ကျန်နေပါသေးတယ်။',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': '<b>ယူနစ်</b>ကို ပြန်စစ်ပါ။ ဒီအဖြေရဲ့ ယူနစ်က <b>{unit}</b> ဖြစ်ပါတယ်။',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': '{box} ရဲ့ <b>ယူနစ်</b>ကို ပြန်စစ်ပါ။ ယူနစ်က <b>{unit}</b> ဖြစ်ပါတယ်။',
  'Type just the number here, without a <b>unit</b>.': 'ဒီမှာ <b>ယူနစ်</b> မပါဘဲ ဂဏန်းကိုပဲ ရိုက်ပါ။',
  'Type just the number for {box}, without a <b>unit</b>.': '{box} မှာ <b>ယူနစ်</b> မပါဘဲ ဂဏန်းကိုပဲ ရိုက်ပါ။',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'ပိုင်းခြေက <b>0</b> မဖြစ်နိုင်ပါ။ ဘယ်အရာကိုမှ သုညပိုင်း အညီအမျှ ခွဲလို့ မရပါဘူး။',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: ပိုင်းခြေက <b>0</b> မဖြစ်နိုင်ပါ။ ဘယ်အရာကိုမှ သုညပိုင်း အညီအမျှ ခွဲလို့ မရပါဘူး။',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'ဒီအဖြေကို ဖတ်လို့ မရပါ။ <b>12</b>၊ <b>0.5</b>၊ <b>3/4</b> လို ဂဏန်းကိုပဲ ရိုက်ပါ။',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': '{box} ကို ဖတ်လို့ မရပါ။ <b>12</b>၊ <b>0.5</b>၊ <b>3/4</b> လို ဂဏန်းကိုပဲ ရိုက်ပါ။',
  'I cannot read that answer. Look at the example under the box.': 'ဒီအဖြေကို ဖတ်လို့ မရပါ။ အကွက်အောက်က ဥပမာကို ကြည့်ပါ။',
  'I cannot read {box}. Look at the example under the boxes.': '{box} ကို ဖတ်လို့ မရပါ။ အကွက်အောက်က ဥပမာကို ကြည့်ပါ။',
  'Slide sideways to see the rest': 'ကျန်တာကို ကြည့်ဖို့ ဘေးဘက်ကို ဆွဲပါ',
  'How to type numbers': 'ဂဏန်း ရိုက်နည်း',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'ကိန်းပြည့်ကို ဂဏန်းချည်းပဲ ရိုက်ပါ။ ကိန်းကြီးတွေထဲမှာ မြင်ရတဲ့ ကော်မာ၊ အစက်၊ ကွက်လပ်တွေကို မရိုက်ပါနဲ့။',
  'Accepted': 'လက်ခံတယ်',
  'Not accepted': 'လက်မခံပါ',
  'Whole number': 'ကိန်းပြည့်',
  'Decimal': 'ဒသမကိန်း',
  'Fraction': 'အပိုင်းကိန်း',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'ဒသမကိန်းမှာ အစက်ရော ကော်မာရော သုံးနိုင်ပါတယ်။ <b>0.5</b> နဲ့ <b>0,5</b> က အတူတူပါပဲ။',
  'A fraction must be in its simplest form.': 'အပိုင်းကိန်းက အငယ်ဆုံးပုံစံ ဖြစ်ရပါမယ်။',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'ဂဏန်း ရိုက်ထားပုံကို ပြန်စစ်ပါ။ <b>20000</b> လို့ ရိုက်ပါ။ <b>20,000</b>၊ <b>20.000</b>၊ <b>20 000</b> လို့ မရိုက်ပါနဲ့။',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': '{box} ရဲ့ ရိုက်ထားပုံကို ပြန်စစ်ပါ။ <b>20000</b> လို့ ရိုက်ပါ။ <b>20,000</b>၊ <b>20.000</b>၊ <b>20 000</b> လို့ မရိုက်ပါနဲ့။',
  // units.js: names of units
  'kyats': 'ကျပ်',
  'viss': 'ပိဿာ',
  'ticals': 'ကျပ်သား',
  'pyi': 'ပြည်',
  'tins': 'တင်း',
  'litres': 'လီတာ',
  'degrees': 'ဒီဂရီ',
  'seconds': 'စက္ကန့်',
  'minutes': 'မိနစ်',
  'hours': 'နာရီ',
  'days': 'ရက်',
  'weeks': 'ပတ်',
  'months': 'လ',
  'years': 'နှစ်',
  // engine.js: thinking-skill labels
  'Spot the error': 'အမှားရှာ',
  'Explain your thinking': 'အတွေးကို ရှင်းပြ',
  'Compare methods': 'နည်းလမ်းများ နှိုင်းယှဉ်',
  'Read the data': 'အချက်အလက် ဖတ်',
  'Work it out together': 'အတူတူ တွက်',
  'Around the world': 'ကမ္ဘာတစ်ဝန်း',
  'Invent your own': 'ကိုယ်တိုင် တီထွင်',
  'Does it make sense?': 'ယုတ္တိရှိရဲ့လား',
  // explorer.js
  'Explore': 'လေ့လာ',
  'Play with it': 'စမ်းကြည့်ပါ',
  'Both {0}': 'နှစ်ခုလုံး {0}',
  'School': 'ကျောင်း',
  'Graph': 'ဂရပ်',
  'Track': 'လမ်းကြောင်း',
  'Progress bar': 'တိုးတက်မှုတန်း',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isMy
  ? ['တော်လိုက်တာ!', 'မှန်ပါတယ်!', 'စဉ်းစားတာ ကောင်းလိုက်တာ!', 'အရမ်းကောင်းတယ်! မှန်ပါတယ်!', 'ထက်မြက်လိုက်တာ!', 'မှန်ပါတယ်၊ ကောင်းကောင်း လုပ်နိုင်တယ်!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Super! You got it!', 'Brilliant!', 'Correct, great work!', 'Great job! Correct!'];
export const TRY = isMy
  ? ['မမှန်သေးပါဘူး…', 'နီးစပ်နေပြီ! ထပ်ကြိုးစားကြည့်ပါ။', 'အင်း၊ ပြန်စစ်ကြည့်ပါဦး။', 'ကြိုးစားတာ ကောင်းပါတယ်! သဲလွန်စကို ကြည့်ပါ။']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
