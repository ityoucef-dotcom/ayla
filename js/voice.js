// Talking + little sound effects. Uses the device's own voices (works offline).
// We always pick the most human-sounding voice the device has (Natural / Neural / Premium / Enhanced / Siri / Google
// network voices) and keep pitch and speed natural — a raised pitch is what makes a voice sound like a robot.
// Parents can choose another voice in the parent zone. In the Android app (Capacitor) the WebView has no
// speechSynthesis, so we use the native TextToSpeech plugin and pick its best voice the same way.

const native = () => window.Capacitor?.Plugins?.TextToSpeech;
let voices = [];
let nVoices = [];          // native (Android) voices
let token = 0;
let rate = 0.9;
let prefs = { ar: '', en: '' }; // chosen voice ids (voiceURI / name), per language
const listeners = new Set();

export function initVoice() {
  if ('speechSynthesis' in window) {
    const loadV = () => { const n0 = voices.length; voices = speechSynthesis.getVoices() || []; if (voices.length !== n0) listeners.forEach((f) => f()); };
    loadV();
    speechSynthesis.onvoiceschanged = loadV;
    setTimeout(loadV, 700); // iOS sometimes fills the list late and never fires the event
  }
  const n = native();
  if (n?.getSupportedVoices) {
    n.getSupportedVoices().then((r) => { nVoices = r?.voices || []; listeners.forEach((f) => f()); }).catch(() => {});
  }
}
export function onVoices(f) { listeners.add(f); }
export function setRate(r) { rate = r; }
export function setVoicePrefs(p) { prefs = { ar: '', en: '', ...(p || {}) }; }

const norm = (v) => (v.lang || '').replace('_', '-').toLowerCase();
const vid = (v) => v.voiceURI || v.name;
// novelty / very old voices that sound like robots
const BAD = /eloquence|espeak|compact|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|rocko|shelley|eddy|flo\b|reed|sandy|fred|junior|ralph|kathy/i;
function score(v) {
  const n = `${v.name} ${v.voiceURI || ''}`;
  let s = 0;
  if (/natural|neural/i.test(n)) s += 100;   // Edge / Windows natural voices: very human
  if (/premium/i.test(n)) s += 90;            // iPhone premium voices
  if (/enhanced/i.test(n)) s += 80;           // iPhone enhanced voices
  if (/siri/i.test(n)) s += 70;
  if (/network/i.test(n)) s += 60;            // Android Google network voices
  if (/google/i.test(n)) s += 50;
  if (/online/i.test(n)) s += 40;
  if (BAD.test(n)) s -= 200;
  if (v.default) s += 2;
  return s;
}
function langOrder(lang) { return lang === 'ar' ? ['ar-sa', 'ar-ae', 'ar-eg', 'ar-xa', 'ar'] : ['en-us', 'en-gb', 'en-au', 'en-ca', 'en']; }
function ranked(list, lang) {
  const order = langOrder(lang);
  return list
    .map((v, i) => ({ v, i, li: order.findIndex((p) => norm(v).startsWith(p)) }))
    .filter((x) => x.li >= 0)
    .sort((a, b) => (score(b.v) - score(a.v)) || (a.li - b.li));
}
function pickVoice(lang) {
  const r = ranked(voices, lang);
  return (prefs[lang] && r.find((x) => vid(x.v) === prefs[lang])?.v) || r[0]?.v || null;
}
function pickNative(lang) {
  const r = ranked(nVoices, lang);
  const x = (prefs[lang] && r.find((y) => vid(y.v) === prefs[lang])) || r[0];
  return x ? x.i : undefined;
}

// for the parent zone: the voices this device has for a language, best first
export function listVoices(lang) {
  const list = native() ? nVoices : voices;
  const cur = native() ? nVoices[pickNative(lang)] : pickVoice(lang);
  return ranked(list, lang).slice(0, 8).map(({ v }) => ({
    id: vid(v), name: v.name.replace(/^Microsoft /, '').replace(/ - .*$/, ''), good: score(v) >= 40, on: cur ? vid(v) === vid(cur) : false,
  }));
}

export function hasVoice(lang) {
  if (native()) return !nVoices.length || pickNative(lang) !== undefined;
  return !!pickVoice(lang);
}
export function goodVoice(lang) {
  const v = native() ? nVoices[pickNative(lang)] : pickVoice(lang);
  return !!v && score(v) >= 40;
}

