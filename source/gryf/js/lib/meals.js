// How a day of eating is split: the ways to choose from, the sections of one day, and what they are called.
// Every section has an id that never changes, and entries point to it. So what you logged follows along when you rename a section
// or pick another way. The ids overlap on purpose: breakfast, lunch and dinner turn into Meal 1, 2 and 3, and back.
import * as S from '../store.js';
import { plus, ymd } from './util.js';

const FIRST = ['breakfast', 'lunch', 'dinner'], SNACKS = 'snacks', MAX = 12;
export const numbered = n => ({ id: FIRST[n - 1] || 'm' + n, name: `Meal ${n}` });
const numberOf = id => FIRST.indexOf(id) + 1 || +(/^m(\d+)$/.exec(id)?.[1] || 0);
export const SETS = {
  named: [{ id: 'breakfast', name: 'Breakfast' }, { id: 'lunch', name: 'Lunch' }, { id: 'dinner', name: 'Dinner' }],
  numbered: [1, 2, 3].map(numbered),
  polish: [{ id: 'breakfast', name: 'Śniadanie' }, { id: 'second', name: 'II śniadanie' }, { id: 'lunch', name: 'Obiad' }, { id: 'tea', name: 'Podwieczorek' }, { id: 'dinner', name: 'Kolacja' }],
  one: [{ id: 'day', name: 'Meals' }],
};

// ---------- The setting ----------
export const mainMeals = () => S.settings().meals.filter(m => m.id !== SNACKS);
export const hasSnacks = () => S.settings().meals.some(m => m.id === SNACKS);
export const mealStyle = () => { const s = S.settings(), l = mainMeals(); return s.mealStyle || (l.length === 3 && l.every((m, i) => m.id === FIRST[i]) ? 'named' : 'own'); };
// Remembers the names of everything it replaces, for the days they were used on, and for switching back.
function put(style, list, snacks = hasSnacks()) {
  const s = S.settings(), names = { ...s.mealNames, ...Object.fromEntries(s.meals.map(m => [m.id, m.name])) };
  S.setSetting({ mealStyle: style, mealSets: { ...s.mealSets, [mealStyle()]: mainMeals(), [style]: list }, mealNames: names, meals: snacks ? [...list, { id: SNACKS, name: names[SNACKS] || 'Snacks' }] : list });
}
export const setMealStyle = style => put(style, S.settings().mealSets?.[style] || (style === 'own' ? mainMeals() : SETS[style]));
export const setMainMeals = list => put(mealStyle(), list);
export const setSnacks = on => put(mealStyle(), mainMeals(), on);
export const setMealCount = n => { const l = mainMeals(); put('numbered', Array.from({ length: Math.min(MAX, Math.max(1, n)) }, (_, i) => l[i] || numbered(i + 1))); };
export const renameMeal = (id, name) => S.setSetting({ meals: S.settings().meals.map(m => (m.id === id ? { ...m, name } : m)), mealSets: { ...S.settings().mealSets, [mealStyle()]: mainMeals().map(m => (m.id === id ? { ...m, name } : m)) } });
export const mealsText = () => S.settings().meals.map(m => m.name).join(', ');

