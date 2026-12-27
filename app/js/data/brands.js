// Turns the packed list of brand products into food objects. What the label doesn't say comes from their kind of food (see store.js).
import { BRAND_COLS, BRAND_DATA } from './brands-data.js';
export const PRESET_BRANDS = BRAND_DATA.trim().split('\n').map(line => {
  const [codes, kind, u, por, name, brand, alt, vals, more] = line.split('|'), v = vals.split(','), n = {}, list = codes.split(','), extra = {};
  BRAND_COLS.forEach((k, i) => { if (v[i]) n[k] = +v[i]; });
  for (const x of (more || '').split(' ').filter(Boolean)) { const [k, y] = x.split('='); if (k === 'src') extra.src = y; else n[k] = +y; }
  return { id: 'b' + list[0], name, brand, alt, kind, u: u === 'm' ? 'ml' : 'g', por: por.split(',').map(x => { const i = x.lastIndexOf(':'); return [x.slice(0, i), +x.slice(i + 1)]; }), n, codes: list.filter(c => /^\d+$/.test(c)), src: 'o', ...extra, preset: true };
});
