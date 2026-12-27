// Data from somewhere else. A chatbot turns it into a simple kind of file, with names instead of ids. This is the prompt that explains that file to the
// chatbot, and the way back: from its answer to the parts share.js can add. Whatever doesn't fit is put into words the chatbot can act on.
import * as S from '../store.js';
import * as F from './food.js';
import { SETS } from './meals.js';
import { EQUIPMENT, MUSCLES } from '../data/exercises.js';
import { CATS, NUTRIENT_LIST } from '../data/nutrients.js';
import { TAGS } from '../data/recipes.js';
import { DOW_LONG, big, fold, plural, ymd } from './util.js';
import { isPlate } from './plates.js';
import { MARK } from '../backup.js';

// ---------- Words for what the app keeps as short codes ----------
const TYPE = { 'weight and reps': 'wr', reps: 'bw', assisted: 'as', time: 't', 'distance and time': 'dt', 'weight and distance': 'wd' }, KIND = { 'warm-up': 'warm', drop: 'drop', failure: 'fail' }, low = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, (Array.isArray(v) ? v[0] : v).toLowerCase()]));
const EQ = low(EQUIPMENT), MUSCLE = low(MUSCLES), CAT = low(CATS), TAG = low(TAGS), LB = 0.45359237;
// Every nutrient with its unit in the name, so that nobody has to guess it: protein_g, vitamin_d_ug
const field = x => (x.id === 'kcal' ? 'kcal' : `${fold(x.name).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}_${x.unit === 'µg' ? 'ug' : x.unit}`), MAIN = ['kcal', 'p', 'c', 'f', 'fib', 'sug', 'sat', 'salt'], FIELDS = Object.fromEntries(NUTRIENT_LIST.map(x => [x.id, field(x)]));
export const GROUPS = [['done', 'Workouts done'], ['plans', 'Workout plans'], ['weight', 'Weigh-ins'], ['eaten', 'Food log'], ['foods', 'Foods and recipes']];

