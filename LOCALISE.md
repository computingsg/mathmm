# Localising MM Maths Thinkers (Myanmar, Grade 1 to 6)

This repo grew from `computingsg/mathkh` (Cambodia), itself from `computingsg/mathmy` (Malaysia) and `computingsg/mathsg`
(Singapore). It is a **Myanmar** site: English first, with a full **Burmese** (မြန်မာဘာသာ) toggle. A script has already
swapped the main names, most place names and `riel` → `kyats`. That is only the first pass. What is left is the real
work: **make life in Myanmar the subject of the maths, not a coat of paint.** Read `AUTHORING.md` for how a topic object is built.

School facts: kindergarten (KG), then **primary = Grades 1 to 5**, then middle school = Grades 6 to 9. So **Grade 6 is the
first year of middle school**; never call it primary. The school year runs from June to March. Pupils wear a white top and
a green longyi (or green skirt/shorts), and carry a woven Shan shoulder bag and a stacked tiffin carrier for lunch.

## 1. The cast (keep the code keys)
| code key | name (Burmese) | who they are |
|---|---|---|
| `leo` | **Shwe Zee** (ရွှေဇီး) | the mascot: a little golden owl, like the lucky papier-mâché owls kept in many homes. Say "he". He explains; he never needs elephant or tiger jokes. |
| `weiming` | **Min Thu** (မင်းသူ) | Bamar boy from Yangon. His aunt runs a tea shop. |
| `aisyah` | **Nang Kham** (နန်းခမ်း) | Shan girl from Nyaungshwe by Inle Lake. |
| `arjun` | **Saw Htoo** (စောထူး) | Kayin (Karen) boy from Hpa-An. |
| `chloe` | **Thiri** (သီရိ) | Bamar girl from Bagan. Her family makes lacquerware. |

Always use the full name (Myanmar names have no surname to drop): "Min Thu", never "Min" or "Thu".

Other people already placed by the script: Su Su, Zaw Zaw, Aung Aung, Hla Hla, Khin Khin, Kyaw Kyaw, Tun Tun, Thida, Nilar
(Bamar); Mi Cho (Mon girl, Mawlamyine); Lian (Chin boy, Hakha); Sai Lin (Shan boy, Taunggyi); Khun Aung (Pa-O boy); Ja Seng
(Kachin girl, Myitkyina); Khine (Rakhine girl); Eh Wah (Kayin); Mariam and Musa (Muslim sister and brother, Yangon);
U Kumar (tea-shop owner of Indian descent, Yangon). Elders: U (Mr), Daw (Mrs/Ms), Uncle, Auntie, Grandpa, Grandma,
"Teacher Khin Khin". Never write "Mr U …", "Mr Sai Lin" → "U Sai Lin". Fix anything the script left odd.
Mention a person's people or home town only when it helps the story, and never as something strange.

## 2. Rework the English (edit the unit `.js` files in place)
Do **not** change question ids, option order, question types or the structure. Keep the maths idea of every question.
Quality comes first: read each topic as a Myanmar parent would. If a setting feels foreign, rewrite the story so the
situation itself comes from Myanmar life, and the numbers mean something there.

### Setting menu
- **Tea shop** (the heart of town life): low stools, milk tea (*lahpet yay*), samusas, *e kya kway* (fried dough sticks),
  palata, nan bya with peas; the boy or girl who carries six cups; free pot of green tea.
- **Food:** mohinga, ohn no khao swè, Shan noodles, tea-leaf salad (*lahpet thoke*), *mont lin maya* (the small
  "husband-and-wife" rice cakes sold in pairs), *mont lone yay paw* (Thingyan rice balls with jaggery inside), *htamanè*
  (sticky rice stirred by teams), steamed sticky rice in bamboo, *shwe yin aye*, sugarcane juice, jaggery, tamarind,
  mangoes, pomelos, Pyin Oo Lwin strawberries, Inle tomatoes, avocados, peanuts, sesame. Halal food for Mariam and Musa.
