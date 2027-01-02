// Understands a nutrition table: pieces of text with their places go in, values per 100 g or 100 ml come out. There is no picture in here, only
// text, so all of this can be tested on its own. Reading the picture is the work of js/table.js.
//
// A piece: { t: text, x, y: its middle, w, h: its size along and across the writing, a: its slope in radians, q: how sure the reader is, 0 to 1,
// at: where each letter stands, as a part of the width, alt: for each letter what else it could be, as [letter, how likely], n: its number, which comes
// back in "used" }.
import { fold } from './util.js';

export const FIELDS = ['kcal', 'f', 'sat', 'c', 'sug', 'fib', 'p', 'salt'];
// The words on packs, without accents. First the languages around here, then the others that share a pack with them.
const WORDS = {
  en: 'energie energia energy energetyczna energiewaarde energetische brennwert energi energeticka energetico energetica energetique energijska energine energetiska energiasisaldus kalorie calorieen kalorien calories caloriewaarde',
  sat: 'verzadigd verzadigde nasycone nasyconych saturates saturated gesattigte gesattigt satures saturi saturadas saturados saturate maettede mattat mattet nasycene nasytene telitett nasicene zasicene sociuju piesatinatas kullastunud tyydyttynytta',
  c: 'koolhydraten koolhydraat weglowodany weglowodanow carbohydrate carbohydrates kohlenhydrate kohlenhydrat glucides glucide carboidrati hidratos carbohidratos kulhydrat kulhydrater kolhydrat karbohydrat karbohydrater sacharidy szenhidrat ogljikovi ugljikohidrati angliavandeniai oglhidrati susivesikud hiilihydraattia',
  sug: 'suikers suiker cukry cukrow sugars sugar zucker sucres zuccheri azucares acucares sukkerarter sockerarter cukor cukrok zaharuri sladkorji seceri cukru cukuri suhkrud sokereita',
  fib: 'vezels voedingsvezel voedingsvezels vezel blonnik blonnika fibre fibres fiber ballaststoffe fibra kostfibre kostfiber vlaknina rost vlaknine vlakna skaidulines skiedrvielas kiudained ravintokuitua',
  p: 'eiwitten eiwit bialko bialka protein proteins eiweiss eiweis proteines proteine proteinas proteina bilkoviny bielkoviny feherje beljakovine bjelancevine baltymai olbaltumvielas valgud proteiinia',
  f: 'vetten vet tluszcz tluszcze tluszczu fat fett grasses lipides grassi grasas lipidos fedt tuky zsir grasimi mascobe masti riebalai tauki rasvad rasvaa',
  salt: 'zout sol salt salz sel sale sal sul sare druska sals sool suolaa',
  // Rows that none of our fields is for. They must not be taken for one of ours. First words that turn a name into something else, such as "added sugars",
  // then other things a pack counts up, which may also stand behind a name in brackets.
  x: 'onverzadigd onverzadigde enkelvoudig meervoudig jednonienasycone wielonienasycone nienasycone monounsaturates polyunsaturates unsaturated unsaturates ungesattigte einfach mehrfach insatures monoinsatures polyinsatures transvet transvetzuren omega linolzuur linoleen toegevoegde toegevoegd dodane polyolen poliole poliolen polyols polyalcohol polyalcoholen alkohole zetmeel skrobia starch starke amidon',
  y: 'lactose laktoza laktose galactose glucose fructose cholesterol cafeine kofeina caffeine taurine tauryna vitamine witamina vitamin calcium wapn kalium potas magnesium magnez ijzer zelazo zinc zink cynk fosfor jodium natrium sodium biotine niacine foliumzuur creatine',
};
// Words that only go along with a name, so that "kwasy tluszczowe" isn't taken for "tluszcz"
const BESIDE = 'vetzuren tluszczowe kwasy fettsauren fatty acids acides gras waarvan davon which dont czego referentie referencyjna inname osoby'.split(' ');
const KEYS = Object.entries(WORDS).flatMap(([k, s]) => s.split(' ').map(w => [k, w])), SHORT = new Map(KEYS.filter(([, w]) => w.length < 5).map(([k, w]) => [w, k])), LONG = KEYS.filter(([, w]) => w.length >= 5);
const median = l => { const s = [...l].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; }, sum = l => l.reduce((a, b) => a + b, 0), near = (a, b, d) => Math.abs(a - b) <= d;

