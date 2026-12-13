// v5.5 games: real play instead of "pick one of three" — feed the animal (drag), fishing (moving fish),
// catch the fruit (move the basket), jigsaw puzzle (drag pieces), peekaboo garden (tap who pops up, real animal
// sounds) and letter tracing (paint the letter with a finger). Every game ends in a celebration, never in "you lost".
import { playSound, soundFor, stopSound } from './sounds.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const AR_DIGITS = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

// animal, Arabic, English, food, Arabic food, English food, f = the animal word is feminine in Arabic
export const FEED = [
  ['🐰', 'الأرنب', 'rabbit', '🥕', 'الجزر', 'carrots'],
  ['🐒', 'القرد', 'monkey', '🍌', 'الموز', 'bananas'],
  ['🐭', 'الفأر', 'mouse', '🧀', 'الجبن', 'cheese'],
  ['🐻', 'الدب', 'bear', '🍯', 'العسل', 'honey'],
  ['🐱', 'القطة', 'cat', '🐟', 'السمك', 'fish', 1],
  ['🐶', 'الكلب', 'dog', '🦴', 'العظم', 'bones'],
  ['🐼', 'الباندا', 'panda', '🎋', 'الخيزران', 'bamboo'],
  ['🐿️', 'السنجاب', 'squirrel', '🌰', 'البندق', 'nuts'],
  ['🐝', 'النحلة', 'bee', '🌸', 'الزهور', 'flowers', 1],
  ['🐄', 'البقرة', 'cow', '🌿', 'العشب', 'grass', 1],
  ['🐔', 'الدجاجة', 'chicken', '🌽', 'الذرة', 'corn', 1],
  ['🐴', 'الحصان', 'horse', '🍎', 'التفاح', 'apples'],
].map(([e, ar, en, fe, far, fen, f]) => ({ e, ar, en, fe, far, fen, f: !!f }));

export const PUZZLES = [
  ['🦁', 'أسد', 'Lion', '#ffd36e', '#ff9a5a', ['🌳', '☀️', '🌾']],
  ['🐳', 'حوت', 'Whale', '#8ee6ff', '#3d8bff', ['🐟', '🫧', '🐠']],
  ['🚒', 'سيارة إطفاء', 'Fire truck', '#ffe29f', '#ff7a7a', ['🏠', '☁️', '🌳']],
  ['🕌', 'مسجد', 'Mosque', '#b8f2d0', '#2fb58a', ['🌙', '⭐', '🌴']],
  ['🦒', 'زرافة', 'Giraffe', '#fff1a8', '#f6b93b', ['🌳', '☁️', '🌞']],
  ['🚀', 'صاروخ', 'Rocket', '#7b6cff', '#21184f', ['⭐', '🌙', '🪐']],
  ['🐘', 'فيل', 'Elephant', '#c8f7c5', '#5fbf7a', ['🌳', '💧', '🌞']],
  ['🦋', 'فراشة', 'Butterfly', '#ffd6f0', '#c56cf0', ['🌸', '🌼', '🌷']],
  ['🐢', 'سلحفاة', 'Turtle', '#c4f1ff', '#2bb3a3', ['🌊', '🐚', '🦀']],
  ['🐪', 'جمل', 'Camel', '#ffe7b0', '#e1a54b', ['🌴', '☀️', '🏜️']],
].map(([e, ar, en, c1, c2, deco]) => ({ e, ar, en, c1, c2, deco }));

// "the red fish" in Arabic: the colour agrees with سمكة (feminine)
const FEM_COLOR = { 'أحمر': 'الحمراء', 'أزرق': 'الزرقاء', 'أصفر': 'الصفراء', 'أخضر': 'الخضراء', 'برتقالي': 'البرتقالية', 'بنفسجي': 'البنفسجية', 'وردي': 'الوردية' };
const FRUITS = ['🍎', '🍌', '🍓', '🍇', '🍊', '🍐', '🍉', '🍒', '🥝', '🍑'];
const GARDEN = ['🐰', '🐱', '🐶', '🐸', '🐥', '🐮', '🐵', '🦊', '🐼', '🐻', '🐑', '🐔'];
const AR_LET = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
const EN_LET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

