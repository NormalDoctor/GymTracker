"""Reads ONNX files without the onnx package: just enough of the format to see the steps and get the weights."""
import struct, numpy as np
def varint(b,i):
    r=s=0
    while True:
        c=b[i]; i+=1; r|=(c&127)<<s; s+=7
        if c<128: return r,i
def fields(b):
    i=0
    while i<len(b):
        k,i=varint(b,i); f,w=k>>3,k&7
        if w==0: v,i=varint(b,i)
        elif w==1: v=b[i:i+8]; i+=8
        elif w==2: n,i=varint(b,i); v=b[i:i+n]; i+=n
        elif w==5: v=b[i:i+4]; i+=4
        else: raise ValueError(w)
        yield f,w,v
sg=lambda v: v-(1<<64) if v>>63 else v
def ints(w,v):
    if w==0: return [sg(v)]
    r=[];i=0
    while i<len(v): x,i=varint(v,i); r.append(sg(x))
    return r
T={1:np.float32,2:np.uint8,3:np.int8,6:np.int32,7:np.int64,9:np.bool_,10:np.float16,11:np.float64}
def tensor(b):
    dims=[];t=1;raw=None;fl=[];i32=[];i64=[];name=''
    for f,w,v in fields(b):
        if f==1: dims+=ints(w,v)
        elif f==2: t=v
        elif f==4: fl+=list(np.frombuffer(v,np.float32)) if w==2 else [struct.unpack('<f',v)[0]]
        elif f==5: i32+=ints(w,v)
        elif f==7: i64+=ints(w,v)
        elif f==8: name=v.decode()
        elif f==9: raw=v
    a=np.frombuffer(raw,T[t]) if raw is not None else np.array(fl or i64 or i32,T[t]); return name,a.reshape(dims)
def attr(b):
    n='';val=None;ty=None;l=[]
    for f,w,v in fields(b):
        if f==1: n=v.decode()
        elif f==2: val=struct.unpack('<f',v)[0]
        elif f==3: val=sg(v)
        elif f==4: val=v.decode('utf8','replace')
        elif f==5: val=tensor(v)[1]
        elif f==7: l+=list(np.frombuffer(v,np.float32)) if w==2 else [struct.unpack('<f',v)[0]]
        elif f==8: l+=ints(w,v)
        elif f==20: ty=v
    return n,(l if ty in (6,7) or (val is None and l) else val)
def node(b):
    d=dict(i=[],o=[],op='',name='',a={})
    for f,w,v in fields(b):
        if f==1: d['i'].append(v.decode())
        elif f==2: d['o'].append(v.decode())
        elif f==3: d['name']=v.decode()
        elif f==4: d['op']=v.decode()
        elif f==5: k,x=attr(v); d['a'][k]=x
    return d
def info(b):
    n='';dims=[]
    for f,w,v in fields(b):
        if f==1: n=v.decode()
        elif f==2:
            for f2,_,v2 in fields(v):
                if f2==1:
                    for f3,_,v3 in fields(v2):
                        if f3==2:
                            for _,_,d in fields(v3): dims.append(next((x if k==1 else x.decode() for k,_,x in fields(d)),None))
    return n,dims
def load(p):
    b=open(p,'rb').read(); g=dict(nodes=[],w={},inp=[],out=[],opset=None)
    for f,w,v in fields(b):
        if f==8: g['opset']=[x for k,_,x in fields(v) if k==2]
        if f==7:
            for k,_,x in fields(v):
                if k==1: g['nodes'].append(node(x))
                elif k==5: n,a=tensor(x); g['w'][n]=a
                elif k==11: g['inp'].append(info(x))
                elif k==12: g['out'].append(info(x))
    for n in g['nodes']:
        if n['op']=='Constant': g['w'][n['o'][0]]=next(iter(n['a'].values()))
    g['nodes']=[n for n in g['nodes'] if n['op']!='Constant']; return g
if __name__=='__main__':
    import sys,collections
    for p in sys.argv[1:]:
        g=load(p); c=collections.Counter(n['op'] for n in g['nodes']); print(p.split('/')[-2],'opset',g['opset'],'in',g['inp'],'out',g['out'],len(g['nodes']),'steps',f"{sum(a.size for a in g['w'].values())/1e6:.2f} M numbers"); print('   ',dict(c))
