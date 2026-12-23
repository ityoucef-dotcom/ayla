// v5.6 Life skills (مهارات الحياة): hygiene, safety, feelings, healthy food, the environment, manners,
// time and routines, the five senses, moving the body, community helpers and money.
// Many ways to learn: picture steps, right-or-wrong scenes, role-play choices, sorting into baskets,
// tap-to-hear cards, balloon breathing, copy-the-move exercise, a little shop, and videos.
import { LIFE, LIFE_SAY, LIFE_ACTS, isStepsAct } from './life-data.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const AR_DIGITS = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

export function createLife(ctx) {
  const { P, esc, label, topbar, say, speakPair, sfx, buzz, confetti, addStar, g, go, track, gameRight, tier, stopVoice,
    praise, LEARN_TOPICS, videoGrid, videosFor } = ctx;
  let st = {};
  let tok = 0;
  const num = (n) => (P().lang === 'ar' ? AR_DIGITS(n) : n);
  const unit = (id) => LIFE.find((u) => u.id === id);
  const visible = (u) => !(u.minAge === 'mid' && tier() === 'tiny');
  const S = (k) => { const [ar, en, fem] = LIFE_SAY[k]; return [fem ? g(fem, ar) : ar, en]; };
  const sayK = (k) => speakPair(...S(k));
  const NUMS = LEARN_TOPICS.find((t) => t.id === 'numbers').items;

  function stop() { clearTimeout(st.timer); clearInterval(st.iv); tok++; st = {}; }
  function wob(btn) { if (!btn) return; btn.classList.remove('wobble'); void btn.offsetWidth; btn.classList.add('wobble'); }
  function shake(btn) { if (!btn) return; btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); }
  function win(u, ok = true) {
    track.answer(`life:${u}`, ok); gameRight(`life-${u}`);
  }
  function finish(u, line) {
    track.lesson('life'); sfx.win(); confetti(); addStar();
    const [pAr, pEn] = praise();
    if (line) speakPair(`${pAr}! ${line[0]}`, `${pEn}! ${line[1]}`); else speakPair(`${pAr}!`, `${pEn}!`);
  }

  // ================= the list of units =================
  function life() {
    const units = LIFE.filter(visible);
    return `${topbar(label('Life skills', 'مهارات الحياة'))}
      <p class="lifeintro">${label('Everyday life: learn it, play it, watch it.', 'حياتنا اليومية: نتعلمها، نلعبها، ونشاهدها.', 'tiny')}</p>
      <section class="lifegrid">
        ${units.map((u, k) => `<button class="lifet clay" style="--c:${u.color};--d:${(k % 4) * 0.3}s" data-go="lunit" data-lu="${u.id}" data-say-ar="${u.ar}" data-say-en="${u.en}">
          <span class="lie">${u.e}</span>${label(u.en, u.ar, 'tiny')}</button>`).join('')}
      </section>`;
  }

  // ================= one unit =================
  function lunit() {
    const u = unit(ctx.params().u) || LIFE[0];
    const acts = u.acts.filter((a) => a !== 'videos');
    const tile = (a) => {
      const [e, ar, en] = isStepsAct(u, a) ? [u[a].e, u[a].ar, u[a].en] : LIFE_ACTS[a];
      return `<button class="deent clay" style="--c:${u.color}" data-go="lact" data-lu="${u.id}" data-la="${a}" data-say-ar="${ar}" data-say-en="${en}">
        <span class="de">${e}</span>${label(en, ar, 'tiny')}</button>`;
    };
    const vids = u.acts.includes('videos') ? videosFor(`life:${u.id}`) : [];
    return `${topbar(label(u.en, u.ar), 'life')}
      <button class="lifehero clay" style="--c:${u.color}" data-lf="intro">
        <span class="lhe">${u.e}</span>${label(u.intro[1], u.intro[0], 'tiny')}<span class="ear">🔊</span>
      </button>
      <section class="deen lifeacts">${acts.map(tile).join('')}</section>
      ${vids.length ? `<h2 class="sect">🎬 ${label('Videos', 'فيديوهات')}</h2>${videoGrid(vids, `life:${u.id}`)}` : ''}`;
  }

  // ================= one activity =================
  function lact() {
    const { u: uid } = ctx.params();
    const u = unit(uid) || LIFE[0];
    let { a } = ctx.params();
    if (!u.acts.includes(a) || (!isStepsAct(u, a) && !LIFE_ACTS[a])) a = u.acts.find((x) => x !== 'videos'); // opened without an activity
    if (st.key !== `${u.id}:${a}`) { stop(); st = { key: `${u.id}:${a}`, u, a, mode: 'learn' }; }
    const title = isStepsAct(u, a) ? label(u[a].en, u[a].ar) : label(LIFE_ACTS[a][2], LIFE_ACTS[a][1]);
    const top = `${topbar(title, 'lunit')}`;
    if (isStepsAct(u, a)) return top + steps(u, a);
    if (a === 'cards') return top + cards(u);
    if (a === 'breathe') return top + breathe();
    if (a === 'move') return top + `<section class="movestage" id="lstage"></section>
      <div class="cardacts"><button class="pill go" data-lf="move-go">▶ ${label('Start', 'ابدأ', 'tiny')}</button></div>`;
    if (a === 'shop') return top + `<div class="ask" data-lf="ask"><span class="ear">🔊</span><span id="lask"></span></div>
      <section class="shopstage" id="lstage"></section><section class="coins" id="lcoins"></section>`;
    // quiz-like activities share one layout
    return top + `<div class="ask" data-lf="ask"><span class="ear">🔊</span><span id="lask"></span></div>
      <section class="qstage life" id="lstage"></section>
      <section class="choices n3" id="lopts"></section>
      <p class="fscore" id="lscore"></p>`;
  }
  function lactAfter() {
    const { a } = st;
    if (!a || isStepsAct(st.u, a) || ['cards', 'breathe', 'move'].includes(a)) {
      if (a === 'move') moveShow(null);
      return;
    }
    if (a === 'shop') return shopRound();
    st.order = null; st.done = 0; st.score = 0;
    round();
  }

  // ---------- picture steps (learn, then put in order) ----------
  function steps(u, a) {
    const D = u[a];
    const play = st.mode === 'play';
    if (play && !st.left) { st.left = shuffle(D.steps.map((_, i) => i)); st.placed = 0; st.miss = 0; }
    const card = (i, cls = '') => { const [e, ar, en] = D.steps[i]; return `<button class="stepc clay ${cls}" data-lstep="${i}">
      <span class="sn">${num(i + 1)}</span><span class="se">${e}</span>${label(en, ar, 'tiny')}</button>`; };
    const body = play
      ? `<section class="steps placed">${D.steps.slice(0, st.placed).map((_, i) => card(i, 'ok')).join('')}
          ${st.placed < D.steps.length ? `<div class="stepnext">${num(st.placed + 1)} ❓</div>` : ''}</section>
         <section class="steps pool">${st.left.map((i) => card(i, 'mix')).join('')}</section>`
      : `<section class="steps">${D.steps.map((_, i) => card(i)).join('')}</section>`;
    return `<div class="cardacts">
        <button class="pill ${!play && st.reading ? 'go' : ''}" data-lf="steps-read">${!play && st.reading ? '⏸' : '▶'} ${label('Read to me', 'اقرأ لي', 'tiny')}</button>
        <button class="pill ${play ? 'go' : ''}" data-lf="steps-play">🧩 ${label(play ? 'Start again' : 'Put in order', play ? 'من جديد' : 'رتّب الخطوات', 'tiny')}</button>
        ${play ? `<button class="pill" data-lf="steps-learn">📋 ${label('Show me', 'أرني', 'tiny')}</button>` : ''}
      </div>
      ${play ? `<p class="mhint">${label('Tap the steps in the right order', 'اضغط على الخطوات بالترتيب الصحيح', 'tiny')}</p>` : ''}
      ${body}`;
  }
  async function readSteps() {
    const D = st.u[st.a];
    const my = ++tok;
    st.reading = true;
    for (let i = 0; i < D.steps.length; i++) {
      if (my !== tok) return;
      document.querySelectorAll('.stepc').forEach((b) => b.classList.toggle('on', Number(b.dataset.lstep) === i));
      document.querySelector('.stepc.on')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      await speakPair(D.steps[i][1], D.steps[i][2]);
      if (my !== tok) return;
      await new Promise((r) => setTimeout(r, 400));
    }
    if (my === tok) {
      st.reading = false;
      document.querySelectorAll('.stepc.on').forEach((b) => b.classList.remove('on'));
      const b = document.querySelector('[data-lf="steps-read"]');
      if (b) { b.classList.remove('go'); b.innerHTML = `▶ ${label('Read to me', 'اقرأ لي', 'tiny')}`; }
    }
  }
  function stepTap(i, btn) {
    const D = st.u[st.a];
    const [, ar, en] = D.steps[i];
    if (st.mode !== 'play' || !btn.classList.contains('mix')) { tok++; st.reading = false; wob(btn); speakPair(ar, en); return; }
    if (i === st.placed) {
      st.left = st.left.filter((x) => x !== i); st.placed++;
      sfx.good(); buzz(10);
      ctx.render();
      if (st.placed >= D.steps.length) { win(st.u.id, st.miss === 0); finish(st.u.id, [g('رتّبتِ كل الخطوات', 'رتّبت كل الخطوات'), 'You put all the steps in order!']); }
      else speakPair(ar, en);
    } else {
      st.miss++;
      shake(btn); sfx.oops(); buzz(40);
      speakPair(`ما هي الخطوة رقم ${st.placed + 1}؟`, `What is step number ${st.placed + 1}?`);
      if (st.miss % 2 === 0) document.querySelector(`.stepc.mix[data-lstep="${st.placed}"]`)?.classList.add('hint');
    }
  }

  // ---------- tap-to-hear cards ----------
  function cards(u) {
    return `<p class="mhint">${label('Tap a card to hear it', 'اضغط على البطاقة لتسمعها', 'tiny')}</p>
      <section class="lcards">${u.cards.map(([e, ar, en, xa, xe], k) => `<button class="lcard clay" style="--c:${u.color}" data-lcard="${k}">
        <span class="lce">${e}</span><b>${label(en, ar, 'tiny')}</b><small>${label(xe, xa, 'tiny')}</small></button>`).join('')}</section>`;
  }
  function cardTap(k, btn) {
    const [, ar, en, xa, xe] = st.u.cards[k];
    wob(btn); sfx.tap();
    speakPair(`${ar}. ${xa}`, `${en}. ${xe}`);
    st.seen = st.seen || new Set();
    st.seen.add(k);
    if (st.seen.size === st.u.cards.length && !st.cardsDone) { st.cardsDone = true; track.lesson('life'); addStar(); }
  }

  // ---------- quiz-like rounds: right/wrong, what would you do, quiz, feelings, sorting ----------
  function nextIndex(len) {
    if (!st.order?.length) st.order = shuffle([...Array(len).keys()]);
    return st.order.pop();
  }
  const ROUNDS = 6;
  function round() {
    const { u, a } = st;
    st.tries = 0; st.lock = false;
    let stage = '', opts = [], answer = 0, askAr = '', askEn = '', cls = 'n3';
    if (a === 'rw') {
      const [e, ar, en, ok] = u.rw[nextIndex(u.rw.length)];
      stage = `<div class="lscene pop-in"><span class="lse">${e}</span><p>${label(en, ar, 'tiny')}</p></div>`;
      opts = [['👍', ...LIFE_SAY.rwRight], ['👎', ...LIFE_SAY.rwWrong]]; answer = ok ? 0 : 1; cls = 'n2 rw';
      st.optHtml = (o) => `<span class="rwb"><span class="rwe">${o[0]}</span>${label(o[2], o[1], 'tiny')}</span>`;
      askAr = `${ar} ${LIFE_SAY.rwAsk[0]}`; askEn = `${en} ${LIFE_SAY.rwAsk[1]}`;
      st.right = ok ? LIFE_SAY.rwGood : LIFE_SAY.rwBad;
    }
    if (a === 'what' || a === 'pick') {
      const q = u[a][nextIndex(u[a].length)];
      const order = shuffle([0, 1, 2]);
      opts = order.map((i) => q.o[i]); answer = order.indexOf(0);
      stage = `<div class="lscene pop-in"><span class="lse">${q.e}</span></div>`;
      st.optHtml = (o) => `<span class="iqo"><span class="iqe">${/^\d+$/.test(o[0]) ? `<span class="qnum">${num(o[0])}</span>` : o[0]}</span>${label(o[2], o[1], 'tiny')}</span>`;
      askAr = q.ar; askEn = q.en; st.right = [q.o[0][1], q.o[0][2]];
    }
    if (a === 'face') {
      const [e, ar, en, fi] = u.face[nextIndex(u.face.length)];
      const set = new Set([fi]);
      while (set.size < 3) set.add(Math.floor(Math.random() * u.cards.length));
      opts = shuffle([...set]).map((i) => u.cards[i]); answer = opts.indexOf(u.cards[fi]);
      stage = `<div class="lscene pop-in"><span class="lse">${e}</span><p>${label(en, ar, 'tiny')}</p></div>`;
      st.optHtml = (o) => `<span class="iqo"><span class="iqe">${o[0]}</span>${label(o[2], o[1], 'tiny')}</span>`;
      askAr = `${ar} ${LIFE_SAY.faceAsk[0]}`; askEn = `${en} ${LIFE_SAY.faceAsk[1]}`;
      st.right = [u.cards[fi][1], u.cards[fi][2]];
    }
    if (a === 'sort') {
      const D = u.sort;
      const [e, ar, en, b] = D.items[nextIndex(D.items.length)];
      opts = D.bins; answer = b; cls = `n${D.bins.length} sortb`;
      stage = `<div class="sortitem pop-in"><span>${e}</span></div>`;
      st.optHtml = (o) => `<span class="basket"><span class="be">${o[0]}</span>${label(o[2], o[1], 'tiny')}</span>`;
      askAr = `${ar}. ${D.ar}`; askEn = `${en}. ${D.en}`; st.right = [ar, en];
    }
    st.answer = answer; st.askAr = askAr; st.askEn = askEn;
    document.getElementById('lstage').innerHTML = stage;
    const box = document.getElementById('lopts');
    box.className = `choices f-life ${cls}`;
    box.innerHTML = opts.map((o, k) => `<button class="choice pop-in" style="animation-delay:${k * 0.08}s" data-lopt="${k}">${st.optHtml(o)}</button>`).join('');
    // the scene card already shows the sentence: the bar keeps only the question
    const short = a === 'rw' ? LIFE_SAY.rwAsk : a === 'face' ? LIFE_SAY.faceAsk : a === 'sort' ? [u.sort.ar, u.sort.en] : [askAr, askEn];
    document.getElementById('lask').innerHTML = label(short[1], short[0]);
    score();
    ask();
  }
  function score() {
    const el = document.getElementById('lscore');
    if (el) el.innerHTML = `${'⭐'.repeat(st.done || 0)}${'☆'.repeat(Math.max(0, ROUNDS - (st.done || 0)))}`;
  }
  function ask() {
    if (st.a === 'shop') return shopAsk();
    if (st.askAr) speakPair(st.askAr, st.askEn);
  }
  function choose(k, btn) {
    if (st.lock) return;
    const { u, a } = st;
    if (k === st.answer) {
      st.lock = true;
      btn.classList.add('right');
      if (!st.tries) st.score++;
      win(u.id, !st.tries);
      st.done = (st.done || 0) + 1;
      score();
      sfx.win(); buzz(20);
      const [pAr, pEn] = praise();
      const last = st.done >= ROUNDS;
      const [rAr, rEn] = st.right;
      speakPair(`${pAr}! ${rAr}`, `${pEn}! ${rEn}`);
      if (last) {
        st.timer = setTimeout(() => {
          if (st.a !== a) return;
          finish(u.id, a === 'sort' ? S('sortDone') : null);
          st.done = 0; st.timer = setTimeout(() => { if (st.a === a) round(); }, 2600);
        }, 2200);
      } else st.timer = setTimeout(() => { if (st.a === a) round(); }, 2600);
    } else {
      if (!st.tries) track.answer(`life:${u.id}`, false);
      st.tries++;
      shake(btn); sfx.oops(); buzz(60);
      if (a === 'rw') speakPair(g('فكّري مرة أخرى', 'فكّر مرة أخرى'), 'Think again!');
      else speakPair(g('حاولي مرة أخرى', 'حاول مرة أخرى'), 'Try again!');
      if (st.tries >= (tier() === 'tiny' ? 1 : 2)) document.querySelectorAll('#lopts .choice')[st.answer]?.classList.add('hint');
    }
  }

  // ---------- balloon breathing (calming down) ----------
  function breathe() {
    return `<section class="breathe">
        <div class="balloon" id="balloon">🎈</div>
        <p class="bcount" id="bcount"></p>
      </section>
      <div class="cardacts"><button class="pill go" data-lf="breathe-go">▶ ${label('Start', 'ابدأ', 'tiny')}</button></div>
      <p class="mhint">${label('Breathe in as the balloon grows, out as it gets small.', 'خذ نفسًا والبالون يكبر، وأخرجه والبالون يصغر.', 'tiny')}</p>`;
  }
  async function breatheGo() {
    const my = ++tok;
    const bal = document.getElementById('balloon');
    const cnt = document.getElementById('bcount');
    if (!bal) return;
    await sayK('breatheStart');
    for (let i = 0; i < 3; i++) {
      if (my !== tok) return;
      cnt.textContent = `${num(i + 1)} / ${num(3)}`;
      bal.className = 'balloon grow';
      sayK('breatheIn');
      await new Promise((r) => setTimeout(r, 4200));
      if (my !== tok) return;
      bal.className = 'balloon shrink';
      sayK('breatheOut');
      await new Promise((r) => setTimeout(r, 4200));
    }
    if (my !== tok) return;
    bal.className = 'balloon';
    cnt.textContent = '😌';
    track.lesson('life'); addStar(); sfx.win();
    sayK('breatheDone');
  }

  // ---------- copy the move (movement) ----------
  function moveShow(m, left) {
    const el = document.getElementById('lstage');
    if (!el) return;
    if (!m) { el.innerHTML = `<div class="movee">🤸</div><p>${label('Stand up and copy the moves!', 'قف وقلّد الحركات!', 'tiny')}</p>`; return; }
    el.innerHTML = `<div class="movee pop-in">${m[0]}</div><p class="movet">${label(m[2], g(m[3], m[1]))}</p><div class="movebar"><i style="animation-duration:${left}s"></i></div>`;
  }
  async function moveGo() {
    const my = ++tok;
    const list = shuffle(st.u.move).slice(0, 5);
    await sayK('moveStart');
    for (const m of list) {
      if (my !== tok) return;
      moveShow(m, 6);
      sfx.pop();
      speakPair(g(m[3], m[1]), m[2]);
      await new Promise((r) => setTimeout(r, 6500));
    }
    if (my !== tok) return;
    const el = document.getElementById('lstage');
    if (el) el.innerHTML = '<div class="movee pop-in">🏅</div>';
    finish(st.u.id, LIFE_SAY.moveDone);
  }

  // ---------- the little shop: pay with coins ----------
  function shopRound() {
    const big = P().age === 'big';
    const items = st.u.shop.filter((x) => big || x[3] <= 5);
    let it = pick(items);
    if (st.item && items.length > 1) while (it === st.item) it = pick(items);
    st.item = it; st.paid = 0; st.lock = false;
    const coins = big ? [1, 2, 5] : [1, 2];
    document.getElementById('lstage').innerHTML = `<div class="shopitem pop-in"><span class="sie">${it[0]}</span>
      <span class="price">🪙 × ${num(it[3])}</span></div>
      <div class="paid" id="lpaid">👛 <b>${num(0)}</b> / ${num(it[3])}</div>`;
    document.getElementById('lcoins').innerHTML = coins.map((c) => `<button class="coin clay" data-lcoin="${c}"><span>🪙</span><b>${num(c)}</b></button>`).join('');
    document.getElementById('lask').innerHTML = label(`${it[2]} – ${it[3]}`, `${it[1]} – ${it[3]}`);
    shopAsk();
  }
  function shopAsk() {
    const it = st.item;
    if (!it) return;
    const n = NUMS[it[3] - 1];
    say([[`${it[1]}، ${n.ar}`, 'ar'], ...(P().lang === 'ar' ? [] : [[`${it[2]}, ${n.en}`, 'en']])]).then(() => { if (st.item === it && !st.paid) sayK('shopAsk'); });
  }
  function coinTap(c, btn) {
    if (st.lock || !st.item) return;
    wob(btn); sfx.tap();
    st.paid += c;
    const el = document.querySelector('#lpaid b');
    if (el) el.textContent = num(st.paid);
    const need = st.item[3];
    if (st.paid === need) {
      st.lock = true; win(st.u.id, true); sfx.win(); confetti(); addStar();
      sayK('shopPaid');
      st.done = (st.done || 0) + 1;
      if (st.done % 5 === 0) track.lesson('life');
      st.timer = setTimeout(() => { if (st.a === 'shop') shopRound(); }, 2400);
    } else if (st.paid > need) {
      st.lock = true; track.answer(`life:${st.u.id}`, false); sfx.oops(); buzz(40);
      sayK('shopTooMuch');
      st.timer = setTimeout(() => { if (st.a !== 'shop') return; st.paid = 0; st.lock = false; const b = document.querySelector('#lpaid b'); if (b) b.textContent = num(0); }, 1800);
    } else {
      const n = NUMS[st.paid - 1];
      speakPair(n.ar, n.en);
    }
  }

  // ================= events =================
  function onClick(t, d) {
    if (d.go === 'lunit' || d.go === 'lact') {
      sfx.tap();
      go(d.go, { u: d.lu || ctx.params().u, a: d.la });
      if ((d.sayAr || d.sayEn) && ctx.sayLabels()) speakPair(d.sayAr, d.sayEn);
      return true;
    }
    if (d.lf === 'intro') { const u = unit(ctx.params().u); if (u) { wob(t); speakPair(u.intro[0], u.intro[1]); } return true; }
    if (d.lf === 'ask') { ask(); return true; }
    if (d.lopt !== undefined) { choose(Number(d.lopt), t); return true; }
    if (d.lcard !== undefined) { cardTap(Number(d.lcard), t); return true; }
    if (d.lcoin !== undefined) { coinTap(Number(d.lcoin), t); return true; }
    if (d.lstep !== undefined) { stepTap(Number(d.lstep), t); return true; }
    if (d.lf === 'steps-read') {
      if (st.mode === 'play') { st.mode = 'learn'; st.left = null; ctx.render(); }
      if (st.reading) { tok++; st.reading = false; stopVoice(); ctx.render(); return true; }
      const b = document.querySelector('[data-lf="steps-read"]');
      if (b) { b.innerHTML = `⏸ ${label('Read to me', 'اقرأ لي', 'tiny')}`; b.classList.add('go'); }
      readSteps(); return true;
    }
    if (d.lf === 'steps-play') { tok++; stopVoice(); Object.assign(st, { mode: 'play', left: null, reading: false }); ctx.render(); sfx.flip(); speakPair(g('رتّبي الخطوات', 'رتّب الخطوات'), 'Put the steps in order'); return true; }
    if (d.lf === 'steps-learn') { Object.assign(st, { mode: 'learn', left: null }); ctx.render(); sfx.flip(); return true; }
    if (d.lf === 'breathe-go') { stopVoice(); breatheGo(); return true; }
    if (d.lf === 'move-go') { stopVoice(); moveGo(); return true; }
    return false;
  }

  return {
    screens: { life, lunit, lact },
    after: { lact: lactAfter },
    onClick, stop, units: () => LIFE.filter(visible),
  };
}
