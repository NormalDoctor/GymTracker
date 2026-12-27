# Builds app/js/data/foods-data.js from the lists in data/lists plus the Ciqual and USDA tables. Usage: python3 -I data/foods.py [check] [write]
# Needs the big USDA table once: data/fetch.sh usda
import os,sys,json,re,collections
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import ciqual,sr,usda
N='kcal p c sug sta fib f sat mono poly ala epa la chol salt alc wat va vd ve vk vc b1 b2 b3 b5 b6 b9 b12 ca fe mg ph k zn cu mn se io'.split()
IX={n:i for i,n in enumerate(N)}
PLANT={'veg','fruit','grain','legume','nut'}
def add(*v):
    v=[x for x in v if x is not None]; return sum(v) if v else None
H,CR=ciqual.load(); C={r[6]:r for r in CR}
def from_ciqual(code):
    r=C[code]; g=lambda i:ciqual.num(r[i]); o={}
    o.update(kcal=g(10),p=g(14),c=g(16),f=g(17),sug=g(18),sta=g(25),fib=g(26),alc=g(29),sat=g(31),mono=g(32),poly=g(33),la=g(43),ala=g(44),epa=add(g(46),g(47)),chol=g(48),salt=g(49),wat=g(13))
    o.update(ca=g(50),cu=g(52),fe=g(53),io=g(54),mg=g(55),mn=g(56),ph=g(57),k=g(58),se=g(59),zn=g(61))
    va=g(62)
    if va is None and (g(63) is not None or g(64) is not None): va=(g(63) or 0)+(g(64) or 0)/6
    vd=g(65)
    if vd is None: vd=add(g(66),g(67))
    ve=g(69) if g(69) is not None else g(68)
    o.update(va=va,vd=vd,ve=ve,vk=add(g(70),g(71)),vc=g(72),b1=g(73),b2=g(74),b3=g(75),b5=g(76),b6=g(77),b9=g(79) if g(79) is not None else g(78),b12=g(82))
    if o['salt'] is None and g(60) is not None: o['salt']=g(60)*2.5/1000
    return o,r[7].strip()
SF=sr.foods(); SN=sr.nut()
def from_sr(code):
    n=SN[code]; g=lambda k:n.get(k); fib=g('291'); o={}
    c=g('205'); net=None if c is None else max(0,c-(fib or 0))
    epa=add(g('629'),g('621')); ala=g('851') if g('851') is not None else g('619'); la=g('675') if g('675') is not None else g('618')
    o.update(p=g('203'),c=net,f=g('204'),sug=g('269'),sta=g('209'),fib=fib,alc=g('221'),sat=g('606'),mono=g('645'),poly=g('646'),la=la,ala=ala,epa=epa,chol=g('601'),salt=None if g('307') is None else g('307')*2.5/1000,wat=g('255'))
    o['kcal']=4*o['p']+4*net+9*o['f']+2*(fib or 0)+7*(o['alc'] or 0)
    o.update(ca=g('301'),fe=g('303'),mg=g('304'),ph=g('305'),k=g('306'),zn=g('309'),cu=g('312'),mn=g('315'),se=g('317'),io=None)
    va=None
    if any(g(k) is not None for k in ('319','321','322','334')): va=(g('319') or 0)+(g('321') or 0)/6+((g('322') or 0)+(g('334') or 0))/12
    elif g('320') is not None: va=g('320')
    o.update(va=va,vd=g('328'),ve=g('323'),vk=add(g('430'),g('428')),vc=g('401'),b1=g('404'),b2=g('405'),b3=g('406'),b5=g('410'),b6=g('415'),b9=g('417'),b12=g('418'))
    return o,SF[code]
