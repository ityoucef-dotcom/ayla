// 🚗 Car mode: listening only, for children in the back seat.
// A grown-up opens it (behind the parent gate) before driving. It plays "tracks" of recorded speech – stories,
// duas and dhikr, words, letters – through the phone's speaker, Bluetooth or CarPlay audio.
// The Media Session API puts the title on the lock screen / car display ("Now Playing") and lets the car's
// steering-wheel buttons play, pause and skip. The screen is kept awake while it plays (Wake Lock), because
// iPhone pauses web pages that are locked. Listening is not counted as screen time.
import { STORIES } from './stories-data.js';
import { DUAS, DHIKR, LEARN_TOPICS } from './data.js';

export function createCar(ctx) {
  const { P, esc, label, topbar, say, stopVoice, wantAr, wantEn, uiAr, kid, nameEn, g, sfx } = ctx;
  let ch = 'stories', idx = 0, part = 0, playing = false, tok = 0, lock = null;

  // one sentence in the child's languages, main language first
  const pair = (ar, en) => {
    const p = [];
    if (wantAr() && ar) p.push([ar, 'ar']);
    if (wantEn() && en) p.push([en, 'en']);
    if (!p.length) p.push(ar ? [ar, 'ar'] : [en, 'en']);
    return uiAr() ? p : p.reverse();
  };
  const fill = (t, lang) => t.replace(/\{n\}/g, lang === 'ar' ? kid() : nameEn()).replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, f, m) => g(f, m));
  const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

  const CHANNELS = {
    stories: { e: '📖', en: 'Stories', ar: 'حكايات', tracks: () => STORIES.map((s) => ({
      e: s.e, en: fill(s.en, 'en'), ar: fill(s.ar, 'ar'), parts: s.pages.flatMap((p) => pair(fill(p.ar, 'ar'), fill(p.en, 'en'))) })) },
    duas: { e: '🤲', en: 'Duas & dhikr', ar: 'أدعية وأذكار', tracks: () => [
      ...DUAS.map((d) => ({ e: d.e, en: d.t, ar: d.ar, parts: [[d.ar, 'ar'], ...(wantEn() ? [[d.en, 'en']] : []), [d.ar, 'ar']] })),
      { e: '✨', en: 'Lovely words', ar: 'كلمات جميلة', parts: DHIKR.flatMap((d) => [[d.ar, 'ar'], ...(wantEn() ? [[d.en, 'en']] : [])]) },
    ] },
    words: { e: '🦁', en: 'Words', ar: 'كلمات', tracks: () => LEARN_TOPICS
      .filter((t) => ['animals', 'fruits', 'vehicles', 'colors', 'numbers', 'body', 'family', 'sea', 'bugs', 'veggies', 'clothes', 'weather', 'jobs', 'feelings'].includes(t.id))
      .map((t) => ({ e: t.emoji, en: t.en, ar: t.ar, parts: t.items.flatMap((it) => pair(it.ar, it.en)) })) },
    letters: { e: '🔤', en: 'Letters', ar: 'الحروف', tracks: () => [
      ...(wantAr() ? chunk(LEARN_TOPICS.find((t) => t.id === 'arabic').items, 7).map((grp, i) => ({
        e: grp[0].letter, en: `Arabic letters ${i + 1}`, ar: `الحروف ${i + 1}`, parts: grp.map((it) => [it.ar, 'ar']) })) : []),
      ...(wantEn() ? chunk(LEARN_TOPICS.find((t) => t.id === 'abc').items, 7).map((grp, i) => ({
        e: grp[0].letter, en: `ABC ${i + 1}`, ar: `الحروف الإنجليزية ${i + 1}`, parts: grp.map((it) => [it.en, 'en']) })) : []),
    ] },
  };
  const tracks = () => CHANNELS[ch].tracks();
  const cur = () => tracks()[idx];

  // ---------- playing ----------
  async function run() {
    const my = ++tok;
    while (playing && my === tok) {
      const t = cur();
      if (!t) { if (!tracks().length) { pause(); return; } idx = 0; part = 0; continue; }
      if (part >= t.parts.length) { // next track; after the last one, start the channel again
        idx = (idx + 1) % tracks().length; part = 0; show(); meta();
        await new Promise((r) => setTimeout(r, 1200));
        continue;
      }
      await say([t.parts[part]]);
      if (my !== tok) return;
      part++;
      await new Promise((r) => setTimeout(r, 450));
    }
  }
  function play() {
    if (playing) return;
    playing = true; show(); meta(); awake(true);
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
    run();
  }
  function pause() {
    playing = false; tok++; stopVoice(); show(); awake(false);
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
  }
  function skip(n) {
    const len = tracks().length;
    // "previous" in the first seconds of a track goes back a track, later it starts the track again (like music apps)
    if (n < 0 && part > 1) part = 0; else { idx = (idx + n + len) % len; part = 0; }
    tok++; stopVoice(); show(); meta();
    if (playing) run();
  }
  function setChannel(c) {
    if (!CHANNELS[c]) return;
    ch = c; idx = 0; part = 0; tok++; stopVoice();
    ctx.render();
    meta();
    if (playing) run(); else play();
  }

  // ---------- the car display and steering wheel ----------
  function meta() {
    if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
    const t = cur(), c = CHANNELS[ch];
    const title = uiAr() ? t.ar : t.en;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: title.length > 60 ? `${title.slice(0, 57)}…` : title,
      artist: uiAr() ? 'عالم إيلا' : "Ayla's World",
      album: uiAr() ? c.ar : c.en,
      artwork: [{ src: new URL('./icons/icon-512.png', location.href).href, sizes: '512x512', type: 'image/png' }],
    });
  }
  function handlers(on) {
    if (!('mediaSession' in navigator)) return;
    const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, on ? f : null); } catch { /* not supported */ } };
    set('play', play); set('pause', pause);
    set('nexttrack', () => skip(1)); set('previoustrack', () => skip(-1));
    set('stop', pause);
  }
  async function awake(on) {
    try {
      if (on && !lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
      if (!on && lock) { await lock.release(); lock = null; }
    } catch { lock = null; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && playing) awake(true); });

  // update only the parts that change (title, number, play button) – no full re-render while driving
  function show() {
    const box = document.querySelector('.car');
    if (!box) return;
    const t = cur(), n = tracks().length;
    box.querySelector('.cart-e').textContent = t.e;
    box.querySelector('.cart-t').innerHTML = label(t.en, t.ar);
    box.querySelector('.cart-n').textContent = `${idx + 1} / ${n}`;
    const pb = box.querySelector('[data-car="toggle"]');
    pb.textContent = playing ? '⏸' : '▶';
    pb.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    box.classList.toggle('on', playing);
  }

  function car() {
    const t = cur(), n = tracks().length;
    return `${topbar(label('Car', 'السيارة'))}
      <div class="car ${playing ? 'on' : ''}">
        <nav class="carch">${Object.entries(CHANNELS).filter(([, c]) => c.tracks().length).map(([id, c]) => `
          <button class="${id === ch ? 'on' : ''}" data-cch="${id}"><span>${c.e}</span>${label(c.en, c.ar, 'tiny')}</button>`).join('')}</nav>
        <div class="cart"><span class="cart-e">${esc(t.e)}</span><div class="cart-t">${label(t.en, t.ar)}</div><small class="cart-n" dir="ltr">${idx + 1} / ${n}</small></div>
        <div class="carbtns" dir="ltr">
          <button data-car="prev" aria-label="Previous">⏮</button>
          <button class="big" data-car="toggle" aria-label="${playing ? 'Pause' : 'Play'}">${playing ? '⏸' : '▶'}</button>
          <button data-car="next" aria-label="Next">⏭</button>
        </div>
        <p class="carnote"><span dir="ltr">🚗 For children in the back seat. Driver: start it before you drive – the car's ⏯ ⏭ buttons work too.</span>
          <span lang="ar" dir="rtl">للأطفال في المقعد الخلفي. على السائق تشغيله قبل القيادة.</span></p>
      </div>`;
  }

  function onClick(t, d) {
    if (d.cch) { sfx.tap(); setChannel(d.cch); return true; }
    if (d.car === 'toggle') { if (playing) pause(); else play(); return true; }
    if (d.car === 'next') { skip(1); return true; }
    if (d.car === 'prev') { skip(-1); return true; }
    return false;
  }

  return {
    screens: { car },
    after: { car: () => { handlers(true); meta(); show(); } },
    onClick,
    isPlaying: () => playing,
    stop() { if (playing || lock) pause(); handlers(false); }, // leaving Car mode: silence, screen may sleep again
  };
}
