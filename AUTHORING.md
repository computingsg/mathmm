# Authoring guide: MM Maths Thinkers

How to add or change a page on this site. `LOCALISE.md` holds the Myanmar side (cast, places, kyat, what to leave out, Burmese word list); read both first. `js/content/unit1.js` is a good page to copy from.

## 1. The rules that matter most
- **Local life is the subject of the maths.** A five-day market is a page about cycles of five; a parasol is a page about angles. Changing only names and food in a general question is not enough.
- **Original questions only.** The order of topics follows a published workbook. Never copy or translate its text, numbers, stories or pictures.
- **Honest about the curriculum.** The site makes no claim to match the national curriculum page by page. Primary school in Myanmar is Kindergarten and Grades 1 to 5, so Grade 6 is labelled as the first year of middle school. `adult` notes say when a page goes beyond the grade.
- **Every answer is recomputed** by a script in `tools/verify/`, and every puzzle has exactly one answer.

## 2. Files
| What | Where |
|---|---|
| Pages | `js/content/pN/unitM.js`; Grade 4 is `js/content/unitM.js` |
| Pages on life in Myanmar | `js/content/pN/life.js`, Grade 4 `js/content/life.js`; drawings in `js/content/life-draw.js` |
| Course map | `catalog.js` beside the units; each new page also goes in `index.js` |
| Site shell, home page | `js/app.js`; its Burmese in `js/i18n.js` |
| Owl, children, shared drawings | `js/art.js`; parasols and trays in `js/lacquer.js` |
| Burmese | `i18n/my/*.json`, built into `js/i18n/my/` |
| Labels inside drawings | `i18n/my/labels/*.json`, built into `js/i18n/labels.js` |
| Pictures | `img/pN/` |

Page ids carry the grade (`p1t01`, `p6L5`), except in Grade 4 (`t01`, `L3`). Stars are stored by id, so never rename one.

## 3. A page
```js
const L5 = {
  id: 'p1L5',
  title: 'Maths in Life: Stools at the Tea Shop',
  intro: '…',                       // one or two inviting sentences
  skills: ['…', '…', '…'],
  img: { src: 'img/p1/l5.webp', alt: '…' },   // without it, a lacquer tray is drawn
  explore: {
    setup: '…',
    art: () => svg(...),            // the maths drawing
    steps: [{ who: 'weiming', mood: 'think', text: '…' }],   // 4 to 7 steps
  },
  keys: [{ title: '…', text: '…' }],     // four cards
  practice: [ /* 7 to 9 questions */ ],
  adult: '…',                       // for parents and teachers
};
```
`who` is one of `leo` (Shwe Zee, the golden owl), `weiming` (Min Thu), `aisyah` (Nang Kham), `arjun` (Saw Htoo) and `chloe` (Thiri). The old names stay in the code so that shared tools keep working.

## 4. Questions
Each has `id`, `level` (1 to 3), `prompt`, `hint`, `solution`, and optionally `art` (a string) and `think`.
- `mcq`: `options`, and `answer` as an index, or a list of indexes for "choose all". Wrong options should be real mistakes a child makes.
- `compare`: `pairs: [[left, right, '<' | '=' | '>'], …]`
- `blanks`: a `template` with `{0}`, `{f:0,1}` for a fraction or `{m:0,1,2}` for a mixed number, and `blanks: [{ answer }]`. Fractions must be stored in simplest form. Add `signed: true` when the answer can be negative.
- `proof`: a self-check with a `checklist` of three points.

Text may use `[[f:3/4]]`, `[[m:2 1/3]]`, `[[r:0.1(6)]]`, `**bold**` and simple HTML. Children may type Burmese or Western digits. "2,5" is read as two and a half, never as 25.

`think` shows a small chip: `error`, `explain`, `compare`, `data`, `team`, `world`, `create` or `check`. Use it only where the task really asks for that thinking.

## 5. Teaching
- The story builds the idea: a problem, a first try, the insight, a method, a check.
- About three easy, three medium and two or three hard questions.
- A hint nudges and does not give the answer. A solution is short steps and ends with the answer in bold.
- Grade 1 stays within 100 with very short sentences; Grade 2 within 1,000; Grade 3 is for pupils of about 8 or 9.
- British spelling, metric units, and whole kyat only.
- The children show good values by what they do. No closing moral.

## 6. The look
Cinnabar red, black, warm gold and cream, after Bagan lacquer; round parasol shapes; an incised pattern as a thin band. Each grade has its own parasol colour (`PARASOLS` in `js/app.js`). Headings are in Philosopher, English text in Cabin, Burmese in Padauk and Noto Sans Myanmar. Keep it unlike the other country sites.