FN={r['foodName']:r for r in usda.load() if r['data_type']=='survey_fndds_food'}
def from_fndds(name):
    r=FN[name]; g=lambda k:float(r[k]) if r.get(k) not in (None,'') else None; fib=g('Fiber') or 0
    net=max(0,g('Carbohydrate')-fib); o=dict(p=g('Protein'),c=net,f=g('Total fat'),sug=g('Sugars, Total') if g('Sugars, Total') is not None else g('Total Sugars'),fib=fib,sat=g('Fatty acids, total saturated'),chol=g('Cholesterol'),ala=g('ALA'),epa=add(g('DHA'),g('EPA')))
    o['kcal']=4*o['p']+4*net+9*o['f']+2*fib
    if name in ('Gin and tonic','Mojito'): o['alc']=round((g('Energy')-o['kcal'])/7,1); o['kcal']=g('Energy')
    na=g('Sodium'); o['salt']=None if na is None else na*2.5/1000
    o.update(ca=g('Calcium'),fe=g('Iron'),mg=g('Magnesium'),ph=g('Phosphorus'),k=g('Potassium'),zn=g('Zinc'),cu=g('Copper'),se=g('Selenium'),va=g('Vitamin A, RAE'),vd=g('Vitamin D (D2 + D3)'),ve=g('Vitamin E'),vk=g('Vitamin K1'),vc=g('Vitamin C'),b1=g('Thiamin'),b2=g('Riboflavin'),b3=g('Niacin'),b6=g('Vitamin B-6'),b9=g('Folate, total'),b12=g('Vitamin B-12'))
    return o,name
# Typical values from product labels in Polish shops. m: vitamins and minerals taken from a similar food in the USDA or Ciqual table.
L={
 'Ltwc':(dict(p=18.5,c=3.5,sug=3.5,f=.5,sat=.3,fib=0,salt=.1),'s01014'), 'Ltwp':(dict(p=16.5,c=3.6,sug=3.6,f=4,sat=2.6,fib=0,salt=.1),'s01014'), 'Ltwt':(dict(p=16,c=3.5,sug=3.5,f=9,sat=5.9,fib=0,salt=.1),'s01014'),
 'Lkab':(dict(p=25,c=3,sug=1,f=35,sat=13.5,fib=0,salt=3.2),'s07968'), 'Lsop':(dict(p=17,c=.8,sug=.7,f=2.9,sat=1.1,fib=0,salt=2.2),'28906'), 'Lher':(dict(p=9,c=3,sug=2.8,f=23,sat=2.6,fib=0,salt=3),None),
 'Lkef':(dict(p=3.3,c=4.5,sug=4.5,f=1.95,sat=1.2,fib=0,salt=.1),'19865'), 'Lsky':(dict(p=11.5,c=4,sug=4,f=.1,sat=.1,fib=0,salt=.1),'s01256'), 'Lskf':(dict(p=9,c=10.5,sug=10,f=.1,sat=.1,fib=.2,salt=.1),'s01256'), 'Lcr18':(dict(p=2.6,c=4,sug=4,f=17.8,sat=11.7,fib=0,salt=.1),'s01049'), 'Lsc18':(dict(p=2.5,c=3.6,sug=3.6,f=18,sat=11.5,fib=0,salt=.1),'s01056'), 'Lalm':(dict(p=.5,c=.3,sug=.1,f=1.4,sat=.1,fib=.3,salt=.12),None),
 'Lhal':(dict(p=21,c=2.2,sug=1.8,f=25,sat=17,fib=0,salt=2.6),None), 'Losc':(dict(p=30,c=0.5,sug=.5,f=29,sat=19,fib=0,salt=2),None),
 'Lxyl':(dict(p=0,c=0,sug=0,f=0,fib=0,salt=0,kcal=240),None), 'Lery':(dict(p=0,c=0,sug=0,f=0,fib=0,salt=0,kcal=0),None),
 'Lwpc':(dict(p=77,c=7,sug=6.5,f=6.5,sat=4.3,fib=0,salt=.5),None), 'Lwpi':(dict(p=87,c=2.5,sug=2,f=1,sat=.6,fib=0,salt=.6),None), 'Lcas':(dict(p=78,c=6,sug=4,f=1.3,sat=.8,fib=0,salt=.3),None),
 'Lgai':(dict(p=20,c=70,sug=30,f=1.5,sat=.8,fib=1,salt=.3),None), 'Lbar':(dict(p=35,c=36,sug=3,f=13,sat=7,fib=4,salt=.6,kcal=365),None), 'Lpud':(dict(p=10,c=5.5,sug=4.2,f=1.5,sat=.9,fib=0,salt=.15),None),
 'Lcre':(dict(p=0,c=0,sug=0,f=0,fib=0,salt=0,kcal=0),None), 'Lglu':(dict(p=0,c=91,sug=91,f=0,fib=0,salt=0),None) }
