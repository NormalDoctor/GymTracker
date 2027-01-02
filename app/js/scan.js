// Reads barcodes and QR codes from the camera or from a picture, on the device. Nothing is sent anywhere.
// kind: 'food' for what is on a pack, 'qr' for something shared from another phone.
import { cleanCode } from './lib/codes.js';
import { isCode } from './code.js';
import { android, askCamera } from './phone.js';

const LOOK = { food: { formats: ['EAN13', 'EAN8', 'UPCA', 'UPCE'], tryHarder: true, tryRotate: true, tryInvert: false, tryDownscale: true, maxNumberOfSymbols: 1 }, qr: { formats: ['QRCode'], tryHarder: true, tryRotate: false, tryInvert: false, tryDownscale: true, maxNumberOfSymbols: 1 } };
// What counts: a number that can be right, or any text of a QR code
const take = (kind, text, format) => (kind === 'qr' ? text || null : cleanCode(text, format));
let engine;
// The reader is about a megabyte, so it is only loaded the first time you scan. The installed app keeps it for offline use.
const reader = () => engine || (engine = (async () => {
  const [m, bin] = await Promise.all([import('./vendor/zxing.js'), fetch(new URL('./vendor/zxing_reader.wasm', import.meta.url)).then(r => { if (!r.ok) throw new Error('no reader'); return r.arrayBuffer(); })]);
  await m.prepareZXingModule({ overrides: { wasmBinary: bin }, fireImmediately: true });
  return async (image, kind) => { for (const r of await m.readBarcodes(image, LOOK[kind])) { const c = r.isValid !== false && take(kind, r.text, r.format); if (c) return c; } return null; };
})().catch(e => { engine = null; throw e; }));
// Out of focus? Making the edges between the bars harder brings many of them back. A box blur each way, then the difference is added.
function crisp(d, r, a) {
  const { data, width: w, height: h } = d, N = w * h, g = new Float32Array(N), t = new Float32Array(N), n = 2 * r + 1, lim = (v, m) => (v < 0 ? 0 : v > m ? m : v);
  for (let i = 0, j = 0; i < N; i++, j += 4) g[i] = 0.3 * data[j] + 0.59 * data[j + 1] + 0.11 * data[j + 2];
  for (let y = 0; y < h; y++) { const o = y * w; let s = 0; for (let k = -r; k <= r; k++) s += g[o + lim(k, w - 1)]; for (let q = 0; q < w; q++) { t[o + q] = s; s += g[o + lim(q + r + 1, w - 1)] - g[o + lim(q - r, w - 1)]; } }
  const sum = new Float32Array(w); for (let k = -r; k <= r; k++) { const o = lim(k, h - 1) * w; for (let q = 0; q < w; q++) sum[q] += t[o + q]; }
  for (let y = 0; y < h; y++) { const o = y * w, up = lim(y + r + 1, h - 1) * w, dn = lim(y - r, h - 1) * w; for (let q = 0; q < w; q++) { const v = g[o + q], j = (o + q) * 4; data[j] = data[j + 1] = data[j + 2] = v + a * (v - sum[q] / (n * n)); sum[q] += t[up + q] - t[dn + q]; } }
  return d;
}
// Draws part of a picture, turned if asked, and returns its pixels.
function grab(c, x, src, [sx, sy, sw, sh], max, turn = 0) {
  const k = Math.min(1, max / Math.max(sw, sh)), w = sw * k, h = sh * k, a = turn * Math.PI / 180, cos = Math.abs(Math.cos(a)), sin = Math.abs(Math.sin(a));
  c.width = Math.max(1, Math.round(w * cos + h * sin)); c.height = Math.max(1, Math.round(w * sin + h * cos)); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.translate(c.width / 2, c.height / 2); x.rotate(a); x.drawImage(src, sx, sy, sw, sh, -w / 2, -h / 2, w, h); x.setTransform(1, 0, 0, 1, 0, 0); return x.getImageData(0, 0, c.width, c.height);
}
export const warmUp = () => reader().catch(() => {});

// Some phones have their own reader, which is fast. It takes turns with ours, in case it isn't ready yet. The Android app never
// asks for it: there it is a part of Google Play services, and only looking whether it exists would end the app.
const own = {}, THEIRS = { food: ['ean_13', 'ean_8', 'upc_a', 'upc_e'], qr: ['qr_code'] };
const phoneReader = kind => own[kind] || (own[kind] = (async () => { if (android) return null; try { const f = await window.BarcodeDetector?.getSupportedFormats(); if (!f?.includes(THEIRS[kind][0])) return null; const d = new window.BarcodeDetector({ formats: THEIRS[kind].filter(x => f.includes(x)) }); return async v => { for (const r of await d.detect(v)) { const c = take(kind, r.rawValue, r.format); if (c) return c; } return null; }; } catch (e) { return null; } })());

