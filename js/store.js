// Everything Ayla's World remembers lives on this device only (localStorage). No accounts, no tracking.
// v2: several children (profiles), each with their own name, age group, language, stars and progress.
const KEY = 'ayla.state.v2';
const OLD_KEY = 'ayla.state.v1';

const GLOBAL_DEFAULTS = {
  profiles: [],
  current: null,
  musicFree: false,      // show only voice-only videos
  limitMin: 180,         // old shared limit; since v4.3 each child has their own (profile.limitMin) – kept only to move old devices over
  calm: false,           // calm mode: no confetti, no bouncing, softer sounds
  gate: { fails: 0, until: 0 }, // parent-gate wrong answers and lock-out time
  restLock: null,        // {id, date}: this child's time ran out today – switching to another child needs a grown-up
  bedtimeOn: false,
  bedFrom: '20:00',
  bedTo: '07:00',
  hidden: [],            // video ids the parent hid
  custom: [],            // videos the parent added {id,c,l,m,t}
  pin: '',               // optional parent PIN (else a math question)
};

// recommended daily screen time by age group (WHO / American Academy of Pediatrics: about 1 hour for ages 2–5)
export const LIMIT_FOR_AGE = { little: 60, big: 120 };

export const AVATARS = ['🐰', '🦁', '🐼', '🦊', '🐱', '🐻', '🦄', '🐸', '🐧', '🐯', '🐨', '🐵'];

export function newProfile(data = {}) {
  return {
    limitMin: LIMIT_FOR_AGE[data.age] ?? LIMIT_FOR_AGE.little, // minutes a day for this child, 0 = no limit
    id: 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: '', nameAr: '', avatar: '🐰', gender: 'girl', age: 'little', // little = 2–5, big = 6–10
    lang: 'both', rate: 0.85,
    stars: 0,
    usage: { date: today(), seconds: 0, bonus: 0 },
    log: [],
    streak: { last: '', count: 0 },
    dict: { lang: 'ar', words: 0, ar: { best: {}, mistakes: {} }, en: { best: {}, mistakes: {} } },
    created: Date.now(),
    ...data,
  };
}

export const today = () => new Date().toLocaleDateString('en-CA');

function fixProfile(p) {
  const base = newProfile();
  const out = { ...base, ...p };
  out.usage = { ...base.usage, ...(p.usage || {}) };
  if (out.usage.date !== today()) out.usage = { date: today(), seconds: 0, bonus: 0 };
  out.streak = { ...base.streak, ...(p.streak || {}) };
  const d = p.dict || {};
  out.dict = {
    ...base.dict, ...d,
    ar: { best: {}, mistakes: {}, ...(d.ar || {}) },
    en: { best: {}, mistakes: {}, ...(d.en || {}) },
  };
  return out;
}

export function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { s = null; }
  if (!s) {
    s = {};
    try { // migrate the first version (one child, settings at top level)
      const old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
      if (old && old.name) {
        s = { ...old };
        s.profiles = [newProfile({ name: old.name, nameAr: old.nameAr, lang: old.lang, rate: old.rate, stars: old.stars, log: old.log, usage: old.usage })];
        s.current = s.profiles[0].id;
      }
    } catch { /* ignore */ }
  }
  const state = { ...structuredClone(GLOBAL_DEFAULTS), ...s };
  // 2026-12: the daily limit became 3 hours (parents asked); move older devices to it once
  if (!state.limit3h) { if (state.limitMin) state.limitMin = 180; state.limit3h = true; }
  // v4.3: children who were here before keep the limit the parent chose for everyone; new children get the one for their age
  state.profiles = (state.profiles || []).map((p) => ('limitMin' in p ? p : { ...p, limitMin: state.limitMin ?? 180 })).map(fixProfile);
  state.gate = { fails: 0, until: 0, ...(state.gate || {}) };
  for (const k of ['name', 'nameAr', 'lang', 'rate', 'stars', 'log', 'usage']) delete state[k];
  if (!state.profiles.some((p) => p.id === state.current)) state.current = state.profiles[0]?.id || null;
  return state;
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode – app still works */ }
}

export function parseYouTubeId(text) {
  const s = String(text || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// seconds allowed today for one child (limit + bonus the parent granted), Infinity when there is no limit
export const fmtMin = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
export function allowedSeconds(state, p) {
  const lim = p?.limitMin ?? state.limitMin;
  if (!lim) return Infinity;
  return (lim + (p?.usage?.bonus || 0)) * 60;
}

export function inBedtime(state, now = new Date()) {
  if (!state.bedtimeOn) return false;
  const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const n = now.getHours() * 60 + now.getMinutes();
  const a = mins(state.bedFrom), b = mins(state.bedTo);
  return a <= b ? (n >= a && n < b) : (n >= a || n < b);
}

// call when a child finishes something today; returns the streak (days in a row)
export function touchStreak(p) {
  const t = today();
  if (p.streak.last === t) return p.streak.count;
  const y = new Date(); y.setDate(y.getDate() - 1);
  p.streak.count = p.streak.last === y.toLocaleDateString('en-CA') ? p.streak.count + 1 : 1;
  p.streak.last = t;
  return p.streak.count;
}
