// The plates you can give a workout or a recipe, in the groups you choose from: id, name, colour, 1 for white lettering on it, and shades.
// Workouts, recipes and past workouts keep the id, so an id never changes or goes. The Android widget knows the same ids (Widget.java, androidres.py).
// Shades of a metal: in the shadow, turned to the light, the light itself, in between.
export const GROUPS = [
  ['Colour', [['burgundy', 'Burgundy', '#7c1730', 1], ['red', 'Red', '#d7261e', 1], ['orange', 'Orange', '#f07c16'], ['yellow', 'Yellow', '#f5be0b'], ['lime', 'Lime', '#a3cf23'], ['green', 'Green', '#1b8046', 1], ['turquoise', 'Turquoise', '#1fb8b4'],
    ['sky', 'Sky blue', '#74c0f2'], ['blue', 'Blue', '#1f5fc4', 1], ['purple', 'Purple', '#7038b4', 1], ['pink', 'Pink', '#f07bb2'], ['white', 'White', '#f6f6f4'], ['steel', 'Grey', '#c3c9ce'], ['black', 'Black', '#161616', 1]]],
  ['Metallic', [['gold', 'Gold', '#dcb03a', 0, ['#a87a14', '#d9ab33', '#fdf0b4', '#e2b843']], ['silver', 'Silver', '#cfd5da', 0, ['#8f989f', '#c3cad0', '#ffffff', '#d3d9dd']], ['iron', 'Iron', '#4b5056', 1, ['#23262a', '#41464b', '#7d848b', '#53585e']],
    ['copper', 'Copper', '#d07a45', 0, ['#7d3a17', '#c56c38', '#ffdcc0', '#d98450']], ['bronze', 'Bronze', '#a98640', 0, ['#553e14', '#94722f', '#ead7a2', '#a9853d']], ['jade', 'Jade steel', '#4aa386', 0, ['#17503e', '#3c9478', '#c9f7e3', '#52ab8d']], ['cobalt', 'Blue steel', '#3c69a0', 1, ['#1a375e', '#3c69a0', '#c3defa', '#5280b8']]]],
];
export const PLATES = GROUPS.flatMap(g => g[1]);
const BY = Object.fromEntries(PLATES.map(p => [p[0], p]));
export const isPlate = c => typeof c === 'string' && PLATES.some(p => p[0] === c), plateName = c => BY[c]?.[1] || 'Grey', hexOf = c => BY[c]?.[2];
export const whiteOn = c => BY[c]?.[3] === 1;                                                    // White lettering and drawings on it, black ones on all others
export const METALS = Object.fromEntries(GROUPS[1][1].map(p => [p[0], p[4]]));
// Your own new workouts take turns, so that they look different from each other. The metals are for you to choose.
const TURNS = ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'turquoise', 'pink'];
export const nextColor = n => TURNS[n % TURNS.length];

// ---------- The styles for all of them ----------
const parts = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = a => '#' + a.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const light = h => parts(h).reduce((s, v, i) => s + [0.2126, 0.7152, 0.0722][i] * ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), 0);
// Moves a colour towards black or white until it stands out enough from another one
const until = (h, to, good) => { let c = h; for (let i = 0; i < 40 && !good(light(c)); i++) c = hex(parts(c).map((v, k) => v + (parts(to)[k] - v) * 0.06)); return c; };
const legible = (h, white, c) => until(h, c, l => (white ? 1.05 / (l + 0.05) : (l + 0.05) / 0.05) >= 4.7);      // Towards the plate's own colour, on which the lettering reads
// The shades of a metal, dark or light enough for the lettering on a header
export const shades = id => { const [, , c, w, s] = BY[id] || BY.steel; return (s || []).map(x => legible(x, w, c)); };
// --c colour, --on lettering, --off a button on top of it, --edge the colour as a line on the page. A metal has a --shine for small things and a --field for a whole header.
export const plateCss = () => PLATES.map(([id, , c, w, metal]) => {
  const top = 'env(safe-area-inset-top, 0px)', sh = shades(id);
  const shine = metal ? `linear-gradient(135deg,${sh[1]} 8%,${sh[2]} 42%,${sh[3]} 60%,${sh[0]} 94%)` : 'initial';
  const field = metal ? `linear-gradient(${c} calc(${top} + 6px),${c}00 calc(${top} + 120px)),linear-gradient(104deg,${sh[1]},${sh[3]} 24%,${sh[2]} 43%,${sh[3]} 59%,${sh[0]} 88%,${sh[1]})` : 'initial';
  return `[data-c=${id}]{--c:${c};--on:${w ? '#fff;--off:#000' : '#000;--off:#fff'};--edge:${until(c, '#000000', l => 1.05 / (l + 0.05) >= 3.1)};--shine:${shine};--field:${field}}[data-mode=dark] [data-c=${id}]{--edge:${until(c, '#ffffff', l => (l + 0.05) / 0.05 >= 3.6)}}`;
}).join('');