Maths drawings are SVG with exact proportions. Write their labels in English and add the Burmese in `i18n/my/labels/`. A label that comes out wider is made smaller to fit; put `data-roomy` on a drawing with space to spare to keep one size.

## 7. Pictures
Pictures are made with Canva's image generator, always with the home picture (media `MAHedOGhDz4`) as the style reference:

> Same art style as the reference picture (Burmese lacquerware and parasol painting, crisp dark-brown outlines, flat vivid colours), plain light sky without ornamental clouds. Scene: … No text, letters, numbers, signs, flags or border.

- Describe the children by their clothes: Min Thu, cream shirt and blue checked longyi; Nang Kham, hair bun with a white flower, pink blouse, purple striped longyi; Saw Htoo, red woven tunic; Thiri, long black hair, yellow blouse, red longyi.
- Look at each picture at full size: faces, hands, stray writing, and the number of any objects the page counts. An answer must never depend on a picture.
- Save as WebP, 1200 × 675, quality 84. The `alt` text says what the picture really shows, and needs Burmese too (`<id>|img.alt`).

## 8. Burmese
1. `node tools/i18n/extract.mjs js/content/p1/unit1.js` prints the English strings.
2. Put the Burmese in `i18n/my/p1-unit1.json` under the same keys, keeping placeholders, tags and numbers.
3. `node tools/i18n/build.mjs`, then `node tools/i18n/test.mjs`. For drawing labels, `node tools/i18n/labels.mjs`.

Each entry remembers the English it was made from. When the English changes, the page shows English until the Burmese is updated. The Burmese was made by machine and has not been checked by a Myanmar teacher; corrections are very welcome.

## 9. Before you publish
- `node tests.mjs` checks every answer key against the site's own marking.
- Run the scripts in `tools/verify/` for the units you changed.
- Look at the page in both languages, at 1200 and 390 pixels wide.
- After a change to CSS or shared JavaScript, raise `?v=` in `index.html`. Put a new shared helper in a new file, because an old cached file would lack it and break the page.
- **After adding, moving or renaming a topic, a question id or a topic picture:** run `node tools/summary.mjs`. The site first loads only `js/content/summary.js` (topic ids, question ids, pictures) and fetches a topic's own unit file when a pupil opens it (`js/content/load.js`). `tests.mjs` fails while the summary is out of date. The local words are built the same way, one file per topic, in `js/i18n/my/topics/`.

## Marking and saved progress (December 2026)

Ported from mathsg, where the shared version began.
- **Where:** `js/marking.js` decides what is wrong with an answer and holds every feedback sentence in English (`SAY`). The Burmese is in `js/i18n.js`. `js/units.js` holds the units and Burmese counting words. `js/store.js` holds what counts as solved alone, solved with help, or solution opened. `js/engine.js` only draws the question.
- **Units:** the engine reads the unit from the text beside the box, in the language shown: `{0} cm`, `{0} kyats`, `{0} ကျပ်ပါ`. A bare number or that unit (English or Burmese) is accepted, any other unit is not. If the unit is not printed beside the box, set `unit: 'years'` on the blank, using a key of `UNITS`. Set `unit: ''` where the word beside the box only looks like a unit (ပတ် for turns). `node tests.mjs` checks that both languages give each box the same unit.
- **Labels:** a screen reader hears the question number, the blank's `label` (or the words before the box) and the unit.
- **Tries:** only a wrong value uses up a try. An equal but unsimplified fraction, another unit, a zero denominator or an unreadable answer gets its own message.
- **After changing any of `app.js`, `engine.js`, `store.js`, `marking.js`, `units.js`, `explorer.js` or `i18n.js`:** change every `?v=` at once (`grep -rn "?v=" js index.html`), or returning visitors may get a mix of old and new files. Never import a new name from an old file that has no `?v=`: put it in a new file.

## Lesson pages on phones and for screen readers (December 2026)

- **Section links:** `js/lesson.js` draws the strip that stays in view (example, key idea, current question). They are buttons, not `#` links, because the router uses the part after `#`.
- **Graphs:** `rainGraph` and `pictograph` in `js/content/life-draw.js` add "Read this graph as a table" (`js/datatable.js`). Put in it only what the graph shows, never the answer. Its words are diagram labels, so add the Burmese to `i18n/my/labels/life.json`.
- **Picture descriptions:** say what is drawn, with its numbers, and leave the reasoning to the pupil.
- **Narrow phones:** check 320, 360 and 390 px in both languages. Nothing should be wider than the screen.
