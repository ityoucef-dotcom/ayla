// "Listen & Write" (إملاء) for 6–10 year olds.
// Every level = a spelling / grammar rule: a lesson card, then two ways to practise:
//   👆 Choose – the app says the word and proposes 3 spellings (2 wrong ones made from typical children's mistakes)
//   ✍️ Write  – the child writes it on a big alphabet keyboard
import { DICT_LEVELS, KEYBOARDS, MARKS } from './dictation-data.js';

const ROUND = 10;
const AR_MARKS = /[ً-ْٰـ]/g;          // all harakat + tatweel
const NON_TANWEEN = /[َ-ْٰـ]/g;       // harakat except tanween ً ٌ ٍ
const PUNCT = /[.,!?؟،؛:;"'«»()\-]/g;

// What the child must produce for this level (tashkeel kept only where the level grades it)
export function norm(s, lang, lv = null) {
  s = String(s || '').normalize('NFC');
  if (lang === 'ar' && !lv?.marks) s = s.replace(lv?.tanween ? NON_TANWEEN : AR_MARKS, '');
  s = s.replace(PUNCT, ' ').replace(/\s+/g, ' ').trim();
  return lang === 'en' ? s.toLowerCase() : s;
}
const bare = (s) => String(s || '').normalize('NFC').replace(AR_MARKS, '');
// forgiving Arabic: hamza shapes, ة/ه, ى/ي
export function loose(s) {
  return s.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ت(?=\s|$)/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '');
}
// 'ok' | 'marks' (letters right, harakat/tanween not) | 'almost' (hamza / ة slip) | 'wrong' | 'empty'
export function grade(typed, answer, lang, lv = null) {
  const a = norm(typed, lang, lv), b = norm(answer, lang, lv);
  if (!a) return 'empty';
  if (a === b) return 'ok';
  if (lang === 'ar') {
    if ((lv?.marks || lv?.tanween) && bare(a) === bare(b)) return 'marks';
    if (loose(bare(a)) === loose(bare(b))) return 'almost';
  }
  return 'wrong';
}
// which letters of the answer the child got (longest common subsequence)
export function diff(typed, answer, lang, lv = null) {
  const a = [...norm(typed, lang, lv)], b = [...norm(answer, lang, lv)];
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
  const marks = new Array(b.length).fill(false);
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { marks[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return b.map((ch, k) => [ch, marks[k]]);
}

// ---------- wrong spellings for "Choose" — the mistakes children really make ----------
// [pattern, replacement, group]; applied to one word at a time
const AR_RULES = [
  [/ة$/, 'ه', 'taa'], [/ة$/, 'ت', 'taa'], [/(?<=..)ت$/, 'ة', 'taa'], [/(?<=..)ه$/, 'ة', 'taa'], [/ات$/, 'اة', 'taa'],
  [/^أ/, 'ا', 'hamzaq'], [/^إ/, 'ا', 'hamzaq'], [/^أ/, 'إ', 'hamzaq'], [/^إ/, 'أ', 'hamzaq'], [/^الأ/, 'الا', 'hamzaq'], [/^الإ/, 'الا', 'hamzaq'],
  [/^ا(?!ل)/, 'أ', 'hamzaw'], [/^ا(?!ل)/, 'إ', 'hamzaw'],
  [/ئ/, 'ء', 'hamzam'], [/ئ/, 'أ', 'hamzam'], [/ؤ/, 'و', 'hamzam'], [/ؤ/, 'ئ', 'hamzam'], [/(?<=.)أ(?=.)/, 'ا', 'hamzam'], [/(?<=.)أ(?=.)/, 'ئ', 'hamzam'],
  [/ء$/, 'ئ', 'hamzam'], [/اء$/, 'ا', 'hamzam'], [/ئ$/, 'ء', 'hamzam'],
  [/ى$/, 'ا', 'alif'], [/ى$/, 'ي', 'alif'], [/(?<=..)ا$/, 'ى', 'alif'],
  [/^ال([تثدذرزسشصضطظن])/, 'ا$1', 'shams'], [/^ال([تثدذرزسشصضطظن])/, 'ا$1$1', 'shams'], [/^ال(?=[ابجحخعغفقكمهوي])/, 'ا', 'shams'], [/^ال/, 'أل', 'shams'],
  [/(?<=.)ا(?=.)/, '', 'madd'], [/(?<=.)و(?=.)/, '', 'madd'], [/(?<=.)ي(?=.)/, '', 'madd'], [/^(.)(?=[^اوي]$)/, '$1ا', 'madd'],
  [/ًا$/, 'ن', 'tanween'], [/ٌ$/, 'ن', 'tanween'], [/ٍ$/, 'ن', 'tanween'], [/ًا$/, 'ً', 'tanween'], [/ةً$/, 'ةًا', 'tanween'], [/اءً$/, 'اءًا', 'tanween'], [/ٌ$/, 'ً', 'tanween'],
  [/^هذا$/, 'هاذا', 'hidden'], [/^هذه$/, 'هاذه', 'hidden'], [/^ذلك$/, 'ذالك', 'hidden'], [/^لكن$/, 'لاكن', 'hidden'], [/^الله$/, 'اللاه', 'hidden'],
  [/^الرحمن$/, 'الرحمان', 'hidden'], [/^هؤلاء$/, 'هاؤلاء', 'hidden'], [/^أولئك$/, 'أولائك', 'hidden'], [/^عمرو$/, 'عمر', 'hidden'], [/^مائة$/, 'ماءة', 'hidden'],
  [/وا$/, 'و', 'hidden'], [/^إله$/, 'إلاه', 'hidden'], [/^لله$/, 'للاه', 'hidden'],
  [/ض/, 'ظ', 'letters'], [/ظ/, 'ض', 'letters'], [/س/, 'ص', 'letters'], [/ص/, 'س', 'letters'], [/ت(?!$)/, 'ط', 'letters'], [/ط/, 'ت', 'letters'],
  [/ذ/, 'ز', 'letters'], [/ز/, 'ذ', 'letters'], [/ق/, 'ك', 'letters'], [/ك/, 'ق', 'letters'], [/ح/, 'ه', 'letters'], [/(?<=.)ه/, 'ح', 'letters'],
  [/ث/, 'س', 'letters'], [/د/, 'ض', 'letters'], [/ع/, 'أ', 'letters'],
  [/ان$/, 'ين', 'number'], [/ون$/, 'ين', 'number'], [/تان$/, 'ةان', 'number'],
  [/^لل/, 'لال', 'prep'], [/^بال/, 'بل', 'prep'], [/^على$/, 'علا', 'prep'], [/^إلى$/, 'الى', 'prep'],
];
const EN_RULES = [
  [/([bdfglmnprstz])\1/, '$1', 'double'], [/([aeiou])([bdgmnpt])(?=[aeiouy])/, '$1$2$2', 'double'], [/ll$/, 'l', 'double'], [/ss$/, 's', 'double'],
  [/([aeiou][^aeiou])e$/, '$1', 'magic'], [/([^aeiou])$/, '$1e', 'magic'], [/a(.)e$/, 'ai$1', 'magic'], [/i(.)e$/, 'y$1', 'magic'],
  [/ee/, 'ea', 'team'], [/ea/, 'ee', 'team'], [/ai/, 'ay', 'team'], [/ay/, 'ai', 'team'], [/oa/, 'ow', 'team'], [/ow/, 'oa', 'team'], [/oo/, 'u', 'team'], [/ou/, 'ow', 'team'], [/ue/, 'oo', 'team'],
  [/ck/, 'k', 'digraph'], [/k$/, 'ck', 'digraph'], [/sh/, 's', 'digraph'], [/ch/, 'sh', 'digraph'], [/th/, 'f', 'digraph'], [/^c/, 'k', 'digraph'], [/^k/, 'c', 'digraph'],
  [/^kn/, 'n', 'silent'], [/^wr/, 'r', 'silent'], [/mb$/, 'm', 'silent'], [/igh/, 'ite', 'silent'], [/igh/, 'i', 'silent'], [/gh$/, 'f', 'silent'], [/ie/, 'ei', 'silent'], [/ai/, 'e', 'silent'], [/eo/, 'ee', 'silent'], [/^gh/, 'g', 'silent'],
  [/ir/, 'ur', 'rvowel'], [/ur/, 'er', 'rvowel'], [/er/, 'ir', 'rvowel'], [/or/, 'our', 'rvowel'], [/ar/, 'or', 'rvowel'],
  [/ies$/, 'ys', 'plural'], [/es$/, 's', 'plural'], [/([^e])s$/, '$1es', 'plural'], [/(.)\1ing$/, '$1ing', 'plural'], [/([^aeiou])ing$/, '$1eing', 'plural'], [/ice$/, 'ouses', 'plural'], [/eet$/, 'oots', 'plural'], [/ren$/, 's', 'plural'],
  [/^an$/, 'a', 'grammar'], [/^a$/, 'an', 'grammar'], [/^is$/, 'are', 'grammar'], [/^are$/, 'is', 'grammar'], [/^was$/, 'were', 'grammar'], [/^were$/, 'was', 'grammar'],
  [/^has$/, 'have', 'grammar'], [/^have$/, 'has', 'grammar'], [/^this$/, 'these', 'grammar'], [/^these$/, 'this', 'grammar'], [/^runs$/, 'run', 'grammar'], [/^run$/, 'runs', 'grammar'],
  [/a/, 'e', 'vowel'], [/e/, 'i', 'vowel'], [/i/, 'e', 'vowel'], [/o/, 'u', 'vowel'], [/u/, 'o', 'vowel'],
];
const VOWEL_MARKS = ['َ', 'ُ', 'ِ', 'ْ'];
const shuffle0 = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function wrongChoices(item, lv, lang) {
  const answer = shownText(item[0], lang, lv);
  if (item[2]) return item[2].slice(0, 2);
  const words = answer.split(' ');
  const pri = lv?.rules || [];
  const rules = lang === 'ar' ? AR_RULES : EN_RULES;
  const groups = new Map(); // group → Set of candidates
  const add = (grp, c) => { if (c && c !== answer && norm(c, lang, lv) !== norm(answer, lang, lv)) { if (!groups.has(grp)) groups.set(grp, new Set()); groups.get(grp).add(c); } };
  if (lv?.marks) { // swap one haraka for another
    const chars = [...answer];
    chars.forEach((ch, k) => {
      if (!VOWEL_MARKS.includes(ch)) return;
      VOWEL_MARKS.filter((m) => m !== ch && m !== 'ْ').forEach((m) => { const c = [...chars]; c[k] = m; add('marks', c.join('')); });
    });
    chars.forEach((ch, k) => { if (ch === 'ّ') { const c = [...chars]; c.splice(k, 1); add('marks', c.join('')); } });
  }
  const base = lv?.marks ? null : words;
  if (base) {
    for (const [re, rep, grp] of rules) {
      base.forEach((w, k) => {
        const nw = (lang === 'en' ? w.toLowerCase() : w).replace(re, rep);
        if (nw !== (lang === 'en' ? w.toLowerCase() : w)) {
          const ws = [...base]; ws[k] = lang === 'en' && /^[A-Z]/.test(w) ? nw[0].toUpperCase() + nw.slice(1) : nw;
          add(grp, ws.join(' '));
        }
      });
    }
  }
  const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const out = [];
  const order = [...pri, ...[...groups.keys()].filter((k) => !pri.includes(k))];
  for (const grp of order) { // one from each group in priority order (different kinds of mistakes)
    const cands = [...(groups.get(grp) || [])].filter((c) => !out.includes(c));
    if (cands.length) out.push(pickFrom(cands));
    if (out.length === 2) break;
  }
  const all = [...groups.values()].flatMap((s) => [...s]).filter((c) => !out.includes(c));
  while (out.length < 2 && all.length) out.push(all.splice(Math.floor(Math.random() * all.length), 1)[0]);
  // still short (very short words): natural slips – a letter doubled, two letters swapped, a letter dropped
  const ch = [...answer];
  const slips = [];
  for (let k = 1; k < ch.length; k++) {
    if (ch[k] === ' ' || ch[k - 1] === ' ') continue;
    const sw = [...ch]; [sw[k - 1], sw[k]] = [sw[k], sw[k - 1]]; slips.push(sw.join(''));
    const db = [...ch]; db.splice(k, 0, ch[k]); slips.push(db.join(''));
    if (ch.length > 2) { const dr = [...ch]; dr.splice(k, 1); slips.push(dr.join('')); }
  }
  const okSlips = shuffle0(slips.filter((c) => c !== answer && !out.includes(c)));
  while (out.length < 2 && okSlips.length) { const c = okSlips.pop(); if (!out.includes(c)) out.push(c); }
  return out;
}
// the spelling shown on screen: with harakat on marks/tanween levels (they are the lesson), plain elsewhere
function shownText(t, lang, lv) {
  if (lang !== 'ar') return t;
  if (lv?.marks) return t.normalize('NFC');
  if (lv?.tanween) return t.normalize('NFC').replace(NON_TANWEEN, '');
  return bare(t);
}

export function createDictation(ctx) {
  const { P, esc, label, topbar, persist, say, sfx, buzz, confetti, addStars, go, kid, g, touchStreak, track } = ctx;
  let ds = null;
  let lessonK = 0;
  const levels = (lang) => DICT_LEVELS[lang];
  const D = () => P().dict;
  const bestOf = (lang, id) => Math.max(D()[lang].best[id] || 0, D()[lang].bestC?.[id] || 0);
  const unlocked = (lang, k) => k === 0 || D().openAll || bestOf(lang, levels(lang)[k - 1].id) >= 2;
  const cur = () => ds.items[ds.i];
  const lvOf = (it) => ds.lv || it.lv || null; // in "fix my mistakes" each word remembers its level
  const sayItem = (slow) => ds?.items[ds.i] && ds.phase !== 'done' && say([[cur()[0], ds.lang]], slow ? { rate: 0.5 } : {});
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tx = (lang, en, ar) => (lang === 'ar' ? ar : en);
  const arAttr = (lang) => (lang === 'ar' ? 'lang="ar" dir="rtl"' : 'dir="ltr"');

  // ---------- map ----------
  function dmap() {
    const p = P();
    const lang = p.dict.lang || 'ar';
    const L = levels(lang);
    const mistakes = Object.keys(p.dict[lang].mistakes);
    const firstOpen = L.findIndex((lv, k) => unlocked(lang, k) && bestOf(lang, lv.id) < 3);
    const ROW = 128, xs = [50, 78, 50, 22];
    const pts = L.map((_, k) => [xs[k % 4], 70 + k * ROW]);
    const path = pts.map(([x, y], k) => (k ? `C ${pts[k - 1][0]} ${y - ROW / 2} ${x} ${y - ROW / 2} ${x} ${y}` : `M ${x} ${y}`)).join(' ');
    const done = L.filter((lv) => bestOf(lang, lv.id) >= 2).length;
    return `${topbar(label('Listen & Write', 'استمع واكتب'))}
      <div class="dcol">
      <section class="dhead">
        <div class="dtabs">
          <button class="${lang === 'ar' ? 'on' : ''}" data-dlang="ar"><b lang="ar">العربية</b></button>
          <button class="${lang === 'en' ? 'on' : ''}" data-dlang="en"><b>English</b></button>
        </div>
        <div class="dstats">
          <span>📅 <b>${track.week()}/7</b><small>${label('days this week', 'أيام هذا الأسبوع', 'tiny')}</small></span>
          <span>✍️ <b>${p.dict.words}</b><small>${label('words', 'كلمات', 'tiny')}</small></span>
          <span>🏅 <b>${done}/${L.length}</b><small>${label('rules', 'قواعد', 'tiny')}</small></span>
        </div>
        ${track.due(lang).length ? `<button class="dfix dreview" data-dreview="1">🔁 ${label(`Review today (${track.due(lang).length})`, `مراجعة اليوم (${track.due(lang).length})`)}</button>` : ''}
        ${mistakes.length ? `<button class="dfix" data-dfix="1">🩹 ${label(`Fix my mistakes (${mistakes.length})`, `صحّح أخطائي (${mistakes.length})`)}</button>` : ''}
      </section>
      <section class="dpath" style="height:${70 + L.length * ROW}px">
        <svg viewBox="0 0 100 ${70 + L.length * ROW}" preserveAspectRatio="none"><path d="${path}" vector-effect="non-scaling-stroke"/></svg>
        ${L.map((lv, k) => {
          const open = unlocked(lang, k), st = bestOf(lang, lv.id);
          return `<button class="dnode ${open ? '' : 'locked'} ${k === firstOpen ? 'current' : ''}" style="left:${pts[k][0]}%;top:${pts[k][1]}px"
              ${open ? `data-dlesson="${k}"` : 'data-dlocked="1"'}>
            <span class="dn-ic">${open ? lv.icon : '🔒'}</span>
            <span class="dn-no">${k + 1}</span>
            ${k === firstOpen ? `<span class="dn-me">${p.avatar}</span>` : ''}
            <span class="dn-st">${[1, 2, 3].map((n) => `<i class="${n <= st ? 'on' : ''}">★</i>`).join('')}</span>
            <span class="dn-name">${label(lv.en, lv.ar, 'tiny')}</span>
          </button>`;
        }).join('')}
      </section>
      </div>`;
  }

  // ---------- lesson card: the rule, examples, then Choose / Write ----------
  function dlesson() {
    const lang = P().dict.lang || 'ar';
    const lv = levels(lang)[lessonK];
    if (!lv) return dmap();
    const tipText = lang === 'ar' ? lv.tip.ar : lv.tip.en;
    const helper = P().lang !== lang ? (lang === 'ar' ? lv.tip.en : lv.tip.ar) : '';
    const bw = D()[lang].best[lv.id] || 0, bc = D()[lang].bestC?.[lv.id] || 0;
    const stars = (n) => [1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}">★</i>`).join('');
    return `${topbar(label(lv.en, lv.ar), 'dmap')}
      <div class="dcol">
      <section class="lesson">
        <div class="lhead"><span class="lic">${lv.icon}</span><div>
          <small>${label(`Level ${lessonK + 1}`, `المستوى ${lessonK + 1}`, 'tiny')}</small>
          <h2 ${arAttr(lang)}>${esc(lang === 'ar' ? lv.ar : lv.en)}</h2></div>
          <button class="dbtn" data-d="sayrule" aria-label="Listen to the rule">🔊</button></div>
        <p class="lrule" ${arAttr(lang)}>💡 ${esc(tipText)}</p>
        ${helper ? `<p class="lhelp" ${arAttr(lang === 'ar' ? 'en' : 'ar')}>${esc(helper)}</p>` : ''}
        <div class="lex" ${arAttr(lang)}>${lv.tip.ex.map((w) => `<button class="exw" data-dsay="${esc(w)}">🔊 <b>${esc(w)}</b></button>`).join('')}</div>
        <details class="lwords"><summary>${label(`All ${lv.items.length} words`, `كل الكلمات (${lv.items.length})`, 'tiny')}</summary>
          <div class="lex small" ${arAttr(lang)}>${lv.items.map(([w, e]) => `<button class="exw" data-dsay="${esc(w)}">${e} <b>${esc(shownText(w, lang, lv))}</b></button>`).join('')}</div></details>
        ${lv.vid ? `<button class="pill" data-dvid="${lv.vid}">🎬 ${label('Watch the lesson', 'شاهد الدرس', 'tiny')}</button>` : ''}
      </section>
      <section class="lgo">
        <button class="lmode choose" data-dstart="choose"><span>👆</span>${label('Choose', 'اختر')}<small>${label('pick the right spelling', 'اختر الكتابة الصحيحة', 'tiny')}</small><em>${stars(bc)}</em></button>
        <button class="lmode write" data-dstart="write"><span>✍️</span>${label('Write', 'اكتب')}<small>${label('write it yourself', 'اكتبها بنفسك', 'tiny')}</small><em>${stars(bw)}</em></button>
      </section>
      </div>`;
  }

  // ---------- play ----------
  function start(lang, k, mode = 'level', how = 'write') {
    let items, lv = null;
    if (mode === 'mistakes' || mode === 'review') {
      // review = words that were spelled wrong 1, 3 or 7 days ago and are due again today
      const words = mode === 'review' ? track.due(lang) : Object.keys(D()[lang].mistakes);
      const all = levels(lang).flatMap((x) => x.items.map((it) => Object.assign([...it], { lv: x })));
      items = shuffle(words).slice(0, ROUND).map((t) => all.find((it) => bare(it[0]) === bare(t)) || [t, '✏️']);
    } else {
      lv = levels(lang)[k];
      items = shuffle(lv.items).slice(0, ROUND);
    }
    ds = { lang, k, lv, mode, how, items, i: 0, typed: '', tries: 0, hinted: false, phase: 'type', results: [] };
    if (how === 'choose') makeOptions();
    go('dplay');
    setTimeout(() => say([[lang === 'ar'
      ? (how === 'choose' ? g('استمعي ثم اختاري الكتابة الصحيحة', 'استمع ثم اختر الكتابة الصحيحة') : g('استمعي جيدا ثم اكتبي', 'استمع جيدا ثم اكتب'))
      : (how === 'choose' ? 'Listen, then choose the right spelling!' : 'Listen, then write!'), lang], [cur()[0], lang]]), 350);
  }
  function makeOptions() {
    const it = cur();
    const lv = lvOf(it);
    ds.options = shuffle([shownText(it[0], ds.lang, lv), ...wrongChoices(it, lv, ds.lang)]);
    ds.picked = [];
  }

  function dplay() {
    if (!ds) return dmap();
    const [, pic] = cur();
    const lv = lvOf(cur());
    const rtl = ds.lang === 'ar';
    const pct = (ds.i / ds.items.length) * 100;
    const head = `${topbar(label(ds.how === 'choose' ? 'Choose' : 'Listen & Write', ds.how === 'choose' ? 'اختر' : 'استمع واكتب'), ds.mode === 'level' ? 'dlesson' : 'dmap')}
      <div class="dstage">
      <div class="dprog"><div class="dbar"><i style="width:${pct}%"></i><b style="inset-inline-start:${pct}%">${P().avatar}</b></div>
        <span>${ds.i + 1}/${ds.items.length}</span></div>
      <section class="dtask">
        <div class="dpic pop-in">${pic}</div>
        <div class="dlisten">
          <button class="dbtn big" data-d="say" aria-label="Listen">🔊</button>
          <button class="dbtn" data-d="slow" aria-label="Slowly">🐢</button>
        </div>
      </section>`;
    if (ds.how === 'choose') {
      return `${head}
        <section class="dopts" ${rtl ? 'lang="ar" dir="rtl"' : ''}>
          ${ds.options.map((o, n) => `<button class="dopt ${ds.picked.includes(n) ? 'no' : ''}" data-dopt="${n}" ${ds.picked.includes(n) ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
        </section>
        <div class="dfeed" id="dfeed"></div>
        </div>`;
    }
    const kb = KEYBOARDS[ds.lang];
    const marksRow = rtl && (lv?.marks || lv?.tanween) ? (lv.marks ? MARKS : MARKS.slice(5)) : null;
    return `${head}
      <div class="paper" dir="${rtl ? 'rtl' : 'ltr'}" ${rtl ? 'lang="ar"' : ''}><span class="typed"></span><i class="caret"></i></div>
      <div class="ddots" dir="${rtl ? 'rtl' : 'ltr'}"></div>
      <div class="dfeed" id="dfeed"></div>
      </div>
      <section class="kbd ${ds.lang}" dir="${rtl ? 'rtl' : 'ltr'}">
        ${kb.map((row, r) => `<div class="krow" style="--n:${row.length}">${row.map((ch) => `<button class="key r${r}" data-k="${ch}">${ch}</button>`).join('')}</div>`).join('')}
        ${marksRow ? `<div class="krow kmarks" style="--n:${marksRow.length}">${marksRow.map((m) => `<button class="key rm" data-k="${m}" aria-label="haraka">ـ${m}</button>`).join('')}</div>` : ''}
        <div class="krow kfun">
          <button class="key kback" data-k="back" aria-label="Delete">⌫</button>
          <button class="key kspace" data-k=" " aria-label="Space">␣</button>
          <button class="key khint" data-d="hint" aria-label="Hint">💡</button>
          <button class="key kok" data-d="check" aria-label="Check">✔</button>
        </div>
      </section>`;
  }

  function paint() {
    if (!ds || ds.how === 'choose') return;
    const t = document.querySelector('.paper .typed');
    if (!t) return;
    t.textContent = ds.typed;
    t.parentElement.scrollIntoView({ block: 'nearest' }); // small phones: keep the paper in sight above the keyboard
    const lv = lvOf(cur());
    const dots = document.querySelector('.ddots');
    const show = lv?.dots && ds.phase !== 'copy';
    if (dots) {
      const n = [...bare(norm(cur()[0], ds.lang, lv)).replace(/ /g, '')].length;
      const have = [...bare(norm(ds.typed, ds.lang, lv)).replace(/ /g, '')].length;
      dots.innerHTML = show ? Array.from({ length: n }, (_, k) => `<i class="${k < have ? 'on' : ''}"></i>`).join('') + (have > n ? '<b>!</b>' : '') : '';
    }
  }
  function feed(html, cls = '') {
    const f = document.getElementById('dfeed');
    if (f) { f.className = 'dfeed ' + cls; f.innerHTML = html; f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function flashPaper(cls) {
    const p = document.querySelector('.paper');
    if (!p) return;
    p.classList.remove('good', 'bad', 'shake'); void p.offsetWidth; p.classList.add(cls);
    if (cls === 'bad') p.classList.add('shake');
  }
  function diffHtml(typed, answer, lv) {
    return `<span class="dans" ${ds.lang === 'ar' ? 'lang="ar" dir="rtl"' : ''}>${diff(typed, answer, ds.lang, lv)
      .map(([ch, ok]) => (ch === ' ' ? ' ' : `<span class="${ok ? 'hit' : 'miss'}">${esc(ch)}</span>`)).join('')}</span>`;
  }
  const ruleLine = (lv) => (lv?.tip ? `<small class="drule" ${arAttr(ds.lang)}>💡 ${esc(ds.lang === 'ar' ? lv.tip.ar : lv.tip.en)}</small>` : '');

  function key(k) {
    if (!ds || ds.phase === 'done' || ds.phase === 'wait') return;
    if (k === 'back') ds.typed = [...ds.typed].slice(0, -1).join('');
    else if ([...ds.typed].length < 80) ds.typed += k;
    sfx.key();
    paint();
  }

  function hint() {
    if (!ds || ds.phase !== 'type') return;
    const lv = lvOf(cur());
    const answer = norm(cur()[0], ds.lang, lv);
    const a = [...norm(ds.typed, ds.lang, lv)], b = [...answer];
    let n = 0;
    while (n < a.length && n < b.length && a[n] === b[n]) n++;
    let m = n + 1;
    while (m < b.length && (b[m] === ' ' || /[ً-ْ]/.test(b[m]))) m++; // bring the harakat / space along with the letter
    ds.typed = b.slice(0, m).join('');
    ds.hinted = true;
    sfx.flip();
    paint();
  }

  function record(res) {
    const text = bare(cur()[0]);
    ds.results.push([cur()[0], res, lvOf(cur())]);
    const m = D()[ds.lang].mistakes;
    const ok = res === 'ok' || res === 'almost';
    track.answer(`${ds.mode === 'review' ? 'review' : 'dict'}:${ds.lang}`, ok);
    if (ok) { D().words++; if ((ds.mode === 'mistakes' || ds.mode === 'review') && res === 'ok') delete m[text]; if (ds.mode === 'review') track.reviewHit(ds.lang, text); }
    if (res === 'miss' || res === 'retry') { m[text] = (m[text] || 0) + 1; track.reviewMiss(ds.lang, text); }
    persist();
  }

  function next() {
    ds.i++;
    ds.typed = ''; ds.tries = 0; ds.hinted = false; ds.phase = 'type';
    if (ds.i >= ds.items.length) return finish();
    if (ds.how === 'choose') makeOptions();
    ctx.render();
    setTimeout(() => sayItem(), 300);
  }
  const praise = () => {
    const pr = ds.lang === 'ar' ? ['ممتاز', 'رائع', g('أحسنتِ', 'أحسنت'), 'صحيح'] : ['Excellent!', 'Correct!', 'Super!', 'Well done!'];
    return pr[Math.floor(Math.random() * pr.length)];
  };
  function right(res) {
    record(res);
    ds.phase = 'wait';
    sfx.good(); buzz(20);
    const w = praise();
    feed(`✅ ${esc(w)}`, 'yes');
    say([[w, ds.lang]]);
    setTimeout(next, 1400);
  }

  // 👆 choose mode
  function choose(n, btn) {
    if (!ds || ds.phase !== 'type') return;
    const lv = lvOf(cur());
    const answer = shownText(cur()[0], ds.lang, lv);
    if (ds.options[n] === answer) {
      btn.classList.add('yes');
      return right(ds.tries ? 'retry' : 'ok');
    }
    ds.tries++;
    ds.picked.push(n);
    btn.classList.add('no', 'shake'); btn.disabled = true;
    sfx.oops(); buzz(80);
    if (ds.tries < 2) {
      feed(`<div>👂 ${label('Not this one — listen again', g('ليست هذه — استمعي مرة أخرى', 'ليست هذه — استمع مرة أخرى'))}</div>${ruleLine(lv)}`, 'again');
      setTimeout(() => sayItem(true), 500);
      return;
    }
    record('miss');
    ds.phase = 'wait';
    document.querySelectorAll('.dopt').forEach((b) => { if (ds.options[Number(b.dataset.dopt)] === answer) b.classList.add('yes'); });
    feed(`<div>✍️ ${label('This is the right one:', 'هذه هي الصحيحة:')}</div><span class="dans" ${arAttr(ds.lang)}>${esc(answer)}</span>${ruleLine(lv)}
      <button class="dnext" data-d="next">▶</button>`, 'copy');
    setTimeout(() => sayItem(true), 500);
  }

  // ✍️ write mode
  function check() {
    if (!ds || ds.phase === 'wait' || ds.phase === 'done') return;
    const lv = lvOf(cur());
    const answer = cur()[0];
    const r = grade(ds.typed, answer, ds.lang, lv);
    if (r === 'empty') { sayItem(); return; }
    if (ds.phase === 'copy') {
      if (r === 'ok' || (r === 'almost' && !lv?.strict)) { flashPaper('good'); sfx.good(); ds.phase = 'wait'; setTimeout(next, 900); }
      else { flashPaper('bad'); sfx.oops(); buzz(60); }
      return;
    }
    if (r === 'ok') { flashPaper('good'); return right(ds.tries || ds.hinted ? 'retry' : 'ok'); }
    if (r === 'marks') { // letters right, harakat / tanween not yet
      ds.tries++;
      flashPaper('bad'); sfx.oops(); buzz(40);
      if (ds.tries < 2) {
        feed(`<div>🎵 ${label('The letters are right! Now check the harakat', g('الحروف صحيحة! انتبهي للحركات', 'الحروف صحيحة! انتبه للحركات'))}</div>`, 'almost');
        setTimeout(() => sayItem(true), 400);
        return;
      }
    } else if (r === 'almost' && !lv?.strict) {
      record('almost');
      ds.phase = 'wait';
      flashPaper('good'); sfx.good();
      feed(`<div>🟡 ${label('Almost! Look at the hamza / ة:', g('تقريباً! انتبهي للهمزة والتاء:', 'تقريباً! انتبه للهمزة والتاء:'))}</div>${diffHtml(ds.typed, answer, lv)}
        <button class="dnext" data-d="next">▶</button>`, 'almost');
      say([[ds.lang === 'ar' ? g('أحسنتِ، انتبهي للهمزة', 'أحسنت، انتبه للهمزة') : 'Almost!', ds.lang]]);
      return;
    } else {
      ds.tries++;
      flashPaper('bad'); sfx.oops(); buzz(80);
      if (ds.tries < 2) {
        feed(`<div>👂 ${label('Listen again and fix it', g('استمعي مرة أخرى وصحّحي', 'استمع مرة أخرى وصحّح'))}</div>${r === 'almost' || lv?.strict ? ruleLine(lv) : ''}`, 'again');
        setTimeout(() => sayItem(true), 500);
        return;
      }
    }
    record('miss');
    ds.phase = 'copy';
    feed(`<div>✍️ ${label('This is how we write it — now copy it:', g('هكذا نكتبها — انسخيها الآن:', 'هكذا نكتبها — انسخها الآن:'))}</div>${diffHtml(ds.typed, answer, lv)}${ruleLine(lv)}`, 'copy');
    ds.typed = '';
    paint();
    setTimeout(() => sayItem(true), 600);
  }

  function finish() {
    const score = ds.results.reduce((s, [, r]) => s + (r === 'ok' || r === 'almost' ? 1 : r === 'retry' ? 0.5 : 0), 0);
    const pct = score / ds.results.length;
    const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
    ds.score = score; ds.stars = stars; ds.phase = 'done';
    if (ds.mode === 'level') {
      const key = ds.how === 'choose' ? 'bestC' : 'best';
      const b = (D()[ds.lang][key] ||= {});
      b[ds.lv.id] = Math.max(b[ds.lv.id] || 0, stars);
    }
    touchStreak(P());
    persist();
    track.lesson(ds.mode === 'review' ? 'review' : 'write');
    go('dresult');
    if (stars) { addStars(stars); confetti(); sfx.win(); }
    const msg = ds.lang === 'ar'
      ? (stars >= 2 ? `${g('أحسنتِ', 'أحسنت')} يا ${kid()}!` : 'محاولة جميلة، هيا نتدرب مرة أخرى')
      : (stars >= 2 ? `Great job, ${P().name}!` : 'Good try! Let\'s practice again.');
    setTimeout(() => say([[msg, ds.lang]]), 500);
  }

  function dresult() {
    if (!ds) return dmap();
    const L = levels(ds.lang);
    const nextOpen = ds.mode === 'level' && ds.k + 1 < L.length && unlocked(ds.lang, ds.k + 1);
    const icon = { ok: '✅', almost: '🟡', retry: '🟠', miss: '❌' };
    const tryWrite = ds.mode === 'level' && ds.how === 'choose' && ds.stars >= 2;
    return `${topbar(ds.stars >= 2 ? label('Well done!', g('أحسنتِ!', 'أحسنتَ!')) : label('Good try!', 'محاولة جميلة!'), 'dmap')}
      <div class="dcol">
      <section class="dres">
        <div class="bigstars">${[1, 2, 3].map((n) => `<i class="${n <= ds.stars ? 'on' : ''}" style="animation-delay:${n * 0.25}s">★</i>`).join('')}</div>
        <p class="dscore"><b>${ds.score}</b> / ${ds.results.length}</p>
        ${ds.stars < 2 && ds.mode === 'level' ? `<p class="dtip">${label('Get 2 stars to open the next level', g('اجمعي نجمتين لفتح المستوى التالي', 'اجمع نجمتين لفتح المستوى التالي'))}</p>` : ''}
        ${tryWrite ? `<p class="dtip">${label('Now try to write them yourself! ✍️', g('الآن جرّبي أن تكتبيها بنفسك! ✍️', 'الآن جرّب أن تكتبها بنفسك! ✍️'))}</p>` : ''}
        <ul class="dlist" ${ds.lang === 'ar' ? 'dir="rtl" lang="ar"' : ''}>
          ${ds.results.map(([t, r]) => `<li data-dsay="${esc(t)}"><span>${icon[r]}</span>${esc(t)}</li>`).join('')}
        </ul>
        <div class="dact">
          ${tryWrite ? `<button class="pill go" data-dstart="write">✍️ ${label('Write', 'اكتب', 'tiny')}</button>` : `<button class="pill" data-dagain="1">🔁 ${label('Again', 'مرة أخرى', 'tiny')}</button>`}
          ${nextOpen ? `<button class="pill go" data-dlesson="${ds.k + 1}">▶ ${label('Next level', 'المستوى التالي', 'tiny')}</button>` : ''}
          <button class="pill" data-go="dmap">🗺️ ${label('Map', 'الخريطة', 'tiny')}</button>
        </div>
      </section>
      </div>`;
  }

  function onClick(t, d) {
    if (d.dlang) { P().dict.lang = d.dlang; persist(); ctx.render(); return true; }
    if (d.dlesson !== undefined) {
      lessonK = Number(d.dlesson);
      go('dlesson');
      const lang = P().dict.lang || 'ar';
      const lv = levels(lang)[lessonK];
      setTimeout(() => say([[lang === 'ar' ? lv.ar : lv.en, lang]]), 300);
      return true;
    }
    if (d.dstart) { start(P().dict.lang || 'ar', lessonK, 'level', d.dstart); return true; }
    if (d.dsay) { say([[d.dsay, P().dict.lang || 'ar']]); t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble'); return true; }
    if (d.dvid) { ctx.playVideo?.(d.dvid); return true; }
    if (d.dlocked) {
      sfx.oops();
      const en = P().dict.lang === 'en';
      say([[en ? 'Finish the level before with two stars' : g('أكملي المستوى السابق بنجمتين', 'أكمل المستوى السابق بنجمتين'), en ? 'en' : 'ar']]);
      return true;
    }
    if (d.dfix) { start(P().dict.lang || 'ar', 0, 'mistakes', 'write'); return true; }
    if (d.dreview) { start(P().dict.lang || 'ar', 0, 'review', 'write'); return true; }
    if (d.dagain) { start(ds.lang, ds.k, ds.mode, ds.how); return true; }
    if (d.dopt !== undefined) { choose(Number(d.dopt), t); return true; }
    if (d.k !== undefined && ds) { key(d.k); return true; }
    if (d.d === 'say') { sayItem(); return true; }
    if (d.d === 'slow') { sayItem(true); return true; }
    if (d.d === 'sayrule') {
      const lang = P().dict.lang || 'ar';
      const lv = levels(lang)[lessonK];
      say([[lang === 'ar' ? lv.tip.ar : lv.tip.en, lang], ...lv.tip.ex.map((w) => [w, lang])]);
      return true;
    }
    if (d.d === 'hint') { hint(); return true; }
    if (d.d === 'check') { check(); return true; }
    if (d.d === 'next') { next(); return true; }
    return false;
  }

  function onKey(e) {
    if (!ds || e.ctrlKey || e.metaKey || e.altKey) return;
    if (ds.how === 'choose') { const n = Number(e.key) - 1; if (n >= 0 && n < 3) { const b = document.querySelector(`[data-dopt="${n}"]`); if (b && !b.disabled) choose(n, b); } return; }
    if (e.key === 'Enter') { e.preventDefault(); check(); return; }
    if (e.key === 'Backspace') { e.preventDefault(); key('back'); return; }
    if (e.key.length === 1) { e.preventDefault(); key(e.key); }
  }

  return {
    screens: { dmap, dlesson, dplay, dresult },
    after: { dplay: paint },
    onClick, onKey,
    _test: { wrongChoices, grade, norm, shownText },
  };
}
