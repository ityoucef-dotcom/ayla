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

// ---------- age groups (v4.4) ----------
// Each child has a birth year (from "how old are you?"). From it comes:
//  - the age group that shapes the screens: tiny 2–4 (big pictures, no text, no score), early 5–7, junior 8–12;
//  - the content age used to pick videos and lessons: 'little' (2–5) or 'big' (6+).
// A parent can pin the age group by hand (tier other than 'auto').
export const TIERS = {
  tiny: { en: 'Tiny explorers', ar: 'المستكشف الصغير', years: '2–4', e: '🧸' },
  early: { en: 'Early readers', ar: 'القارئ الصغير', years: '5–7', e: '🎒' },
  junior: { en: 'Junior scholars', ar: 'العالِم الصغير', years: '8–12', e: '🎓' },
};
export const AGES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export const thisYear = () => new Date().getFullYear();
export function yearsOld(p) { return p?.birthYear ? Math.max(1, thisYear() - p.birthYear) : null; }
export function tierOf(p) {
  if (p?.tier && p.tier !== 'auto' && TIERS[p.tier]) return p.tier;
  const y = yearsOld(p);
  if (y == null) return p?.age === 'big' ? 'early' : 'tiny';
  return y <= 4 ? 'tiny' : y <= 7 ? 'early' : 'junior';
}
// under 2 (v5.4): the 2–4 group with a calmer home, the Baby corner, meant to be used with a grown-up
export function isBaby(p) { const y = yearsOld(p); return y != null && y < 2 && (!p.tier || p.tier === 'auto'); }
export const ageFromYears = (y) => (y <= 5 ? 'little' : 'big');
// how the child sees languages: lang = what is taught/spoken (ar | en | both), uiLang = the main one, which also sets the direction
export const LANG_MODES = { ar: ['ar', 'ar'], arEn: ['both', 'ar'], enAr: ['both', 'en'], en: ['en', 'en'] };
export const langModeOf = (p) => (p.lang === 'both' ? (p.uiLang === 'en' ? 'enAr' : 'arEn') : p.lang);

export const AVATARS = ['🐰', '🦁', '🐼', '🦊', '🐱', '🐻', '🦄', '🐸', '🐧', '🐯', '🐨', '🐵'];

export function newProfile(data = {}) {
  return {
    limitMin: LIMIT_FOR_AGE[data.age] ?? LIMIT_FOR_AGE.little, // minutes a day for this child, 0 = no limit
    id: 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: '', nameAr: '', avatar: '🐰', gender: 'girl', age: 'little', // little = 2–5, big = 6–10
    lang: 'both', uiLang: data.lang === 'en' ? 'en' : 'ar', rate: 0.85,
    birthYear: null,   // set from the age the parent picks
    tier: 'auto',      // 'auto' = from the age; or tiny / early / junior chosen by the parent
    digits: 'both',    // number cards: 'western' (1 2 3), 'arabic' (١ ٢ ٣) or 'both'
    last: null,        // the last section opened (for "Continue" on the 8–12 home)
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
  if (!p.uiLang) out.uiLang = out.lang === 'en' ? 'en' : 'ar';
  if (out.birthYear) out.age = ageFromYears(yearsOld(out));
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
