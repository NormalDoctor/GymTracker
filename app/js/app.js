// Starts the app: loads your data, then shows the current screen, any open sheets and the tab bar.
import { html, render, useEffect, useLayoutEffect } from './vendor/preact-htm.js';
import * as S from './store.js';
import * as nav from './nav.js';
import * as T from './lib/train.js';
import { Btn, Icon, Menu, Photo, PlateParts, PlateSheet, Sheet, useTick } from './ui.js';
import { big, fmtFull, fmtTime } from './lib/util.js';
import { hexOf } from './lib/plates.js';
import { addFoodSample, addSample, addStatsSample } from './data/sample.js';
import { Today } from './screens/today.js';
import { Train, WorkoutPage, WorkoutsEdit } from './screens/train.js';
import { GymEdit, GymSheet, SessionGym, WhereSheet } from './screens/gyms.js';
import { SimilarSheet } from './screens/similar.js';
import { MachineSheet } from './screens/machines.js';
import { ExerciseEdit, ExercisePage, OneRepSheet, PickSheet } from './screens/exercises.js';
import { SetDetails, TextSheet, WorkoutEdit } from './screens/workout-edit.js';
import { ChooseWorkout, ProgramDay, ProgramEdit, ProgramPage, StartProgram, WeekDay, WeekEdit } from './screens/programs.js';
import { WeekSetsSheet } from './screens/balance.js';
import { FinishSheet, Log, Reorder, RestTime } from './screens/log.js';
import { DaySheet, History, PastSheet, SessionEdit, SessionPage, Summary, WhenSheet } from './screens/history.js';
import { Progress } from './screens/progress.js';
import { StatsTable } from './screens/stats.js';
import { Weigh, WeightGoal, Weights } from './screens/weight.js';
import { SampleSheet, Settings } from './screens/settings.js';
import { Setup, beginSetup, needsSetup } from './screens/setup.js';
import { AddFood, AmountSheet, Food, QuickEntry } from './screens/food.js';
import { MealSetup } from './screens/meals.js';
import { Shops } from './screens/shops.js';
import { SwapSheet } from './screens/swap.js';
import { BrandPage, FoodEdit, FoodPage, NewFood, PickFood } from './screens/foods.js';
import { NewCode, ScanSheet } from './screens/scan.js';
import { TableSheet } from './screens/table.js';
import { QrSheet } from './screens/qr.js';
import { BatchSheet, Ingredient, RecipeEdit, RecipePage } from './screens/recipes.js';
import { GoalSheet, Nutrient, Nutrients } from './screens/nutrients.js';
import { Targets } from './screens/targets.js';
import { CopyMeal, CopyTo, MoveDay, MoveMeal, PlanItem } from './screens/move.js';
import { FillList, ShopItem, Shopping } from './screens/shopping.js';
import { ChooseDays, ChooseItems, ChooseSpan, Exchange, ImportSheet, PromptSheet, PromptText, ShareSheet } from './screens/share.js';
import { Guide, Licences } from './screens/guide.js';
import { BackupSheet, Copies, FileSheet, RestoreSheet, Unsaved } from './screens/data.js';
import { InstallSheet, UpdateSheet } from './screens/about.js';
import * as B from './backup.js';
import { isCode } from './code.js';
import { store } from './update.js';
import { loadPictures } from './pictures.js';
import * as phone from './phone.js';
import * as A from './android.js';
import { AutoBackupSheet, MakerSheet, Reminders, WidgetSheet } from './screens/android.js';
import { CurrencySheet, PriceSheet, Prices } from './screens/prices.js';
import { SuppEdit } from './screens/supps.js';
import { Recap } from './screens/recap.js';

const Confirm = ({ title, body, ok, cancel = 'Cancel', bad, answer }) => html`<${Sheet} title=${title}><p>${body}</p><div class="btns gap2"><${Btn} kind=${bad ? 'bad' : 'main'} onClick=${() => answer(true)}>${ok}<//><${Btn} kind="line" onClick=${() => answer(false)}>${cancel}<//></div><//>`;
const MenuSheet = ({ title, items }) => html`<${Sheet} title=${title}><${Menu} items=${items} /><//>`;
const PhotoSheet = ({ id, title }) => html`<${Sheet} title=${title}><div style="border-radius:10px;overflow:hidden"><${Photo} id=${id} alt=${title} /></div><//>`;

