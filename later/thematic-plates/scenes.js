// The seven thematic plates that move: demonic, angelic, blossom, fire, water, thunder and galaxy. Each scene draws one moment (t in seconds) of the
// plate's face (44 x 44, the hub at 22, 22) or of its side as it hangs on the bar (44 x 80). A scene keeps nothing between two pictures: everything
// follows from t. Clouds, water, flames and light are worked out point by point in a small picture that is then drawn larger; lightning, stars, petals
// and sparks go on top of it as lines and dots.

// A box with round corners. Safari only draws them by itself since version 16.
export const rounded = (g, x, y, w, h, r) => { if (g.roundRect) { g.roundRect(x, y, w, h, r); return; } g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const TAU = Math.PI * 2, { sin, cos, floor, max, min, sqrt, abs, exp, PI, atan2, log } = Math;
// The same "random" number between 0 and 1 for the same a and b, and a value that wanders smoothly between -1 and 1
const h = (a, b = 0) => { let x = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263); x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const wander = (t, i) => { const k = floor(t), f = t - k, u = f * f * (3 - 2 * f); return (h(i, k) * (1 - u) + h(i, k + 1) * u) * 2 - 1; };
const ease = x => { x = max(0, min(1, x)); return x * x * (3 - 2 * x); }, life = (t, i, len) => { const x = t / len + h(i, 991); return [x - floor(x), floor(x) + i * 97]; };

// ---------- Texture and small pictures ----------
// Smoke-like texture, 256 x 256, that fits together at its edges. Made once, when the first of these plates shows up.
let T = null;
function texture() {
  if (T) return; T = new Float32Array(65536); let amp = 1;
  for (let o = 0; o < 6; o++) {
    const n = 4 << o, s = 256 / n;
    for (let y = 0; y < 256; y++) { const v = y / s, j = floor(v), q = v - j, b = q * q * (3 - 2 * q), j2 = (j + 1) % n; for (let x = 0; x < 256; x++) { const u = x / s, i = floor(u), p = u - i, a = p * p * (3 - 2 * p), i2 = (i + 1) % n, k = o * 131; T[y * 256 + x] += amp * ((h(i + k, j) * (1 - a) + h(i2 + k, j) * a) * (1 - b) + (h(i + k, j2) * (1 - a) + h(i2 + k, j2) * a) * b); } }
    amp *= 0.52;
  }
  let lo = 9, hi = 0; for (const v of T) { if (v < lo) lo = v; if (v > hi) hi = v; } for (let i = 0; i < 65536; i++) T[i] = (T[i] - lo) / (hi - lo);
}
const S = (u, v) => { const x = floor(u), y = floor(v), p = u - x, q = v - y, a = (y & 255) << 8, b = ((y + 1) & 255) << 8, c = x & 255, d = (x + 1) & 255; return (T[a | c] * (1 - p) + T[a | d] * p) * (1 - q) + (T[b | c] * (1 - p) + T[b | d] * p) * q; };
const COS = Float32Array.from({ length: 1024 }, (_, i) => cos((i * TAU) / 1024)), C = p => COS[floor(p * 162.9746617) & 1023];
// 256 shades between a few colours
const ramp = (...stops) => { const out = new Uint8ClampedArray(768); let k = 0; for (let i = 0; i < 256; i++) { const x = i / 255; while (k < stops.length - 2 && x > stops[k + 1][0]) k++; const [a, p] = stops[k], [b, q] = stops[k + 1], f = max(0, min(1, (x - a) / (b - a))); for (let c = 0; c < 3; c++) { const v = s => parseInt(s.slice(1 + 2 * c, 3 + 2 * c), 16); out[i * 3 + c] = v(p) * (1 - f) + v(q) * f; } } return out; };
// A small picture for one size, with the place of every point: x and y from the middle (1 is the rim of the face, or half the height of the side), distance, angle.
const pads = new Map();
function pad(g, tall) {
  const px = abs(g.getTransform().a) * 44, w = max(24, min(tall ? 60 : 96, Math.round(px))), H = tall ? Math.round((w * 80) / 44) : w, key = w * 2 + (tall ? 1 : 0); let p = pads.get(key); if (p) return p;
  const el = document.createElement('canvas'), q = el.getContext('2d', { willReadFrequently: true }); el.width = w; el.height = H; const n = w * H, X = new Float32Array(n), Y = new Float32Array(n), R = new Float32Array(n), A = new Float32Array(n), list = [], unit = tall ? 40 : 20.4;
  for (let j = 0, i = 0; j < H; j++) for (let k = 0; k < w; k++, i++) { const x = (((k + 0.5) * 44) / w - 22) / unit, y = tall ? (((j + 0.5) * 80) / H - 40) / unit : (((j + 0.5) * 44) / H - 22) / unit; X[i] = x; Y[i] = y; R[i] = sqrt(x * x + y * y); A[i] = atan2(y, x); if (tall || R[i] < 1.09) list.push(i); }
  p = { el, q, w, H, img: q.createImageData(w, H), X, Y, R, A, list }; for (let i = 3; i < p.img.data.length; i += 4) p.img.data[i] = 255; pads.set(key, p); return p;
}
// Fills it with a shade from 0 to 1 for every point, taken from a ramp, and draws it.
function field(g, tall, colors, shade) { texture(); const p = pad(g, tall), d = p.img.data, { X, Y, R, A } = p; for (const i of p.list) { let v = shade(X[i], Y[i], R[i], A[i]); v = v <= 0 ? 0 : v >= 1 ? 765 : floor(v * 255) * 3; const o = i * 4; d[o] = colors[v]; d[o + 1] = colors[v + 1]; d[o + 2] = colors[v + 2]; } show(g, p, tall); }
const show = (g, p, tall) => { p.q.putImageData(p.img, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(p.el, 0, 0, 44, tall ? 80 : 44); };

const radial = (g, x, y, r, ...s) => { const f = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([a, c]) => f.addColorStop(a, c)); return f; };
const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, max(0.01, r), 0, TAU); g.fill(); };
const glow = (g, x, y, r, c, a) => { if (a <= 0.004) return; g.globalAlpha = min(1, a); g.fillStyle = radial(g, x, y, r, [0, c], [0.4, c + '66'], [1, c + '00']); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; };
const lines = (g, list) => { for (const [c, w, a] of list) { g.globalAlpha = a ?? 1; g.strokeStyle = c; g.lineWidth = w; g.stroke(); } g.globalAlpha = 1; };
const about = (g, x, y, a, f, sx = 1, sy = sx) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(sx, sy); f(); g.restore(); };
const add = (g, f) => { g.globalCompositeOperation = 'lighter'; f(); g.globalCompositeOperation = 'source-over'; };
// Light that spills over from bright lines: drawn small, then large, which makes it soft
let soft = null;
function bloom(g, H, f, a) { soft ||= document.createElement('canvas'); const w = 40, k = w / 44, q = soft.getContext('2d'); if (soft.width !== w || soft.height !== Math.round(H * k)) { soft.width = w; soft.height = Math.round(H * k); } q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, soft.height); q.scale(k, k); q.lineCap = 'round'; f(q); g.globalAlpha = a; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(soft, 0, 0, 44, H); g.globalAlpha = 1; }
const P = (a, r, x = 22, y = 22) => [x + r * cos(a), y + r * sin(a)];