export function createGames(ctx) {
  const { P, label, topbar, say, speakPair, sfx, buzz, confetti, addStar, g, wantAr, wantEn, LEARN_TOPICS, praise, track, gameRight, tier, stopVoice } = ctx;
  let st = {};
  const timers = new Set();
  const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  function stop() {
    timers.forEach(clearTimeout); timers.clear();
    cancelAnimationFrame(st.raf);
    stopSound();
    st = {};
  }
  const item = (topicId, emoji) => LEARN_TOPICS.find((t) => t.id === topicId)?.items.find((x) => x.e === emoji);
  const num = (n) => (P().lang === 'ar' ? AR_DIGITS(n) : n);
  const tiny = () => tier() === 'tiny';
  function win(kind, { star = true } = {}) {
    sfx.win(); confetti(); buzz(25);
    if (star) addStar();
    track.lesson('game'); gameRight(kind);
    playSound('applause', { max: 2500 });
  }
  // a big "well done" card with "play again"
  function doneCard(kind, e) {
    const [pAr, pEn] = praise();
    const box = document.getElementById('gstage');
    if (box) {
      const d = document.createElement('div');
      d.className = 'gdone pop-in';
      d.innerHTML = `<span class="gde">${e}</span>${label(`${pEn}!`, `${pAr}!`)}
        <button class="pill go" data-gagain="${kind}">🔁 ${label('Again', 'مرة أخرى', 'tiny')}</button>`;
      box.appendChild(d);
    }
    speakPair(`${pAr}!`, `${pEn}!`);
  }
  // pointer drag helper: onDrop(x, y) returns true to keep the element where it was dropped
  function draggable(el, { onDrop, onTap }) {
    let sx = 0, sy = 0, moved = false, id = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); id = e.pointerId; moved = false; sx = e.clientX; sy = e.clientY;
      el.setPointerCapture(id); el.classList.add('drag'); sfx.tap();
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;
      el.style.translate = `${dx}px ${dy}px`;
    });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null; el.classList.remove('drag');
      const keep = moved ? onDrop(e.clientX, e.clientY) : (onTap?.(), false);
      if (!keep) { el.classList.add('back'); el.style.translate = ''; later(() => el.classList.remove('back'), 300); }
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  const inside = (x, y, r, pad = 20) => x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;

  // ================= FEED THE ANIMAL =================
  function feed() {
    return `${topbar(label('Feed me!', 'أطعمني!'), 'play')}
      <section class="gstage feed" id="gstage">
        <button class="fanimal" id="fanimal" data-gx="feed-ask"><span class="fae"></span><span class="fmouth"></span></button>
        <div class="fbubble" id="fbubble"></div>
        <div class="ffoods" id="ffoods"></div>
        <p class="ghint">${label('Drag the food to the animal 👆', 'اسحب الطعام إلى الحيوان 👆', 'tiny')}</p>
      </section>`;
  }
  function feedRound() {
    st.kind = 'feed'; st.fed = st.fed || 0;
    const a = pick(FEED.filter((x) => x !== st.animal));
    st.animal = a; st.busy = false;
    const others = shuffle(FEED.filter((x) => x.fe !== a.fe)).slice(0, tiny() ? 1 : 2).map((x) => x.fe);
    const foods = shuffle([a.fe, ...others]);
    const an = document.getElementById('fanimal');
    an.querySelector('.fae').textContent = a.e;
    an.className = 'fanimal pop-in';
    document.getElementById('fbubble').textContent = '🤔💭';
    const box = document.getElementById('ffoods');
    box.innerHTML = foods.map((f) => `<span class="ffood pop-in" data-food="${f}">${f}</span>`).join('');
    box.querySelectorAll('.ffood').forEach((el) => draggable(el, {
      onDrop: (x, y) => feedTry(el, inside(x, y, an.getBoundingClientRect())),
      onTap: () => feedTry(el, true), // little ones can just tap the food
    }));
    feedAsk();
  }
  function feedAsk() {
    const a = st.animal;
    if (a) speakPair(`ماذا ${a.f ? 'تأكل' : 'يأكل'} ${a.ar}؟`, `What does the ${a.en} eat?`);
  }
  function feedTry(el, onAnimal) {
    if (!onAnimal || st.busy) return false;
    const a = st.animal, an = document.getElementById('fanimal');
    if (el.dataset.food === a.fe) {
      st.busy = true;
      el.classList.add('eaten');
      an.classList.remove('pop-in'); an.classList.add('munch');
      document.getElementById('fbubble').textContent = '😋💛';
      playSound('munch', { max: 1500 });
      sfx.good(); buzz(20);
      const s = soundFor(a.e);
      later(() => { if (s) playSound(s, { max: 2500 }); }, 900);
      later(() => speakPair(`يمّ! ${a.ar} ${a.f ? 'تحب' : 'يحب'} ${a.far}`, `Yum! The ${a.en} loves ${a.fen}!`), s ? 2600 : 1000);
      if (++st.fed % 3 === 0) later(() => { win('feed'); }, 1200);
      later(() => { if (st.kind === 'feed') feedRound(); }, s ? 5400 : 3800);
      return true;
    }
    an.classList.remove('nope'); void an.offsetWidth; an.classList.add('nope');
    document.getElementById('fbubble').textContent = '🙅';
    sfx.oops(); buzz(40);
    speakPair('لا، شكرًا!', 'No, thank you!');
    return false;
  }

  // ================= FISHING =================
  const COLORS = () => LEARN_TOPICS.find((t) => t.id === 'colors').items.filter((c) => !['White', 'Black', 'Brown'].includes(c.en));
  function fish() {
    return `${topbar(label('Fishing', 'صيد السمك'), 'play')}
      <section class="gstage sea" id="gstage">
        <div class="fhead"><button class="ask fask" data-gx="fish-ask"><span class="ear">🔊</span><span id="fasktxt"></span></button>
          <span class="bucket">🪣 <b id="fcount">0</b></span></div>
        <div class="pond2" id="pond2"></div>
      </section>`;
  }
  function fishRound() {
    st.kind = 'fish'; st.caught = st.caught || 0;
    const t = tier();
    const mode = t === 'tiny' ? pick(['any', 'color']) : pick(['number', 'color', ...(wantAr() ? ['letter'] : wantEn() ? ['letter'] : [])]);
    st.mode = mode;
    const n = t === 'tiny' ? 4 : 5;
    let labels = [];
    if (mode === 'color') labels = shuffle(COLORS()).slice(0, n).map((c) => ({ c: c.color, ar: c.ar, en: c.en }));
    if (mode === 'number') { const max = t === 'junior' ? 20 : 10; const s = new Set(); while (s.size < n) s.add(1 + Math.floor(Math.random() * max)); labels = [...s].map((x) => ({ n: x })); }
    if (mode === 'letter') { const L = wantAr() ? AR_LET : EN_LET; labels = shuffle(L).slice(0, n).map((x) => ({ l: x, ar: wantAr() })); }
    if (mode === 'any') labels = Array.from({ length: n }, () => ({}));
    st.target = mode === 'any' ? null : pick(labels);
    const pond = document.getElementById('pond2');
    const fishes = ['🐟', '🐠', '🐡', '🐟', '🐠'];
    pond.innerHTML = labels.map((lb, k) => {
      const dir = k % 2 ? 'l' : 'r';
      const tag = lb.c ? `<i class="ftag" style="background:${lb.c}"></i>` : lb.n ? `<i class="ftag txt">${num(lb.n)}</i>` : lb.l ? `<i class="ftag txt" ${lb.ar ? 'lang="ar"' : ''}>${lb.l}</i>` : '';
      return `<button class="fish ${dir}" data-gfish="${k}" style="top:${8 + k * (84 / n)}%;animation-duration:${(t === 'tiny' ? 9 : 7) + Math.random() * 4}s;animation-delay:-${(Math.random() * 6).toFixed(1)}s">
        <span class="fbody">${fishes[k % fishes.length]}</span>${tag}</button>`;
    }).join('');
    st.labels = labels; st.busy = false;
    fishAsk();
  }
  function fishAsk() {
    const tg = st.target, m = st.mode;
    const v = g('اصطادي', 'اصطد');
    let ar = `${v} سمكة!`, en = 'Catch a fish!';
    if (m === 'color') { ar = `${v} السمكة ${FEM_COLOR[tg.ar] || tg.ar}`; en = `Catch the ${tg.en.toLowerCase()} fish`; }
    if (m === 'number') { ar = `${v} السمكة رقم ${tg.n}`; en = `Catch fish number ${tg.n}`; }
    if (m === 'letter') { ar = `${v} السمكة التي عليها حرف ${tg.l}`; en = `Catch the fish with the letter ${tg.l}`; }
    if (m === 'letter') document.getElementById('fasktxt').innerHTML = tg.ar ? `<b lang="ar" dir="rtl">${ar}</b>` : `<b>${en}</b>`;
    else document.getElementById('fasktxt').innerHTML = label(en, ar);
    if (m === 'letter') say([tg.ar ? [ar, 'ar'] : [en, 'en']]); else speakPair(ar, en);
  }
  function fishTap(k, el) {
    if (st.busy || el.classList.contains('caught')) return;
    const lb = st.labels[k];
    if (!st.target || lb === st.target) {
      st.busy = true;
      const r = el.getBoundingClientRect();
      el.style.animation = 'none'; el.style.left = `${r.left - el.parentElement.getBoundingClientRect().left}px`;
      el.classList.add('caught');
      playSound('splash', { max: 1500 }); sfx.good(); buzz(20);
      st.caught++;
      document.getElementById('fcount').textContent = num(st.caught);
      const AR = ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة'], EN = ['one', 'two', 'three', 'four', 'five'];
      const c = ((st.caught - 1) % 5);
      later(() => speakPair(AR[c], EN[c]), 500);
      if (st.caught % 5 === 0) later(() => win('fish'), 1100);
      later(() => { if (st.kind === 'fish') fishRound(); }, st.caught % 5 === 0 ? 3800 : 1900);
    } else {
      el.classList.remove('flee'); void el.offsetWidth; el.classList.add('flee');
      sfx.oops(); buzz(30);
      later(() => el.classList.remove('flee'), 700);
      speakPair(g('ليست هذه! حاولي مرة أخرى', 'ليست هذه! حاول مرة أخرى'), 'Not that one! Try again!');
    }
  }

  // ================= CATCH THE FRUIT =================
  function catchGame() {
    return `${topbar(label('Catch the fruit', 'التقط الفاكهة'), 'play')}
      <section class="gstage sky" id="gstage">
        <div class="ccount">🧺 <b id="ccount">0</b> / ${num(10)}</div>
        <div class="basket2" id="basket2">🧺</div>
        <p class="ghint" id="chint">${label('Move the basket with your finger', 'حرّك السلة بإصبعك', 'tiny')}</p>
      </section>`;
  }
  function catchStart() {
    const stage = document.getElementById('gstage'), basket = document.getElementById('basket2');
    if (!stage) return;
    st.kind = 'catch'; st.got = 0; st.items = []; st.bx = stage.clientWidth / 2;
    const speed = tiny() ? 90 : tier() === 'early' ? 130 : 170;
    const move = (e) => { const r = stage.getBoundingClientRect(); st.bx = Math.max(30, Math.min(r.width - 30, e.clientX - r.left)); document.getElementById('chint')?.remove(); };
    stage.addEventListener('pointerdown', move); stage.addEventListener('pointermove', move);
    let last = performance.now(), nextSpawn = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const W = stage.clientWidth, H = stage.clientHeight;
      basket.style.transform = `translateX(${st.bx - 40}px)`;
      nextSpawn -= dt;
      if (nextSpawn <= 0 && st.got < 10) {
        nextSpawn = tiny() ? 1.6 : 1.1;
        const rock = !tiny() && Math.random() < 0.2;
        const el = document.createElement('span');
        el.className = 'fall'; el.textContent = rock ? '🪨' : pick(FRUITS);
        stage.appendChild(el);
        st.items.push({ el, x: 30 + Math.random() * (W - 60), y: -50, rock, v: speed * (0.8 + Math.random() * 0.5) });
      }
      for (let k = st.items.length - 1; k >= 0; k--) {
        const it = st.items[k];
        it.y += it.v * dt;
        it.el.style.transform = `translate(${it.x - 25}px, ${it.y}px)`;
        if (it.y > H - 110 && it.y < H - 60 && Math.abs(it.x - st.bx) < 55) {
          it.el.remove(); st.items.splice(k, 1);
          if (it.rock) { basket.classList.remove('bonk'); void basket.offsetWidth; basket.classList.add('bonk'); sfx.oops(); buzz(40); continue; }
          st.got++; sfx.pop(); buzz(10);
          document.getElementById('ccount').textContent = num(st.got);
          const f = item('fruits', it.el.textContent);
          if (f && st.got % 2 === 1) speakPair(f.ar, f.en);
          if (st.got >= 10) { win('catch'); later(() => doneCard('catch', '🧺'), 900); }
        } else if (it.y > H) { it.el.remove(); st.items.splice(k, 1); }
      }
      if (st.got < 10 || st.items.length) st.raf = requestAnimationFrame(tick);
    };
    st.raf = requestAnimationFrame(tick);
    speakPair(g('التقطي الفاكهة بالسلة!', 'التقط الفاكهة بالسلة!'), 'Catch the fruit in the basket!');
  }

  // ================= JIGSAW PUZZLE =================
  function puzzle() {
    return `${topbar(label('Puzzle', 'لغز الصور'), 'play')}
      <section class="gstage puz" id="gstage">
        <div class="pboard" id="pboard"></div>
        <div class="ptray" id="ptray"></div>
      </section>`;
  }
  function puzzleImage(pz, size) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = size;
    const c = cv.getContext('2d');
    const gr = c.createLinearGradient(0, 0, 0, size); gr.addColorStop(0, pz.c1); gr.addColorStop(1, pz.c2);
    c.fillStyle = gr; c.fillRect(0, 0, size, size);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const spots = [[0.18, 0.18], [0.82, 0.2], [0.2, 0.85], [0.8, 0.84]];
    pz.deco.forEach((d, k) => { c.font = `${size * 0.16}px serif`; c.fillText(d, spots[k][0] * size, spots[k][1] * size); });
    c.font = `${size * 0.55}px serif`; c.fillText(pz.e, size / 2, size * 0.53);
    return cv.toDataURL('image/png');
  }
  function puzzleStart() {
    const board = document.getElementById('pboard'), tray = document.getElementById('ptray');
    if (!board) return;
    st.kind = 'puzzle';
    st.level = st.level || 0;
    const n = tiny() ? (st.level < 2 ? 2 : 3) : tier() === 'early' ? 3 : 4;
    const pz = pick(PUZZLES.filter((x) => x !== st.pz)); st.pz = pz;
    const size = Math.min(board.clientWidth, 340);
    board.style.width = board.style.height = `${size}px`;
    const img = puzzleImage(pz, 600);
    const cell = size / n;
    st.left = n * n;
    board.style.setProperty('--n', n);
    board.innerHTML = `<div class="pghost" style="background-image:url(${img})"></div>` + Array.from({ length: n * n }, (_, i) => `<div class="pcell" data-cell="${i}"></div>`).join('');
    // in the tray the pieces are smaller; on the board they take the cell's full size
    const f = n === 2 ? 0.58 : n === 3 ? 0.68 : 0.74;
    const look = (el, i, k) => { const x = i % n, y = Math.floor(i / n), c = cell * k;
      Object.assign(el.style, { width: `${c}px`, height: `${c}px`, backgroundSize: `${size * k}px ${size * k}px`, backgroundPosition: `-${x * c}px -${y * c}px` }); };
    tray.innerHTML = shuffle([...Array(n * n).keys()]).map((i) => `<span class="ppiece pop-in" data-piece="${i}" style="background-image:url(${img})"></span>`).join('');
    tray.querySelectorAll('.ppiece').forEach((el) => look(el, Number(el.dataset.piece), f));
    tray.querySelectorAll('.ppiece').forEach((el) => draggable(el, {
      onDrop: (px, py) => {
        const i = Number(el.dataset.piece);
        const target = board.querySelector(`.pcell[data-cell="${i}"]`);
        if (!inside(px, py, target.getBoundingClientRect(), cell * 0.25)) { sfx.oops(); return false; }
        target.appendChild(el); el.style.translate = ''; el.classList.add('placed'); el.style.pointerEvents = 'none';
        look(el, i, 1);
        sfx.pop(); buzz(15);
        if (--st.left === 0) {
          board.classList.add('whole');
          win('puzzle'); st.level++;
          later(() => speakPair(`${pz.ar}!`, `${pz.en}!`), 700);
          later(() => doneCard('puzzle', pz.e), 1500);
        }
        return true;
      },
    }));
    speakPair(g('ركّبي الصورة!', 'ركّب الصورة!'), 'Put the picture together!');
  }

  // ================= PEEKABOO GARDEN =================
  function garden() {
    return `${topbar(label('Peekaboo garden', 'حديقة المفاجآت'), 'play')}
      <section class="gstage grass" id="gstage">
        <div class="ccount">⭐ <b id="gcount">0</b> / ${num(10)}</div>
        <div class="holes">${Array.from({ length: 6 }, (_, i) => `<div class="hole"><button class="mole" data-gmole="${i}"></button><span class="dirt"></span></div>`).join('')}</div>
      </section>`;
  }
  function gardenStart() {
    st.kind = 'garden'; st.hits = 0;
    const show = () => {
      if (st.kind !== 'garden' || st.hits >= 10) return;
      const holes = [...document.querySelectorAll('.mole:not(.up)')];
      if (holes.length) {
        const m = pick(holes); const a = pick(GARDEN);
        m.textContent = a; m.classList.add('up'); m.dataset.a = a;
        later(() => m.classList.remove('up'), tiny() ? 2200 : 1500);
      }
      later(show, tiny() ? 1300 : 900);
    };
    later(show, 500);
    speakPair(g('اضغطي على الحيوانات عندما تظهر!', 'اضغط على الحيوانات عندما تظهر!'), 'Tap the animals when they pop up!');
  }
  function moleTap(el) {
    if (!el.classList.contains('up') || el.classList.contains('hit')) return;
    el.classList.add('hit'); st.hits++;
    document.getElementById('gcount').textContent = num(st.hits);
    sfx.pop(); buzz(15);
    const a = el.dataset.a;
    const s = soundFor(a);
    if (s) playSound(s, { max: 1800 });
    else { const it = item('animals', a) || item('bugs', a); if (it) speakPair(it.ar, it.en); }
    later(() => { el.classList.remove('hit', 'up'); }, 450);
    if (st.hits >= 10) { win('garden'); later(() => doneCard('garden', '🌷'), 900); }
  }

  // ================= LETTER TRACING =================
  function traceList() {
    const ar = wantAr(), en = wantEn();
    return [...(ar ? AR_LET : []), ...(en ? EN_LET : []), ...'123456789'];
  }
  function trace() {
    const list = traceList();
    const ch = list[(st.ti || 0) % list.length];
    return `${topbar(label('Trace it', 'تتبّع الحرف'), 'play')}
      <section class="gstage trace" id="gstage">
        <div class="tbox" id="tbox"><canvas id="tcv"></canvas><div class="tmeter"><i id="tbar"></i></div></div>
        <div class="cardacts">
          <button class="pill" data-gx="trace-prev">${document.documentElement.dir === 'rtl' ? '▶' : '◀'}</button>
          <button class="pill" data-gx="trace-say">🔊 <b ${/[؀-ۿ]/.test(ch) ? 'lang="ar"' : ''}>${ch}</b></button>
          <button class="pill" data-gx="trace-clear">🧽</button>
          <button class="pill go" data-gx="trace-next">${document.documentElement.dir === 'rtl' ? '◀' : '▶'}</button>
        </div>
      </section>`;
  }
  async function traceStart() {
    // the letter must be drawn in the app's font, so wait for it (a moment, the first time only)
    try { await Promise.race([document.fonts.load('800 100px "Baloo Bhaijaan 2"', 'بa1'), new Promise((r) => setTimeout(r, 1500))]); } catch { /* */ }
    if (!document.getElementById('tcv')) return;
    const list = traceList();
    const ch = list[(st.ti || 0) % list.length];
    st.kind = 'trace'; st.ch = ch; st.doneT = false;
    const box = document.getElementById('tbox'), cv = document.getElementById('tcv');
    if (!cv) return;
    const S = Math.min(box.clientWidth, 360);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = cv.height = S * dpr; cv.style.width = cv.style.height = `${S}px`;
    const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const isAr = /[؀-ۿ]/.test(ch);
    // fit the letter's real outline into 72% of the box (Arabic letters sit very differently on the line)
    const fam = '"Baloo Bhaijaan 2", sans-serif';
    c.font = `800 100px ${fam}`; c.direction = 'ltr';
    const mt = c.measureText(ch);
    const bw = (mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight) || 60, bh = (mt.actualBoundingBoxAscent + mt.actualBoundingBoxDescent) || 70;
    const k = Math.min((S * 0.72) / bw, (S * 0.72) / bh);
    const px = 100 * k;
    const ox = S / 2 - ((mt.actualBoundingBoxRight - mt.actualBoundingBoxLeft) / 2) * k;
    const oy = S / 2 + ((mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2) * k;
    const font = `800 ${px}px ${fam}`;
    const place = (ctx2, scale) => { ctx2.font = `800 ${px * scale}px ${fam}`; ctx2.textAlign = 'left'; ctx2.textBaseline = 'alphabetic'; ctx2.direction = 'ltr'; ctx2.fillText(ch, ox * scale, oy * scale); };
    // the letter's shape, sampled on a small grid
    const G = 60, m = document.createElement('canvas'); m.width = m.height = G;
    const mc = m.getContext('2d');
    place(mc, G / S);
    const md = mc.getImageData(0, 0, G, G).data;
    st.mask = new Uint8Array(G * G); let total = 0;
    for (let i = 0; i < G * G; i++) if (md[i * 4 + 3] > 100) { st.mask[i] = 1; total++; }
    st.total = total; st.painted = new Uint8Array(G * G); st.count = 0; st.G = G; st.S = S;
    const drawGuide = () => {
      c.clearRect(0, 0, S, S);
      c.fillStyle = '#ece6f7'; place(c, 1);
      c.setLineDash([6, 10]); c.lineWidth = 3; c.strokeStyle = '#b9a8e0'; c.strokeText(ch, ox, oy); c.setLineDash([]);
    };
    drawGuide(); st.drawGuide = drawGuide;
    let hue = 0, lastP = null;
    const paint = (x, y) => {
      hue = (hue + 5) % 360;
      c.strokeStyle = `hsl(${hue},85%,55%)`; c.lineWidth = S * 0.09; c.lineCap = 'round';
      c.beginPath(); c.moveTo(...(lastP || [x, y])); c.lineTo(x, y); c.stroke(); lastP = [x, y];
      const gx = Math.floor((x / S) * G), gy = Math.floor((y / S) * G), r = 3;
      for (let yy = gy - r; yy <= gy + r; yy++) for (let xx = gx - r; xx <= gx + r; xx++) {
        if (xx < 0 || yy < 0 || xx >= G || yy >= G) continue;
        const i = yy * G + xx;
        if (st.mask[i] && !st.painted[i]) { st.painted[i] = 1; st.count++; }
      }
      const pct = st.count / Math.max(1, st.total);
      document.getElementById('tbar').style.width = `${Math.min(100, (pct / 0.7) * 100)}%`;
      if (pct >= 0.7 && !st.doneT) {
        st.doneT = true;
        c.fillStyle = '#1dd1a1'; place(c, 1);
        win('trace');
        traceSay();
      }
    };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); cv.setPointerCapture(e.pointerId); lastP = null; st.down = true; paint(...pos(e)); });
    cv.addEventListener('pointermove', (e) => { if (st.down) paint(...pos(e)); });
    const up = () => { st.down = false; lastP = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    traceSay(true);
  }
  function traceSay(first = false) {
    const ch = st.ch;
    if (!ch) return;
    if (/\d/.test(ch)) return speakPair(first ? `${g('اكتبي', 'اكتب')} الرقم ${ch}` : `${ch}!`, first ? `Write the number ${ch}` : `${ch}!`);
    if (/[؀-ۿ]/.test(ch)) return say([[first ? `${g('اكتبي', 'اكتب')} حرف ${ch}` : `${ch}!`, 'ar']]);
    say([[first ? `Write the letter ${ch}` : `${ch}!`, 'en']]);
  }

  // ================= events =================
  function onClick(t, d) {
    if (d.gagain) { const keep = { level: st.level, ti: st.ti }; stop(); st = keep; ctx.render(); return true; }
    if (d.gx === 'feed-ask') { feedAsk(); return true; }
    if (d.gx === 'fish-ask') { fishAsk(); return true; }
    if (d.gfish !== undefined) { fishTap(Number(d.gfish), t); return true; }
    if (d.gmole !== undefined) { moleTap(t); return true; }
    if (d.gx === 'trace-say') { traceSay(); return true; }
    if (d.gx === 'trace-clear') { if (st.drawGuide) { st.drawGuide(); st.painted?.fill(0); st.count = 0; st.doneT = false; document.getElementById('tbar').style.width = '0%'; } sfx.flip(); return true; }
    if (d.gx === 'trace-next' || d.gx === 'trace-prev') {
      const n = traceList().length;
      st = { ti: ((st.ti || 0) + (d.gx === 'trace-next' ? 1 : -1) + n) % n };
      stopVoice(); sfx.flip(); ctx.render(); return true;
    }
    return false;
  }

  return {
    screens: { feed, fish, catch: catchGame, puzzle, garden, trace },
    after: { feed: feedRound, fish: fishRound, catch: catchStart, puzzle: puzzleStart, garden: gardenStart, trace: traceStart },
    onClick, stop,
  };
}
