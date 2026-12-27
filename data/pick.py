# Finds the products named in a list like data/lists/pick.txt in the TryVit copy of Open Food Facts data, checks them, and writes them in the
# form of brands.txt to /tmp/picked.txt. Usage: python3 -I data/pick.py [list]. Needs the data once: data/fetch.sh tryvit
import os, re, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import tvn
d = tvn.load(); used = set()
for l in open(HERE + '/lists/brands.txt', encoding='utf8'):
    if l[0] != '#' and '|' in l: used |= set(l.split('|')[0].split(','))
out, miss, odd = [], [], []
for l in open(sys.argv[1] if len(sys.argv) > 1 else HERE + '/lists/pick.txt', encoding='utf8'):
    l = l.rstrip('\n')
    if not l or l[0] == '#': continue
    where, name, brand, kind, unit, por, alt = l.rsplit('|', 6); b, n = where.split('~', 1)
    hits = [(e, x) for e, x in d.items() if re.search(b, x['brand']) and re.search(n, x['name'], re.I) and tvn.ok_code(e) and e not in used]
    def fine(x):
        e = 4 * x['p'] + 4 * x['c'] + 9 * x['f'] + 2 * (x['fib'] or 0); a = {'c5001', 'c5003'} & {kind}; return (a or abs(e - x['kcal']) <= max(9, .07 * x['kcal'])) and (x['sug'] or 0) <= x['c'] + .05 and (x['sat'] or 0) <= x['f'] + .05 and (x['kcal'] > (0 if unit == 'm' else 5) or (unit == 'm' and max(x['p'], x['c'], x['f']) <= .1))
    good = [h for h in hits if fine(h[1])]
    if not good: miss.append((where, name, [(h[1]['name'], h[1]['kcal'], h[1]['p'], h[1]['c'], h[1]['f']) for h in hits][:3])); continue
    e, x = good[0]; same = [g[0] for g in good if abs(g[1]['kcal'] - x['kcal']) <= .02 * x['kcal'] + 1 and abs(g[1]['p'] - x['p']) <= .3 and abs(g[1]['f'] - x['f']) <= .5]; used |= set(same)
    if kind == 'c5001' and x['c'] == 0: x = {**x, 'c': None}
    if x['salt'] is not None and x['salt'] < .15 and re.match(r'c12|lhal|c28|c30|s07|c26037|c26087|c7815|c25|c110|c111|ls|lr|la|lkab|s06|f|lp', kind): x = {**x, 'salt': None}
    if x['salt'] is not None and ((kind == 'c7815' and x['salt'] > 3) or (kind == 'c7352' and x['salt'] > 3) or name == 'Pieguski'): x = {**x, 'salt': None}
    v = lambda k: '-' if x[k] is None else f"{x[k]:g}"
    out.append(f"{','.join(same)}|{kind}|{unit}|{por}|{name}|{brand}|{alt}|{' '.join(v(k) for k in ('kcal', 'p', 'c', 'sug', 'fib', 'f', 'sat', 'salt'))}")
    print(f"{brand[:14]:14} {name[:44]:44} < {x['name'][:40]:40} {x['kcal']:g} {x['p']:g} {x['c']} {x['f']:g} {'' if x['salt'] is None else x['salt']} x{len(same)}")
print(len(out), 'found'); print('MISSING', len(miss)); [print('  ', m) for m in miss]
open('/tmp/picked.txt', 'w', encoding='utf8').write('\n'.join(out) + '\n')