// ---------- Fire ----------
const FLAME = ramp([0, '#0a0201'], [0.16, '#2a0502'], [0.36, '#8a1604'], [0.55, '#e2470a'], [0.74, '#ff9a24'], [0.9, '#ffe08a'], [1, '#fffbe6']), HOT = f => (f < 0.3 ? '#fff0bd' : f < 0.6 ? '#ffbd4a' : '#ff6a1f');
function sparks(g, t, n, at) { add(g, () => { for (let i = 0; i < n; i++) { const [f, c] = life(t, i, 1 + h(i, 1) * 1.4), [x, y] = at(f, c, i), on = min(1, f * 8, (1 - f) * 3) * (0.65 + 0.35 * sin(t * 30 + i * 9)), s = (1 - 0.6 * f) * (0.5 + 0.5 * h(c, 3)); glow(g, x, y, 2.3 * s, '#ff7a1a', 0.7 * on); g.globalAlpha = on; g.fillStyle = HOT(f); dot(g, x, y, 0.42 * s); g.globalAlpha = 1; } }); }
function fire(g, t) {
  field(g, false, FLAME, (x, y, r, a) => { const u = a * 122.231 + 7 * sin(r * 5 - t * 2.2), n = S(u + 6 * sin(t * 0.7), r * 54 - t * 58) * 0.6 + S(u * 2 + 33, r * 112 - t * 96 + 70) * 0.4; return (1.24 - r) * 1.16 + (n - 0.53) * 1.62 - 0.12; });
  sparks(g, t, 16, (f, c, i) => P(h(c, 2) * TAU + sin(f * 5 + i) * 0.25, 8 + 13 * f ** 0.8));
}
function fireSide(g, t) {
  field(g, true, FLAME, (x, y) => { const n = S(x * 150 + 5 * sin(t * 0.8), y * 66 + t * 62) * 0.6 + S(x * 290 + 40, y * 124 + t * 104) * 0.4; return (y + 0.92) * 0.62 + (n - 0.55) * 1.7; });
  sparks(g, t, 14, (f, c, i) => [3 + h(c, 2) * 38 + sin(f * 7 + i) * 3, 66 - 70 * f]);
}

