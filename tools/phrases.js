// Builds the list of every sentence piece the app can say, for tools/record.py.
// Run it in the browser on the local server (py serve.py):  open http://localhost:8780/tools/phrases.html
// It mirrors the sentences written in js/app.js, js/extras.js and js/dictation.js – when you add a new
// spoken sentence there, add it here too, then run the recorder again (only new pieces are recorded).
import { LEARN_TOPICS, DHIKR, DUAS, VIDEO_CATS } from '../js/data.js';
import { STORIES, STORY_Q } from '../js/stories-data.js';
import { WOTD } from '../js/wotd-data.js';
import { ADAB, TASBIH } from '../js/islam-data.js';
import { AR_WORDS, PILLARS, IMAN, NAMES, MONTHS, STEPS, IQUIZ } from '../js/fun-data.js';
import { FEED, PUZZLES } from '../js/games.js';
import { DICT_LEVELS } from '../js/dictation-data.js';
import { PASSAGES, SEERAH } from '../js/school-data.js';
import { chunks, clipKey, normText, stripName } from '../js/voice.js';
import { lifePhrases } from '../js/life-data.js';

// The child's name is recorded inside sentences ("Great job, Ayla!"); every such piece is also recorded without the name.
const NAMES_AR = ['آيلا', 'أيلا', 'ايلا', 'إيلا', 'Ayla'];
const NAMES_EN = ['Ayla'];

const out = new Map();
function add(text, lang, slow = false) {
  if (!text) return;
  for (const c of chunks(String(text))) {
    const k = clipKey(c, lang, slow);
    if (!out.has(k)) out.set(k, { k, t: normText(c), l: lang, s: slow ? 1 : 0 });
    // the same piece without the name, for children with another name
    const bare = stripName(c, lang, lang === 'ar' ? NAMES_AR : NAMES_EN);
    if (bare !== normText(c) && /[\p{L}\p{N}]/u.test(bare)) {
      const kb = clipKey(bare, lang, slow);
      if (!out.has(kb)) out.set(kb, { k: kb, t: bare, l: lang, s: slow ? 1 : 0 });
    }
  }
}
const ar = (t) => add(t, 'ar');
const en = (t) => add(t, 'en');
const both = (f, m) => [f, m];             // g(fem, masc): record both
const each = (arr, fn) => arr.forEach(fn);

// ---------- labels read when a tile / chip is tapped ----------
const HOME = [['Listen & Write', 'استمع واكتب'], ['Videos', 'فيديو'], ['Learn', 'تعلّم'], ['Islam', 'إسلامي'], ['Play', 'العب'],
  ['Stories', 'حكايات'], ['Draw', 'ارسم'], ['Music', 'موسيقى'], ['Stickers', 'ملصقاتي']];
const GAMES = [['Find it!', 'أين هو؟'], ['Bubbles', 'فقاعات'], ['Pairs', 'الأزواج'], ['Count it!', 'كم عددها؟'], ['Who says?', 'من يقول؟'],
  ['Shadows', 'لمن الظل؟'], ['Math stars', 'نجوم الحساب']];
each([...HOME, ...GAMES], ([e, a]) => { en(e); ar(a); });
each(VIDEO_CATS, (c) => { en(c.en); ar(c.ar); });
en('Saved'); ar('المحفوظة');

// ---------- Learn cards + Find it ----------
const askAr = (t, it) => (t.id === 'colors' ? `أين اللون ${it.ar}؟` : t.id === 'numbers' ? `أين الرقم ${it.ar}؟`
  : it.ar.includes(' ') || t.noAl || it.ar.startsWith('ال') ? `أين ${it.ar}؟` : `أين ال${it.ar}؟`);
const askEn = (t, it) => (t.id === 'colors' ? `Where is ${it.en.toLowerCase()}?` : t.id === 'numbers' ? `Where is number ${it.en.toLowerCase()}?`
  : `Where is the ${it.en.toLowerCase()}?`);
