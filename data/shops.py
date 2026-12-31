# Checks what shops and restaurants sell in data/lists/shops.txt and packs it into the app. Usage: python3 -I data/shops.py [write]
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); src = HERE + '/lists/shops.txt'; out = HERE + '/../app/js/data/shops-data.js'
foods = {}; cats = set()
for l in open(HERE + '/../app/js/data/foods-data.js', encoding='utf8'):
    p = l.rstrip('\n').split('|')
    if len(p) == 9: foods[p[0].rstrip('*')] = p; cats.add(p[3])
cats |= {'supp', 'other'}
def ok_code(c):
    if not re.fullmatch(r'\d{8}|\d{13}', c): return False
    d = [int(x) for x in c[:-1]][::-1]; return (10 - sum(x * (3 if i % 2 == 0 else 1) for i, x in enumerate(d)) % 10) % 10 == int(c[-1])
COLS = ['kcal', 'p', 'c', 'sug', 'fib', 'f', 'sat', 'salt']; BRAND = {'ah': 'AH', 'jumbo': 'Jumbo'}; seen = {}; ids = set(); about = []; shops = {}; shop = None; bad = codes_n = odd = 0
def no(*a):
    global bad; bad += 1; print(*a)
for l in open(HERE + '/lists/brands.txt', encoding='utf8'):                                  # What the other list has already
    if l.strip() and l[0] != '#':
        for c in l.split('|')[0].split(','): seen[c.zfill(13)] = 'brands.txt'
for l in open(src, encoding='utf8'):
    l = l.rstrip('\n')
    if l.startswith('## '): shop = l[3:].split(':')[0]; shops[shop] = []; continue
    if l.startswith('@'): about.append(l.split(' ', 1)[1]); assert l.startswith('@%d ' % len(about)); continue
    if not l or l[0] == '#': continue
    codes, kind, unit, por, name, brand, alt, vals = l.split('|'); v = vals.split(); base = dict(zip(COLS, v[:8])); extra = v[8:]; own = not codes[0].isdigit()
    if own and not re.fullmatch(r'ff(-[a-z0-9]+)+', codes): no('ID?', codes)
    for c in [] if own else codes.split(','):
        codes_n += 1
        if not ok_code(c): no('BAD CHECK DIGIT', c, name)
        if c.zfill(13) in seen: no('TWICE', c, name, seen[c.zfill(13)])
        seen[c.zfill(13)] = name
    if codes in ids: no('ID TWICE', codes)
    ids.add(codes)
    if kind[0] == '=' and kind[1:] not in cats or kind[0] != '=' and kind not in foods: no('NO SUCH KIND', kind, name)
    if unit not in ('', 'm') or not por or any(not re.fullmatch(r'[^:,]+:\d+(\.\d+)?', x) for x in por.split(',')): no('UNIT OR PORTION', name, por)
    n = {k: float(x) for k, x in base.items() if x != '-'}
    if any(k not in n for k in ('kcal', 'p', 'c', 'f')): no('VALUES', name)
    e = 4 * n['p'] + 4 * n['c'] + 9 * n['f'] + 2 * n.get('fib', 0)
    if abs(e - n['kcal']) > max(14, n['kcal'] * .12): odd += 1; 'odd' in sys.argv and print('ENERGY', shop, brand, name, n['kcal'], round(e))
    if n.get('sug', 0) > n['c'] + .65 or n.get('sat', 0) > n['f'] + .45: no('PART > WHOLE', name)
    if any(x.startswith('about=') and not 0 < int(x[6:]) <= len(about) for x in extra): no('ABOUT?', name)
    shops[shop].append('|'.join([codes, kind, unit, por, name, '' if brand == BRAND.get(shop) else brand, alt, ','.join('' if x == '-' else x for x in v[:8]), ' '.join(extra)]).rstrip('|'))
print({k: len(v) for k, v in shops.items()}, 'together', sum(map(len, shops.values())), 'with', codes_n, 'barcodes; problems:', bad, 'energy that doesn\'t fit:', odd)
if 'write' in sys.argv and not bad:
    js = lambda s: s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    open(out, 'w', encoding='utf8').write('''// What shops and restaurants sell. Generated from data/lists/shops.txt, don't edit by hand.
// Shops and brands (ah, jumbo, lidl, nl): contains information from Open Food Facts (https://openfoodfacts.org), made available under the
// Open Database License (https://opendatacommons.org/licenses/odbl/1-0/). That part is offered under the same licence.
// Restaurants: from their own nutrition tables, as ABOUT says.
// barcodes or id|kind of food or =category|unit|portions|name|brand|other words|kcal,p,c,sug,fib,f,sat,salt|more
export const ABOUT = [
''' + ''.join('  ' + repr(x).replace('\\\\', '\\') + ',\n' for x in about) + '];\nexport const SHOP_DATA = {\n' + ''.join("  '%s': `\n%s\n`,\n" % (k, js('\n'.join(v))) for k, v in shops.items()) + '};\n')
    print('written', out, os.path.getsize(out))
