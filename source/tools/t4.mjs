import { open } from './lib.mjs'; const {p,errs,close}=await open();
const r=await p.evaluate(async()=>{ const S=await import('/js/store.js'),T=await import('/js/lib/train.js'); return S.sessions().map(s=>[new Date(s.start).toDateString(),s.name,T.setCount(s),Math.round(T.duration(s)/60),T.sessionRecords(s).map(r=>r.name+':'+r.k+' '+(+r.v).toFixed(1)).join('; ')])});
r.forEach(x=>console.log(x.join(' | '))); console.log(errs.join('\n')||'no errors'); await close();
