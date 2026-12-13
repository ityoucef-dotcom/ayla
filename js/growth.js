// Growth: what each child did, day by day, and what it adds up to — the weekly report for parents, badges for real
// mastery, a garden that grows one plant per finished lesson, a gentle "days this week" instead of a streak that resets,
// a short daily plan with a natural end, and spaced review of the words a child got wrong.
// Everything stays on the device, inside the child's profile (profile.grow, profile.dict.*.review).

const KEEP_DAYS = 62;
export const SECTION_NAMES = {
  videos: ['Videos', 'فيديو', '#ff6b6b'],
  learn: ['Learn', 'تعلّم', '#ff9f43'],
  games: ['Games', 'ألعاب', '#54a0ff'],
  write: ['Listen & Write', 'استمع واكتب', '#4b7bec'],
  islam: ['Islam', 'إسلامي', '#10ac84'],
  stories: ['Stories', 'حكايات', '#8854d0'],
  create: ['Draw & music', 'رسم وموسيقى', '#ee5a8f'],
  study: ['Study', 'ادرس', '#2d98da'],
};
// which screen belongs to which part of the app (for "time by section")
export function sectionOf(screen) {
  if (['videos'].includes(screen)) return 'videos';
  if (['learn', 'card', 'arabic', 'lfirst', 'lsound', 'lbuild'].includes(screen)) return 'learn';
  if (['play', 'find', 'bubbles', 'pairs', 'count', 'sounds', 'shadow', 'math', 'sort', 'odd', 'btap', 'bpeek', 'bcolor', 'baby', 'feed', 'fish', 'catch', 'puzzle', 'garden', 'trace'].includes(screen)) return 'games';
  if (['dmap', 'dlesson', 'dplay', 'dresult'].includes(screen)) return 'write';
  if (['islam', 'tasbih', 'prophets', 'pillars', 'names', 'months', 'wudu', 'salah', 'iquiz'].includes(screen)) return 'islam';
  if (['stories', 'story'].includes(screen)) return 'stories';
  if (['draw', 'music', 'gallery'].includes(screen)) return 'create';
  if (['study', 'sread', 'spass', 'squiz', 'sseerah', 'schap'].includes(screen)) return 'study';
  return null;
}
const LEARNING = ['learn', 'games', 'write', 'islam', 'stories', 'study']; // everything but videos and free drawing/music

export const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA');
export function addDays(n, from = new Date()) { const d = new Date(from); d.setDate(d.getDate() + n); return dayKey(d); }

export function grow(p) {
  p.grow ||= {};
  const g = p.grow;
  g.days ||= {}; g.skills ||= {}; g.kinds ||= {}; g.seen ||= {}; g.duas ||= []; g.lessons ||= 0; g.badges ||= [];
  return g;
}
function day(p, k = dayKey()) {
  const g = grow(p);
  if (!g.days[k]) {
    g.days[k] = { m: {}, s: 0, l: 0, q: 0, ok: 0, done: [] };
    const keys = Object.keys(g.days).sort();
    while (keys.length > KEEP_DAYS) delete g.days[keys.shift()];
  }
  return g.days[k];
}

// ---------- recording ----------
export function tick(p, section, secs) { if (section) { const d = day(p); d.m[section] = (d.m[section] || 0) + secs; } }
export function star(p) { day(p).s++; }
export function answer(p, skill, ok) {
  const g = grow(p);
  const s = (g.skills[skill] ||= [0, 0]);
  s[1]++; if (ok) s[0]++;
  const d = day(p); d.q++; if (ok) d.ok++;
}
// a finished lesson: plants a flower, ticks the daily plan; returns the badges earned by it (if any)
export function lesson(p, kind) {
  const g = grow(p);
  g.lessons++;
  g.kinds[kind] = (g.kinds[kind] || 0) + 1;
  const d = day(p); d.l++;
  if (!d.done.includes(kind)) d.done.push(kind);
  return newBadges(p);
}
export function seenCard(p, topic, i, total) {
  const g = grow(p);
  const s = (g.seen[topic] ||= []);
  if (s.includes(i)) return [];
  s.push(i);
  return s.length === total ? lesson(p, 'learn') : [];
}
export function heardDua(p, k) {
  const g = grow(p);
  if (!g.duas.includes(k)) g.duas.push(k);
  const d = day(p);
  if (!d.done.includes('dua')) { d.done.push('dua'); return newBadges(p); }
  return [];
}