L.update({
 'Lparsleyr':(dict(p=2.6,c=6.3,sug=4.5,f=.5,sat=.1,fib=4.2,salt=.1),'20181'),
 'Lkopytka':(dict(p=4,c=32,sug=.8,f=1,sat=.3,fib=2,salt=.8),None), 'Lcreamrice':(dict(p=7,c=81,sug=.3,f=.9,sat=.3,fib=1,salt=.02),'9520'), 'Lproteinbread':(dict(p=22,c=9,sug=1.5,f=12,sat=1.7,fib=12,salt=1.2),None),
 'Lpoppycake':(dict(p=8,c=45,sug=25,f=16,sat=4,fib=4,salt=.3),None), 'Lfudge':(dict(p=3,c=78,sug=70,f=10,sat=6,fib=0,salt=.3),None), 'Lproteinice':(dict(p=8.5,c=17,sug=5,f=3.5,sat=2.2,fib=2.5,salt=.2),None),
 'Lkompot':(dict(p=.1,c=8,sug=7.8,f=0,sat=0,fib=.2,salt=0),None),
 'Lsambal':(dict(p=1.6,c=8,sug=5,f=.4,sat=.1,fib=2,salt=9.5),'20151'), 'Lredcurry':(dict(p=4,c=10,sug=4,f=3,sat=.4,fib=6,salt=10),None), 'Lgreencurry':(dict(p=3.8,c=8,sug=3,f=2.5,sat=.4,fib=6,salt=10),None),
 'Lsriracha':(dict(p=1.6,c=30,sug=24,f=.8,sat=.1,fib=1.5,salt=5.8),None), 'Lsweetchilli':(dict(p=.5,c=46,sug=43,f=.2,sat=0,fib=.6,salt=2.6),None), 'Lajvar':(dict(p=1.5,c=7.5,sug=6,f=5,sat=.5,fib=3,salt=1.5),None),
 'Lveganprotein':(dict(p=75,c=4,sug=.5,f=6,sat=1.2,fib=4,salt=2),None), 'Lcollagen':(dict(p=90,c=0,sug=0,f=0,sat=0,fib=0,salt=.8),None),
 'Lbutterchicken':(dict(p=11,c=5,sug=3.5,f=9,sat=4.5,fib=1,salt=.9),None), 'Ltikka':(dict(p=10.5,c=6,sug=4,f=6.5,sat=2.8,fib=1.2,salt=.9),None),
 'Lpierogimeat':(dict(p=8.7,c=25,sug=1.2,f=7.5,sat=2.6,fib=1.8,salt=1.1),None), 'Lpierogicabbage':(dict(p=4.2,c=24,sug=1.5,f=4,sat=.6,fib=2.6,salt=1.2),None), 'Lpierogisweet':(dict(p=8.5,c=29,sug=7,f=3,sat=1.5,fib=1.3,salt=.3),None),
 'Lcrepecheese':(dict(p=7.5,c=23,sug=8.5,f=4.5,sat=2,fib=1,salt=.5),None), 'Lzurek':(dict(p=2.8,c=5,sug=.8,f=3.2,sat=1.2,fib=.5,salt=1),None), 'Lzapiekanka':(dict(p=9,c=29,sug=3,f=9,sat=4,fib=2,salt=1.3),None) })
