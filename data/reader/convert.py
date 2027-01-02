"""Turns the official models (ONNX) into letters.bin, the form js/letters.js reads: a list of steps, and all weights in one byte each.
Usage: python3 convert.py <folder with the models> <letters.bin> [name=model ...]   Needs numpy only."""
import sys, json, struct, re, unicodedata, numpy as np
from onnxlite import load
ACT=dict(relu=1,hswish=2,hsig=3,sig=4,swish=5,gelu=6,tanh=7,relu6=8,hsig5=9)
def up4(n): return (n+3)&~3
def chars(p):
    r=[];on=False
    for l in open(p,encoding='utf8').read().split('\n'):
        if l.startswith('  character_dict:'): on=True; continue
        if on:
            m=re.match(r'^  - (.*)$',l)
            if not m: break
            s=m.group(1)
            if len(s)>1 and s[0]==s[-1]=="'": s=s[1:-1].replace("''","'")
            elif len(s)>1 and s[0]==s[-1]=='"': s=json.loads(s)
            r.append(s)
    return ['']+r+[' ']
def wanted(c):
    """Latin letters with and without accents, digits, and the signs on packs"""
    if len(c)!=1: return c==''
    if c in " !\"#%&'()*+,-./:;<=>?[]_~|°®©™·•–—’“”„…≤≥≈±×½¼¾µμβω": return True
    return c.isascii() and c.isalnum() or ('LATIN' in unicodedata.name(c,'') and ord(c)<0x250 and c.isalpha())
