# Reads the TryVit copy of Open Food Facts data (data/fetch.sh tryvit). Used by pick.py. On its own it compares it with our list.
import os, re, glob, collections, sys
HERE = os.path.dirname(os.path.abspath(__file__)); root = HERE + '/fetched/tryvit/db/pipelines/'
def ok_code(c):
    if not re.fullmatch(r'\d{8}|\d{13}', c): return False
    d = [int(x) for x in c[:-1]][::-1]; return (10 - sum(x * (3 if i % 2 == 0 else 1) for i, x in enumerate(d)) % 10) % 10 == int(c[-1])
def load():
    out = {}
    for d in sorted(glob.glob(root + '*/')):
        cat = d.split('/')[-2]
        if cat.endswith('-de') or cat == 'chips': continue
        ean = {}
        for f in glob.glob(d + '*01_insert_products.sql'):
            for m in re.finditer(r"\('PL',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)',(.*?)'(\d{8,13})'\)", open(f, encoding='utf8').read()): ean[(m[1], m[4])] = m[6]
        for f in glob.glob(d + '*nutrition*.sql'):
            for m in re.finditer(r"\('((?:[^']|'')*)', '((?:[^']|'')*)', ([-\d., ]+)\)", open(f, encoding='utf8').read()):
                e = ean.get((m[1], m[2])); v = [x.strip() for x in m[3].split(',')]
                if e and len(v) == 9:
                    kcal, fat, sat, _, c, sug, fib, p, salt = v; q = lambda x: None if x == '0' else float(x)
                    out[e] = dict(cat=cat, brand=m[1].replace("''", "'"), name=m[2].replace("''", "'"), kcal=float(kcal), p=float(p), c=float(c), sug=q(sug), fib=q(fib), f=float(fat), sat=q(sat), salt=q(salt))
    return out
if __name__ == '__main__':
    d = load(); bad = [e for e in d if not ok_code(e)]; odd = [e for e, x in d.items() if abs(4 * x['p'] + 4 * x['c'] + 9 * x['f'] + 2 * (x['fib'] or 0) - x['kcal']) > max(15, .1 * x['kcal'])]
    print(len(d), 'products', len(bad), 'with a wrong check digit', len(odd), 'whose energy does not add up'); print(collections.Counter(x['cat'] for x in d.values()))
    # Against the products checked by hand on their pages
    same = diff = 0
    for l in open(HERE + '/lists/brands.txt', encoding='utf8'):
        if l.startswith('#') or not l.strip(): continue
        codes, kind, unit, por, name, brand, alt, vals = l.rstrip('\n').split('|'); v = vals.split()[:8]
        for c in codes.split(','):
            if c in d:
                x = d[c]; mine = dict(zip(['kcal', 'p', 'c', 'sug', 'fib', 'f', 'sat', 'salt'], v)); off = [(k, mine[k], x[k]) for k in mine if mine[k] != '-' and x[k] is not None and abs(float(mine[k]) - x[k]) > max(.06, .02 * float(mine[k]))]
                if off: diff += 1; print('  differs', c, brand, name, off)
                else: same += 1
    print('checked by hand and the same:', same, 'different:', diff)
