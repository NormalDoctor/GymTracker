// Turns the packed lists of products into food objects. What the label doesn't say comes from their kind of food (see store.js).
import { BRAND_COLS, BRAND_DATA } from './brands-data.js';
import { ABOUT, SHOP_DATA } from './shops-data.js';

// Shops and restaurants whose products come along: id, countries, name, brand if a line has none, words to search for. Each can be switched off in Settings.
export const SHOPS = [
  { id: 'ah', in: 'nl', name: 'Albert Heijn', brand: 'AH', alt: 'albert heijn' }, { id: 'jumbo', in: 'nl', name: 'Jumbo', brand: 'Jumbo' }, { id: 'lidl', in: 'nl pl', name: 'Lidl', sub: 'Netherlands and Poland', alt: 'lidl' },
  { id: 'nl', in: 'nl', name: 'Brands in Dutch shops', sub: 'Campina, Calvé, Unox and others' }, { id: 'pl', in: 'pl', name: 'Brands in Polish shops', sub: 'Piątnica, Mlekovita, Wedel and others' },
  { id: 'mcd-nl', in: 'nl', name: "McDonald's", sub: 'Netherlands', eat: true }, { id: 'mcd-pl', in: 'pl', name: "McDonald's", sub: 'Poland', eat: true }, { id: 'kfc-nl', in: 'nl', name: 'KFC', sub: 'Netherlands', eat: true }, { id: 'kfc-pl', in: 'pl', name: 'KFC', sub: 'Poland', eat: true },
  { id: 'bk-nl', in: 'nl', name: 'Burger King', sub: 'Netherlands', eat: true }, { id: 'bk-pl', in: 'pl', name: 'Burger King', sub: 'Poland', eat: true }, { id: 'subway-nl', in: 'nl', name: 'Subway', sub: 'Netherlands', eat: true }, { id: 'febo', in: 'nl', name: 'FEBO', sub: 'Netherlands', eat: true },
];
// Portions and values are unpacked when a food is used, so thousands of them don't hold up the start.
const portions = por => por.split(',').map(x => { const i = x.lastIndexOf(':'); return [x.slice(0, i), +x.slice(i + 1)]; });
const values = (vals, more) => { const v = vals.split(','), n = {}; BRAND_COLS.forEach((k, i) => { if (v[i]) n[k] = +v[i]; }); for (const x of (more || '').split(' ')) { const [k, y] = x.split('='); if (y && k !== 'src' && k !== 'about') n[k] = +y; } return n; };
const read = (text, shop) => text.trim().split('\n').map(line => {
  const [codes, kind, u, por, name, brand, alt, vals, more] = line.split('|'), list = codes.split(','), own = codes.startsWith('ff-'), said = k => more?.match(`(?:^| )${k}=(\\S+)`)?.[1]; let n, p;
  return { id: own ? codes : 'b' + list[0], name, brand: brand || shop.brand, alt: [alt, shop.alt].filter(Boolean).join(' '), ...(kind[0] === '=' ? { cat: kind.slice(1) } : { kind }), u: u === 'm' ? 'ml' : 'g', get por() { return p ||= portions(por); }, get n() { return n ||= values(vals, more); },
    codes: own ? [] : list.filter(c => /^\d+$/.test(c)), src: said('src') || (own ? 'r' : 'o'), ...(own ? { about: ABOUT[said('about') - 1] } : {}), shop: shop.id, preset: true };
});
const all = SHOPS.filter(s => SHOP_DATA[s.id]).flatMap(s => read(SHOP_DATA[s.id], s)), lidl = new Set(all.filter(f => f.shop === 'lidl').map(f => f.brand));
export const PRESET_BRANDS = [...read(BRAND_DATA, SHOPS.find(s => s.id === 'pl')).map(f => (lidl.has(f.brand) ? Object.defineProperties(f, { shop: { value: 'lidl', enumerable: true }, alt: { value: f.alt + ' lidl', enumerable: true } }) : f)), ...all];