- **Crafts:** Bagan lacquerware (many thin coats), Pathein parasols (bamboo ribs), longyi weaving, *acheik* wave patterns
  (Amarapura), Shan bags, bamboo and cane weaving, thanaka, marionettes, pottery (Twante), paper (Pindaya).
- **Getting about:** trishaw (*sai-kar*), YBS city bus, the Yangon circular train, slow trains, ferries on the Ayeyarwady,
  leg-rowed and long-tail boats on Inle, horse carts (Bagan, Pyin Oo Lwin), bicycles, pick-up "line cars".
- **Places:** Yangon (Botahtaung riverside, Bogyoke Market, Kandawgyi and Inya Lakes, People's Park, Yangon Zoo), Bagan,
  Mandalay, Amarapura (U Bein Bridge, a long teak footbridge), Pyin Oo Lwin, Hsipaw, Kalaw, Taunggyi, Inle Lake (floating
  gardens, five-day market, Nampan, Nyaungshwe), Hpa-An (caves, Mount Zwegabin), Mawlamyine, Pathein, Chaungtha beach, Bago,
  Mount Popa, Pyay, Myitkyina, Hakha, Dawei, Putao. Do not invent a real distance or population: say "on a map" or use villages.
- **Homes:** a wooden house on posts in a village, a bamboo house, a two-storey brick-and-wood house, an old downtown Yangon
  walk-up building where people lower a **basket on a string** from the balcony. No blocks of flats, lifts, HDB-style numbers.
- **Play:** chinlone (cane ball), kites, *hsay lone* spinning tops, *phan khone* (rubber-band skipping), marbles, hopscotch,
  football, swimming, school sports day and class competitions.
- **Festivals:** Thingyan (water festival and New Year, mid-April), Thadingyut (festival of lights in October; children pay
  respect to elders), Tazaungdaing (November; hot-air balloons in Taunggyi, weaving through the night), Phaung Daw Oo boat
  festival on Inle (leg-rowing boats), *htamanè* time in February, Kayin New Year, Manaw (Kachin), Mon and Shan New Year,
  Christmas (many Kayin, Kachin and Chin families), Eid, Deepavali, Chinese New Year in Yangon's Chinatown.
- **Nature and seasons:** hot season (March to May), rains (June to October), cool season (November to February). Rice
  fields, toddy palms, the Ayeyarwady, Ayeyarwady dolphins, hornbills, star tortoises.
- **Measures people really use:** the **viss** (*peittha*, 100 ticals, about 1.6 kg) and the **tical** (*kyattha*); rice by the
  **pyi** and the **tin** (basket; 16 pyi = 1 tin). Metric units stay the default in questions; add a viss/tical/pyi
  setting only where the numbers stay correct.

### Money: kyats only
The currency is the **kyat** (K, ကျပ်). There are **no coins and no smaller unit in use**. Notes used every day: 50, 100, 200, 500,
1,000, 5,000 and 10,000 kyats. (**No 2,000, 20 or 300 note.** A 20,000 note exists but is rarely met.) Write `1,500 kyats` in prose.
Rough 2026 prices: milk tea 1,500 to 2,500; samusa 300 to 500; mohinga 2,000 to 3,000; bus ride 200 to 500; notebook 1,000; mango 1,000.
- The script turned riel into kyats with the same number, which usually works. Check the notes named really exist.
- **Dollars and cents must all go.** Rewrite with kyats: multiply **every** amount in that question by the same 10, 100 or 1,000 (prompt,
  options, answer, hint, solution, art, explore), update the stored answers **and** the verify script. If the point of the question
  is decimals, change money to length, mass or capacity with the same numbers (`$2.40` → `2.40 m` of cloth, `2.4 kg` of rice).
- Coins → notes, or counters, seeds, buttons.

### Leave out (important)
No politics, elections, army, police, war, fighting, displacement, borders, or protest signs. No national flag, coat of arms, leaders,
white elephants, peacocks as symbols, or the *pyit taing htaung* tumbling doll (it became a protest sign). Use a class flag or a
kite instead of a national flag, and a school sports march instead of a national parade. Yangon Zoo and wild animals are fine.
Buddha images, monks, nuns and relics are never props, prizes or things to count; a pagoda may be a calm place in the
background or a fair to visit. No gambling, lotteries, alcohol, betel or cigarettes. No jade or gem mining.

### Notes for adults (`adult`)
Delete every claim about a curriculum ("MoEYS link", "Syllabus link", "Curriculum link", "Links to school work"): we have **not** been able to
read Myanmar's official maths curriculum, so we don't say which grade teaches what. Keep, in this order: `<b>What it builds:</b>` one plain sentence;
`<b>Common mistakes:</b>` …; `<b>Tip:</b>` …, and any "Where the idea comes from". Two or three short sentences each; the tip should use things
found in a Myanmar home. If the page goes well past primary school, say so plainly ("This goes beyond primary school").
Never leave "MoEYS", "Khmer" or "Cambodia" anywhere.

### Drawings (SVG in the unit files)
Change words and place-specific shapes (a Cambodian flag, `៛`, a krama, an Angkor outline, "num pang") to Myanmar ones. Names are longer than
before ("Saw Htoo" was "Kan"): make sure labels still fit; shift or shrink them if not. Colours follow a lacquerware palette: cinnabar
`#cf3f2e`, gold `#e8b341`, leaf `#5b8f3a`, indigo `#3f7fb0`, plum `#7a3f7d`, teal `#1f7a74`, ink `#2b1b17`. Keep colours a question talks about.
There are **no `img` properties**: every picture on this site is being made new. Don't add any.

## 3. Translate into Burmese
For each of your unit files, after the English is final:
1. `node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/x.json`, then write `i18n/my/p1-unit1.json` (Grade 4 files: `i18n/my/p4-unit4b.json`):
   **same keys**, Burmese values, every key. Check: `node tools/i18n/build.mjs --check i18n/my/p1-unit1.json` and fix MARKUP MISMATCH, UNKNOWN KEY,
   MISSING; read NUMBERS DIFFER (fine only when a number was a word on one side).
2. `node tools/i18n/labels.mjs --file js/content/p1/unit1.js` prints the words inside the drawings. Write `i18n/my/labels/p1-unit1.json`
   (same keys, Burmese values, same number of `#` in the same order; short!). Check with `--check <js file> <json file>`.

Style:
- **Unicode Burmese only** (never Zawgyi). Natural, warm, simple Burmese that a Myanmar primary teacher would say, not word-for-word English.
  Rebuild the sentence in Burmese order. Pupil text uses polite everyday style: statements end `…ပါတယ်။`, questions `…လဲ။`, instructions
  `…ပါ။`. Adult notes use the written style (`…သည်။`, `…ပါသည်။`). Do not mix styles inside one string. No "သင်" at every turn; Burmese drops it.
- Use the right **classifier** after a number: ယောက် (people), ဦး (respected people), ကောင် (animals), လုံး (round things, fruit, cups),
  ချပ် (flat things), ချောင်း (long things), အုပ် (books), ရွက် (sheets, notes), စီး (vehicles, animals ridden), လက် (umbrellas), ထည် (clothes),
  ပင် (trees), အိမ် (houses), ခု (things). "သရက်သီး 5 လုံး", not "5 သရက်သီး".
- Keep **Western digits 0–9** in the text (a button on the site changes all digits to ၀–၉). Keep exactly: `{0}`, `{f:0,1}`, `{m:0,1,2}`,
  `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, all HTML tags and entities, symbols, and unit abbreviations beside answer
  boxes (cm, m, km, kg, g, l, ml). In prose you may write units in Burmese.
- Put spaces between phrases as Burmese writers do; end with `။`; use `၊` for the comma.
- Hints must not give the answer. Options stay short. Titles short and child-friendly.
- A `kind: 'text'` answer is typed by the child: add the Burmese word(s) to the JS answer array, e.g. `answer: ['even', 'စုံကိန်း', 'စုံ']`.

Word list (use these everywhere):
number ကိန်း · digit ဂဏန်း · whole number ကိန်းပြည့် · place value နေရာတန်ဖိုး · ones/tens/hundreds/thousands ခု၊ ဆယ်၊ ရာ၊ ထောင် (ခုဂဏန်း၊ ဆယ်ဂဏန်း …) ·
odd မကိန်း · even စုံကိန်း · add ပေါင်း · sum ပေါင်းလဒ် · subtract နုတ် · difference ခြားနားချက် · multiply မြှောက် · product မြှောက်လဒ် · divide စား ·
quotient စားလဒ် · remainder အကြွင်း · brackets ကွင်း · equals ညီမျှ · more than ပိုများ · less than ပိုနည်း · number pattern ကိန်းစဉ်ပုံစံ · pattern ပုံစံ ·
fraction အပိုင်းကိန်း · numerator ပိုင်းဝေ · denominator ပိုင်းခြေ · mixed number ကိန်းရော · improper fraction အပိုင်းကိန်းတု ·
equivalent fractions တန်ဖိုးတူ အပိုင်းကိန်းများ · simplest form အငယ်ဆုံးပုံစံ · decimal ဒသမကိန်း · recurring decimal ပြန်ထပ်ဒသမကိန်း · percent ရာခိုင်နှုန်း ·
factor ဆခွဲကိန်း · multiple ဆတိုးကိန်း · prime number သုဒ္ဓကိန်း · composite number သုဒ္ဓကိန်းမဟုတ်သောကိန်း · common ဘုံ · HCF အကြီးဆုံးဘုံဆခွဲကိန်း ·
LCM အငယ်ဆုံးဘုံဆတိုးကိန်း · ratio အချိုး · average ပျမ်းမျှ · median အလယ်ကိန်း · equation ညီမျှခြင်း · inequality မညီမျှခြင်း · negative number အနုတ်ကိန်း ·
power ထပ်ကိန်း · square (shape) စတုရန်း · rectangle ထောင့်မှန်စတုဂံ · triangle တြိဂံ · circle စက်ဝိုင်း · centre ဗဟို · radius အချင်းဝက် · diameter အချင်း ·
circumference စက်ဝန်းအနား · perimeter ပတ်လည်အနား · area ဧရိယာ · volume ထုထည် · surface area မျက်နှာပြင်ဧရိယာ · cube ကုဗတုံး · cuboid ထောင့်မှန်စတုဂံတုံး ·
cylinder ဆလင်ဒါ · cone ကတော့ပုံ · pyramid ပိရမစ် · sphere စက်လုံး · face မျက်နှာပြင် · edge အနား · vertex/corner ထောင့်စွန်း · line မျဉ်း · line segment မျဉ်းပြတ် ·
point အမှတ် · angle ထောင့် · right angle ထောင့်မှန် · symmetry ခေါက်ချိုးညီ · length အလျား · width အနံ · height အမြင့် · mass အလေးချိန် · capacity ဆံ့ဝင်အား ·
distance အကွာအဝေး · speed အမြန်နှုန်း · time အချိန် · hour နာရီ · minute မိနစ် · second စက္ကန့် · day ရက် · week ပတ် · month လ · year နှစ် ·
centimetre စင်တီမီတာ · metre မီတာ · kilometre ကီလိုမီတာ · gram ဂရမ် · kilogram ကီလိုဂရမ် · litre လီတာ · millilitre မီလီလီတာ · kyat ကျပ် · viss ပိဿာ · tical ကျပ်သား ·
estimate ခန့်မှန်း · round (off) အနီးစပ်ဆုံးယူ · table ဇယား · picture graph ရုပ်ပြဂရပ် · bar chart ဘားဂရပ် · line graph မျဉ်းဂရပ် · pie chart စက်ဝိုင်းဂရပ် ·
bar model ဘားတန်းပုံ · draw a diagram ပုံဆွဲ · work backwards နောက်ပြန်တွက် · suppose/supposition ယူဆ၍တွက်ခြင်း · Venn diagram ဗင်းပုံ · worst case အဆိုးဆုံးအခြေအနေ ·
pigeonhole principle ခိုအိမ်နိယာမ · arrangement အစီအစဉ် · route လမ်းကြောင်း · magic square မှော်စတုရန်း · chance ဖြစ်နိုင်ခြေ · hint သဲလွန်စ · check စစ်ဆေး · answer အဖြေ.

Names: ရွှေဇီး၊ မင်းသူ၊ နန်းခမ်း၊ စောထူး၊ သီရိ၊ စုစု၊ ဇော်ဇော်၊ အောင်အောင်၊ လှလှ၊ ခင်ခင်၊ ကျော်ကျော်၊ ထွန်းထွန်း၊ သီတာ၊ နီလာ၊ မိချို၊ လျန်၊ စိုင်းလင်း၊ ခွန်အောင်၊ ဂျာဆိုင်း၊
ခိုင်၊ အယ်ဝါး၊ မာရီယမ်၊ မူဆာ၊ ဦးကူမား၊ ဒေါ်မြ၊ ဒေါ်လင်း၊ ဦးဘ၊ ဦးကျော်၊ နီနီ၊ မင်းဇော်၊ စိုးစိုး၊ ထက်ထက်၊ ဖြိုးဖြိုး၊ အိအိ၊ နန္ဒာ၊ ရတနာ၊ ဖေဖေ/မေမေ၊ ဖိုးဖိုး/ဖွားဖွား၊ ဦးလေး/အဒေါ်၊ ဆရာ/ဆရာမ။
Places: ရန်ကုန်၊ ပုဂံ၊ မန္တလေး၊ တောင်ကြီး၊ အင်းလေးကန်၊ ညောင်ရွှေ၊ နမ့်ပန်၊ ဘားအံ၊ မော်လမြိုင်၊ ပုသိမ်၊ ပြည်၊ ပဲခူး၊ ချောင်းသာ၊ ပြင်ဦးလွင်၊ ကလော၊ ဧရာဝတီမြစ်၊ ဦးပိန်တံတား၊ ဗိုလ်ချုပ်ဈေး၊ ကန်တော်ကြီး၊
ပြည်သူ့ဥယျာဉ်၊ ရန်ကုန်တိရစ္ဆာန်ဥယျာဉ်၊ ပုပ္ပားတောင်၊ မြစ်ကြီးနား၊ ဟားခါး. Festivals: သင်္ကြန်၊ သီတင်းကျွတ်၊ တန်ဆောင်တိုင်။
Grades: ပထမတန်း၊ ဒုတိယတန်း၊ တတိယတန်း၊ စတုတ္ထတန်း၊ ပဉ္စမတန်း၊ ဆဋ္ဌမတန်း. For a grade in a sentence write the name, not "တန်း 4".

## 4. Check
- `node tests.mjs` prints no FAIL for your topics.
- Your level's verify scripts (`tools/verify/…`, files are shared: small exact edits to your own units' lines only) end OK. If you changed any number or name used there, update both sides
  so that the script still recomputes the answer independently.
- `grep -nE "\\$[0-9]|cents?\b|dollar|riel|Khmer|Cambod|MoEYS|krama|Angkor|num (pang|kom|akor)|kuy teav|borey|tuk-tuk|Kep\b|Cham\b|Bunong|Water Festival|Singapore|Malaysia|HDB|coin" <file>` is clean, or you can say why not.