// ---------- Demonic: a burning pentagram that turns, splits in two, opens up and closes again, over glowing cracks ----------
// Five or ten lines across a circle. How far they lie from its centre makes the shape: 0.31 of the radius a pentagram, 0.81 a pentagon, 0 a star of rays.
const STAR = 0.309, WIDE = 0.809, BEAT = 18, EMBER = ramp([0, '#050102'], [0.2, '#1a0305'], [0.42, '#4c0808'], [0.64, '#a81a0c'], [0.84, '#f0601e'], [1, '#ffd08a']);
function sigil(t) { const x = t % BEAT, n = floor(t / BEAT), go = (from, len) => ease((x - from) / len); return { split: (go(3, 1.8) + go(10.5, 1.8)) * (PI / 5), d: STAR + (WIDE - STAR) * go(7, 1.8) - (WIDE + STAR) * go(13.2, 2.2), turn: t * 0.3 + n * PI }; }
function star(g, x, y, R, { split, d, turn }) {
  const D = d * R, half = sqrt(max(0, R * R - D * D)), ends = []; g.beginPath();
  for (const s of split % (PI * 0.4) < 0.002 ? [0] : [split / 2, -split / 2]) for (let k = 0; k < 5; k++) { const a = -PI / 2 + turn + s + (k * TAU) / 5, X = x + D * cos(a), Y = y + D * sin(a), u = -sin(a) * half, v = cos(a) * half; g.moveTo(X - u, Y - v); g.lineTo(X + u, Y + v); ends.push([X + u, Y + v]); }
  return ends;
}
const RUNES = Array.from({ length: 21 }, (_, i) => Array.from({ length: 3 }, (_, k) => [h(i, k * 4), h(i, k * 4 + 1), h(i, k * 4 + 2), h(i, k * 4 + 3)].map(v => floor(v * 3) - 1)));
function seal(g, t, x, y, R, H, w = 1) {
  const s = sigil(t), hot = 0.86 + 0.14 * wander(t * 7, 1), ring = q => { q.beginPath(); q.arc(x, y, R, 0, TAU); }; let ends;
  add(g, () => { bloom(g, H, q => { q.strokeStyle = '#ff3a12'; q.lineWidth = 2.6 * w; ring(q); q.stroke(); star(q, x, y, R, s); q.stroke(); }, 0.85 * hot); });
  g.lineCap = 'round'; ring(g); lines(g, [['#c8280e', 0.95 * w, 0.9], ['#ff8a4a', 0.4 * w, hot]]); g.beginPath(); g.arc(x, y, R * 1.19, 0, TAU); lines(g, [['#8c160a', 0.6 * w, 0.9]]);
  about(g, x, y, -t * 0.16, () => { g.beginPath(); RUNES.forEach((l, i) => { const a = (i * TAU) / 21, c = cos(a), n = sin(a), m = R * 1.095, z = R * 0.034; for (const [p, q, r, v] of l) { g.moveTo((m + p * z) * c - q * z * n, (m + p * z) * n + q * z * c); g.lineTo((m + r * z) * c - v * z * n, (m + r * z) * n + v * z * c); } }); lines(g, [['#ff6a34', 0.36 * w, 0.75]]); });
  ends = star(g, x, y, R, s); lines(g, [['#d8300e', 1.25 * w, 0.92], ['#ff9a5c', 0.62 * w, 0.95 * hot], ['#fff0d0', 0.24 * w, hot]]);
  add(g, () => ends.forEach(([X, Y], i) => glow(g, X, Y, 2.6 * w, '#ff6a26', 0.55 + 0.3 * wander(t * 6, i + 5))));
}
const cracks = (x, y, r, t, beat) => { const w = S(x * 26 + 7, y * 26 - t * 1.2), n = S(x * 58 + w * 46, y * 58 - t * 2.2 + 20), q = 1 - abs(2 * n - 1), k = q * q * q; return 0.1 + 0.2 * (1 - r) + k * k * k * (0.5 + 0.35 * beat) * (0.25 + 1.1 * S(x * 17 + t * 2.5, y * 17 + 90)) + 0.1 * w; };
const beats = t => { const x = (t * 0.7) % 1; return exp(-(((x - 0.12) / 0.07) ** 2)) + 0.7 * exp(-(((x - 0.36) / 0.08) ** 2)); };
function demonic(g, t) {
  const b = beats(t); field(g, false, EMBER, (x, y, r) => cracks(x, y, r, t, b)); seal(g, t, 22, 22, 15.6, 44);
  sparks(g, t, 9, (f, c, i) => { const [x, y] = P(h(c, 2) * TAU, 7 + h(c, 3) * 11); return [x + sin(f * 6 + i), y - 8 * f]; });
}
function demonicSide(g, t) {
  const b = beats(t); field(g, true, EMBER, (x, y, r) => cracks(x * 1.7, y * 1.7, r, t, b)); seal(g, t, 22, 40, 16.6, 80, 1.25);
  sparks(g, t, 10, (f, c, i) => [3 + h(c, 2) * 38 + sin(f * 6 + i) * 2, 82 - 84 * f]);
}