// ---------- Places ----------
// Turns and bends the pieces level. A jar or a crooked photo makes the rows slope, and not everywhere alike: the slope may change from left to right and
// from top to bottom.
export function level(pieces) {
  const ps = pieces.filter(p => p.t.trim()); if (!ps.length) return [];
  const long = ps.filter(p => p.w > p.h * 2.5), use = long.length > 2 ? long : ps, all = [...use].sort((a, b) => a.a - b.a), half = sum(all.map(p => p.w)) / 2; let n = 0, A = 0; for (const p of all) { n += p.w; if (n >= half) { A = p.a; break; } }
  const cos = Math.cos(A), sin = Math.sin(A), out = ps.map(p => ({ ...p, x: p.x * cos + p.y * sin, y: p.y * cos - p.x * sin, a: p.a - A })), xs = out.map(p => p.x), ys = out.map(p => p.y), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, S = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
  // slope = k0 + k1 x + k2 y + k3 x y, fitted so that single odd ones count little. A jar seen from above bends its upper rows more than the lower ones.
  const terms = (X, Y) => [1, X, Y, X * Y], pts = out.filter(p => p.w > p.h * 1.6).map(p => ({ t: terms((p.x - mx) / S, (p.y - my) / S), v: Math.tan(p.a), w: p.w })); let k = [0, 0, 0, 0];
  if (pts.length > 2) { let ws = pts.map(p => p.w); const soft = sum(ws) * (pts.length > 7 ? 0.003 : 0.2); for (let i = 0; i < 5; i++) { k = solve(pts, ws, [0, soft, soft, soft * 2]); ws = pts.map(p => p.w / (1 + ((sum(p.t.map((x, j) => x * k[j])) - p.v) / 0.04) ** 2)); } }
  for (const p of out) { const X = (p.x - mx) / S, Y = (p.y - my) / S; p.a = Math.atan(Math.tan(p.a) - sum(terms(X, Y).map((x, j) => x * k[j]))); p.y -= S * (k[0] * X + k[1] * X * X / 2 + k[2] * X * Y + k[3] * X * X * Y / 2); }
  return out;
}
// Least squares with weights. "soft" holds a coefficient near zero while there is little to go by.
function solve(pts, ws, soft) {
  const n = soft.length, M = soft.map((r, i) => [...soft.map((_, j) => (i === j ? r : 0)), 0]); pts.forEach((p, q) => { for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += ws[q] * p.t[i] * p.t[j]; M[i][n] += ws[q] * p.t[i] * p.v; } });
  for (let i = 0; i < n; i++) { const d = M[i][i] || 1e-9; for (let r = 0; r < n; r++) if (r !== i) { const f = M[r][i] / d; for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c]; } } return M.map((r, i) => r[n] / (r[i] || 1e-9));
}
// A number may fall apart at its comma: "6," and "8 g". Side by side they are one again. Without a trace of the comma, "2" and "5" are put together only
// if it can't be a number and its unit, because a "g" on its own often looks like a 9 or a 0.
function mend(ps) {
  const edge = (p, d) => p.x + d * p.w / 2, letters = o => o.at || [...o.t].map((_, k) => (k + 0.5) / o.t.length), out = [...ps];
  for (let i = 0; i < out.length; i++) {
    const a = out[i]; if (!/\d\s?[.,]?$/.test(a.t) || a.t.length > 12) continue; const open = /[.,]$/.test(a.t.trim()), bare = /^\d$/.test(a.t), gap = b => edge(b, -1) - edge(a, 1), unit = b => out.some(u => u !== b && u !== a && /^[g90q8]$/.test(u.t) && near(u.y, b.y, b.h * 0.4) && Math.abs(edge(u, -1) - edge(b, 1)) < b.h * 0.5);
    const k = out.findIndex(b => b !== a && ((open ? /^\d{1,2}(?!\d)/ : /^[.,]\s?\d/).test(b.t) || (bare && /^\d\s?g?$/.test(b.t) && (/g|[1-7]/.test(b.t) || unit(b)) && gap(b) < a.h * 0.35)) && near(a.y, b.y, Math.min(a.h, b.h) * 0.4) && gap(b) > -a.h * 0.6 && gap(b) < a.h * 0.6 && b.x > a.x); if (k < 0) continue;
    const b = out[k], l = edge(a, -1), r = Math.max(edge(a, 1), edge(b, 1)), w = r - l, join = (x, y) => ({ t: x.t.trimEnd() + y.t, q: Math.min(x.q, y.q), at: [...letters(x).slice(0, x.t.trimEnd().length).map(f => (edge(a, -1) + f * a.w - l) / w), ...letters(y).map(f => (edge(b, -1) + f * b.w - l) / w)], alt: x.alt && y.alt && [...x.alt.slice(0, x.t.trimEnd().length), ...y.alt] });
    out[i] = { ...a, ...join(a, b), x: (l + r) / 2, y: (a.y * a.w + b.y * b.w) / (a.w + b.w), w, h: Math.max(a.h, b.h), ...((a.also || b.also) && { also: join(a.also || a, b.also || b) }), more: [...(a.more || []), b.n] }; out.splice(k, 1); if (k < i) i--;
  }
  return out;
}
// Where the letters from i to j of a piece stand
const span = (p, i, j) => { const n = p.t.length, at = p.at || [...p.t].map((_, k) => (k + 0.5) / n), c = Math.cos(p.a), half = 0.5 / n, l = k => p.x + (Math.min(1, Math.max(0, k)) - 0.5) * p.w * c, m = (at[i] + at[j]) / 2; return { x0: l(at[i] - half), x1: l(at[j] + half), y: p.y + (m - 0.5) * p.w * Math.sin(p.a), h: p.h, q: p.q, p }; };

// ---------- Words ----------
// The cheapest way to find a word in a text, with a few wrong letters. Returns [mistakes, start, end].
function seek(text, w) {
  const n = text.length; let cost = new Array(n + 1).fill(0), from = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= w.length; i++) { const c = [i], f = [0]; for (let j = 1; j <= n; j++) { const a = cost[j - 1] + (w[i - 1] === text[j - 1] ? 0 : 1), b = cost[j] + 1, d = c[j - 1] + 1, m = Math.min(a, b, d); c.push(m); f.push(m === a ? from[j - 1] : m === b ? from[j] : f[j - 1]); } cost = c; from = f; }
  let e = 0; for (let j = 1; j <= n; j++) if (cost[j] < cost[e]) e = j; return [cost[e], from[e], e];
}
// The names of rows in a piece: [{ k: which row, x0, x1, y, h, cost }]. Words may be stuck together or have a wrong letter. What only the second opinion
// has is added.
export function names(p) {
  const l = wordsOf(p); if (p.also) for (const n of wordsOf(second(p))) if (!l.some(m => meet(m, n))) l.push({ ...n, p, cost: n.cost + 0.1 }); return l.sort((a, b) => a.x0 - b.x0);
}
// A sentence is taken apart at its numbers: a word is only found once in each part
const second = p => ({ ...p, t: p.also.t, q: p.also.q, at: p.also.at, alt: p.also.alt, also: null });
const wordsOf = p => (/\d/.test(p.t) && p.t.length > 20 ? [...p.t.matchAll(/[^\d]{3,}/g)].flatMap(m => wordsIn(p, m.index, m.index + m[0].length)) : wordsIn(p, 0, p.t.length));
const meet = (a, b) => Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > Math.min(a.x1 - a.x0, b.x1 - b.x0) * 0.4;
function wordsIn(p, from, to) {
  const text = [], idx = []; [...p.t].forEach((c, i) => { if (i < from || i >= to) return; const f = fold(c).replace(/ß/g, 'ss').replace(/[^a-z]/g, ''); for (const x of f) { text.push(x); idx.push(i); } }); const s = text.join(''); if (s.length < 2) return [];
  const starts = new Set(), ends = new Set(); idx.forEach((i, j) => { if (!j || idx[j - 1] < i - 1 || /[^\p{L}]/u.test(p.t[i - 1] || ' ')) starts.add(j); if (j === idx.length - 1 || idx[j + 1] > i + 1 || /[^\p{L}]/u.test(p.t[i + 1] || ' ')) ends.add(j + 1); });
  const hits = [];
  for (const [k, w] of LONG) { if (s.length < w.length - 2) continue; const [c, a, b] = seek(s, w), most = w.length < 6 ? 0.21 : w.length < 8 ? 0.26 : 0.3; if (c / w.length > most) continue; const whole = starts.has(a) && ends.has(b); if (c && !whole && w.length < 8) continue; hits.push({ k, a, b, cost: c / w.length + (whole ? 0 : 0.12), len: w.length }); }
  for (const a of starts) for (const b of ends) if (b > a && b - a < 5 && SHORT.has(s.slice(a, b))) hits.push({ k: SHORT.get(s.slice(a, b)), a, b, cost: 0, len: b - a });
  if (!hits.length && p.t.length < 16 && !/\d/.test(p.t.slice(from, to))) for (const part of parts(s, starts, ends)) for (const [w, k] of SHORT) { const [a, b] = part, x = s.slice(a, b); if (w.length > 2 && Math.abs(x.length - w.length) < 2 && x.length > 2 && x.length < 6 && seek(x, w)[0] <= 1 && (x.length === w.length || x.includes(w.slice(0, -1)) || x.includes(w.slice(1)))) hits.push({ k, a, b, cost: 0.34, len: w.length }); }
  for (const w of BESIDE) { const [c, a, b] = seek(s, w); if (c / w.length <= 0.2) hits.push({ k: '', a, b, cost: c / w.length, len: w.length }); }
  hits.sort((a, b) => (b.len * (1 - b.cost * 2)) - (a.len * (1 - a.cost * 2))); const out = []; for (const h of hits) if (!out.some(o => h.a < o.b && h.b > o.a)) out.push(h);
  return out.filter(h => h.k).sort((a, b) => a.a - b.a).map(h => ({ ...span(p, idx[h.a], idx[h.b - 1]), k: h.k, cost: h.cost, i: idx[h.a], j: idx[h.b - 1] }));
}

