// Draw 🎨, Music 🎹, Stories 📖 and the new games (Count, Who says?, Shadows, Math).
import { STORIES, STORY_Q } from './stories-data.js';
import { audioCtx, stopVoice } from './voice.js';
import { listPics, addPic, removePic } from './gallery.js';
import { playSound, soundFor } from './sounds.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const AR_DIGITS = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

export function createExtras(ctx) {
  const { P, esc, label, topbar, say, speakPair, sfx, buzz, confetti, addStar, kid, g, wantAr, wantEn, go, LEARN_TOPICS, praise, nameEn, track, gameRight, tier } = ctx;
  let st = {};      // state of the current screen
  let storyId = null, page = 0;
  let drawing = null; // canvas state kept while on the draw screen
  let readTok = 0;    // a newer page read cancels an older one

  function stop() {
    clearTimeout(st.timer); clearTimeout(st.songTimer);
    (st.urls || []).forEach((u) => URL.revokeObjectURL(u)); // gallery pictures leave memory with the screen
    readTok++;
    st = {};
  }

  // ================= DRAW =================
  const COLORS = ['#ff4757', '#ff9f43', '#feca57', '#1dd1a1', '#54a0ff', '#5f27cd', '#ff6b9d', '#8b5a2b', '#2d2a5a', '#ffffff'];
  const STAMPS = ['⭐', '🌸', '❤️', '🐱', '🦋', '🌈', '☀️', '🐟', '🍎', '🎈', '🌙', '🐣'];
  const AR_LET = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
  const EN_LET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const PICS = [['🐱', 'قطة', 'cat'], ['🦋', 'فراشة', 'butterfly'], ['🌸', 'وردة', 'flower'], ['🐟', 'سمكة', 'fish'], ['🚗', 'سيارة', 'car'],
    ['🏠', 'بيت', 'house'], ['🍎', 'تفاحة', 'apple'], ['🐘', 'فيل', 'elephant'], ['⭐', 'نجمة', 'star'], ['🕌', 'مسجد', 'mosque'], ['🌳', 'شجرة', 'tree'], ['🐢', 'سلحفاة', 'turtle']];
  function templates() {
    const lang = P().lang;
    const lets = lang === 'en' ? EN_LET : lang === 'ar' ? AR_LET : [...AR_LET, ...EN_LET];
    return [{ k: 'blank' },
      ...PICS.map(([e, ar, en]) => ({ k: 'pic', e, ar, en })),
      ...lets.map((ch) => ({ k: 'letter', ch, ar: /[؀-ۿ]/.test(ch) })),
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ k: 'num', n }))];
  }
  function tplHtml(t) {
    if (!t || t.k === 'blank') return '';
    if (t.k === 'pic') return `<span class="tpic">${t.e}</span>`;
    if (t.k === 'letter') return `<span class="tlet" ${t.ar ? 'lang="ar"' : ''}>${t.ch}</span>`;
    return `<span class="tlet">${P().lang === 'ar' ? AR_DIGITS(t.n) : t.n}</span>`;
  }
  function draw() {
    const d = drawing || (drawing = { color: COLORS[0], size: 14, mode: 'pen', tpl: 0, stamp: STAMPS[0] });
    const T = templates()[d.tpl] || { k: 'blank' };
    return `${topbar(label('Draw', 'ارسم'))}
      <div class="dpad">
        <div class="canvaswrap" id="cwrap"><div class="dtpl">${tplHtml(T)}</div><canvas id="cv"></canvas></div>
        <div class="dtools">
          <div class="pal">${COLORS.map((c) => `<button class="pcol ${d.mode !== 'erase' && d.mode !== 'stamp' && d.mode !== 'rainbow' && d.color === c ? 'on' : ''}" style="--pc:${c}" data-xcolor="${c}" aria-label="colour"></button>`).join('')}
            <button class="pcol rainbow ${d.mode === 'rainbow' ? 'on' : ''}" data-xmode="rainbow" aria-label="rainbow">🌈</button></div>
          <div class="trow">
            ${[[8, 's'], [16, 'm'], [30, 'l']].map(([sz, c]) => `<button class="tbtn size ${d.size === sz ? 'on' : ''}" data-xsize="${sz}" aria-label="brush"><i class="${c}"></i></button>`).join('')}
            <button class="tbtn ${d.mode === 'stamp' ? 'on' : ''}" data-xmode="stamp" aria-label="stamps">${d.stamp}</button>
            <button class="tbtn ${d.mode === 'erase' ? 'on' : ''}" data-xmode="erase" aria-label="eraser">🧽</button>
            <button class="tbtn" data-xtpl="1" aria-label="next picture">🖼️</button>
            <button class="tbtn" data-xundo="1" aria-label="undo" ${d.hist?.length ? '' : 'disabled'}>↶</button>
            <button class="tbtn" data-xclear="1" aria-label="clear">🗑️</button>
            <button class="tbtn" data-xsave="1" aria-label="save">💾</button>
            <button class="tbtn" data-go="gallery" aria-label="my drawings">📒</button>
          </div>
          ${d.mode === 'stamp' ? `<div class="stamps">${STAMPS.map((s) => `<button class="tbtn ${d.stamp === s ? 'on' : ''}" data-xstamp="${s}">${s}</button>`).join('')}</div>` : ''}
        </div>
      </div>`;
  }
  function drawAfter() {
    const wrap = document.getElementById('cwrap'), cv = document.getElementById('cv');
    if (!wrap || !cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = wrap.clientWidth, h = wrap.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    const c = cv.getContext('2d');
    c.scale(dpr, dpr); c.lineCap = 'round'; c.lineJoin = 'round';
    if (drawing.img) { const im = new Image(); im.onload = () => c.drawImage(im, 0, 0, w, h); im.src = drawing.img; }
    let hue = 0;
    const pts = new Map();
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const keep = () => { try { drawing.img = cv.toDataURL('image/png'); } catch { /* */ } };
    // before each stroke or stamp, remember the picture as it was (15 steps back)
    const snap = () => {
      drawing.hist = [...(drawing.hist || []), drawing.img || null].slice(-15);
      document.querySelector('[data-xundo]')?.removeAttribute('disabled');
    };
    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const [x, y] = pos(e);
      snap();
      if (drawing.mode === 'stamp') {
        c.globalCompositeOperation = 'source-over';
        c.font = `${drawing.size * 3 + 30}px serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(drawing.stamp, x, y); sfx.pop(); keep();
        return;
      }
      cv.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, [x, y]);
      c.beginPath(); c.arc(x, y, drawing.size / 2, 0, Math.PI * 2);
      c.globalCompositeOperation = drawing.mode === 'erase' ? 'destination-out' : 'source-over';
      c.fillStyle = drawing.mode === 'rainbow' ? `hsl(${hue},90%,60%)` : drawing.color; c.fill();
    });
    cv.addEventListener('pointermove', (e) => {
      const last = pts.get(e.pointerId);
      if (!last) return;
      const [x, y] = pos(e);
      c.globalCompositeOperation = drawing.mode === 'erase' ? 'destination-out' : 'source-over';
      hue = (hue + 4) % 360;
      c.strokeStyle = drawing.mode === 'rainbow' ? `hsl(${hue},90%,60%)` : drawing.color;
      c.lineWidth = drawing.mode === 'erase' ? drawing.size * 2.5 : drawing.size;
      c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(x, y); c.stroke();
      pts.set(e.pointerId, [x, y]);
    });
    const end = (e) => { if (pts.delete(e.pointerId)) keep(); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
  function sayTemplate() {
    const t = templates()[drawing.tpl];
    if (!t || t.k === 'blank') return speakPair(g('ارسمي ما تحبين', 'ارسم ما تحب'), 'Draw anything you like!');
    if (t.k === 'pic') return speakPair(`${g('لوّني', 'لوّن')} ال${t.ar}`, `Colour the ${t.en}`);
    if (t.k === 'letter') return t.ar ? say([[`${g('اكتبي', 'اكتب')} حرف ${t.ch}`, 'ar']]) : say([[`Write the letter ${t.ch}`, 'en']]);
    return speakPair(`${g('اكتبي', 'اكتب')} الرقم ${t.n}`, `Write the number ${t.n}`);
  }
  function saveDrawing() {
    const cv = document.getElementById('cv');
    if (!cv) return;
    if (!drawing.img) { sfx.oops(); return speakPair(g('ارسمي شيئًا أولًا', 'ارسم شيئًا أولًا'), 'Draw something first!'); }
    const fresh = drawing.savedImg !== drawing.img; // saving the same picture again gives no new star
    drawing.savedImg = drawing.img;
    const out = document.createElement('canvas');
    out.width = cv.width; out.height = cv.height;
    const c = out.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, out.width, out.height);
    c.drawImage(cv, 0, 0);
    if (fresh) out.toBlob((b) => { if (b) addPic(P().id || 'guest', b).catch(() => {}); }, 'image/jpeg', 0.85);
    sfx.sticker(); confetti(20);
    if (!fresh) return speakPair(g('محفوظة في رسوماتك', 'محفوظة في رسوماتك'), 'It is in your drawings!');
    addStar();
    document.querySelector('[data-go="gallery"]')?.classList.add('wobble');
    speakPair(`${g('رسمة جميلة', 'رسمة جميلة')} يا ${kid()}!`, `Beautiful drawing, ${nameEn()}!`);
  }

  // ================= MY DRAWINGS =================
  function gallery() {
    return `${topbar(label('My drawings', 'رسوماتي'), 'draw')}
      <section class="gal" id="gal"><div class="gempty">⏳</div></section>`;
  }
  async function galleryAfter() {
    const box = document.getElementById('gal');
    let pics = [];
    try { pics = await listPics(P().id || 'guest'); } catch { /* private browsing: no database */ }
    if (!document.getElementById('gal')) return; // the child already left
    (st.urls || []).forEach((u) => URL.revokeObjectURL(u));
    st.pics = pics; st.urls = pics.map((p) => URL.createObjectURL(p.blob));
    box.innerHTML = pics.length
      ? pics.map((p, k) => `<button class="gpic" data-xpic="${k}"><img src="${st.urls[k]}" alt="" loading="lazy"></button>`).join('')
      : `<div class="gempty">🎨<p>${label('No drawings yet – draw one and tap 💾', 'لا توجد رسومات بعد – ارسم ثم اضغط 💾')}</p>
         <button class="pill go" data-go="draw">🖍️ ${label('Draw', 'ارسم', 'tiny')}</button></div>`;
  }
  function showPic(k) {
    const p = st.pics?.[k];
    if (!p) return;
    document.querySelector('.gview')?.remove();
    const v = document.createElement('div');
    v.className = 'gview';
    v.innerHTML = `<img src="${st.urls[k]}" alt="">
      <div class="gacts"><button class="tbtn" data-xpicdl="${k}" aria-label="download">⬇️</button>
      <button class="tbtn" data-xpicdel="${k}" aria-label="delete">🗑️</button>
      <button class="tbtn" data-xpicx="1" aria-label="close">✖</button></div>`;
    document.getElementById('app').appendChild(v);
  }

  // ================= MUSIC =================
  const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
  const BAR_COLORS = ['#ff4757', '#ff9f43', '#feca57', '#1dd1a1', '#2ec4b6', '#54a0ff', '#5f27cd', '#ff6b9d'];
  const SONGS = [
    { id: 'twinkle', e: '⭐', en: 'Twinkle star', ar: 'النجمة الصغيرة', n: [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0, -1, 4, 4, 3, 3, 2, 2, 1, -1, 4, 4, 3, 3, 2, 2, 1, -1, 0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0] },
    { id: 'lamb', e: '🐑', en: 'Little lamb', ar: 'الخروف الصغير', n: [2, 1, 0, 1, 2, 2, 2, -1, 1, 1, 1, -1, 2, 4, 4, -1, 2, 1, 0, 1, 2, 2, 2, 2, 1, 1, 2, 1, 0] },
    { id: 'scale', e: '🪜', en: 'Up and down', ar: 'صعود ونزول', n: [0, 1, 2, 3, 4, 5, 6, 7, -1, 7, 6, 5, 4, 3, 2, 1, 0] },
    { id: 'bells', e: '🔔', en: 'Happy bells', ar: 'الأجراس السعيدة', n: [2, 2, 2, -1, 2, 2, 2, -1, 2, 4, 0, 1, 2, -1, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 2, 1, -1, 4] },
  ];
  function note(i, dur = 1.1) {
    const ac = audioCtx();
    if (!ac) return;
    const t = ac.currentTime, f = NOTES[i];
    [[f, 'sine', 0.32], [f * 2, 'triangle', 0.06], [f * 3.98, 'sine', 0.03]].forEach(([fr, type, vol]) => {
      const o = ac.createOscillator(), gn = ac.createGain();
      o.type = type; o.frequency.value = fr;
      gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.008); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(gn).connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
    });
  }
  function drum(kind) {
    const ac = audioCtx();
    if (!ac) return;
    const t = ac.currentTime;
    const env = (node, vol, dur) => { const gn = ac.createGain(); gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); node.connect(gn).connect(ac.destination); return gn; };
    const noise = (dur) => { const b = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate); const d = b.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; return s; };
    if (kind === 'drum') { const o = ac.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.4); env(o, 0.9, 0.45); o.start(t); o.stop(t + 0.5); }
    if (kind === 'clap') { const s = noise(0.25); const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; s.connect(f); env(f, 0.7, 0.2); s.start(t); }
    if (kind === 'bell') { [1318, 1976, 2637].forEach((fr, k) => { const o = ac.createOscillator(); o.frequency.value = fr; env(o, 0.18 / (k + 1), 1.4); o.start(t); o.stop(t + 1.5); }); }
    if (kind === 'boing') { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.15); o.frequency.exponentialRampToValueAtTime(260, t + 0.45); env(o, 0.35, 0.5); o.start(t); o.stop(t + 0.55); }
  }
  function music() {
    const s = st.song ? SONGS.find((x) => x.id === st.song) : null;
    return `${topbar(label('Music', 'موسيقى'))}
      <section class="xylo">
        ${NOTES.map((_, i) => `<button class="bar" style="--bc:${BAR_COLORS[i]};--len:${100 - i * 6}%" data-xnote="${i}"><i></i><b>${i + 1}</b><i></i></button>`).join('')}
      </section>
      <p class="mhint">${s ? label(st.along ? 'Tap the shining bar! ✨' : 'Listen… 🎶', st.along ? g('اضغطي على اللون اللامع! ✨', 'اضغط على اللون اللامع! ✨') : 'استمع… 🎶') : label('Tap the colours to play', g('اضغطي الألوان لتعزفي', 'اضغط الألوان لتعزف'))}</p>
      <section class="songs">
        ${SONGS.map((x) => `<div class="song ${st.song === x.id ? 'on' : ''}"><span class="se">${x.e}</span>${label(x.en, x.ar, 'tiny')}
          <span class="sbtns"><button class="sbtn" data-xsong="${x.id}" data-xhow="listen" aria-label="listen">▶</button><button class="sbtn along" data-xsong="${x.id}" data-xhow="along" aria-label="play along">👆</button></span></div>`).join('')}
      </section>
      <section class="drums">
        ${[['drum', '🥁'], ['clap', '👏'], ['bell', '🔔'], ['boing', '🐸']].map(([k, e]) => `<button class="pad pad-${k}" data-xdrum="${k}">${e}</button>`).join('')}
      </section>`;
  }
  function flashBar(i, cls = 'hit') {
    const b = document.querySelector(`.bar[data-xnote="${i}"]`);
    if (!b) return;
    b.classList.remove(cls); void b.offsetWidth; b.classList.add(cls);
  }
  function glowNext() {
    document.querySelectorAll('.bar.glow').forEach((b) => b.classList.remove('glow'));
    const s = SONGS.find((x) => x.id === st.song);
    if (!s) return;
    while (s.n[st.pos] === -1) st.pos++;
    if (st.pos >= s.n.length) {
      st.song = null; st.along = false;
      confetti(); sfx.win(); addStar(); track.lesson('music');
      ctx.render();
      speakPair(`${g('أحسنتِ', 'أحسنت')}! ${g('عزفتِ', 'عزفت')} الأغنية كلها`, 'Well done! You played the whole song!');
      return;
    }
    document.querySelector(`.bar[data-xnote="${s.n[st.pos]}"]`)?.classList.add('glow');
  }
  function playSong(id, how) {
    const s = SONGS.find((x) => x.id === id);
    clearTimeout(st.songTimer);
    st.song = id; st.pos = 0; st.along = how === 'along';
    ctx.render();
    if (st.along) { glowNext(); return; }
    const step = () => {
      if (st.song !== id || st.along) return;
      if (st.pos >= s.n.length) { st.song = null; ctx.render(); return; }
      const i = s.n[st.pos++];
      if (i >= 0) { note(i); flashBar(i); }
      st.songTimer = setTimeout(step, i < 0 ? 260 : 420);
    };
    step();
  }
  function tapBar(i) {
    note(i); flashBar(i); buzz(10);
    if (st.song && st.along) {
      const s = SONGS.find((x) => x.id === st.song);
      if (s.n[st.pos] === i) { st.pos++; glowNext(); }
    }
  }

  // ================= STORIES =================
  function fill(t, lang) {
    const name = lang === 'ar' ? kid() : nameEn();
    return t.replace(/\{n\}/g, name).replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, f, m) => g(f, m));
  }
  function stories() {
    const book = (s) => `<button class="book" style="--c:${s.color}" data-xstory="${s.id}">
          <span class="bcover">${s.e}</span>${label(fill(s.en, 'en'), fill(s.ar, 'ar'), 'tiny')}
          <small>${s.pages.length} 📄</small></button>`;
    return `${topbar(label('Stories', 'حكايات'))}
      <section class="shelf">${STORIES.filter((s) => !s.prophet).map(book).join('')}</section>
      <h2 class="sect">🌟 ${label('Prophet stories', 'قصص الأنبياء')}</h2>
      <section class="shelf">${STORIES.filter((s) => s.prophet).map(book).join('')}</section>`;
  }
  function story() {
    const s = STORIES.find((x) => x.id === storyId);
    if (!s) return stories();
    const end = page >= s.pages.length;
    const pg = s.pages[Math.min(page, s.pages.length - 1)];
    const q = STORY_Q[s.id];
    if (end && q && !st.qok) st.qorder = st.qorder || shuffle([0, 1, 2]);
    const body = end && q && !st.qok
      ? `<div class="spage sq pop-in"><div class="sscene small">🌟</div>${label('The end!', 'النهاية!', 'tiny')}
          <button class="sqask" data-x="sq-ask"><span class="ear">🔊</span>${label(fill(q.en, 'en'), fill(q.ar, 'ar'))}</button>
          <div class="sqopts">${st.qorder.map((i) => `<button class="sqo ${st.qwrong?.includes(i) ? 'dim' : ''}" data-xq="${i}">
            <span class="sqe">${q.o[i][0]}</span>${label(fill(q.o[i][2], 'en'), fill(q.o[i][1], 'ar'), 'tiny')}</button>`).join('')}</div></div>`
      : end
      ? `<div class="spage pop-in">${st.qok ? '<div class="sqok">✅⭐</div>' : ''}<div class="sscene">🌟</div>${label('The end!', 'النهاية!')}
          <div class="dact"><button class="pill" data-xpage="0">🔁 ${label('Again', 'مرة أخرى', 'tiny')}</button>
          <button class="pill go" data-go="stories">📚 ${label('More stories', 'حكايات أخرى', 'tiny')}</button></div></div>`
      : `<div class="spage pop-in" data-x="readpage"><div class="sscene">${pg.e}</div>
          ${wantAr() ? `<p class="stxt" lang="ar" dir="rtl">${esc(fill(pg.ar, 'ar'))}</p>` : ''}
          ${wantEn() ? `<p class="stxt ${wantAr() ? 'second' : ''}" dir="ltr">${esc(fill(pg.en, 'en'))}</p>` : ''}</div>`;
    return `${topbar(label(fill(s.en, 'en'), fill(s.ar, 'ar')), 'stories')}
      <section class="story" style="--c:${s.color}">${body}</section>
      <div class="cardrow" style="--c:${s.color}">
        <button class="arrow prev" data-xpage="${Math.max(0, page - 1)}" aria-label="Previous">◀</button>
        <button class="pill ${st.auto ? 'go' : ''}" data-x="auto">${st.auto ? '⏸' : '▶'} ${label('Read to me', 'اقرأ لي', 'tiny')}</button>
        <button class="arrow next" data-xpage="${Math.min(s.pages.length, page + 1)}" aria-label="Next">▶</button>
      </div>
      <div class="dots">${s.pages.map((_, k) => `<i class="${k === page ? 'on' : ''}"></i>`).join('')}</div>`;
  }
  async function readPage() {
    const s = STORIES.find((x) => x.id === storyId);
    if (!s) return;
    const tok = ++readTok;
    if (page >= s.pages.length) {
      if (!st.rewarded) { st.rewarded = true; addStar(); confetti(24); sfx.win(); track.lesson('story'); }
      st.auto = false;
      await speakPair('النهاية', 'The end');
      if (tok === readTok && STORY_Q[s.id] && !st.qok) askStory();
      return;
    }
    const pg = s.pages[page];
    await speakPair(fill(pg.ar, 'ar'), fill(pg.en, 'en'));
    if (st.auto && tok === readTok) st.timer = setTimeout(() => { if (st.auto && tok === readTok) { page++; ctx.render(); } }, 900);
  }

  // the question after the story: a bonus star for the right picture, a gentle "try again" otherwise
  function askStory() {
    const q = STORY_Q[storyId];
    if (q) speakPair(fill(q.ar, 'ar'), fill(q.en, 'en'));
  }
  function answerStory(i, t) {
    const q = STORY_Q[storyId];
    if (!q || st.qok) return;
    if (i === 0) {
      st.qok = true; readTok++;
      sfx.good(); addStar(); confetti(20); track.answer('story', true);
      ctx.render();
      speakPair(`${g('أحسنتِ', 'أحسنتَ')}! ${fill(q.o[0][1], 'ar')}`, `Well done! ${fill(q.o[0][2], 'en')}`);
      return;
    }
    if (!st.qwrong?.length) track.answer('story', false);
    st.qwrong = [...(st.qwrong || []), i];
    t.classList.add('dim'); sfx.oops(); buzz(40);
    speakPair(g('حاولي مرة أخرى', 'حاول مرة أخرى'), 'Try again!');
  }

  // ================= QUIZ GAMES (count, sounds, shadow, math) =================
  const quizTitle = { count: ['Count it!', 'كم عددها؟'], sounds: ['Who says?', 'من يقول؟'], shadow: ['Shadows', 'لمن هذا الظل؟'], math: ['Math stars', 'نجوم الحساب'] };
  function quizScreen(kind) {
    const [en, ar] = quizTitle[kind];
    return `${topbar(label(en, ar), 'learn')}
      <div class="ask" data-x="ask"><span class="ear">🔊</span><span id="askText"></span></div>
      <section class="qstage ${kind}" id="qstage"></section>
      <section class="choices n3" id="qopts"></section>`;
  }
  const items = (ids) => LEARN_TOPICS.filter((t) => ids.includes(t.id)).flatMap((t) => t.items).filter((it) => it.e && [...it.e].length <= 2 && !it.e.includes(' '));
  function round(kind) {
    st.kind = kind; st.tries = 0; st.done = false;
    const big = P().age === 'big';
    st.lvl = st.lvl || 0;
    let stage = '', opts = [], answer, askAr, askEn;
    if (kind === 'count') {
      const max = big ? 12 : st.lvl < 3 ? 3 : 5;
      const n = 1 + Math.floor(Math.random() * max);
      const it = pick(items(['animals', 'fruits', 'veggies', 'sea', 'bugs']));
      stage = `<div class="cgrid">${Array.from({ length: n }, (_, k) => `<button class="citem pop-in" style="animation-delay:${k * 0.06}s" data-xcount="${k}">${it.e}</button>`).join('')}</div>`;
      const set = new Set([n]);
      while (set.size < 3) { const c = n + pick([-2, -1, 1, 2, 3]); if (c >= 1) set.add(c); }
      opts = shuffle([...set]); answer = opts.indexOf(n);
      st.optHtml = (o) => `<span class="qnum">${P().lang === 'ar' ? AR_DIGITS(o) : o}</span>`;
      askAr = `${g('عُدّي', 'عُدّ')} معي! كم عددها؟`; askEn = "How many? Let's count together!";
      st.counted = 0; st.countItem = it;
    }
    if (kind === 'sounds') {
      // v5.5: real recorded sounds when we have them (a real cow, a real fire-truck siren)
      const real = items(['animals', 'vehicles', 'bugs', 'sea']).filter((x) => soundFor(x.e));
      const said = items(['animals', 'vehicles', 'bugs']).filter((x) => x.sAr && x.sEn);
      const n = big || st.lvl > 3 ? 4 : 3;
      // the answer always has a real sound when there is one; the other choices can be any animal or vehicle
      const target = pick(real.length ? real : said);
      const others = shuffle([...new Map([...real, ...said].filter((x) => x.e !== target.e).map((x) => [x.e, x])).values()]).slice(0, n - 1);
      const chosen = shuffle([target, ...others]);
      opts = chosen; answer = chosen.indexOf(target);
      st.snd = soundFor(target.e);
      stage = st.snd ? '<button class="sbubble pop-in sreal" data-x="ask">🔊🎵</button>'
        : `<div class="sbubble pop-in">💬 <b ${wantAr() ? 'lang="ar"' : ''}>${esc(wantAr() ? target.sAr : target.sEn)}</b></div>`;
      st.optHtml = (o) => `<span class="emoji-face">${o.e}</span>`;
      askAr = st.snd ? 'من يصدر هذا الصوت؟' : `من يقول: ${target.sAr}؟`; askEn = st.snd ? 'Who makes this sound?' : `Who says ${target.sEn}`;
    }
    if (kind === 'shadow') {
      const pool = items(['animals', 'fruits', 'vehicles', 'sea', 'bugs', 'things']);
      const n = big || st.lvl > 3 ? 4 : 3;
      const chosen = shuffle(pool).slice(0, n);
      const target = pick(chosen);
      opts = chosen; answer = chosen.indexOf(target);
      stage = `<div class="shadowbox pop-in"><span class="shadow">${target.e}</span></div>`;
      st.optHtml = (o) => `<span class="emoji-face">${o.e}</span>`;
      askAr = 'لمن هذا الظل؟'; askEn = 'Whose shadow is this?';
      st.target = target;
    }
    if (kind === 'math') {
      const L = st.lvl;
      const lim = L < 4 ? 5 : L < 8 ? 10 : 20;
      const sub = L >= 3 && Math.random() < 0.5;
      let a = 1 + Math.floor(Math.random() * lim), b = 1 + Math.floor(Math.random() * lim);
      if (sub && b > a) [a, b] = [b, a];
      if (!sub && a + b > 20) b = Math.max(1, 20 - a);
      const res = sub ? a - b : a + b;
      const e = pick(['🍎', '⭐', '🐟', '🍓', '🎈', '🐥']);
      const show = (n, cls = '') => `<span class="mgroup ${cls}">${e.repeat(n)}</span>`;
      const d = (n) => (P().lang === 'ar' ? AR_DIGITS(n) : n);
      stage = `<div class="mathq pop-in"><b>${d(a)} ${sub ? '−' : '+'} ${d(b)} = ?</b>${a <= 10 && b <= 10 ? `<div class="mvis">${show(a)}<span>${sub ? '−' : '+'}</span>${show(b, sub ? 'gone' : '')}</div>` : ''}</div>`;
      const set = new Set([res]);
      while (set.size < 3) { const c = res + pick([-2, -1, 1, 2]); if (c >= 0) set.add(c); }
      opts = shuffle([...set]); answer = opts.indexOf(res);
      st.optHtml = (o) => `<span class="qnum">${d(o)}</span>`;
      askAr = `${a} ${sub ? 'ناقص' : 'زائد'} ${b} يساوي كم؟`; askEn = `${a} ${sub ? 'minus' : 'plus'} ${b} equals?`;
      // spoken in small pieces so every piece has a recording: "5، زائد 3، يساوي كم؟"
      st.spAr = `${a}، ${sub ? 'ناقص' : 'زائد'} ${b}، يساوي كم؟`; st.spEn = `${a}, ${sub ? 'minus' : 'plus'} ${b}, equals?`;
    } else { st.spAr = st.spEn = null; }
    st.opts = opts; st.answer = answer; st.askAr = askAr; st.askEn = askEn;
    document.getElementById('qstage').innerHTML = stage;
    const box = document.getElementById('qopts');
    box.className = 'choices n' + opts.length;
    box.innerHTML = opts.map((o, k) => `<button class="choice pop-in" style="animation-delay:${k * 0.08}s" data-xopt="${k}">${st.optHtml(o)}</button>`).join('');
    document.getElementById('askText').innerHTML = label(askEn, askAr);
    ask();
  }
  function ask() {
    if (!st.kind) return;
    if (st.kind === 'sounds') { // the question, then the real sound
      const snd = st.snd;
      Promise.resolve(speakPair(st.askAr, st.askEn)).then(() => { if (snd && st.snd === snd && !st.done) playSound(snd); });
      return;
    }
    speakPair(st.spAr || st.askAr, st.spEn || st.askEn);
  }
  function choose(k, btn) {
    if (st.done) return;
    if (k === st.answer) {
      st.done = true;
      btn.classList.add('right');
      if (st.kind === 'shadow') document.querySelector('.shadow')?.classList.add('lit');
      if (!st.tries) track.answer(st.kind, true);
      gameRight(st.kind);
      sfx.win(); confetti(); addStar(); buzz(20);
      const [ar, en] = praise();
      const o = st.opts[k];
      const extraAr = st.kind === 'count' || st.kind === 'math' ? String(o) : o.ar || '';
      const extraEn = st.kind === 'count' || st.kind === 'math' ? String(o) : o.en || '';
      speakPair(`${extraAr}! ${ar} يا ${kid()}!`, `${extraEn}! ${en}, ${nameEn()}!`);
      st.lvl++;
      const kind = st.kind;
      st.timer = setTimeout(() => { if (st.kind === kind) round(kind); }, 2600);
    } else {
      if (!st.tries) track.answer(st.kind, false);
      st.tries++;
      btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      sfx.oops(); buzz(60);
      speakPair(g('حاولي مرة أخرى', 'حاول مرة أخرى'), 'Try again!');
      // 2–4 get the answer shown after one miss, older children after two
      if (st.tries >= (tier() === 'tiny' ? 1 : 2)) document.querySelectorAll('#qopts .choice')[st.answer]?.classList.add('hint');
    }
  }
  function countTap(k, btn) {
    if (btn.classList.contains('counted')) return;
    st.counted++;
    btn.classList.add('counted');
    btn.dataset.n = P().lang === 'ar' ? AR_DIGITS(st.counted) : st.counted;
    sfx.pop();
    const n = st.counted;
    const AR = ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر'];
    const EN = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    if (P().lang === 'en') say([[EN[n - 1], 'en']]); else say([[AR[n - 1], 'ar']]);
  }

  // ================= events =================
  function onClick(t, d) {
    // draw
    if (d.xcolor) { drawing.color = d.xcolor; drawing.mode = 'pen'; ctx.render(); sfx.tap(); return true; }
    if (d.xsize) { drawing.size = Number(d.xsize); if (drawing.mode === 'stamp' || drawing.mode === 'erase') { /* keep */ } ctx.render(); sfx.tap(); return true; }
    if (d.xmode) { drawing.mode = drawing.mode === d.xmode ? 'pen' : d.xmode; ctx.render(); sfx.tap(); return true; }
    if (d.xstamp) { drawing.stamp = d.xstamp; drawing.mode = 'stamp'; ctx.render(); sfx.tap(); return true; }
    if (d.xtpl) { drawing.tpl = (drawing.tpl + 1) % templates().length; drawing.img = null; drawing.hist = []; ctx.render(); sfx.flip(); sayTemplate(); return true; }
    if (d.xclear) { if (drawing.img) drawing.hist = [...(drawing.hist || []), drawing.img].slice(-15); drawing.img = null; ctx.render(); sfx.flip(); return true; }
    if (d.xundo) { if (drawing.hist?.length) { drawing.img = drawing.hist.pop(); ctx.render(); sfx.flip(); } return true; }
    // my drawings
    if (d.xpic !== undefined) { showPic(Number(d.xpic)); sfx.tap(); return true; }
    if (d.xpicx) { document.querySelector('.gview')?.remove(); return true; }
    if (d.xpicdl !== undefined) {
      const a = document.createElement('a');
      a.href = st.urls[Number(d.xpicdl)]; a.download = `${P().name || 'my'}-drawing.jpg`;
      document.body.appendChild(a); a.click(); a.remove(); sfx.tap(); return true;
    }
    if (d.xpicdel !== undefined) {
      if (!t.classList.contains('sure')) { t.classList.add('sure'); t.textContent = '✔?'; sfx.tap(); return true; } // a second tap deletes
      removePic(st.pics[Number(d.xpicdel)].id).then(() => { document.querySelector('.gview')?.remove(); galleryAfter(); });
      sfx.flip(); return true;
    }
    if (d.xsave) { saveDrawing(); return true; }
    // music
    if (d.xnote !== undefined) { tapBar(Number(d.xnote)); return true; }
    if (d.xsong) { playSong(d.xsong, d.xhow); return true; }
    if (d.xdrum) { drum(d.xdrum); t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); buzz(15); return true; }
    // stories
    if (d.xstory) { storyId = d.xstory; page = 0; st.auto = false; st.rewarded = false; go('story'); return true; }
    if (d.xpage !== undefined) { stopVoice(); page = Number(d.xpage); if (page === 0) Object.assign(st, { rewarded: false, qok: false, qorder: null, qwrong: null }); ctx.render(); sfx.flip(); return true; }
    if (d.xq !== undefined) { answerStory(Number(d.xq), t); return true; }
    if (d.x === 'sq-ask') { askStory(); return true; }
    if (d.x === 'auto') { st.auto = !st.auto; ctx.render(); if (!st.auto) stopVoice(); return true; }
    if (d.x === 'readpage') { readPage(); return true; }
    // quiz
    if (d.xopt !== undefined) { choose(Number(d.xopt), t); return true; }
    if (d.xcount !== undefined) { countTap(Number(d.xcount), t); return true; }
    if (d.x === 'ask') { ask(); return true; }
    return false;
  }

  return {
    screens: {
      draw, music, stories, story, gallery,
      count: () => quizScreen('count'), sounds: () => quizScreen('sounds'), shadow: () => quizScreen('shadow'), math: () => quizScreen('math'),
    },
    after: {
      draw: drawAfter, gallery: galleryAfter,
      story: () => setTimeout(readPage, 250),
      music: () => { if (st.song && st.along) glowNext(); },
      count: () => round('count'), sounds: () => round('sounds'), shadow: () => round('shadow'), math: () => round('math'),
    },
    onClick, stop,
    keepOn: (scr) => ['music', 'story', 'draw'].includes(scr), // screens that re-render themselves without a full stop
  };
}
