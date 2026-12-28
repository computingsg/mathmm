import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change every one at once (AUTHORING.md, "Marking and saved progress").
import { renderQuestion } from './engine.js?v=mm9';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=mm9';
import { sectionNav, clearSectionNav } from './lesson.js?v=mm9';
import { t as tr, isMy, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=mm9';
import { myanmarDigitsOn, setMyanmarDigits } from './digits.js';
import * as A from './art.js';
import { parasol, tray } from './lacquer.js';
import { mountNumberNote } from './numbers.js?v=mm9';
import { mountWide } from './wide.js?v=mm11';

const main = document.getElementById('main');
mountWide(main, tr);
const SITE = 'MM Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), note: tr('first year of middle school'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Burmese titles and blurbs, before anything copies them
if (isMy) (await import('./labels.js')).startLabels(); // Burmese words inside the drawings
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('MM Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isMy ? 'ဘာသာစကား / Language' : 'Language / ဘာသာစကား');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['my', 'မြန်မာ', 'မြန်မာဘာသာ (Burmese)', 'my']].map(([code, short, name, lang]) => {
    const on = (code === 'my') === isMy;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  // Digit switch: the button shows the digits it changes to.
  const dig = document.createElement('button');
  dig.type = 'button';
  dig.className = 'digit-toggle';
  dig.dataset.keepDigits = '';
  const label = () => {
    dig.textContent = myanmarDigitsOn() ? '123' : '၁၂၃';
    dig.title = myanmarDigitsOn() ? tr('Show digits as 1, 2, 3') : tr('Show digits in Burmese');
    dig.setAttribute('aria-label', dig.title);
  };
  label();
  dig.addEventListener('click', () => { setMyanmarDigits(!myanmarDigitsOn()); label(); });
  nav.append(dig);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Myanmar pupils from Grade 1 to Grade 6. Questions and stories are set in Myanmar. Scene illustrations are AI-generated; Shwe Zee and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://github.com/computingsg/mathsg" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Burmese).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|သင်္ချာပုံပြင်|ဘဝထဲက သင်္ချာ): ?/, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// One painted parasol per grade.
const PARASOLS = {
  p1: { c1: '#b8321f', c2: '#d2553c' }, p2: { c1: '#946008', c2: '#dca03a' }, p3: { c1: '#3f7a45', c2: '#63985a' },
  p4: { c1: '#2c638f', c2: '#4b86b3' }, p5: { c1: '#6d3570', c2: '#91568f' }, p6: { c1: '#166660', c2: '#3b8b83' },
};
// The pages on everyday life in Myanmar, shown together on the home page.
const AROUND = ['p1L5', 'p1L6', 'p2L6', 'p2L7', 'p3L5', 'p3L6', 'L3', 'L4', 'p5L4', 'p5L5', 'p6L5', 'p6L6'];

// The all-levels index: pick any level and any topic to start from.
function renderIndex() {
  document.title = tr('MM Maths Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="home-hero">
    <div class="scene"><img src="img/home.webp" width="1200" height="675" alt="${tr('Nang Kham, Min Thu, Saw Htoo and Thiri sit in a long wooden boat on Inle Lake at sunrise, with stilt houses, floating gardens and blue hills behind')}">
      <div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Shwe Zee the golden owl'))}</div></div>
    <div class="panel">
      <div><h1>${tr('Choose where to ')}<span>${tr('start.')}</span></h1>
        <p>${tr('Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Myanmar. Open a parasol for a whole grade, or jump straight to any topic here.')}</p>
        ${btnAdults()}</div>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}${L.note ? ` (${L.note})` : ''}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn coral" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <div class="h-line"><h2>${tr('Six grades, six parasols')}</h2></div>
  <div class="parasols">${ready.map(({ L, topics }, i) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<a href="${L.home}">${parasol({ ...PARASOLS[L.key], label: i + 1 })}<b>${L.label}</b>${L.note ? `<em>${L.note}</em>` : ''}<span>${tr('{0} pages', topics.length)} · ${stars}/${topics.length * 3} ★</span></a>`; }).join('')}</div>
  <div class="h-line"><h2>${tr('Maths around Myanmar')}</h2></div>
  <p class="lead-in">${tr('Markets that move from town to town, rice measured in milk tins, a parasol with sixteen ribs. These pages start from everyday life and find the maths in it.')}</p>
  <div class="around">${AROUND.map(id => allTopics.find(t => t.id === id)).filter(t => t && TOPICS[t.id]).map(t => `<a href="#/t/${t.id}" style="--lv:${PARASOLS[t.level].c1}">${TOPICS[t.id].img ? `<img src="${TOPICS[t.id].img.src}" alt="" width="1200" height="675" loading="lazy" decoding="async">` : ''}<div><small>${LEVELS[t.level].label}</small><h3>${bareTitle(t.title)}</h3></div></a>`).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: an AI scene of the four pupils in a Myanmar place (Shwe Zee, the SVG mascot, is floated on top).
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Shwe Zee!'], p: 'Grade 1 is here! Shwe Zee the golden owl brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Myanmar.',
    img: { src: 'img/p1/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri sit on low stools at a tea shop, counting steamed buns on a tray' } },
  p2: { h: ["Let's think with ", 'Shwe Zee!'], p: 'Grade 2 is here! Shwe Zee the golden owl brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Myanmar.',
    img: { src: 'img/p2/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri sort fruit into baskets at a busy open-air market' } },
  p3: { h: ['Puzzle time with ', 'Shwe Zee!'], p: 'Grade 3 is here! Shwe Zee the golden owl brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Myanmar.',
    img: { src: 'img/p3/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri ride bicycles along a sandy path between toddy palms and old brick temples in Bagan' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Shwe Zee the golden owl and friends for Grade 4 puzzles set around Myanmar: the market stall, the train ride, the boats on Inle Lake and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri study a map in a wooden boat among the floating gardens of Inle Lake' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Grade 5 is here! Shwe Zee the golden owl is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Myanmar.',
    img: { src: 'img/p5/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri watch parasol makers paint flowers in a workshop in Pathein' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here, the first year of middle school! Shwe Zee the golden owl brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Myanmar.',
    img: { src: 'img/p6/hero.webp', h: 675, alt: 'Min Thu, Nang Kham, Saw Htoo and Thiri walk across a long wooden bridge at sunset, carrying notebooks' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const owl = `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Shwe Zee the golden owl'))}</div>`;
  const art = H.img
    ? `<div class="hero-art hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">${owl}</div>`
    : `<div class="hero-art">${artLabel(A.heroScene())}</div>`;
  const hero = `
  <section class="hero hero-${L.key}">
    <div>
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${btnAdults('margin-left:6px')}
    </div>
    ${art}
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="--uc:${u.color}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : t.art ? '' : ' plain'}">${t.img ? pic(t.img) : t.art ? t.art() : tray(u.icon, u.color)}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🔍</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story${t.explore.img || t.explore.art ? '' : ' solo'}">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      ${t.explore.img || t.explore.art ? `<div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art()}</div>` : ''}
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="background:var(--grape-l)">💡</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#a92c1d', '#2f6b4f', '#7a3f7d', '#a8690c'][j % 4]; return `<div class="key" style="border-color:${c};background:${c}10"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status)); // does this question still need an answer?
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · MM Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--sun);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Shwe Zee the golden owl'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Burmese versions) ----------
const ORIGINAL = 'https://github.com/computingsg/mathsg';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const REPO = 'https://github.com/computingsg/mathmm';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>MM Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Grade 1</b> to <b>Grade 6</b> in Myanmar. It opens in English, and every page has a <b>Burmese</b> version: press <b>မြန်မာ</b> at the top. The questions come from everyday life: the tea shop, the five-day market, rice measured in tins, viss and ticals on the scales, the lacquer workshops of Bagan, the parasols of Pathein and the boats of Inle Lake. Pupils meet Shwe Zee the golden owl and four friends: Min Thu from Yangon, Nang Kham from Nyaungshwe, Saw Htoo from Hpa-An and Thiri from Bagan.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Which grade is which</h3>
  <p>Primary school in Myanmar is kindergarten and Grades 1 to 5, so <b>Grade 6 here is the first year of middle school</b>. The pages are problem solving to go alongside school lessons. They have <b>not been matched topic by topic to the national curriculum</b>, and some go beyond it on purpose, for example magic squares, negative numbers and the pigeonhole principle. Choose the pages that suit your child, whatever the grade on the label. Each one ends with notes on what it builds, common mistakes and a tip.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>), typed with ordinary digits or Burmese digits (<code>၁၂၃</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). To see every number on the page in Burmese digits, press <b data-keep-digits>၁၂၃</b> at the top. Fractions must be in their <b>simplest form</b>: an equal fraction such as <code>10/24</code> gets a gentle nudge to simplify. You can leave the unit out. If your child types one, in English or Burmese, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres.</p>
  <h3>Prices and measures</h3>
  <p>Prices are in kyats and are made up to give good sums; they are not today's market prices. The traditional measures are real: 1 viss is 100 ticals, or about 1.63 kg, and 1 tin of rice is 16 pyi.</p>
  <h3>Credits and licence</h3>
  <p>MM Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site, and rewritten for Myanmar. Each grade's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Shwe Zee and the maths diagrams are hand-coded drawings. <b>The Burmese translation was made by machine and has not yet been checked by a Myanmar teacher</b>, so corrections are very welcome. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Tell us on the <a href="${REPO}/issues" rel="noopener">GitHub project page</a>.</p>