function sayOne(text, lang, my, r = rate) {
  return new Promise((resolve) => {
    if (my !== token || !text) return resolve();
    const tag = lang === 'ar' ? 'ar-SA' : 'en-US';
    const n = native();
    if (n) {
      const voice = pickNative(lang);
      n.speak({ text, lang: tag, rate: Math.min(1, r + 0.05), pitch: 1.0, volume: 1, category: 'playback', ...(voice !== undefined ? { voice } : {}) })
        .then(resolve, resolve);
      return;
    }
    if (!('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(lang);
    u.lang = v?.lang || tag;
    if (v) u.voice = v;
    u.rate = r;
    u.pitch = 1.0;
    let done = false;
    const fin = () => { if (!done) { done = true; resolve(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 1500 + text.length * 140); // some browsers never fire onend
    speechSynthesis.speak(u);
  });
}

// ---------- recorded human voice ----------
// Every sentence the app says is recorded once with a natural neural voice (tools/record.py) into audio/<key>.mp3.
// A sentence is split into small pieces at . ! ? ، : so "5! Great job, Ayla!" = "5!" + "Great job, Ayla!".
// If every piece has a recording we play them; otherwise the device voice reads the whole sentence.
export const normText = (t) => String(t).replace(/\s+/g, ' ').trim();
export function chunks(text) {
  return normText(text).split(/(?<=[!?؟.،,:;])\s+/).filter((c) => /[\p{L}\p{N}]/u.test(c));
}
function h32(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}
export function clipKey(text, lang, slow = false) {
  let t = normText(text);
  if (lang === 'en') t = t.toLowerCase();
  const s = `${lang}|${slow ? 1 : 0}|${t}`;
  return `${lang}${slow ? 's' : ''}_${h32(s, 2166136261)}${h32(s, 3166136261)}`;
}
// The child's name is only recorded for "Ayla". For any other name the sentence is played without the name
// ("Great job, Sara!" → "Great job!") so the child still hears the natural voice and never the robot voice.
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let names = [];
export function setNames(list) { names = [...new Set((list || []).filter((n) => n && n.trim().length > 1).map((n) => n.trim()))].sort((a, b) => b.length - a.length); }
export function stripName(text, lang, list = names) {
  let t = normText(text);
  for (const n of list) {
    const N = escRe(n);
    if (!new RegExp(N, 'u').test(t)) continue;
    t = lang === 'ar'
      ? t.replace(new RegExp(`\\s*يا\\s+${N}`, 'gu'), '').replace(new RegExp(`${N}\\s*[،,]?\\s*`, 'gu'), '')
      : t.replace(new RegExp(`\\s*,\\s*${N}\\b`, 'gu'), '').replace(new RegExp(`\\b${N}\\s*,?\\s*`, 'gu'), '');
  }
  t = t.replace(/\s+([!?؟.،,:;])/g, '$1').replace(/^[\s!?؟.،,:;]+/, '').replace(/\s+/g, ' ').trim();
  if (lang === 'en' && t) t = t[0].toUpperCase() + t.slice(1);
  return t;
}
let clips = null;            // Set of recorded keys (audio/index.json)
let mode = 'rec';            // 'rec' = recorded voice first, 'device' = always the device voice
export const missing = new Set(); // pieces that had no recording (for testing)
const clipsReady = fetch(new URL('../audio/index.json', import.meta.url)).then((r) => (r.ok ? r.json() : [])).then((a) => { clips = new Set(a); }).catch(() => { clips = new Set(); });
export function setVoiceMode(m) { mode = m === 'device' ? 'device' : 'rec'; }
export function hasRecordings() { return !!clips?.size; }

const player = typeof Audio !== 'undefined' ? new Audio() : null;
if (player) { player.preload = 'auto'; try { player.preservesPitch = true; } catch { /* old browser */ } }
function findClip(c, lang, slow) {
  let k = slow ? clipKey(c, lang, true) : null;
  if (k && clips.has(k)) return [k, 1];
  k = clipKey(c, lang);
  return clips.has(k) ? [k, slow ? 0.75 : 1] : null;
}
// A plan is a list of recorded clips. A piece with no recording is tried without the child's name; if it still
// has none, only that piece is read by the device voice (the rest stays natural). With no recording at all: null.
function recordedPlan(text, lang, slow) {
  if (mode !== 'rec' || !clips?.size) return null;
  const plan = [];
  let rec = 0;
  for (const c of chunks(text)) {
    let hit = findClip(c, lang, slow);
    if (!hit) {
      const bare = stripName(c, lang);
      if (bare !== normText(c)) {
        if (!/[\p{L}\p{N}]/u.test(bare)) continue; // the piece was only the name
        hit = findClip(bare, lang, slow);
      }
    }
    if (hit) { plan.push(hit); rec++; } else { missing.add(`${lang}|${normText(c)}`); plan.push([null, 1, c]); }
  }
  return rec ? plan : null;
}
function playClip(key, speed, my) {
  return new Promise((resolve) => {
    if (my !== token || !player) return resolve(false);
    let done = false;
    const fin = (ok) => { if (!done) { done = true; clearTimeout(t); resolve(ok); } };
    const t = setTimeout(() => fin(true), 30000);
    player.onended = () => fin(true);
    player.onerror = () => fin(false);
    player.src = new URL(`../audio/${key}.mp3`, import.meta.url).href;
    player.playbackRate = speed;
    try { player.preservesPitch = true; } catch { /* */ }
    const pr = player.play();
    if (pr) pr.catch(() => fin(false));
  });
}

// parts: [[text, 'ar'|'en'], ...] – spoken one after the other; a new call interrupts the old one
// opts.rate – speed (0.5 = slow dictation); opts.device – use the device voice (parent zone voice test)
export async function say(parts, opts = {}) {
  stopVoice();
  const my = ++token;
  const r = opts.rate ?? rate;
  const slow = r <= 0.6;
  if (!clips && !opts.device) await Promise.race([clipsReady, new Promise((res) => setTimeout(res, 3000))]);
  for (const [text, lang] of parts) {
    if (my !== token) return;
    const plan = opts.device ? null : recordedPlan(text, lang, slow);
    let ok = !!plan;
    if (plan) {
      const speed = slow ? 1 : Math.min(1.25, Math.max(0.75, r / 0.85));
      for (const [k, stretch, piece] of plan) {
        if (my !== token) return;
        if (!k) { await sayOne(piece, lang, my, r); continue; }
        ok = await playClip(k, speed * stretch, my);
        if (!ok) break;
      }
    }
    if (!ok && my === token) await sayOne(text, lang, my, r);
    await new Promise((res) => setTimeout(res, 160));
  }
}

export function stopVoice() {
  token++;
  try { if (player && !player.paused) player.pause(); } catch { /* ignore */ }
  try { native()?.stop(); } catch { /* ignore */ }
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch { /* ignore */ }
}

// iPhone only lets a page play sound after a tap: play a tiny silent sound on the first tap to unlock the player
let unlocked = false;
function unlockPlayer() {
  if (unlocked || !player) return;
  unlocked = true;
  try {
    const n = 800, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const w = (o, str) => [...str].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    player.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    const pr = player.play(); if (pr) pr.catch(() => { unlocked = false; });
  } catch { unlocked = false; }
}

// ---------- sound effects (generated, no files) ----------
let ctx;
export function unlockAudio() {
  unlockPlayer();
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { /* no audio */ }
}
let sfxVol = 1; // calm mode makes the game sounds softer
export function setSfxVolume(v) { sfxVol = v; }
function tone(freq, start, dur, type = 'sine', vol = 0.18, slideTo) {
  if (!ctx || !sfxVol) return; // sound effects switched off (a gain of 0 would also break the fade-out ramp)
  vol *= sfxVol;
  const t = ctx.currentTime + start;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  tap() { tone(660, 0, 0.09, 'triangle', 0.12); },
  pop() { tone(900, 0, 0.12, 'sine', 0.2, 300); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle', 0.16)); },
  oops() { tone(300, 0, 0.25, 'sine', 0.15, 180); },
  flip() { tone(500, 0, 0.08, 'square', 0.06, 700); },
  good() { tone(880, 0, 0.12, 'triangle', 0.14); tone(1320, 0.1, 0.18, 'triangle', 0.12); },
  key() { tone(520 + Math.random() * 200, 0, 0.05, 'triangle', 0.07); },
  sticker() { [784, 988, 1175, 1568, 1175, 1568].forEach((f, i) => tone(f, i * 0.09, 0.2, 'triangle', 0.14)); },
};

export function buzz(ms = 30) { try { navigator.vibrate?.(ms); } catch { /* */ } }

// the shared audio context (music section uses it for instruments)
export function audioCtx() { unlockAudio(); return ctx; }
