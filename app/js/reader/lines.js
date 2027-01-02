// From a picture to pieces of text with their places.
import { makeNets } from './net.js';
const MD = [0.485, 0.456, 0.406, 1 / 0.229, 1 / 0.224, 1 / 0.225], HIGH = 48;

export function makeReader(wasm, bin) {
  const N = makeNets(wasm, bin), { K, F } = N, CH = Object.fromEntries(Object.entries(N.nets).filter(([, n]) => n.chars).map(([k, n]) => [k, ['', ...n.chars]]));
  let pic = null;                                                     // where the picture lies, and its size
  const load = img => { N.clear(); const n = img.width * img.height * 4, p = N.give(n); new Uint8Array(N.memory.buffer, p, n).set(img.data); pic = { p, W: img.width, H: img.height }; };

  // Another look at the same picture, with light and shadow evened out. For dark packs and bad light
  const clear = () => { const n = pic.W * pic.H * 4, o = N.give(n), t = N.give(pic.W * 16); K.clear(pic.p, pic.W, pic.H, Math.round(Math.max(pic.W, pic.H) / 22), o, t); N.back(t, pic.W * 16); pic = { ...pic, p: o, was: pic.p }; }, plain = () => { if (pic.was) { N.back(pic.p, pic.W * pic.H * 4); pic = { W: pic.W, H: pic.H, p: pic.was }; } };

  // ---------- Where is writing? ----------
  // The first network says for every place how much it looks like the middle of a line of text. Connected places are a line; the smallest box around
  // them, a little larger, is its frame.
  function find(side = 736) {
    const k = Math.min(side / Math.max(pic.W, pic.H), 2), H = Math.max(32, Math.round(pic.H * k / 32) * 32), W = Math.max(32, Math.round(pic.W * k / 32) * 32), t = N.tensor(H, W, 3), md = N.give(24); F(md, 6).set(MD); K.shrink(pic.p, pic.W, pic.H, t.p, W, H, md); N.back(md, 24);
    const o = N.run('find', t), v = N.view(o), map = new Float32Array(W * H); for (let i = 0; i < map.length; i++) map[i] = v[i * 4]; N.drop(o); return blobs(map, W, H, pic.W / W, pic.H / H);
  }
  // A piece of the picture, 48 pixels high, goes through a network that says for every place which letter stands there. A bent line is straightened on the way.
  function read(b, net = 'read') {
    const z = b.h / HIGH, n = z > 2.6 ? 3 : z > 1.25 ? 2 : 1, dir = [Math.cos(b.a), Math.sin(b.a)], l = b.path ? ((q => (q[q.length - 1][0] - q[0][0]) * dir[0] + (q[q.length - 1][1] - q[0][1]) * dir[1] < 0 ? [...q].reverse() : q)(b.path)) : [-1, 1].map(s => [b.x + s * dir[0] * b.w / 2, b.y + s * dir[1] * b.w / 2]);
    const far = [0]; for (let i = 1; i < l.length; i++) far.push(far[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); const k = 1 / Math.max(z, far[far.length - 1] / 1600), w = Math.max(16, Math.ceil(far[far.length - 1] * k)), t = N.tensor(HIGH, w, 3), cut = far.map((x, i) => (i === far.length - 1 ? w : Math.round(x * k)));
    for (let i = 1; i < l.length; i++) { const m = cut[i] - cut[i - 1]; if (m < 1) continue; const ux = (l[i][0] - l[i - 1][0]) / m, uy = (l[i][1] - l[i - 1][1]) / m, d = Math.hypot(ux, uy) || 1, c = ux / d, s = uy / d; K.take(pic.p, pic.W, pic.H, l[i - 1][0] + s * b.h / 2, l[i - 1][1] - c * b.h / 2, ux, uy, -s * z, c * z, m, HIGH, n, t.p + cut[i - 1] * 16, w); }
    const o = N.run(net, t), v = N.view(o), ch = CH[net], S = (o.C + 3) & ~3, T = o.W, text = [], at = [], alt = []; let last = 0, sure = 0;
    for (let i = 0; i < T; i++) { const r = i * S; let m = 0; for (let j = 1; j < o.C; j++) if (v[r + j] > v[r + m]) m = j; const p = v[r + m]; if (m && m !== last) { text.push(ch[m]); at.push([i, i]); const l = []; for (let j = 1; j < o.C; j++) if (v[r + j] > 0.02) l.push([ch[j], v[r + j]]); alt.push(l); sure += p; } else if (m) at[at.length - 1][1] = i; last = m; }
    N.drop(o); const t1 = text.join(''); return { ...b, t: t1, q: text.length ? sure / text.length : 0, at: at.map(([a, b]) => Math.min(1, ((a + b) / 2 + 0.5) / T)), alt };
  }
  return { N, load, clear, plain, find, read, lines: side => upright(find(side), b => read(b)).filter(p => p.t.trim()), pieces(img, o = {}) { load(img); return upright(find(o.side), b => read(b, o.net)).filter(p => p.t.trim()); } };
}

// Connected places of the map above the threshold, each with the smallest box around it. Everything in pixels of the picture.
function blobs(map, W, H, fx, fy, low = 0.2, mean = 0.4, more = 1.4) {
  const id = new Int32Array(W * H).fill(-1), up = [], top = i => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }, runs = []; let before = [];
  for (let y = 0; y < H; y++) { const now = []; for (let x = 0; x < W; x++) { if (map[y * W + x] <= low) continue; const a = x; let s = 0; while (x < W && map[y * W + x] > low) s += map[y * W + x++]; const r = { y, a, b: x - 1, s, n: up.length }; up.push(r.n); for (const q of before) if (q.a <= r.b + 1 && q.b >= r.a - 1) up[top(r.n)] = top(q.n); now.push(r); runs.push(r); } before = now; }
  const sets = new Map(); for (const r of runs) { const k = top(r.n); if (!sets.has(k)) sets.set(k, []); sets.get(k).push(r); } const out = [];
  for (const l of sets.values()) { const n = l.reduce((a, r) => a + r.b - r.a + 1, 0), s = l.reduce((a, r) => a + r.s, 0) / n; if (n < 12 || s < mean) continue; const b = box(l.flatMap(r => (r.a === r.b ? [[r.a * fx, r.y * fy]] : [[r.a * fx, r.y * fy], [r.b * fx, r.y * fy]]))); if (Math.min(b.w / fx, b.h / fy) < 2.5) continue; const way = bent(l, b, fx, fy), h = way ? way.h : b.h, d = b.w * h * more / (b.w + h); out.push({ x: b.x + fx / 2, y: b.y + fy / 2, w: b.w + d, h: h + d, a: b.a, s, ...(way && { path: way.along(d / 2) }), runs: l, fx, fy }); }
  return out;
}
// Writing on a jar or a crumpled bag is bent, and sometimes a speck makes the box around a line too high. Then the middle of the line, from one end to
// the other, shows the reader the way. Other lines need nothing.
function bent(runs, box, fx, fy) {
  let { x, y, w, h, a } = box; if (h > w) { [w, h] = [h, w]; a += Math.PI / 2; } const c = Math.cos(a), s = Math.sin(a), n = runs.reduce((m, r) => m + r.b - r.a + 1, 0), thick = n * fx * fy / Math.max(w, 1); if (w < thick * 6) return null;
  const N = Math.min(40, Math.max(4, Math.round(w / (thick * 1.5)))), sum = new Float64Array(N), num = new Float64Array(N); for (const r of runs) for (let i = r.a; i <= r.b; i++) { const X = i * fx - x, Y = r.y * fy - y, k = Math.min(N - 1, Math.max(0, Math.floor(((X * c + Y * s) / w + 0.5) * N))); sum[k] += Y * c - X * s; num[k]++; }
  let v = [...sum].map((t, i) => (num[i] ? t / num[i] : null)); v = v.map((t, i) => t ?? v[i - 1] ?? v[i + 1] ?? 0); for (let k = 0; k < 2; k++) v = v.map((t, i) => (i && i < N - 1 ? (v[i - 1] + 2 * t + v[i + 1]) / 4 : t));
  // How far the middle strays from a straight line through it
  const m = (N - 1) / 2, mean = v.reduce((p, q) => p + q, 0) / N, k = v.reduce((t, q, i) => t + (i - m) * (q - mean), 0) / v.reduce((t, _, i) => t + (i - m) ** 2, 0), off = v.map((q, i) => q - mean - k * (i - m)); if (Math.max(...off) - Math.min(...off) < thick * 0.35 && h < thick * 1.6) return null;
  const at = (u, q) => [x + fx / 2 + u * c - q * s, y + fy / 2 + u * s + q * c]; return { h: thick * 1.25, along: more => { const p = v.map((q, i) => [((i + 0.5) / N - 0.5) * w, q]), end = (p, q, u) => [u, p[1] + (q[1] - p[1]) * (u - p[0]) / (q[0] - p[0])]; return [end(p[0], p[1], -w / 2 - more), ...p, end(p[N - 1], p[N - 2], w / 2 + more)].map(q => at(...q)); } };
}
// The smallest box around some points, turned as needed
function box(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = l => { const h = []; for (const p of l) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; }, hull = [...half(pts), ...half([...pts].reverse())]; let best = null;
  for (let i = 0; i < hull.length; i++) { const p = hull[i], q = hull[(i + 1) % hull.length], a = Math.atan2(q[1] - p[1], q[0] - p[0]), c = Math.cos(a), s = Math.sin(a); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [x, y] of hull) { const u = x * c + y * s, v = y * c - x * s; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } const area = (u1 - u0) * (v1 - v0); if (!best || area < best.area) { const u = (u0 + u1) / 2, v = (v0 + v1) / 2; best = { area, x: u * c - v * s, y: u * s + v * c, w: u1 - u0, h: v1 - v0, a }; } }
  return best || { x: pts[0][0], y: pts[0][1], w: 0, h: 0, a: 0 };
}
// Which way is up? The long lines say how the writing runs. Short ones, such as "0 g", follow them. If hardly anything makes sense, it is tried the other way round.
function upright(boxes, read) {
  const turn = (b, A) => { let { a, w, h } = b; for (let i = 0; i < 4 && Math.abs(wrap(a - A)) > Math.PI / 4; i++) { a += Math.PI / 2; [w, h] = [h, w]; } return { ...b, a: A + wrap(a - A), w, h }; }, wrap = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI)), long = boxes.map(b => (b.h > b.w ? { ...b, a: b.a + Math.PI / 2, w: b.h, h: b.w } : b)).filter(b => b.w > b.h * 2.5).sort((a, b) => b.w - a.w); if (!boxes.length) return [];
  // The direction most of the length goes, as an angle between -90 and 90 degrees
  let A = 0; if (long.length) { let c = 0, s = 0; for (const b of long) { c += b.w * Math.cos(2 * b.a); s += b.w * Math.sin(2 * b.a); } A = Math.atan2(s, c) / 2; }
  const look = A => long.slice(0, 5).map(b => read(turn(b, A))), good = l => l.reduce((a, p) => a + p.q * Math.min(p.t.length, 30), 0) / Math.max(1, l.reduce((a, p) => a + Math.min(p.t.length, 30), 0)); let first = look(A);
  if (long.length > 1 && good(first) < (Math.abs(A) > Math.PI / 4 ? 0.97 : 0.7)) { const other = look(A + Math.PI); if (good(other) > good(first)) { A += Math.PI; first = other; } }
  const known = new Map(long.slice(0, 5).map((b, i) => [`${b.x}|${b.y}`, first[i]])), tall = long.map(b => b.h).sort((a, b) => a - b), H = tall[Math.floor(tall.length * 0.35)];
  return boxes.flatMap(b => known.get(`${b.x}|${b.y}`) || (b => (H && long.length > 3 && b.h > H * 1.55 && b.w < b.h * 5 ? lines(b, H) : [b]))(turn(b, A)).map(read)).map(({ runs, fx, fy, ...p }) => p);
}
// Numbers that stand close above each other may come out as one box. It is cut where there is least writing. H: how high a line is
function lines(b, H) {
  const n = Math.round((b.h - H) / (H * 0.95)) + 1, c = Math.cos(b.a), s = Math.sin(b.a), px = []; if (n < 2) return [b]; for (const r of b.runs) for (let i = r.a; i <= r.b; i++) { const x = (i + 0.5) * b.fx - b.x, y = (r.y + 0.5) * b.fy - b.y; px.push([x * c + y * s, y * c - x * s]); }
  const v0 = Math.min(...px.map(p => p[1])), v1 = Math.max(...px.map(p => p[1])) + 1e-6, N = Math.max(n * 4, Math.round((v1 - v0) / b.fy)), many = new Float64Array(N); for (const p of px) many[Math.floor((p[1] - v0) / (v1 - v0) * N)]++;
  const cuts = [0]; for (let i = 1; i < n; i++) { const mid = N * i / n, room = N / n * 0.35; let best = Math.round(mid); for (let k = Math.ceil(mid - room); k <= mid + room; k++) if (many[k] < many[best] || (many[k] === many[best] && Math.abs(k - mid) < Math.abs(best - mid))) best = k; cuts.push(best); } cuts.push(N);
  return cuts.slice(1).flatMap((end, i) => { const y0 = v0 + (v1 - v0) * cuts[i] / N, y1 = v0 + (v1 - v0) * end / N, l = px.filter(p => p[1] >= y0 && p[1] < y1).map(p => p[0]); if (l.length < 6) return []; const u0 = Math.min(...l), u1 = Math.max(...l), w = u1 - u0 + b.fx, h = y1 - y0, d = w * h * 1.4 / (w + h), u = (u0 + u1) / 2, v = (y0 + y1) / 2; return [{ x: b.x + u * c - v * s, y: b.y + u * s + v * c, w: w + d, h: Math.max(H * 0.85, Math.min(H * 1.15, h + d)), a: b.a, s: b.s }]; });
}