// ---------- Angelic: radiance. Light that streams from the middle in slow rays, through thin mist, with motes floating in it ----------
const HEAVEN = ramp([0, '#4a6bbb'], [0.17, '#7f9cda'], [0.31, '#c3bfdf'], [0.43, '#f3cda8'], [0.57, '#ffd97f'], [0.73, '#ffedb0'], [0.87, '#fffbe8'], [1, '#ffffff']);
const radiance = (x, y, r, a, t) => {
  const u = a * 40.7437, n1 = S(u * 3 + t * 3.2, 10 + t * 1.7), n2 = S(u * 5 - t * 4.1 + 70, 140 + t * 1.3), n3 = S(u * 11 + t * 6, 60 - t * 2), k = max(0, min(1, (n1 * 0.4 + n2 * 0.6 - 0.31) / 0.42)), ray = k * k * (3 - 2 * k) * (0.62 + 0.66 * n3), mist = S(x * 30 + t * 1.7, y * 30 - t * 1.1 + 30) - 0.5;
  return 0.1 + exp(-r * r * 5.5) * 0.85 + ray * (0.92 - 0.42 * r) * (0.94 + 0.06 * C(r * 9 - t * 1.8)) + exp(-r * 2.2) * 0.3 + mist * 0.22 * min(1, r * 1.2) - 0.05 * r;
};
function motes(g, t, n, H) { add(g, () => { for (let i = 0; i < n; i++) { const [f, c] = life(t, i, 3.6 + h(i, 1) * 4), x = h(c, 2) * 44 + 3 * sin(f * 5 + i), y = H * (1.05 - f * (0.45 + 0.6 * h(c, 3))), on = sin(PI * f) * (0.5 + 0.5 * sin(t * 2.6 + i * 3)), s = 0.35 + h(c, 4) ** 3 * 1.1; glow(g, x, y, s * 2.4, '#fff0c4', 0.6 * on); g.globalAlpha = on; g.fillStyle = '#ffffff'; dot(g, x, y, s * 0.34); if (s > 0.8) { g.beginPath(); g.moveTo(x - s * 2, y); g.lineTo(x + s * 2, y); g.moveTo(x, y - s * 2); g.lineTo(x, y + s * 2); lines(g, [['#ffffff', 0.16, 0.8 * on]]); } g.globalAlpha = 1; } }); }
function angelic(g, t) { field(g, false, HEAVEN, (x, y, r, a) => radiance(x, y, r, a, t)); add(g, () => glow(g, 22, 22, 15 + 1.5 * sin(t * 0.9), '#ffedb4', 0.5)); motes(g, t, 16, 44); }
function angelicSide(g, t) { field(g, true, HEAVEN, (x, y, r, a) => radiance(x * 1.1, y * 1.1, r * 1.02, a, t)); add(g, () => glow(g, 22, 40, 20 + 2.5 * sin(t * 0.9), '#ffedb4', 0.55)); motes(g, t, 22, 80); }