class Conv:
    def __init__(s,path,keep=None):
        g=load(path); s.w=dict(g['w']); s.nodes=[n for n in g['nodes'] if n['op']!='Identity']; al={n['o'][0]:n['i'][0] for n in g['nodes'] if n['op']=='Identity'}
        def nm(x):
            while x in al: x=al[x]
            return x
        for n in s.nodes: n['i']=[nm(x) for x in n['i']]
        s.out=nm(g['out'][0][0]); s.inp=g['inp'][0][0]; s.use={}
        for n in s.nodes:
            for x in n['i']: s.use.setdefault(x,[]).append(n)
        s.steps=[]; s.ids={s.inp:0}; s.ch={0:3}; s.n=1; s.made={}; s.skip=set(); s.keep=keep; s.run()
    def new(s,name,c): i=s.n; s.n+=1; s.ids[name]=i; s.ch[i]=c; return i
    def c(s,x): return s.w.get(x)
    def nexts(s,x): return [n for n in s.use.get(x,[]) if id(n) not in s.skip]
    def last(s,x,fresh=True):
        """The step that made x, if nothing else needs x and it has no curve yet"""
        st=s.made.get(s.ids.get(x)); return st if st and len(s.nexts(x))<=1 and (not fresh or not st.get('act')) else None
    def act(s,x,o,k,sole):
        st=s.made.get(s.ids[x])
        if st and sole and not st.get('act') and st['op'] in('conv','each','grow'): st['act']=ACT[k]; s.ids[o]=s.ids[x]
        else: i=s.new(o,s.ch[s.ids[x]]); s.add(dict(op='act',a=s.ids[x],o=i,act=ACT[k]))
    def add(s,st): s.steps.append(st); s.made[st['o']]=st; return st
    def run(s):
        for n in s.nodes:
            if id(n) in s.skip: continue
            op,i,o,a=n['op'],n['i'],n['o'][0],n['a']; f=getattr(s,'do_'+op,None)
            if f is None: raise SystemExit('unknown step '+op)
            f(n,i,o,a)
    def pads(s,a,k):
        if a.get('auto_pad')=='SAME_UPPER': t=[(x-1) for x in k]; return [t[0]//2,t[1]//2,t[0]-t[0]//2,t[1]-t[1]//2]
        return a.get('pads',[0,0,0,0])
    def do_Conv(s,n,i,o,a):
        w=s.c(i[1]); k=list(w.shape[2:]); st=a.get('strides',[1,1]); p=s.pads(a,k); N=w.shape[0]; g=a.get('group',1); src=s.ids[i[0]]; b=s.c(i[2]) if len(i)>2 else np.zeros(N,np.float32)
        if g==1: x=dict(op='conv',a=src,n=N,k=k,s=st,p=p,d=a.get('dilations',[1,1]),W=w.transpose(2,3,1,0).reshape(-1,N).copy(),B=b.copy())
        else: assert g==N==s.ch[src],(g,N); x=dict(op='each',a=src,n=N,k=k,s=st,p=p,W=w.transpose(2,3,1,0).reshape(-1,N).copy(),B=b.copy())
        x['o']=s.new(o,N); s.add(x)
    def do_ConvTranspose(s,n,i,o,a):
        w=s.c(i[1]); r=w.shape[2]; assert a['strides']==[r,r]==list(w.shape[2:]); N=w.shape[1]; x=dict(op='grow',a=s.ids[i[0]],n=N,r=r,W=w.transpose(0,2,3,1).reshape(w.shape[0],-1).copy(),B=(s.c(i[2]) if len(i)>2 else np.zeros(N,np.float32)).copy()); x['o']=s.new(o,N); s.add(x)
    def do_MatMul(s,n,i,o,a):
        w=s.c(i[1]); x=dict(op='conv',a=s.ids[i[0]],n=w.shape[1],k=[1,1],s=[1,1],p=[0,0,0,0],d=[1,1],W=w.copy(),B=np.zeros(w.shape[1],np.float32)); x['o']=s.new(o,w.shape[1]); s.add(x)
    def do_BatchNormalization(s,n,i,o,a):
        g,b,m,v=[s.c(x) for x in i[1:5]]; k=g/np.sqrt(v+a['epsilon']); d=b-m*k; st=s.last(i[0]); assert st and st['op'] in('conv','each'); st['W']*=k[None]; st['B']=st['B']*k+d; s.ids[o]=s.ids[i[0]]
    def do_Add(s,n,i,o,a):
        x,y=i
        if x in s.w: x,y=y,x
        if y in s.w:
            v=s.c(y).ravel(); st=s.last(x); assert st and st['op'] in('conv','each','grow') and v.size in(1,st['n']),(n,st and st['op']); st['B']=st['B']+v; s.ids[o]=s.ids[x]; return
        A,B=s.ids[x],s.ids[y]; s.add(dict(op='join',a=A,b=B,o=s.new(o,s.ch[A]),f=0))
    def do_Mul(s,n,i,o,a):
        A,B=s.ids[i[0]],s.ids[i[1]]
        if s.made.get(A,{}).get('one'): A,B=B,A
        s.add(dict(op='join',a=A,b=B,o=s.new(o,s.ch[A]),f=2))
    def do_Relu(s,n,i,o,a): s.act(i[0],o,'relu',len(s.nexts(i[0]))==1)
    def do_HardSigmoid(s,n,i,o,a):
        x=i[0]; k='hsig' if abs(a['alpha']-1/6)<1e-4 else 'hsig5'; u=s.nexts(x); m=[q for q in u if q['op']=='Mul' and set(q['i'])=={x,o}]
        if m: s.skip.add(id(m[0])); s.skip.add(id(n)); s.act(x,m[0]['o'][0],'hswish',len(u)==2); return
        s.act(x,o,k,len(u)==1); s.made[s.ids[o]]['one']=s.made[s.ids[o]].get('one',False)
    def do_Sigmoid(s,n,i,o,a):
        x=i[0]; u=s.nexts(x); m=[q for q in u if q['op']=='Mul' and set(q['i'])=={x,o}]
        if m: s.skip.add(id(m[0])); s.act(x,m[0]['o'][0],'swish',len(u)==2); return
        s.act(x,o,'sig',len(u)==1)
    def do_Div(s,n,i,o,a):
        x=i[0]; assert abs(float(s.c(i[1]))-2**.5)<1e-4; e=s.use[o][0]; ad=s.use[e['o'][0]][0]; m=s.use[ad['o'][0]][0]; h=s.use[m['o'][0]][0]; assert e['op']=='Erf' and m['op']=='Mul' and x in m['i']; u=len(s.nexts(x))==2
        for q in (e,ad,m,h): s.skip.add(id(q))
        s.act(x,h['o'][0],'gelu',u)
    def do_ReduceMean(s,n,i,o,a):
        if a['axes']==[2,3]: return s.do_GlobalAveragePool(n,i,o,a)
        x=i[0]; q=s.use[o][0]; l=[]; assert q['op']=='Sub'; pw=next(z for z in s.use[q['o'][0]] if z['op']=='Pow'); dv=next(z for z in s.use[q['o'][0]] if z['op']=='Div'); rm=s.use[pw['o'][0]][0]; ad=s.use[rm['o'][0]][0]; sq=s.use[ad['o'][0]][0]; mu=s.use[dv['o'][0]][0]; ab=s.use[mu['o'][0]][0]
        eps=float(next(s.c(z) for z in ad['i'] if z in s.w)); w=next(s.c(z) for z in mu['i'] if z in s.w); b=next(s.c(z) for z in ab['i'] if z in s.w)
        for z in (q,pw,dv,rm,ad,sq,mu,ab): s.skip.add(id(z))
        C=s.ch[s.ids[x]]; s.add(dict(op='even',a=s.ids[x],o=s.new(ab['o'][0],C),n=C,eps=eps,F=np.concatenate([np.pad(w.ravel(),(0,up4(C)-C)),np.pad(b.ravel(),(0,up4(C)-C))]).astype(np.float32)))
    def do_GlobalAveragePool(s,n,i,o,a): A=s.ids[i[0]]; s.add(dict(op='mean',a=A,o=s.new(o,s.ch[A]),one=True))
    def do_AveragePool(s,n,i,o,a,kind=0): A=s.ids[i[0]]; k=a['kernel_shape']; s.add(dict(op='pool',a=A,o=s.new(o,s.ch[A]),k=k,s=a['strides'],p=s.pads(a,k),kind=kind))
    def do_MaxPool(s,n,i,o,a): s.do_AveragePool(n,i,o,a,1)
    def do_Resize(s,n,i,o,a): r=s.c(i[2]); A=s.ids[i[0]]; s.add(dict(op='up',a=A,o=s.new(o,s.ch[A]),r=[int(r[2]),int(r[3])]))
    def do_Concat(s,n,i,o,a):
        if any(x not in s.ids for x in i): return                         # only works out a shape
        A=[s.ids[x] for x in i]; s.add(dict(op='cat',l=A,o=s.new(o,sum(s.ch[x] for x in A))))
    def same(s,n,i,o,a):
        if i[0] in s.ids: s.ids[o]=s.ids[i[0]]; s.use[i[0]]=[x for x in s.use[i[0]] if x is not n]+s.use.get(o,[]); s.use[o]=s.use[i[0]]
    do_Squeeze=do_Unsqueeze=do_Transpose=same
    def do_Shape(s,n,i,o,a): s.use[i[0]]=[x for x in s.use[i[0]] if x is not n]
    def do_Slice(s,n,i,o,a): pass
    def do_Reshape(s,n,i,o,a):
        sh=s.c(i[1]) if i[1] in s.w else None
        if sh is None or len(sh)!=5: return s.same(n,i,o,a)
        # q, k and v of an attention, up to where the heads come together again
        todo=[o]; end=None; scale=1; seen=set()
        while todo:
            x=todo.pop()
            for q in s.use.get(x,[]):
                if id(q) in seen: continue
                seen.add(id(q)); s.skip.add(id(q)); m=s.c(q['i'][1]) if len(q['i'])>1 else None
                if q['op']=='Mul': scale=float(s.c(q['i'][1]).ravel()[0])
                if q['op']=='Reshape' and m is not None and len(m)==3: end=q['o'][0]; continue
                todo.append(q['o'][0])
        A=s.ids[i[0]]; C=int(sh[3]*sh[4]); s.add(dict(op='att',a=A,o=s.new(end,C),n=C,heads=int(sh[3]),scale=scale))
    def do_Softmax(s,n,i,o,a): A=s.ids[i[0]]; s.add(dict(op='soft',a=A,o=s.new(o,s.ch[A])))
def prune(m,ch):
    """Keeps only the characters that can stand on a pack"""
    st=next(x for x in reversed(m.steps) if x['op']=='conv'); keep=[j for j,c in enumerate(ch) if wanted(c)]; st['W']=st['W'][:,keep]; st['B']=st['B'][keep]; st['n']=len(keep); m.ch[st['o']]=len(keep); return ''.join(ch[j] for j in keep[1:])
def pack(models,out,bits=8):
    blob=bytearray(); meta={}
    def put(b):
        while len(blob)%16: blob.append(0)
        at=len(blob); blob.extend(b); return at
    for name,(m,cs) in models.items():
        steps=[]; lastuse={}
        for t,x in enumerate(m.steps):
            for a in [x.get('a'),x.get('b'),*x.get('l',[])]:
                if a is not None: lastuse[a]=t
        for t,x in enumerate(m.steps):
            y={k:v for k,v in x.items() if k not in('W','B','F','one')}
            if 'W' in x:
                W,B=x['W'],x['B'].astype(np.float32); N=W.shape[1]
                if x['op']=='each': W=np.pad(W,((0,0),(0,up4(N)-N))); B=np.pad(B,(0,up4(N)-N)); N=up4(N)
                if x['op']=='grow': pass
                by=np.maximum(np.abs(W).max(0),1e-12)/127
                y['w']=put(np.clip(np.rint(W/by),-127,127).astype(np.int8).tobytes()); y['by']=put(by.astype(np.float32).tobytes())
                if bits==32: y['f32']=put(W.astype(np.float32).tobytes())
                y['b']=put(np.pad(np.tile(B,x['r']**2) if x['op']=='grow' else B,(0,8)).astype(np.float32).tobytes()); y['rows'],y['cols']=W.shape
            if 'F' in x: y['w']=put(x['F'].tobytes())
            y['free']=[a for a,l in lastuse.items() if l==t and a]; steps.append(y)
        meta[name]=dict(steps=steps,ch={k:v for k,v in m.ch.items()},**({'chars':cs} if cs else {}))
    j=json.dumps(meta,separators=(',',':'),ensure_ascii=False).encode(); head=struct.pack('<4sI',b'LTR1',len(j))+j; head+=b' '*(-len(head)%16); open(out,'wb').write(head+bytes(blob)); return len(head)+len(blob)
if __name__=='__main__':
    src,out=sys.argv[1],sys.argv[2]; ms={}
    for a in sys.argv[3:]:
        name,d=a.split('='); m=Conv(f'{src}/{d}/inference.onnx'); cs=None
        if 'rec' in d: cs=prune(m,chars(f'{src}/{d}/inference.yml'))
        ms[name]=(m,cs); print(name,d,len(m.steps),'steps,',sum(x['W'].size for x in m.steps if 'W' in x),'weights',f'{len(cs)} characters' if cs else '')
    import os; print(out,pack(ms,out,int(os.environ.get('BITS','8'))),'bytes')
