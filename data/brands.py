# Checks the brand products in data/lists/brands.txt and packs them into the app. Usage: python3 -I data/brands.py [write]
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); src = HERE + '/lists/brands.txt'; out = HERE + '/../app/js/data/brands-data.js'
foods = {}
for l in open(HERE + '/../app/js/data/foods-data.js', encoding='utf8'):
    p = l.rstrip('\n').split('|')
    if len(p) == 9: foods[p[0].rstrip('*')] = p
def ok_code(c):
    if not re.fullmatch(r'\d{8}|\d{13}', c): return False
    d = [int(x) for x in c[:-1]][::-1]; return (10 - sum(x * (3 if i % 2 == 0 else 1) for i, x in enumerate(d)) % 10) % 10 == int(c[-1])
COLS = ['kcal', 'p', 'c', 'sug', 'fib', 'f', 'sat', 'salt']; seen = {}; lines = []; bad = 0; codes_n = 0; brands = set()
for l in open(src, encoding='utf8'):
    l = l.rstrip('\n')
    if not l or l[0] == '#': continue
    codes, kind, unit, por, name, brand, alt, vals = l.split('|'); v = vals.split(); base = dict(zip(COLS, v[:8])); extra = v[8:]
    for c in codes.split(','):
        if re.fullmatch(r'[a-z]+(-[a-z]+)*', c): continue
        codes_n += 1
        if not ok_code(c): print('BAD CHECK DIGIT', c, name); bad += 1
        if c in seen: print('TWICE', c, name, seen[c]); bad += 1
        seen[c] = name
    if kind not in foods: print('NO SUCH KIND', kind, name); bad += 1
    n = {k: float(x) for k, x in base.items() if x != '-'}
    if all(k in n for k in ('kcal', 'p', 'c', 'f')):
        e = 4 * n['p'] + 4 * n['c'] + 9 * n['f'] + 2 * n.get('fib', 0) + 7 * sum(float(x[4:]) for x in extra if x.startswith('alc='))
        if abs(e - n['kcal']) > max(12, n['kcal'] * .06): print('ENERGY', brand, name, n['kcal'], round(e))
    if n.get('sug', 0) > n.get('c', 999) + .05 or n.get('sat', 0) > n.get('f', 999) + .05: print('PART > WHOLE', name); bad += 1
    brands.add(brand)
    lines.append('|'.join([codes, kind, unit, por, name, brand, alt, ','.join('' if x == '-' else x for x in v[:8]), ' '.join(extra)]))
print(len(lines), 'products', codes_n, 'barcodes', len(brands), 'brands', 'problems:', bad)
if 'write' in sys.argv and not bad:
    open(out, 'w', encoding='utf8').write('// Brand products with their barcodes. Generated, don\'t edit by hand.\n// Contains information from Open Food Facts (https://openfoodfacts.org), made available under the Open Database License\n// (https://opendatacommons.org/licenses/odbl/1-0/). This file is offered under the same licence.\n// barcodes|kind of food|unit|portions|name|brand|other words|kcal,p,c,sug,fib,f,sat,salt|more\nexport const BRAND_COLS = \'' + ' '.join(COLS) + '\'.split(\' \');\nexport const BRAND_DATA = `\n' + '\n'.join(lines) + '\n`;\n')
    print('written', out)