// ---------- Water: the open sea. Waves roll in and ripple, with light and foam on their crests ----------
// How high the water stands at a place. Broad troughs and sharp crests, in three directions, bent by the texture so that no wave is straight.
const swell = (x, z, t, far) => {
  const n = S(x * 21 + t * 1.6, z * 21 + 40 - t) - 0.5, a = 1 - abs(C(0.7 * x + 1.8 * z + t * 1.2 + n * 3.4)), b = 1 - abs(C(-1.6 * x + 2.2 * z + t * 1.55 + n * 4.4 + 1)), c = 1 - abs(C(3.1 * x + 3.7 * z + t * 2.2 - n * 6));
  return a * a * 0.46 + b * b * 0.27 + (c * c * 0.15 + (S(x * 50 + t * 7, z * 50 - t * 5) - 0.5) * 0.24 + (S(x * 116 - t * 11, z * 116 + t * 6) - 0.5) * 0.11) * far;
};
function sea(g, t, tall) {
  texture(); const p = pad(g, tall), d = p.img.data, { X, Y } = p, rim = tall ? -0.5 : -0.42, wide = tall ? 1.15 : 1, e = 0.045;
  for (const i of p.list) {
    const x0 = X[i] * wide, y0 = Y[i], o = i * 4, s = S(x0 * 30 + t * 0.9 + 12, y0 * 62 + 18), sun = exp(-((x0 - 0.12) ** 2 * 5 + (y0 - rim + 0.04) ** 2 * 26)), up = max(0, min(1, (rim - y0) / 0.6)), cloud = max(0, s - 0.46) * 1.9 * (1 - up * 0.4);
    let R = 178 - 128 * up + cloud * 170 + sun * 110, G = 222 - 82 * up + cloud * 120 + sun * 60, B = 232 - 38 * up + cloud * 60 + sun * 10;
    if (y0 > rim - 0.02) {
      let dy = max(0.012, y0 - rim), z = 0.62 / dy, x = x0 * z, q = 0; const far = min(1, 1.5 / z);
      q = swell(x, z, t, far); z = max(0.3, (0.62 - (q - 0.35) * 0.27) / dy); x = x0 * z;
      q = swell(x, z, t, far); const nx = (swell(x + e, z, t, far) - q) / e, nz = (swell(x, z + e, t, far) - q) / e, m = 0.52 * min(1, 1.5 / z), len = 1 / sqrt(nx * nx * m * m + 1 + nz * nz * m * m), a = -nx * m * len, b = len, c = -nz * m * len, up1 = dy + 0.1, il = 1 / sqrt(x0 * x0 + up1 * up1 + 1), vx = -x0 * il, vy = up1 * il, vz = -il;
      const nv = max(0, a * vx + b * vy + c * vz), fr = (1 - nv) ** 4 * 0.75 + 0.03, rx = 2 * nv * a - vx, ry = max(0, 2 * nv * b - vy), rz = 2 * nv * c - vz, hl = min(1, max(0, rx * 0.12 + ry * 0.34 + rz * 0.93)), h2 = hl * hl, h8 = h2 * h2 * h2 * h2, h32 = h8 * h8 * h8 * h8, sp = h32 * h32 * h8 * 0.95 + h8 * 0.12, thin = max(0, q - 0.3) * min(1, 1.2 / z + 0.25), foam = ease((q - 0.5 + (S(x * 60 + t * 4, z * 60) - 0.5) * 0.6) * 2.6) * min(1, 1.5 / z), haze = min(0.85, z * 0.045), w = 1 - ry;
      const R1 = 2 + thin * 46 + fr * (118 + 90 * w) + sp * 235, G1 = 58 + thin * 290 + nv * 34 + fr * (178 + 42 * w) + sp * 215, B1 = 96 + thin * 235 + nv * 34 + fr * (212 + 18 * w) + sp * 170, k = min(1, (y0 - rim + 0.02) / 0.03), f = foam * 0.8;
      const R2 = R1 + (236 - R1) * f, G2 = G1 + (250 - G1) * f, B2 = B1 + (252 - B1) * f; R += (R2 + (176 - R2) * haze - R) * k; G += (G2 + (218 - G2) * haze - G) * k; B += (B2 + (228 - B2) * haze - B) * k;
    }
    d[o] = R; d[o + 1] = G; d[o + 2] = B;
  }
  show(g, p, tall);
}
const water = (g, t) => sea(g, t, false), waterSide = (g, t) => sea(g, t, true);

