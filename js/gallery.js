// My drawings: saved on this device only, in the browser's database (IndexedDB), not in localStorage,
// so pictures never crowd out the children's progress. Each child keeps their newest 30 drawings.
const DB = 'ayla-gallery', STORE = 'pics', KEEP = 30;
let dbp;
function db() {
  return dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' }).createIndex('kid', 'kid');
    r.onsuccess = () => res(r.result);
    r.onerror = () => { dbp = null; rej(r.error); };
  }));
}
const done = (tx) => new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = tx.onabort = () => rej(tx.error); });

export async function listPics(kid) {
  const d = await db();
  return new Promise((res, rej) => {
    const r = d.transaction(STORE).objectStore(STORE).index('kid').getAll(kid);
    r.onsuccess = () => res(r.result.sort((a, b) => b.at - a.at));
    r.onerror = () => rej(r.error);
  });
}
export async function addPic(kid, blob) {
  const d = await db();
  const tx = d.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).put({ id: `${kid}-${Date.now()}`, kid, at: Date.now(), blob });
  await done(tx);
  const all = await listPics(kid);
  if (all.length > KEEP) {
    const t2 = d.transaction(STORE, 'readwrite');
    all.slice(KEEP).forEach((p) => t2.objectStore(STORE).delete(p.id));
    await done(t2);
  }
}
export async function removePic(id) {
  const d = await db();
  const tx = d.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).delete(id);
  await done(tx);
}
export async function removeKidPics(kid) {
  for (const p of await listPics(kid)) await removePic(p.id);
}
