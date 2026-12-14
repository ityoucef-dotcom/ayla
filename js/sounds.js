// Real recorded sounds (v5.5): animals, vehicles and a few game sounds, from Wikimedia Commons
// (free licences, see audio/sfx/CREDITS.md). Played on their own channel, so they never cut the voice.
// If a sound is missing (or the file cannot play) nothing breaks: the caller's fallback runs instead.

// picture → sound file key
export const SOUND_OF = {
  '🐱': 'cat', '🐶': 'dog', '🐄': 'cow', '🐑': 'sheep', '🐔': 'chicken', '🐓': 'rooster', '🦆': 'duck', '🐴': 'horse',
  '🦁': 'lion', '🐒': 'monkey', '🐦': 'bird', '🐸': 'frog', '🐝': 'bee', '🦉': 'owl', '🕊️': 'dove', '🐘': 'elephant',
  '🐪': 'camel', '🐐': 'goat', '🫏': 'donkey', '🐬': 'dolphin', '🦭': 'seal', '🦜': 'parrot', '🦅': 'eagle',
  '🚗': 'car', '🚕': 'car', '🚒': 'firetruck', '🚑': 'ambulance', '🚓': 'police', '🚂': 'train', '✈️': 'plane',
  '🚁': 'helicopter', '🚌': 'bus', '🚚': 'truck', '🚜': 'tractor', '🚀': 'rocket', '🚢': 'ship', '⛵': 'ship', '🚲': 'bicycle', '🏍️': 'motorbike',
};
let have = null; // Set of keys that exist (audio/sfx/index.json)
const ready = fetch(new URL('../audio/sfx/index.json', import.meta.url)).then((r) => (r.ok ? r.json() : [])).then((a) => { have = new Set(a); })
  .catch(() => { have = new Set(); });
const ch = typeof Audio !== 'undefined' ? new Audio() : null;
let vol = 1;
export function setSoundVolume(v) { vol = v; }
export const hasSound = (key) => !!(key && have?.has(key));
export const soundFor = (emoji) => (hasSound(SOUND_OF[emoji]) ? SOUND_OF[emoji] : null);

// play a sound by key; resolves true when it played to the end, false if it could not play
export async function playSound(key, { max = 4000 } = {}) {
  await ready;
  if (!ch || !vol || !hasSound(key)) return false;
  return new Promise((resolve) => {
    let done = false;
    const fin = (ok) => { if (!done) { done = true; clearTimeout(t); resolve(ok); } };
    const t = setTimeout(() => { ch.pause(); fin(true); }, max); // long recordings are cut short
    ch.onended = () => fin(true);
    ch.onerror = () => fin(false);
    ch.src = new URL(`../audio/sfx/${key}.mp3`, import.meta.url).href;
    ch.volume = Math.min(1, vol);
    const pr = ch.play();
    if (pr) pr.catch(() => fin(false));
  });
}
export function stopSound() { try { ch?.pause(); } catch { /* */ } }