// ---------- Thunder: a storm at night. Clouds drift, light up from inside, and lightning runs down through the rain ----------
const STORM = ramp([0, '#070a14'], [0.12, '#172039'], [0.28, '#33405f'], [0.46, '#5a6991'], [0.64, '#8e9bca'], [0.82, '#c8d1f6'], [0.93, '#eef1ff'], [1, '#ffffff']), EVERY = 2.3;
// Two flashes close together, then an afterglow. Never more often than that, for eyes that are sensitive to flicker.
const flash = a => (a < 0 ? 0 : a < 0.05 ? a / 0.05 : a < 0.12 ? 1 - (a - 0.05) * 9 : a < 0.17 ? 0.37 + (a - 0.12) * 11 : max(0, 0.92 - (a - 0.17) / 0.75) ** 1.6);
const strikes = t => [0, 1].map(i => { const n = floor(t / EVERY) - i, at = n * EVERY + 0.35 + h(n, 61) * 0.9; return { n, a: t - at, f: flash(t - at) }; }).filter(s => s.a >= 0 && s.a < 1);
// Distant lightning that only lights the clouds from inside, now and then somewhere else
const sheet = t => [0, 1].map(i => { const f = t * 0.55 + i * 0.5, n = floor(f) * 2 + i, q = f - floor(f); return { x: h(n, 71) * 1.8 - 0.9, y: h(n, 72) * 1.3 - 0.8, f: 0.42 * sin(PI * min(1, q * 1.6)) ** 2 * (0.75 + 0.25 * sin(t * 17 + i)) }; });
function clouds(x, y, t, l) {
  const w = S(x * 20 + t * 1.5 + 11, y * 24 + 5), u = x * 40 + w * 40 + t * 2.4, v = y * 58 - t * 0.7 + 90, n = S(u, v) * 0.7 + S(x * 98 - t * 3 + 40, y * 118 + w * 50) * 0.3, e = S(u - 5, v - 7) - S(u + 3, v + 5), c = max(0, min(1, (n - 0.26) / 0.5)), low = max(0, y - 0.25);
  let lum = 0.1 + 0.3 * c * c + 0.1 * c - max(-0.3, min(0.3, e)) * 0.62 * (0.3 + c) - low * 0.2; for (const s of l) { const dx = x - s.x, dy = y - s.y; lum += s.f * exp(-(dx * dx * 1.5 + dy * dy * 2.4)) * (0.1 + 0.95 * n * n + 0.2 * n) + s.f * 0.045; } return lum;
}
// The path of lightning number n from the clouds to the ground: a line that is bent in the middle again and again, with branches
const paths = new Map();
function path(n, H) {
  const key = `${n} ${H}`; if (paths.has(key)) return paths.get(key); if (paths.size > 12) paths.clear(); let seed = n * 977; const r = () => h(seed++, 77) - 0.5;
  const bend = (a, b, deep) => { let l = [a, b]; for (let k = 0; k < deep; k++) { const o = [l[0]]; for (let i = 1; i < l.length; i++) { const [x0, y0] = l[i - 1], [x1, y1] = l[i], d = sqrt((x1 - x0) ** 2 + (y1 - y0) ** 2) * 0.42 * r(); o.push([(x0 + x1) / 2 + ((y1 - y0) / (abs(y1 - y0) + abs(x1 - x0) + 0.01)) * d, (y0 + y1) / 2 - ((x1 - x0) / (abs(y1 - y0) + abs(x1 - x0) + 0.01)) * d], l[i]); } l = o; } return l; };
  const side = h(n, 5) > 0.5 ? 1 : -1, x0 = 22 + side * (3 + 9 * h(n, 6)), main = bend([x0, H * 0.06], [x0 + side * (2 + 7 * h(n, 7)) - side * 6 * h(n, 8), H * 1.02], 6), twigs = [];
  for (let i = 0; i < 7; i++) { const k = floor((0.12 + 0.7 * ((i + h(n, 20 + i)) / 7)) * main.length), [x, y] = main[k], s = i % 2 ? 1 : -1, len = H * (0.1 + 0.2 * h(n, 30 + i)); const l = bend([x, y], [x + s * len * (0.5 + 0.5 * h(n, 40 + i)), y + len * (0.55 + 0.4 * h(n, 50 + i))], 4); twigs.push(l); if (i % 3 === 0) { const [a, b] = l[floor(l.length * 0.55)]; twigs.push(bend([a, b], [a + s * len * 0.12, b + len * 0.55], 3)); } }
  const out = { main, twigs, x: x0 }; paths.set(key, out); return out;
}
const run = (g, l) => { g.beginPath(); l.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
function storm(g, t, H) {
  const tall = H > 44, l = strikes(t).map(s => { const p = path(s.n, H); return { ...s, p, x: (p.x - 22) / (tall ? 40 : 20.4), y: tall ? -0.55 : -0.35 }; }), lit = [...l, ...sheet(t)]; field(g, tall, STORM, (x, y) => clouds(tall ? x * 1.5 : x, y, t, lit));
  g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < (tall ? 34 : 22); i++) { const f = (t * (1.5 + h(i, 3)) + h(i, 4)) % 1, x = -6 + h(i, 5) * 56 + 5 * (1 - f), y = H * (0.3 + 0.8 * f); g.moveTo(x, y); g.lineTo(x - 0.75, y + 3.4); } lines(g, [['#b9c6ec', 0.26, 0.2 + 0.3 * max(0, ...l.map(s => s.f))]]);
  g.lineJoin = 'round'; add(g, () => { for (const { p, f, a } of l) { if (f < 0.03 || a > 0.62) continue; const k = f * (a < 0.3 ? 1 : max(0, 1 - (a - 0.3) / 0.32)); bloom(g, H, q => { q.strokeStyle = '#7f8cff'; q.lineWidth = 3; run(q, p.main); q.stroke(); q.lineWidth = 1.4; p.twigs.forEach(x => { run(q, x); q.stroke(); }); }, 0.8 * k); run(g, p.main); lines(g, [['#93a2ff', 1.15, 0.65 * k], ['#ffffff', 0.55, k]]); p.twigs.forEach(x => { run(g, x); lines(g, [['#93a2ff', 0.55, 0.45 * k], ['#eef1ff', 0.24, 0.85 * k]]); }); } });
}
const thunder = (g, t) => storm(g, t, 44), thunderSide = (g, t) => storm(g, t, 80);