// ---------- gentle streak: how many of the last 7 days had some learning ----------
export function weekDays(p) {
  const g = grow(p);
  let n = 0;
  for (let k = 0; k < 7; k++) {
    const d = g.days[addDays(-k)];
    if (d && (d.l > 0 || d.q > 0 || Object.entries(d.m).some(([sec, s]) => LEARNING.includes(sec) && s >= 60))) n++;
  }
  return n;
}
export function weekDots(p) {
  const g = grow(p);
  return Array.from({ length: 7 }, (_, k) => {
    const d = g.days[addDays(k - 6)];
    return !!(d && (d.l > 0 || d.q > 0 || Object.entries(d.m).some(([sec, s]) => LEARNING.includes(sec) && s >= 60)));
  });
}

// ---------- garden: one plant per finished lesson, a tree every 10 ----------
const FLOWERS = ['🌷', '🌼', '🌻', '🌸', '🌹', '🌺', '🪻', '🌱'];
export function plants(p) {
  const n = grow(p).lessons;
  return Array.from({ length: n }, (_, k) => ((k + 1) % 10 === 0 ? ((k + 1) % 30 === 0 ? '🌴' : '🌳') : FLOWERS[k % FLOWERS.length]));
}

// ---------- badges: for things learned, never for time spent ----------
const okSum = (p, prefix) => Object.entries(grow(p).skills).filter(([k]) => k.startsWith(prefix)).reduce((s, [, v]) => s + v[0], 0);
const topicsDone = (p, topics) => Object.entries(grow(p).seen).filter(([id, s]) => s.length >= (topics[id] || Infinity)).length;
const levelsWith2 = (p) => ['ar', 'en'].reduce((n, l) => n + Object.values({ ...(p.dict?.[l]?.best || {}), ...(p.dict?.[l]?.bestC || {}) }).filter((x) => x >= 2).length, 0);
let TOPIC_SIZES = {};
export function setTopicSizes(t) { TOPIC_SIZES = t; }
export const BADGES = [
  { id: 'star1', e: '⭐', en: 'First star', ar: 'أول نجمة', test: (p) => p.stars >= 1 },
  { id: 'star50', e: '🌟', en: '50 stars', ar: '٥٠ نجمة', test: (p) => p.stars >= 50 },
  { id: 'star200', e: '💫', en: '200 stars', ar: '٢٠٠ نجمة', test: (p) => p.stars >= 200 },
  { id: 'week5', e: '📅', en: 'Learned on 5 days in a week', ar: 'تعلّم ٥ أيام في أسبوع', test: (p) => weekDays(p) >= 5 },
  { id: 'explorer', e: '🧭', en: 'Saw every card of 5 topics', ar: 'كل بطاقات ٥ مواضيع', test: (p) => topicsDone(p, TOPIC_SIZES) >= 5 },
  { id: 'scholar', e: '🦉', en: 'Saw every card of 15 topics', ar: 'كل بطاقات ١٥ موضوعًا', test: (p) => topicsDone(p, TOPIC_SIZES) >= 15 },
  { id: 'finder', e: '🔎', en: '20 right in Find it', ar: '٢٠ إجابة صحيحة في أين هو', test: (p) => okSum(p, 'find:') >= 20 },
  { id: 'counter', e: '🔢', en: '20 right in Count', ar: '٢٠ إجابة صحيحة في العدّ', test: (p) => okSum(p, 'count') >= 20 },
  { id: 'math', e: '➕', en: '30 right in Math', ar: '٣٠ إجابة صحيحة في الحساب', test: (p) => okSum(p, 'math') >= 30 },
  { id: 'duas', e: '🤲', en: 'Heard all 12 duas', ar: 'استمع إلى كل الأدعية', test: (p) => grow(p).duas.length >= 12 },
  { id: 'writer', e: '✍️', en: '50 words written', ar: '٥٠ كلمة مكتوبة', test: (p) => (p.dict?.words || 0) >= 50 },
  { id: 'speller', e: '🏅', en: '5 spelling levels with 2 stars', ar: '٥ مستويات إملاء بنجمتين', test: (p) => levelsWith2(p) >= 5 },
  { id: 'fixer', e: '🔁', en: '10 words fixed in review', ar: 'صحّح ١٠ كلمات في المراجعة', test: (p) => okSum(p, 'review:') >= 10 },
  { id: 'stories', e: '📚', en: 'Finished 5 stories', ar: 'أنهى ٥ حكايات', test: (p) => (grow(p).kinds.story || 0) >= 5 },
  { id: 'reader', e: '📖', en: 'Read 3 passages', ar: 'قرأ ٣ نصوص', test: (p) => (grow(p).kinds.read || 0) >= 3 },
  { id: 'fractions', e: '🍕', en: '20 right in Fractions', ar: '٢٠ إجابة صحيحة في الكسور', test: (p) => okSum(p, 'frac') >= 20 },
  { id: 'grammar', e: '🧩', en: '20 right in Grammar', ar: '٢٠ إجابة صحيحة في القواعد', test: (p) => okSum(p, 'gram:') >= 20 },
  { id: 'seerah', e: '🕋', en: 'Finished 3 seerah chapters', ar: 'أنهى ٣ فصول من السيرة', test: (p) => (grow(p).kinds.seerah || 0) >= 3 },
  { id: 'musician', e: '🎹', en: 'Played 3 songs', ar: 'عزف ٣ أغاني', test: (p) => (grow(p).kinds.music || 0) >= 3 },
  { id: 'gardener', e: '🌳', en: '30 lessons – a big garden', ar: '٣٠ درسًا – حديقة كبيرة', test: (p) => grow(p).lessons >= 30 },
];
export function newBadges(p) {
  const g = grow(p);
  const fresh = BADGES.filter((b) => !g.badges.includes(b.id) && b.test(p));
  fresh.forEach((b) => g.badges.push(b.id));
  return fresh;
}