// The single words of a text, from each start to the next end
const parts = (s, starts, ends) => [...starts].map(a => [a, [...ends].filter(e => e > a).sort((x, y) => x - y)[0] ?? s.length]);

// ---------- Numbers ----------
const clean = t => t.replace(/(?<=\d)\s?[·•'’`´*°](?=\s?(?:g|mg|k[Jjc])(?!\p{L}{3}))/gu, m => ' '.repeat(m.length)).replace(/[Oo](?=\s?[.,]\s?\d)|(?<=[\d.,])[Oo](?=[\s\d.,g]|$)|(?<![\p{L}\d])[Oo](?=\s?g(?!\p{L}))/gu, '0').replace(/(?<![\p{L}\d])[lI|](?=\s?[.,]\s?\d)|(?<=[.,])[lI|](?=\s?g|\d|$)/gu, '1');
const toNum = s => { const t = s.replace(/\s/g, ''); return /^\d{1,2}[.,]\d{3}$/.test(t) ? +t.replace(/[.,]/, '') : +t.replace(',', '.'); };
// Energy: "1193 kJ/288 kcal", "kJ 2183", "1 618 kJ". Amounts: "2,3 g", "<0,5g", "0,27". Shares in per cent and milligrams are of no use here.
export function numbers(p) {
  const a = numbersOf(p); if (!p.also) return a; const b = numbersOf(second(p)), q = p.also.q;
  // What the other reader saw in the same place, and what only it saw
  for (const k of ['energy', 'amounts']) for (const n of b[k]) { const m = a[k].find(m => meet(m, n)); if (m) m.also = [n, q]; else if (!a.energy.some(m => meet(m, n)) && !(k === 'energy' && a.amounts.some(m => meet(m, n)))) a[k].push({ ...n, p, late: true, alt: n.p.alt, q: n.q * 0.7 }); }
  return a;
}
function numbersOf(p) {
  const t = clean(p.t), energy = [], amounts = [], used = []; let m;
  const unit = u => (/c/i.test(u) ? 'kcal' : 'kj'), take = (re, n, u) => { re.lastIndex = 0; while ((m = re.exec(t))) { const a = m.index, b = a + m[0].length; if (used.some(([c, d]) => a < d && b > c)) continue; const s = m[n], at = a + m[0].indexOf(s), v = toNum(s); if (v >= 0 && v < 9000) { used.push([a, b]); energy.push({ ...span(p, at, at + s.length - 1), v, u: unit(m[u]), i: at, s }); } } };
  const KJ = 'k\\s?[jJlI1i](?![a-z])', KC = 'k\\s?[cCeo]\\s?[aoe]\\s?[lI1i|t]?', NUM = '\\d(?:[\\d]|[ .,](?=\\d{3}(?!\\d)))*(?:[.,]\\d{1,2}(?!\\d))?', first = /(^|[^\p{L}])k\s?(?:[jJ]|cal)\s*[:.]?\s*\d/iu.test(t) && !/\d\s*k\s?(?:[jJ]|cal)/iu.test(t);
  if (first) take(new RegExp(`(${KJ}|${KC})\\s*[:.]?\\s*(${NUM})`, 'g'), 2, 1); else take(new RegExp(`(${NUM})\\s*\\/?\\s*(${KJ}|${KC})`, 'g'), 1, 2);
  const re = /([<≤~]?)\s*(\d{1,3}(?:\s?[.,]\s?\d{1,3})?)\s*(%|mg|[µμu]g|mcg|kg|ml|g|q(?!\p{L})|9(?=[.,;:]?\s*(?:$|[/(|]))|(?=\D|$))/gu;
  while ((m = re.exec(t))) {
    const at = m.index + m[0].indexOf(m[2]); if (used.some(([c, d]) => at < d && at + m[2].length > c)) continue; if (/[\p{L}\d]/u.test(t[at - 1] || ' ') && !(+m[2] >= 10 && (/^(g|ml)$/.test(m[3]) || +m[2] === 100) && /\p{L}/u.test(t[at - 1]))) continue;
    const u = m[3] === 'q' || m[3] === '9' ? 'g' : m[3], v = +m[2].replace(/\s/g, '').replace(',', '.'); amounts.push({ ...span(p, at, at + m[2].length - 1), v, u, less: !!m[1], plus: /\+\s*$/.test(t.slice(0, at)), i: at, s: m[2], end: m.index + m[0].length, cut: /^\s?[.,]\W*$/.test(t.slice(at + m[2].length)) });
  }
  return { energy, amounts };
}
// A "g" close to its number is easily taken for a 9, sometimes for an 8 or a 0. In a column where others have their unit, the last digit then is the unit.
const LIKE_G = { 9: 1, 8: 0.8, 0: 0.5, 6: 0.4 };
function unstuck(col) {
  const odd = col.filter(n => !n.u && n.s.length > 1), g = n => (n.alt || n.p.alt)?.[n.i + n.s.length - 1]?.find(x => x[0] === 'g' || x[0] === 'q')?.[1] || 0, tail = n => LIKE_G[n.s.at(-1)] || 0, could = n => { const cut = n.s.slice(0, -1); return tail(n) && !/[.,]\s*$/.test(cut) && !(/^0$/.test(cut) && tail(n) < 1); };
  if (!odd.length || col.filter(n => n.u === 'g').length < col.length * 0.2 && odd.filter(n => could(n) && (tail(n) > 0.7 || g(n) > 0.05)).length < col.length * 0.5) return col;
  return col.map(n => { if (!odd.includes(n) || !could(n)) return n; const cut = n.s.slice(0, -1), two = /[.,]\s?\d\d$/.test(n.s) || !/[.,]/.test(n.s) && n.s.length > 2, w = Math.min(1, tail(n) * (two ? 0.95 : 0.7) + g(n)); return { ...n, v: toNum(cut), s: cut, u: 'g', stuck: true, x1: n.x1 - (n.x1 - n.x0) / n.s.length, spare: [[toNum(n.s), Math.max(0.05, (1 - w) * (two ? 0.5 : 1))]], q: n.q * Math.max(0.6, w) }; });
}
// What else a number could be: letters the reader wasn't sure about, and a comma that got lost. Returns [value, how likely, whether both readers say so,
// how many of them saw a comma in it].
function others(n) {
  const r = new Map([[n.v, 1], ...(n.spare || [])]), add = (v, w) => { if (v != null && !isNaN(v)) r.set(v, Math.max(r.get(v) || 0, w)); }, alt = n.alt || n.p.alt, s = n.s, dot = s.search(/[.,]/);
  if (alt) [...s].forEach((c, i) => { for (const [o, w] of alt[n.i + i] || []) if (o !== c && w > 0.02 && /\d/.test(o) && /\d/.test(c)) add(toNum(s.slice(0, i) + o + s.slice(i + 1)), w); });
  if (dot < 0 && !/^k/.test(n.u) && s.length > 1 && s.length < 4) { if (s[0] === '0') { r.clear(); add(+`0.${s.slice(1)}`, 1); } else { add(n.v / 10, 0.06); if (s.length > 2) add(n.v / 100, 0.03); } }
  const all = new Map([...r].map(([v, w]) => [v, w * Math.max(0.3, n.q) * (n.cut ? 0.25 : 1)])), seen = new Map(dot >= 0 ? [[n.v, 1]] : []);
  if (n.also) { const [o, q] = n.also, cut = !o.u && o.s.length > 1 && LIKE_G[o.s.at(-1)] && !/[.,].$/.test(o.s) ? toNum(o.s.slice(0, -1)) : null, v = cut != null && (cut === n.v || n.u) ? cut : o.v; if (/[.,]/.test(o.s)) seen.set(v, (seen.get(v) || 0) + 1); if (v === n.v) n.twice = true; else { all.set(n.v, all.get(n.v) * 0.85); all.set(v, Math.max(all.get(v) || 0, q * 0.4)); } }
  return [...all].map(([v, w]) => [v, w, n.twice && v === n.v && !n.cut, seen.get(v) || 0]);
}

// ---------- The table ----------
// Reads all pieces of one picture. Returns the candidates for each field, which "decide" then weighs against each other.
export function readTable(pieces, every) {
  const ps = mend(level(pieces)); if (!ps.length) return null;
  const H = median(ps.map(p => p.h)), labels = ps.flatMap(p => (p.q < 0.45 ? [] : names(p))), nums = ps.map(numbers), energy = nums.flatMap(n => n.energy), am = nums.flatMap(n => n.amounts);
  // "100 g" in the head of the table. Oil has 100 g of fat, so a name in the same row speaks against it.
  const inRow = (a, b) => near(a.y, b.y, Math.max(a.h, b.h) * 0.55), rowName = n => labels.some(l => l.k !== 'en' && inRow(l, n) && l.x1 <= n.x0 + H), heads = am.filter(n => n.v === 100 && (n.u === 'g' || n.u === 'ml' || (!n.u && /^\W*(?:w|per|je|pro|na|in|za|pour|par)?\s?100\W*$/i.test(n.p.t))) && !rowName(n) && !n.plus), cells = am.filter(n => (n.u === 'g' || n.u === '') && !heads.includes(n));
  // Sweeteners such as maltitol count as carbs but have less energy, so the sum below has to know of them
  const sweet = labels.filter(l => l.k === 'x' && /pol[yi](ol|alc|alk)|itol|eryt/i.test(l.p.t)), pol = among => (sweet.length && among.find(n => sweet.some(l => near(n.y, l.y, H * 0.6) && n.x0 > l.x0))?.v) || 0;
  // Another weight in the head of the table, and no 100 g at all: then the numbers are for a portion
  const served = y => am.some(n => (n.u === 'g' || n.u === 'ml') && n.v > 4 && n.v !== 100 && n.y < y - H * 0.6 && !rowName(n) && !labels.some(l => l.k !== 'en' && l.p === n.p) && n.y > Math.min(...labels.map(l => l.y)) - H * 4);
  const tries = [...byColumn(), byText()].filter(Boolean).map(t => ({ ...t, ...decide([t]) })); tries.sort((a, b) => b.score - a.score); return every ? tries : tries[0] || null;

  // Numbers that stand below each other are a column. Neighbours overlap, also when the column leans.
  function columns() {
    const good = n => n.u === 'g' || /[.,]/.test(n.s), first = Math.min(1e9, ...energy.map(e => e.y)), l = cells.filter(n => (good(n) || n.s.length < 4) && !(first < 1e9 && n.y < first - H * 0.8)).sort((a, b) => a.y - b.y), up = l.map((_, i) => i), top = i => (up[i] === i ? i : (up[i] = top(up[i])));
    l.forEach((a, i) => { for (let j = i + 1; j < l.length; j++) { const b = l[j]; if (b.y - a.y > H * 11) break; if (b.y - a.y < H * 0.5) continue; if (Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > Math.min(a.x1 - a.x0, b.x1 - b.x0) * 0.25) { up[top(j)] = top(i); break; } } });
    const m = new Map(); l.forEach((n, i) => { const k = top(i); if (!m.has(k)) m.set(k, []); m.get(k).push(n); }); return [...m.values()].map(single).filter(c => c.length > 2 && c.filter(good).length >= c.length * 0.4).map(unstuck).sort((a, b) => median(a.map(n => n.x0)) - median(b.map(n => n.x0)));
  }
  // The same number found twice, half a line apart. The one that is better to read stays.
  function single(c) {
    const worth = n => n.q * Math.min(1, n.h / H) + (n.u ? 0.1 : 0) + (/[.,]/.test(n.s) ? 0.1 : 0) + n.s.length * 0.04, out = [];
    for (const n of [...c].sort((a, b) => a.y - b.y)) { const t = out.at(-1); if (t && n.y - t.y < H * 0.5) { if (worth(n) > worth(t)) out[out.length - 1] = n; } else out.push(n); } return out;
  }
  // What the words of a row say together. In one piece of text "added" beats "sugars", and "saturated" beats "fat". Several languages vote.
  function says(l) {
    const by = new Map(), votes = {}; for (const x of l) { if (!by.has(x.p)) by.set(x.p, []); by.get(x.p).push(x); }
    for (const [p, xs] of by) { const k = xs.some(x => x.k === 'x' && x.cost < 0.2) ? 'x' : xs.sort((a, b) => PRIO[a.k] - PRIO[b.k])[0].k, c = Math.min(...xs.map(x => x.cost)), v = votes[k] || (votes[k] = [0, 1]); v[0] += p.q * (1 - c) * Math.min(8, Math.max(...xs.map(x => x.j - x.i + 1))); v[1] = Math.min(v[1], c); }
    const best = Object.entries(votes).sort((a, b) => b[1][0] - a[1][0])[0]; return best && [best[0], best[1][1]];
  }
  // Which number belongs to which row. Every pack lists the rows in the same order, and the names stand beside the numbers, so both are weighed together:
  // going down the column, each number is given the next row it fits best, or none. A name may run over several lines, with its number at any of them.
  // On a bent pack the numbers may also stand a little higher or lower than their names, at the top perhaps more than at the bottom: some such shifts are
  // tried. Returns the best few ways, each [{ row: [number, how sure] }, how much worse than the best]. The energy then decides between them.
  function rows(col) {
    const x = median(col.map(n => n.x0)), left = labels.filter(l => l.x0 < x), nums = [...col].sort((a, b) => a.y - b.y), ys = nums.map(n => n.y), P = median(ys.slice(1).map((y, i) => y - ys[i]).filter(d => d > H * 0.6)) || H * 1.3, top = ys[0], high = Math.max(ys.at(-1) - top, 1);
    // Lines of writing beside the column, and what they say. Lines that say nothing may be the second half of the name above or the first half of the one below.
    const lines = []; for (const b of [...left.map(l => ({ y: l.y, l })), ...ps.filter(p => p.q > 0.45 && p.x - p.w / 2 < x && !/\d/.test(p.t) && /\p{L}{3}/u.test(p.t) && !labels.some(l => l.p === p)).map(p => ({ y: p.y }))].sort((a, b) => a.y - b.y)) { const t = lines.at(-1); if (t && b.y - t.y < H * 0.45) { t.n++; t.y += (b.y - t.y) / t.n; if (b.l) t.l.push(b.l); } else lines.push({ y: b.y, n: 1, l: b.l ? [b.l] : [] }); }
    const blocks = []; let blank = null; for (const t of lines) { const last = blocks.at(-1), k = last?.more && t.y - last.low < H * 1.5 && says(t.l)?.[0] === 'sug' ? [last.k, 1 - last.w] : says(t.l); if (!k) { if (last && t.y - last.low < H * 2) last.low = t.y; blank = blank ?? t.y; continue; } if (last && last.k === k[0] && t.y - last.low < H * 2) { last.y1 = last.low = t.y; last.w = Math.max(last.w, 1 - k[1]); } else blocks.push({ k: k[0], more: k[0] === 'x' && t.l.some(l => l.k === 'x' && ADDED.test(l.p.t)) && !t.l.some(l => l.k === 'sug'), y0: t.y, y1: t.y, high: blank != null && t.y - blank < H * 4 ? blank : t.y, low: t.y, w: 1 - k[1] }); blank = null; }
    const close = (d, far) => Math.max(0, 1 - Math.max(0, d / H - 0.3) * far), out = y => b => { const d = Math.max(0, b.y0 - y, y - b.y1); return b.w * ('xyen'.includes(b.k) ? close(d, 2) : Math.max(close(d, 0.75), 0.6 * close(Math.max(0, b.high - y, y - b.low), 1.5))); };
    const NEED = { f: 0.2, sat: 0.15, c: 0.2, sug: 0.15, fib: 0.02, p: 0.2, salt: 0.15 };
    const lay = (order, off) => {
      const n = order.length, m = nums.length, has = order.map(k => Math.max(0, ...blocks.filter(b => b.k === k).map(b => b.w))), skip = [0]; order.forEach((k, i) => skip.push(skip[i] + NEED[k] + has[i] * 0.25));
      const gain = nums.map(u => { const y = u.y - off(u.y), e = blocks.map(out(y)), by = {}; blocks.forEach((b, i) => { by[b.k] = Math.max(by[b.k] || 0, e[i]); }); const rest = k => Math.max(0, ...Object.entries(by).filter(([j]) => j !== k).map(x => x[1])); return [-rest('-') * 0.7 + Math.max(by.x || 0, by.y || 0, by.en || 0) * 1.5 - 0.04, ...order.map(k => (by[k] || 0) - Math.max(0, rest(k) - (by[k] || 0)) * 0.7 + 0.05)]; });
      // S[j][i]: the best for the first j numbers when row i was the last one given (0: none yet)
      let S = new Float64Array(n + 1).fill(-1e9); S[0] = 0; const from = []; for (let j = 0; j < m; j++) { const T = new Float64Array(n + 1), B = new Int8Array(n + 1); for (let i = 0; i <= n; i++) { T[i] = S[i] + gain[j][0]; B[i] = -1; if (i) for (let h = 0; h < i; h++) { const s = S[h] + gain[j][i] - (skip[i - 1] - skip[h]); if (s > T[i]) { T[i] = s; B[i] = h; } } } S = T; from.push(B); }
      let i = 0, best = -1e9; for (let h = 0; h <= n; h++) { const s = S[h] - (skip[n] - skip[h]); if (s > best) { best = s; i = h; } } return { s: best, r: () => { const r = {}; for (let j = m - 1; j >= 0; j--) { const h = from[j][i]; if (h < 0) continue; const k = order[i - 1]; r[k] = [nums[j], 1 + 2 * Math.min(1, Math.max(0, gain[j][i]))]; i = h; } return r; } };
    };
    const step = H / 4, gaps = half => [0, ...new Set(blocks.flatMap(b => nums.filter(half).flatMap(n => [n.y - b.y0, n.y - b.y1].map(d => Math.round(d / step) * step))).filter(d => d && Math.abs(d) < P * 1.3))], up = gaps(n => n.y < top + high * 0.45), down = gaps(n => n.y > top + high * 0.55), ways = [];
    // The energy stands beside its name too, and both are easy to read. So a shift that tears these two apart is hardly right.
    const en = labels.filter(l => l.k === 'en'), torn = off => (en.length && energy.length ? Math.max(0, Math.min(...energy.flatMap(e => en.map(l => Math.abs(e.y - off(e.y) - l.y)))) / H - 0.5) * 0.8 : 0);
    for (const [q, order] of ORDERS.entries()) for (const d of up) for (const e of down) { if (Math.abs(d - e) > P * 1.3) continue; const off = y => d + (e - d) * (y - top) / high, l = lay(order, off); l.s -= torn(off) + (Math.abs(d) + Math.abs(e)) / P * 0.7 + Math.abs(d - e) / P * 0.2 + (d || e ? 0.25 : 0) + (q ? 0.4 : 0); ways.push(l); }
    ways.sort((a, b) => b.s - a.s); const seen = new Set(), res = []; for (const w of ways) { if (res.length > 3 || w.s < ways[0].s - 2) break; const r = w.r(), key = Object.entries(r).map(([k, [n]]) => k + nums.indexOf(n)).join(); if (seen.has(key) || Object.keys(r).length < 2) continue; seen.add(key); res.push([r, ways[0].s - w.s]); } return res.length ? res : [[{}, 0]];
  }
  function byColumn() {
    const cols = columns(); if (!cols.length) return []; const laid = cols.map(rows), got = laid.map(l => l[0][0]), names = cols.map((c, i) => Object.keys(got[i]).length), most = Math.max(...names); if (most < 2) return [];
    const mid = c => [Math.min(...c.map(n => n.x0)), Math.max(...c.map(n => n.x1))], over = (a, c) => { const [x0, x1] = mid(c); return Math.min(a.x1, x1 + H) - Math.max(a.x0, x0 - H); }, full = cols.map((c, i) => i).filter(i => names[i] >= Math.max(2, most * 0.6)), headed = cols.map((c, i) => i).filter(i => names[i] > 2).filter(i => heads.some(h => over(h, cols[i]) > 0 && h.y < cols[i][Math.min(2, cols[i].length - 1)].y));
    // "2183 kJ / 523 kcal" stays together
    const pairOf = new Map(); for (const p of new Set(energy.map(e => e.p))) { const l = energy.filter(e => e.p === p).sort((a, b) => a.x0 - b.x0); for (let k = 0; k < l.length; k++) { const two = l[k + 1] && l[k + 1].u !== l[k].u, g = { x0: l[k].x0, x1: l[two ? k + 1 : k].x1 }; pairOf.set(l[k], g); if (two) pairOf.set(l[++k], g); } }
    const order = (headed.length ? headed : full).slice(0, 3);      // Once a column says 100 g, no other one will do
    return order.flatMap((i, rank) => laid[i].map(([r, worse]) => {
      const col = cols[i], [x0, x1] = mid(col), first = col[0].y, en = energy.filter(e => e.y < first + H * 0.5 || labels.some(l => l.k === 'en' && near(l.y, e.y, H * 2.6))), mine = en.filter(e => belongs(e, i)).sort((a, b) => closeTo(pairOf.get(a), col) - closeTo(pairOf.get(b), col));
      const head = heads.find(h => over(h, col) > 0) || heads[0], above = am.filter(n => (n.u === 'g' || n.u === 'ml') && n.v !== 100 && n.v > 4 && n.y < first - H * 0.6 && over(n, col) > H * 0.3 && !rowName(n)), part = !heads.some(h => over(h, col) > 0) && (above.length > 0 || (!heads.length && served(first)));
      const ratio = portions(r);
      // Where the reader wavers, the column for a portion decides: 21 or 2.1, when a portion of 30 g has 0.6?
      const choose = (k, l) => {
        if (!ratio || Object.keys(ratio.ok).length < 3 || !ratio.row[k].length) return l; const go = (v, m, y, s) => goes(ratio.r, { v, s: n2s(v) }, { ...m, v: y, s }), fit = l.map(([v]) => ratio.row[k].some(m => others(m).some(([y, w]) => w > 0.3 && go(v, m, y, n2s(y))))), i = l.findIndex(x => x[0] === top(l));
        // The portion may have lost its comma as well: 18 then speaks for 60, though 6.0 was seen. So it only decides if that isn't possible.
        if (!fit.some(Boolean) || fit[i] || (l[i][3] && ratio.row[k].some(m => !/[.,]/.test(m.s) && go(l[i][0], m, m.v / 10, '0.1')))) return l;
        return l.map(([v, w, t, d], i) => (fit[i] ? [v, Math.max(w, 0.7), t, d] : [v, w * 0.25, false, d]));
      };
      const cand = Object.fromEntries(Object.entries(r).map(([k, [n, w]]) => [k, choose(k, others(n)).map(([v, q, t, d]) => [v, q * (w / 3), t, d])])), ok = {}, not = {};
      if (ratio) for (const k of Object.keys(cand)) { const v = top(cand[k]), same = v === r[k][0].v; if (same ? ratio.ok.includes(k) : ratio.row[k].some(m => goes(ratio.r, { v, s: n2s(v) }, m))) ok[k] = v; else if (same && ratio.not.includes(k)) not[k] = v; }
      return { how: 'column', cand, energy: pairs(mine), per: head?.u || 'g', headed: !!head, part, pol: pol(col), less: (rank ? (headed.length ? 9 : 4) + rank * 2 : 0) + (part ? 8 : 0) + worse * 5, laid: worse < 0.4, ...(ratio && { ratio: { r: ratio.r, ok, not } }), places: Object.fromEntries(Object.entries(r).map(([k, [n]]) => [k, n])), used: from([...col, ...mine, ...(head ? [head] : [])]) };
    }));
    function closeTo(e, c) { const [a, b] = mid(c), m = Math.abs((e.x0 + e.x1) / 2 - (a + b) / 2); return m < H ? 0 : Math.min(m, Math.abs(e.x1 - b), Math.abs(e.x0 - a)); }
    // Which column an energy is for. As many side by side as there are columns: from left to right. Otherwise the closest one.
    function belongs(e, i) { const g = pairOf.get(e), line = [...new Set(energy.filter(o => near(o.y, e.y, H * 0.6)).map(o => pairOf.get(o)))].sort((a, b) => a.x0 - b.x0); return full.length > 1 && line.length === full.length ? full[line.indexOf(g)] === i : !full.some(j => j !== i && closeTo(g, cols[j]) < closeTo(g, cols[i]) - H * 0.2); }
    // The same numbers stand there once more for a portion. What part of 100 is that, and which values agree? This goes along the rows, so the other
    // column needn't be complete.
    function portions(r) {
      const ks = Object.keys(r), row = Object.fromEntries(ks.map(k => { const n = r[k][0]; return [k, am.filter(m => (m.u === 'g' || (!m.u && /[.,]/.test(m.s))) && near(m.y, n.y, H * 0.65) && (m.x0 > n.x1 || m.x1 < n.x0))]; })); let best = null;
      for (const k of ks) for (const m of row[k]) { const n = r[k][0], q = m.v / n.v; if (!(q > 0.015 && q < 4)) continue; const ok = ks.filter(j => r[j][0].v > 0 && row[j].some(y => goes(q, r[j][0], y))), weight = sum(ok.map(j => Math.min(3, r[j][0].v / step(r[j][0]) / 10))); if (!best || weight > best.weight) best = { r: q, ok, weight }; }
      if (!best || best.ok.length < 2) return null; const hits = best.ok.flatMap(j => row[j].filter(y => goes(best.r, r[j][0], y))), x0 = Math.min(...hits.map(y => y.x0)) - H * 1.5, x1 = Math.max(...hits.map(y => y.x1)) + H * 1.5, there = k => row[k].filter(y => y.x1 > x0 && y.x0 < x1), zero = ks.filter(k => r[k][0].v === 0 && there(k).some(y => y.v === 0 || y.less));
      return { r: best.r, row, ok: [...best.ok, ...zero], not: ks.filter(k => !best.ok.includes(k) && !zero.includes(k) && there(k).length && !there(k).some(y => [y.v, ...(/[.,]/.test(y.s) ? [] : [y.v / 10])].some(v => near(v, r[k][0].v * best.r, step(y) * (v === y.v ? 2 : 0.2) + r[k][0].v * best.r * 0.15)))) };          // Packs round a portion as they like, so only one that is far off speaks against a number
    }
  }
  // Written as a text: every name is followed by its number, not much further on
  function byText() {
    const lines = []; for (const p of [...ps].sort((a, b) => a.y - b.y)) { const l = lines.find(l => near(l.y, p.y, H * 0.5)); if (l) { l.ps.push(p); } else lines.push({ y: p.y, ps: [p] }); }
    let chars = 0; const flow = lines.flatMap(l => l.ps.sort((a, b) => a.x - b.x)).flatMap(p => { const n = nums[ps.indexOf(p)], c = chars; chars += p.t.length + 1; return [...labels.filter(l => l.p === p).map(l => ({ x: l.x0, name: l, c: c + l.j })), ...n.amounts.filter(a => cells.includes(a)).map(a => ({ x: a.x0, num: a, c: c + a.i })), ...n.energy.map(e => ({ x: e.x0, en: e }))].sort((a, b) => a.x - b.x); });
    const r = {}; let k = null, far = 0, e = [], on = !flow.some(x => x.en); for (const x of flow) { if (x.en) on = true; if (!on) continue; if (x.name) { if (!(k === 'sat' && x.name.k === 'f')) k = x.name.k; far = x.c + 26; } else if (x.en) e.push(x.en); else if (k && k !== 'en') { if (x.c < far && !'xy'.includes(k) && !r[k] && (x.num.u === 'g' || /[.,]/.test(x.num.s))) r[k] = x.num; k = null; } }
    if (Object.keys(r).length < 3) return null; const own = Object.values(r).filter(n => labels.some(l => l.p === n.p)).length / Object.keys(r).length; return { how: 'text', cand: Object.fromEntries(Object.entries(r).map(([k, n]) => [k, others(n).map(([v, q, t, d]) => [v, q * 0.9, t, d])])), energy: pairs(e), per: heads.find(h => h.u)?.u || 'g', headed: !!heads.length, part: !heads.length && served(Math.min(1e9, ...energy.map(x => x.y)) + H), pol: pol(cells), less: own > 0.4 ? 1 : 5, laid: own > 0.4, places: r, used: from([...labels, ...e, ...Object.values(r)]) };      // In a sentence, name and number are in one piece
  }
}
const from = l => [...new Set(l.flatMap(n => [n.p.n, ...(n.p.more || [])]))], top = l => l.reduce((a, b) => (b[1] > a[1] ? b : a))[0];
const ADDED = /to[ce]gev|added|dodan|zuges|ajout|tilsat/i;                // "Added sugars" may run over two lines
const PRIO = { sat: 0, sug: 1, c: 2, fib: 3, p: 4, salt: 5, f: 6, x: 7, y: 8, en: 9 }, ORDERS = [['f', 'sat', 'c', 'sug', 'fib', 'p', 'salt'], ['p', 'c', 'sug', 'f', 'sat', 'fib', 'salt'], ['f', 'sat', 'c', 'fib', 'sug', 'p', 'salt'], ['f', 'sat', 'c', 'sug', 'p', 'fib', 'salt']];
// Whether y for a portion goes with n for 100 g, when a portion is the part q of it. Both are rounded.
const step = n => (/[.,]\s?\d\d/.test(n.s) ? 0.01 : /[.,]/.test(n.s) ? 0.1 : 1), n2s = v => String(v), goes = (q, n, y) => (y.less ? n.v * q <= y.v * 1.15 : Math.abs(y.v - n.v * q) <= (step(n) * q + step(y)) * 0.56);
// kJ and kcal that belong together: 1 kcal is 4.184 kJ. The ones that stand closest to the column come first.
function pairs(l) {
  const out = [], kj = l.filter(e => e.u === 'kj'), kc = l.filter(e => e.u === 'kcal'), fits = (a, b) => Math.abs(a / b - 4.184) < 0.09 + 2.6 / b;
  kj.forEach((a, i) => kc.forEach((b, j) => { if (fits(a.v, b.v)) out.push([a.v, b.v, 1 / (1 + Math.max(i, j) * 0.7)]); })); if (!out.length) for (const a of kj) for (const b of kc) for (const [v, w] of others(a)) for (const [u, z] of others(b)) if (u > 4 && fits(v, u)) out.push([v, u, w * z * 0.8]);
  kc.forEach((b, j) => others(b).forEach(([u, z]) => out.push([null, u, z * 0.5 / (1 + j)]))); if (!kc.length) kj.forEach((a, i) => others(a).forEach(([v, w]) => out.push([v, null, w * 0.5 / (1 + i)]))); return out.sort((a, b) => b[2] - a[2]).slice(0, 8);
}
// ---------- Weighing ----------
const MOST = { f: 100, sat: 100, c: 100, sug: 100, fib: 70, p: 95, salt: 60 };
// Looks at the same table agree on most numbers. One that slipped into the column for a portion, or shows another pack, would only confuse. It stays out.
const alike = (a, b) => { let y = 0, n = 0; for (const k of FIELDS) if (a.v?.[k] != null && b.v?.[k] != null) { if (a.v[k] === b.v[k]) y++; else n++; } return n < 2 || y >= n; };
function together(reads) {
  const groups = []; for (const r of reads) { const g = groups.find(g => g.filter(q => alike(q, r)).length * 2 >= g.length); if (g) g.push(r); else groups.push([r]); }
  const worth = g => sum(g.map(r => Math.max(0.1, r.score || 0))); return groups.reduce((a, b) => (worth(b) >= worth(a) ? b : a));
}
// Picks the numbers that fit together best, from one picture or from several. Energy has to fit protein, carbs, fat and fibre, a part can't be more than
// the whole, and all together can't be more than 100 g. "sure" says which fields are beyond doubt.
export function decide(all) {
  const reads = all.length > 1 ? together(all) : all, L = {}, E = new Map(), V = {}, dots = {}, lost = {}, first = reads[0], count = (o, k, v, n) => { const m = o[k] || (o[k] = new Map()); m.set(v, (m.get(v) || 0) + n); }, voted = (k, v) => V[k]?.get(v) || 0, backs = (k, v) => voted(k, v) > 0 && ![...(V[k] || [])].some(([x, n]) => x !== v && n >= voted(k, v));
  for (const r of reads) {
    for (const [k, l] of Object.entries(r.cand)) for (const [v, w, , d] of l) if (v <= MOST[k]) { count(L, k, v, w); if (d) count(dots, k, v, d); }
    for (const [a, b, w] of r.energy) { const key = `${a}|${b}`; E.set(key, [a, b, (E.get(key)?.[2] || 0) + w]); } if (r.laid !== false && r.fits !== false) { for (const [k, v] of Object.entries(r.ratio?.ok || {})) count(V, k, v, 1); for (const [k, v] of Object.entries(r.ratio?.not || {})) count(V, k, v, -1); }
  }
  for (const [k, m] of Object.entries(V)) for (const [v, n] of m) if (n && L[k]?.has(v)) L[k].set(v, L[k].get(v) * (n > 0 ? 1.3 : 0.6));
  // A comma is a small thing. It gets lost far more often than a reader makes one up, so 2.5 seen once counts as much as 25 seen three times.
  for (const [k, m] of Object.entries(L)) for (const [v, w] of [...m]) if (!dots[k]?.get(v) && !(voted(k, v) > 0)) for (const a of [v / 10, v / 100].map(x => +x.toFixed(3))) if (dots[k]?.get(a) && m.get(a) < w * 1.05) { m.set(a, w * 1.05); if (dots[k].get(a) < 2) lost[k] = a; }
  // Hardly anything holds more than 6 g of salt, and nothing else would notice that a comma got lost: "24 g" is more likely to be 2,4
  const salt = L.salt; if (salt) { const top = [...salt].sort((a, b) => b[1] - a[1])[0], less = voted('salt', top[0]) > 0 ? null : top[0] >= 6 && [top[0] / 10, top[0] / 100].map(x => +x.toFixed(3)).find(x => salt.has(x)); if (less) salt.set(less, top[1] * 1.01); }
  const ln = (w, top) => Math.log(w / top + 0.004), list = (k, n = 6) => { const m = [...(L[k] || [])].sort((a, b) => b[1] - a[1]).slice(0, n); return m.length ? m.map(([v, w]) => [v, ln(w, m[0][1])]) : [[null, 0]]; };
  const en = [...E.values()].sort((a, b) => b[2] - a[2]).slice(0, 8), eTop = en[0]?.[2] || 1, EN = [...en.map(([a, b, w]) => [a, b, ln(w, eTop) * 0.8]), [null, null, en.length ? -4 : -1]];
  // How well the energy fits: the gap, measured by how much the rounded numbers on a pack can make up. A pack may leave out the fibre. Sweeteners (pol)
  // are carbs with less energy, and how much less depends on the kind.
  const pol = first.pol || 0, fine = v => (v >= 10 && Number.isInteger(v) ? 1 : v && Number.isInteger(v) ? 0.5 : 0.1);
  const gap = (f, c, p, fib, kcal) => { const less = 4 * Math.min(pol, c), d = kcal - 9 * f - 4 * c - 4 * p - 2 * (fib || 0), room = 1.5 + kcal * 0.012 + (9 * fine(f) + 4 * fine(c) + 4 * fine(p)) / 2; if (d > 0 && fib == null) { const x = Math.min(16, d); return Math.max((d - x) / room + x / 16, Math.min(1, x / room) * 0.5); } return (d > 0 ? d : Math.max(0, -d - less)) / room; }, mix = [];
  for (const [f, wf] of list('f')) for (const [c, wc] of list('c')) for (const [p, wp] of list('p')) for (const [fib, wb] of list('fib', 4)) {
    if ((f || 0) + (c || 0) + (p || 0) + (fib || 0) > 104) continue; const w = wf + wc + wp + wb;
    for (const [kj, kcal, we] of EN) { const k = kcal ?? (kj ? kj / 4.184 : null), d = k != null && f != null && c != null && p != null ? gap(f, c, p, fib, k) : null; mix.push({ s: w + we + (d == null ? 0 : 2 - Math.min(d, 8)), f, c, p, fib, kj, kcal: k, d }); }
  }
  if (!mix.length) return { v: {}, sure: {}, fits: false, score: 0 };
  mix.sort((a, b) => b.s - a.s); const best = mix[0], lead = {}; for (const k of ['f', 'c', 'p', 'fib', 'kcal']) lead[k] = best.s - (mix.find(x => x[k] !== best[k])?.s ?? -9);
  const v = { kcal: best.kcal == null ? null : Math.round(best.kcal), f: best.f, c: best.c, p: best.p, fib: best.fib }, fits = best.d != null && best.d <= 1.4, part = (k, whole) => { const l = list(k).filter(([x]) => x == null || whole == null || x <= whole + 0.11); v[k] = l[0]?.[0] ?? null; lead[k] = l.length > 1 ? l[0][1] - l[1][1] : 3; }; part('sat', best.f); part('sug', best.c); part('salt', null);
  // Beyond doubt is what a second witness confirms: the column for a portion, the other reader, or another look. And nothing else may come close, neither
  // another number nor another way to lay names and numbers side by side.
  const laid = reads.filter(r => r.laid !== false), sure = {}, looks = k => laid.filter(r => r.cand[k]?.length && top(r.cand[k]) === v[k]).length, twice = k => laid.some(r => r.cand[k]?.some(([x, , t]) => t && x === v[k])), weight = k => (L[k]?.get(v[k]) || 0) / reads.length;
  for (const k of ['f', 'c', 'p', 'fib', 'sat', 'sug', 'salt']) sure[k] = v[k] != null && fits && laid.length > 0 && (backs(k, v[k]) || (lead[k] > 0.7 && weight(k) > 0.45 && (twice(k) || looks(k) > 2) && (!(voted(k, v[k]) < 0) || looks(k) > 2) && ('fcp'.includes(k) || lost[k] !== v[k])));
  // Carbs and protein hold the same energy, so what one has too much may hide what the other lacks. As long as one of the three is in doubt, so are the others.
  if (!(sure.f && sure.c && sure.p)) sure.f = sure.c = sure.p = false;
  sure.kcal = fits && best.kcal != null && (best.kj != null ? sure.f || (en[0][0] === best.kj && en[0][1] === best.kcal) : sure.f && lead.kcal > 0.7);
  // Nothing notices a comma that got lost in the salt, and hardly anything has that much. And what stands under "30 g" isn't for 100 g at all.
  if (v.salt >= 6 && !backs('salt', v.salt)) sure.salt = false; if (reads.some(r => r.part)) for (const k of FIELDS) sure[k] = false;
  const n = FIELDS.filter(k => v[k] != null).length, backed = FIELDS.filter(k => voted(k, v[k]) > 0).length; return { v, sure, fits, per: first.per, head: reads.some(r => r.headed), kj: best.kj, looks: reads.length, score: n + (fits ? 6 : 0) + FIELDS.filter(k => sure[k]).length + backed * 0.5 + (first.headed ? 1 : 0) - (first.less || 0) };
}
// What counts as all of it: energy and the three that make it up fit together, there are more than five values, and none of them is doubtful
export const whole = r => r.fits && ['kcal', 'f', 'c', 'p'].every(k => r.sure[k]) && FIELDS.filter(k => r.v[k] != null).length > 5 && FIELDS.every(k => r.v[k] == null || r.sure[k]);