for (const t of LEARN_TOPICS) {
  en(t.en); ar(t.ar);
  for (const it of t.items) {
    if (!t.enOnly) ar(it.ar);
    if (!t.arOnly) en(it.en);
    if (it.sAr) ar(it.sAr);
    if (it.sEn) en(it.sEn);
    if (!t.arOnly && !t.enOnly) {
      ar(askAr(t, it)); en(askEn(t, it));
      ar(`${it.ar}!`); en(`${it.en}!`);              // answer said back in the games
      if (it.sAr) ar(`من يقول: ${it.sAr}؟`);
      if (it.sEn) en(`Who says ${it.sEn}`);
      ar(`كلمة اليوم: ${it.ar}`); en(`Word of the day: ${it.en}`);
    }
  }
}

// ---------- praise, greetings, little phrases (app.js) ----------
const praiseAr = ['أحسنتِ', 'أحسنتَ', 'ممتاز', 'رائع', 'برافو', 'ما شاء الله'];
const praiseEn = ['Great job', 'Excellent', 'Wonderful', 'Well done', 'Amazing'];
for (const n of NAMES_AR) {
  each(praiseAr, (p) => ar(`${p} يا ${n}!`));
  ar(`السلام عليكم يا ${n}! هيا نلعب ونتعلم`);
  ar(`أهلًا يا ${n}! ماذا تريدين أن تفعلي اليوم؟`);
  ar(`تصبحين على خير يا ${n}`);
  ar(`وقت الراحة يا ${n}. أحسنتِ اليوم!`);
  ar(`رسمة جميلة يا ${n}!`);
  ar(`أحسنتِ يا ${n}!`); ar(`أحسنت يا ${n}!`);
}
for (const n of [...NAMES_EN, ...NAMES_EN.map((x) => x.toLowerCase())]) {
  each(praiseEn, (p) => en(`${p}, ${n}!`));
  en(`Hello ${n}! Let's play and learn!`);
  en(`Hello ${n}! What would you like to do today?`);
  en(`Good night, ${n}`);
  en(`Time to rest, ${n}. Great job today!`);
  en(`Beautiful drawing, ${n}!`);
  en(`Great job, ${n}!`);
}
each(['ملصق جديد!', ...both('حاولي مرة أخرى', 'حاول مرة أخرى'), ...both('اعثري على الصورتين المتشابهتين', 'اعثر على الصورتين المتشابهتين'),
  ...both('اجمعي النجوم لتحصلي على ملصق', 'اجمع النجوم لتحصل على ملصق')], ar);
each(['New sticker!', 'Try again!', 'Find the two that match!', 'Collect stars to get a sticker!'], en);
each([...DHIKR, ...DUAS], (x) => { ar(x.ar); en(x.en); });

// ---------- Draw, Music, Stories, Count, Who says, Shadows, Math (extras.js) ----------
const PICS = [['قطة', 'cat'], ['فراشة', 'butterfly'], ['وردة', 'flower'], ['سمكة', 'fish'], ['سيارة', 'car'], ['بيت', 'house'], ['تفاحة', 'apple'],
  ['فيل', 'elephant'], ['نجمة', 'star'], ['مسجد', 'mosque'], ['شجرة', 'tree'], ['سلحفاة', 'turtle']];