const SCREENS = { shops: Shops, recap: Recap, today: Today, train: Train, meals: Food, progress: Progress, workout: WorkoutPage, 'workout-edit': WorkoutEdit, 'session-edit': SessionEdit, 'workouts-edit': WorkoutsEdit, prices: Prices, exercise: ExercisePage, 'exercise-edit': ExerciseEdit, program: ProgramPage, 'program-edit': ProgramEdit, 'week-edit': WeekEdit, log: Log, summary: Summary, session: SessionPage, history: History, settings: Settings, setup: Setup, food: FoodPage, 'food-edit': FoodEdit, brand: BrandPage, recipe: RecipePage, 'recipe-edit': RecipeEdit, nutrients: Nutrients, nutrient: Nutrient, targets: Targets, shopping: Shopping, weights: Weights, copies: Copies, exchange: Exchange, guide: Guide, reminders: Reminders };
const SHEETS = { 'scan-table': TableSheet, batch: BatchSheet, swap: SwapSheet, prompt: PromptSheet, 'prompt-text': PromptText, supp: SuppEdit, price: PriceSheet, currency: CurrencySheet, plates: PlateSheet, gyms: GymSheet, 'gym-edit': GymEdit, where: WhereSheet, 'session-gym': SessionGym, similar: SimilarSheet, machine: MachineSheet, maker: MakerSheet, confirm: Confirm, menu: MenuSheet, photo: PhotoSheet, pick: PickSheet, text: TextSheet, 'set-details': SetDetails, 'start-program': StartProgram, 'program-day': ProgramDay, 'week-day': WeekDay, 'week-sets': WeekSetsSheet, 'choose-workout': ChooseWorkout, finish: FinishSheet, reorder: Reorder, 'rest-time': RestTime, when: WhenSheet, day: DaySheet, past: PastSheet, sample: SampleSheet, share: ShareSheet, import: ImportSheet, qr: QrSheet, 'one-rep': OneRepSheet, 'add-food': AddFood, amount: AmountSheet, 'quick-entry': QuickEntry, 'new-food': NewFood, 'pick-food': PickFood, scan: ScanSheet, 'new-code': NewCode, 'meal-setup': MealSetup, goal: GoalSheet, 'copy-to': CopyTo, 'copy-meal': CopyMeal, 'move-meal': MoveMeal, 'move-day': MoveDay, 'plan-item': PlanItem, 'fill-list': FillList, 'shop-item': ShopItem, 'stats-table': StatsTable, weigh: Weigh, 'weight-goal': WeightGoal, ingredient: Ingredient, backup: BackupSheet, restore: RestoreSheet, install: InstallSheet, update: UpdateSheet, 'choose-items': ChooseItems, 'choose-days': ChooseDays, 'choose-span': ChooseSpan, licences: Licences, file: FileSheet, 'auto-backup': AutoBackupSheet, widget: WidgetSheet };
const NO_TABS = ['session-edit', 'setup', 'log', 'summary', 'workout-edit', 'workouts-edit', 'exercise-edit', 'program-edit', 'week-edit', 'food-edit', 'recipe-edit', 'targets'];