`;
// ABOUT_MY: the Burmese version of ABOUT_EN (same links and markup).
const ABOUT_MY = `
  <h1>မိဘနှင့် ဆရာများအတွက်</h1>
  <p><b>MM Maths Thinkers</b> သည် မြန်မာနိုင်ငံရှိ <b>ပထမတန်း</b>မှ <b>ဆဋ္ဌမတန်း</b>အထိ ကျောင်းသားများအတွက် သင်္ချာအတွေးအခေါ်ကို အခမဲ့ လေ့ကျင့်နိုင်သော ဝက်ဘ်ဆိုက် ဖြစ်ပါသည်။ အင်္ဂလိပ်ဘာသာဖြင့် စဖွင့်ပြီး စာမျက်နှာတိုင်းတွင် <b>မြန်မာဘာသာ</b> ပါရှိပါသည်။ အပေါ်ဘက်ရှိ <b>မြန်မာ</b> ကို နှိပ်ပါ။ မေးခွန်းများကို နေ့စဉ်ဘဝမှ ယူထားပါသည်။ လက်ဖက်ရည်ဆိုင်၊ ငါးရက်တစ်ဈေး၊ နို့ဆီဘူးဖြင့် ခြင်သော ဆန်၊ ချိန်ခွင်ပေါ်က ပိဿာနှင့် ကျပ်သား၊ ပုဂံ ယွန်းထည်လုပ်ငန်း၊ ပုသိမ်ထီးနှင့် အင်းလေးကန်က လှေများ ပါဝင်ပါသည်။ ကလေးများသည် ရွှေဇီးကွက်လေး ရွှေဇီးနှင့် သူငယ်ချင်းလေးဦးဖြစ်သော ရန်ကုန်က မင်းသူ၊ ညောင်ရွှေက နန်းခမ်း၊ ဘားအံက စောထူးနှင့် ပုဂံက သီရိတို့ကို တွေ့ဆုံရပါမည်။</p>
  <h3>အသုံးပြုပုံ</h3>
  <ul>
    <li><b>လေ့လာကြည့်ကြမယ်</b>: ဥပမာပုစ္ဆာတိုတစ်ခုကို တစ်ဆင့်ချင်း ဖော်ပြသဖြင့် ကလေးများသည် နောက်တစ်ဆင့်ကို မမြင်မီ စဉ်းစားနိုင်ပါသည်။</li>
    <li><b>မှတ်ထားပါ</b>: အဓိကအချက်များကို ဝါကျအနည်းငယ်ဖြင့် ဖော်ပြထားပါသည်။</li>
    <li><b>လေ့ကျင့်ကြမယ်</b>: မေးခွန်းများကို "အစပျိုး"၊ "လေ့ကျင့်"၊ "စိန်ခေါ်ပုစ္ဆာ" ဟူ၍ အဆင့်ခွဲထားပါသည်။ ပထမအကြိမ် မှားလျှင် <i>သဲလွန်စ</i> ပေးပြီး ဒုတိယအကြိမ် အဖြေအသစ်ဖြင့် ထပ်မှားလျှင် <i>တွက်နည်းအပြည့်အစုံ</i> ကို ပြပါသည်။ ထို့နောက် ပြန်ကြိုးစားနိုင်ပါသည်။ "တွက်နည်းပြပါ" ကိုလည်း အချိန်မရွေး နှိပ်နိုင်ပါသည်။</li>
    <li><b>ကြယ်များ</b>: ခေါင်းစဉ်တစ်ခုချင်းအလိုက် ဖြေနိုင်သော မေးခွန်းများအတွက် ရရှိပါသည် (90% နှင့်အထက် ရလျှင် ★★★၊ ပထမအကြိမ် မှန်သော အဖြေက အမှတ်အများဆုံး ရပါသည်)။ တွက်နည်းကို ဖွင့်ကြည့်ရုံဖြင့် ကြယ်မရပါ။ သဲလွန်စ သို့မဟုတ် တွက်နည်းကို ကြည့်ပြီးမှ ဖြေနိုင်သော မေးခွန်းကို "အကူအညီဖြင့်" ဟု သီးခြား ရေတွက်ပါသည်။ ကြယ်များသည် အားပေးရန်သာ ဖြစ်ပြီး အကဲဖြတ်ချက် မဟုတ်ပါ။ နားလည်မှုကို စစ်လိုလျှင် အဖြေကို ရှင်းပြခိုင်းပါ၊ သို့မဟုတ် ဂဏန်းအသစ်ဖြင့် အလားတူ မေးခွန်းတစ်ခု ဖြေခိုင်းပါ။ မှတ်တမ်းကို ဤဘရောက်ဇာထဲတွင်သာ သိမ်းထားပြီး မည်သည့်နေရာသို့မျှ မပို့ပါ။ စက်တစ်လုံးကို ကလေးအများ သုံးလျှင် မှတ်တမ်းတစ်ခုတည်းကို မျှသုံးရပါသည်။</li>
  </ul>
  <h3>မည်သည့်အတန်းအတွက်လဲ</h3>
  <p>မြန်မာနိုင်ငံ၏ မူလတန်းတွင် သူငယ်တန်းနှင့် ပထမတန်းမှ ပဉ္စမတန်းအထိ ပါဝင်သဖြင့် <b>ဤနေရာရှိ ဆဋ္ဌမတန်းသည် အလယ်တန်း၏ ပထမနှစ် ဖြစ်ပါသည်</b>။ စာမျက်နှာများသည် ကျောင်းသင်ခန်းစာနှင့် တွဲဖက်လေ့ကျင့်ရန် ပုစ္ဆာဖြေရှင်းခြင်းများ ဖြစ်ပါသည်။ <b>နိုင်ငံတော်သင်ရိုးနှင့် ခေါင်းစဉ်တစ်ခုချင်း တိုက်ဆိုင်ထားခြင်း မရှိသေးပါ</b>။ မှော်စတုရန်း၊ အနုတ်ကိန်း၊ ခိုအိမ်နိယာမကဲ့သို့ သင်ရိုးထက် ပိုသော အကြောင်းအရာအချို့ကိုလည်း ရည်ရွယ်၍ ထည့်ထားပါသည်။ ဖော်ပြထားသော အတန်းကို မကြည့်ဘဲ သင့်ကလေးနှင့် ကိုက်ညီသော စာမျက်နှာကို ရွေးပါ။ စာမျက်နှာတိုင်း၏ အဆုံးတွင် လေ့ကျင့်ပေးသည့်အရာ၊ မှားတတ်သည့်အချက်များနှင့် အကြံပြုချက် ပါရှိပါသည်။</p>
  <h3>အဖြေရိုက်ထည့်ခြင်း</h3>
  <p>အဖြေကွက်တွင် ကိန်းပြည့်၊ ဒသမကိန်း (<code>0.625</code>)၊ အပိုင်းကိန်း (<code>7/4</code>)၊ ကိန်းရော (<code>1 3/4</code>) နှင့် အနုတ်ကိန်း (<code>-5</code>) တို့ကို ထည့်နိုင်ပါသည်။ သာမန်ဂဏန်းဖြင့်ဖြစ်စေ မြန်မာဂဏန်း (<code>၁၂၃</code>) ဖြင့်ဖြစ်စေ ရိုက်နိုင်ပါသည်။ ကိန်းပြည့်ကို ဂဏန်းချည်းသာ ရိုက်ရပါမည်။ <code>20000</code> ဟု ရိုက်ပါ။ <code>20,000</code>၊ <code>20.000</code>၊ <code>20 000</code> ဟု မရိုက်ပါနှင့်။ ဒသမကိန်းတွင် အစက် သို့မဟုတ် ကော်မာ သုံးနိုင်ပါသည် (<code>0.5</code> သို့မဟုတ် <code>0,5</code>)။ စာမျက်နှာရှိ ဂဏန်းအားလုံးကို မြန်မာဂဏန်းဖြင့် ကြည့်လိုလျှင် အပေါ်ဘက်ရှိ <b data-keep-digits>၁၂၃</b> ကို နှိပ်ပါ။ အပိုင်းကိန်းကို <b>အငယ်ဆုံးပုံစံ</b>ဖြင့် ဖြေရပါမည်။ <code>10/24</code> ကဲ့သို့ တန်ဖိုးတူသော အပိုင်းကိန်းကို ထည့်လျှင် ချုံ့ရန် သတိပေးပါမည်။ ယူနစ်ကို မရေးဘဲ ထားနိုင်ပါသည်။ ကလေးက အင်္ဂလိပ်လိုဖြစ်စေ မြန်မာလိုဖြစ်စေ ယူနစ် ရေးလျှင် မေးခွန်းက တောင်းသော ယူနစ် ဖြစ်ရပါမည်။ ထို့ကြောင့် စင်တီမီတာဖြင့် ဖြေရမည့် အလျားအတွက် <code>80 kg</code> ကို လက်မခံပါ။</p>
  <h3>ဈေးနှုန်းနှင့် အတိုင်းအတာများ</h3>
  <p>ဈေးနှုန်းများကို ကျပ်ဖြင့် ဖော်ပြထားပြီး တွက်ရလွယ်ရန် စိတ်ကူးဖြင့် သတ်မှတ်ထားခြင်း ဖြစ်ပါသည်။ လက်ရှိ ပေါက်ဈေး မဟုတ်ပါ။ ရိုးရာအတိုင်းအတာများမှာ အမှန်ဖြစ်ပါသည်။ 1 ပိဿာသည် 100 ကျပ်သား (1.63 ကီလိုဂရမ်ခန့်) ဖြစ်ပြီး ဆန် 1 တင်းသည် 16 ပြည် ဖြစ်ပါသည်။</p>
  <h3>ကျေးဇူးတင်လွှာနှင့် လိုင်စင်</h3>
  <p>MM Maths Thinkers ကို ComputingSG ၏ စင်ကာပူဝက်ဘ်ဆိုက် <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> မှ ယူ၍ မြန်မာနိုင်ငံအတွက် ပြန်လည်ရေးသားထားပါသည်။ အတန်းတစ်ခုချင်း၏ ခေါင်းစဉ်အစီအစဉ်သည် သင်္ချာအတွေးအခေါ် လေ့ကျင့်ခန်းစာအုပ်တစ်အုပ်၏ မာတိကာကို လိုက်ထားပြီး ထိုစာအုပ်များမှ စာသား သို့မဟုတ် ပုံများကို ပြန်လည်ကူးယူထားခြင်း မရှိပါ။ <b>မြင်ကွင်းပုံများကို AI ဖြင့် ဖန်တီးထားပါသည်</b>။ ရွှေဇီးနှင့် သင်္ချာပုံများကိုမူ လက်ဖြင့် ရေးဆွဲထားပါသည်။ <b>မြန်မာဘာသာပြန်ကို စက်ဖြင့် ပြုလုပ်ထားပြီး မြန်မာဆရာတစ်ဦးက မစစ်ဆေးရသေးပါ</b>။ ထို့ကြောင့် ပြင်ဆင်ချက်များကို အထူး ကြိုဆိုပါသည်။ အကြောင်းအရာနှင့် ပုံများကို <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a> ဖြင့် မျှဝေထားပြီး ကုဒ်မှာ MIT လိုင်စင် ဖြစ်ပါသည်။</p>
  <p class="note">အမှားတွေ့ပါသလား၊ အကြံဉာဏ် ရှိပါသလား။ <a href="${REPO}/issues" rel="noopener">GitHub စာမျက်နှာ</a>တွင် ပြောပြပါ။</p>
`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · MM Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isMy ? 'my' : 'en'}">${isMy ? ABOUT_MY : ABOUT_EN}</div>`;
}

route();