each(both('ارسمي ما تحبين', 'ارسم ما تحب'), ar); en('Draw anything you like!');
for (const v of both('لوّني', 'لوّن')) each(PICS, ([a]) => ar(`${v} ال${a}`));
each(PICS, ([, e]) => en(`Colour the ${e}`));
for (const v of both('اكتبي', 'اكتب')) {
  each([...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'], (ch) => ar(`${v} حرف ${ch}`));
  for (let n = 1; n <= 9; n++) ar(`${v} الرقم ${n}`);
}
each([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], (ch) => en(`Write the letter ${ch}`));
for (let n = 1; n <= 9; n++) en(`Write the number ${n}`);
ar('أحسنتِ! عزفتِ الأغنية كلها'); ar('أحسنت! عزفت الأغنية كلها'); en('Well done! You played the whole song!');
ar('النهاية'); en('The end');
const fill = (t, name, fem) => t.replace(/\{n\}/g, name).replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, f, m) => (fem ? f : m));
for (const s of STORIES) {
  for (const pg of s.pages) {
    if (pg.ar.includes('{n}')) NAMES_AR.forEach((n) => ar(fill(pg.ar, n, true)));
    else { ar(fill(pg.ar, '', true)); ar(fill(pg.ar, '', false)); }
    if (pg.en.includes('{n}')) NAMES_EN.forEach((n) => en(fill(pg.en, n, true)));
    else en(fill(pg.en, '', true));
  }
}
each(both('عُدّي', 'عُدّ'), (v) => ar(`${v} معي! كم عددها؟`)); en("How many? Let's count together!");
each(['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر'], ar);
each(['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], en);
for (let n = 0; n <= 25; n++) { ar(`${n}!`); en(`${n}!`); }
ar('لمن هذا الظل؟'); en('Whose shadow is this?');
for (let a = 1; a <= 20; a++) { ar(`${a}،`); en(`${a},`); }
for (let b = 1; b <= 20; b++) { ar(`زائد ${b}،`); ar(`ناقص ${b}،`); en(`plus ${b},`); en(`minus ${b},`); }
ar('يساوي كم؟'); en('equals?');

// ---------- Listen & Write (dictation.js) ----------
each([...both('استمعي ثم اختاري الكتابة الصحيحة', 'استمع ثم اختر الكتابة الصحيحة'), ...both('استمعي جيدا ثم اكتبي', 'استمع جيدا ثم اكتب'),
  'ممتاز', 'رائع', 'أحسنتِ', 'أحسنت', 'صحيح', ...both('أحسنتِ، انتبهي للهمزة', 'أحسنت، انتبه للهمزة'), 'محاولة جميلة، هيا نتدرب مرة أخرى',
  ...both('أكملي المستوى السابق بنجمتين', 'أكمل المستوى السابق بنجمتين')], ar);
each(['Listen, then choose the right spelling!', 'Listen, then write!', 'Excellent!', 'Correct!', 'Super!', 'Well done!', 'Almost!',
  "Good try! Let's practice again.", 'Finish the level before with two stars'], en);
for (const lang of ['ar', 'en']) {
  for (const lv of DICT_LEVELS[lang]) {
    add(lang === 'ar' ? lv.ar : lv.en, lang);
    add(lang === 'ar' ? lv.tip.ar : lv.tip.en, lang);
    for (const w of lv.tip.ex) add(w, lang);
    for (const [w] of lv.items) { add(w, lang); add(w, lang, true); }
  }
}

// ---------- v5–v5.5: everything added since the first recordings ----------
const PR_AR = ['أحسنتِ', 'أحسنتَ', 'ممتاز', 'رائع', 'برافو', 'ما شاء الله'], PR_EN = ['Great job', 'Excellent', 'Wonderful', 'Well done', 'Amazing'];
each(PR_AR, (x) => ar(`${x}!`)); each(PR_EN, (x) => en(`${x}!`));
const NAME_AR = NAMES_AR[3], NAME_EN = 'Ayla';
const both2 = (t, f) => [true, false].forEach((fem) => f(fill(t, NAME_AR, fem), fem));
// story questions
for (const q of Object.values(STORY_Q)) {
  both2(q.ar, (t) => ar(t)); en(fill(q.en, NAME_EN, true));
  for (const o of q.o) { both2(o[1], (t) => ar(t)); en(fill(o[2], NAME_EN, true)); }
}
for (const s of STORIES) { both2(s.ar, (t) => ar(t)); en(fill(s.en, NAME_EN, true));
  for (const pg of s.pages) { both2(pg.ar, (t) => ar(t)); en(fill(pg.en, NAME_EN, true)); } }
// word of the day
for (const [w, x] of Object.entries(WOTD)) { ar(x.ar); en(x.en); en(w); }
each(['كلمة اليوم:', 'أحسنتِ! نجمة جديدة', 'أحسنتَ! نجمة جديدة'], ar); each(['Word of the day:', 'Well done! A new star!'], en);
// manners, tasbih
for (const x of ADAB) { ar(`${x.tAr}. ${x.ar}`); en(`${x.tEn}. ${x.en}`); ar(x.tAr); en(x.tEn); }
for (const x of TASBIH) { ar(x.ar); ar(`${x.ar}. أحسنتِ!`); ar(`${x.ar}. أحسنتَ!`); en(`${x.tr}. Well done!`); en(x.tr); }
// know my deen
for (const x of [...PILLARS, ...IMAN]) { ar(`${x.ar}: ${x.xAr}`); en(`${x.en}. ${x.xEn}`); }
for (const x of NAMES) { ar(`${x.ar}: ${x.xAr}`); en(`${x.tr}, ${x.en}. ${x.xEn}`); }
for (const x of MONTHS) { ar(`${x.ar}${x.xAr ? `: ${x.xAr}` : ''}`); en(`${x.en}${x.xEn ? `. ${x.xEn}` : ''}`); }
for (const S of Object.values(STEPS)) for (const [, a, e] of S.steps) { ar(a); en(e); }
for (let n = 1; n <= 10; n++) { ar(`ما هي الخطوة رقم ${n}؟`); en(`What is step number ${n}?`); }
each(PR_AR, (p) => { ar(`${p}! رتّبتِ كل الخطوات`); ar(`${p}! رتّبت كل الخطوات`); });
each(PR_EN, (p) => en(`${p}! You put all the steps in order!`));
each(['رتّبي الخطوات', 'رتّب الخطوات', 'مفاجأة!', 'أين هو؟', 'ها هو!'], ar); each(['Put the steps in order', 'Surprise!', 'Where is it?'], en);
for (const q of IQUIZ) { const [qa, qe, os] = Array.isArray(q) ? q : [q.ar, q.en, q.o]; ar(qa); en(qe); for (const o of os) { ar(o[1]); en(o[2]); } }
// Arabic letter games
const LET = LEARN_TOPICS.find((t) => t.id === 'arabic').items;
const lname = (l) => LET.find((x) => (x.letter || x.e) === l)?.ar.split('،')[0] || l;
const first = (w) => (/^[أإآا]/.test(w) ? 'أ' : w[0]);
for (const x of [...LET.map((i) => i.word), ...AR_WORDS.map((i) => i.w)]) { ar(`بأيّ حرفٍ تبدأ كلمة: ${x}؟`); ar(`${lname(first(x))}، ${x}`); ar(x); }
for (const x of LET) { ar(`أين حرف ${x.ar.split('،')[0]}؟`); ar(x.ar); }
for (const x of AR_WORDS) { ar(`ركّبي كلمة: ${x.w}`); ar(`ركّب كلمة: ${x.w}`); }
// sort, odd one out, baby corner (item names are already above)
for (const t of LEARN_TOPICS) for (const it of t.items) {
  if (t.arOnly || t.enOnly) continue;
  ar(`أين يذهب: ${it.ar}؟`); en(`Where does the ${it.en.toLowerCase()} go?`);
  ar(`ها هو! ${it.ar}!`); en(`Peekaboo! A ${it.en.toLowerCase()}!`);
  
}
each(['أيّها مختلف؟', 'من يصدر هذا الصوت؟'], ar); each(['Which one is different?', 'Who makes this sound?'], en);
// v5.5 games
for (const a of FEED) {
  ar(`ماذا ${a.f ? 'تأكل' : 'يأكل'} ${a.ar}؟`); en(`What does the ${a.en} eat?`);
  ar(`يمّ! ${a.ar} ${a.f ? 'تحب' : 'يحب'} ${a.far}`); en(`Yum! The ${a.en} loves ${a.fen}!`);
}
each(['لا، شكرًا!'], ar); each(['No, thank you!'], en);
const FEM = ['الحمراء', 'الزرقاء', 'الصفراء', 'الخضراء', 'البرتقالية', 'البنفسجية', 'الوردية'];
for (const v of ['اصطادي', 'اصطد']) {
  ar(`${v} سمكة!`); FEM.forEach((c) => ar(`${v} السمكة ${c}`));
  for (let n = 1; n <= 20; n++) ar(`${v} السمكة رقم ${n}`);
  [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'].forEach((l) => ar(`${v} السمكة التي عليها حرف ${l}`));
}
en('Catch a fish!'); each(['Red', 'Blue', 'Yellow', 'Green', 'Orange', 'Purple', 'Pink'], (c) => en(`Catch the ${c.toLowerCase()} fish`));
for (let n = 1; n <= 20; n++) en(`Catch fish number ${n}`);
[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].forEach((l) => { en(`Catch the fish with the letter ${l}`); en(`${l}!`); });
[...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'].forEach((l) => ar(`${l}!`));
each(['ليست هذه! حاولي مرة أخرى', 'ليست هذه! حاول مرة أخرى', 'التقطي الفاكهة بالسلة!', 'التقط الفاكهة بالسلة!', 'ركّبي الصورة!', 'ركّب الصورة!',
  'اضغطي على الحيوانات عندما تظهر!', 'اضغط على الحيوانات عندما تظهر!'], ar);
each(['Not that one! Try again!', 'Catch the fruit in the basket!', 'Put the picture together!', 'Tap the animals when they pop up!'], en);
for (const z of PUZZLES) { ar(`${z.ar}!`); en(`${z.en}!`); }
// 8–12: reading passages and seerah chapters (read aloud on request)
for (const x of PASSAGES) add(x.text, x.l);
for (const c of SEERAH) { ar(c.text.ar); en(c.text.en); }
// greeting, drawing hints
each(['ماذا تريدين أن تفعلي اليوم؟', 'ماذا تريد أن تفعل اليوم؟', 'ارسمي شيئًا أولًا', 'ارسم شيئًا أولًا', 'ارسمي ما تحبين', 'ارسم ما تحب',
  'محفوظة في رسوماتك', 'رسمة جميلة'], ar);
each(['What would you like to do today?', 'Draw something first!', 'Draw anything you like!', 'It is in your drawings!'], en);
for (const n of NAMES_AR) ar(`أهلًا يا ${n}!`);
// odd one out: "<item>! It is not in <group>"
for (const t of LEARN_TOPICS) { ar(`ليس من ${t.ar}`); en(`It is not in ${t.en.toLowerCase()}`); }
// v5.6 life skills
for (const [a, e] of lifePhrases()) { ar(a); en(e); }
each(['فكّري مرة أخرى', 'فكّر مرة أخرى', 'رتّبتِ كل الخطوات', 'رتّبت كل الخطوات', 'رتّبي الخطوات', 'رتّب الخطوات'], ar);
each(['Think again!', 'You put all the steps in order!', 'Put the steps in order', 'Life skills'], en);
for (let n = 1; n <= 10; n++) { ar(`ما هي الخطوة رقم ${n}؟`); en(`What is step number ${n}?`); }
// tile labels collected from every screen by tools/collect.mjs
for (const [a, e] of (globalThis.__labels || [])) { if (a) ar(a); if (e) en(e); }

const list = [...out.values()];
await fetch('/__phrases', { method: 'POST', body: JSON.stringify(list) });
document.body.textContent = `✅ ${list.length} pieces saved to tools/phrases.json`;
window.__phrasesList = list;
window.__phrasesDone = list.length;