// ---------- Galaxy: it turns, with clouds of gas and dark lanes between the arms ----------
const STARS = Array.from({ length: 150 }, (_, i) => { const r = 6 + 15 * h(i, 1) ** 0.8; return [r, h(i, 2) * TAU, 0.13 + 0.42 * h(i, 5) ** 5, ['#ffffff', '#ffd9c4', '#bcd4ff', '#ffffff', '#ffc2ee'][i % 5], h(i, 6) * TAU]; });
function space(g, t, tall, zoom) {
  texture(); const p = pad(g, tall), d = p.img.data, { X, Y } = p, rot = -t * 0.24, cs = cos(rot), sn = sin(rot), core = 0.95 + 0.05 * sin(t * 1.1);
  for (const i of p.list) {
    const x0 = X[i] * zoom, y0 = Y[i] * zoom, x = x0 * cs + y0 * sn, y = y0 * cs - x0 * sn, r = sqrt(x * x + y * y), a = atan2(y, x), w = S(x * 24 + 30, y * 24) - 0.5, ph = 2 * a - 4.7 * log(r + 0.07) + w * 3.4, arm = 0.5 + 0.5 * cos(ph), n = S(x * 66 + 90, y * 66 + 20), m = S(x * 150, y * 150 + 80), k = arm * arm * (0.16 + 1.25 * n * n) * max(0, 1.12 - r * 0.86), lane = max(0, cos(ph + 1.25)), l3 = 1 - 0.62 * lane * lane * lane * min(1, r * 3) * (0.5 + n), c = core * (exp(-r * r * 26) * 1.1 + exp(-r * 4.6) * 0.72), q = max(0, min(1, r * 1.5 - 0.18 + (m - 0.5) * 0.9)), z = k * l3 + 0.05 * n, o = i * 4;
    d[o] = 9 + c * 255 + z * (330 * (1 - q) + 96 * q); d[o + 1] = 6 + c * 214 + z * (128 * (1 - q) + 150 * q); d[o + 2] = 26 + c * 196 + z * (268 * (1 - q) + 390 * q);
  }
  show(g, p, tall);
  about(g, 22, tall ? 40 : 22, rot, () => { for (const [r, a, s, c, f] of STARS) { const q = r * (tall ? 2.05 : 1), e = s * (tall ? 1.5 : 1); g.globalAlpha = 0.55 + 0.45 * sin(t * 2.2 + f); g.fillStyle = c; dot(g, q * cos(a), q * sin(a), e); if (s > 0.42) { g.globalAlpha *= 0.5; g.beginPath(); g.moveTo(q * cos(a) - e * 4.5, q * sin(a)); g.lineTo(q * cos(a) + e * 4.5, q * sin(a)); g.moveTo(q * cos(a), q * sin(a) - e * 4.5); g.lineTo(q * cos(a), q * sin(a) + e * 4.5); g.strokeStyle = c; g.lineWidth = e * 0.35; g.stroke(); } } g.globalAlpha = 1; });
}
const galaxy = (g, t) => space(g, t, false, 1), galaxySide = (g, t) => space(g, t, true, 0.98);

