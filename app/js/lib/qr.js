// Draws a QR code (ISO 18004, versions 1 to 40), made of text followed by digits. Digits take up least: ten bits for three of them.
// The smallest size that holds it all, with the strongest correction that size has room for. The test qr.mjs reads every size back.
const LEVELS = [                                                                    // The bits that stand for a level, then for each version: check bytes in a block, and blocks
  [1, [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25]],
  [0, [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]],
  [3, [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68]],
];
// Where the small squares stand, on both axes
const marks = v => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, size = v * 4 + 17, step = v === 32 ? 26 : Math.ceil((size - 13) / (n * 2 - 2)) * 2, out = [6]; for (let p = size - 7; out.length < n; p -= step) out.splice(1, 0, p); return out; };
// How many bytes fit into a version, checks included
const room = v => { let n = (16 * v + 128) * v + 64; if (v > 1) { const m = Math.floor(v / 7) + 2; n -= (25 * m - 10) * m - 55; if (v > 6) n -= 36; } return n >> 3; };
const holds = (v, l) => room(v) - l[1][v - 1] * l[2][v - 1];

// ---------- Check bytes (Reed-Solomon) ----------
const times = (a, b) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((b >>> i) & 1) * a; } return z; };
const divisor = n => { const out = Array(n - 1).fill(0).concat(1); let root = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { out[j] = times(out[j], root); if (j + 1 < n) out[j] ^= out[j + 1]; } root = times(root, 2); } return out; };
const checks = (data, div) => { const out = div.map(() => 0); for (const b of data) { const f = b ^ out.shift(); out.push(0); div.forEach((c, i) => { out[i] ^= times(c, f); }); } return out; };

// text in front, then digits. Gives the rows of the code, each a list of true for black, or null when it doesn't fit into "most".
export function qr(text, digits = '', most = 40) {
  const bytes = [...new TextEncoder().encode(text)], count = (v, small, middle, large) => (v < 10 ? small : v < 27 ? middle : large);
  const bitsIn = v => (bytes.length ? 4 + count(v, 8, 16, 16) + bytes.length * 8 : 0) + (digits ? 4 + count(v, 10, 12, 14) + Math.floor(digits.length / 3) * 10 + [0, 4, 7][digits.length % 3] : 0);
  let v = 1; while (v <= most && (bitsIn(v) > holds(v, LEVELS[0]) * 8 || digits.length >= 2 ** count(v, 10, 12, 14) || bytes.length >= 2 ** count(v, 8, 16, 16))) v++; if (v > most) return null;
  const level = [...LEVELS].reverse().find(l => bitsIn(v) <= holds(v, l) * 8), space = holds(v, level), bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
  if (bytes.length) { put(4, 4); put(bytes.length, count(v, 8, 16, 16)); bytes.forEach(b => put(b, 8)); }
  if (digits) { put(1, 4); put(digits.length, count(v, 10, 12, 14)); for (let i = 0; i < digits.length; i += 3) { const d = digits.slice(i, i + 3); put(+d, d.length * 3 + 1); } }
  put(0, Math.min(4, space * 8 - bits.length)); put(0, (8 - (bits.length % 8)) % 8); for (let p = 0xec; bits.length < space * 8; p ^= 0xec ^ 0x11) put(p, 8);
  const data = Array.from({ length: space }, (_, i) => bits.slice(i * 8, i * 8 + 8).reduce((a, b) => a * 2 + b, 0));
  // Cut into blocks, each with its checks, then woven together. The first blocks are one byte shorter when it doesn't come out even.
  const [mark, each, blocks] = [level[0], level[1][v - 1], level[2][v - 1]], all = room(v), long = all % blocks, short = Math.floor(all / blocks), div = divisor(each), parts = []; let at = 0;
  for (let i = 0; i < blocks; i++) { const d = data.slice(at, at += short - each + (i < blocks - long ? 0 : 1)); parts.push([d, checks(d, div)]); }
  const line = []; for (let i = 0; i <= short - each; i++) for (const [d] of parts) if (i < d.length) line.push(d[i]); for (let i = 0; i < each; i++) for (const [, c] of parts) line.push(c[i]);

  // ---------- The picture ----------
  const size = v * 4 + 17, grid = Array.from({ length: size }, () => Array(size).fill(false)), fixed = grid.map(r => r.map(() => false)), set = (x, y, on) => { grid[y][x] = !!on; fixed[y][x] = true; }, square = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const X = cx + x, Y = cy + y, d = Math.max(Math.abs(x), Math.abs(y)); if (X >= 0 && X < size && Y >= 0 && Y < size) set(X, Y, r === 4 ? d !== 2 && d !== 4 : d !== 1); } };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  square(3, 3, 4); square(size - 4, 3, 4); square(3, size - 4, 4); const m = marks(v), last = m.length - 1; m.forEach((x, i) => m.forEach((y, j) => { if (!((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0))) square(x, y, 2); }));
  const kind = mask => { let r = (mark << 3) | mask; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = ((((mark << 3) | mask) << 10) | r) ^ 0x5412, bit = i => (b >>> i) & 1;
    for (let i = 0; i < 6; i++) set(8, i, bit(i)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i)); for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i)); set(8, size - 8, 1); };
  kind(0);
  if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const a = size - 11 + (i % 3), c = Math.floor(i / 3); set(a, c, (b >>> i) & 1); set(c, a, (b >>> i) & 1); } }
  let k = 0; for (let right = size - 1; right > 0; right -= 2) { if (right === 6) right = 5; for (let n = 0; n < size; n++) for (let j = 0; j < 2; j++) { const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - n : n; if (!fixed[y][x] && k < line.length * 8) { grid[y][x] = !!((line[k >>> 3] >>> (7 - (k & 7))) & 1); k++; } } }
  // One of eight patterns goes on top, the one that leaves the fewest shapes a reader could mistake for something else
  const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2], turn = f => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && f(x, y) === 0) grid[y][x] = !grid[y][x]; };
  let best = 0, least = Infinity; MASKS.forEach((f, i) => { turn(f); kind(i); const p = faults(grid); if (p < least) { least = p; best = i; } turn(f); }); turn(MASKS[best]); kind(best);
  return grid;
}
function faults(g) {
  const n = g.length; let p = 0, dark = 0; const look = at => { for (let a = 0; a < n; a++) { let run = 0, was = null, past = 0; for (let b = 0; b < n; b++) { const on = at(a, b); if (on === was) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { run = 1; was = on; } past = ((past << 1) | (on ? 1 : 0)) & 0x7ff; if (b > 9 && (past === 0x5d0 || past === 0x05d)) p += 40; } } };
  look((a, b) => g[a][b]); look((a, b) => g[b][a]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = g[y][x]; if (on) dark++; if (x && y && on === g[y][x - 1] && on === g[y - 1][x] && on === g[y - 1][x - 1]) p += 3; }
  return p + Math.max(0, Math.ceil(Math.abs(dark * 20 - n * n * 10) / (n * n)) - 1) * 10;
}
// The black fields as one path, with the white edge every reader needs around it
export const qrPath = g => g.map((r, y) => { let d = ''; for (let x = 0; x < r.length; x++) { if (!r[x]) continue; let w = 1; while (r[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; } return d; }).join('');
