import { open } from './lib.mjs'; const {p,errs,close}=await open(); const out='/home/claude/research/out/';
await p.screenshot({path:out+'s-today.png'}); await p.screenshot({path:out+'s-today-full.png',fullPage:true});
console.log(errs.join('\n')||'no errors'); await close();
