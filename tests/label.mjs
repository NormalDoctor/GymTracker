// Understanding nutrition tables, without any picture: the pieces of text a reader would find go in, values per 100 g come out. First tables drawn up at
// random, then packs that gave trouble. Runs in Node alone, no browser.
import { dice, pieces, table, typed } from './tablekit.mjs'; import { FIELDS, decide, readTable, whole } from '../app/js/lib/label.js';
let good = 0, bad = 0; const ok = (is, what, more = '') => { if (is) good++; else bad++; console.log(is ? 'ok  ' : 'FAIL', what, is ? '' : typeof more === 'string' ? more : JSON.stringify(more)?.slice(0, 400)); };
const same = (r, v) => FIELDS.every(k => (r?.v[k] ?? null) === (v[k] ?? null)), said = r => r && FIELDS.map(k => `${k} ${r.v[k]}${r.sure[k] ? '' : '?'}`).join(', ');

// ---------- At random ----------
{ const N = 1500; let right = 0, sure = 0, lies = 0, unit = 0, done = 0; const wrong = []; for (let s = 1; s <= N; s++) { const d = dice(s), t = table(d), r = readTable(pieces(d, t)); if (same(r, t.v)) right++; else wrong.push(s); if (r && r.per !== t.per) unit++; if (r && whole(r)) done++; for (const k of FIELDS) if (r?.sure[k]) { if (r.v[k] === (t.v[k] ?? null)) sure++; else lies++; } }
  ok(right >= N * 0.985, `${right} of ${N} tables completely right, in five languages`, wrong.slice(0, 12)); ok(lies <= 3, `${lies} wrong values among ${sure} that it calls certain`); ok(unit <= N * 0.003, 'grams and millilitres are told apart', unit); ok(done > N * 0.6, `${done} are beyond doubt at the first look`); }
// The same with a shaky hand: several looks at one table, each with mistakes of its own, until nothing is in doubt or five are over
{ const N = 400, slim = r => { const { places, used, ...x } = r; return x; }; let right = 0, lies = 0, sure = 0, done = 0, doneRight = 0, looks = 0; for (let s = 1; s <= N; s++) { const d = dice(70000 + s), t = table(d), reads = []; let r = null; for (let i = 0; i < 5; i++) { looks++; const x = readTable(pieces(d, t, { shaky: 0.04 })); if (x) reads.push(slim(x)); r = reads.length ? decide(reads) : null; if (reads.length > 1 && whole(r)) break; } const all = same(r, t.v); if (all) right++; if (whole(r)) { done++; if (all) doneRight++; } for (const k of FIELDS) if (r?.sure[k]) { if (r.v[k] === (t.v[k] ?? null)) sure++; else lies++; } }
  ok(right >= N * 0.98, `${right} of ${N} right after several shaky looks, ${(looks / N).toFixed(1)} on average`); ok(lies <= 2, `${lies} wrong values among ${sure} that it calls certain then`); ok(doneRight >= done - 2, `${done} are complete, ${doneRight} of them right`); }