// ---------- daily plan (5–12): three small things, then a natural end ----------
const PLAN_ITEMS = {
  story: { e: '📖', en: 'A story', ar: 'حكاية', go: 'stories' },
  learn: { e: '🦁', en: 'Learn or play a game', ar: 'تعلّم أو العب', go: 'learn', also: ['game'] },
  dua: { e: '🤲', en: 'A dua', ar: 'دعاء', go: 'islam' },
  write: { e: '✍️', en: 'Listen & Write', ar: 'استمع واكتب', go: 'dmap', also: ['review'] },
  read: { e: '📰', en: 'Read a passage', ar: 'اقرأ نصًّا', go: 'sread' },
  study: { e: '🎓', en: 'Grammar, fractions or seerah', ar: 'قواعد أو كسور أو سيرة', go: 'study', also: ['gram', 'frac', 'seerah'] },
};
export function plan(p, tier) {
  if (tier === 'tiny') return [];
  const ids = tier === 'junior' ? ['read', 'write', 'study'] : p.age === 'big' ? ['story', 'write', 'dua'] : ['story', 'learn', 'dua'];
  const done = day(p).done;
  return ids.map((id) => ({ id, ...PLAN_ITEMS[id], done: [id, ...(PLAN_ITEMS[id].also || [])].some((k) => done.includes(k)) }));
}

// ---------- spaced review: a word spelled wrong comes back after 1, 3 and 7 days ----------
const STEPS = [1, 3, 7];
export function reviewMiss(p, lang, word) {
  const r = (p.dict[lang].review ||= {});
  r[word] = { step: 0, due: addDays(STEPS[0]) };
}
export function reviewHit(p, lang, word) {
  const r = p.dict[lang].review || {};
  const it = r[word];
  if (!it || it.due > dayKey()) return;
  it.step++;
  if (it.step >= STEPS.length) delete r[word];
  else it.due = addDays(STEPS[it.step]);
}
export function dueReviews(p, lang) {
  const r = p.dict?.[lang]?.review || {};
  const t = dayKey();
  return Object.keys(r).filter((w) => r[w].due <= t);
}

// ---------- weekly report for parents ----------
export function report(p) {
  const g = grow(p);
  const days = Array.from({ length: 7 }, (_, k) => {
    const key = addDays(k - 6);
    const d = g.days[key] || { m: {}, s: 0, l: 0, q: 0, ok: 0 };
    const total = Object.values(d.m).reduce((a, b) => a + b, 0);
    return { key, d, total };
  });
  const sec = {};
  days.forEach(({ d }) => Object.entries(d.m).forEach(([k, v]) => { sec[k] = (sec[k] || 0) + v; }));
  const total = Object.values(sec).reduce((a, b) => a + b, 0);
  const learning = LEARNING.reduce((s, k) => s + (sec[k] || 0), 0);
  const q = days.reduce((s, x) => s + x.d.q, 0), ok = days.reduce((s, x) => s + x.d.ok, 0);
  const skills = Object.entries(g.skills).filter(([, [, n]]) => n >= 5).map(([k, [o, n]]) => [k, o / n, n]);
  return {
    days, sec, total, learning,
    stars: days.reduce((s, x) => s + x.d.s, 0),
    lessons: days.reduce((s, x) => s + x.d.l, 0),
    q, ok,
    strong: skills.filter(([, r]) => r >= 0.85).sort((a, b) => b[2] - a[2]).slice(0, 4),
    weak: skills.filter(([, r]) => r < 0.6).sort((a, b) => a[1] - b[1]).slice(0, 4),
  };
}
