// One look at a picture of a pack. There are two readers: a quick one that goes over everything, and a careful one that takes five times as long. If
// it is a table, the careful one reads the numbers that count once more. Only if that leaves doubts, it goes on to the others, such as the column for a
// portion. What the quick one saw stays as a second opinion. way: { side: how large the picture is when looking for lines, clear: light and shadow
// evened out first, turn: 1 or 3 quarters to the right, for a table that runs along the pack }
import { decide, names, readTable, whole } from '../lib/label.js';

const ours = p => names(p).some(n => !'xy'.includes(n.k)), number = p => /\d/.test(p.t) && (p.t.length < 30 || ours(p)) && !(p.q > 0.8 && /^[(<]?\s?\d{1,3}\s?%\W*$/.test(p.t));
function turned({ width: w, height: h, data }, q) {
  const a = new Uint32Array(data.buffer, data.byteOffset, w * h), b = new Uint32Array(w * h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++) b[q === 1 ? x * h + h - 1 - y : (w - 1 - x) * h + y] = a[i++]; return { width: h, height: w, data: new Uint8ClampedArray(b.buffer) };
}
export function look(R, image, way, all) {
  R.load(way.turn ? turned(image, way.turn) : image); if (way.clear) R.clear();
  const ps = R.lines(way.side).map((p, n) => ({ ...p, n })); if (ps.filter(p => p.q > 0.5 && ours(p)).length < 2) return null;
  const again = n => { const p = ps[n]; if (!p.also) ps[n] = { ...R.read(p, 'fine'), also: p }; }, todo = ps.filter(number).map(p => p.n), first = readTable(ps); let r = null;
  if (first && !all) { first.used.forEach(n => todo.includes(n) && again(n)); r = readTable(ps); }
  if (!r || !whole(decide([r]))) { todo.forEach(again); r = readTable(ps); }
  if (all) return ps; if (!r) return null; const { places, used, ...out } = r; return out;
}