// ---------- The prompt ----------
const names = l => l.map(x => x.replace(/;/g, ',')).join('; '), nameList = l => [...new Set(l.map(F.label).filter(Boolean))].sort((a, b) => a.localeCompare(b));
const parts = () => {
  const meals = S.settings().meals.map(m => m.name).join(', '), eat = `- "meal": the section of the day. Mine are: ${meals}.
- What it was, in one of three ways: "food" with the name of a food, "recipe" with the name of a recipe, or only a "name" with "values" for the whole amount, when just the calories are known.
- "amount" and "unit" belong to a food or recipe. The unit is "g", "ml", or the name of a portion you list for that food under foods. For a recipe it's "portion" or "g".`, sets = `- Give every set an object of its own: three sets of 8 are three objects.`;
  return [
    ['weight', 'weigh_ins', 'body weight, one for each day', `[
  { "date": "2025-03-31", "kg": 82.4, "note": "after the holidays" }
]`, '- "kg", or "lb" if my data is in pounds. "note" is optional.'],
    ['done', 'training_log', 'workouts I have done', `[
  { "date": "2025-03-31", "time": "18:05", "minutes": 65, "name": "Push day", "note": "", "exercises": [
    { "name": "Barbell bench press", "note": "", "sets": [
      { "kg": 40, "reps": 10, "kind": "warm-up" },
      { "kg": 80, "reps": 8 },
      { "kg": 80, "reps": 7, "rpe": 9 }
    ] },
    { "name": "Plank", "sets": [ { "seconds": 60 } ] },
    { "name": "Running", "sets": [ { "metres": 5000, "seconds": 1620 } ] }
  ] }
]`, `- Needed: "date", and "exercises" with "name" and "sets". Leave out "time" and "minutes" if they aren't known.
${sets}
- A set can have "kg" (or "lb"), "reps", "seconds", "metres", "rpe" (1 to 10) and "kind": "warm-up", "drop" or "failure". A normal set has no "kind".
- Weight on a barbell counts with the bar. For dumbbells it's the weight of one dumbbell. For body-weight exercises it's only what was added, so usually nothing. For assisted exercises it's the help from the machine.
- Exercises done as a superset get the same letter: "superset": "A".`],
    ['plans', 'workouts', 'plans for a workout, to do again and again', `[
  { "name": "Push A", "note": "", "exercises": [
    { "name": "Barbell bench press", "rest": 150, "note": "pause on the chest", "sets": [
      { "reps": 10, "kg": 40, "kind": "warm-up" },
      { "reps": "6-8", "kg": 80 },
      { "reps": "6-8", "kg": 80 }
    ] },
    { "name": "Lateral raise", "rest": 60, "superset": "A", "sets": [ { "reps": "12-15" } ] },
    { "name": "Rope pushdown", "rest": 60, "superset": "A", "sets": [ { "reps": "12-15" } ] },
    { "name": "Plank", "rest": 60, "sets": [ { "seconds": 45 } ] }
  ] }
]`, `- "reps" is a number or a range such as "6-8". Leave it out for as many as possible. "rest" is in seconds.
${sets} The rest is as in training_log.`],
    ['plans', 'weekly_plan', 'which workout I do on which day, every week', `{
  "week": [
    { "day": "Monday", "workout": "Push A" },
    { "day": "Saturday", "workout": "Push A", "optional": true }
  ]
}`, '- "workout" is the name of a workout from this file or from my list below. If two different weeks take turns, put the other one into "second_week".'],
    S.feature('programs') && ['plans', 'programs', 'training plans that run for several weeks', `[
  { "name": "8 weeks of strength", "note": "", "weeks": 8, "deload_weeks": [4, 8], "days": [
    [ { "day": "Monday", "workout": "Push A" }, { "day": "Thursday", "workout": "Push A" } ]
  ] }
]`, '- "days" holds one list for every different week. With one list all weeks are the same, with several they take turns.'],
    ['plans', 'exercises', 'only exercises that are not in the list of names at the end', `[
  { "name": "Seal row on a bench", "equipment": "barbell", "type": "weight and reps", "main": ["upper back"], "help": ["lats", "biceps"], "steps": ["Lie face down on a high bench.", "Pull the bar up to the bench."], "notes": "" }
]`, `- "type", what is written down for a set: ${Object.keys(TYPE).map(x => `"${x}"`).join(', ')}.
- "equipment": ${Object.values(EQ).join(', ')}.
- "main" and "help", the muscles: ${Object.values(MUSCLE).join(', ')}.`],
    ['foods', 'foods', 'only foods that are not in the list of names at the end', `[
  { "name": "Protein bar caramel", "brand": "Example", "category": "sweets and snacks", "unit": "g",
    "values": { "kcal": 380, "protein_g": 33, "carbs_g": 36, "sugars_g": 3, "fat_g": 12, "saturated_fat_g": 6, "fibre_g": 9, "salt_g": 0.5 },
    "portions": [ { "name": "bar", "amount": 55 } ], "barcodes": ["5900000000008"], "notes": "" }
]`, `- "values" are for 100 g. With "unit": "ml" they are for 100 ml, with "unit": "piece" for one piece.
- Always give kcal, protein_g, carbs_g and fat_g. Carbs are without fibre, as on European labels: with an American label, subtract the fibre.
- More values, if my data has them: ${NUTRIENT_LIST.filter(x => !MAIN.includes(x.id)).map(x => FIELDS[x.id]).join(', ')}.
- "category": ${Object.values(CAT).join(', ')}.
- A product with a brand goes in here with the values from its label, or from my data. "brand" and "barcodes" are optional.`],
    ['foods', 'recipes', 'dishes made of several foods', `[
  { "name": "Chicken with rice", "portions": 2, "minutes": 30, "tags": ["high protein"], "ingredients": [
    { "food": "Chicken breast, raw", "amount": 400, "unit": "g" },
    { "food": "Protein bar caramel", "amount": 1, "unit": "bar" },
    { "text": "salt and pepper" }
  ], "steps": ["Boil the rice.", "Fry the chicken."], "notes": "", "link": "" }
]`, `- "food" is the name of a food from this file or from the list at the end. "unit" is "g", "ml", or the name of a portion you list for that food. For foods from the list at the end, use g or ml.
- An ingredient without an amount goes in as "text". "portions" is how many the whole recipe makes.
- "tags": ${Object.values(TAG).join(', ')}.`],
    ['eaten', 'food_log', 'what I ate', `[
  { "date": "2025-03-31", "meal": "${S.settings().meals[0].name}", "food": "Banana", "amount": 120, "unit": "g" },
  { "date": "2025-03-31", "meal": "${S.settings().meals[1]?.name || S.settings().meals[0].name}", "recipe": "Chicken with rice", "amount": 1, "unit": "portion" },
  { "date": "2025-03-31", "meal": "${S.settings().meals[1]?.name || S.settings().meals[0].name}", "name": "Pizza at a restaurant", "values": { "kcal": 900, "protein_g": 38, "carbs_g": 105, "fat_g": 35 } }
]`, eat],
    ['eaten', 'water', 'glasses of water, added up for each day', `[
  { "date": "2025-03-31", "ml": 2000 }
]`, ''],
    S.feature('planner') && ['foods', 'meal_plan', 'meals to come, without dates', `{
  "days": 7,
  "meals": [
    { "day": 1, "meal": "${S.settings().meals[0].name}", "food": "Banana", "amount": 120, "unit": "g" }
  ]
}`, '- "day" counts from 1. The rest is as in food_log. I choose in the app when the plan starts.'],
    S.feature('planner') && ['foods', 'shopping_list', 'things to buy', `[
  { "name": "Oat milk", "note": "2 cartons" }
]`, ''],
  ].filter(Boolean);
};
const END = "If I haven't given you any data yet, ask me for it now.";
// on: the groups to explain. Everything a group needs is explained with it.
export function prompt(on = GROUPS.map(g => g[0])) {
  const has = k => on.includes(k), list = parts().filter(p => has(p[0]) || (p[1] === 'exercises' && has('done')) || (['foods', 'recipes'].includes(p[1]) && has('eaten'))), ex = has('done') || has('plans'), eat = has('eaten') || has('foods');
  const wk = [...S.workouts().values()].filter(w => S.isMine(w) && !w.draft).map(w => w.name), rc = [...S.recipes().values()].filter(S.isMine).map(r => r.name);
  return `Please turn my data into a file for GymTracker, an app that keeps a log of workouts, food and body weight. The app only reads the format explained here. My data comes after this message or is attached: a file, a photo, a table, an export from another app, or plain text.

# How to go about it
1. Look at my data first. If something is unclear and would change the result, ask me before you make the file. For example: kilograms or pounds, which year, whether day or month comes first, or which exercise is meant.
2. Bring over everything. Don't shorten anything, don't write "..." or "and so on", and don't make up values. Leave out a field if my data has nothing for it.
3. Give me one file with the name gymtracker-import.json. If you can run code, make it with a script, so that long data is complete. If you can't make files, write the JSON into one code block and put nothing else into it.
4. If it's too long for one answer, make several files, for example one for each year. Every file has to be complete on its own and start with "app", "kind" and "name". I import them one after the other, and nothing is added twice.
5. After that, tell me in a few lines what is in the file, what you left out, and which names you weren't sure about.

# Rules
- Valid JSON: double quotes, no comments, no comma after the last item, and a point in numbers (82.5). Numbers without quotes and without units.
- Dates as "2025-03-31" (year, month, day), times as "18:05" (24 hours).
- Use the names of the fields exactly as they are here, in English. My own names and notes stay in the language they are in.
- Every part is optional. Leave out the parts my data has nothing for.
- The examples only show the format. Nothing from them belongs in my file.

# The file
{
  "app": "GymTracker",
  "kind": "import",
  "name": "A short title for what is in it",
${list.map(p => `  "${p[1]}": ${p[3].startsWith('[') ? '[ ... ]' : '{ ... }'}`).join(',\n')}
}

${list.map(([, id, what, example, rules]) => `# "${id}": ${what}\n${example}${rules ? '\n' + rules : ''}`).join('\n\n')}

# Names the app knows
Use these names exactly, letter for letter, whenever one of them is meant, even if my data calls it something else or is in another language. Only what is not here is new.${eat ? ' Mind the difference between raw, dry and cooked foods.' : ''}${ex ? `

Exercises: ${names(nameList(S.visible('exercises', S.exercises())))}` : ''}${ex && wk.length ? `

My workouts: ${names(wk)}` : ''}${eat ? `

Foods: ${names(nameList(S.visible('foods', S.foods()).filter(f => !f.brand || S.isMine(f))))}` : ''}${eat && rc.length ? `

My recipes: ${names(rc)}` : ''}

${END}`;
}

// ---------- Reading the answer ----------
const PART = ['weigh_ins', 'training_log', 'workouts', 'weekly_plan', 'programs', 'exercises', 'foods', 'recipes', 'food_log', 'water', 'meal_plan', 'shopping_list'];
export const isPlain = p => !!p && typeof p === 'object' && !Array.isArray(p) && (fold(p.app) === 'gymtracker' || PART.some(k => k !== 'workouts' && k !== 'programs' && k !== 'exercises' && k !== 'foods' && k !== 'recipes' && p[k]));
const bad = (message, fix) => Object.assign(new Error(message), { fix });
// All objects in a text, whatever is written around them. What a chatbot often gets wrong is put right: curly quotes, comments, a comma too many.
export function objects(text) {
  const out = []; let depth = 0, from = -1, quote = false; text = text.replace(/^\ufeff/, '');
  const end = text.lastIndexOf(END); if (end >= 0) { text = text.slice(end + END.length); if (!/[{[]/.test(text)) throw new Error('This is the prompt itself. Paste it into a chatbot first, then bring its answer here.'); }        // The whole conversation was copied, or only the prompt
  for (let i = 0; i < text.length; i++) { const c = text[i]; if (quote) { if (c === '\\') i++; else if (c === '"') quote = false; continue; } if (c === '"' && depth) quote = true; else if (c === '{' || c === '[') { if (!depth++) from = i; } else if ((c === '}' || c === ']') && depth && !--depth) { out.push(text.slice(from, i + 1)); from = -1; } }
  const read = s => { try { return JSON.parse(s); } catch (e) { /* once more, tidied up */ } try { return JSON.parse(tidy(s)); } catch (e) { return undefined; } };
  if (depth) { const all = read(text.slice(text.search(/[{[]/))); if (all) return [all]; const curly = /[“”„]/.test(text) && !quoted(text) ? objects(text.replace(/[“”„]/g, '"')) : null; if (curly) return curly; throw bad('The text stops in the middle, so a part of it is missing. Ask the chatbot for the rest, or for several smaller files.', 'The file stops in the middle. Please make several smaller files instead. Each one has to be complete JSON of its own and start with "app", "kind" and "name".'); }
  const like = out.filter(s => /["“”„]\s*:/.test(s)), good = like.map(read); if (good.some(x => x === undefined)) { const i = good.findIndex(x => x === undefined), why = trouble(tidy(like[i])); throw bad(`There is a mistake in the text${why ? `, near ${why}` : ''}, so the app can't read it. The chatbot can fix that.`, `The file isn't valid JSON${why ? `. The first mistake is near ${why}` : ''}. Please correct it and give me the complete file again.`); }
  return good.filter(x => x && typeof x === 'object');
}
const quoted = s => /[{,]\s*"[^"]+"\s*:/.test(s);
function tidy(s) { let o = '', q = false; if (!quoted(s)) s = s.replace(/[“”„]/g, '"'); for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { o += c === '\n' ? '\\n' : c === '\t' ? ' ' : c === '\r' ? '' : c; if (c === '\\') o += s[++i] ?? ''; else if (c === '"') q = false; continue; } if (c === '"') q = true; else if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; continue; } else if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i) + 1 || s.length; continue; } else if (c === ',' && /^[\s]*[}\]]/.test(s.slice(i + 1, i + 200))) continue; o += c; } return o; }
function trouble(s) { try { JSON.parse(s); return ''; } catch (e) { const at = +(/position (\d+)/.exec(e.message)?.[1] ?? NaN); return Number.isFinite(at) ? `“${s.slice(Math.max(0, at - 30), at + 20).replace(/\s+/g, ' ').trim()}”` : ''; } }

const pick = (o, ...keys) => { for (const k of keys) if (o?.[k] != null && o[k] !== '') return o[k]; }, list = v => (Array.isArray(v) ? v.filter(x => x != null) : v && typeof v === 'object' ? [v] : []), text = v => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : ''), some = v => list(typeof v === 'string' ? v.split(/\s*,\s*/) : v).map(text).filter(Boolean);
const number = v => { if (typeof v === 'number') return Number.isFinite(v) ? v : null; const m = typeof v === 'string' && /-?\d+(?:[.,]\d+)?/.exec(v.replace(/(\d)\s(?=\d{3}\b)/g, '$1')); return m ? +m[0].replace(',', '.') : null; };
const mass = o => number(pick(o, 'kg', 'weight_kg')) ?? (x => (x == null ? null : x * LB))(number(pick(o, 'lb', 'lbs', 'weight_lb'))) ?? (x => (x == null ? null : /^(lb|pound)/i.test(o.unit || '') || /lb/i.test(o.weight) ? x * LB : x))(number(o.weight));
const metres = o => number(pick(o, 'metres', 'meters', 'distance_m', 'm')) ?? (x => (x == null ? null : x * 1000))(number(pick(o, 'km', 'distance_km'))) ?? (x => (x == null ? null : x * 1609.344))(number(pick(o, 'miles', 'mi')));
const seconds = o => { const v = pick(o, 'seconds', 'duration_seconds', 'time_s', 'duration', 'time'), c = typeof v === 'string' && /^(?:(\d+):)?(\d+):(\d\d)$/.exec(v.trim()); return c ? (+c[1] || 0) * 3600 + +c[2] * 60 + +c[3] : number(v) ?? (x => (x == null ? null : x * 60))(number(o.minutes)); };
// The same name, whatever the order of the words, their case, brackets or a plural: "Bench Press (Barbell)" is "Barbell bench press".
// An exercise is also found with its equipment in front: "Barbell back squat". Foods need the words in the same order, because chocolate milk isn't milk chocolate.
const key = s => fold(s).replace(/[^a-z0-9%]+/g, ' ').trim(), single = s => key(s).split(' ').map(w => (w.length > 2 && /[^su]s$/.test(w) ? w.slice(0, -1) : w)), line = s => single(s).join(' '), bag = s => single(s).sort().join(' ');
const index = (rows, keysOf, same = line, more) => { const exact = new Map(), loose = new Map(); for (const of of [keysOf, more]) if (of) for (const o of rows) for (const k of of(o)) if (k) { const a = key(k), b = same(k); if (!exact.has(a)) exact.set(a, o); if (!loose.has(b)) loose.set(b, o); } return s => exact.get(key(s)) || loose.get(same(s)); };
const code = (words, v) => { const k = key(text(v)); return k ? Object.keys(words).find(id => key(words[id]) === k || key(id) === k) || Object.keys(words).find(id => line(words[id]) === line(k)) : undefined; };
// A short id that is the same whenever the same thing is imported again
const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
function day(v) {
  const s = text(v), m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/.exec(s) || (x => x && [x[0], x[3], x[2], x[1]])(/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?!\d)/.exec(s)); if (!m) return null;
  const [y, mo, d] = m.slice(1).map(Number), x = new Date(y, mo - 1, d); return y >= 1970 && y < 2200 && x.getMonth() === mo - 1 && x.getDate() === d ? { date: ymd(x), rest: s.slice(m[0].length) } : null;
}
const clock = v => { const m = /(\d{1,2})[:.](\d\d)(?::\d\d)?\s*([ap]m)?/i.exec(text(v)); if (!m) return null; const h = (+m[1] % (m[3] ? 12 : 24)) + (/pm/i.test(m[3] || '') ? 12 : 0); return +m[2] < 60 ? [h, +m[2]] : null; };
const PLATES = ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'turquoise', 'pink'], POLISH = ['poniedzialek', 'wtorek', 'sroda', 'czwartek', 'piatek', 'sobota', 'niedziela'], weekday = v => { const k = key(text(v)); if (/^[1-7]$/.test(k)) return k - 1; const i = k.length > 2 ? DOW_LONG.findIndex(d => d.toLowerCase().startsWith(k.slice(0, 3))) : -1; return i >= 0 ? i : POLISH.findIndex(d => k.length > 1 && d.startsWith(k)); };
// Other ways to write a nutrient than the one in the prompt
const ALSO = { p: ['protein', 'proteins'], c: ['carbs', 'carbohydrates', 'carbohydrates_g', 'carbohydrate_g', 'net_carbs_g'], f: ['fat', 'fats', 'total_fat_g'], fib: ['fibre', 'fiber', 'fiber_g'], sug: ['sugars', 'sugar', 'sugar_g'], sat: ['saturated_fat', 'saturated', 'saturates_g'], salt: ['salt'], kcal: ['calories', 'energy_kcal', 'energy'] };
function values(o) {
  const v = [o?.values, o?.nutrients, o?.per_100, o?.per_100g, o].find(x => x && typeof x === 'object' && !Array.isArray(x)) || {}, n = {}; for (const x of NUTRIENT_LIST) { const a = number(pick(v, FIELDS[x.id], ...(ALSO[x.id] || []))); if (a != null && a >= 0) n[x.id] = a; }
  if (n.salt == null && number(v.sodium_mg) != null) n.salt = number(v.sodium_mg) * 0.0025; if (n.kcal == null && number(v.energy_kj ?? v.kj) != null) n.kcal = number(v.energy_kj ?? v.kj) / 4.184;
  if (n.kcal == null && ['p', 'c', 'f'].some(k => n[k] != null)) n.kcal = 4 * (n.p || 0) + 4 * (n.c || 0) + 9 * (n.f || 0) + 2 * (n.fib || 0); return n;
}

// From the answer of a chatbot to the parts of a shared file. notes: what was left out or needs a look.
export function convert(files) {
  const file = {}, from = new WeakMap(), once = l => [...new Map(l.map(x => [JSON.stringify(x), x])).values()]; files = files.map(f => (f.data && typeof f.data === 'object' && !Array.isArray(f.data) ? { ...f, ...f.data } : f));
  files.forEach((f, i) => { for (const k of PART) if (f[k]) { if (k === 'weekly_plan' || k === 'meal_plan') { file[k] ||= f[k]; continue; } const l = list(f[k]); for (const x of l) if (x && typeof x === 'object') from.set(x, i); file[k] = [...(file[k] || []), ...l]; } }); for (const k of ['workouts', 'programs', 'exercises', 'foods', 'recipes']) if (file[k]) file[k] = once(file[k]);
  // The same trouble in many places is said once, with the first places.
  const found = new Map(), say = (part, at, what) => { const k = `${part}|${what}`; if (!found.has(k)) found.set(k, { part, what, at: [] }); found.get(k).at.push(at); }, notes = [], out = { app: MARK, kind: 'share', format: 2, name: text(files.find(f => text(f.name))?.name) || 'From a chatbot', exercises: [], workouts: [], programs: [], recipes: [], foods: [], sessions: [], meals: [], days: [], weights: [], shopping: [], sections: {} }, today = ymd(), used = new Map(), nth = (x, k) => { const q = `${from.get(x)} ${k}`, n = used.get(q) || 0; used.set(q, n + 1); return n; };        // The same thing twice on a day counts twice, but not when a second file repeats it
  const date = (o, part, i, what) => { const d = day(pick(o, 'date', 'day', 'start')); if (!d) { const s = text(pick(o, 'date', 'day')); say(part, `item ${i + 1}${s ? ` ("${s}")` : ''}`, `${s ? "the date doesn't exist or isn't written like 2025-03-31" : 'the date is missing'}. ${what}`); return null; } if (d.date > today) { say(part, d.date, `the date is in the future. ${what}`); return null; } return d; };

  // Exercises: the app's own first, then the ones described in the file. All others are made from what is known about them.
  const appEx = index([...S.exercises().values()].sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0)), e => [e.name, e.pl], bag, e => [e.eq && `${EQ[e.eq]} ${e.name}`]), told = index(list(file.exercises).filter(e => text(e.name)), e => [e.name], bag), made = new Map(), guessed = new Set();
  const make = name => { const k = bag(name); if (!made.has(k)) { const d = told(name), e = { id: `x${made.size}`, name: text(d?.name) || name, has: new Set() }; if (!d) guessed.add(name); made.set(k, Object.assign(e, { d })); } return made.get(k); };
  const exercise = (name, sets) => { const have = appEx(name); if (have) return have.id; const e = make(name); for (const s of sets) for (const k of ['w', 'r', 't', 'd']) if (s[k] != null || (k === 'r' && s.min != null)) e.has.add(k); return e.id; };
  for (const e of list(file.exercises)) { const n = text(e.name); if (n && !appEx(n)) make(n); }
  // The sets of an exercise. "sets": 3 with "reps": 8 next to it is understood as well.
  const setsOf = (x, plan) => {
    const n = typeof x.sets === 'number' || (typeof x.sets === 'string' && /^\d+$/.test(x.sets)) ? Math.min(50, +x.sets) : 0, many = !Array.isArray(x.sets) && typeof x.reps === 'string' && /^\s*\d+(\s*[,/;+]\s*\d+)+\s*$/.test(x.reps) ? x.reps.match(/\d+/g).map(Number) : null, bare = { ...x, name: undefined, note: undefined }, raw = many ? many.map(r => ({ ...bare, reps: r })) : n ? Array.from({ length: n }, () => bare) : list(x.sets).length ? list(x.sets) : ['reps', 'seconds', 'metres', 'km'].some(k => x[k] != null) ? [x] : [];
    return raw.map(s => (typeof s === 'object' ? s : { reps: s })).map(s => { const o = { k: code({ warm: 'warm up', drop: 'drop', fail: 'failure' }, pick(s, 'kind', 'type')) || (/warm/i.test(pick(s, 'kind', 'type') || '') || s.warmup === true ? 'warm' : 'work') }, w = mass(s), t = seconds({ ...s, time: plan ? s.time : undefined }), d = metres(s), reps = s.reps ?? s.rep; if (w != null) o.w = Math.round(w * 1e4) / 1e4; if (t != null) o.t = t; if (d != null) o.d = d; const range = typeof reps === 'string' && /(\d+)\s*[-–—]\s*(\d+)/.exec(reps), r = reps && typeof reps === 'object' ? null : number(reps);
      if (!plan) { if (r != null) o.r = r; const p = number(s.rpe); if (p != null) o.rpe = p; } else if (range) { o.min = Math.min(+range[1], +range[2]); o.max = Math.max(+range[1], +range[2]); } else if (reps && typeof reps === 'object') { o.min = number(pick(reps, 'min', 'from')); o.max = number(pick(reps, 'max', 'to')); } else if (r != null) { o.min = r; o.max = r; } return o; }).filter(o => plan || o.r != null || o.t != null || o.d != null);
  };
  const itemsOf = (w, plan, part, where) => list(pick(w, 'exercises', 'items')).map((x, i) => { const name = text(typeof x === 'string' ? x : pick(x, 'name', 'exercise')), sets = typeof x === 'string' ? [] : setsOf(x, plan); if (!name) { say(part, `${where}, exercise ${i + 1}`, 'the name is missing. Left out.'); return null; } if (!sets.length) { say(part, where, `"${name}" has no sets${list(x.sets).length ? ' with reps, seconds or metres' : ''}. Left out.`); return null; } const g = /[a-z]/i.exec(text(pick(x, 'superset', 'group')))?.[0].toUpperCase(); const ex = exercise(name, sets); if (S.exercise(ex)?.type === 'bw') for (const s of sets) if (!s.w) delete s.w; return { ex, name, rest: number(pick(x, 'rest', 'rest_seconds')) ?? 120, group: g || null, note: text(pick(x, 'note', 'notes')), sets }; }).filter(Boolean);

  // ---------- Training ----------
  const wk = new Map(), appWk = index([...S.workouts().values()].filter(w => !w.draft).sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0)), w => [w.name]);
  list(file.workouts).forEach((w, i) => { const name = text(w.name) || `Workout ${i + 1}`, items = itemsOf(w, true, 'workouts', `"${name}"`); if (!items.length) { say('workouts', `"${name}"`, 'there are no exercises with sets in it. Left out.'); return; } const id = `w${i}`; if (!wk.has(key(name))) wk.set(key(name), id); out.workouts.push({ id, name, note: text(pick(w, 'note', 'notes')), color: isPlate(w.plate) ? w.plate : PLATES[i % 8], items }); });
  const days = (l, where) => list(l).map(x => { const d = weekday(pick(x, 'day', 'weekday')), name = text(pick(x, 'workout', 'name')), w = wk.get(key(name)) || appWk(name)?.id; if (d < 0) say(where, '', `"${text(x.day)}" isn't a day of the week. Left out.`); else if (!w) say(where, DOW_LONG[d], `there is no workout called "${name}" in the file or in the app. Left out.`); return d >= 0 && w ? { day: d, w, ...(x.optional ? { opt: true } : {}) } : null; }).filter(Boolean);
  if (file.weekly_plan) { const m = file.weekly_plan, a = days(Array.isArray(m) ? m : pick(m, 'week', 'first_week', 'days'), 'weekly_plan'), b = Array.isArray(m) ? [] : days(m.second_week, 'weekly_plan'); if (a.length || b.length) out.week = { two: b.length > 0, weeks: [a, b] }; }
  list(file.programs).forEach((g, i) => { const name = text(g.name) || `Program ${i + 1}`, raw = list(pick(g, 'days', 'pattern', 'week')), pattern = (Array.isArray(raw[0]) ? raw : [raw]).map(l => days(l, `programs, "${name}"`)); if (!pattern.some(l => l.length)) { say('programs', `"${name}"`, 'there are no days with a workout in it. Left out.'); return; } out.programs.push({ name, note: text(pick(g, 'note', 'notes')), weeks: Math.round(number(g.weeks) ?? 8), deload: list(g.deload_weeks).map(number).filter(Boolean), pattern }); });
  list(file.training_log).forEach((s, i) => {
    const d = date(s, 'training_log', i, 'Left out.'); if (!d) return; const name = text(s.name) || 'Workout', items = itemsOf(s, false, 'training_log', d.date); if (!items.length) { say('training_log', d.date, `there are no exercises with sets in "${name}". Left out.`); return; }
    const [y, m, x] = d.date.split('-').map(Number), c = clock(s.time) || clock(d.rest) || [12, 0], start = +new Date(y, m - 1, x, ...c), end = clock(pick(s, 'end', 'end_time')), min = number(pick(s, 'minutes', 'duration_minutes')) ?? (end && s.time ? (end[0] * 60 + end[1] - c[0] * 60 - c[1] + 1440) % 1440 : 0), k = `${d.date} ${c} ${key(name)}`;
    out.sessions.push({ id: `imp${hash(`${k} ${nth(s, k)}`)}`, name, color: 'steel', workoutId: wk.get(key(name)) || appWk(name)?.id || null, start, end: start + Math.min(1440, Math.max(0, min)) * 6e4, note: text(pick(s, 'note', 'notes')), items: items.map((it, n) => ({ ...it, id: `${n}`, sets: it.sets.map(o => ({ ...o, done: true })) })) });
  });
  out.sessions = [...new Map(out.sessions.map(s => [s.id, s])).values()]; for (const s of out.sessions) s.color = out.workouts.find(w => w.id === s.workoutId)?.color || S.workout(s.workoutId)?.color || PLATES[parseInt(hash(key(s.name)), 36) % 8];
  // What an exercise is made of, once all its sets are known
  const eqOf = n => [['smith', 'smith'], ['trap bar|hex bar', 'trap'], ['ez', 'ez'], ['barbell|sztang', 'bar'], ['dumbbell|hantl', 'db'], ['kettlebell', 'kb'], ['cable|wyciag|pulley', 'cable'], ['machine|maszyn', 'mach'], ['band|gum', 'band']].find(([w]) => new RegExp(`\\b(${w})`).test(fold(n)))?.[1];
  for (const { id, name, has, d } of made.values()) {
    const type = TYPE[Object.keys(TYPE).find(k => key(k) === key(text(d?.type))) || ''] || (has.has('d') ? (has.has('w') ? 'wd' : 'dt') : has.has('t') && !has.has('r') ? 't' : has.has('w') || !has.size || ['bar', 'ez', 'trap', 'db', 'kb', 'cable', 'mach', 'smith'].includes(code(EQ, d?.equipment) || eqOf(name)) ? 'wr' : 'bw'), muscles = v => some(v).map(m => code(MUSCLE, m)).filter(Boolean);
    out.exercises.push({ id, name, type, eq: code(EQ, d?.equipment) || eqOf(name) || (type === 'bw' ? 'body' : type === 'dt' ? 'cardio' : null), main: muscles(pick(d, 'main', 'muscles')), help: muscles(d?.help), steps: some(typeof d?.steps === 'string' ? [d.steps] : d?.steps), cue: text(d?.cue), notes: text(pick(d, 'notes', 'note')), link: text(d?.link) });
  }

  // ---------- Food ----------
  const appFd = index([...S.foods().values()].sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0) || (a.brand ? 1 : 0) - (b.brand ? 1 : 0)), f => [F.label(f), f.name, f.pl]), mineFd = new Map(), empty = new Set(), lost = new Set();
  const like = (f, n) => f && f.u !== 'pc' && n.kcal != null && Math.abs((f.n.kcal || 0) - n.kcal) <= Math.max(8, n.kcal * 0.1);
  list(file.foods).forEach((x, i) => {
    const name = text(x.name); if (!name) { say('foods', `item ${i + 1}`, 'the name is missing. Left out.'); return; } const n = values(x), brand = text(x.brand), u = /^(ml|millilit|l$)/i.test(text(x.unit)) ? 'ml' : /^(p|szt|unit|item|serving)/i.test(text(x.unit)) ? 'pc' : 'g', full = brand ? `${brand} ${name}` : name, app = !brand && u !== 'pc' ? appFd(name) : null; if (n.kcal == null) empty.add(name);
    // The app knows it already, with more values than a label has
    const f = app && !app.brand && (like(app, n) || n.kcal == null) ? app : { id: `f${i}`, name, brand, cat: code(CAT, x.category) || 'other', u, por: list(x.portions).map(p => [text(p.name), number(pick(p, 'amount', 'g', 'grams', 'ml'))]).filter(p => p[0] && p[1] > 0), n, codes: some(pick(x, 'barcodes', 'barcode')), notes: text(pick(x, 'notes', 'note')), mine: true };
    if (f.mine && u === 'pc' && !f.por.length) f.por = [['piece', 1]]; if (f.mine && mineFd.get(line(full))?.brand === brand) return; if (f.mine) out.foods.push(f); mineFd.set(line(full), f); if (!mineFd.has(line(name))) mineFd.set(line(name), f);
  });
  const food = (name, brand) => mineFd.get(line(brand ? `${brand} ${name}` : name)) || (brand && appFd(`${brand} ${name}`)) || mineFd.get(line(name)) || appFd(name);
  // An amount in one of the food's units, or in grams. "2 slices" finds the portion "slice".
  const much = (f, x) => {
    const q = number(pick(x, 'amount', 'quantity')), said = key(text(x.unit)), metric = { kg: 1000, l: 1000, dag: 10, cl: 10, dl: 100, oz: 28.3495, lb: 453.592 }[said], units = F.units(f), por = units.find(u => key(u[0]) === said) || units.find(u => line(u[0]) === line(said)) || (/^(piece|pc|pcs|szt|sztuka|sztuki|unit|item|serving|portion)$/.test(said) && units.find(u => /^(piece|whole|medium|portion|unit)$/.test(u[0]))); if (q == null) { const g = number(pick(x, 'g', 'grams', 'ml')); return g == null ? null : { q: g, u: F.base(f), g }; }
    if (f.u === 'pc') { const u = por || units[0]; return { q, u: u[0], g: q * u[1] }; } if (metric) return { q: q * metric, u: units[0][0], g: q * metric }; if (!said || said === 'g' || said === 'ml') return { q, u: units[0][0], g: q }; if (por) return { q, u: por[0], g: q * por[1] };
    const g = number(pick(x, 'g', 'grams')); return g != null ? { q: g, u: units[0][0], g } : { odd: `"${text(x.unit)}" isn't a portion of "${f.name}". Use g${units.length > 1 ? ` or one of: ${units.slice(1).map(u => u[0]).join(', ')}` : ''}` };
  };
  const rc = new Map(), appRc = index([...S.recipes().values()].sort((a, b) => (S.isMine(b) ? 1 : 0) - (S.isMine(a) ? 1 : 0)), r => [r.name, r.pl]);
  list(file.recipes).forEach((r, i) => {
    const name = text(r.name) || `Recipe ${i + 1}`, sum = [], items = list(r.ingredients).map(x => { if (typeof x === 'string') return { text: x }; const said = text(pick(x, 'food', 'name')); if (!said) return text(x.text) ? { text: text(x.text) } : null; const f = food(said, text(x.brand)), plain = { text: [text(pick(x, 'amount', 'quantity')), text(x.unit), said].filter(Boolean).join(' ') }; if (!f) { lost.add(said); return plain; } const a = much(f, x); if (!a || a.odd) { say('recipes', `"${name}"`, `${a ? a.odd : `"${said}" has no amount`}. It's in the recipe as text, without its values.`); return plain; } sum.push({ n: F.nutOf(f, a.g), g: f.u === 'pc' ? 0 : a.g }); return { f: f.id, q: a.q, u: a.u, name: f.name, note: text(x.note) }; }).filter(Boolean);
    if (!items.length) { say('recipes', `"${name}"`, 'there are no ingredients in it. Left out.'); return; } const serves = Math.max(1, number(pick(r, 'portions', 'servings', 'serves')) ?? 1), cooked = number(r.cooked_g), id = `r${i}`, raw = sum.reduce((a, x) => a + x.g, 0);
    out.recipes.push({ id, name, serves, time: number(pick(r, 'minutes', 'time')) ?? 0, tags: some(r.tags).map(t => code(TAG, t)).filter(Boolean), items, steps: some(typeof r.steps === 'string' ? [r.steps] : r.steps), notes: text(pick(r, 'notes', 'note')), link: text(r.link), ...(cooked ? { cooked } : {}) }); if (!rc.has(key(name))) rc.set(key(name), { id, name, n: F.addUp(sum.map(x => ({ n: x.n, name }))).n, g: cooked || raw || 1, serves });
  });
  const recipe = name => rc.get(key(name)) || (r => { if (!r) return null; const t = F.recipeInfo(r); return { id: r.id, name: r.name, n: t.n, g: t.g || 1, serves: t.serves }; })(appRc(name));
  const mealIds = new Map([...Object.values(SETS).flat(), { id: 'snacks', name: 'Snacks' }, { id: 'snacks', name: 'Snack' }, { id: 'snacks', name: 'Przekąski' }, { id: 'second', name: 'Second breakfast' }, { id: 'dinner', name: 'Supper' }, ...S.settings().meals].map(m => [key(m.name), m.id]));
  const meal = v => { const n = text(v) || 'Other', k = key(n), id = mealIds.get(k) || (/^meal \d+$/.test(k) ? `m${+k.slice(5)}` : `x${hash(k).slice(0, 8)}`); if (!mealIds.has(k)) mealIds.set(k, id); if (!S.settings().meals.some(m => m.id === id)) out.sections[id] = n; return id; };
  // Something eaten or planned: a food, a recipe, or only a name with its values
  const eaten = (x, part, where) => {
    const fd = text(x.food), rd = text(x.recipe), own = text(x.name), n = values(x), much0 = { ...n };
    if (rd) { const r = recipe(rd); if (r) { const q = number(pick(x, 'amount', 'portions')) ?? 1, g = /^(g|ml|gram)/i.test(text(x.unit)) ? q : (q * r.g) / r.serves; return { r: r.id, name: r.name, q, u: /^(g|ml|gram)/i.test(text(x.unit)) ? 'g' : 'portion', g, n: F.scale(r.n, g / r.g) }; } }
    const f = fd && food(fd, text(x.brand)); if (f) { const a = much(f, x); if (a && !a.odd) return { f: f.id, name: f.name, ...a }; if (n.kcal == null) { say(part, where, `${a ? a.odd : `"${fd}" has no amount`}. Left out.`); return null; } }
    const name = own || fd || rd; if (!name && n.kcal == null) { say(part, where, 'there is no food, recipe or name. Left out.'); return null; } if (n.kcal == null) { lost.add(name); return null; } return { name: name || 'Quick entry', n: much0, q: null, g: 0 };
  };
  list(file.food_log).forEach((x, i) => { const d = date(x, 'food_log', i, 'Left out.'); if (!d) return; const m = meal(x.meal), e = eaten(x, 'food_log', d.date); if (!e) return; const [y, mo, da] = d.date.split('-').map(Number), c = clock(x.time) || { breakfast: [8, 0], second: [11, 0], lunch: [13, 0], tea: [16, 0], dinner: [19, 0] }[m] || [15, 0], k = `${d.date} ${m} ${key(e.name)}`; out.meals.push({ ...e, id: `imp${hash(`${k} ${nth(x, k)}`)}`, date: d.date, meal: m, at: +new Date(y, mo - 1, da, ...c) + (i % 1000) }); });
  out.meals = [...new Map(out.meals.map(e => [e.id, e])).values()];
  const plan = file.meal_plan; if (plan) { const l = list(pick(plan, 'meals', 'list') || plan).map((x, i) => { const e = eaten(x, 'meal_plan', `item ${i + 1}`); return e && { ...e, d: Math.max(0, Math.round(number(x.day) ?? 1) - 1), meal: meal(x.meal), section: text(x.meal) }; }).filter(Boolean); if (l.length) out.plan = { days: Math.max(...l.map(x => x.d + 1), Math.round(number(plan.days) ?? 1)), list: l }; }
  const water = new Map(); list(file.water).forEach((x, i) => { const d = date(x, 'water', i, 'Left out.'), ml = number(pick(x, 'ml', 'amount')) ?? (l => (l == null ? null : l * 1000))(number(pick(x, 'l', 'litres', 'liters'))); if (d && ml > 0) water.set(d.date, (water.get(d.date) || 0) + ml); }); out.days = [...water].map(([id, w]) => ({ id, water: w }));

  // ---------- Weight and shopping ----------
  list(file.weigh_ins).forEach((x, i) => { const d = date(x, 'weigh_ins', i, 'Left out.'), kg = mass(x); if (!d) return; if (kg == null || kg < 20 || kg > 500) { say('weigh_ins', d.date, `${kg == null ? 'the weight is missing' : `${Math.round(kg * 10) / 10} kg can't be right`}. Left out.`); return; } const c = clock(x.time) || clock(d.rest) || [8, 0], [y, m, da] = d.date.split('-').map(Number); out.weights.push({ id: d.date, kg: Math.round(kg * 100) / 100, at: +new Date(y, m - 1, da, ...c), note: text(pick(x, 'note', 'notes')) }); });
  out.weights = [...new Map(out.weights.map(w => [w.id, w])).values()];
  out.shopping = list(file.shopping_list).map(x => (typeof x === 'string' ? { name: x } : { name: text(x.name), note: [text(pick(x, 'amount', 'quantity')), text(x.unit), text(pick(x, 'note', 'notes'))].filter(Boolean).join(' '), cat: code(CAT, x.category) })).filter(x => x.name).map(x => { const f = appFd(x.name); return { ...x, cat: x.cat || f?.cat || 'other' }; });

  const named = l => { const a = [...l]; return `${a.slice(0, 12).map(x => `"${x}"`).join(', ')}${a.length > 12 ? ` and ${a.length - 12} more` : ''}`; };
  for (const { part, what, at } of found.values()) { const l = [...new Set(at.filter(Boolean))]; notes.push(`${part}${l.length ? `, ${l.length > 4 ? `${l.slice(0, 3).join(', ')} and ${big(l.length - 3)} more` : l.join(', ')}` : ''}: ${what}`); }
  if (lost.size) notes.unshift(`${plural(lost.size, 'food')} ${lost.size === 1 ? 'is' : 'are'} neither described under "foods" nor known to the app: ${named(lost)}. In logs and plans ${lost.size === 1 ? 'it was' : 'they were'} left out, and in recipes only the name is kept, without values.`);
  if (empty.size) notes.unshift(`${plural(empty.size, 'food')} under "foods" ${empty.size === 1 ? 'has' : 'have'} no values: ${named(empty)}.`);
  if (guessed.size) notes.unshift(`${plural(guessed.size, 'exercise')} ${guessed.size === 1 ? 'is' : 'are'} not in the app's list and not described under "exercises", so ${guessed.size === 1 ? 'it is' : 'they are'} added as new: ${named(guessed)}. If the list has one of them under another name, use that name.`);
  return { ...out, plain: true, notes };
}
// What to tell the chatbot, so that it can put its file right
export const fixText = notes => `GymTracker read your file, but this didn't fit:\n${notes.slice(0, 60).map(n => `- ${n}`).join('\n')}${notes.length > 60 ? `\n- and ${notes.length - 60} more like these` : ''}\n\nPlease correct it and give me the complete file again, in the same format as before.`;
