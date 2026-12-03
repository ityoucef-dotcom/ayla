// Saved (downloaded) videos & audio, kept on this device in IndexedDB so they play with no internet.
const DB = 'ayla-media', STORE = 'files';
let dbp;
function db() {
  if (dbp) return dbp;
  dbp = new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
  return dbp;
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const t = d.transaction(STORE, mode);
    const out = fn(t.objectStore(STORE));
    t.oncomplete = () => resolve(out?.result ?? out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('aborted'));
  });
}

let cache = []; // metadata only (no blobs) – kept in memory for fast rendering
export const savedList = () => cache;

export async function refresh() {
  try {
    const all = await tx('readonly', (s) => s.getAll());
    cache = (all || []).map(({ blob, ...meta }) => meta).sort((a, b) => b.added - a.added);
  } catch { cache = []; }
  return cache;
}

// small picture from the first second of a video, so the child sees what it is
function thumbOf(blob) {
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const url = URL.createObjectURL(blob);
    let done = false;
    const fin = (val) => { if (done) return; done = true; URL.revokeObjectURL(url); resolve(val); };
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    v.addEventListener('loadeddata', () => { try { v.currentTime = Math.min(1.5, (v.duration || 2) / 3); } catch { fin(''); } });
    v.addEventListener('seeked', () => {
      try {
        const c = document.createElement('canvas');
        c.width = 320; c.height = Math.round(320 * (v.videoHeight / v.videoWidth || 9 / 16));
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        fin(c.toDataURL('image/jpeg', 0.7));
      } catch { fin(''); }
    });
    v.addEventListener('error', () => fin(''));
    setTimeout(() => fin(''), 6000);
  });
}

export async function saveBlob(blob, meta) {
  const kind = (blob.type || '').startsWith('audio') || /\.(mp3|m4a|aac|wav|ogg)$/i.test(meta.name || '') ? 'audio' : 'video';
  const item = {
    id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    kind, local: true,
    t: meta.t || (meta.name || 'My video').replace(/\.[^.]+$/, ''),
    c: meta.c || 'songs', l: meta.l || 'ar', m: meta.m ?? true,
    size: blob.size, added: Date.now(),
    thumb: kind === 'video' ? await thumbOf(blob) : '',
  };
  await tx('readwrite', (s) => s.put({ ...item, blob }));
  await refresh();
  return item;
}

export async function saveFromUrl(url, meta) {
  const r = await fetch(url, { mode: 'cors' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const blob = await r.blob();
  if (!/^(video|audio)\//.test(blob.type) && !/\.(mp4|webm|mov|m4v|mp3|m4a|aac|wav|ogg)(\?|$)/i.test(url)) throw new Error('not a video/audio file');
  return saveBlob(blob, { name: decodeURIComponent(url.split('/').pop().split('?')[0]), ...meta });
}

export async function getUrl(id) {
  const rec = await tx('readonly', (s) => s.get(id));
  return rec?.blob ? URL.createObjectURL(rec.blob) : null;
}

export async function removeSaved(id) {
  await tx('readwrite', (s) => s.delete(id));
  await refresh();
}

export async function storageInfo() {
  try {
    const e = await navigator.storage?.estimate?.();
    const persisted = await navigator.storage?.persisted?.();
    return { used: e?.usage || 0, quota: e?.quota || 0, persisted: !!persisted };
  } catch { return { used: 0, quota: 0, persisted: false }; }
}
export async function askPersist() {
  try { return await navigator.storage?.persist?.(); } catch { return false; }
}

// "Make the app work offline": store every app file, font and video picture in the offline cache
export async function cacheEverything(urls, onProgress) {
  if (!('caches' in window)) throw new Error('This browser cannot store files for offline use.');
  const c = await caches.open('ayla-offline-pack');
  let n = 0, i = 0;
  const worker = async () => {
    while (i < urls.length) {
      const u = urls[i++];
      try {
        const sameOrigin = new URL(u, location.href).origin === location.origin;
        if (!(sameOrigin && u.includes('/audio/') && await c.match(u))) { // recordings already stored are skipped
          const res = await fetch(u, sameOrigin ? {} : { mode: 'no-cors' });
          await c.put(u, res);
        }
      } catch { /* skip one failure */ }
      onProgress?.(++n, urls.length);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return n;
}

export const fmtSize = (b) => (b > 1e9 ? (b / 1e9).toFixed(1) + ' GB' : b > 1e6 ? (b / 1e6).toFixed(0) + ' MB' : Math.max(1, Math.round(b / 1e3)) + ' KB');