# In between two foods of the tables: 12% fat lies between the 10% and the 15% beef.
# The table describes a thicker product than the one on Polish shelves: the average of 19 labels instead.
LABEL={'20260':dict(p=1.4,c=5.2,sug=4.1,f=.25,sat=.05,fib=1.5,salt=.3,wat=91)}
MIX={'Mbeeftwelve':{'6252':.58,'6254':.42},'Mbeeftwelvec':{'6253':.58,'6255':.42},'Mporkbeef':{'s10219':.5,'6254':.5}}
P={'Pd3':dict(kcal=0,p=0,c=0,f=0,vd=50),'Pom3':dict(kcal=9,p=0,c=0,f=1,poly=.45,epa=.3)}
MICRO=N[N.index('va'):]+['chol','wat']
def get(code):
    if code[0].isdigit(): return (*from_ciqual(code),'c')
    if code[0]=='s': return (*from_sr(code[1:]),'u')
    if code[0]=='F': return (*from_fndds(code[1:]),'u')
    if code[0]=='P': return dict(P[code]),'','l'
    if code[0]=='M':
        parts=[(get(c)[0],w) for c,w in MIX[code].items()]; return {k:(None if any(x.get(k) is None for x,_ in parts) else sum(x[k]*w for x,w in parts)) for k in N},' + '.join(MIX[code]),'m'
    v,m=L[code]; o=dict(v)
    if 'kcal' not in o: o['kcal']=4*o['p']+4*o['c']+9*o['f']+2*(o['fib'] or 0)
    if m:
        x=get(m)[0]
        for k in MICRO: o[k]=x.get(k)
    return o,m or '','m' if m else 'l'
def rnd(k,v):
    if v is None: return ''
    if v<0: v=0
    if k in('kcal',): r=round(v)
    elif k in('chol','ca','mg','ph','k'): r=round(v,1 if v<10 else 0)
    elif k in('va','vk','b9','se','io'): r=round(v,1 if v<10 else 0)
    elif k in('vd','ve','b12','vc','fe','zn','b3','b5'): r=round(v,2 if v<1 else 1)
    elif k in('b1','b2','b6','cu','mn','salt','ala','epa'): r=round(v,3 if v<.1 else 2)
    else: r=round(v,2 if v<1 else 1)
    s=f'{r:g}' if r<1e6 else str(int(r)); return s[1:] if s.startswith('0.') else s
def lines():
    for f in('list1.txt','list2.txt','list3.txt'):
        for l in open(HERE+'/lists/'+f,encoding='utf-8'):
            l=l.rstrip('\n')
            if l and not l.startswith('#'): yield l
