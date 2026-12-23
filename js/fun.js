// v5.4 activities: the Baby corner (under 2, with a grown-up), Arabic letter games, sorting and odd-one-out,
// "Know my deen" (pillars, Allah's names, Hijri months, wudu and salah steps, Islamic quiz, prophet stories)
// and the 🎲 Surprise button that opens a random activity for the child's age.
import { AR_WORDS, PILLARS, IMAN, NAMES, MONTHS, STEPS, IQUIZ } from './fun-data.js';
import { STORIES } from './stories-data.js';
import { playSound, soundFor } from './sounds.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const AR_DIGITS = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
const firstLetter = (w) => (/^[أإآا]/.test(w) ? 'أ' : w[0]);

export function createFun(ctx) {
  const { P, esc, label, topbar, say, speakPair, sfx, buzz, confetti, addStar, kid, g, wantAr, wantEn, go, LEARN_TOPICS, praise, nameEn,
    track, gameRight, tier, stopVoice, mascot, isBaby } = ctx;
  let st = {};
  let readTok = 0;
  const lastSurprise = [];

  function stop() {
    clearTimeout(st.timer);
    readTok++;
    st = {};
  }
  const topic = (id) => LEARN_TOPICS.find((t) => t.id === id);
  const items = (ids) => LEARN_TOPICS.filter((t) => ids.includes(t.id)).flatMap((t) => t.items.map((it) => ({ ...it, topic: t.id })))
    .filter((it) => it.e && [...it.e].length <= 2 && !it.e.includes(' '));
  const LETTERS = topic('arabic').items; // { letter, e, ar: 'باء، بطة', word }
  const letterName = (l) => LETTERS.find((x) => x.letter === l)?.ar.split('،')[0] || l;
  const num = (n) => (P().lang === 'ar' ? AR_DIGITS(n) : n);

  // ================= BABY CORNER (under 2) =================
  function baby() {
    const tiles = [
      ['btap', '🐮', 'Tap & hear', 'المس واسمع', '#ff9f43'],
      ['bpeek', '🙈', 'Peekaboo', 'أين هو؟', '#54a0ff'],
      ['bcolor', '🎨', 'Colours', 'الألوان', '#a55eea'],
      ['bubbles', '🫧', 'Bubbles', 'فقاعات', '#0fb9b1'],
      ['music', '🎹', 'Music', 'موسيقى', '#ee5a8f'],
      ['learn', '🦁', 'Picture cards', 'بطاقات', '#20bf6b'],
      ['islam', '🕌', 'Lovely words', 'كلمات جميلة', '#10ac84'],
      ['videos', '🎬', 'Videos', 'فيديو', '#ff6b6b'],
    ];
    return `${topbar()}
      <section class="hello">
        <div class="wiggle">${mascot('happy', 80)}</div>
        <div class="bubble" data-action="greet">${label(`Hello, ${nameEn()}!`, `أهلًا يا ${kid()}!`)}</div>
      </section>
      <p class="bnote">👪 ${label('Play together: point, name and smile. A few minutes is plenty.', 'العبوا معًا: أشيروا وسمّوا وابتسموا. دقائق قليلة تكفي.', 'tiny')}</p>
      <section class="htiles tiny baby">
        ${tiles.map(([id, e, en, ar, c], k) => `<button class="htile" style="--c:${c};--d:${(k % 4) * 0.4}s" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}" aria-label="${en} · ${ar}">
          <span class="hbadge"><span class="he">${e}</span></span>${label(en, ar)}</button>`).join('')}
      </section>
      ${surpriseBtn()}`;
  }
  const babyBack = () => (isBaby() ? 'home' : 'play');
  // tap anywhere: an animal or a car pops up where the finger was, and says its name and sound
  function btap() {
    return `${topbar(label('Tap & hear', 'المس واسمع'), babyBack())}
      <section class="bstage" id="bstage"><p class="bhint">👆</p></section>`;
  }
  function btapAfter() {
    const stage = document.getElementById('bstage');
    if (!stage) return;
    const pool = shuffle(items(['animals', 'vehicles', 'sea', 'bugs']));
    let k = 0, lastSay = 0;
    stage.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      stage.querySelector('.bhint')?.remove();
      const it = pool[k++ % pool.length];
      const r = stage.getBoundingClientRect();
      const s = document.createElement('span');
      s.className = 'bpop';
      s.textContent = it.e;
      s.style.left = `${e.clientX - r.left}px`; s.style.top = `${e.clientY - r.top}px`;
      stage.appendChild(s);
      setTimeout(() => s.remove(), 1800);
      sfx.pop(); buzz(15);
      const now = Date.now();
      if (now - lastSay > 700) {
        lastSay = now; stopVoice();
        const real = soundFor(it.e); // the real sound first, then its name
        if (real) playSound(real, { max: 2000 }).then(() => speakPair(it.ar, it.en));
        else speakPair(`${it.ar}${it.sAr ? `، ${it.sAr}` : ''}`, `${it.en}${it.sEn ? `, ${it.sEn}` : ''}`);
      }
    });
  }
  // peekaboo: a blanket hides a friend; tap to find it, tap again to hide it
  function bpeek() {
    return `${topbar(label('Peekaboo', 'أين هو؟'), babyBack())}
      <section class="bpeek"><button class="peek" data-f="peek" aria-label="peekaboo"><span class="pcover">🙈</span></button></section>`;
  }
  function peek(btn) {
    const open = btn.classList.toggle('open');
    if (open) {
      const it = st.peekPool?.length ? st.peekPool.pop() : (st.peekPool = shuffle(items(['animals', 'sea', 'bugs']))).pop();
      btn.innerHTML = `<span class="pfriend">${it.e}</span>`;
      sfx.win(); buzz(20);
      speakPair(`ها هو! ${it.ar}!`, `Peekaboo! A ${it.en.toLowerCase()}!`);
    } else {
      btn.innerHTML = '<span class="pcover">🙈</span>';
      sfx.flip();
      speakPair('أين هو؟', 'Where is it?');
    }
  }
  // colours: the whole screen turns one colour and says its name
  function bcolor() {
    const cols = topic('colors').items;
    const c = cols[(st.ci || 0) % cols.length];
    return `${topbar(label('Colours', 'الألوان'), babyBack())}
      <button class="bcolor" data-f="color" style="--bc:${c.color}"><span class="blob"></span>${label(c.en, c.ar)}</button>`;
  }
  function nextColor() {
    st.ci = ((st.ci || 0) + 1) % topic('colors').items.length;
    ctx.render();
    const c = topic('colors').items[st.ci];
    sfx.pop(); buzz(15);
    speakPair(c.ar, c.en);
  }

  // ================= QUIZ ENGINE (letters, sort, odd one out, Islamic quiz) =================
  const TITLES = {
    lfirst: ['First letter', 'الحرف الأول'], lsound: ['Find the letter', 'أين الحرف؟'], sort: ['Sort it!', 'رتّبها'],
    odd: ['Odd one out', 'أيّها مختلف؟'], iquiz: ['Islamic quiz', 'مسابقة إسلامية'],
  };
  const BACKS = { lfirst: 'arabic', lsound: 'arabic', sort: 'learn', odd: 'learn', iquiz: 'islam' };
  function quizScreen(kind) {
    const [en, ar] = TITLES[kind];
    return `${topbar(label(en, ar), BACKS[kind])}
      <div class="ask" data-f="ask"><span class="ear">🔊</span><span id="fask"></span></div>
      <section class="qstage ${kind}" id="fstage"></section>
      <section class="choices n3" id="fopts"></section>
      ${kind === 'iquiz' ? '<p class="fscore" id="fscore"></p>' : ''}`;
  }
  const SORT_PAIRS = [['animals', 'fruits'], ['sea', 'animals'], ['fruits', 'veggies'], ['vehicles', 'animals'], ['clothes', 'fruits'], ['bugs', 'sea']];
  function round(kind) {
    st.kind = kind; st.tries = 0; st.done = false;
    const big = tier() !== 'tiny';
    let stage = '', opts = [], answer = 0, askAr = '', askEn = '', arOnly = false;
    if (kind === 'lfirst') {
      const pool = [...LETTERS.map((x) => ({ w: x.word, e: x.e, l: x.letter, rec: x.ar })), ...AR_WORDS.map((x) => ({ w: x.w, e: x.e, l: firstLetter(x.w) }))];
      const t = pick(pool.filter((x) => x.w !== st.lastW));
      st.lastW = t.w;
      const set = new Set([t.l]);
      while (set.size < 3) set.add(pick(LETTERS).letter);
      opts = shuffle([...set]); answer = opts.indexOf(t.l);
      stage = `<div class="lword pop-in"><span class="lwe">${t.e}</span><b lang="ar" class="lww">${esc(t.w)}</b></div>`;
      st.optHtml = (o) => `<span class="qletter" lang="ar">${o}</span>`;
      askAr = `بأيّ حرفٍ تبدأ كلمة: ${t.w}؟`; askEn = `Which letter does “${t.w}” start with?`; arOnly = true;
      st.right = t.rec ? [[t.rec, 'ar']] : [[`${letterName(t.l)}، ${t.w}`, 'ar']];
    }
    if (kind === 'lsound') {
      const t = pick(LETTERS.filter((x) => x.letter !== st.lastL));
      st.lastL = t.letter;
      const n = big ? 4 : 3;
      const set = new Set([t.letter]);
      while (set.size < n) set.add(pick(LETTERS).letter);
      opts = shuffle([...set]); answer = opts.indexOf(t.letter);
      stage = '<div class="lear pop-in">👂🔤</div>';
      st.optHtml = (o) => `<span class="qletter" lang="ar">${o}</span>`;
      const nm = letterName(t.letter);
      askAr = `أين حرف ${nm}؟`; askEn = `Where is the letter ${nm}?`; arOnly = true;
      st.right = [[t.ar, 'ar']]; st.reveal = t.e;
    }
    if (kind === 'sort') {
      if (!st.pair || st.sorted >= 6) { st.pair = pick(SORT_PAIRS.filter((p) => p !== st.pair)); st.sorted = 0; }
      const [a, b] = st.pair;
      const ta = topic(a), tb = topic(b);
      const side = Math.random() < 0.5 ? a : b;
      const it = pick(items([side]).filter((x) => x.e !== st.lastE));
      st.lastE = it.e;
      opts = [ta, tb]; answer = side === a ? 0 : 1;
      stage = `<div class="sortitem pop-in"><span>${it.e}</span></div>`;
      st.optHtml = (o) => `<span class="basket"><span class="be">${o.emoji}</span>${label(o.en, o.ar, 'tiny')}</span>`;
      askAr = `أين يذهب: ${it.ar}؟`; askEn = `Where does the ${it.en.toLowerCase()} go?`;
      st.right = null; st.sortItem = it;
    }
    if (kind === 'odd') {
      const groups = ['animals', 'fruits', 'vehicles', 'sea', 'veggies', 'clothes', 'bugs'];
      const [a, b] = shuffle(groups);
      const main = shuffle(items([a])).slice(0, big ? 3 : 2);
      const odd = pick(items([b]));
      opts = shuffle([...main, odd]); answer = opts.indexOf(odd);
      st.optHtml = (o) => `<span class="emoji-face">${o.e}</span>`;
      askAr = 'أيّها مختلف؟'; askEn = 'Which one is different?';
      st.right = null; st.oddWhy = [topic(a), odd];
    }
    if (kind === 'iquiz') {
      st.qorder = st.qorder?.length ? st.qorder : shuffle(IQUIZ.map((_, i) => i));
      const q = IQUIZ[st.qorder.pop()];
      const order = shuffle([0, 1, 2]);
      opts = order.map((i) => q.o[i]); answer = order.indexOf(0);
      st.optHtml = (o) => `<span class="iqo"><span class="iqe">${/^\d+$/.test(o[0]) ? `<span class="qnum">${num(o[0])}</span>` : o[0]}</span>${label(o[2], o[1], 'tiny')}</span>`;
      askAr = q.ar; askEn = q.en;
      st.right = null; st.q = q;
    }
    st.opts = opts; st.answer = answer; st.askAr = askAr; st.askEn = askEn; st.arOnly = arOnly;
    document.getElementById('fstage').innerHTML = stage;
    const box = document.getElementById('fopts');
    box.className = `choices n${opts.length} f-${kind}`;
    box.innerHTML = opts.map((o, k) => `<button class="choice pop-in" style="animation-delay:${k * 0.08}s" data-fopt="${k}">${st.optHtml(o)}</button>`).join('');
    document.getElementById('fask').innerHTML = arOnly ? `<b lang="ar" dir="rtl">${esc(askAr)}</b>` : label(askEn, askAr);
    const sc = document.getElementById('fscore');
    if (sc) sc.innerHTML = `✅ ${num(st.score || 0)}`;
    ask();
  }
  function ask() {
    if (!st.kind) return;
    if (st.arOnly) say([[st.askAr, 'ar']]); else speakPair(st.askAr, st.askEn);
  }
  const SKILL = { lfirst: 'letters', lsound: 'letters', sort: 'sort', odd: 'odd', iquiz: 'islam' };
  function choose(k, btn) {
    if (st.done) return;
    const kind = st.kind;
    if (k === st.answer) {
      st.done = true;
      btn.classList.add('right');
      if (!st.tries) { track.answer(SKILL[kind], true); st.score = (st.score || 0) + 1; }
      const sc = document.getElementById('fscore');
      if (sc) sc.innerHTML = `✅ ${num(st.score || 0)}`; // right the first time
      gameRight(kind);
      sfx.win(); buzz(20);
      const [pAr, pEn] = praise();
      if (kind === 'sort') {
        st.sorted = (st.sorted || 0) + 1;
        if (st.sorted >= 6) { confetti(); addStar(); }
        speakPair(`${pAr}! ${st.sortItem.ar}`, `${pEn}! ${st.sortItem.en}`);
      } else {
        confetti(); addStar();
        if (kind === 'lsound' && st.reveal) document.querySelector('.lear').textContent = st.reveal;
        if (st.right) say([[`${pAr}!`, 'ar'], ...st.right]);
        else if (kind === 'odd') speakPair(`${pAr}! ${st.oddWhy[1].ar}! ليس من ${st.oddWhy[0].ar}`, `${pEn}! ${st.oddWhy[1].en}! It is not in ${st.oddWhy[0].en.toLowerCase()}`);
        else if (kind === 'iquiz') speakPair(`${pAr}! ${st.q.o[0][1]}`, `${pEn}! ${st.q.o[0][2]}`);
      }
      st.timer = setTimeout(() => { if (st.kind === kind) round(kind); }, kind === 'sort' ? 1700 : 2600);
    } else {
      if (!st.tries) track.answer(SKILL[kind], false);
      st.tries++;
      btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      sfx.oops(); buzz(60);
      speakPair(g('حاولي مرة أخرى', 'حاول مرة أخرى'), 'Try again!');
      if (st.tries >= (tier() === 'tiny' ? 1 : 2)) document.querySelectorAll('#fopts .choice')[st.answer]?.classList.add('hint');
    }
  }

  // ================= ARABIC CORNER =================
  function arabic() {
    const tiles = [
      ['lfirst', '🍎', 'First letter', 'الحرف الأول', 't-orange'],
      ['lsound', '👂', 'Find the letter', 'أين الحرف؟', 't-blue'],
      ['lbuild', '🧩', 'Build the word', 'ركّب الكلمة', 't-purple'],
    ];
    return `${topbar(label('My letters', 'حروفي'), 'learn')}
      <section class="tiles">
        ${tiles.map(([id, e, en, ar, cls]) => `<button class="tile ${cls}" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}">
          <span class="tile-emoji">${e}</span>${label(en, ar)}</button>`).join('')}
        <button class="tile t-green" data-topic="arabic" data-say-ar="الحروف العربية" data-say-en="Arabic letters"><span class="tile-emoji letter">أ ب ت</span>${label('Letter cards', 'بطاقات الحروف')}</button>
      </section>`;
  }
  // build the word: tap the letters in order; the joined word appears at the end
  function lbuild() {
    return `${topbar(label('Build the word', 'ركّب الكلمة'), 'arabic')}
      <div class="ask" data-f="bsay"><span class="ear">🔊</span><span id="bpic" class="bpic"></span></div>
      <section class="bslots" id="bslots" dir="rtl"></section>
      <section class="btiles" id="btiles"></section>`;
  }
  function buildRound() {
    const short = tier() === 'tiny';
    const pool = AR_WORDS.filter((x) => (short ? [...x.w].length <= 3 : true) && x.w !== st.word?.w);
    const w = pick(pool);
    st.kind = 'lbuild'; st.word = w; st.pos = 0; st.tries = 0; st.done = false;
    const letters = [...w.w];
    st.tiles = shuffle(letters.map((l, i) => ({ l, i })));
    document.getElementById('bpic').innerHTML = `<span class="bwe">${w.e}</span>${wantEn() ? `<small>${esc(w.en)}</small>` : ''}`;
    document.getElementById('bslots').innerHTML = letters.map((_, i) => `<span class="bslot" data-i="${i}"></span>`).join('');
    document.getElementById('btiles').innerHTML = st.tiles.map((t, k) => `<button class="btile pop-in" style="animation-delay:${k * 0.06}s" data-fl="${k}" lang="ar">${t.l}</button>`).join('');
    say([[`${g('ركّبي', 'ركّب')} كلمة: ${w.w}`, 'ar']]);
  }
  function buildTap(k, btn) {
    if (st.done || btn.classList.contains('used')) return;
    const letters = [...st.word.w];
    const t = st.tiles[k];
    if (t.l === letters[st.pos]) {
      btn.classList.add('used'); btn.disabled = true;
      const slot = document.querySelector(`.bslot[data-i="${st.pos}"]`);
      if (slot) { slot.textContent = t.l; slot.classList.add('filled'); }
      st.pos++; sfx.pop(); buzz(10);
      if (st.pos >= letters.length) {
        st.done = true;
        if (!st.tries) track.answer('build', true);
        gameRight('lbuild');
        const box = document.getElementById('bslots');
        box.innerHTML = `<b class="bword pop-in" lang="ar">${esc(st.word.w)}</b>`;
        sfx.win(); confetti(); addStar();
        const [pAr] = praise();
        say([[`${pAr}! ${st.word.w}`, 'ar']]);
        st.timer = setTimeout(() => { if (st.kind === 'lbuild') buildRound(); }, 2800);
      }
    } else {
      if (!st.tries) track.answer('build', false);
      st.tries++;
      btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      sfx.oops(); buzz(40);
      // after a miss, the next letter glows
      const next = st.tiles.findIndex((x, j) => x.l === letters[st.pos] && !document.querySelector(`.btile[data-fl="${j}"]`)?.classList.contains('used'));
      document.querySelector(`.btile[data-fl="${next}"]`)?.classList.add('hint');
    }
  }

  // ================= KNOW MY DEEN =================
  const DEEN = [
    ['prophets', '📖', 'Prophet stories', 'قصص الأنبياء', '#8854d0'],
    ['pillars', '🕌', 'Pillars', 'الأركان', '#10ac84'],
    ['names', '✨', "Allah's names", 'أسماء الله الحسنى', '#f7b731'],
    ['wudu', '💧', 'Wudu', 'الوضوء', '#2e86de'],
    ['salah', '🧎', 'Salah', 'الصلاة', '#0fb9b1'],
    ['iquiz', '❓', 'Quiz', 'مسابقة', '#ee5a8f'],
    ['months', '🗓️', 'Hijri months', 'الأشهر الهجرية', '#fa8231'],
  ];
  function deenTiles() {
    return `<h2 class="sect">🌟 ${label('Know my deen', 'أتعلم ديني')}</h2>
      <section class="deen">${DEEN.map(([id, e, en, ar, c]) => `<button class="deent clay" style="--c:${c}" data-go="${id}" data-say-ar="${ar}" data-say-en="${en}">
        <span class="de">${e}</span>${label(en, ar, 'tiny')}</button>`).join('')}</section>`;
  }
  function prophets() {
    const list = STORIES.filter((s) => s.prophet);
    const fill = (t, lang) => t.replace(/\{n\}/g, lang === 'ar' ? kid() : nameEn());
    return `${topbar(label('Prophet stories', 'قصص الأنبياء'), 'islam')}
      <p class="bnote">${label('Peace be upon them all', 'عليهم الصلاة والسلام', 'tiny')}</p>
      <section class="shelf">
        ${list.map((s) => `<button class="book" style="--c:${s.color}" data-xstory="${s.id}">
          <span class="bcover">${s.e}</span>${label(fill(s.en, 'en'), fill(s.ar, 'ar'), 'tiny')}<small>${s.pages.length} 📄</small></button>`).join('')}
      </section>`;
  }
  const infoCard = (list, k, x, big = '') => `<button class="icard clay" data-finfo="${list}:${k}"><span class="de">${x.e || big}</span>
    <span class="dt">${label(x.en, x.ar)}${x.xAr || x.xEn ? `<small class="ix">${wantAr() && x.xAr ? `<span lang="ar" dir="rtl">${esc(x.xAr)}</span>` : ''}${wantEn() && x.xEn ? `<span dir="ltr">${esc(x.xEn)}</span>` : ''}</small>` : ''}</span></button>`;
  function pillars() {
    return `${topbar(label('Pillars', 'الأركان'), 'islam')}
      <h2 class="sect">🕌 ${label('The 5 pillars of Islam', 'أركان الإسلام الخمسة')}</h2>
      <section class="icards">${PILLARS.map((x, k) => infoCard('p', k, { ...x, e: `<b class="inum">${num(k + 1)}</b>${x.e}` })).join('')}</section>
      <h2 class="sect">💚 ${label('The 6 pillars of iman', 'أركان الإيمان الستة')}</h2>
      <section class="icards">${IMAN.map((x, k) => infoCard('i', k, { ...x, e: `<b class="inum">${num(k + 1)}</b>${x.e}` })).join('')}</section>`;
  }
  function names() {
    return `${topbar(label("Allah's beautiful names", 'أسماء الله الحسنى'), 'islam')}
      <section class="names">${NAMES.map((x, k) => `<button class="ncard clay" data-finfo="n:${k}">
        <b lang="ar" class="nar">${x.ar}</b>${wantEn() ? `<small>${esc(x.tr)} · ${esc(x.en)}</small>` : ''}
        <span class="nx">${wantAr() ? `<span lang="ar" dir="rtl">${esc(x.xAr)}</span>` : ''}${wantEn() ? `<span dir="ltr">${esc(x.xEn)}</span>` : ''}</span></button>`).join('')}</section>`;
  }
  function hijriMonth() {
    try { return Number(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).format(new Date())) || 0; } catch { return 0; }
  }
  function months() {
    const now = hijriMonth();
    return `${topbar(label('Hijri months', 'الأشهر الهجرية'), 'islam')}
      <section class="icards months">${MONTHS.map((x, k) => `<button class="icard clay ${x.n === now ? 'now' : ''}" data-finfo="m:${k}">
        <span class="de"><b class="inum">${num(x.n)}</b>${x.e}</span>
        <span class="dt">${label(x.en, x.ar)}${x.n === now ? `<em class="nowtag">${label('This month', 'هذا الشهر', 'tiny')}</em>` : ''}
        ${x.xAr ? `<small class="ix">${wantAr() ? `<span lang="ar" dir="rtl">${esc(x.xAr)}</span>` : ''}${wantEn() ? `<span dir="ltr">${esc(x.xEn)}</span>` : ''}</small>` : ''}</span></button>`).join('')}</section>`;
  }
  function info(list, k) {
    const x = { p: PILLARS, i: IMAN, n: NAMES, m: MONTHS }[list]?.[k];
    if (!x) return;
    if (list === 'n') return speakPair(`${x.ar}: ${x.xAr}`, `${x.tr}, ${x.en}. ${x.xEn}`);
    if (list === 'm') return speakPair(`${x.ar}${x.xAr ? `: ${x.xAr}` : ''}`, `${x.en}${x.xEn ? `. ${x.xEn}` : ''}`);
    speakPair(`${x.ar}: ${x.xAr}`, `${x.en}. ${x.xEn}`);
  }

  // wudu and salah: learn the steps, then put them in order
  function steps(kind) {
    const S = STEPS[kind];
    const play = st.mode === 'play';
    if (play && !st.left) { st.left = shuffle(S.steps.map((_, i) => i)); st.placed = 0; st.miss = 0; }
    const card = (i, cls = '') => { const [e, ar, en] = S.steps[i]; return `<button class="stepc clay ${cls}" data-fstep="${i}">
      <span class="sn">${num(i + 1)}</span><span class="se">${e}</span>${label(en, ar, 'tiny')}</button>`; };
    const body = play
      ? `<section class="steps placed">${S.steps.slice(0, st.placed).map((_, i) => card(i, 'ok')).join('')}
          ${st.placed < S.steps.length ? `<div class="stepnext">${num(st.placed + 1)} ❓</div>` : ''}</section>
         <section class="steps pool">${st.left.map((i) => card(i, 'mix')).join('')}</section>`
      : `<section class="steps">${S.steps.map((_, i) => card(i)).join('')}</section>`;
    return `${topbar(label(S.en, S.ar), 'islam')}
      <div class="cardacts">
        <button class="pill ${!play && st.reading ? 'go' : ''}" data-f="steps-read">${!play && st.reading ? '⏸' : '▶'} ${label('Read to me', 'اقرأ لي', 'tiny')}</button>
        <button class="pill ${play ? 'go' : ''}" data-f="steps-play">🧩 ${label(play ? 'Start again' : 'Put in order', play ? 'من جديد' : 'رتّب الخطوات', 'tiny')}</button>
        ${play ? `<button class="pill" data-f="steps-learn">📋 ${label('Show me', 'أرني', 'tiny')}</button>` : ''}
      </div>
      ${play ? `<p class="mhint">${label('Tap the steps in the right order', 'اضغط على الخطوات بالترتيب الصحيح', 'tiny')}</p>` : ''}
      ${body}`;
  }
  async function readSteps() {
    const kind = st.stepsKind;
    const tok = ++readTok;
    st.reading = true;
    for (let i = 0; i < STEPS[kind].steps.length; i++) {
      if (tok !== readTok) return;
      document.querySelectorAll('.stepc').forEach((b) => b.classList.toggle('on', Number(b.dataset.fstep) === i));
      document.querySelector('.stepc.on')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const [, ar, en] = STEPS[kind].steps[i];
      await speakPair(ar, en);
      if (tok !== readTok) return;
      await new Promise((r) => setTimeout(r, 400));
    }
    if (tok === readTok) { st.reading = false; document.querySelectorAll('.stepc.on').forEach((b) => b.classList.remove('on')); document.querySelector('[data-f="steps-read"]').innerHTML = `▶ ${label('Read to me', 'اقرأ لي', 'tiny')}`; }
  }
  function stepTap(i, btn) {
    const kind = st.stepsKind;
    const [, ar, en] = STEPS[kind].steps[i];
    if (st.mode !== 'play') { readTok++; st.reading = false; btn.classList.remove('wobble'); void btn.offsetWidth; btn.classList.add('wobble'); speakPair(ar, en); return; }
    if (!btn.classList.contains('mix')) { speakPair(ar, en); return; }
    if (i === st.placed) {
      st.left = st.left.filter((x) => x !== i); st.placed++;
      sfx.good(); buzz(10);
      ctx.render();
      if (st.placed >= STEPS[kind].steps.length) {
        track.answer(kind, st.miss === 0); track.lesson('islam');
        sfx.win(); confetti(); addStar();
        const [pAr, pEn] = praise();
        speakPair(`${pAr}! ${g('رتّبتِ', 'رتّبت')} كل الخطوات`, `${pEn}! You put all the steps in order!`);
      } else speakPair(ar, en);
    } else {
      st.miss++;
      btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      sfx.oops(); buzz(40);
      speakPair(`${g('ما هي', 'ما هي')} الخطوة رقم ${st.placed + 1}؟`, `What is step number ${st.placed + 1}?`);
      if (st.miss % 2 === 0) document.querySelector(`.stepc.mix[data-fstep="${st.placed}"]`)?.classList.add('hint');
    }
  }

  // ================= SURPRISE =================
  function surpriseList() {
    if (isBaby()) return ['btap', 'bpeek', 'bcolor', 'bubbles', 'music', 'garden'];
    const t = tier(), ar = wantAr();
    const base = ['life', 'feed', 'fish', 'garden', 'puzzle', 'catch', 'trace', 'pairs', 'bubbles', 'music', 'draw', 'stories', 'prophets', 'sounds', 'sort'];
    if (t === 'tiny') return [...base, 'btap', 'bpeek', ...(ar ? ['lsound'] : [])];
    return [...base, 'odd', 'iquiz', 'wudu', 'salah', 'names', ...(ar ? ['lfirst', 'lsound', 'lbuild'] : []), ...(P().age === 'big' ? ['math'] : [])];
  }
  function surprise() {
    const list = surpriseList().filter((x) => !lastSurprise.includes(x));
    const to = pick(list.length ? list : surpriseList());
    lastSurprise.push(to); if (lastSurprise.length > 4) lastSurprise.shift();
    sfx.sticker();
    go(to);
    speakPair('مفاجأة!', 'Surprise!');
  }
  function surpriseBtn() {
    return `<button class="surprise clay" data-f="surprise" aria-label="Surprise">🎲 ${label('Surprise me!', 'فاجئني!')}</button>`;
  }

  // ================= events =================
  function onClick(t, d) {
    if (d.f === 'surprise') { surprise(); return true; }
    if (d.f === 'peek') { peek(t); return true; }
    if (d.f === 'color') { nextColor(); return true; }
    if (d.f === 'ask') { ask(); return true; }
    if (d.fopt !== undefined) { choose(Number(d.fopt), t); return true; }
    if (d.f === 'bsay') { if (st.word) say([[st.word.w, 'ar']]); return true; }
    if (d.fl !== undefined) { buildTap(Number(d.fl), t); return true; }
    if (d.finfo) { const [l, k] = d.finfo.split(':'); t.classList.remove('wobble'); void t.offsetWidth; t.classList.add('wobble'); sfx.tap(); info(l, Number(k)); return true; }
    if (d.f === 'steps-read') {
      if (st.mode === 'play') { st.mode = 'learn'; ctx.render(); }
      if (st.reading) { readTok++; st.reading = false; stopVoice(); ctx.render(); return true; }
      t.innerHTML = `⏸ ${label('Read to me', 'اقرأ لي', 'tiny')}`; t.classList.add('go');
      readSteps(); return true;
    }
    if (d.f === 'steps-play') { readTok++; stopVoice(); Object.assign(st, { mode: 'play', left: null, reading: false }); ctx.render(); sfx.flip(); speakPair(g('رتّبي الخطوات', 'رتّب الخطوات'), 'Put the steps in order'); return true; }
    if (d.f === 'steps-learn') { Object.assign(st, { mode: 'learn', left: null }); ctx.render(); sfx.flip(); return true; }
    if (d.fstep !== undefined) { stepTap(Number(d.fstep), t); return true; }
    return false;
  }

  const stepsScreen = (kind) => () => { if (st.stepsKind !== kind) Object.assign(st, { stepsKind: kind, mode: 'learn', left: null }); return steps(kind); };
  return {
    screens: {
      baby, btap, bpeek, bcolor, arabic, lbuild, prophets, pillars, names, months,
      wudu: stepsScreen('wudu'), salah: stepsScreen('salah'),
      lfirst: () => quizScreen('lfirst'), lsound: () => quizScreen('lsound'), sort: () => quizScreen('sort'), odd: () => quizScreen('odd'), iquiz: () => quizScreen('iquiz'),
    },
    after: {
      btap: btapAfter, lbuild: buildRound,
      lfirst: () => round('lfirst'), lsound: () => round('lsound'), sort: () => round('sort'), odd: () => round('odd'), iquiz: () => round('iquiz'),
    },
    onClick, stop, deenTiles, surpriseBtn,
  };
}
