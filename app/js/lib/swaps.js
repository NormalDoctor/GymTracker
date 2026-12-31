// Foods that can stand in for another one: the same kind first, then those of the same category whose calories come from about the same places.
import * as S from '../store.js';
import * as F from './food.js';
import { byName } from './util.js';

const kindOf = f => f.kind || f.id, NEXT = { meat: ['fish', 'cold'], fish: ['meat'], cold: ['meat'], legume: ['meat'], grain: ['bread'], bread: ['grain'], fat: ['nut'] };
const label = f => f.raw || f.n;                                                 // What the label says is enough here, and quicker
// Protein, carbs, fat and alcohol as parts of the calories
const parts = n => { const e = F.energyParts(n), k = n.kcal || 1; return [e.p / k, (e.c + e.fib) / k, e.f / k, e.alc / k]; };

// { known: what you ate before or starred, more: the others }. The closest come first.
export function similarFoods(f, { skip = [] } = {}) {
  const out = { known: [], more: [] }, n = f && label(f); if (!(n?.kcal > 0)) return out;
  const mine = parts(n), use = F.lastUse(), tags = f.recipe ? S.recipe(f.id)?.tags || [] : null;
  const pool = tags ? S.visible('recipes', S.recipes()).filter(r => r.items?.some(i => i.f)).map(r => ({ o: r, f: F.recipeFood(r), extra: r.tags?.some(t => tags.includes(t)) ? 0.12 : 0 })) : S.visible('foods', S.foods()).filter(o => kindOf(o) === kindOf(f) || o.cat === f.cat || NEXT[f.cat]?.includes(o.cat)).map(o => ({ o, f: o, extra: kindOf(o) === kindOf(f) ? 0.25 : o.cat === f.cat ? 0 : -0.12 }));
  for (const { o, f: x, extra } of pool) {
    const m = label(x); if (o.id === f.id || skip.includes(o.id) || !(m?.kcal > 0)) continue;
    const off = parts(m).reduce((a, v, i) => a + Math.abs(v - mine[i]), 0) / 2, dense = (x.u === 'pc') !== (f.u === 'pc') ? 0.1 : Math.min(0.3, Math.abs(Math.log(m.kcal / n.kcal)) * 0.18), at = 1 - off - dense + extra; if (at < 0.7) continue;
    (use.has(o.id) || o.star ? out.known : out.more).push({ o, f: x, at });
  }
  for (const k in out) out[k].sort((a, b) => (b.o.star ? 0.04 : 0) - (a.o.star ? 0.04 : 0) + (b.at - a.at) || byName(a.o, b.o));
  return out;
}
// Nobody sells you 0.86 of a burger. So from a restaurant it's the size and the number that come closest, as long as that is close enough.
export const whole = x => x.src === 'r' && x.u !== 'pc' && x.por?.length > 0;
function portions(x, want, by) {
  let best = null; for (const [u, g] of x.por) { const one = F.nutOf(x, g)[by] || 0, q = one > 0 && Math.max(1, Math.round(want / one)), off = q && Math.abs(Math.log((q * one) / want)) + q / 1000; if (q && q <= 4 && off < Math.log(1.5) && !(off >= best?.off)) best = { q, u, off }; }
  return best && { q: best.q, u: best.u };
}
// As much of x as holds the same calories (by: kcal) or the same protein (by: p) as g of f. What has next to none of it is matched by weight.
// Nothing when that would be an amount nobody eats, such as 200 g of chives.
export function matched(x, f, g, by) {
  const want = F.nutOf(f, g)[by] || 0, few = want < (by === 'p' ? 1 : 5); if (whole(x)) return few ? F.shownAs(x) : portions(x, want, by);
  const a = few ? { q: g, u: x.u || 'g' } : F.amountFor(x, by, want); if (!a || (few && (x.recipe || x.u === 'pc'))) return null;
  const q = ['g', 'ml'].includes(a.u) ? (a.q >= 10 ? Math.round(a.q) : a.q) : Math.max(0.5, Math.round(a.q * 4) / 4), por = (x.por || []).map(y => y[1]), most = Math.min(f.u === 'pc' ? 1500 : Math.max(1200, g * 4), por.length && !x.recipe ? Math.max(12 * por[0], 2 * Math.max(...por)) : 1e9); return q > 0 && (x.u === 'pc' ? q <= 20 : F.toG(x, q, a.u) <= most) ? { q, u: a.u } : null;
}