// ---------- Blossom: a cherry blossom that breathes, in front of a blurred garden, with petals in the wind ----------
const GARDEN = ramp([0, '#5c2f4a'], [0.3, '#94597a'], [0.55, '#cf8fac'], [0.8, '#efc3d3'], [1, '#fff0f4']);
function petal(g, a, half, r0, r1, notch) { const m = r0 + (r1 - r0) * 0.35; g.beginPath(); g.moveTo(...P(a, r0)); g.bezierCurveTo(...P(a - half * 1.05, m), ...P(a - half * 1.04, r1 * 0.97), ...P(a - half * 0.42, r1)); g.quadraticCurveTo(...P(a - half * 0.1, r1 - notch * 0.25), ...P(a, r1 - notch)); g.quadraticCurveTo(...P(a + half * 0.1, r1 - notch * 0.25), ...P(a + half * 0.42, r1)); g.bezierCurveTo(...P(a + half * 1.04, r1 * 0.97), ...P(a + half * 1.05, m), ...P(a, r0)); }
function flower(g, t, turn, k = 0, fine = true) {
  const px = abs(g.getTransform().a) || 1;
  for (let j = 0; j < 5; j++) {
    const i = (j * 2) % 5, o = 0.95 + 0.045 * sin(t * 0.9 + k + i * 1.26), a = turn + (i * TAU) / 5, r1 = 19.6 * o;
    petal(g, a, 0.66, 3.4, r1, 2.6); g.save(); g.shadowColor = 'rgba(92,20,56,.5)'; g.shadowBlur = 2.2 * px; g.shadowOffsetY = 0.5 * px; g.fillStyle = radial(g, 22, 22, 19.8, [0, '#c43a72'], [0.24, '#ec7fa8'], [0.5, '#f9bdd2'], [0.82, '#ffe6ee'], [1, '#fffafc']); g.fill(); g.restore();
    if (fine) { g.save(); petal(g, a, 0.66, 3.4, r1, 2.6); g.clip(); g.beginPath(); for (const v of [-0.36, -0.18, 0, 0.18, 0.36]) { g.moveTo(...P(a + v * 0.35, 5)); g.quadraticCurveTo(...P(a + v * 0.8, 11), ...P(a + v * 1.15, 17.4 - abs(v) * 5)); } lines(g, [['#d0688f', 0.28, 0.3]]); const [lx, ly] = P(a - 0.32, 15); glow(g, lx, ly, 6.5, '#ffffff', 0.4); g.restore(); }
  }
  glow(g, 22, 22, 9.5, '#b52e66', 0.5); g.lineCap = 'round';
  for (let i = 0; i < 15; i++) { const a = turn + 0.2 + (i * TAU) / 15 + 0.05 * sin(t * 1.3 + i), r = 8.6 + 3.2 * h(i, 71) + 0.25 * sin(t * 1.1 + i * 1.9), e = P(a, r); g.beginPath(); g.moveTo(...P(a + 0.05, 4)); g.quadraticCurveTo(...P(a + 0.1, r * 0.7), ...e); lines(g, [['#ffe3ec', 0.34, 0.9]]); g.fillStyle = '#b86a1c'; dot(g, e[0] + 0.12, e[1] + 0.16, 0.62); g.fillStyle = '#ffd67a'; dot(g, ...e, 0.52); }
}
const garden = (x, y, t) => 0.18 + 0.62 * S(x * 13 + t * 0.7 + 20, y * 13 + 60) - 0.12 * y;
const bokeh = (g, t, n, H) => { for (let i = 0; i < n; i++) { const x = h(i, 81) * 44 + 2.5 * sin(t * 0.35 + i), y = h(i, 82) * H + 2 * cos(t * 0.3 + i * 2), r = 2.4 + 3.6 * h(i, 83); g.globalAlpha = 0.1 + 0.14 * h(i, 84) + 0.05 * sin(t * 0.8 + i); g.fillStyle = i % 3 ? '#ffe3ec' : '#fff6df'; dot(g, x, y, r); } g.globalAlpha = 1; };
const loose = (g, t, n, H, s) => { for (let i = 0; i < n; i++) { const [f, c] = life(t, i, 4.2 + h(i, 1) * 3), x = 50 - (28 + 26 * h(c, 2)) * f + 3 * sin(f * 7 + i) - 8 * h(c, 4), y = -4 + (H + 8) * f; about(g, x, y, t * (0.7 + 0.6 * h(c, 5)) + i * 2, () => { g.beginPath(); g.moveTo(0, 2.1); g.bezierCurveTo(-2.5, 0.6, -1.7, -2.2, -0.4, -2); g.lineTo(0, -1.5); g.lineTo(0.4, -2); g.bezierCurveTo(1.7, -2.2, 2.5, 0.6, 0, 2.1); const f2 = g.createLinearGradient(0, 2, 0, -2.2); f2.addColorStop(0, '#e06f9b'); f2.addColorStop(1, '#fff0f5'); g.fillStyle = f2; g.globalAlpha = min(1, f * 6, (1 - f) * 6); g.fill(); g.globalAlpha = 1; }, s * (0.7 + 0.5 * h(c, 6)), s * (0.35 + 0.65 * abs(cos(t * 1.7 + i))) * (0.7 + 0.5 * h(c, 6))); } };
function blossom(g, t) { field(g, false, GARDEN, (x, y) => garden(x, y, t)); bokeh(g, t, 12, 44); flower(g, t, -PI / 2 + 0.22 * sin(t * 0.25) + t * 0.05); loose(g, t, 5, 44, 1.1); }
function blossomSide(g, t) {
  field(g, true, GARDEN, (x, y) => garden(x, y, t)); bokeh(g, t, 16, 80); const w = 1.1 * sin(t * 0.9);
  g.lineCap = 'round'; g.beginPath(); g.moveTo(-2, 73); g.bezierCurveTo(10, 63, 14, 47, 24, 36 + w); g.bezierCurveTo(32, 28 + w, 38, 20 + w, 47, 16 + w); lines(g, [['#2c1511', 2.6], ['#5f3a2c', 1.5], ['#94664c', 0.45, 0.7]]); g.beginPath(); g.moveTo(20, 40 + w); g.bezierCurveTo(14, 32 + w, 12, 26, 11, 18); g.moveTo(28, 32 + w); g.bezierCurveTo(35, 38, 38, 46, 39, 56); lines(g, [['#2c1511', 1.7], ['#5f3a2c', 0.9]]);
  [[13, 56, 0.56, 4.4], [37, 58, 0.45, 3], [12, 17, 0.49, 0], [32, 27 + w, 0.6, 1.6]].forEach(([x, y, s, k], i) => about(g, x, y, 0.12 * sin(t * 1.1 + k), () => { g.translate(-22, -22); flower(g, t, -PI / 2 + i * 0.6, k, i === 3); g.fillStyle = '#8c2450'; dot(g, 22, 22, 3.4); }, s)); loose(g, t, 7, 80, 1.5);
}

export const FACES = { demonic, angelic, blossom, fire, water, thunder, galaxy }, SIDES = { demonic: demonicSide, angelic: angelicSide, blossom: blossomSide, fire: fireSide, water: waterSide, thunder: thunderSide, galaxy: galaxySide };
