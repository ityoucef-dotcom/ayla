import { VIDEO_CATS, VIDEOS, LEARN_TOPICS, DHIKR, STICKERS, DUAS, videoAge } from './data.js';
import { createExtras } from './extras.js';
import { load, save, today, parseYouTubeId, allowedSeconds, fmtMin, inBedtime, newProfile, touchStreak, AVATARS, LIMIT_FOR_AGE,
  TIERS, AGES, thisYear, yearsOld, tierOf, ageFromYears, LANG_MODES, langModeOf, isBaby } from './store.js';
import { initVoice, say, stopVoice, setRate, sfx, unlockAudio, hasVoice, buzz, listVoices, setVoicePrefs, onVoices, goodVoice, setVoiceMode, hasRecordings, setSfxVolume, setNames } from './voice.js';
import { openPlayer, closePlayer, isPlayerOpen } from './player.js';
import { createDictation } from './dictation.js';
import { DICT_LEVELS } from './dictation-data.js';
import { setScene } from './scenes.js';
import * as GR from './growth.js';
import { WOTD } from './wotd-data.js';
import { ADAB, TASBIH, TASBIH_GOALS } from './islam-data.js';
import { removeKidPics } from './gallery.js';
import { createCar } from './car.js';
import { createFun } from './fun.js';
import { createGames } from './games.js';
import { createLife } from './life.js';
import { setSoundVolume, soundFor, playSound, stopSound } from './sounds.js';
import { refresh as refreshSaved, savedList, saveBlob, saveFromUrl, removeSaved, storageInfo, askPersist, cacheEverything, fmtSize } from './media.js';

const S = load();
const $app = document.getElementById('app');
let screen = S.profiles.length ? 'start' : 'onboard';
let params = {};
const STARS_PER_STICKER = 3;
const APP_VERSION = '5.6.1'; // keep in step with version.json and VERSION in sw.js
let liveVersion = null;   // the version on the website, once checked (see "updates")
const GUEST = newProfile({ name: '', lang: 'both' });

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const persist = () => save(S);
const P = () => S.profiles.find((p) => p.id === S.current) || GUEST;
const kid = () => P().nameAr || nameEn();
const nameEn = () => { const n = P().name || ''; return n ? n[0].toUpperCase() + n.slice(1) : ''; };
const g = (fem, masc) => (P().gender === 'boy' ? masc : fem); // Arabic speaks to a girl or a boy differently

// ---------- age group ----------
const tier = () => tierOf(P()); // 'tiny' 2–4 | 'early' 5–7 | 'junior' 8–12

