# The USDA Standard Reference. Usage: python3 -I data/sr.py "beef raw" finds foods and their codes. Needs data/fetch.sh usda
import os,sys,collections
HERE=os.path.dirname(os.path.abspath(__file__)); D=HERE+'/sources/usda-sr/'; BIG=HERE+'/fetched/usda/data/'
def rows(f):
    for l in open((BIG if f=='NUT_DATA.txt' else D)+f,encoding='latin-1'):
        yield [x.strip('~') for x in l.rstrip('\r\n').split('^')]
def foods(): return {r[0]:r[2] for r in rows('FOOD_DES.txt')}
def nut():
    d=collections.defaultdict(dict)
    for r in rows('NUT_DATA.txt'): d[r[0]][r[1]]=float(r[2])
    return d
def weights():
    d=collections.defaultdict(list)
    for r in rows('WEIGHT.txt'): d[r[0]].append((float(r[2] or 1),r[3],float(r[4] or 0)))
    return d
if __name__=='__main__':
    F=foods(); N=nut(); W=weights()
    print(len(F))
    for q in sys.argv[1:]:
        ws=q.lower().split(); print('##',q)
        for k,n in F.items():
            if all(w in n.lower() for w in ws): v=N[k]; print('  ',k,n[:92],'|',v.get('208'),'P',v.get('203'),'C',v.get('205'),'F',v.get('204'),'fib',v.get('291'),'|',len(v),'|','; '.join(f'{a:g} {b} {g:g}' for a,b,g in W[k][:3]))
