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
