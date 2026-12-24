# MM Maths Thinkers

Free, interactive maths-thinking practice for pupils in Myanmar, Grade 1 to Grade 6. It opens in English and has a full **Burmese** (မြန်မာ) version of every page.

- **Let's Explore**: a story that builds one idea, a step at a time
- **Remember**: the key ideas on four cards
- **Practise**: questions marked Warm-up, Practice or Challenge, with instant checking, a hint after a first wrong try and a worked solution after a second
- **Stars** for each page, kept only in the child's own browser

It is a plain static site. There is nothing to install or build: serve the folder (`python3 -m http.server`) and open it.

## Maths around Myanmar
Twelve pages start from everyday life: stools at a tea shop, bus numbers in Burmese digits, the eight animals of the seven days, a morning's orders, the five-day market, a bag of weaving thread, viss and ticals, the rains in Yangon and Mandalay, a Pathein parasol, the Yangon circular train, running a tea shop, and rice by the milk tin. The other pages are set in Myanmar too, with Shwe Zee the golden owl and four friends: Min Thu, Nang Kham, Saw Htoo and Thiri.

## Good to know
- **Grades.** Primary school in Myanmar is Kindergarten and Grades 1 to 5. The Grade 6 pages are for the first year of middle school.
- **Curriculum.** The pages are practice in thinking and problem solving. They have not been matched page by page to the national textbooks, and some go beyond the grade; the notes for adults say so.
- **Burmese.** The translation was made by machine and has not yet been checked by a Myanmar teacher. Corrections are welcome as an issue or a pull request.
- **Digits.** The ၁၂၃ button shows every number in Burmese digits. Children can type either kind.
- **Pictures.** The scenes are AI-generated. Shwe Zee and all maths diagrams are drawn in code to match the numbers.

## For contributors
[AUTHORING.md](AUTHORING.md) explains how a page is built and checked. [LOCALISE.md](LOCALISE.md) holds the choices made for Myanmar and the Burmese word list.

```
node tests.mjs                 # every answer key, marked by the site itself
node tools/i18n/build.mjs      # build the Burmese
node tools/i18n/test.mjs       # check the Burmese
node tools/i18n/labels.mjs     # check the labels in the drawings
python3 tools/verify/life.py   # recompute answers (one script per unit)
```

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG, by way of its Malaysian and Cambodian editions. Questions and stories are original. The order of topics follows a maths-thinking workbook; none of its text or pictures are used.
