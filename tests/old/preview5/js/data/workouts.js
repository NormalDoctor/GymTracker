// Ready-made workouts and multi-week programs.
// A line is: exercise, sets x reps (or time), rest in seconds, superset letter (optional)
const W = (id, name, color, note, rows) => ({ id, name, color, note, preset: true, items: rows.trim().split('\n').map((line, i) => row(line.trim(), i)) });

function row(line, i) {
  const [ex, scheme, rest, group] = line.split(/\s+/);
  const [n, target] = scheme.split('x');
  const [a, b] = target.replace('s', '').split('-').map(Number);
  const set = target.endsWith('s') ? { k: 'work', t: a, tmax: b || null } : { k: 'work', min: a, max: b || a };
  return { id: 'i' + i, ex, rest: +rest, group: group || null, note: '', sets: Array.from({ length: +n }, (_, j) => ({ id: `s${j}`, ...set })) };
}

export const PRESET_WORKOUTS = [
  W('full-body-a', 'Full body A', 'red', 'A complete session for your whole body. Alternate it with Full body B.', `
    back-squat 3x5-8 180
    bench-press 3x6-10 150
    barbell-row 3x6-10 120
    lateral-raise 2x12-15 60
    plank 3x45s 60`),
  W('full-body-b', 'Full body B', 'blue', 'The other half of a two-workout week.', `
    romanian-deadlift 3x6-10 150
    overhead-press 3x6-10 150
    lat-pulldown 3x8-12 120
    leg-press 2x10-15 120
    db-curl 2x10-12 60 a
    rope-pushdown 2x10-12 60 a`),
  W('push', 'Push day', 'red', 'Chest, shoulders and triceps.', `
    bench-press 4x6-8 150
    incline-db-press 3x8-10 120
    seated-db-press 3x8-10 120
    lateral-raise 3x12-15 60
    rope-pushdown 3x10-12 60
    overhead-cable-extension 2x12-15 60`),
  W('pull', 'Pull day', 'blue', 'Back, rear shoulders and biceps.', `
    pull-up 4x6-10 150
    barbell-row 3x8-10 120
    seated-cable-row 3x10-12 90
    face-pull 3x12-15 60
    barbell-curl 3x8-12 75
    hammer-curl 2x10-12 60`),
  W('legs', 'Leg day', 'yellow', 'Quads, hamstrings, glutes and calves.', `
    back-squat 4x6-8 180
    romanian-deadlift 3x8-10 150
    leg-press 3x10-12 120
    lying-leg-curl 3x10-12 75
    standing-calf-raise 4x10-15 60`),
  W('upper-a', 'Upper body A', 'red', 'Heavier chest and back.', `
    bench-press 4x6-8 150
    barbell-row 4x6-8 150
    incline-db-press 3x8-12 120
    lat-pulldown 3x8-12 90
    lateral-raise 3x12-15 60
    ez-bar-curl 3x10-12 60 a
    skull-crusher 3x10-12 60 a`),
  W('lower-a', 'Lower body A', 'yellow', 'Squat first, then the back of the legs.', `
    back-squat 4x5-8 180
    romanian-deadlift 3x8-10 150
    walking-lunge 3x10-12 90
    leg-extension 3x12-15 60
    standing-calf-raise 4x10-15 60`),
  W('upper-b', 'Upper body B', 'blue', 'Heavier shoulders and pull-ups.', `
    overhead-press 4x6-8 150
    pull-up 4x6-10 150
    db-bench-press 3x8-12 120
    seated-cable-row 3x8-12 90
    face-pull 3x12-15 60
    hammer-curl 3x10-12 60 a
    triceps-pushdown 3x10-12 60 a`),
  W('lower-b', 'Lower body B', 'green', 'Deadlift first, then quads and glutes.', `
    deadlift 3x4-6 180
    front-squat 3x6-8 150
    hip-thrust 3x8-12 120
    lying-leg-curl 3x10-12 75
    seated-calf-raise 4x12-15 60`),
  W('five-a', '5×5 day A', 'red', 'Three big lifts, five sets of five. Alternate with day B.', `
    back-squat 5x5 180
    bench-press 5x5 180
    barbell-row 5x5 180`),
  W('five-b', '5×5 day B', 'blue', 'Squat, press and one heavy set of deadlifts.', `
    back-squat 5x5 180
    overhead-press 5x5 180
    deadlift 1x5 180`),
  W('dumbbells', 'Dumbbells only', 'green', 'A full-body session with a pair of dumbbells and a bench.', `
    goblet-squat 3x10-12 90
    db-bench-press 3x8-12 90
    one-arm-db-row 3x8-12 90
    db-romanian-deadlift 3x10-12 90
    seated-db-press 3x8-12 90
    db-curl 2x10-15 60 a
    overhead-db-extension 2x10-15 60 a`),
  W('arms-shoulders', 'Arms and shoulders', 'yellow', 'Supersets that keep the session short.', `
    ez-bar-curl 3x8-12 75 a
    skull-crusher 3x8-12 75 a
    incline-db-curl 3x10-12 60 b
    overhead-cable-extension 3x10-12 60 b
    lateral-raise 4x12-15 45
    rear-delt-raise 3x12-15 45`),
  W('bodyweight', 'Body weight at home', 'steel', 'One circuit, no equipment. Rest after each round.', `
    bodyweight-squat 4x15-25 75 a
    push-up 4x8-20 75 a
    glute-bridge 4x12-20 75 a
    plank 4x40s 75 a`),
  W('core', 'Core, 15 minutes', 'steel', 'Add it after any workout.', `
    hanging-knee-raise 3x10-15 45
    cable-crunch 3x12-15 45
    side-plank 3x30s 30
    dead-bug 3x10 30`),
];

// pattern: one or more week plans that repeat in turn. Days are 0 = Monday to 6 = Sunday. deload: the lighter weeks.
const P = (id, name, weeks, deload, note, pattern) => ({
  id, name, weeks, deload, note, preset: true,
  pattern: pattern.map(week => week.split(',').map(d => { const [day, w] = d.trim().split(' '); return { day: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].indexOf(day), w }; })),
});
export const PRESET_PROGRAMS = [
  P('basics', 'Full body basics', 8, [4, 8], 'Three days a week. The best place to start or to come back after a break.', ['mon full-body-a, wed full-body-b, fri full-body-a', 'mon full-body-b, wed full-body-a, fri full-body-b']),
  P('upper-lower', 'Upper Lower', 8, [4, 8], 'Four days a week. Every muscle gets trained twice.', ['mon upper-a, tue lower-a, thu upper-b, fri lower-b']),
  P('ppl', 'Push Pull Legs', 8, [4, 8], 'Three days a week with plenty of work per muscle.', ['mon push, wed pull, fri legs']),
  P('ppl-6', 'Push Pull Legs, 6 days', 6, [6], 'Each day twice a week. For when you recover well and like the gym.', ['mon push, tue pull, wed legs, thu push, fri pull, sat legs']),
  P('five-by-five', 'Strength 5×5', 12, [4, 8, 12], 'Three days a week on the big lifts, adding weight whenever you hit every rep.', ['mon five-a, wed five-b, fri five-a', 'mon five-b, wed five-a, fri five-b']),
  P('home', 'Dumbbells at home', 6, [6], 'Three days a week with one pair of dumbbells and a bench.', ['mon dumbbells, wed dumbbells, fri dumbbells']),
];
