// Turns the plain-text exercise lists into objects, and names the muscles, equipment and logging types.
import { UPPER } from './exercises-upper.js';
import { LOWER } from './exercises-lower.js';
import { STRETCHES } from './exercises-stretches.js';
import { DRAWINGS } from './drawings.js';
import { fold } from '../lib/util.js';

export const MUSCLES = {
  chest: 'Chest', 'front-delts': 'Front delts', 'side-delts': 'Side delts', 'rear-delts': 'Rear delts',
  lats: 'Lats', 'upper-back': 'Upper back', traps: 'Traps', 'lower-back': 'Lower back',
  biceps: 'Biceps', triceps: 'Triceps', forearms: 'Forearms', abs: 'Abs', obliques: 'Obliques',
  quads: 'Quads', hamstrings: 'Hamstrings', glutes: 'Glutes', adductors: 'Inner thighs', abductors: 'Outer hips',
  calves: 'Calves', neck: 'Neck',
};
export const GROUPS = [
  { id: 'chest', name: 'Chest', m: ['chest'] },
  { id: 'back', name: 'Back', m: ['lats', 'upper-back', 'traps', 'lower-back'] },
  { id: 'shoulders', name: 'Shoulders', m: ['front-delts', 'side-delts', 'rear-delts'] },
  { id: 'arms', name: 'Arms', m: ['biceps', 'triceps', 'forearms'] },
  { id: 'legs', name: 'Legs', m: ['quads', 'hamstrings', 'glutes', 'adductors', 'abductors', 'calves'] },
  { id: 'core', name: 'Core', m: ['abs', 'obliques'] },
];
export const EQUIPMENT = {
  bar: 'Barbell', ez: 'EZ bar', trap: 'Trap bar', db: 'Dumbbells', kb: 'Kettlebell', cable: 'Cable', mach: 'Machine',
  smith: 'Smith machine', body: 'Body weight', band: 'Band', ball: 'Ball', plate: 'Weight plate', cardio: 'Cardio', stretch: 'Stretch', other: 'Other',
};
// What you write down for each kind of exercise. w = weight (kg), r = reps, t = time (s), d = distance (m)
export const TYPES = {
  wr: { name: 'Weight and reps', cols: ['w', 'r'] },
  bw: { name: 'Reps, added weight if you like', cols: ['w', 'r'], optional: 'w' },
  as: { name: 'Assisted: help and reps', cols: ['w', 'r'] },
  t: { name: 'Time', cols: ['t'] },
  dt: { name: 'Distance and time', cols: ['d', 't'] },
  wd: { name: 'Weight and distance', cols: ['w', 'd'] },
};

const list = s => (s ? s.split(',').map(x => x.trim()).filter(Boolean) : []);
function parse(text) {
  return text.trim().split(/\n\s*\n/).map(block => {
    const [head, ...lines] = block.trim().split('\n');
    const [id, name, pl, eq, type, main, help, reuse] = head.split('|').map(x => x.trim());
    const img = reuse || (DRAWINGS.has(id) ? id : null);
    return {
      id, name, pl, eq, type, main: list(main), help: list(help), img, preset: true,
      steps: lines.filter(l => !l.startsWith('!')), cue: (lines.find(l => l.startsWith('!')) || '').slice(1),
    };
  });
}

export const PRESET_EXERCISES = [...parse(UPPER), ...parse(LOWER), ...parse(STRETCHES)];
// Something held to stay mobile. It isn't training for the muscle, so it doesn't count as a set for it, and a longer hold is no record.
export const isStretch = ex => ex?.eq === 'stretch';

// Text a search looks through: English name, Polish name, muscles and equipment.
export const searchText = e => fold([e.name, e.pl, ...(e.main || []).map(m => MUSCLES[m]), EQUIPMENT[e.eq], e.eq === 'db' ? 'db hantle' : '', e.eq === 'bar' ? 'bb sztanga' : '', e.eq === 'stretch' ? 'stretching mobility rozciaganie mobilnosc' : ''].join(' ')).replace(/-/g, ' ');
