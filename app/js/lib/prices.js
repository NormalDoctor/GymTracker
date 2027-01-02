// What food costs. Kept as kv "prices": { food id: [money, quantity, unit] }, apart from the foods, so a price doesn't turn a ready-made food into a changed one.
// Everything is worked out with the prices of today, also for days in the past.
import * as S from '../store.js';
import * as F from './food.js';
import { big, trim } from './util.js';

// The sign, and whether it stands behind the number
export const MONEY = { PLN: ['zł', 1], EUR: ['€'], USD: ['$'], GBP: ['£'], CHF: ['CHF', 1], CZK: ['Kč', 1], SEK: ['kr', 1], NOK: ['kr', 1], DKK: ['kr', 1], HUF: ['Ft', 1], RON: ['lei', 1], UAH: ['₴', 1] };
const ZONES = { 'Europe/Warsaw': 'PLN', 'Europe/London': 'GBP', 'Europe/Zurich': 'CHF', 'Europe/Prague': 'CZK', 'Europe/Stockholm': 'SEK', 'Europe/Oslo': 'NOK', 'Europe/Copenhagen': 'DKK', 'Europe/Budapest': 'HUF', 'Europe/Bucharest': 'RON', 'Europe/Kyiv': 'UAH', 'Europe/Kiev': 'UAH' };
const guess = () => { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return ZONES[z] || (z.startsWith('America/') ? 'USD' : 'EUR'); };
export const currency = () => (MONEY[S.settings().currency] ? S.settings().currency : guess());
export const sign = () => MONEY[currency()][0];
export const money = v => { const [s, behind] = MONEY[currency()], t = v >= 1000 ? big(v) : v >= 100 ? String(Math.round(v)) : v.toFixed(2); return behind ? `${t} ${s}` : `${s}${t}`; };

const all = () => S.getKV('prices') || {}, unitG = (f, u) => (u === 'kg' || u === 'l' ? 1000 : F.unitG(f, u));
export const priceOf = id => all()[id] || null, any = () => Object.keys(all()).length > 0;
export const setPrice = (id, v, q, u) => { const p = { ...all() }; if (v > 0 && q > 0) p[id] = [v, q, u]; else delete p[id]; S.setKV('prices', p); };
export const units = f => (f.u === 'pc' ? F.units(f) : [[f.u === 'ml' ? 'l' : 'kg', 1000], ...F.units(f)]);
export const forText = (f, q, u) => (['kg', 'l'].includes(u) ? `${trim(q)} ${u}` : F.amountLong(f, q, u));
// How it is usually sold: a pack, ten eggs, a kilo, a litre
export function usual(f) {
  const pack = f.brand && (f.por || []).filter(x => /tub|bottle|pack|bag|can|carton|bar|jar|box|mini/.test(x[0])).pop(); if (pack) return [1, pack[0]];
  if (f.u === 'pc') return [1, F.base(f)]; if (f.cat === 'egg' && f.por?.[0]) return [10, f.por[0][0]];
  return [1, f.u === 'ml' ? 'l' : 'kg'];
}
const own = id => { const p = all()[id], f = p && S.foodById(id), g = f ? p[1] * unitG(f, p[2]) : 0; return g > 0 ? p[0] / g : null; };
const kinds = () => S.keep('kinds', ['foods'], () => { const m = new Map(); for (const f of S.foods().values()) if (f.kind) m.set(f.kind, [...(m.get(f.kind) || []), f]); return m; });
// What one gram, millilitre or piece costs: its own price, else that of the raw food, else of the same kind. { v, from: the food the price is for }
export const rate = id => S.keep('rate:' + id, ['kv', 'foods'], () => {
  const f = S.foodById(id); if (!f) return null; let v = own(id); if (v != null) return { v, from: f };
  const [raw, g] = F.toBuy(id, 100); if (raw !== id && (v = own(raw)) != null) return { v: (v * g) / 100, from: S.foodById(raw) };
  if (f.kind && f.u !== 'pc' && (v = own(f.kind)) != null) return { v, from: S.foodById(f.kind) };
  const l = (kinds().get(id) || []).filter(k => k.u === f.u).map(k => [own(k.id), k]).filter(x => x[0] != null); return l.length ? { v: l.reduce((a, x) => a + x[0], 0) / l.length, from: l[0][1] } : null;
});
export const cost = (id, g) => { if (F.isWater({ f: id })) return 0; const r = rate(id); return r ? r.v * g : null; };
// A recipe: { v: all of it, per: one portion, miss: ids without a price }
const costOf = r => { let v = 0; const miss = []; for (const i of r.items || []) { if (!i.f || !S.foodById(i.f)) continue; const c = cost(i.f, F.itemG(i)); if (c == null) miss.push(i.f); else v += c; } return { v, per: v / (r.serves || 1), miss }; };
export const recipeCost = r => S.keep('rcost:' + r.id, ['kv', 'foods', 'recipes'], () => costOf(r));
// Something logged: { v, miss }. Quick entries have no price.
export function entryCost(e) {
  if (e.f) { const v = cost(e.f, e.g); return { v: v || 0, miss: v == null ? [e.f] : [] }; }
  const r = e.r && S.recipe(e.r); if (!r) return { v: 0, miss: [null] };
  const c = e.mix ? costOf(F.dishOf(e)) : recipeCost(r), g = F.dishInfo(e).g; return { v: g ? (c.v * e.g) / g : 0, miss: c.miss };
}
export const total = list => { let v = 0; const miss = new Set(); for (const e of list) { const c = entryCost(e); v += c.v; c.miss.forEach(x => miss.add(x)); } return { v, miss: [...miss] }; };
export const dayCost = date => S.keep('dcost:' + date, ['kv', 'foods', 'recipes', 'meals'], () => total(S.mealsOn(date).filter(e => !e.plan)));
// What 100 g of protein cost, for foods that are eaten for it
export const proteinCost = f => { const r = rate(f.id), p = F.nutOf(f, f.u === 'pc' ? 1 : 100).p; return r && p >= (f.u === 'pc' ? 3 : 5) ? (r.v * (f.u === 'pc' ? 1 : 100) * 100) / p : null; };
// The foods worth a price: what you ate lately, what your recipes need, what is on the list. As you buy them, the most used first.
export function wanted(days = 90) {
  const n = new Map(), since = Date.now() - days * 864e5, put = (id, k) => { if (!S.foodById(id) || F.isWater({ f: id })) return; const b = F.toBuy(id, 100)[0]; n.set(b, (n.get(b) || 0) + k); }, dish = (r, k) => (r?.items || []).forEach(i => i.f && put(i.f, k));
  for (const e of S.allMeals().values()) if (!e.plan && (e.at || 0) > since) { if (e.f) put(e.f, 1); else if (e.r) dish(F.dishOf(e), 1); }
  for (const r of S.recipes().values()) if (S.isMine(r) || r.star) dish(r, 0.5); for (const x of S.shopping()) if (x.f) put(x.f, 0.5);
  return [...n].sort((a, b) => b[1] - a[1]).map(x => S.foodById(x[0]));
}