// ---------- Camera ----------
// A broken camera may never answer. A browser needs time for its own question, but in the Android app that was asked before.
const inTime = (asked, ms) => new Promise((ok, no) => {
  let late = false; const t = setTimeout(() => { late = true; no(new Error('No answer')); }, ms);
  asked.then(s => { clearTimeout(t); if (late) s.getTracks().forEach(x => x.stop()); else ok(s); }, e => { clearTimeout(t); no(e); });
});
export async function openCamera(video, near = 2) {
  // Older phones keep the page waiting forever if the app itself may not use the camera yet, so that comes first
  if (android && !(await askCamera()).on) throw Object.assign(new Error('Not allowed'), { name: 'NotAllowedError' });
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('No camera here'), { name: 'NotFoundError' });
  const asked = navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  const stream = await (android ? inTime(asked, 12000) : asked);
  video.srcObject = stream; await video.play().catch(() => {});
  const track = stream.getVideoTracks()[0], can = track.getCapabilities?.() || {}, want = {};
  if (can.focusMode?.includes('continuous')) want.focusMode = 'continuous';
  if (can.zoom?.max >= near) want.zoom = Math.max(can.zoom.min || 1, near);    // Lets you hold the phone far enough away to focus
  if (Object.keys(want).length) track.applyConstraints({ advanced: [want] }).catch(() => {});
  return { torch: can.torch ? on => track.applyConstraints({ advanced: [{ torch: on }] }) : null, stop: () => { stream.getTracks().forEach(t => t.stop()); video.srcObject = null; } };
}
// Looks at the picture again and again. A number has to be read twice in a row, a QR code checks itself. Then it is handed over once.
// A QR code from somewhere else goes to "other", and the search goes on.
export function watch(video, onCode, kind = 'food', other) {
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); let on = true, last = null, at = 0, turn = 0;
  // The whole view, then the window sharpened, then the whole view again, then turned for a slanted barcode. A QR code may stand any way round.
  const food = (W, H) => { const h = Math.min(H, W * 0.9), all = [0, (H - h) / 2, W, h], ww = W * 0.86, wh = Math.min(H, W * 0.56), win = [(W - ww) / 2, (H - wh) / 2, ww, wh]; return [() => grab(c, x, video, all, 1280), () => crisp(grab(c, x, video, win, 1000), 3, 3), () => grab(c, x, video, all, 1280), () => grab(c, x, video, win, 900, last ? 0 : 45)]; };
  const qr = (W, H) => { const s = Math.min(W, H), box = [(W - s) / 2, (H - s) / 2, s, s]; return [() => grab(c, x, video, box, 1080), () => grab(c, x, video, [0, 0, W, H], 1440), () => crisp(grab(c, x, video, box, 900), 2, 2), () => grab(c, x, video, box, 640)]; };
  (async () => {
    const read = await reader().catch(() => null), phone = await phoneReader(kind);
    if (!read && !phone) { onCode(null, new Error('The reader could not be loaded.')); return; }
    while (on) {
      const t = performance.now();
      if (video.readyState >= 2 && video.videoWidth) {
        let code = null;
        try {
          if (phone && (turn % 2 || !read)) code = await phone(video);
          else code = await read((kind === 'qr' ? qr : food)(video.videoWidth, video.videoHeight)[(phone ? turn >> 1 : turn) % 4](), kind);
          turn++;
        } catch (e) { turn++; /* a bad frame, try the next one */ }
        if (!on) return;
        if (kind === 'qr' && code && !isCode(code)) { other?.(); code = null; }
        if (code) { if (kind === 'qr' || (code === last && t - at < 2500)) { on = false; onCode(code); return; } last = code; at = t; }
      }
      await new Promise(r => setTimeout(r, Math.max(30, 90 - (performance.now() - t))));
    }
  })();
  return () => { on = false; };
}

// ---------- A picture you took or already had ----------
export async function readPhoto(file, kind = 'food') {
  const read = await reader(), url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('not an image')); i.src = url; });
    const W = img.naturalWidth, H = img.naturalHeight, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
    const all = [0, 0, W, H], parts = [[1, 1], [0, 0], [2, 0], [0, 2], [2, 2], [1, 0], [1, 2], [0, 1], [2, 1]].map(([gx, gy]) => [(W / 4) * gx, (H / 4) * gy, W / 2, H / 2]), look = async (box, max, turn, sharp) => { const d = grab(c, x, img, box, max, turn); return read(sharp ? crisp(d, sharp, 3) : d, kind); };
    const tries = [[all, 1600], [all, 1000], [all, 2600], [all, 640], [all, 1600, 0, 4], [all, 1000, 0, 3], [all, 1600, 0, 2], [all, 1600, 45], [all, 1600, 25], [all, 1600, -25], ...parts.map(b => [b, 1600]), [all, 1600, 45, 4], ...parts.map(b => [b, 1600, 0, 4]), [all, 640, 0, 2]];
    for (const [i, t] of tries.filter(t => kind !== 'qr' || !t[2]).entries()) { const code = await look(...t); if (code) return code; if (i % 3 === 2) await new Promise(r => setTimeout(r)); }
    return null;
  } finally { URL.revokeObjectURL(url); }
}
