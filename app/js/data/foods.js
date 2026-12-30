// Turns the packed food table into food objects. Vitamins and minerals are unpacked only when a food is used.
import { COLS, FOOD_DATA } from './foods-data.js';

const unpack = text => { const v = text.split(','), n = {}; COLS.forEach((k, i) => { if (v[i] !== undefined && v[i] !== '') n[k] = +v[i]; }); return n; };
export const PRESET_FOODS = FOOD_DATA.trim().split('\n').map(line => {
  const [id, name, pl, cat, u, por, alt, src, values] = line.split('|'); let n;
  return { id: id.replace('*', ''), name, pl, cat, u: u === 'm' ? 'ml' : u === 'p' ? 'pc' : 'g', por: por ? por.split(',').map(x => { const i = x.lastIndexOf(':'); return [x.slice(0, i), +x.slice(i + 1)]; }) : [], alt, src, top: id.endsWith('*'), preset: true, get n() { return n || (n = unpack(values)); } };
});
export const SOURCES = {
  c: 'Ciqual 2025, the food composition table of Anses, France',
  u: 'the food composition tables of the US Department of Agriculture (USDA)',
  m: 'the Ciqual (France) and USDA (US) food composition tables, partly with typical label values',
  l: 'typical labels of this kind of product. Vitamins and minerals are not known',
  o: 'Open Food Facts, a list kept by volunteers',
  r: 'the nutrition tables of the restaurants',
};
