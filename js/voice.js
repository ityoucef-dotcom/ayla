// Talking + little sound effects. Uses the phone's own voices (works offline).
// In the Android app (Capacitor) the WebView has no speechSynthesis, so we use the native TextToSpeech plugin.

const native = () => window.Capacitor?.Plugins?.TextToSpeech;
let voices = [];
let token = 0;
let rate = 0.85;

export function initVoice() {
  if ('speechSynthesis' in window) {
    const loadV = () => { voices = speechSynthesis.getVoices() || []; };
    loadV();
    speechSynthesis.onvoiceschanged = loadV;
  }
}
export function setRate(r) { rate = r; }

function pickVoice(lang) {
  const prefs = lang === 'ar' ? ['ar-sa', 'ar-ae', 'ar-eg', 'ar'] : ['en-us', 'en-gb', 'en-au', 'en'];
  const norm = (v) => (v.lang || '').replace('_', '-').toLowerCase();
  for (const p of prefs) {
    const list = voices.filter((v) => norm(v).startsWith(p));
    if (list.length) {
      // prefer nicer voices when the system offers several
      return list.find((v) => /samantha|siri|google|natural|premium|enhanced|hoda|laila|maged|zariyah/i.test(v.name)) || list[0];
    }
  }
  return null;
}

export function hasVoice(lang) {
  if (native()) return true;
  return !!pickVoice(lang);
}

function sayOne(text, lang, my, r = rate) {
  return new Promise((resolve) => {
    if (my !== token || !text) return resolve();
    const tag = lang === 'ar' ? 'ar-SA' : 'en-US';
    const n = native();
    if (n) {
      n.speak({ text, lang: tag, rate: Math.min(1, r + 0.05), pitch: 1.15, volume: 1, category: 'playback' })
        .then(resolve, resolve);
      return;
    }
    if (!('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = tag;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = r;
    u.pitch = 1.15;
    let done = false;
    const fin = () => { if (!done) { done = true; resolve(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 1500 + text.length * 140); // some browsers never fire onend
    speechSynthesis.speak(u);
  });
}

// parts: [[text, 'ar'|'en'], ...] – spoken one after the other; a new call interrupts the old one
export async function say(parts, opts = {}) {
  stopVoice();
  const my = ++token;
  for (const [text, lang] of parts) {
    if (my !== token) return;
    await sayOne(text, lang, my, opts.rate ?? rate);
    await new Promise((r) => setTimeout(r, 160));
  }
}

export function stopVoice() {
  token++;
  try { native()?.stop(); } catch { /* ignore */ }
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch { /* ignore */ }
}

// ---------- sound effects (generated, no files) ----------
let ctx;
export function unlockAudio() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { /* no audio */ }
}
function tone(freq, start, dur, type = 'sine', vol = 0.18, slideTo) {
  if (!ctx) return;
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
