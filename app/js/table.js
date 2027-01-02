// Reads the nutrition table on a pack, with the camera or from a photo, on the device. Nothing is sent anywhere.
// js/reader/ finds the writing in a picture and reads it, js/lib/label.js understands it. Here several looks at the same pack add up, until the numbers fit.
import { FIELDS, decide, whole } from './lib/label.js';

const pause = ms => new Promise(r => setTimeout(r, ms));
// The same table, looked at in different ways: what one misses, another finds
const WAYS = [{ side: 736 }, { side: 1280 }, { side: 736, clear: true }, { side: 960 }], known = r => FIELDS.filter(k => r?.v[k] != null), full = r => known(r).length > 5 && ['kcal', 'f', 'c', 'p'].every(k => r.v[k] != null);
// The reader needs WebAssembly with SIMD. Android has that since version 91 of its web engine, iPhones since iOS 16.4.
export const canRead = (() => { try { return typeof Worker === 'function' && WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (e) { return false; } })();

// ---------- The reader ----------
// It is about 4 MB, so it is only loaded when you scan a table. The installed app keeps it for offline use. Where the device has the cores and the memory
// for it, two of them work at the same time. A minute after the last look they go, because each takes up to 150 MB.
let team, going, photos = 0;                                          // photos: how many are being read. The camera waits for them
const readers = () => { clearTimeout(going); return team || (team = (async () => {
  const get = f => fetch(f).then(r => { if (!r.ok) throw new Error('no reader'); return r.arrayBuffer(); }), [wasm, bin] = await Promise.all([get(new URL('./reader/letters.wasm', import.meta.url)), get(new URL('./reader/letters.bin', import.meta.url))]), two = navigator.hardwareConcurrency > 5 && (navigator.deviceMemory || 8) > 4;
  const all = (await Promise.allSettled([two && one(wasm.slice(0), bin.slice(0)), one(wasm, bin)])).map(x => x.value).filter(Boolean); if (!all.length) throw new Error('no reader'); return all;
})().catch(e => { team = null; throw e; })); };
async function one(wasm, bin) {
  const w = new Worker(new URL('./reader/worker.js', import.meta.url), { type: 'module' }), jobs = new Map(); let n = 0, dead = false;
  const ask = (m, move) => new Promise((ok, no) => { if (dead) { no(new Error('The reader stopped')); return; } const id = ++n; jobs.set(id, [ok, no]); w.postMessage({ id, ...m }, move); }), end = () => { dead = true; w.terminate(); jobs.forEach(j => j[1](new Error('The reader stopped'))); jobs.clear(); };
  w.onmessage = e => { const { id, r, error } = e.data, job = jobs.get(id); jobs.delete(id); if (error) job?.[1](new Error(error)); else job?.[0](r); }; w.onerror = e => { e.preventDefault?.(); end(); team = null; };
  await ask({ wasm, bin }, [wasm, bin]); return { end, look: (image, way) => ask({ image: { width: image.width, height: image.height, data: image.data }, way }, [image.data.buffer]) };
}
const rest = () => { clearTimeout(going); going = setTimeout(() => { team?.then(l => l.forEach(r => r.end())).catch(() => {}); team = null; }, 60000); };

// ---------- With the camera ----------
// The part of the camera's picture you see. The video fills its box and is cut off at the sides or at the top.
function visible(video, c, x) {
  const W = video.videoWidth, H = video.videoHeight, k = Math.min(W / video.clientWidth, H / video.clientHeight) || 1, w = Math.min(W, video.clientWidth * k), h = Math.min(H, video.clientHeight * k);
  c.width = Math.round(w); c.height = Math.round(h); x.drawImage(video, (W - w) / 2, (H - h) / 2, w, h, 0, 0, c.width, c.height); return x.getImageData(0, 0, c.width, c.height);
}
// Reads the camera's picture again and again. "step" gets what is known so far, and whether that is all: when the numbers fit and nothing is doubtful, or
// when five more looks in a row changed nothing. Then what is doubtful stays so, and the form says which ones to check. The energy of a beer never fits,
// because of its alcohol. There it takes ten.
export function watchTable(video, step) {
  let on = true, reads = [], empty = 0, n = 0, still = 0, before = '', turn = 0;
  const watch = async r => {
    const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
    while (on) {
      if (photos || video.readyState < 2 || !video.videoWidth) { await pause(80); continue; }
      // Nothing so far? Then the table may run along the pack, and the picture is turned now and then
      const q = empty < 3 ? turn : [0, 1, 0, 3][empty % 4]; let one = null; try { one = await r.look(visible(video, c, x), { ...WAYS[n++ % WAYS.length], turn: q }); } catch (e) { if (!on) return; console.error('This picture could not be read', e); await pause(300); }
      if (!on) return; if (known(one).length < 3) { if (++empty > 6 && reads.length) { reads = []; still = 0; step(null, false); } await pause(30); continue; }
      empty = 0; turn = q;
      // Another pack in front of the camera? Then the old numbers go.
      const last = reads.length && decide(reads).v; if (last && one.fits && FIELDS.filter(k => last[k] != null && last[k] === one.v[k]).length < 2) reads = [];
      reads = [...reads, one].slice(-8); const all = decide(reads), now = JSON.stringify(all.v); still = now === before ? still + 1 : 0; before = now; step(all, reads.length > 1 && (whole(all) || still > (all.fits ? 4 : full(all) ? 9 : 1e9))); await pause(10);
    }
  };
  readers().then(l => { if (on) l.forEach(watch); }, e => { if (on) step(null, false, e); });
  return () => { on = false; rest(); };
}

// ---------- From a photo ----------
// A picture you took or already had. The table may be a small part of it, so this looks closely first, and goes on until everything fits.
export async function readPicture(file) {
  photos++; const url = URL.createObjectURL(file);
  try {
    const all = await readers();
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('not an image')); i.src = url; });
    const k = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), ways = [WAYS[1], WAYS[0], { side: 1280, clear: true }, { side: 1600 }, WAYS[3], WAYS[2]], reads = []; c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); x.drawImage(img, 0, 0, c.width, c.height);
    const look = async (ways, turn) => { const l = await Promise.all(all.map((r, j) => ways[j] && r.look(x.getImageData(0, 0, c.width, c.height), { ...ways[j], turn }))), good = l.filter(r => known(r).length > 2); reads.push(...good); return good.length > 0; }; let turn = 0;
    for (let i = 0; i < ways.length; i += all.length) {
      await look(ways.slice(i, i + all.length), turn); if (reads.length && whole(decide(reads))) break;
      if (!reads.length && !turn && i + all.length === 2) for (const q of [1, 3]) if (await look([WAYS[1]], q)) { turn = q; break; }                     // The table may run along the pack
    }
    return reads.length ? decide(reads) : null;
  } finally { photos--; URL.revokeObjectURL(url); rest(); }
}
