import csv,re,collections
F='/home/claude/research/gh/off/offs/external-data/ciqual/ciqual/CIQUAL2025_ENG_2025_11_03.csv'
def load():
    r=csv.reader(open(F,encoding='utf-8-sig',newline=''),delimiter='\t',quotechar='"'); h=[re.sub(r'\s+',' ',x).strip() for x in next(r)]; return h,[x for x in r if len(x)>50]
def num(v):
    v=(v or '').strip().replace(',','.').replace('\u202f','').replace(' ','')
    if v in ('-','','NA'): return None
    if v.lower().startswith('trace'): return 0.0
    if v.startswith('<'):
        try: return float(v[1:])/2      # below the detection limit: half of it, the usual convention
        except: return 0.0
    try: return float(v)
    except: return None
if __name__=='__main__':
    h,rows=load(); print(len(h),len(rows)); 
    for i,x in enumerate(h): print(i,x,end=' | ')
    print(); g=collections.Counter((x[0],x[3],x[1],x[4]) for x in rows)
    for k,v in sorted(g.items()): print(*k,v)
