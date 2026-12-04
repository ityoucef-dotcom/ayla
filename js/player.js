// Locked video player.
// YouTube videos play underneath a shield, so a child cannot tap YouTube's logo, title, "more videos" or suggestions,
// and when a video ends the next one comes from OUR list. Saved (downloaded) videos/audio play from the device.
import { getUrl } from './media.js';

let api; // promise for window.YT
let yt = null;        // YouTube player
let media = null;     // <video>/<audio> for saved files
let objUrl = null;
let box = null;
let list = [], idx = 0, hooks = {};
let paused = false;
let startTimer;

function loadApi() {
  if (api) return api;
  api = new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { api = null; reject(new Error('offline')); };
    document.head.appendChild(s);
  });
  return api;
}

export const isPlayerOpen = () => !!box;

export function openPlayer(videos, start, h = {}) {
  list = videos; idx = start; hooks = h;
  box = document.createElement('div');
  box.className = 'player';
  box.innerHTML = `
    <div class="pframe"><div id="ytp"></div></div>
    <div class="shield" data-p="toggle"></div>
    <div class="pcover"><img alt=""><span class="paudio">🎵</span><button class="pbig" data-p="toggle" aria-label="Play">▶</button></div>
    <div class="pbar">
      <button class="pctl" data-p="close" aria-label="Close">✖</button>
      <span class="ptitle"></span>
      <button class="pctl" data-p="prev" aria-label="Previous">⏮</button>
      <button class="pctl big" data-p="toggle" aria-label="Pause">⏸</button>
      <button class="pctl" data-p="next" aria-label="Next">⏭</button>
    </div>
    <div class="pmsg"></div>`;
  document.body.appendChild(box);
  document.body.classList.add('playing');
  box.addEventListener('click', onClick);
  load(idx, true);
}

function teardown() {
  clearTimeout(startTimer);
  try { yt?.destroy(); } catch { /* */ }
  yt = null;
  if (media) { media.pause(); media.remove(); media = null; }
  if (objUrl) { URL.revokeObjectURL(objUrl); objUrl = null; }
  const f = box?.querySelector('.pframe');
  if (f) f.innerHTML = '<div id="ytp"></div>';
}

async function load(i, first = false) {
  idx = (i + list.length) % list.length;
  const v = list[idx];
  if (!box) return;
  box.querySelector('.ptitle').textContent = v.t || '';
  box.classList.toggle('is-audio', v.kind === 'audio');
  showCover(true, true);
  hooks.onStart?.(v);
  if (v.local) {
    teardown();
    objUrl = await getUrl(v.id);
    if (!box) return;
    if (!objUrl) { msg('😕'); setTimeout(next, 1200); return; }
    media = document.createElement(v.kind === 'audio' ? 'audio' : 'video');
    media.src = objUrl; media.playsInline = true; media.autoplay = true; media.className = 'localmedia';
    media.addEventListener('playing', () => { paused = false; showCover(v.kind === 'audio'); setToggleIcon(); });
    media.addEventListener('pause', () => { paused = true; showCover(true); setToggleIcon(); });
    media.addEventListener('ended', ended);
    media.addEventListener('error', () => { msg('😕'); setTimeout(next, 1200); });
    box.querySelector('.pframe').appendChild(media);
    media.play().catch(() => showCover(true));
    return;
  }
  if (yt?.loadVideoById && !first) { yt.loadVideoById(v.id); armStartCheck(); return; }
  teardown();
  try {
    const YT = await loadApi();
    if (!box) return;
    yt = new YT.Player('ytp', {
      host: 'https://www.youtube-nocookie.com',
      videoId: v.id,
      width: '100%', height: '100%',
      playerVars: {
        autoplay: 1, controls: 0, rel: 0, modestbranding: 1, playsinline: 1, fs: 0,
        disablekb: 1, iv_load_policy: 3, cc_load_policy: 0,
        origin: location.origin, widget_referrer: location.href,
      },
      events: {
        onReady: () => { try { yt.playVideo(); } catch { /* */ } armStartCheck(); },
        onStateChange: onState,
        onError: () => { msg('😕'); setTimeout(next, 1200); },
      },
    });
  } catch {
    msg('📶');
    // offline: jump to a saved video if the list has one
    const k = list.findIndex((x, n) => x.local && n !== idx);
    if (k >= 0) setTimeout(() => load(k), 1200);
  }
}

function armStartCheck() {
  // iOS may refuse autoplay with sound – then the child sees a big ▶ to tap
  clearTimeout(startTimer);
  startTimer = setTimeout(() => {
    try { if (yt && yt.getPlayerState() !== 1) showCover(true); } catch { /* */ }
  }, 2500);
}

function onState(e) {
  const YT = window.YT;
  if (e.data === YT.PlayerState.PLAYING) { paused = false; showCover(false); setToggleIcon(); }
  if (e.data === YT.PlayerState.PAUSED) { paused = true; showCover(true); setToggleIcon(); }
  if (e.data === YT.PlayerState.ENDED) ended();
}
function ended() {
  hooks.onEnded?.(list[idx]);
  if (hooks.shouldStop?.()) { closePlayer(); return; }
  // for the youngest, a video never rolls into the next one: they choose "again" or "go home"
  if (hooks.askAtEnd?.()) { showEndChoice(); return; }
  next();
}
function showEndChoice() {
  if (!box) return;
  box.querySelector('.pend')?.remove();
  const e = document.createElement('div');
  e.className = 'pend';
  e.innerHTML = `<button class="pendb again" data-p="again" aria-label="Again"><span>🔁</span></button>
    <button class="pendb home" data-p="close" aria-label="Home"><span>🏠</span></button>`;
  box.appendChild(e);
  hooks.onEndChoice?.();
}

function showCover(on, loading = false) {
  if (!box) return;
  const c = box.querySelector('.pcover');
  const v = list[idx];
  c.classList.toggle('on', on);
  c.classList.toggle('loading', loading);
  c.classList.toggle('playing-audio', v.kind === 'audio' && !paused && !loading);
  const img = c.querySelector('img');
  const src = v.local ? (v.thumb || '') : `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
  img.style.display = src ? '' : 'none';
  if (src) img.src = src;
}
function setToggleIcon() {
  const b = box?.querySelector('.pctl.big');
  if (b) b.textContent = paused ? '▶' : '⏸';
}
function msg(t) {
  const m = box?.querySelector('.pmsg');
  if (!m) return;
  m.textContent = t; m.classList.add('on');
  setTimeout(() => m.classList.remove('on'), 1500);
}
function next() { load(idx + 1); }

function onClick(e) {
  const b = e.target.closest('[data-p]');
  if (!b) return;
  const a = b.dataset.p;
  box.querySelector('.pend')?.remove();
  if (a === 'close') return closePlayer();
  if (a === 'again') return load(idx);
  if (a === 'next') return next();
  if (a === 'prev') return load(idx - 1);
  if (a === 'toggle') {
    if (media) { if (media.paused) media.play(); else media.pause(); return; }
    if (yt?.getPlayerState) {
      const st = yt.getPlayerState();
      if (st === 1 || st === 3) yt.pauseVideo(); else yt.playVideo();
    }
  }
}

export function closePlayer(silent = false) {
  teardown();
  box?.remove();
  box = null;
  document.body.classList.remove('playing');
  if (!silent) hooks.onClose?.();
}
