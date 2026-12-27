// The proposed weight and reps: every set by its own weight and its own planned reps, and the plan's numbers the first time.
import { open } from './lib.mjs'; let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const { p, errs, close } = await open({ now: '2026-12-26T12:00:00', ctxOpts: { timezoneId: 'Europe/Warsaw' } });
const run = (f, a) => p.evaluate(async ([src, a]) => { const S = await import('/js/store.js'), T = await import('/js/lib/train.js'), U = await import('/js/lib/util.js'); return await (new Function('S', 'T', 'U', 'a', 'return (' + src + ')(S,T,U,a)'))(S, T, U, a); }, [f.toString(), a]);
// One exercise: how it was planned, how it went (newest last, with days ago), and what the app proposes for today
const next = (ex, plan, past, opt = {}) => run(async (S, T, U, [ex, plan, past, opt]) => {
  await S.wipe(false); for (const k of ['seeded', 'seededFood', 'seededStats']) S.setKV(k, 1); if (opt.off) S.setSetting({ features: { ...S.settings().features, suggestions: false } });
  if (opt.step) S.patch('exercises', ex, { step: opt.step });
  const sets = plan.map(([w, min, max, k]) => ({ id: U.uid('s'), k: k || 'work', min, max: max ?? min, ...(w == null ? {} : { w }) })); S.save('workouts', { id: 'w1', name: 'A', color: 'red', items: [{ id: 'i1', ex, rest: 120, note: '', sets, ...(opt.edited ? { set: Date.now() } : {}) }] }); S.save('workouts', { id: 'w2', name: 'B', color: 'blue', items: [] });
  for (const [days, l, where = 'w1'] of past) S.save('sessions', { id: U.uid('se'), name: 'A', color: 'red', workoutId: where, ref: null, deload: false, start: Date.now() - days * 864e5, end: Date.now() - days * 864e5 + 36e5, note: '', items: [{ id: U.uid('i'), ex, name: ex, sets: l.map(([w, r, x = {}]) => ({ id: U.uid('s'), k: 'work', w, r, done: true, ...x })) }] });
  const it = T.startSession({ workoutId: 'w1', deload: !!opt.deload }).items[0]; return { sets: it.sets.map(s => `${s.gw ?? '–'}×${s.gr ?? '–'}`).join(' '), title: it.hint?.title || '', why: it.hint?.why || '', fresh: !!it.fresh };
}, [ex, plan, past, opt]);
const is = async (name, args, sets, title) => { const r = await next(...args); ok(r.sets === sets && (title == null || (title instanceof RegExp ? title.test(`${r.title}. ${r.why}`) : r.title === title)), `${name}: ${r.sets} | ${r.title}. ${r.why}`); if (process.argv.includes('show')) console.log(name.padEnd(48), r.sets.padEnd(34), r.title, '|', r.why); return r; };
try {
  const bench = [[100, 4], [95, 4], [90, 4], [85, 4]], dead = [[110, 5], [90, 8], [90, 5], [70, 7]], curl = [[15, 13], [15, 10], [15, 8]], range = [[null, 8, 12], [null, 8, 12], [null, 8, 12]];
  // Planned weights, the first time, also when the exercise was done in another workout
  await is('first time', ['bench-press', bench, []], '100×4 95×4 90×4 85×4', ''); const f = await is('first time, done elsewhere', ['bench-press', [[80, 11], [80, 10], [80, 7]], [[3, [[100, 4], [95, 4], [90, 4]], 'w2']]], '80×11 80×10 80×7', ''); ok(f.fresh, 'known as the plan’s own numbers');
  await is('a weight changed in the plan afterwards', ['bench-press', [[105, 4], [100, 4]], [[3, [[100, 4], [95, 4]]]], { edited: true }], '105×4 100×4', '');
  // Sets that get lighter
  await is('heavy set, lighter ones, all reps done', ['bench-press', bench, [[3, [[100, 4], [95, 4], [90, 4], [85, 4]]]]], '102.5×4 97.5×4 92.5×4 87.5×4', 'Go up a step in every set');
  await is('one set fell short', ['bench-press', bench, [[3, [[100, 4], [95, 4], [90, 3], [85, 4]]]]], '100×4 95×4 90×4 85×4', 'Same weights, get every rep');
  await is('deadlift goes up 5 kg where it is heavy', ['deadlift', dead, [[3, [[110, 5], [90, 8], [90, 5], [70, 7]]]]], '115×5 92.5×8 92.5×5 72.5×7', 'Go up a step in every set');
  await is('light weights gain reps first', ['cable-crossover', [[7.5, 11], [7.5, 9], [6, 10]], [[3, [[7.5, 11], [7.5, 9], [6, 10]]]]], '7.5×12 7.5×10 6×11', /Same weights, add a rep to each set.*2\.5 kg more is a big step/);
  await is('with a small step of their own they go up', ['cable-crossover', [[50, 11], [50, 9], [45, 10]], [[3, [[50, 11], [50, 9], [45, 10]]]], { step: 1 }], '51×11 51×9 46×10', 'Go up a step in every set');
  await is('sets without planned reps', ['bench-press', [[60, null], [50, null]], [[3, [[60, 8], [50, 10]]]]], '60×9 50×11', 'Same weights, add a rep');
  await is('one set more than last time', ['bench-press', bench, [[3, [[100, 4], [95, 4], [90, 4]]]]], '102.5×4 97.5×4 92.5×4 92.5×4');
  await is('a long break', ['bench-press', bench, [[40, [[100, 4], [95, 4], [90, 4], [85, 4]]]]], '90×4 85×4 80×4 77.5×4', /Ease back in/);
  await is('a lighter week', ['bench-press', bench, [[3, [[100, 4], [95, 4], [90, 4], [85, 4]]]], { deload: true }], '85×4 80×4', /Lighter week/);
  await is('short twice in a row', ['bench-press', bench, [[8, [[100, 3], [95, 3], [90, 3], [85, 3]]], [3, [[100, 3], [95, 3], [90, 2], [85, 3]]]]], '90×4 85×4 80×4 77.5×4', /Drop about 10%/);
  await is('at the limit', ['bench-press', bench, [[3, [[100, 4, { rpe: 10 }], [95, 4], [90, 4], [85, 4]]]]], '100×4 95×4 90×4 85×4', 'Repeat last time');
  // One weight, reps that go down
  await is('13, 10, 8 with one weight', ['db-curl', curl, [[3, [[15, 13], [15, 10], [15, 8]]]]], '15×14 15×11 15×9', /Stay at 15 kg, add a rep to each set/);
  await is('and up once there is room', ['db-curl', curl, [[3, [[15, 17], [15, 14], [15, 12]]]]], '17×13 17×10 17×8', 'Go up to 17 kg');
  await is('one of them short', ['db-curl', curl, [[3, [[15, 12], [15, 10], [15, 8]]]]], '15×13 15×10 15×8', 'Stay at 15 kg, get every rep');
  // A range, as before
  await is('range, room left', ['bench-press', range, [[3, [[60, 10], [60, 9], [60, 8]]]]], '60×11 60×10 60×9', /^Stay at 60 kg, add a rep\. Last time 10, 9, 8\. Once every set has 12, you go up\.$/);
  await is('range, all at the top', ['bench-press', range, [[3, [[60, 12], [60, 12], [60, 12]]]]], '62.5×8 62.5×8 62.5×8', /^Go up to 62\.5 kg × 8\. Every set reached 12 reps at 60 kg\.$/);
  await is('range, light dumbbells', ['lateral-raise', range, [[3, [[8, 12], [8, 12], [8, 12]]]]], '10×8 10×8 10×8', 'Go up to 10 kg × 8');
  await is('five by five', ['back-squat', Array(5).fill([null, 5]), [[3, Array(5).fill([100, 5])]]], Array(5).fill('105×5').join(' '), 'Go up to 105 kg × 5');
  await is('five by five, light press', ['overhead-press', Array(5).fill([null, 5]), [[3, Array(5).fill([40, 5])]]], Array(5).fill('42.5×5').join(' '), 'Go up to 42.5 kg × 5');
  await is('range, short twice', ['bench-press', range, [[8, [[60, 7], [60, 6], [60, 6]]], [3, [[60, 7], [60, 7], [60, 6]]]]], '55×12 55×12 55×12', /^Drop to 55 kg × 12\. Under 8 reps at 60 kg twice/);
  await is('range, a set with more than the top', ['bench-press', range, [[3, [[60, 14], [60, 10], [60, 9]]]]], '60×14 60×11 60×10');
  // Body weight, added weight, help
  await is('pull-ups 15, 12, 9', ['pull-up', [[null, 15], [null, 12], [null, 9]], [[3, [[null, 14], [null, 12], [null, 9]]]]], '0×15 0×12 0×9', 'Add a rep to each set');
  await is('pull-ups, all done', ['pull-up', [[null, 15], [null, 12], [null, 9]], [[3, [[null, 15], [null, 12], [null, 9]]]]], '0×16 0×13 0×10', 'Add a rep, or some weight');
  await is('back extension with 10 kg', ['back-extension', [[10, 14], [10, 12], [10, 9]], [[3, [[10, 14], [10, 12], [10, 9]]]]], '10×15 10×13 10×10', /big step/);
  await is('help, all done', ['assisted-pull-up', range, [[3, [[20, 12], [20, 12], [20, 12]]]]], '17.5×8 17.5×8 17.5×8', /^Less help: 17\.5 kg × 8/);
  await is('help in a lighter week is more help', ['assisted-pull-up', range, [[3, [[20, 10], [20, 9], [20, 8]]]], { deload: true }], '22.5×8', /Lighter week: 22\.5 kg of help × 8/);
  await is('no help needed any more', ['assisted-pull-up', range, [[3, [[0, 8], [0, 8], [0, 7]]]]], '0×9 0×9 0×8', 'Add a rep to each set');
  await is('a drop set goes by the last one', ['push-up', [[null, 11], [null, 8], [null, 6, 6, 'drop']], [[3, [[null, 11], [null, 8], [null, 7, { k: 'drop' }]]]]], '0×12 0×9 –×7');
  await is('suggestions off: like last time', ['bench-press', bench, [[3, [[100, 4], [95, 4], [90, 3], [85, 4]]]], { off: true }], '100×4 95×4 90×3 85×4', '');
  await is('time', ['plank', [[null, null]], [[3, [[null, null, { t: 60 }]]]]], '–×–', 'Hold for 1:05');
  // How a plan reads
  const read = await run((S, T) => { const s = l => ({ sets: l.map(([w, min, max, k]) => ({ k: k || 'work', w, min, max: max ?? min })) }); return [s([[100, 4], [95, 4]]), s([[25, 13], [25, 11], [25, 9]]), s([[60, 8, 12], [60, 8, 12]]), s([[null, 15], [null, 12]]), s([[null, 8, 12], [null, 8, 12], [null, 8, 12]]), s([[39, 12], [39, null]]), s([[null, null], [null, null]]), s([[null, null, null, 'fail'], [null, null, null, 'fail']]), s([[null, 10, 10, 'warm'], [80, 5], [80, 5]])].map(x => T.schemeText(x)); });
  ok(JSON.stringify(read) === JSON.stringify(['100 × 4, 95 × 4 (kg)', '25 kg × 13, 11, 9', '2 × 8–12 at 60 kg', '15, 12 reps', '3 × 8–12', '39 kg × 12, –', '2 sets', '2 sets to failure', '2 × 5 at 80 kg, 1 warm-up']), 'how plans read: ' + JSON.stringify(read));
} catch (e) { console.log('STOPPED', e.message.split('\n').slice(0, 6).join('\n')); fail++; }
console.log(errs.join('\n') || 'no page errors'); console.log(pass, 'passed', fail, 'failed'); await close();