// ---------- Packs ----------
const read = text => readTable(typed(text)), pack = (what, text, v, per = 'g') => { const r = read(text); ok(same(r, v) && r.per === per, what, `${said(r)} per ${r?.per}`); return r; };
pack('Dutch, with a portion', `
Voedingswaarde per      100 g            portie (30 g)
energie                 2183 kJ / 523 kcal   655 kJ / 157 kcal
vetten, waarvan         30 g             9,0 g
- verzadigde vetzuren   2,4 g            0,7 g
- onverzadigde vetzuren 27,6 g           8,3 g
koolhydraten, waarvan   55 g             17 g
- suikers               2,9 g            0,9 g
vezels                  4,3 g            1,3 g
eiwitten                6,1 g            1,8 g
zout                    1,20 g           0,36 g`, { kcal: 523, f: 30, sat: 2.4, c: 55, sug: 2.9, fib: 4.3, p: 6.1, salt: 1.2 });
pack('the portion stands first', `
Wartość odżywcza             w porcji 30 g   w 100 g
Wartość energetyczna         641 kJ          2137 kJ
                             153 kcal        511 kcal
Tłuszcz                      8,4 g           28 g
w tym kwasy
tłuszczowe nasycone          0,7 g           2,3 g
Węglowodany                  17 g            56 g
w tym cukry                  1,3 g           4,2 g
Błonnik                      0,7 g           2,2 g
Białko                       2,3 g           7,7 g
Sól                          0,81 g          2,7 g`, { kcal: 511, f: 28, sat: 2.3, c: 56, sug: 4.2, fib: 2.2, p: 7.7, salt: 2.7 });
pack('written as a sentence', `
Gemiddelde voedingswaarde per 100 g: energie kJ 2749 / kcal 665,
vetten 59,0 g, waarvan verzadigde vetzuren 7,5 g, koolhydraten 14,0 g,
waarvan suikers 5,1 g, vezels 7,0 g, eiwitten 16,0 g, zout* 0,01 g.
* Het zoutgehalte bestaat uit van nature voorkomend natrium.`, { kcal: 665, f: 59, sat: 7.5, c: 14, sug: 5.1, fib: 7, p: 16, salt: 0.01 });
pack('a drink, with vitamins', `
Voedingswaarde:              100 ml     120 ml
energie                      223 kJ     268 kJ
                             (53 kcal)  (64 kcal)  (3%*)
vetten                       2,8 g      3,4 g      (5%*)
- waarvan verzadigde vetzuren 0,3 g     0,4 g      (2%*)
koolhydraten                 5,9 g      7,1 g      (3%*)
- waarvan suikers            2,8 g      3,4 g      (4%*)
eiwitten                     1,1 g      1,3 g      (3%*)
zout                         0,09 g     0,11 g     (2%*)
calcium                      120 mg     144 mg
vitamine D                   0,75 µg    0,90 µg`, { kcal: 53, f: 2.8, sat: 0.3, c: 5.9, sug: 2.8, p: 1.1, salt: 0.09 }, 'ml');
pack('two languages in a row, a "g" taken for a 9', `
Średnia wartość odżywcza /  Average nutrition information   100 g
Energia / energy                                            2201 kJ/
                                                            528 kcal
Tłuszcz / fat                                               349
w tym kwasy tłuszczowe nasycone / of which saturates        2,39
Węglowodany / carbohydrate                                  48 g
w tym cukry / of which sugars                               1,5 g
Błonnik / fibre                                             4,2 g
Białko / protein                                            5,5 g
Sól / salt                                                  1,7 g`, { kcal: 528, f: 34, sat: 2.3, c: 48, sug: 1.5, fib: 4.2, p: 5.5, salt: 1.7 });
pack('a sweet with less sugar: sweeteners have less energy', `
Nutrition information    per 100 g
Energy                   1430 kJ / 345 kcal
Fat                      15 g
of which saturates       9,1 g
Carbohydrate             62 g
of which sugars          0,5 g
of which polyols         58 g
Protein                  4,0 g
Salt                     0,10 g`, { kcal: 345, f: 15, sat: 9.1, c: 62, sug: 0.5, p: 4, salt: 0.1 });
pack('less than: 0,5 g counts', `
Waarden per 100 g
Energie                  1561 kJ / 371 kcal
Vetten                   6,7 g
waarvan verzadigde vetzuren 1,1 g
Koolhydraten             59,5 g
waarvan suikers          <0,5 g
Vezels                   9,7 g
Eiwitten                 13,2 g
Zout                     <0,01 g`, { kcal: 371, f: 6.7, sat: 1.1, c: 59.5, sug: 0.5, fib: 9.7, p: 13.2, salt: 0.01 });
{ const r = read(`
Nutrition               per serving 30 g
Energy                  655 kJ / 157 kcal
Fat                     9,0 g
of which saturates      0,7 g
Carbohydrate            17 g
of which sugars         0,9 g
Protein                 1,8 g
Salt                    0,36 g`); ok(r && FIELDS.every(k => !r.sure[k]), 'only a portion on the pack: nothing is certain', said(r)); }
ok(!read(`
Ingrediënten: tarwebloem, water, zout,
suiker, gist, vetten (zonnebloem).
Ten minste houdbaar tot: 12-05-2027`)?.fits, 'a list of ingredients is no table');

// ---------- Several looks ----------
const good1 = `
per                     100 g
energie                 2183 kJ / 523 kcal
vetten                  30 g
waarvan verzadigd       2,4 g
koolhydraten            55 g
waarvan suikers         2,9 g
vezels                  4,3 g
eiwitten                6,1 g
zout                    1,2 g`;
{ const a = read(good1), b = read(good1.replace('55 g', '65 g')), c = read(good1.replace('1,2 g', '12 g')); ok(same(decide([b, a]), a.v) && decide([b, a]).sure.c, 'one look misread a number: the other one puts it right', said(decide([b, a]))); ok(decide([a, c, a]).v.salt === 1.2, 'a lost comma is outvoted'); ok(!c.sure.salt, 'and on its own it is never certain', said(c));
  const other = read(good1.replace('2183 kJ / 523 kcal', '630 kJ / 149 kcal').replace('30 g', '3,1 g').replace('2,4 g', '0,7 g').replace('55 g', '22,3 g').replace('2,9 g', '8,4 g').replace('4,3 g', '1,3 g').replace('6,1 g', '7,6 g').replace('1,2 g', '0,6 g')); ok(same(decide([a, other, other]), other.v), 'another pack in front of the camera: the newer numbers win', said(decide([a, other, other]))); }
console.log(`${bad ? 'FAIL' : 'all good'}: ${good} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