def build():
    out=[];seen=set();miss=collections.Counter();rows=[]
    for l in lines():
        parts=l.split('|')
        if len(parts)!=7: raise SystemExit('columns: '+l)
        code,en,pl,cat,por,opt,alt=parts; top=code.endswith('*'); code=code[:-1] if top else code
        code,*backup=code.split('+')
        o,src,s=get(code)
        for b in backup:                                    # A second, matching food fills cells the first table leaves empty
            b,_,share=b.partition('*'); x,bs,_=get(b); src+=' + '+bs
            if share: x={k:(None if v is None else v*float(share)) for k,v in x.items()}
            for k in N:
                if o.get(k) is None and x.get(k) is not None: o[k]=x[k]; s='m'
        if code in LABEL:                                   # Vitamins and minerals in proportion to the energy
            v=LABEL[code]; r=(4*v['p']+4*v['c']+9*v['f']+2*v['fib'])/o['kcal']; o={k:(None if x is None else x*r) for k,x in o.items()}; o.update(v,kcal=o['kcal']); s='m'
        if o.get('kcal') is None and None not in(o.get('p'),o.get('c'),o.get('f')): o['kcal']=4*o['p']+4*o['c']+9*o['f']+2*(o.get('fib') or 0)+7*(o.get('alc') or 0)
        base='g'
        if opt.startswith('ml'): base='ml'; d=float(opt[2:]); o={k:(None if v is None else v*d) for k,v in o.items()}
        if opt=='pc': base='pc'
        # Plants hold no cholesterol, B12 or long-chain omega-3; meat and fish no fibre or starch. The tables leave those cells empty.
        def zero(*ks):
            for k in ks:
                if o.get(k) is None: o[k]=0
        if cat in PLANT or(cat=='fat' and code.startswith('17')) or code in('16050','31016','31008'): zero('chol','b12','epa','alc'); 
        if cat in PLANT and 'ushroom' not in en and code not in('20160','20103'): zero('vd')
        if cat in('meat','fish') : zero('fib','sta','alc','sug','c')
        if cat in('meat','fish','cold','dairy','fat') and 'drink' not in en and 'oya' not in en and o.get('fib') is not None and o['fib']<.3: o['fib']=0   # Below what the lab can measure
        if cat not in('drink','sauce','dish','sweet'): zero('alc')
        if o.get('alc') is None: o['alc']=0
        for k in('kcal','p','c','f'):
            if o.get(k) is None: print('MISSING',k,code,en); 
        fid=('c'+code if code[0].isdigit() else code if code[0]=='s' else 'f'+re.sub(r'[^a-z]','',code[1:].lower())[:10] if code[0]=='F' else code.lower())
        if fid in seen: raise SystemExit('twice: '+fid+' '+en)
        seen.add(fid)
        for k in N:
            if o.get(k) is None: miss[k]+=1
        rows.append((fid,en,pl,cat,o,src,s,base,top,por,alt))
        out.append('|'.join([fid+('*' if top else ''),en,pl,cat,{'g':'','ml':'m','pc':'p'}[base],por,alt,s,','.join(rnd(k,o.get(k)) for k in N).rstrip(',')]))
    return out,rows,miss
if __name__=='__main__':
    out,rows,miss=build()
    print(len(out),'foods',sum(len(x) for x in out),'chars'); print({k:v for k,v in miss.items()})
    if 'check' in sys.argv:
        for fid,en,pl,cat,o,src,s,base,top,por,alt in rows:
            e=4*(o['p'] or 0)+4*(o['c'] or 0)+9*(o['f'] or 0)+2*(o.get('fib') or 0)+7*(o.get('alc') or 0)
            flag=' <<<' if abs(e-o['kcal'])>max(12,.12*o['kcal']) else ''
            print(f"{fid:9} {en[:38]:38} {o['kcal']:.0f} P{o['p'] or 0:.1f} C{o['c'] or 0:.1f} F{o['f'] or 0:.1f} fib{o.get('fib') if o.get('fib') is not None else '?'} | {src[:70]} | miss {','.join(k for k in N if o.get(k) is None)}{flag}")
    if 'write' in sys.argv:
        bad=[x for x in out if '`' in x or '${' in x or '\\' in x]
        if bad: raise SystemExit('characters: '+str(bad[:3]))
        src=collections.Counter(x.split('|')[7] for x in out)
        t="// %d foods, values per 100 g, per 100 ml or per piece. Built by data/foods.py; don't edit by hand.\n"%len(out)
        t+="// c: Ciqual 2025, Anses (Etalab open licence). u: USDA food composition tables (public domain). m: both, or a label plus one of them. l: typical product labels.\n"
        t+="// id*|name|Polish|category|unit|portions|other search words|source|values. A star marks everyday foods. An empty value is unknown.\n"
        t+="export const COLS = '"+' '.join(N)+"'.split(' ');\nexport const FOOD_DATA = `\n"+'\n'.join(out)+"\n`;\n"
        open(HERE+'/../app/js/data/foods-data.js','w',encoding='utf-8').write(t); print('written',len(t.encode()),dict(src))