// ---------- language helpers ----------
// lang = which languages the child learns (ar | en | both); uiLang = the main one: it comes first, and sets the direction
const wantAr = () => P().lang !== 'en';
const wantEn = () => P().lang !== 'ar';
const uiAr = () => (P().lang === 'both' ? P().uiLang !== 'en' : P().lang !== 'en');
function speakPair(ar, en) {
  const parts = [];
  if (wantAr() && ar) parts.push([ar, 'ar']);
  if (wantEn() && en) parts.push([en, 'en']);
  if (!parts.length) parts.push(ar ? [ar, 'ar'] : [en, 'en']);
  if (!uiAr()) parts.reverse(); // English-first children hear English first
  return say(parts);
}
// a Latin name inside an Arabic sentence (or the other way round) is isolated, so its letters and the punctuation stay in place
function iso(html) {
  const names = [...new Set([P().nameAr, P().name, nameEn()].filter((n) => n && n.length > 1).map(esc))].sort((a, b) => b.length - a.length);
  if (!names.length) return html;
  const re = new RegExp(names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  return html.replace(re, (m) => `<bdi>${m}</bdi>`);
}
function label(en, ar, cls = '') {
  const l = P().lang;
  // each line carries its own direction, so "Good evening, Ayla!" keeps its "!" at the end inside an Arabic page, and the other way round
  const A = (tag) => `<${tag} lang="ar" dir="rtl"><span class="arx">${iso(esc(ar))}</span></${tag}>`, E = (tag) => `<${tag} lang="en" dir="ltr">${iso(esc(en))}</${tag}>`;
  if (l === 'ar') return `<span class="lbl ${cls}">${A('b')}</span>`;
  if (l === 'en') return `<span class="lbl ${cls}">${E('b')}</span>`;
  return `<span class="lbl ${cls}">${uiAr() ? A('b') + E('small') : E('b') + A('small')}</span>`;
}
function applyDir() {
  // the parent zone is written English-first for grown-ups, so it always reads left-to-right
  const rtl = screen !== 'parent' && uiAr();
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.documentElement.lang = rtl ? 'ar' : 'en';
}

// ---------- mascot ----------
function mascot(mood = 'happy', size = 120) {
  const sleepy = mood === 'sleep';
  const eyes = sleepy
    ? `<path d="M38 58 q8 6 16 0" class="m-line"/><path d="M66 58 q8 6 16 0" class="m-line"/>`
    : `<g class="m-eyes"><ellipse cx="46" cy="58" rx="6" ry="7.5" fill="#3b2a4a"/><ellipse cx="74" cy="58" rx="6" ry="7.5" fill="#3b2a4a"/>
       <circle cx="48" cy="55" r="2.2" fill="#fff"/><circle cx="76" cy="55" r="2.2" fill="#fff"/></g>`;
  const mouth = sleepy ? `<ellipse cx="60" cy="76" rx="4" ry="3" fill="#c0587a"/>`
    : mood === 'wow' ? `<ellipse cx="60" cy="77" rx="7" ry="8" fill="#c0587a"/>`
    : `<path d="M48 72 q12 13 24 0" fill="#c0587a"/>`;
  return `<svg class="mascot ${sleepy ? 'is-sleep' : ''}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="40" cy="26" rx="10" ry="24" fill="#ffd1e0" transform="rotate(-12 40 26)"/><ellipse cx="40" cy="28" rx="5" ry="16" fill="#ff9ec0" transform="rotate(-12 40 28)"/>
    <ellipse cx="80" cy="26" rx="10" ry="24" fill="#ffd1e0" transform="rotate(12 80 26)"/><ellipse cx="80" cy="28" rx="5" ry="16" fill="#ff9ec0" transform="rotate(12 80 28)"/>
    <circle cx="60" cy="66" r="40" fill="#ffe3ec"/>
    <circle cx="34" cy="72" r="7" fill="#ffb3c9" opacity=".8"/><circle cx="86" cy="72" r="7" fill="#ffb3c9" opacity=".8"/>
    ${eyes}${mouth}
    <path d="M60 30 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#ffc83d"/>
  </svg>`;
}

// ---------- frame ----------
// one arrow shape, turned around by CSS in right-to-left layouts ([dir="rtl"] .barrow)
const BACK_ARROW = `<svg class="barrow" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4.5 7.5 12l7.5 7.5" fill="none" stroke="#3b2a4a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function topbar(title = '', back = 'home') {
  const left = screen === 'home'
    ? `<button class="iconbtn lock" data-hold="quick" aria-label="Parents (hold)">⚙️</button>
       <button class="iconbtn me" data-go="start" aria-label="Change child">${P().avatar}</button>`
    : `<button class="iconbtn back" data-go="${back}" aria-label="Back">${BACK_ARROW}</button>`;
  // 2–4 year-olds see no score: rewards are instant (sound, confetti, stickers), never a number to chase
  const stars = tier() === 'tiny' ? '<span class="stars-space"></span>' : `<button class="stars" data-go="stickers" aria-label="Stars">⭐ <b>${P().stars}</b></button>`;
  return `<header class="topbar">${left}
    <div class="title">${title}</div>
    ${stars}
  </header>`;
}

// calm mode (parent setting) or the device's "reduce motion": no confetti, no bouncing, softer sounds
const calm = () => !!S.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
function applyCalm() {
  document.body.classList.toggle('calm', !!S.calm);
  setSfxVolume(S.sfxOn === false ? 0 : S.calm ? 0.45 : 1);
  setSoundVolume(S.sfxOn === false ? 0 : S.calm ? 0.45 : 1);
}

function render() {
  try { setNames([P().nameAr, P().name, nameEn()]); } catch { /* no child yet */ }
  applyDir();
  applyCalm();
  document.body.classList.remove('tier-tiny', 'tier-early', 'tier-junior');
  if (!['start', 'onboard', 'parent'].includes(screen)) document.body.classList.add(`tier-${tier()}`);
  setScene(screen);
  const fn = SCREENS[screen] || SCREENS.home;
  $app.innerHTML = fn();
  $app.dataset.screen = screen;
  showUpdateBar();
  window.scrollTo(0, 0);
  AFTER[screen]?.();
}
function go(name, p = {}) {
  if (SCHOOL_SCREENS.includes(name) && !school) {
    loadSchool().then(() => go(name, p), () => toast(`📶 ${label('Please connect to the internet once', 'اتصل بالإنترنت مرة واحدة')}`));
    return;
  }
  stopGames();
  tas = { n: 0 };
  document.querySelector('.sheet')?.remove();
  screen = name; params = p;
  render();
}

// ---------- growth: what the child learns (see growth.js) ----------
GR.setTopicSizes(Object.fromEntries(LEARN_TOPICS.map((t) => [t.id, t.items.length])));
const real = () => P() !== GUEST;
const track = {
  answer(skill, ok) { if (!real()) return; GR.answer(P(), skill, ok); persist(); },
  lesson(kind) { if (!real()) return; const b = GR.lesson(P(), kind); persist(); celebrate(b); },
  reviewMiss(lang, w) { if (real()) GR.reviewMiss(P(), lang, w); },
  reviewHit(lang, w) { if (real()) GR.reviewHit(P(), lang, w); },
  due: (lang) => GR.dueReviews(P(), lang),
  week: () => GR.weekDays(P()),
};
// 2–4: a wrong tap gets a soft "boop", not a sad sound
const oops = () => (tier() === 'tiny' ? sfx.tap() : sfx.oops());
// a game counts as a finished lesson every 5 rounds solved (with or without a second try)
const gameRun = {};
function gameRight(kind) { gameRun[kind] = (gameRun[kind] || 0) + 1; if (gameRun[kind] % 5 === 0) track.lesson('game'); }
function celebrate(list) {
  if (!list?.length || tier() === 'tiny') return; // 2–4: no badges to chase (they are still kept for later)
  list.forEach((b, k) => setTimeout(() => showBadgeToast(b), 1900 + k * 3000));
}
function showBadgeToast(b) {
  sfx.sticker();
  const t = document.createElement('div');
  t.className = 'sticker-toast badge-toast';
  t.innerHTML = `<span>${b.e}</span>${label('New badge!', 'وسام جديد!')}<small>${label(b.en, b.ar, 'tiny')}</small>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

const dict = createDictation({
  track,
  P, esc, label, topbar, persist, say, sfx, buzz, confetti, go, kid, g, touchStreak, render: () => render(),
  addStars: (n) => { for (let k = 0; k < n; k++) addStar(true); },
  playVideo(id) { // "watch the lesson" from a Listen & Write rule card
    const v = allVideos().find((x) => x.id === id);
    if (v) { stopVoice(); openPlayer([v], 0, playHooks()); }
  },
});

// The Study corner (8–12) is only downloaded and started the first time a child opens it:
// younger children never pay for its code and lessons.
const SCHOOL_SCREENS = ['study', 'sread', 'spass', 'sseerah', 'schap', 'squiz'];
let school = null, schoolLoading = null;
function loadSchool() {
  return schoolLoading || (schoolLoading = import('./school.js').then(({ createSchool }) => {
    school = createSchool({
      P, esc, label, topbar, say, sfx: { ...sfx, oops: () => oops() }, buzz, confetti, go, track, wantAr, wantEn, uiAr,
      persist, addStar: () => addStar(true), render: () => render(),
    });
    Object.assign(SCREENS, school.screens);
  }).catch((e) => { schoolLoading = null; throw e; }));
}

const extras = createExtras({
  track, gameRight, tier: () => tier(),
  P, esc, label, topbar, say, speakPair, sfx: { ...sfx, oops: () => oops() }, buzz, confetti, go, kid, g, wantAr, wantEn, LEARN_TOPICS, nameEn,
  addStar: () => addStar(), praise: () => pick(PRAISE()), render: () => render(),
});

const fun = createFun({
  track, gameRight, tier: () => tier(), stopVoice, mascot: (m, sz) => mascot(m, sz), isBaby: () => isBaby(P()),
  P, esc, label, topbar, say, speakPair, sfx: { ...sfx, oops: () => oops() }, buzz, confetti, go, kid, g, wantAr, wantEn, LEARN_TOPICS, nameEn,
  addStar: () => addStar(), praise: () => pick(PRAISE()), render: () => render(),
});

const games = createGames({
  track, gameRight, tier: () => tier(), stopVoice,
  P, label, topbar, say, speakPair, sfx: { ...sfx, oops: () => oops() }, buzz, confetti, g, wantAr, wantEn, LEARN_TOPICS,
  addStar: () => addStar(), praise: () => pick(PRAISE()), render: () => render(),
});

const life = createLife({
  track, gameRight, tier: () => tier(), stopVoice, params: () => params, sayLabels: () => S.sayLabels !== false,
  videoGrid: (l, c) => videoGrid(l, c), videosFor: (c) => videosFor(c),
  P, esc, label, topbar, say, speakPair, sfx: { ...sfx, oops: () => oops() }, buzz, confetti, go, g, LEARN_TOPICS,
  addStar: () => addStar(), praise: () => pick(PRAISE()), render: () => render(),
});

const car = createCar({
  P, esc, label, topbar, say, stopVoice, wantAr, wantEn, uiAr, kid, nameEn, g, sfx, render: () => render(),
});

// ---------- screens ----------
const SCREENS = {
  // first time (or "add a child"): ask the name
  onboard() {
    const f = params.form || (params.form = { name: '', nameAr: '', gender: 'girl', years: 3, avatar: AVATARS[0], langMode: 'arEn' });
    const opt = (key, val, html) => `<button class="opt ${f[key] === val ? 'on' : ''}" data-ob="${key}" data-val="${val}">${html}</button>`;
    return `<div class="onboard">
      ${S.profiles.length ? `<button class="iconbtn back ob-back" data-go="start" aria-label="Back">${BACK_ARROW}</button>` : ''}
      <div class="ob-hello"><div class="bounce">${mascot('happy', 110)}</div>
        <div class="bubble big"><b lang="ar">ما اسمك؟</b><small>What's your name?</small></div></div>
      <div class="obcard">
        <input id="obName" class="bigin" placeholder="Name · الاسم" maxlength="20" value="${esc(f.name)}" autocomplete="off" enterkeyhint="done">
        <input id="obNameAr" class="bigin small" placeholder="الاسم بالعربية (اختياري)" dir="rtl" maxlength="20" value="${esc(f.nameAr)}" autocomplete="off">
        <p class="obq">${'<b lang="ar">أنا</b> · I am'}</p>
        <div class="opts two">${opt('gender', 'girl', '👧<span><b lang="ar">بنت</b><small>Girl</small></span>')}${opt('gender', 'boy', '👦<span><b lang="ar">ولد</b><small>Boy</small></span>')}</div>
        <p class="obq"><b lang="ar">كم عمرك؟</b> · How old?</p>
        <div class="agepick">${AGES.map((y) => `<button class="opt age ${Number(f.years) === y ? 'on' : ''}" data-ob="years" data-val="${y}"><b>${y}</b></button>`).join('')}</div>
        <p class="muted center">${Number(f.years) < 2 ? '👶 Baby corner, with a grown-up · <span lang="ar">ركن الصغير، مع أحد الكبار</span>'
          : `${TIERS[y2tier(f.years)].e} ${TIERS[y2tier(f.years)].en} · <span lang="ar">${TIERS[y2tier(f.years)].ar}</span>`}</p>
        <p class="obq"><b lang="ar">اختر صورتك</b> · Pick your friend</p>
        <div class="avatars">${AVATARS.map((a) => `<button class="av ${f.avatar === a ? 'on' : ''}" data-ob="avatar" data-val="${a}">${a}</button>`).join('')}</div>
        <p class="obq"><b lang="ar">اللغة</b> · Language</p>
        <div class="opts two">${opt('langMode', 'ar', '<span><b lang="ar">العربية</b><small>Arabic only</small></span>')}${opt('langMode', 'arEn', '<span><b lang="ar">العربية + English</b><small>Arabic first</small></span>')}
          ${opt('langMode', 'enAr', '<span><b>English + العربية</b><small>English first</small></span>')}${opt('langMode', 'en', '<span><b>English</b><small lang="ar">الإنجليزية فقط</small></span>')}</div>
        <p class="oberr" id="obErr"></p>
        <button class="bigbtn" data-action="ob-save">${'<b lang="ar">هيا بنا!</b> Let\'s go! 🚀'}</button>
      </div>
    </div>`;
  },

  // who is playing?
  start() {
    return `<div class="start">
      <div class="bounce">${mascot('happy', 120)}</div>
      <h1 class="kidname"><span lang="ar">من يلعب اليوم؟</span><span>Who is playing?</span></h1>
      <section class="who">
        ${S.profiles.map((p) => `<button class="whoc" data-pick="${p.id}">
          <span class="wav">${p.avatar}</span><b ${/[؀-ۿ]/.test(p.nameAr || p.name) ? 'lang="ar"' : ''}>${esc(p.nameAr || p.name)}</b>
          <small>${tierOf(p) === 'tiny' ? '🌱'.repeat(Math.min(3, 1 + Math.floor(GR.grow(p).lessons / 10))) : `⭐ ${p.stars}${GR.weekDays(p) ? ` · 📅 ${GR.weekDays(p)}/7` : ''}`}</small></button>`).join('')}
        <button class="whoc add" data-go="onboard"><span class="wav">➕</span><b lang="ar">طفل جديد</b><small>New child</small></button>
      </section>
      <p class="hint">بسم الله · Bismillah</p>
    </div>`;
  },

  home() {
    const big = P().age === 'big';
    const t = tier();
    if (t === 'tiny') return isBaby(P()) ? fun.screens.baby() : homeTiny();
    if (t === 'junior') return homeJunior();
    const tiles = [
      ...(big ? [['dmap', '✍️', 'Listen & Write', 'استمع واكتب', '#4b7bec', 'wide']] : []),
      ['videos', '🎬', 'Videos', 'فيديو', '#ff6b6b'],
      ['learn', '🦁', 'Learn', 'تعلّم', '#ff9f43'],
      ['islam', '🕌', 'Islam', 'إسلامي', '#10ac84'],
      ['play', '🎈', 'Play', 'العب', '#54a0ff'],
      ['life', '🌱', 'Life skills', 'مهارات الحياة', '#20bf6b', 'wide'],
      ['stories', '📖', 'Stories', 'حكايات', '#8854d0'],
      ['draw', '🖍️', 'Draw', 'ارسم', '#ee5a8f'],
      ...(S.musicFree ? [] : [['music', '🎹', 'Music', 'موسيقى', '#0fb9b1']]),
      ['stickers', '🦄', 'Stickers', 'ملصقاتي', '#f7b731'],
    ];
    const h = new Date().getHours();
    const [gAr, gEn] = h >= 4 && h < 12 ? ['صباح الخير', 'Good morning'] : h < 18 ? ['مساء الخير', 'Good afternoon'] : ['مساء الخير', 'Good evening'];
    const w = wordOfDay();
    return `${topbar()}
      <section class="hello">
        <div class="wiggle">${mascot('happy', 86)}</div>
        <div class="bubble" data-action="greet">${label(`${gEn}, ${nameEn()}!`, `${gAr} يا ${kid()}!`)}${weekBadge()}</div>
        ${wotdCard(w)}
      </section>
      ${planCard()}
      <section class="htiles">
        ${tiles.map(([id, e, en, ar, c, cls = ''], k) => `
          <button class="htile ${cls}" style="--c:${c};--d:${(k % 4) * 0.4}s" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}">
            <span class="hbadge"><span class="he">${e}</span></span>${label(en, ar)}
          </button>`).join('')}
      </section>
      ${fun.surpriseBtn()}`;
  },

  videos() {
    const saved = savedList();
    // only the categories that have videos for this child (age + language); offline keeps them all
    const cats = [...(saved.length ? [SAVED_CAT] : []), ...VIDEO_CATS.filter((c) => !c.islam && c.id !== 'islam' && (!c.big || P().age === 'big')
      && (!navigator.onLine || videosFor(c.id).length))];
    let cat = params.cat || (!navigator.onLine && saved.length ? 'saved' : 'animals');
    if (!cats.some((c) => c.id === cat)) cat = cats[0]?.id || 'animals';
    const list = videosFor(cat);
    return `${topbar(label('Videos', 'فيديو'))}
      <nav class="chips" role="tablist">
        ${cats.map((c) => `
          <button class="chip ${c.id === cat ? 'on' : ''}" style="--c:${c.color}" data-cat="${c.id}" data-say-ar="${c.ar}" data-say-en="${c.en}">
            <span>${c.emoji}</span>${label(c.en, c.ar, 'tiny')}
          </button>`).join('')}
      </nav>
      ${offlineNote()}
      ${videoGrid(list, cat)}`;
  },

  learn() {
    const quiz = [
      ...(wantAr() ? [['arabic', 'أ', 'My letters', 'حروفي', '#10ac84']] : []),
      ['find', '🔎', 'Find it!', 'أين هو؟', '#ff9f43'],
      ['count', '🔢', 'Count it!', 'كم عددها؟', '#20bf6b'],
      ['sounds', '🐮', 'Who says?', 'من يقول؟', '#eb3b5a'],
      ['shadow', '🌑', 'Shadows', 'لمن الظل؟', '#3b2a4a'],
      ['sort', '🧺', 'Sort it!', 'رتّبها', '#8854d0'],
      ...(tier() !== 'tiny' ? [['odd', '🤔', 'Odd one out', 'أيّها مختلف؟', '#fa8231']] : []),
      ...(P().age === 'big' ? [['math', '➕', 'Math stars', 'نجوم الحساب', '#f7b731']] : []),
    ];
    return `${topbar(label('Learn', 'تعلّم'))}
      <h2 class="sect">🧠 ${label('Quiz corner', 'ركن المسابقات')}</h2>
      <section class="deen quizc">${quiz.map(([id, e, en, ar, c]) => `<button class="deent clay" style="--c:${c}" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}">
        <span class="de ${/[؀-ۿ]/.test(e) ? 'letter' : ''}">${e}</span>${label(en, ar, 'tiny')}</button>`).join('')}</section>
      <h2 class="sect">🃏 ${label('Picture cards', 'بطاقات الصور')}</h2>
      <section class="tiles small">
        ${LEARN_TOPICS.filter(topicVisible).map((t) => `
          <button class="tile ltile" style="--c:${t.color}" data-topic="${t.id}" data-say-ar="${t.ar}" data-say-en="${t.en}">
            <span class="tile-emoji ${/[A-Za-z؀-ۿ]/.test(t.emoji) ? 'letter' : ''}">${t.emoji}</span>${label(t.en, t.ar)}
            <span class="lcount">${t.items.length}</span>
          </button>`).join('')}
      </section>`;
  },

  card() {
    const t = LEARN_TOPICS.find((x) => x.id === params.topic);
    const i = params.i || 0;
    const it = t.items[i];
    return `${topbar(label(t.en, t.ar), 'learn')}
      <section class="cardview" style="--c:${t.color}">
        <button class="bigcard pop-in" data-action="say-card">${cardFace(it)}</button>
      </section>
      <div class="cardrow" style="--c:${t.color}">
        <button class="arrow prev" data-step="-1" aria-label="Previous">◀</button>
        <div class="cardname">${cardName(t, it)}</div>
        <button class="arrow next" data-step="1" aria-label="Next">▶</button>
      </div>
      <div class="dots">${t.items.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="cardacts">
        <button class="pill ${cardAuto ? 'go' : ''}" data-action="card-auto">${cardAuto ? '⏸' : '▶'} ${label('Show me all', 'اعرض الكل', 'tiny')}</button>
        ${t.noQuiz ? '' : `<button class="pill" data-action="card-quiz">🎯 ${label('Find it!', 'أين هو؟', 'tiny')}</button>`}
      </div>`;
  },

  islam() {
    const list = videosFor('islam');
    const quran = videosFor('quran');
    return `${topbar(label('Islam', 'إسلامي'))}
      <h2 class="sect">${label('Lovely words', 'كلمات جميلة')}</h2>
      <section class="dhikr">
        ${DHIKR.map((d, k) => `<button class="dcard" data-dhikr="${k}"><span class="de">${d.e}</span>
          <b lang="ar">${esc(d.ar)}</b>${wantEn() ? `<small>${esc(d.tr)}</small>` : ''}</button>`).join('')}
      </section>
      <button class="jcont tasgo clay" data-go="tasbih" style="--c:#10ac84" data-say-ar="التسبيح" data-say-en="Tasbih">
        <span class="je">📿</span>${label('Tasbih counter', 'عدّاد التسبيح')}</button>
      ${fun.deenTiles()}
      <h2 class="sect">🌷 ${label('My good manners', 'آدابي')}</h2>
      <section class="adab">
        ${ADAB.map((x, k) => `<button class="adabc clay" data-adab="${k}"><span class="de">${x.e}</span>
          ${label(x.tEn, x.tAr, 'tiny')}</button>`).join('')}
      </section>
      <h2 class="sect">🤲 ${label('My daily duas', 'أدعيتي اليومية')}</h2>
      <section class="duas">
        ${DUAS.map((x, k) => `<button class="duac" data-dua="${k}"><span class="de">${x.e}</span>
          <span class="dt"><b lang="ar">${esc(x.ar)}</b>${wantEn() ? `<small>${esc(x.t)} · ${esc(x.en)}</small>` : ''}</span></button>`).join('')}
      </section>
      ${offlineNote()}
      ${quran.length ? `<h2 class="sect">📗 ${label('Quran', 'القرآن الكريم')}</h2>${videoGrid(quran, 'quran')}` : ''}
      <h2 class="sect">${label('Videos', 'فيديو')}</h2>
      ${videoGrid(list, 'islam')}`;
  },

  tasbih() {
    const k = params.tk || 0, x = TASBIH[k];
    const goal = P().tasbihGoal || 10;
    const R = 120, dots = Array.from({ length: goal }, (_, i) => {
      const a = (i / goal) * Math.PI * 2 - Math.PI / 2;
      return `<circle cx="${(150 + R * Math.cos(a)).toFixed(1)}" cy="${(150 + R * Math.sin(a)).toFixed(1)}" r="${goal > 20 ? 7 : 11}"/>`;
    }).join('');
    return `${topbar(label('Tasbih', 'التسبيح'), 'islam')}
      <nav class="chips tchips">${TASBIH.map((t, i) => `<button class="chip ${i === k ? 'on' : ''}" style="--c:${t.c}" data-tk="${i}">
        <b lang="ar" dir="rtl">${t.ar}</b>${wantEn() ? `<small>${t.tr}</small>` : ''}</button>`).join('')}</nav>
      <div class="tgoals">${TASBIH_GOALS.map((n) => `<button class="pill ${n === goal ? 'go' : ''}" data-tgoal="${n}">× <bdi>${n}</bdi></button>`).join('')}</div>
      <button class="tbead" data-action="tasbih" style="--c:${x.c}" aria-label="${x.tr}">
        <svg viewBox="0 0 300 300" class="tring" aria-hidden="true">${dots}</svg>
        <span class="tin"><span class="tcount">0</span><b lang="ar" dir="rtl">${x.ar}</b>${wantEn() ? `<small>${x.tr}</small>` : ''}</span>
      </button>
      <p class="tnote">${label('Tap the circle each time you say it', 'اضغط على الدائرة كلما قلتها')}</p>`;
  },

  play() {
    // v5.5: real games to play; the quiz games moved to Learn → "Quiz corner"
    const gms = [
      ['feed', '🐰', 'Feed me!', 'أطعمني!', 't-orange'],
      ['fish', '🎣', 'Fishing', 'صيد السمك', 't-blue'],
      ['garden', '🌷', 'Peekaboo garden', 'حديقة المفاجآت', 't-green'],
      ['puzzle', '🧩', 'Puzzle', 'لغز الصور', 't-purple'],
      ['catch', '🧺', 'Catch the fruit', 'التقط الفاكهة', 't-red'],
      ['trace', '✏️', 'Trace it', 'تتبّع الحرف', 't-yellow'],
      ['pairs', '🃏', 'Pairs', 'الأزواج', 't-ink'],
      ['bubbles', '🫧', 'Bubbles', 'فقاعات', 't-blue'],
      ...(tier() === 'tiny' ? [['btap', '🐮', 'Tap & hear', 'المس واسمع', 't-orange'], ['bpeek', '🙈', 'Peekaboo', 'أين هو؟', 't-purple']] : []),
    ];
    const music = tier() === 'tiny' && !S.musicFree
      ? `<button class="tile t-green" data-go="music" data-say-ar="موسيقى" data-say-en="Music"><span class="tile-emoji">🎹</span>${label('Music', 'موسيقى')}</button>` : '';
    return `${topbar(label('Play', 'العب'))}
      <section class="tiles">
        ${gms.map(([id, e, en, ar, cls]) => `<button class="tile ${cls}" data-game="${id}" data-say-ar="${ar}" data-say-en="${en}">
          <span class="tile-emoji">${e}</span>${label(en, ar)}</button>`).join('')}${music}
      </section>
      <button class="jcont clay qcgo" data-go="learn" style="--c:#ff9f43" data-say-ar="ركن المسابقات" data-say-en="Quiz corner">
        <span class="je">🧠</span>${label('Quiz corner is in Learn', 'ركن المسابقات في تعلّم')}</button>`;
  },

  find() {
    return `${topbar(label('Find it!', 'أين هو؟'), 'learn')}
      <div class="ask" data-action="repeat-ask"><span class="ear">🔊</span><span id="askText"></span></div>
      <section class="choices" id="choices"></section>`;
  },

  bubbles() {
    return `${topbar(label('Bubbles', 'فقاعات'), 'play')}<section class="pond" id="pond"></section>`;
  },

  pairs() {
    return `${topbar(label('Pairs', 'الأزواج'), 'play')}<section class="pairs" id="pairs"></section>`;
  },

  stickers() {
    const st = P().stars;
    const unlocked = Math.min(STICKERS.length, Math.floor(st / STARS_PER_STICKER));
    const next = STARS_PER_STICKER - (st % STARS_PER_STICKER);
    const got = real() ? GR.grow(P()).badges : [];
    return `${topbar(label('My stickers', 'ملصقاتي'))}
      <h2 class="shead">${label('My garden', 'حديقتي')}</h2>
      <section class="garden big" aria-label="My garden">${gardenHtml(GR.plants(P()))}</section>
      <p class="sticker-hint">${label('Every lesson you finish plants a flower 🌷', 'كل درس تنهيه يزرع زهرة 🌷', 'tiny')}</p>
      <h2 class="shead">${label('My badges', 'أوسمتي')} <small>${got.length}/${GR.BADGES.length}</small></h2>
      <section class="badges">
        ${GR.BADGES.map((b) => `<div class="badge ${got.includes(b.id) ? 'got' : ''}"><span class="bge">${b.e}</span>${label(b.en, b.ar, 'tiny')}</div>`).join('')}
      </section>
      <h2 class="shead">${label('My stickers', 'ملصقاتي')}</h2>
      <p class="sticker-hint">⭐ ${st} · ${unlocked < STICKERS.length ? `${'⭐'.repeat(next)} ➜ 🎁` : '🏆'}</p>
      <section class="stickers">
        ${STICKERS.map((s, k) => `<button class="sticker ${k < unlocked ? 'got' : ''}" data-sticker="${k}">${k < unlocked ? s : '❓'}</button>`).join('')}
      </section>`;
  },

  rest() {
    const bed = params.reason === 'bed';
    return `<div class="rest">
      <div class="moon">🌙</div>
      ${mascot('sleep', 150)}
      <h1>${label(bed ? `Good night, ${P().name}` : `Time to rest, ${P().name}`, bed ? `${g('تصبحين', 'تصبح')} على خير يا ${kid()}` : `وقت الراحة يا ${kid()}`)}</h1>
      <p>${label('Great job today! See you later 💛', `${g('أحسنتِ', 'أحسنتَ')} اليوم! نلتقي لاحقاً 💛`)}</p>
      ${S.profiles.length > 1 ? `<div class="rest-acts"><button class="pill" data-go="start">👫 ${label('Other child', 'طفل آخر', 'tiny')}${bed ? '' : ' 🔒'}</button></div>` : ''}
      <button class="iconbtn lock rest-lock" data-hold="parent" aria-label="Parents (hold)">⚙️</button>
    </div>`;
  },

  ...dict.screens,
  ...extras.screens,
  ...car.screens,
  ...fun.screens,
  ...games.screens,
  ...life.screens,

  parent() {
    const pk = S.profiles.find((p) => p.id === params.pk) || S.profiles.find((p) => p.id === S.current) || S.profiles[0];
    params.pk = pk?.id;
    const all = [...VIDEOS, ...S.custom];
    const used = pk ? Math.floor(pk.usage.seconds / 60) : 0;
    const allowed = pk ? allowedSeconds(S, pk) : Infinity;
    const lvRows = (lang) => DICT_LEVELS[lang].map((lv) => {
      const st = Math.max(pk.dict[lang].best[lv.id] || 0, pk.dict[lang].bestC?.[lv.id] || 0);
      return `<span class="lvchip ${st ? 'done' : ''}" title="${esc(lv.en)}">${lv.icon} ${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>`;
    }).join('');
    const mistakes = pk ? [...Object.entries(pk.dict.ar.mistakes), ...Object.entries(pk.dict.en.mistakes)].sort((a, b) => b[1] - a[1]) : [];
    return `<div class="parent">
      <header class="phead"><h1>👪 Parents · الوالدين</h1><button class="pbtn primary" data-action="parent-exit">Done · تم</button></header>
      ${!S.pin && S.profiles.some((p) => p.age === 'big') ? `<div class="pcard pwarn"><h2>⚠️ Please set a PIN · ضع رقمًا سريًا</h2>
        <p>A child aged 6–10 can solve the multiplication question and open this area. Set a 4-digit PIN that only grown-ups know.</p>
        <div class="row2"><input id="pPinTop" inputmode="numeric" maxlength="4" placeholder="4-digit PIN" autocomplete="off">
        <button class="pbtn primary" data-action="set-pin" data-pin-input="pPinTop">Save PIN</button></div></div>` : ''}

      <div class="pcard"><h2>Children · الأطفال</h2>
        <div class="kids">${S.profiles.map((p) => `<button class="kidc ${p.id === pk?.id ? 'on' : ''}" data-pk="${p.id}">
          <span>${p.avatar}</span><b>${esc(p.name)}</b><small>${yearsOld(p) ? `${yearsOld(p)} y` : TIERS[tierOf(p)].years} · ⭐${p.stars}</small></button>`).join('')}
          <button class="kidc add" data-action="add-child"><span>➕</span><b>Add</b><small>إضافة</small></button></div>
      </div>

      ${pk ? `<div class="pcard"><h2>${pk.avatar} ${esc(pk.name)} – settings · الإعدادات</h2>
        <div class="row2"><label>Name<input id="pName" value="${esc(pk.name)}" maxlength="20"></label>
        <label>الاسم بالعربية<input id="pNameAr" value="${esc(pk.nameAr)}" maxlength="20" dir="rtl"></label></div>
        <div class="seg" data-seg="gender">${[['girl', '👧 Girl · بنت'], ['boy', '👦 Boy · ولد']].map(([v, t]) => `<button class="${pk.gender === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <h3>Age · العمر</h3>
        ${yearsOld(pk) ? '' : `<p class="muted pnote">⚠️ Tap ${esc(pk.name)}'s age so the app can fit the screens to it.</p>`}
        <div class="seg wrap" data-seg="years">${AGES.map((y) => `<button class="${yearsOld(pk) === y ? 'on' : ''}" data-val="${y}">${y}</button>`).join('')}</div>
        <p class="muted">Screens for: <b>${TIERS[tierOf(pk)].e} ${TIERS[tierOf(pk)].en} (${TIERS[tierOf(pk)].years})</b>${pk.tier && pk.tier !== 'auto' ? ' – chosen by hand' : ' – from the age, moves up by itself each year'}.
          Content: ${pk.age === 'big' ? '6+ (with Listen &amp; Write)' : '2–5'}.</p>
        <div class="seg wrap" data-seg="tier">${[['auto', 'Auto (from age)'], ...Object.entries(TIERS).map(([k, t]) => [k, `${t.e} ${t.years}`])].map(([v, t]) => `<button class="${(pk.tier || 'auto') === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <div class="seg" data-seg="avatar">${AVATARS.map((a) => `<button class="${pk.avatar === a ? 'on' : ''}" data-val="${a}">${a}</button>`).join('')}</div>
        <h3>Language · اللغة</h3>
        <div class="seg wrap" data-seg="langMode">${[['ar', 'العربية'], ['arEn', 'العربية + English'], ['enAr', 'English + العربية'], ['en', 'English']].map(([v, t]) => `<button class="${langModeOf(pk) === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <p class="muted">The first language is the main one: it is shown big, spoken first, and sets the page direction (right-to-left for Arabic).</p>
        <h3>Numbers · الأرقام</h3>
        <div class="seg wrap" data-seg="digits">${[['both', '1 2 3 + ١ ٢ ٣'], ['western', '1 2 3'], ['arabic', '١ ٢ ٣']].map(([v, t]) => `<button class="${(pk.digits || 'both') === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <div class="seg" data-seg="rate">${[[0.7, '🐢 Slow'], [0.85, '🙂 Normal'], [1, '🐇 Fast']].map(([v, t]) => `<button class="${pk.rate === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <h3>🔊 Voice · الصوت</h3>
        <div class="seg" data-seg="voiceMode">${[['rec', '🎙️ Human voice (recorded)'], ['device', '📱 Phone voice']].map(([v, t]) => `<button class="${(S.voiceMode || 'rec') === v ? 'on' : ''}" data-val="${v}">${t}</button>`).join('')}</div>
        <p class="muted">${(S.voiceMode || 'rec') === 'rec' ? (hasRecordings() ? '✅ Every word and sentence is read by a natural recorded voice. A name other than Ayla is left out of the sentence so the voice stays natural.' : '⏳ Recordings not loaded yet (needs internet the first time).') : 'The phone voice reads everything. Tap a voice to hear it:'}</p>
        ${['ar', 'en'].map((lg) => { const vs = listVoices(lg); return `<p class="muted">${lg === 'ar' ? 'Arabic voice · الصوت العربي' : 'English voice'}${vs.length && !goodVoice(lg) ? ' – ⚠️ only a robot-like voice on this device (see tips below)' : ''}</p>
          <div class="seg vseg">${vs.length ? vs.map((v) => `<button class="${v.on ? 'on' : ''}" data-voice="${esc(v.id)}" data-vlang="${lg}">${v.good ? '⭐ ' : ''}${esc(v.name)}</button>`).join('') : `<span class="muted">⚠️ ${hasVoice(lg) ? 'phone voice' : 'no voice found'}</span>`}</div>`; }).join('')}
        <details class="vtips"><summary>💡 How to get a more human voice · صوت أجمل</summary>
          <p><b>iPhone / iPad:</b> Settings → Accessibility → Spoken Content → Voices → <b>Arabic</b> → download <b>Majed (Enhanced)</b> or <b>Laila</b>; <b>English</b> → download a <b>Premium</b> or <b>Siri</b> voice (e.g. Ava Premium, Siri Voice 4). Then close and reopen the app and pick it here (⭐ = human-like).</p>
          <p><b>Android:</b> install / update <b>Speech Services by Google</b> from Play Store → phone Settings → Text-to-speech → Preferred engine: Google → ⚙️ → Install voice data → <b>العربية</b> and <b>English</b> → choose the voice marked with a network / high-quality icon.</p>
          <p><b>Windows PC:</b> open the app link in <b>Microsoft Edge</b>: it has very natural voices (Zariyah, Hamed, Jenny, Aria…) marked ⭐ here.</p>
        </details>
        <button class="pbtn" data-action="test-voice">🔊 Test voice</button>
      </div>

      <div class="pcard"><h2>📈 Progress · التقدم</h2>
        <div class="stats">
          <span><b>${pk.stars}</b>⭐ stars</span><span><b>${pk.streak.count}</b>🔥 days in a row</span>
          <span><b>${used}</b>⏱ min today</span><span><b>${pk.dict.words}</b>✍️ words written</span>
        </div>
        <label class="row"><input type="checkbox" id="pOpenAll" ${pk.dict.openAll ? 'checked' : ''}> 🔓 Open all Listen &amp; Write levels (skip the 2-star rule)</label>
        <p class="muted">Listen &amp; Write – Arabic</p><div class="lvrow">${lvRows('ar')}</div>
        <p class="muted">Listen &amp; Write – English</p><div class="lvrow">${lvRows('en')}</div>
        ${mistakes.length ? `<p class="muted">Words to practise (mistakes)</p><div class="lvrow">${mistakes.slice(0, 16).map(([w, n]) => `<span class="mist">${esc(w)} <small>×${n}</small></span>`).join('')}</div>` : ''}
        <details><summary>Recently watched (${pk.log.length})</summary>
          ${pk.log.length ? `<ol class="log">${pk.log.slice(0, 15).map((l) => `<li><span>${esc(l.t)}</span><small>${new Date(l.at).toLocaleString()}</small></li>`).join('')}</ol>` : '<p class="muted">Nothing yet.</p>'}
        </details>
        <div class="row2"><button class="pbtn" data-action="bonus">+30 min today</button><button class="pbtn danger" data-action="reset-child">Reset progress</button></div>
        <button class="pbtn danger" data-action="delete-child">🗑 Delete ${esc(pk.name)}</button>
      </div>` : ''}

      ${pk ? weeklyCard(pk) : ''}

      ${pk ? `<div class="pcard"><h2>⏱ ${esc(pk.name)} – screen time · وقت الشاشة</h2>
        <p><b>${fmtMin(used)}</b> used today${allowed !== Infinity ? ` of <b>${fmtMin(Math.round(allowed / 60))}</b>` : ''}.</p>
        <p class="muted">Daily limit for ${esc(pk.name)}: <b><bdi>${pk.limitMin ? fmtMin(pk.limitMin) : 'No limit'}</bdi></b> · <bdi>الحد اليومي</bdi></p>
        <div class="seg wrap" data-seg="limit">
          ${[30, 45, 60, 90, 120, 180, 240, 0].map((v) => `<button class="${pk.limitMin === v ? 'on' : ''}" data-val="${v}">${v ? fmtMin(v) : 'No limit'}</button>`).join('')}
        </div>
        <div class="row2 limitrow"><label>Hours · ساعات<input type="number" id="pLimH" min="0" max="12" inputmode="numeric" value="${Math.floor((pk.limitMin || 0) / 60)}"></label>
          <label>Minutes · دقائق<input type="number" id="pLimM" min="0" max="59" step="5" inputmode="numeric" value="${(pk.limitMin || 0) % 60}"></label>
          <button class="pbtn primary" data-action="set-limit">✔ Set · حفظ</button></div>
        <p class="muted">💡 Health advice (WHO, American Academy of Pediatrics): about <b>1 hour a day</b> for ages 2–5; for older children, a steady limit that leaves time for sleep, play and family.
          Suggested: <b>${fmtMin(LIMIT_FOR_AGE[pk.age] || 60)}</b> for ${pk.age === 'big' ? '6–10' : '2–5'}.
          ${pk.limitMin !== (LIMIT_FOR_AGE[pk.age] || 60) ? `<button class="pbtn tiny" data-action="limit-suggested">Use ${fmtMin(LIMIT_FOR_AGE[pk.age] || 60)}</button>` : ''}</p>
        ${S.profiles.length > 1 ? `<button class="pbtn" data-action="limit-all">Use ${pk.limitMin ? fmtMin(pk.limitMin) : 'no limit'} for every child</button>` : ''}
        <p class="muted">When the time is up, choosing another child (or adding a new one) asks for a grown-up, so the time can't be stretched by switching profiles.</p>
      </div>` : ''}

      <div class="pcard"><h2>🌙 Bedtime · وقت النوم <small>(all children)</small></h2>
        <label class="row"><input type="checkbox" id="pBed" ${S.bedtimeOn ? 'checked' : ''}> Bedtime lock · وقت النوم</label>
        <div class="row2"><label>From<input type="time" id="pBedFrom" value="${S.bedFrom}"></label><label>To<input type="time" id="pBedTo" value="${S.bedTo}"></label></div>
      </div>

      <div class="pcard"><h2>🔒 Parent lock · قفل الوالدين</h2>
        <p class="muted">${S.pin ? 'A PIN is set.' : 'Now: a multiplication question. Older children can solve it — set a 4-digit PIN instead.'}</p>
        <div class="row2"><input id="pPin" inputmode="numeric" maxlength="4" placeholder="4-digit PIN" autocomplete="off">
        <button class="pbtn primary" data-action="set-pin">Save PIN</button></div>
        ${S.pin ? '<button class="pbtn" data-action="clear-pin">Remove PIN</button>' : ''}
      </div>

      <div class="pcard"><h2>🍃 Calm mode · الوضع الهادئ</h2>
        <label class="row"><input type="checkbox" id="pCalm" ${S.calm ? 'checked' : ''}> No confetti, no bouncing or wiggling, softer game sounds – good for evenings or for children who get over-excited.</label>
        <p class="muted">The app also turns animations off by itself when the device's "Reduce motion" setting is on.</p>
      </div>

      <div class="pcard"><h2>Music · الموسيقى</h2>
        <label class="row"><input type="checkbox" id="pMusic" ${S.musicFree ? 'checked' : ''}> Music-free mode – only voice-only videos (Quran, nasheeds without instruments) · بدون موسيقى</label>
      </div>

      <div class="pcard" id="dlCard"><h2>📥 Downloads · التنزيلات <small>(play with no internet)</small></h2>
        <p class="muted">Saved videos and songs stay on this device and play in the plane, the car or anywhere with no internet.
          They appear in <b>Videos → 📥 Saved</b> and in their own category.<br>
          YouTube videos cannot be saved – YouTube does not allow it. Save your own files instead: videos or audio on your phone
          (family videos, recorded Quran, files you bought or that the creator lets you download) or a direct link to an .mp4 / .mp3 file.</p>
        <label class="filepick">📂 Choose videos / audio<input type="file" id="dlFile" accept="video/*,audio/*" multiple></label>
        <div class="row2">
          <select id="dlCat">${VIDEO_CATS.map((c) => `<option value="${c.id}">${c.emoji} ${c.en}</option>`).join('')}</select>
          <select id="dlLang"><option value="ar">العربية</option><option value="en">English</option></select>
        </div>
        <input id="dlTitle" placeholder="Title (optional – else the file name)">
        <label class="row"><input type="checkbox" id="dlNoMusic"> Voice only (no music)</label>
        <button class="pbtn primary" data-action="dl-files">📥 Save to this device</button>
        <div class="row2"><input id="dlUrl" placeholder="https://…/video.mp4"><button class="pbtn" data-action="dl-url">⬇️ From link</button></div>
        <p class="muted" id="dlMsg"></p>
        ${savedList().length ? `<details open><summary>Saved on this device (${savedList().length})</summary>
          ${savedList().map((v) => `<div class="vrow">
            ${v.thumb ? `<img src="${v.thumb}" alt="">` : '<span class="vrow-ic">🎵</span>'}
            <span ${v.l === 'ar' ? 'dir="rtl"' : ''}>${esc(v.t)} <small>${fmtSize(v.size)} · ${(VIDEO_CATS.find((c) => c.id === v.c) || {}).emoji || ''} ${v.l.toUpperCase()}</small></span>
            <button class="pbtn tiny" data-dldel="${v.id}" aria-label="Delete">🗑</button>
          </div>`).join('')}</details>` : ''}
        <p class="muted" id="dlStore">…</p>
        <h3>📦 Offline app</h3>
        <p class="muted">Stores the app, the fonts and every video picture, so Learn, Islam words, games and Listen &amp; Write all work with no internet.</p>
        <button class="pbtn" data-action="offline-pack">📦 Make the app work offline</button>
        <p class="muted" id="packMsg"></p>
      </div>

      <div class="pcard"><h2>💾 Backup · نسخة احتياطية</h2>
        <p class="muted">Save every child's progress (stars, levels, settings) to a file – keep it, or move it to a new phone.
        With a password the file is locked (AES-256): nobody can read the children's names or history without it. Don't lose the password – it cannot be recovered.</p>
        <input id="bkPass" type="password" autocomplete="new-password" placeholder="🔒 Password to lock the file (optional, 6+ characters)">
        <div class="row2"><button class="pbtn" data-action="backup">💾 Save backup file</button>
        <label class="filepick small">📂 Restore<input type="file" id="restoreFile" accept=".json,application/json"></label></div>
      </div>

      <div class="pcard"><h2>Add a video · أضف فيديو</h2>
        <p class="muted">Paste a YouTube link you have watched yourself. Only videos you approve appear – no YouTube suggestions.</p>
        <input id="pUrl" placeholder="https://youtu.be/…">
        <div class="row2">
          <select id="pCat">${VIDEO_CATS.map((c) => `<option value="${c.id}">${c.emoji} ${c.en}</option>`).join('')}</select>
          <select id="pLang"><option value="ar">العربية</option><option value="en">English</option></select>
        </div>
        <input id="pTitle" placeholder="Title (optional)">
        <label class="row"><input type="checkbox" id="pNoMusic"> Voice only (no music)</label>
        <button class="pbtn primary" data-action="add-video">➕ Add</button>
        <p class="muted" id="pAddMsg"></p>
      </div>

      <div class="pcard"><h2>Videos · الفيديوهات <small>(${all.length - S.hidden.length} shown)</small></h2>
        <p class="muted">⬇️ opens the video in the <b>YouTube app</b>, where you can tap <b>Download</b> to keep it on this phone
          (needs YouTube Premium; free in some countries). YouTube does not allow other apps to download its videos.
          To have a video inside Ayla's World with no internet, save your own file above (📥).</p>
        ${VIDEO_CATS.map((c) => {
          const vs = all.filter((v) => v.c === c.id);
          if (!vs.length) return '';
          return `<details><summary>${c.emoji} ${c.en} · ${c.ar} (${vs.length})</summary>
            ${vs.map((v) => `<div class="vrow">
              <img src="https://i.ytimg.com/vi/${v.id}/default.jpg" alt="" loading="lazy">
              <span ${v.l === 'ar' ? 'dir="rtl"' : ''}>${esc(v.t)} <small>${v.l.toUpperCase()}${v.m ? '' : ' · 🎤'}</small></span>
              <a class="pbtn tiny ytdl" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" title="Open in YouTube to download" aria-label="Open in YouTube to download">⬇️</a>
              <label class="sw"><input type="checkbox" data-show="${v.id}" ${S.hidden.includes(v.id) ? '' : 'checked'}><i></i></label>
              ${S.custom.some((x) => x.id === v.id) ? `<button class="pbtn tiny" data-del="${v.id}">🗑</button>` : ''}
            </div>`).join('')}</details>`;
        }).join('')}
      </div>

      <div class="pcard"><h2>🔐 Privacy · الخصوصية</h2>
        <p class="muted">No ads, no accounts, no tracking, no analytics. Names, progress and settings stay <b>only on this device</b>; nothing is sent to us.
          The app's pictures, fonts and recorded voices come from the app itself.
          Videos play from YouTube (privacy-enhanced <i>youtube-nocookie.com</i>) inside a locked player: no comments, no suggestions, no links out –
          but YouTube itself can see that a video was played from this device.</p>
        <p class="muted">A backup file contains the children's names and history: keep it private.</p>
        <div class="row2"><button class="pbtn" data-action="clear-history">🧹 Clear ${pk ? esc(pk.name) + "'s" : ''} watch history</button>
          <a class="pbtn" href="./privacy.html">📄 Full privacy notice</a></div>
      </div>

      <div class="pcard"><h2>🚗 Car mode · وضع السيارة</h2>
        <p class="muted">Stories, duas, words and letters to <b>listen</b> to on the road – no videos, nothing to watch. Plays through
          Bluetooth or CarPlay audio; the car's ⏯ ⏭ buttons and the "Now Playing" screen work. Keep the app open on the phone
          (the screen stays on while it plays). Not counted as screen time. Start it before you drive.</p>
        <div class="row2"><button class="pbtn primary" data-qs="car">🚗 Open Car mode</button></div>
      </div>

      <div class="pcard"><h2>🔄 Updates · التحديثات</h2>
        <p class="muted">This app is version <b>${APP_VERSION}</b>. It looks for a new version every time it opens or comes back to the screen,
          and shows a ✨ button on the home screen when one is ready.</p>
        <div class="row2"><button class="pbtn primary" data-qs="update">🔄 Check for updates · تحقق من التحديثات</button></div>
        <p class="muted upmsg"></p>
      </div>
    </div>`;
  },
};

const AFTER = {
  parent() { fillStorage(); },
  card() {
    const tp = LEARN_TOPICS.find((x) => x.id === params.topic);
    if (tp && real()) { const b = GR.seenCard(P(), tp.id, params.i || 0, tp.items.length); persist(); celebrate(b); }
    const tok = ++cardTok;
    Promise.resolve(sayCard()).then(() => {
      if (!cardAuto || tok !== cardTok || screen !== 'card') return;
      game.timer = setTimeout(() => {
        if (!cardAuto || tok !== cardTok || screen !== 'card') return;
        const tp = LEARN_TOPICS.find((x) => x.id === params.topic);
        params.i = (params.i + 1) % tp.items.length;
        render();
      }, 1100);
    });
  },
  find() { findRound(); },
  bubbles() { startBubbles(); },
  pairs() { startPairs(); },
  ...dict.after,
  ...extras.after,
  ...car.after,
  ...fun.after,
  ...games.after,
  ...life.after,
};

// ---------- onboarding ----------
function obRead() {
  const f = params.form;
  const n = document.getElementById('obName'), a = document.getElementById('obNameAr');
  if (n) f.name = n.value.trim();
  if (a) f.nameAr = a.value.trim();
}
function obSave() {
  obRead();
  const f = params.form;
  if (!f.name && !f.nameAr) {
    const e = document.getElementById('obErr');
    e.innerHTML = '<b lang="ar">اكتب الاسم من فضلك</b> · Please write the name';
    const inp = document.getElementById('obName');
    inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); inp.focus();
    sfx.oops();
    return;
  }
  const years = Number(f.years) || 3;
  const [lang, uiLang] = LANG_MODES[f.langMode] || LANG_MODES.arEn;
  const age = ageFromYears(years);
  const p = newProfile({
    name: f.name || f.nameAr, nameAr: f.nameAr, gender: f.gender, avatar: f.avatar, age, lang, uiLang,
    ...(years < 2 ? { limitMin: 15 } : {}), // under 2: very short sessions, together with a grown-up
    birthYear: thisYear() - years, dict: { ...newProfile().dict, lang: lang === 'en' ? 'en' : 'ar' },
  });
  S.profiles.push(p);
  S.current = p.id;
  persist();
  enterAs(p.id, true); // a new child can only be added from the parent zone or past the grown-up check
}
function enterAs(id, trusted = false) {
  if (!trusted && restLocked() && S.restLock.id !== id) return parentGate(() => { S.restLock = null; persist(); enterAs(id); });
  S.current = id;
  persist();
  unlockAudio();
  setRate(P().rate);
  sfx.win();
  if (restDue()) return goRest();
  go('home');
  speakPair(`السلام عليكم يا ${kid()}! هيا نلعب ونتعلم`, `Hello ${nameEn()}! Let's play and learn!`);
}

// ---------- homes for the youngest and the oldest ----------
const y2tier = (y) => (y <= 4 ? 'tiny' : y <= 7 ? 'early' : 'junior');
function greetLine() {
  const h = new Date().getHours();
  return h >= 4 && h < 12 ? ['صباح الخير', 'Good morning'] : h < 18 ? ['مساء الخير', 'Good afternoon'] : ['مساء الخير', 'Good evening'];
}
// 2–4: six giant picture tiles, no words to read, no score. Every tile says its name when tapped.
function homeTiny() {
  const tiles = [
    ['videos', '🎬', 'Videos', 'فيديو', '#ff6b6b'],
    ['learn', '🦁', 'Learn', 'تعلّم', '#ff9f43'],
    ['play', '🎈', 'Play', 'العب', '#54a0ff'],
    ['islam', '🕌', 'Islam', 'إسلامي', '#10ac84'],
    ['life', '🌱', 'Life skills', 'مهارات الحياة', '#20bf6b'],
    ['stories', '📖', 'Stories', 'حكايات', '#8854d0'],
    ['draw', '🖍️', 'Draw', 'ارسم', '#ee5a8f'],
  ];
  const [gAr, gEn] = greetLine();
  return `${topbar()}
    <section class="hello">
      <div class="wiggle">${mascot('happy', 86)}</div>
      <div class="bubble" data-action="greet">${label(`${gEn}, ${nameEn()}!`, `${gAr} يا ${kid()}!`)}</div>
    </section>
    <section class="htiles tiny">
      ${tiles.map(([id, e, en, ar, c], k) => `
        <button class="htile" style="--c:${c};--d:${(k % 4) * 0.4}s" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}" aria-label="${en} · ${ar}">
          <span class="hbadge"><span class="he">${e}</span></span>${label(en, ar)}
        </button>`).join('')}
    </section>
    ${fun.surpriseBtn()}
    ${gardenStrip()}`;
}
// 8–12: "continue where you stopped", then every section as a compact list the child can read
const SECTIONS = {
  dmap: ['✍️', 'Listen & Write', 'استمع واكتب', '#4b7bec'],
  study: ['🎓', 'Study', 'ادرس', '#2d98da'],
  videos: ['🎬', 'Videos', 'فيديو', '#ff6b6b'],
  learn: ['🦁', 'Learn', 'تعلّم', '#ff9f43'],
  islam: ['🕌', 'Islam', 'إسلامي', '#10ac84'],
  life: ['🌱', 'Life skills', 'مهارات الحياة', '#20bf6b'],
  stories: ['📖', 'Stories', 'حكايات', '#8854d0'],
  play: ['🎈', 'Play', 'العب', '#54a0ff'],
  draw: ['🖍️', 'Draw', 'ارسم', '#ee5a8f'],
  music: ['🎹', 'Music', 'موسيقى', '#0fb9b1'],
  stickers: ['🦄', 'Stickers', 'ملصقاتي', '#f7b731'],
};
function homeJunior() {
  const ids = Object.keys(SECTIONS).filter((id) => !(id === 'music' && S.musicFree));
  const last = P().last && SECTIONS[P().last] ? P().last : 'dmap';
  const [e, en, ar, c] = SECTIONS[last];
  const [gAr, gEn] = greetLine();
  const w = wordOfDay();
  return `${topbar()}
    <section class="jhead">
      <div class="bubble" data-action="greet">${label(`${gEn}, ${nameEn()}!`, `${gAr} يا ${kid()}!`)}${weekBadge()}</div>
      ${wotdCard(w)}
    </section>
    <button class="jcont" style="--c:${c}" data-go="${last}" data-say-ar="${ar}" data-say-en="${en}">
      <span class="jce">${e}</span><span class="jct">${label('Continue', 'تابِع', 'tiny')}${label(en, ar)}</span><span class="jgo">${BACK_ARROW}</span>
    </button>
    ${planCard()}
    <section class="jtiles">
      ${ids.map((id) => { const [ie, ien, iar, ic] = SECTIONS[id]; return `<button class="jtile" style="--c:${ic}" data-go="${id}" data-say-ar="${iar}" data-say-en="${ien}">
        <span class="jte">${ie}</span>${label(ien, iar)}</button>`; }).join('')}
    </section>
    ${fun.surpriseBtn()}`;
}

// ---------- gentle streak, daily plan, garden ----------
// "days this week" (out of 7) instead of a streak that drops back to 1 after one missed day
function weekBadge() {
  if (tier() === 'tiny' || !real()) return '';
  const dots = GR.weekDots(P());
  const n = dots.filter(Boolean).length;
  return n ? `<span class="streak week" title="${n}/7">${dots.map((on) => `<i class="${on ? 'on' : ''}"></i>`).join('')}</span>` : '';
}
// three small steps a day; when they are done the app says so and suggests something away from the screen
function planCard() {
  if (!real()) return '';
  const items = GR.plan(P(), tier());
  if (!items.length) return '';
  const all = items.every((x) => x.done);
  if (all) {
    return `<section class="plan done" data-action="plan-done">
      <span class="pdone">🌙</span>
      <div>${label('All done for today!', 'أنهيت خطة اليوم!')}
      <small>${label('Great job today! Time to play outside, read with family or help at home.', `${g('أحسنتِ', 'أحسنتَ')} اليوم! وقت اللعب في الخارج أو القراءة مع العائلة أو المساعدة في البيت.`, 'tiny')}</small></div>
    </section>`;
  }
  return `<section class="plan">
    <div class="plan-h">${label("Today's plan", 'خطة اليوم', 'tiny')}<span class="plan-n">${items.filter((x) => x.done).length}/${items.length}</span></div>
    <div class="plan-items">${items.map((x) => `<button class="plan-i ${x.done ? 'ok' : ''}" data-go="${x.go}" data-say-ar="${x.ar}" data-say-en="${x.en}">
      <span class="pe">${x.done ? '✅' : x.e}</span>${label(x.en, x.ar, 'tiny')}</button>`).join('')}</div>
  </section>`;
}
function gardenHtml(list, max = Infinity) {
  const shown = list.slice(-max);
  return shown.length ? shown.map((e, k) => `<span class="plant ${e === '🌳' || e === '🌴' ? 'tree' : ''}" style="--k:${k % 5}">${e}</span>`).join('')
    : '<span class="plant seed">🌱</span>';
}
// 2–4: the garden at the bottom of the home screen – something that grows, with no numbers
function gardenStrip() {
  if (!real()) return '';
  return `<section class="garden strip" aria-label="My garden">${gardenHtml(GR.plants(P()), 14)}</section>`;
}

// ---------- weekly report (parent zone) ----------
function skillName(k) {
  const [a, b] = k.split(':');
  const topic = (id) => LEARN_TOPICS.find((t) => t.id === id)?.en || id;
  const lang = (l) => (l === 'ar' ? 'Arabic' : 'English');
  return {
    find: () => `Find it – ${topic(b)}`, dict: () => `${lang(b)} spelling`, review: () => `${lang(b)} spelling review`,
    gram: () => `${lang(b)} grammar`, count: () => 'Counting', sounds: () => 'Animal & vehicle sounds', shadow: () => 'Shapes & shadows',
    math: () => 'Math', letters: () => 'Arabic letters', build: () => 'Building Arabic words', sort: () => 'Sorting',
    odd: () => 'Odd one out', islam: () => 'Islamic quiz', wudu: () => 'Wudu steps', salah: () => 'Salah steps', frac: () => 'Fractions', read: () => `Reading (${lang(b)})`, seerah: () => 'Seerah', story: () => 'Story questions', life: () => `Life skills – ${b}`,
  }[a]?.() || k;
}
function weeklyCard(pk) {
  const r = GR.report(pk);
  const max = Math.max(60, ...r.days.map((x) => x.total));
  const pct = r.total ? Math.round((r.learning / r.total) * 100) : 0;
  const wd = new Intl.DateTimeFormat('en', { weekday: 'short' });
  const bar = ({ key, d, total }) => `<div class="wkday"><div class="wkbar" title="${fmtMin(Math.round(total / 60))}">
      ${Object.entries(d.m).map(([sec, v]) => `<i style="height:${(v / max) * 100}%;background:${GR.SECTION_NAMES[sec]?.[2] || '#ccc'}"></i>`).join('')}</div>
      <small>${wd.format(new Date(key + 'T12:00'))}</small><small>${total >= 60 ? Math.round(total / 60) : ''}</small></div>`;
  const chips = (list) => list.map(([k, rate, n]) => `<span class="mist">${esc(skillName(k))} <small>${Math.round(rate * 100)}% · ${n}</small></span>`).join('');
  return `<div class="pcard"><h2>📊 ${esc(pk.name)} – this week · هذا الأسبوع</h2>
    <div class="wkchart">${r.days.map(bar).join('')}</div>
    <div class="wklegend">${Object.entries(GR.SECTION_NAMES).filter(([k]) => r.sec[k]).map(([k, [en, , c]]) => `<span><i style="background:${c}"></i>${en} ${fmtMin(Math.round(r.sec[k] / 60))}</span>`).join('')}</div>
    <div class="stats">
      <span><b>${fmtMin(Math.round(r.total / 60))}</b>⏱ in the app</span><span><b>${pct}%</b>🧠 learning (not videos)</span>
      <span><b>${r.lessons}</b>🌱 lessons finished</span><span><b>${r.q ? Math.round((r.ok / r.q) * 100) + '%' : '–'}</b>🎯 right first time (${r.q})</span>
      <span><b>${GR.weekDays(pk)}/7</b>📅 days with learning</span><span><b>${r.stars}</b>⭐ stars</span>
    </div>
    ${r.total && pct < 50 && pk.age === 'big' ? '<p class="muted pnote">💡 Most of the time went to videos this week. The daily plan on the home screen suggests three short learning steps.</p>' : ''}
    ${r.strong.length ? `<p class="muted">💪 Strong</p><div class="lvrow">${chips(r.strong)}</div>` : ''}
    ${r.weak.length ? `<p class="muted">🌱 Needs practice</p><div class="lvrow">${chips(r.weak)}</div>` : ''}
    ${!r.strong.length && !r.weak.length ? '<p class="muted">Skills appear here after a few answers in games, Listen &amp; Write or Study.</p>' : ''}
    <button class="pbtn" data-action="copy-report">📋 Copy summary</button>
  </div>`;
}
function reportText(pk) {
  const r = GR.report(pk);
  return [`${pk.name} – Ayla's World, last 7 days`,
    `Time in the app: ${fmtMin(Math.round(r.total / 60))} (${r.total ? Math.round((r.learning / r.total) * 100) : 0}% learning)`,
    ...Object.entries(r.sec).map(([k, v]) => `  ${GR.SECTION_NAMES[k]?.[0] || k}: ${fmtMin(Math.round(v / 60))}`),
    `Lessons finished: ${r.lessons} · Stars: ${r.stars} · Days with learning: ${GR.weekDays(pk)}/7`,
    r.strong.length ? `Strong: ${r.strong.map(([k]) => skillName(k)).join(', ')}` : '',
    r.weak.length ? `Needs practice: ${r.weak.map(([k]) => skillName(k)).join(', ')}` : ''].filter(Boolean).join('\n');
}

// ---------- word of the day (same word all day, a new one tomorrow) ----------
// only words that have a kid-friendly fact (wotd-data.js), each word once
let WOTD_POOL;
function wordOfDay() {
  const pool = WOTD_POOL || (WOTD_POOL = [...new Map(LEARN_TOPICS.filter((t) => ['animals', 'fruits', 'vehicles', 'sea', 'bugs', 'veggies', 'clothes', 'things', 'weather'].includes(t.id))
    .flatMap((t) => t.items).filter((it) => WOTD[it.en]).map((it) => [it.en, it])).values()]);
  const d = new Date();
  const n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
  return pool[(n * 7919) % pool.length];
}

// the home card: the picture, "Word of the day", and the word with full harakat for early readers
function wotdCard(w) {
  const v = WOTD[w.en]?.v || w.ar;
  return `<button class="wotd clay" data-action="wotd" aria-label="Word of the day"><span class="we">${w.e}</span><span class="wl">${label('Word of the day', 'كلمة اليوم', 'tiny')}${label(w.en, v)}</span>${wotdDone() ? '' : '<i class="wdot" aria-hidden="true">⭐</i>'}</button>`;
}
const wotdDone = () => P().wotd === today();

// ---------- bottom sheets (word of the day, quick settings) ----------
// One sheet at a time, outside #app, so opening or updating it never re-renders the home screen behind it.
function closeSheet() {
  const m = document.querySelector('.sheet');
  if (!m) return;
  m.classList.add('out');
  setTimeout(() => m.remove(), calm() ? 0 : 220);
}
function openSheet(cls, html) {
  document.querySelector('.sheet')?.remove();
  const m = document.createElement('div');
  m.className = `sheet ${cls}`;
  m.setAttribute('dir', uiAr() ? 'rtl' : 'ltr');
  m.innerHTML = `<div class="sheetbox clay" role="dialog" aria-modal="true"><i class="grab" aria-hidden="true"></i>${html}</div>`;
  m.addEventListener('click', (e) => { if (e.target === m) closeSheet(); }); // tap outside the box
  document.body.appendChild(m);
  return m;
}

function openWotd() {
  const w = wordOfDay(), x = WOTD[w.en];
  const done = wotdDone();
  const why = [wantAr() ? `<p lang="ar" dir="rtl">${esc(x.ar)}</p>` : '', wantEn() ? `<p lang="en" dir="ltr">${esc(x.en)}</p>` : ''];
  if (!uiAr()) why.reverse();
  openSheet('wsheet', `
    <span class="lbl tiny wtitle">${label('Word of the day', 'كلمة اليوم', 'tiny')}</span>
    <button class="wbig" data-action="wotd-hear" aria-label="Hear the word">${w.e}</button>
    <div class="wword">${wantAr() ? `<b lang="ar" dir="rtl" class="wv">${esc(x.v)}</b>` : ''}${wantEn() ? `<b lang="en" dir="ltr">${esc(w.en)}</b>` : ''}</div>
    <button class="pill go" data-action="wotd-hear">🔊 ${label('Hear it', 'اسمع')}</button>
    ${tier() === 'tiny' ? '' : `<div class="wwhy">💡 ${why.join('')}<button class="iconbtn mini" data-action="wotd-why" aria-label="Read it to me">🔊</button></div>`}
    <button class="pill wstar ${done ? 'got' : ''}" data-action="wotd-star" ${done ? 'disabled' : ''}>${done ? `✅ ${label('Star collected!', g('أخذتِ النجمة!', 'أخذتَ النجمة!'))}` : `⭐ ${label('Collect my star', g('خذي نجمتكِ', 'خذ نجمتك'))}`}</button>
    <button class="gclose" data-action="sheet-close" aria-label="Close">✖</button>`);
  speakPair(`كلمة اليوم: ${w.ar}`, `Word of the day: ${w.en}`);
}

const LIMIT_STEPS = [30, 45, 60, 90, 120, 150, 180, 0]; // 0 = no daily limit
function openSettings() {
  const p = P();
  if (!real()) return go('parent');
  const used = Math.floor(p.usage.seconds / 60);
  const lim = p.limitMin ?? S.limitMin;
  const on = (k, def = true) => (S[k] ?? def);
  const sw = (k, icon, en, ar) => `<button class="qrow" data-qs="toggle" data-k="${k}" role="switch" aria-checked="${on(k)}">
      <span>${icon}</span><span class="qt"><b>${en}</b><small lang="ar" dir="rtl">${ar}</small></span><i class="sw ${on(k) ? 'on' : ''}"></i></button>`;
  const m = openSheet('qsheet', `
    <h2>Settings · الإعدادات</h2>
    ${sw('sfxOn', '🔔', 'Sound effects', 'المؤثرات الصوتية')}
    ${sw('sayLabels', '🗣️', 'Say button names aloud', 'قراءة أسماء الأزرار')}
    <div class="qbox">
      <div class="qhead"><span>${p.avatar}</span><b>Child · الطفل</b></div>
      <div class="qav">${AVATARS.map((a) => `<button class="${a === p.avatar ? 'on' : ''}" data-qs="avatar" data-val="${a}">${a}</button>`).join('')}</div>
      <input id="qsName" maxlength="20" placeholder="Name" value="${esc(p.name)}" autocomplete="off" dir="auto">
      <input id="qsNameAr" maxlength="20" placeholder="الاسم بالعربية" value="${esc(p.nameAr || '')}" autocomplete="off" dir="rtl">
      <button class="pbtn" data-qs="save-name">✔ Save · حفظ</button>
    </div>
    <div class="qbox">
      <div class="qhead"><span>⏱️</span><b>Screen time today · وقت الشاشة اليوم</b></div>
      <p class="qused"><bdi>${used}</bdi> / <bdi>${lim ? fmtMin(lim) : '∞'}</bdi></p>
      <div class="qstep"><button data-qs="lim" data-val="-1" aria-label="Less">−</button><b>${lim ? fmtMin(lim) : 'No limit · بلا حد'}</b><button data-qs="lim" data-val="1" aria-label="More">+</button></div>
      ${sw('timeWarn', '🔔', 'Tell my child 5 minutes before the end', 'تنبيه قبل النهاية بخمس دقائق')}
    </div>
    <button class="qrow qcar" data-qs="car"><span>🚗</span><span class="qt"><b>Car mode – listen on the road</b><small lang="ar" dir="rtl">وضع السيارة – استماع فقط</small></span><i>›</i></button>
    <div class="qbox qup"><div class="qhead"><span>🔄</span><b>Version ${APP_VERSION}</b></div>
      <button class="pbtn" data-qs="update">Check for updates · تحقق من التحديثات</button><p class="upmsg"></p></div>
    <button class="pbtn ghost" data-qs="all">All parent settings → · كل الإعدادات</button>
    <button class="gclose" data-action="sheet-close" aria-label="Close">✖</button>`);
  m.setAttribute('dir', 'ltr'); // grown-up screens read left-to-right, like the parent zone
}
function sheetClick(t, d) {
  if (d.action === 'sheet-close') { sfx.tap(); closeSheet(); return; }
  if (d.action === 'wotd-hear') {
    const w = wordOfDay();
    sfx.tap();
    const b = document.querySelector('.wbig'); b.classList.remove('wobble'); void b.offsetWidth; b.classList.add('wobble');
    speakPair(w.ar, w.en); // the plain word: it has a human recording
    return;
  }
  if (d.action === 'wotd-why') { const x = WOTD[wordOfDay().en]; sfx.tap(); speakPair(x.ar, x.en); return; }
  if (d.action === 'wotd-star') {
    if (wotdDone()) return;
    if (real()) { P().wotd = today(); persist(); }
    addStar();
    t.disabled = true; t.classList.add('got');
    t.innerHTML = `✅ ${label('Star collected!', g('أخذتِ النجمة!', 'أخذتَ النجمة!'))}`;
    document.querySelector('.wotd .wdot')?.remove();
    if (!calm()) confetti(16);
    speakPair(g('أحسنتِ! نجمة جديدة', 'أحسنتَ! نجمة جديدة'), 'Well done! A new star!');
    return;
  }
  const p = P();
  if (d.qs === 'toggle') { S[d.k] = !(S[d.k] ?? true); persist(); applyCalm(); sfx.tap(); openSettings(); return; }
  if (d.qs === 'avatar') { p.avatar = d.val; persist(); sfx.tap(); openSettings(); render(); return; }
  if (d.qs === 'save-name') {
    const n = document.getElementById('qsName').value.trim(), na = document.getElementById('qsNameAr').value.trim();
    if (!n && !na) { document.getElementById('qsName').focus(); return; }
    p.name = n || na; p.nameAr = na; persist(); sfx.good(); render(); openSettings();
    return;
  }
  if (d.qs === 'lim') {
    const cur = p.limitMin ?? S.limitMin;
    const k = Math.max(0, LIMIT_STEPS.indexOf(cur));
    p.limitMin = LIMIT_STEPS[Math.min(LIMIT_STEPS.length - 1, Math.max(0, k + Number(d.val)))];
    persist(); sfx.tap(); openSettings(); return;
  }
  if (d.qs === 'all') { closeSheet(); go('parent'); }
  if (d.qs === 'update') checkUpdate(true);
  if (d.qs === 'car') { closeSheet(); go('car'); }
}

// ---------- the star counter ----------
// A star flies from where the child tapped to the counter, then the number rolls up.
// Only transform and opacity move, so it stays smooth on old phones.
let lastTap = null;
document.addEventListener('pointerdown', (e) => { lastTap = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);
function flyStar(done) {
  const to = document.querySelector('.stars');
  if (!to || calm() || !lastTap || Date.now() - lastTap.t > 4000 || !to.animate) return done();
  const r = to.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'flystar'; s.textContent = '⭐';
  s.style.left = `${lastTap.x - 20}px`; s.style.top = `${lastTap.y - 20}px`;
  document.body.appendChild(s);
  const dx = r.left + 14 - lastTap.x, dy = r.top + r.height / 2 - 20 - lastTap.y + 20;
  const a = s.animate([
    { transform: 'translate(0,0) scale(.6) rotate(0)', opacity: 0 },
    { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 70}px) scale(1.5) rotate(120deg)`, opacity: 1, offset: 0.35 },
    { transform: `translate(${dx}px, ${dy}px) scale(.7) rotate(360deg)`, opacity: 1 },
  ], { duration: 700, easing: 'cubic-bezier(.5,0,.75,.4)' });
  a.onfinish = () => { s.remove(); done(); };
}
function bumpCounter(n) {
  const el = document.querySelector('.stars b');
  if (!el) return;
  el.textContent = n;
  const pill = el.parentElement;
  pill.classList.remove('bump'); el.classList.remove('roll'); void el.offsetWidth;
  pill.classList.add('bump'); el.classList.add('roll');
}

// ---------- tasbih counter ----------
// Each tap lights one bead and updates the number in place (no re-render). A full circle earns one star
// per dhikr per day; after that the circle simply starts again.
let tas = { n: 0 };
function tasbihTap(btn) {
  const k = params.tk || 0, x = TASBIH[k], goal = P().tasbihGoal || 10;
  tas.n++;
  const lit = ((tas.n - 1) % goal) + 1;
  btn.querySelector('.tcount').textContent = tas.n;
  btn.querySelectorAll('.tring circle').forEach((c, i) => c.classList.toggle('on', i < lit));
  btn.classList.remove('tpulse'); void btn.offsetWidth; btn.classList.add('tpulse');
  buzz(12);
  if (lit < goal) { say([[x.ar, 'ar']]); return; }
  const p = P(), day = today();
  if (!p.tasbih || p.tasbih.date !== day) p.tasbih = { date: day, done: [] };
  const first = !p.tasbih.done.includes(k);
  if (first) { p.tasbih.done.push(k); if (real()) { const b = GR.lesson(p, 'dua'); persist(); celebrate(b); } addStar(); }
  if (!calm()) confetti(first ? 22 : 10);
  sfx.win();
  speakPair(`${x.ar}. ${g('أحسنتِ', 'أحسنتَ')}!`, `${x.tr}. Well done!`);
  setTimeout(() => { if (screen === 'tasbih') btn.querySelectorAll('.tring circle').forEach((c) => c.classList.remove('on')); }, 1400);
}

// small note at the top of the screen (5-minute warning)
function toast(html, ms = 4500) {
  document.querySelector('.ntoast')?.remove();
  const t = document.createElement('div');
  t.className = 'ntoast clay';
  t.innerHTML = html;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}

// ---------- videos ----------
const SAVED_CAT = { id: 'saved', emoji: '📥', en: 'Saved', ar: 'محفوظ', color: '#20b486' };
const BUILTIN = new Set(VIDEOS.map((v) => v.id));
function allVideos() { return [...VIDEOS, ...S.custom]; }
function videosFor(cat) {
  if (cat === 'saved') return savedList(); // everything the parent saved on this device, always
  const lang = P().lang;
  const local = savedList().filter((v) => v.c === cat);
  const age = P().age === 'big' ? 'b' : 'l';
  // built-in videos only for the child's age (2–5 or 6–10); videos a parent added are always shown
  const fits = (v) => !BUILTIN.has(v.id) || [age, 'all'].includes(videoAge(v));
  const inCat = (v) => v.c === cat || (cat === 'life' && String(v.c).startsWith('life:'));
  let list = [...local, ...allVideos().filter((v) => inCat(v) && !S.hidden.includes(v.id) && fits(v))];
  if (!navigator.onLine) list = [...local]; // no internet: only what is saved on the device
  if (lang === 'ar') list = list.filter((v) => v.l === 'ar');
  if (lang === 'en') list = list.filter((v) => v.l === 'en');
  if (S.musicFree) list = list.filter((v) => !v.m);
  if (lang === 'both') { // mix Arabic and English so both show up near the top
    const ar = list.filter((v) => v.l === 'ar'), en = list.filter((v) => v.l === 'en');
    const out = [];
    for (let k = 0; k < Math.max(ar.length, en.length); k++) { if (ar[k]) out.push(ar[k]); if (en[k]) out.push(en[k]); }
    list = out;
  }
  return list;
}
function videoGrid(list, cat) {
  if (!list.length) {
    return `<div class="empty">${mascot('wow', 90)}<p>${label('No videos here yet', 'لا توجد فيديوهات هنا')}</p></div>`;
  }
  const seen = new Set(P().log.map((l) => l.id));
  return `<section class="vgrid">
    ${list.map((v, k) => `<button class="vcard ${v.local ? 'local' : ''} ${seen.has(v.id) ? 'seen' : ''}" data-play="${k}" data-cat="${cat}">
      ${v.local ? (v.thumb ? `<img src="${v.thumb}" alt="">` : `<span class="vaudio">🎵<small ${v.l === 'ar' ? 'dir="rtl"' : ''}>${esc(v.t)}</small></span>`)
        : `<img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy">`}
      <span class="vplay">▶</span>
      <span class="vflag">${v.local ? '📥' : v.l === 'ar' ? 'ع' : 'EN'}</span>
      ${seen.has(v.id) ? '<span class="vseen" aria-label="watched">✓</span>' : ''}
    </button>`).join('')}
  </section>`;
}
function offlineNote() {
  if (navigator.onLine) return '';
  return `<div class="offline">📶 ${savedList().length
    ? label('No internet – here are your saved videos', 'لا يوجد إنترنت – هذه فيديوهاتك المحفوظة')
    : label('Videos need internet', 'الفيديوهات تحتاج إنترنت')}</div>`;
}
const VIDEO_STARS_A_DAY = 3;
function playFrom(cat, index) {
  const list = videosFor(cat);
  if (!list.length) return;
  stopVoice();
  openPlayer(list, index, playHooks());
}
function playHooks() {
  return {
    askAtEnd: () => tier() === 'tiny',
    onEndChoice: () => speakPair('هيا نلعب ونتعلم', "Let's play and learn!"), // recorded lines: a gentle nudge away from one more video
    onStart(v) {
      const p = P();
      p.log.unshift({ id: v.id, t: v.t, at: Date.now() });
      p.log = p.log.slice(0, 50);
      persist();
    },
    // watching to the end earns a star – once per video a day, and at most 3 a day, so stars stay about learning
    onEnded(v) {
      const p = P();
      if (!v || !real()) return;
      if (!p.vstars || p.vstars.date !== today()) p.vstars = { date: today(), ids: [] };
      if (p.vstars.ids.length >= VIDEO_STARS_A_DAY || p.vstars.ids.includes(v.id)) return;
      p.vstars.ids.push(v.id); persist(); addStar(true);
    },
    shouldStop: () => restDue() ? (restPending = true) : false,
    onClose() { if (restPending) goRest(); },
  };
}

// ---------- learn cards ----------
function topicVisible(t) {
  if (t.arOnly && P().lang === 'en') return false;
  if (t.enOnly && P().lang === 'ar') return false;
  return true;
}
function shapeSvg(shape, color = '#fff') {
  const p = {
    circle: `<circle cx="50" cy="50" r="40"/>`,
    square: `<rect x="12" y="12" width="76" height="76" rx="6"/>`,
    triangle: `<path d="M50 10 L92 88 H8 Z"/>`,
    star: `<path d="M50 6 l12 28 30 3 -23 20 7 30 -26 -16 -26 16 7 -30 -23 -20 30 -3z"/>`,
    heart: `<path d="M50 88 C10 60 4 34 22 20 c12 -9 24 -4 28 6 c4 -10 16 -15 28 -6 c18 14 12 40 -28 68z"/>`,
    rect: `<rect x="6" y="26" width="88" height="48" rx="6"/>`,
  }[shape];
  return `<svg viewBox="0 0 100 100" class="shape" fill="${color}">${p}</svg>`;
}
function cardFace(it) {
  if (it.color) return `<span class="swatch" style="background:${it.color}"></span>`;
  if (it.num) { const dg = P().digits || 'both'; return `<span class="num">${dg !== 'arabic' ? `<b>${it.num}</b>` : ''}${dg !== 'western' ? `<b lang="ar">${String(it.num).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d])}</b>` : ''}
    <span class="count">${'⭐'.repeat(it.num)}</span></span>`; }
  if (it.shape) return shapeSvg(it.shape);
  if (it.letter) return `<span class="letter-face"><b ${/[؀-ۿ]/.test(it.letter) ? 'lang="ar"' : ''}>${it.letter}</b><span>${it.e}</span></span>`;
  return `<span class="emoji-face">${it.e}</span>`;
}
function cardName(t, it) {
  if (t.arOnly) return `<b lang="ar">${esc(it.word)}</b>`;
  if (t.enOnly) return `<b>${esc(it.word)}</b>`;
  return label(it.en, it.ar);
}
function sayCard() {
  const t = LEARN_TOPICS.find((x) => x.id === params.topic);
  const it = t.items[params.i || 0];
  if (t.arOnly) return say([[it.ar, 'ar']]);
  if (t.enOnly) return say([[it.en, 'en']]);
  const parts = [];
  if (wantAr()) parts.push([it.ar, 'ar']);
  if (wantEn()) parts.push([it.en, 'en']);
  const real = it.e && soundFor(it.e); // v5.5: the real animal / vehicle sound after its name
  if (real) return say(parts).then(() => { if (screen === 'card' && t.items[params.i || 0] === it) return playSound(real); });
  if (it.sEn && wantEn()) parts.push([it.sEn, 'en']);
  else if (it.sAr) parts.push([it.sAr, 'ar']);
  return say(parts);
}

// ---------- rewards ----------
function confetti(n = 36) {
  if (calm()) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const bits = ['⭐', '🎉', '💖', '🌸', '✨', '🎈'];
  for (let k = 0; k < n; k++) {
    const s = document.createElement('i');
    s.textContent = bits[k % bits.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDelay = Math.random() * 0.4 + 's';
    s.style.fontSize = 18 + Math.random() * 26 + 'px';
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2600);
}
function addStar(quiet = false) {
  const p = P();
  const before = Math.floor(p.stars / STARS_PER_STICKER);
  p.stars++;
  if (p !== GUEST) { GR.star(p); celebrate(GR.newBadges(p)); }
  touchStreak(p);
  persist();
  const n = p.stars;
  flyStar(() => bumpCounter(n)); // the number changes when the flying star lands
  if (Math.floor(p.stars / STARS_PER_STICKER) > before && before < STICKERS.length) {
    setTimeout(() => showStickerToast(STICKERS[before], quiet), 1300);
  }
}
function showStickerToast(s, quiet) {
  sfx.sticker();
  const t = document.createElement('div');
  t.className = 'sticker-toast';
  t.innerHTML = `<span>${s}</span>${label('New sticker!', 'ملصق جديد!')}`;
  document.body.appendChild(t);
  if (!quiet) speakPair('ملصق جديد!', 'New sticker!');
  setTimeout(() => t.remove(), 2800);
}
const PRAISE = () => [[g('أحسنتِ', 'أحسنتَ'), 'Great job'], ['ممتاز', 'Excellent'], ['رائع', 'Wonderful'], ['برافو', 'Well done'], ['ما شاء الله', 'Amazing']];

// ---------- game: Find it ----------
let game = {};
let cardAuto = false, cardTok = 0;
function stopGames() {
  extras.stop();
  car.stop();
  fun.stop();
  games.stop();
  life.stop();
  stopSound();
  cardAuto = false; cardTok++;
  clearTimeout(game.timer);
  cancelAnimationFrame(game.raf);
  clearInterval(game.spawn);
  game = {};
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let findLevel = 0;
function findRound() {
  const pool = params.ftopic ? [params.ftopic] : ['animals', 'fruits', 'colors', 'things', 'shapes', 'body', 'numbers', 'vehicles', 'sea', 'bugs', 'clothes', 'veggies'];
  const want = pick(pool);
  const topic = LEARN_TOPICS.find((t) => t.id === want);
  let items = topic.items;
  if (topic.id === 'numbers') items = items.slice(0, P().age === 'big' ? 10 : 5);
  const base = P().age === 'big' ? 4 : 0;
  const lvl = findLevel + base;
  const n = lvl < 3 ? 2 : lvl < 7 ? 3 : 4;
  const opts = shuffle(items).slice(0, n);
  const target = pick(opts);
  game.find = { topic, target, opts };
  const box = document.getElementById('choices');
  box.className = 'choices n' + n;
  box.innerHTML = opts.map((o, k) => `<button class="choice pop-in" style="animation-delay:${k * 0.08}s" data-choice="${k}">${cardFace(o)}</button>`).join('');
  document.getElementById('askText').innerHTML = label(askEn(topic, target), askAr(topic, target));
  askFind();
}
function askAr(t, it) {
  if (t.id === 'colors') return `أين اللون ${it.ar}؟`;
  if (t.id === 'numbers') return `أين الرقم ${it.ar}؟`;
  return it.ar.includes(' ') || t.noAl || it.ar.startsWith('ال') ? `أين ${it.ar}؟` : `أين ال${it.ar}؟`;
}
function askEn(t, it) {
  if (t.id === 'colors') return `Where is ${it.en.toLowerCase()}?`;
  if (t.id === 'numbers') return `Where is number ${it.en.toLowerCase()}?`;
  return `Where is the ${it.en.toLowerCase()}?`;
}
function askFind() {
  const { topic, target } = game.find || {};
  if (topic) speakPair(askAr(topic, target), askEn(topic, target));
}
function chooseFind(k, btn) {
  const f = game.find;
  if (!f || f.done) return;
  if (f.opts[k] === f.target) {
    f.done = true;
    btn.classList.add('right');
    if (!f.missed) track.answer(`find:${f.topic.id}`, true); // accuracy counts the first try only…
    gameRight('find'); // …but every finished round grows the garden
    sfx.win(); confetti(); addStar(); buzz(20);
    const [ar, en] = pick(PRAISE());
    say([...(wantAr() ? [[`${ar} يا ${kid()}!`, 'ar']] : []), ...(wantEn() ? [[`${en}, ${nameEn()}!`, 'en']] : [])]);
    findLevel++;
    game.timer = setTimeout(findRound, 2600);
  } else {
    if (!f.missed) { f.missed = true; track.answer(`find:${f.topic.id}`, false); }
    btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
    oops(); buzz(60);
    speakPair(g('حاولي مرة أخرى', 'حاول مرة أخرى'), 'Try again!');
    // 2–4: the right picture glows at once, so a mistake turns straight into a "there it is!"
    if (tier() === 'tiny') document.querySelectorAll('#choices .choice')[f.opts.indexOf(f.target)]?.classList.add('hint');
    game.timer = setTimeout(askFind, 1800);
  }
}

// ---------- game: Bubbles ----------
function startBubbles() {
  const pond = document.getElementById('pond');
  const pool = LEARN_TOPICS.filter((t) => ['animals', 'fruits', 'colors', 'things'].includes(t.id)).flatMap((t) => t.items);
  let pops = 0;
  const bubbles = [];
  const spawn = (startY) => {
    if (bubbles.length > 7) return;
    const it = pick(pool);
    const size = 86 + Math.random() * 40;
    const el = document.createElement('button');
    el.className = 'bub';
    el.style.width = el.style.height = size + 'px';
    el.innerHTML = it.color ? `<span class="dot" style="background:${it.color}"></span>` : `<span>${it.e}</span>`;
    const w = pond.clientWidth, h = pond.clientHeight;
    const b = { el, it, x: Math.random() * Math.max(1, w - size), y: typeof startY === 'number' ? startY : h + 10, v: 0.45 + Math.random() * 0.55, ph: Math.random() * 6, size };
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (b.popped) return;
      b.popped = true;
      el.classList.add('popped');
      sfx.pop();
      speakPair(it.ar, it.en);
      setTimeout(() => el.remove(), 300);
      if (++pops % 8 === 0) { addStar(); confetti(20); sfx.win(); }
    });
    pond.appendChild(el);
    bubbles.push(b);
  };
  let last = performance.now();
  const tick = (now = performance.now()) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    for (let k = bubbles.length - 1; k >= 0; k--) {
      const b = bubbles[k];
      b.y -= b.v * 96 * dt; b.ph += 1.8 * dt;
      b.el.style.transform = `translate(${b.x + Math.sin(b.ph) * 14}px, ${b.y}px)`;
      if (b.popped || b.y < -b.size - 10) { if (!b.popped) b.el.remove(); bubbles.splice(k, 1); }
    }
    game.raf = requestAnimationFrame(tick);
  };
  for (let k = 0; k < 4; k++) spawn(pond.clientHeight * (0.25 + k * 0.18)); // start with bubbles on screen
  game.spawn = setInterval(spawn, 1100);
  game.raf = requestAnimationFrame(tick);
}

// ---------- game: Pairs ----------
let pairsLevel = 0;
function startPairs() {
  const pool = LEARN_TOPICS.filter((t) => ['animals', 'fruits', 'things'].includes(t.id)).flatMap((t) => t.items);
  const n = P().age === 'big' ? (pairsLevel < 2 ? 4 : 6) : (pairsLevel < 2 ? 2 : 3);
  const chosen = shuffle(pool).slice(0, n);
  const deck = shuffle([...chosen, ...chosen]);
  game.pairs = { deck, open: [], found: 0, n, lock: false };
  const box = document.getElementById('pairs');
  box.className = 'pairs n' + deck.length;
  box.innerHTML = deck.map((it, k) => `<button class="pcardg" data-pair="${k}"><span class="back">⭐</span><span class="front">${it.e}</span></button>`).join('');
  speakPair(g('اعثري على الصورتين المتشابهتين', 'اعثر على الصورتين المتشابهتين'), 'Find the two that match!');
}
function flipPair(k, btn) {
  const gm = game.pairs;
  if (!gm || gm.lock || btn.classList.contains('open')) return;
  btn.classList.add('open');
  sfx.flip();
  gm.open.push([k, btn]);
  const it = gm.deck[k];
  if (gm.open.length === 2) {
    const [[a, ba], [b, bb]] = gm.open;
    gm.open = [];
    if (gm.deck[a] === gm.deck[b]) {
      ba.classList.add('matched'); bb.classList.add('matched');
      gm.found++;
      speakPair(it.ar, it.en);
      if (gm.found === gm.n) {
        sfx.win(); confetti(); addStar(); pairsLevel++; track.lesson('game');
        const [ar, en] = pick(PRAISE());
        setTimeout(() => speakPair(`${ar} يا ${kid()}!`, `${en}, ${nameEn()}!`), 900);
        game.timer = setTimeout(() => { if (screen === 'pairs') startPairs(); }, 3200);
      } else sfx.pop();
    } else {
      gm.lock = true;
      game.timer = setTimeout(() => { ba.classList.remove('open'); bb.classList.remove('open'); gm.lock = false; }, 1000);
    }
  } else {
    speakPair(it.ar, it.en);
  }
}

// ---------- screen time & bedtime ----------
let restPending = false;
function restDue(p = P()) {
  if (!p || p === GUEST) return false;
  if (p.usage.date !== today()) return inBedtime(S);
  return inBedtime(S) || p.usage.seconds >= allowedSeconds(S, p);
}
// a child whose time ran out today cannot get more by switching to a brother's or sister's profile, or by
// making a new one: that needs a grown-up (until the parent adds time, or tomorrow)
function restLocked() {
  const l = S.restLock;
  if (!l || l.date !== today()) return false;
  const p = S.profiles.find((x) => x.id === l.id);
  return !!p && restDue(p);
}
function goRest() {
  restPending = false;
  if (isPlayerOpen()) closePlayer(true);
  const bed = inBedtime(S);
  if (!bed && P() !== GUEST) { S.restLock = { id: P().id, date: today() }; persist(); }
  go('rest', { reason: bed ? 'bed' : 'time' });
  setTimeout(() => speakPair(
    bed ? `${g('تصبحين', 'تصبح')} على خير يا ${kid()}` : `وقت الراحة يا ${kid()}. ${g('أحسنتِ', 'أحسنتَ')} اليوم!`,
    bed ? `Good night, ${P().name}` : `Time to rest, ${P().name}. Great job today!`), 400);
}
let overrun = 0;
setInterval(() => {
  const p = P();
  if (p === GUEST) return;
  if (p.usage.date !== today()) p.usage = { date: today(), seconds: 0, bonus: 0 };
  if (document.visibilityState !== 'visible' || ['start', 'onboard', 'rest', 'parent', 'car'].includes(screen)) return; // car: listening only, the screen is not watched
  p.usage.seconds += 5;
  GR.tick(p, isPlayerOpen() ? 'videos' : GR.sectionOf(screen), 5);
  persist();
  const left = allowedSeconds(S, p) - p.usage.seconds;
  if (S.timeWarn !== false && left > 0 && left <= 300 && !p.usage.warned && !inBedtime(S)) {
    p.usage.warned = true; persist();
    toast(`⏳ ${label('5 more minutes, then rest time', 'بقيت خمس دقائق، ثم وقت الراحة')}`, 6000);
    if (!isPlayerOpen()) speakPair(`بقيت خمس دقائق يا ${kid()}، ثم نرتاح.`, `${nameEn()}, five more minutes, then we rest.`);
  }
  if (restDue()) {
    if (isPlayerOpen()) { // let the current video finish, but never more than 5 extra minutes
      restPending = true;
      overrun += 5;
      if (overrun >= 300) { overrun = 0; goRest(); }
    } else if (!['dplay'].includes(screen)) goRest(); // never interrupt a word mid-dictation; next screen change will
  } else overrun = 0;
}, 5000);

// ---------- parent gate (math question, or the parent's PIN) ----------
// Wrong answers are counted: after 3, the gate locks for 1 minute, then 2, 4… (at most 15 minutes), so a child
// cannot guess the PIN by trying again and again. With a 6–10 year-old in the family and no PIN, the question is harder.
const GATE_FREE_TRIES = 3;
function gateQuestion() {
  const hard = S.profiles.some((p) => p.age === 'big');
  const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const a = hard ? r(13, 29) : r(12, 19), b = hard ? r(13, 19) : r(3, 9);
  return { q: `${a} × ${b} = ?`, ans: String(a * b) };
}
function gateWait() { return Math.max(0, Math.ceil(((S.gate?.until || 0) - Date.now()) / 1000)); }
function parentGate(onOk = () => go('parent')) {
  stopVoice();
  document.querySelector('.gate')?.remove();
  const usePin = !!S.pin;
  let cur = usePin ? { q: 'PIN', ans: S.pin } : gateQuestion();
  let typed = '';
  let tick;
  const m = document.createElement('div');
  m.className = 'gate';
  const close = () => { clearInterval(tick); m.remove(); };
  const draw = () => {
    const wait = gateWait();
    m.innerHTML = `<div class="gatebox"><h2>Grown-ups only · للكبار فقط</h2>
      ${wait ? `<p class="q gwait">⏳ <bdi>${wait}</bdi> s</p><p class="muted">Too many wrong answers. Please wait. · انتظر قليلاً</p>`
        : `<p class="q">${cur.q}</p><p class="gtyped">&nbsp;</p>
      <div class="gpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'].map((x) => `<button data-n="${x}">${x}</button>`).join('')}</div>`}
      <button class="gclose" data-n="x" aria-label="Close">✖</button></div>`;
    clearInterval(tick);
    if (wait) tick = setInterval(() => (gateWait() ? (m.querySelector('.gwait bdi').textContent = gateWait()) : draw()), 1000);
  };
  const show = () => { const el = m.querySelector('.gtyped'); if (el) el.textContent = (usePin ? '•'.repeat(typed.length) : typed) || ' '; };
  const submit = () => {
    if (typed === cur.ans) { S.gate = { fails: 0, until: 0 }; persist(); close(); onOk(); return; }
    const fails = (S.gate?.fails || 0) + 1;
    const until = fails >= GATE_FREE_TRIES ? Date.now() + Math.min(15, 2 ** (fails - GATE_FREE_TRIES)) * 60000 : 0;
    S.gate = { fails, until }; persist();
    sfx.oops(); buzz(80);
    typed = '';
    if (!usePin) cur = gateQuestion();
    draw();
    const box = m.querySelector('.gatebox');
    box?.classList.add('shake');
  };
  m.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const n = t.dataset.n;
    if (n === 'x') return close();
    if (gateWait()) return;
    if (n === '⌫') typed = typed.slice(0, -1);
    else if (n === '✔') return submit();
    else if (typed.length < (usePin ? 4 : 3)) typed += n;
    show();
    if (usePin && typed.length === 4) submit();
  });
  draw();
  document.body.appendChild(m);
}

// ---------- events ----------
let holdTimer;
document.addEventListener('pointerdown', (e) => {
  const h = e.target.closest('[data-hold]');
  if (!h) return;
  h.classList.add('holding');
  holdTimer = setTimeout(() => { h.classList.remove('holding'); parentGate(h.dataset.hold === 'quick' ? openSettings : undefined); }, 1500);
});
['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => document.addEventListener(ev, () => {
  clearTimeout(holdTimer);
  document.querySelectorAll('.holding').forEach((x) => x.classList.remove('holding'));
}, true));

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, [data-action]');
  if (!t || t.closest('.gate') || t.closest('.player')) return;
  const d = t.dataset;
  if (t.closest('.sheet')) return sheetClick(t, d);
  if (d.hold) return; // handled by press-and-hold

  // onboarding
  if (d.ob) {
    obRead();
    params.form[d.ob] = d.val;
    sfx.tap();
    render();
    if (d.ob === 'lang' || d.ob === 'avatar' || d.ob === 'gender' || d.ob === 'age') { /* keep typed names */ }
    return;
  }
  if (d.action === 'ob-save') return obSave();
  if (d.go === 'onboard' && screen === 'start' && restLocked()) return parentGate(() => { S.restLock = null; persist(); go('onboard'); });
  if (d.pick) return enterAs(d.pick);

  if (screen === 'parent') return parentClick(t, d);
  if (dict.onClick(t, d)) return;
  if (extras.onClick(t, d)) return;
  if (car.onClick(t, d)) return;
  if (fun.onClick(t, d)) return;
  if (games.onClick(t, d)) return;
  if (life.onClick(t, d)) return;
  if (school?.onClick(t, d)) return;
  sfx.tap();
  if (d.action === 'card-auto') { cardAuto = !cardAuto; if (!cardAuto) { stopVoice(); cardTok++; } render(); return; }
  if (d.action === 'card-quiz') { const tp = params.topic; go('find', { ftopic: tp, back: tp }); return; }
  if (d.action === 'plan-done') { speakPair(g('أحسنتِ اليوم!', 'أحسنتَ اليوم!'), 'Great job today!'); confetti(18); return; }
  if (d.action === 'wotd') return openWotd();
  if (d.action === 'greet') { speakPair(`أهلًا يا ${kid()}! ماذا ${g('تريدين', 'تريد')} أن ${g('تفعلي', 'تفعل')} اليوم؟`, `Hello ${nameEn()}! What would you like to do today?`); return; }
  if (d.dua) {
    const x = DUAS[Number(d.dua)];
    if (real()) { const b = GR.heardDua(P(), Number(d.dua)); persist(); celebrate(b); }
    t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble');
    say([[x.ar, 'ar'], ...(wantEn() ? [[x.en, 'en']] : [])]);
    return;
  }

  if (d.go) {
    if (d.go === 'start') stopVoice();
    if (screen === 'home' && SECTIONS[d.go] && P() !== GUEST) { P().last = d.go; persist(); }
    go(d.go);
    if ((d.sayAr || d.sayEn) && S.sayLabels !== false) speakPair(d.sayAr, d.sayEn);
    return;
  }
  if (d.cat && !d.play) {
    params.cat = d.cat;
    render();
    if (S.sayLabels !== false) speakPair(d.sayAr, d.sayEn);
    return;
  }
  if (d.play) return playFrom(d.cat, Number(d.play));
  if (d.topic) { go('card', { topic: d.topic, i: 0 }); return; }
  if (d.step) {
    const tp = LEARN_TOPICS.find((x) => x.id === params.topic);
    params.i = (params.i + Number(d.step) + tp.items.length) % tp.items.length;
    render();
    return;
  }
  if (d.action === 'say-card') {
    t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble');
    sayCard();
    return;
  }
  if (d.adab) {
    const x = ADAB[Number(d.adab)];
    t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble');
    speakPair(`${x.tAr}. ${x.ar}`, `${x.tEn}. ${x.en}`);
    return;
  }
  if (d.tk !== undefined) { params.tk = Number(d.tk); tas = { n: 0 }; render(); say([[TASBIH[params.tk].ar, 'ar']]); return; }
  if (d.tgoal) { if (real()) { P().tasbihGoal = Number(d.tgoal); persist(); } else GUEST.tasbihGoal = Number(d.tgoal); tas = { n: 0 }; render(); return; }
  if (d.action === 'tasbih') return tasbihTap(t);
  if (d.dhikr) {
    const x = DHIKR[Number(d.dhikr)];
    t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble');
    say([[x.ar, 'ar'], ...(wantEn() ? [[x.en, 'en']] : [])]);
    return;
  }
  if (d.game) { go(d.game); return; }
  if (d.choice) return chooseFind(Number(d.choice), t);
  if (d.action === 'repeat-ask') return askFind();
  if (d.pair) return flipPair(Number(d.pair), t);
  if (d.sticker) {
    if (t.classList.contains('got')) { sfx.sticker(); t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble'); }
    else speakPair(g('اجمعي النجوم لتحصلي على ملصق', 'اجمع النجوم لتحصل على ملصق'), 'Collect stars to get a sticker!');
  }
});

document.addEventListener('keydown', (e) => {
  if (screen === 'dplay' && !document.querySelector('.gate')) dict.onKey(e);
  if (screen === 'onboard' && e.key === 'Enter' && e.target.id === 'obName') obSave();
});

// swipe between learn cards
let sx = null;
document.addEventListener('touchstart', (e) => { if (screen === 'card') sx = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => {
  if (screen !== 'card' || sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  sx = null;
  if (Math.abs(dx) < 60) return;
  const tp = LEARN_TOPICS.find((x) => x.id === params.topic);
  const dir = (dx < 0 ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1);
  params.i = (params.i + dir + tp.items.length) % tp.items.length;
  render();
});

// ---------- parent panel actions ----------
const PK = () => S.profiles.find((p) => p.id === params.pk);
function parentClick(t, d) {
  if (d.qs === 'update') return checkUpdate(true);
  if (d.qs === 'car') return go('car');
  const pk = PK();
  if (d.pk) { readParentInputs(); params.pk = d.pk; persist(); render(); return; }
  const seg = t.closest('[data-seg]');
  if (seg && d.val !== undefined) {
    readParentInputs();
    const k = seg.dataset.seg;
    if (k === 'limit') { if (pk) pk.limitMin = Number(d.val); }
    else if (k === 'voiceMode') { S.voiceMode = d.val; setVoiceMode(d.val); }
    else if (pk) {
      if (k === 'rate') pk.rate = Number(d.val);
      else if (k === 'years') { pk.birthYear = thisYear() - Number(d.val); pk.age = ageFromYears(Number(d.val)); }
      else if (k === 'langMode') { [pk.lang, pk.uiLang] = LANG_MODES[d.val]; }
      else pk[k] = d.val;
      if (pk.id === S.current) setRate(pk.rate);
    }
    persist(); render();
    return;
  }
  if (d.action === 'parent-exit') {
    readParentInputs(); persist();
    if (!S.profiles.length) return go('onboard');
    if (restDue()) return goRest();
    go('home');
    return;
  }
  if (d.action === 'add-child') { readParentInputs(); persist(); go('onboard'); return; }
  if (d.voice) {
    S.voice = { ...(S.voice || {}), [d.vlang]: d.voice };
    setVoicePrefs(S.voice); persist(); render();
    say(d.vlang === 'ar' ? [[`أهلاً يا ${pk?.nameAr || pk?.name || ''}، هذه قطة صغيرة جميلة`, 'ar']] : [[`Hello ${pk?.name || ''}, this is a lovely little cat`, 'en']], { rate: pk?.rate, device: true });
    return;
  }
  if (d.action === 'test-voice' && pk) {
    readParentInputs();
    say([[`أهلاً ${pk.nameAr || pk.name}، هذه قطة`, 'ar'], [`Hello ${pk.name}, this is a cat`, 'en']], { rate: pk.rate, device: S.voiceMode === 'device' });
    return;
  }
  if (d.action === 'bonus' && pk) { pk.usage.bonus = (pk.usage.bonus || 0) + 30; persist(); render(); return; }
  if (d.action === 'set-limit' && pk) {
    readParentInputs();
    const h = Math.max(0, Math.min(12, Number(document.getElementById('pLimH').value) || 0));
    const m = Math.max(0, Math.min(59, Number(document.getElementById('pLimM').value) || 0));
    pk.limitMin = h * 60 + m; // 0 h 0 min = no limit
    persist(); render();
    return;
  }
  if (d.action === 'limit-suggested' && pk) { readParentInputs(); pk.limitMin = LIMIT_FOR_AGE[pk.age] || 60; persist(); render(); return; }
  if (d.action === 'limit-all' && pk) {
    readParentInputs();
    if (confirm(`Use ${pk.limitMin ? fmtMin(pk.limitMin) : 'no limit'} a day for every child?`)) { S.profiles.forEach((p) => { p.limitMin = pk.limitMin; }); persist(); render(); }
    return;
  }
  if (d.action === 'copy-report' && pk) {
    const txt = reportText(pk);
    (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => { t.textContent = '✅ Copied'; }, () => prompt('Copy this summary:', txt));
    return;
  }
  if (d.action === 'clear-history' && pk) {
    if (confirm(`Clear the list of videos ${pk.name} watched?`)) { pk.log = []; persist(); render(); }
    return;
  }
  if (d.action === 'reset-child' && pk) {
    if (confirm(`Reset stars, stickers and Listen & Write progress for ${pk.name}?`)) {
      const fresh = newProfile();
      Object.assign(pk, { stars: 0, streak: fresh.streak, dict: { ...fresh.dict, lang: pk.dict.lang }, log: [] });
      persist(); render();
    }
    return;
  }
  if (d.action === 'delete-child' && pk) {
    if (confirm(`Delete ${pk.name} and all of their progress? This cannot be undone.`)) {
      S.profiles = S.profiles.filter((p) => p.id !== pk.id);
      removeKidPics(pk.id).catch(() => {});
      if (S.current === pk.id) S.current = S.profiles[0]?.id || null;
      params.pk = S.current;
      persist(); render();
    }
    return;
  }
  if (d.action === 'set-pin') {
    const v = document.getElementById(d.pinInput || 'pPin').value.trim();
    if (!/^\d{4}$/.test(v)) { alert('The PIN must be 4 digits.'); return; }
    S.pin = v; persist(); render();
    return;
  }
  if (d.action === 'clear-pin') { S.pin = ''; persist(); render(); return; }
  if (d.action === 'add-video') return addVideo();
  if (d.action === 'dl-files') return dlFiles();
  if (d.action === 'dl-url') return dlUrl();
  if (d.dldel) {
    const v = savedList().find((x) => x.id === d.dldel);
    if (v && confirm(`Delete "${v.t}" from this device?`)) removeSaved(v.id).then(render);
    return;
  }
  if (d.action === 'offline-pack') return offlinePack(t);
  if (d.action === 'backup') return backup();
  if (d.del) { S.custom = S.custom.filter((v) => v.id !== d.del); S.hidden = S.hidden.filter((x) => x !== d.del); persist(); render(); }
}
function readParentInputs() {
  const v = (id) => document.getElementById(id);
  const pk = PK();
  if (pk && v('pOpenAll')) pk.dict.openAll = v('pOpenAll').checked;
  if (pk && v('pName')) {
    pk.name = v('pName').value.trim() || pk.name || 'Child';
    pk.nameAr = v('pNameAr').value.trim();
  }
  if (v('pMusic')) S.musicFree = v('pMusic').checked;
  if (v('pCalm')) { S.calm = v('pCalm').checked; applyCalm(); }
  if (v('pBed')) {
    S.bedtimeOn = v('pBed').checked;
    S.bedFrom = v('pBedFrom').value || '20:00';
    S.bedTo = v('pBedTo').value || '07:00';
  }
}
document.addEventListener('change', (e) => {
  if (screen !== 'parent') return;
  if (e.target.id === 'restoreFile') { const f = e.target.files[0]; e.target.value = ''; return restore(f); } // same file can be picked again (e.g. after a wrong password)
  if (e.target.id === 'dlFile') {
    const n = e.target.files.length;
    document.getElementById('dlMsg').textContent = n ? `${n} file${n > 1 ? 's' : ''} chosen – press “Save to this device”.` : '';
    return;
  }
  const id = e.target.dataset.show;
  if (id) {
    S.hidden = e.target.checked ? S.hidden.filter((x) => x !== id) : [...new Set([...S.hidden, id])];
    persist();
    return;
  }
  readParentInputs(); persist();
});
function addVideo() {
  const msg = document.getElementById('pAddMsg');
  const id = parseYouTubeId(document.getElementById('pUrl').value);
  if (!id) { msg.textContent = '⚠️ That does not look like a YouTube link.'; return; }
  if (allVideos().some((v) => v.id === id)) { msg.textContent = 'Already in the list.'; return; }
  const img = new Image();
  img.onload = () => {
    if (img.naturalWidth <= 120) { msg.textContent = '⚠️ Video not found.'; return; } // YouTube's grey placeholder is 120px
    S.custom.push({
      id, c: document.getElementById('pCat').value, l: document.getElementById('pLang').value,
      m: !document.getElementById('pNoMusic').checked, t: document.getElementById('pTitle').value.trim() || 'My video',
    });
    readParentInputs(); persist(); render();
    document.getElementById('pAddMsg').textContent = '✅ Added!';
  };
  img.onerror = () => { msg.textContent = '⚠️ Could not check the video (are you online?).'; };
  img.src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
}

// ---------- downloads, offline pack, backup ----------
function dlMeta() {
  return {
    c: document.getElementById('dlCat').value, l: document.getElementById('dlLang').value,
    m: !document.getElementById('dlNoMusic').checked, t: document.getElementById('dlTitle').value.trim(),
  };
}
async function dlFiles() {
  const files = [...(document.getElementById('dlFile').files || [])];
  const msg = document.getElementById('dlMsg');
  if (!files.length) { msg.textContent = '⚠️ Choose one or more video / audio files first.'; return; }
  const meta = dlMeta();
  askPersist();
  let ok = 0;
  for (const [k, f] of files.entries()) {
    msg.textContent = `⏳ Saving ${k + 1} / ${files.length}: ${f.name} (${fmtSize(f.size)})…`;
    try { await saveBlob(f, { ...meta, t: files.length > 1 ? '' : meta.t, name: f.name }); ok++; }
    catch (err) { msg.textContent = `⚠️ ${f.name}: ${err.name === 'QuotaExceededError' ? 'the device is full' : err.message}`; await new Promise((r) => setTimeout(r, 1500)); }
  }
  render();
  document.getElementById('dlMsg').textContent = `✅ ${ok} saved. They are in Videos → 📥 Saved.`;
}
async function dlUrl() {
  const url = document.getElementById('dlUrl').value.trim();
  const msg = document.getElementById('dlMsg');
  if (parseYouTubeId(url)) { msg.textContent = '⚠️ YouTube does not allow saving its videos. Use “Add a video” below to add it for online watching.'; return; }
  if (!/^https?:\/\//.test(url)) { msg.textContent = '⚠️ Paste a full link that starts with https://'; return; }
  msg.textContent = '⏳ Downloading…';
  askPersist();
  try {
    await saveFromUrl(url, dlMeta());
    render();
    document.getElementById('dlMsg').textContent = '✅ Saved! It is in Videos → 📥 Saved.';
  } catch (err) {
    msg.textContent = `⚠️ Could not download (${err.message}). Many websites block downloads from other apps – download the file to your phone first, then use “Choose videos / audio”.`;
  }
}
async function fillStorage() {
  const el = document.getElementById('dlStore');
  if (!el) return;
  const s = await storageInfo();
  el.textContent = s.quota ? `Storage: ${fmtSize(s.used)} used of about ${fmtSize(s.quota)} available${s.persisted ? ' · 🔒 protected from automatic clean-up' : ''}.` : '';
}
async function offlinePack(btn) {
  const msg = document.getElementById('packMsg');
  const shell = ['./', './index.html', './manifest.webmanifest', './css/styles.css', './js/app.js', './js/data.js', './js/store.js',
    './js/voice.js', './js/player.js', './js/media.js', './js/dictation.js', './js/dictation-data.js', './js/scenes.js', './js/extras.js', './js/stories-data.js',
    './js/growth.js', './js/school.js', './js/school-data.js', './js/wotd-data.js', './js/islam-data.js', './js/gallery.js', './js/car.js', './js/fun.js', './js/fun-data.js', './js/life.js', './js/life-data.js', './js/games.js', './js/sounds.js', './audio/sfx/index.json',
    './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './privacy.html'];
  const fonts = ['./fonts/fonts.css', './fonts/baloo-2-latin.woff2', './fonts/baloo-2-latin-ext.woff2', './fonts/baloo-bhaijaan-2-arabic.woff2', './fonts/baloo-bhaijaan-2-latin.woff2', './fonts/baloo-bhaijaan-2-latin-ext.woff2'];
  const pics = allVideos().map((v) => `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`);
  let voices = [];
  try { voices = (await (await fetch('./audio/index.json')).json()).map((k) => `./audio/${k}.mp3`); } catch { /* no recordings */ }
  try { voices.push(...(await (await fetch('./audio/sfx/index.json')).json()).map((k) => `./audio/sfx/${k}.mp3`)); } catch { /* no sounds */ }
  btn.disabled = true;
  askPersist();
  try {
    const n = await cacheEverything([...shell, './audio/index.json', ...fonts, ...pics, ...voices], (k, all) => { msg.textContent = `⏳ ${k} / ${all}`; });
    msg.textContent = `✅ Done – ${n} files stored. ${navigator.serviceWorker?.controller ? '' : 'Open the app once more from the Home Screen icon so offline mode switches on.'}`;
  } catch (err) { msg.textContent = '⚠️ ' + err.message; }
  btn.disabled = false;
  fillStorage();
}
// backups: plain JSON, or locked with a password (PBKDF2-SHA-256 → AES-GCM, all inside the browser; the password is never stored)
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function backupKey(pass, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function backup() {
  const pass = document.getElementById('bkPass')?.value || '';
  let data = JSON.stringify({ app: 'ayla', version: 2, saved: new Date().toISOString(), state: S }, null, 1);
  if (pass) {
    if (pass.length < 6) { alert('Please use a password of at least 6 characters.'); return; }
    if (!crypto?.subtle) { alert('This browser cannot lock files with a password here.'); return; }
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await backupKey(pass, salt), new TextEncoder().encode(data));
    data = JSON.stringify({ app: 'ayla', enc: 'pbkdf2-sha256-250000/aes-256-gcm', saved: new Date().toISOString(), salt: b64(salt), iv: b64(iv), data: b64(enc) });
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.download = `ayla-backup-${today()}${pass ? '-locked' : ''}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function restore(file) {
  if (!file) return;
  try {
    let j = JSON.parse(await file.text());
    if (j.enc) {
      const pass = prompt('This backup is locked. Password:');
      if (!pass) return;
      try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(j.iv) }, await backupKey(pass, unb64(j.salt)), unb64(j.data));
        j = JSON.parse(new TextDecoder().decode(plain));
      } catch { throw new Error('wrong password'); }
    }
    const st = j.state || j;
    if (!Array.isArray(st.profiles)) throw new Error('not an Ayla backup');
    if (!confirm(`Restore ${st.profiles.length} child(ren) from this backup? The progress on this device will be replaced.`)) return;
    for (const k of Object.keys(S)) delete S[k];
    Object.assign(S, st);
    persist();
    location.reload();
  } catch (err) { alert('⚠️ Could not restore: ' + err.message); }
}

// ---------- boot ----------
refreshSaved().then((l) => { if (l.length && ['videos', 'islam', 'parent'].includes(screen)) render(); });
window.addEventListener('online', () => ['videos', 'islam'].includes(screen) && render());
window.addEventListener('offline', () => ['videos', 'islam'].includes(screen) && render());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !car.isPlaying()) stopVoice(); }); // the car keeps talking
setVoicePrefs(S.voice);
setVoiceMode(S.voiceMode);
initVoice();
document.addEventListener('click', () => unlockAudio(), { capture: true });
onVoices(() => { if (screen === 'parent') render(); });
setRate(P().rate);
persist();
render();