// ---------- The sections of a day ----------
export const mealName = id => { const s = S.settings(), n = numberOf(id); return s.meals.find(m => m.id === id)?.name || s.mealNames?.[id] || (n > 3 ? `Meal ${n}` : Object.values(SETS).flat().find(m => m.id === id)?.name) || (id === SNACKS ? 'Snacks' : 'Other'); };
// Your sections, plus any others something is logged in on that date. Those keep the name they had.
export const mealsList = date => {
  const list = S.settings().meals; if (!date) return list;
  const known = new Set(list.map(m => m.id)), more = new Map();
  for (const e of S.mealsOn(date)) if (!known.has(e.meal)) { const name = mealName(e.meal), id = name === 'Other' ? '*' : e.meal; if (!more.has(id)) more.set(id, { id, name, extra: true }); }
  if (!more.size) return list;
  const rest = [...more.values()], late = m => m.id === SNACKS || m.id === '*'; rest.sort((a, b) => numberOf(a.id) - numberOf(b.id));
  return [...list.filter(m => m.id !== SNACKS), ...rest.filter(m => !late(m)), ...list.filter(m => m.id === SNACKS), ...rest.filter(late)];
};
export const inMeal = (e, id) => (id === '*' ? mealName(e.meal) === 'Other' && !S.settings().meals.some(m => m.id === e.meal) : e.meal === id);
// With numbered meals a day can always have one more: the next number shows up once the last one has something in it.
export const nextMeal = date => { if (mealStyle() !== 'numbered') return null; const l = mealsList(date).filter(m => numberOf(m.id)), last = l[l.length - 1], n = numberOf(last?.id); return n && n < MAX && S.mealsOn(date).some(e => e.meal === last.id) ? { ...numbered(n + 1), name: mealName(numbered(n + 1).id) } : null; };
// The sections something can be put into on a date.
export const mealChoices = (date, id) => { const l = mealsList(date).filter(m => m.id !== '*'), next = nextMeal(date), out = next ? [...l.filter(m => m.id !== SNACKS), next, ...l.filter(m => m.id === SNACKS)] : l; return !id || id === '*' || out.some(m => m.id === id) ? out : [...out, { id, name: mealName(id) }]; };

// ---------- Good guesses ----------
// The meal you'd log right now. Numbered meals go by what is logged already: a new one starts an hour and a quarter after the last.
// Named ones go by habit, the one you usually logged around this hour in the last months, or else by the clock.
export const mealNow = () => {
  const list = S.settings().meals, main = mainMeals(), d = new Date(), h = d.getHours() + d.getMinutes() / 60;
  if (mealStyle() === 'numbered') {
    const today = S.mealsOn(ymd()).filter(e => !e.plan && numberOf(e.meal)), last = today.sort((a, b) => numberOf(b.meal) - numberOf(a.meal) || b.at - a.at)[0]; if (!last) return main[0].id;
    if (Date.now() - last.at < 75 * 6e4) return last.meal;
    const next = mealChoices(ymd()).find(m => numberOf(m.id) > numberOf(last.meal)); return next?.id || (hasSnacks() ? SNACKS : last.meal);
  }
  const from = plus(ymd(), -120), usual = S.fromMeals('now:' + Math.floor(h * 2), () => { const by = new Map(); for (const [date, day] of S.loggedDays()) if (date >= from) for (const e of day.values()) { if (e.plan) continue; const a = new Date(e.at); if (ymd(a) !== e.date || Math.abs(a.getHours() + a.getMinutes() / 60 - h) > 1.25) continue; if (!by.has(e.meal)) by.set(e.meal, new Set()); by.get(e.meal).add(e.date); } return by; });
  const best = list.map(m => [usual.get(m.id)?.size || 0, m.id]).sort((a, b) => b[0] - a[0])[0];
  if (best[0] >= 3) return best[1];
  const i = h < 4 ? main.length - 1 : Math.floor(((h - 5) / 17) * main.length);
  return h >= 22 && hasSnacks() ? SNACKS : main[Math.min(main.length - 1, Math.max(0, i))].id;
};
// Where a recipe usually belongs.
export const mealFor = (tags = []) => { const has = id => S.settings().meals.some(m => m.id === id) && id, main = mainMeals(); return tags.includes('breakfast') ? has('breakfast') || main[0].id : tags.includes('snack') ? has(SNACKS) || has('tea') || main[main.length - 1].id : (mealStyle() === 'polish' && 'lunch') || has('dinner') || main[Math.min(1, main.length - 1)].id; };
// A name in the middle of a sentence: "Add to lunch". "II śniadanie" and "BCAA" keep their capitals.
export const low = s => (/^\p{Lu}(?!\p{Lu})/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
