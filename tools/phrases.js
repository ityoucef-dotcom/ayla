// Builds the list of every sentence piece the app can say, for tools/record.py.
// Run it in the browser on the local server (py serve.py):  open http://localhost:8780/tools/phrases.html
// It mirrors the sentences written in js/app.js, js/extras.js and js/dictation.js – when you add a new
// spoken sentence there, add it here too, then run the recorder again (only new pieces are recorded).
import { LEARN_TOPICS, DHIKR, DUAS, VIDEO_CATS } from '../js/data.js';
import { STORIES } from '../js/stories-data.js';
import { DICT_LEVELS } from '../js/dictation-data.js';
import { chunks, clipKey, normText } from '../js/voice.js';

// The child's name is recorded inside sentences ("Great job, Ayla!"). Other names use the phone voice.
const NAMES_AR = ['آيلا', 'أيلا', 'ايلا', 'إيلا', 'Ayla'];
const NAMES_EN = ['Ayla'];

const out = new Map();
function add(text, lang, slow = false) {
  if (!text) return;
  for (const c of chunks(String(text))) {
    const k = clipKey(c, lang, slow);
    if (!out.has(k)) out.set(k, { k, t: normText(c), l: lang, s: slow ? 1 : 0 });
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

const list = [...out.values()];
await fetch('/__phrases', { method: 'POST', body: JSON.stringify(list) });
document.body.textContent = `✅ ${list.length} pieces saved to tools/phrases.json`;
window.__phrasesDone = list.length;