// ---------- updates ----------
// version.json on the website says which version is live. When it differs from this copy, a ✨ button appears on
// the home screen; tapping it clears the old app files (never the children's progress, saved videos or drawings)
// and reloads. Checked when the app opens, whenever it comes back to the screen, and every 30 minutes.
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
async function checkUpdate(manual = false) {
  const show = (html) => document.querySelectorAll('.upmsg').forEach((m) => { m.innerHTML = html; });
  if (manual) show('⏳ Checking… · جارٍ التحقق');
  try {
    const r = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    liveVersion = (await r.json()).version;
  } catch {
    if (manual) show('📶 No internet – try again later · لا يوجد إنترنت');
    return;
  }
  if (newer(liveVersion, APP_VERSION)) {
    if (manual) show(`✨ Version <b>${esc(liveVersion)}</b> is ready. <button class="pbtn primary" data-qs="apply-update">Update now · حدّث الآن</button>`);
    showUpdateBar();
  } else if (manual) show(`✅ You have the latest version (${APP_VERSION}) · لديك أحدث نسخة`);
}
function showUpdateBar() {
  document.querySelector('.upbar')?.remove();
  if (!liveVersion || !newer(liveVersion, APP_VERSION) || !['home', 'start'].includes(screen)) return; // never in the middle of a lesson
  const b = document.createElement('button');
  b.className = 'upbar clay';
  b.dataset.qs = 'apply-update';
  b.innerHTML = `✨ ${label('New update – tap to get it', 'تحديث جديد – اضغط هنا')}`;
  document.body.appendChild(b);
}
async function applyUpdate() {
  document.querySelectorAll('.upbar, .upmsg').forEach((x) => { x.textContent = '⏳ …'; });
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ayla-v')).map((k) => caches.delete(k))); // old app files only
  } catch { /* no service worker: a plain reload is enough */ }
  location.reload();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-qs="apply-update"]');
  if (b) { e.stopPropagation(); applyUpdate(); }
}, true);
setTimeout(() => checkUpdate(), 3000);
setInterval(() => checkUpdate(), 30 * 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });

const canSW = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.search.includes('sw'));
if (canSW) navigator.serviceWorker.register('./sw.js').catch(() => {});

window.__ayla = { S, P, go, render, get screen() { return screen; } }; // for testing