// The colour behind the clock while a sheet covers the page: the same shade as the rest of it.
const shade = (hex, dark) => { const [v, a] = dark ? [60, 0.55] : [0, 0.5]; return '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - a) + v * a).toString(16).padStart(2, '0')).join(''); };

function LiveBar({ a }) {
  useTick(1000);
  const left = a.rest ? a.rest.s - (Date.now() - a.rest.at) / 1000 : 0, now = a.items.find(i => i.id === a.focus) || a.items.find(i => i.sets.some(s => !s.done));
  return html`<div class="live"><button type="button" onClick=${() => nav.go('log')}><${Icon} n="play" fill s=${20} /><span class="grow"><b style="display:block;font-weight:680;line-height:1.2">${a.name}</b><span class="small" style="opacity:.8">${left > 0 ? `Rest ${fmtTime(Math.ceil(left))}` : now ? now.name : 'Tap to continue'}</span></span><span class="num">${fmtTime(T.duration(a))}</span></button></div>`;
}

function App() {
  S.useData();
  const stack = nav.useNav(), here = nav.topScreen(), sheets = stack.filter(e => e.kind === 'sheet'), first = needsSetup(), Screen = first ? Setup : SCREENS[here.name] || Today, bare = first || NO_TABS.includes(here.name), a = S.active(), live = a && !bare && here.name !== 'today', toast = nav.useToast(), tab = nav.currentTab();
  // Each screen keeps its own scroll position.
  useLayoutEffect(() => { window.scrollTo(0, here.scroll || 0); }, [here.key]);
  useEffect(() => { document.body.classList.toggle('bare', bare); document.documentElement.style.setProperty('--live', live ? '56px' : '0px'); }, [bare, live]);
  useEffect(() => { document.body.style.overflow = sheets.length ? 'hidden' : ''; }, [sheets.length > 0]);
  const theme = S.settings().theme; useEffect(() => phone.look(theme), [theme]);
  useEffect(() => {
    const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
    const set = () => { const host = root.dataset.theme, d = theme === 'dark' || (theme === 'system' && (host ? host === 'dark' : dark.matches)); root.dataset.mode = d ? 'dark' : 'light'; const w = here.name === 'workout' ? S.workout(here.params.id) : here.name === 'recipe' ? S.recipe(here.params.id) : null, field = ['today', 'setup'].includes(here.name) ? document.querySelector('.hero')?.dataset.c : w?.color; const top = hexOf(field) || (d ? '#000000' : '#ffffff'); document.querySelector('meta[name=theme-color]')?.setAttribute('content', top); phone.bars(sheets.length ? shade(top, d) : top, d); };
    set(); dark.addEventListener('change', set); const mo = new MutationObserver(set); mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { dark.removeEventListener('change', set); mo.disconnect(); };
  });
  const Tab = ([id, icon, label]) => html`<button type="button" key=${id} aria-current=${tab === id ? 'page' : null} onClick=${() => nav.tab(id)}><${Icon} n=${icon} />${label}</button>`;
  return html`<${PlateParts} /><main id="app" inert=${sheets.length > 0}><${nav.Here.Provider} key=${here.key} value=${here}><${Screen} ...${here.params} /><//></main>
    <${Unsaved} />
    ${live && html`<${LiveBar} a=${a} />`}
    ${!bare && html`<nav class="tabs" aria-label="Main"><div>${[['today', 'today', 'Today'], ['train', 'dumbbell', 'Train'], ['meals', 'food', 'Food'], ['progress', 'progress', 'Progress']].map(Tab)}</div></nav>`}
    ${sheets.map(e => { const C = SHEETS[e.name]; return C && html`<${nav.Here.Provider} key=${e.key} value=${e}><${C} ...${e.params} /><//>`; })}
    ${toast && html`<div class="toast" role="status" key=${toast.key}><span>${toast.text}</span>${toast.action && html`<button type="button" onClick=${() => { nav.hideToast(); toast.action[1](); }}>${toast.action[0]}</button>`}</div>`}`;
}

// The web version was opened with a QR code, by the camera of a phone. What came with the address is taken out of it, so that a reload doesn't bring it again.
const came = () => { const t = location.hash; if (!isCode(t)) return null; try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { /* the preview has no address */ } return t; };
const offer = code => code && nav.closeSheets(() => nav.sheet('import', { file: code, link: true }), true);

export async function boot() {
  const own = window.GYMTRACKER || {}, pictures = loadPictures(), code = phone.android ? null : came();
  if (phone.android) A.before();
  await S.load(() => B.keepCopy('update'));
  await pictures;
  if (own.preview) {
    if (!S.getKV('seeded') && !S.hasOwnData()) { await addSample(); S.setKV('seeded', true); }
    if (!S.getKV('seededFood') && S.hasSample() && !S.allMeals().size) { await addFoodSample(); S.setKV('seededFood', true); S.setKV('seededStats', true); }
    if (!S.getKV('seededStats')) { if (S.hasSample()) await addStatsSample(); S.setKV('seededStats', true); }
  }
  beginSetup(); nav.setShelf({ get: () => S.getKV('unfinished'), set: x => { const n = Object.keys(x).length ? x : null; if (n || S.getKV('unfinished')) S.setKV('unfinished', n); } });
  nav.revive(name => name in SCREENS && !(name === 'log' && !S.active()));
  if (phone.android) A.between();
  const root = document.getElementById('root'); root.textContent = '';
  render(html`<${App} />`, root);
  own.started?.(); phone.ready();
  if (S.joined) setTimeout(() => nav.toast(`${big(S.joined)} foods you had added from files come with the app now. They are there once, not twice.`), 900);
  if (phone.android) A.after(); else { offer(code); addEventListener('hashchange', () => offer(came())); }
  // Once the first screen is there: store the app for offline use if that hasn't happened yet, and keep the weekly copy.
  setTimeout(() => { store(() => nav.toast('GymTracker now works without a connection.')); }, 300); setTimeout(() => { B.weekly().catch(() => {}); }, 12000);
}
// The app went back to an earlier version, but the newer one had already changed how the log is stored.
async function tooNew(help) {
  const c = (await B.copies()).find(x => x.schema <= S.SCHEMA);
  help('Your log was saved by a newer version of the app. Get that version again, or use the copy from before the update.', c && [[`Use the copy from ${fmtFull(c.at)}`, () => B.goBack(c.id, { keep: false }).then(() => location.reload())]]);
}
// The storage of the page is broken, but the Android app has a second copy.
const fromCopy = () => (phone.android && Object.keys(phone.mirrored()).length ? [['Use the second copy of my log', phone.startOver]] : undefined);
boot().catch(e => { console.error(e); phone.ready(); const help = window.GYMTRACKER?.help || (t => { document.getElementById('root').textContent = `GymTracker couldn't start: ${t}`; }); if (e?.code === 'newer') tooNew(help); else help(e?.message || String(e), fromCopy()); });
