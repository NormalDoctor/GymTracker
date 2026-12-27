import { createRequire } from 'module'; import fs from 'fs'; const require=createRequire('/home/claude/.npm-global/lib/node_modules/playwright/'); const { chromium }=require('playwright');
const req=createRequire(import.meta.url); const base='/home/claude/research/npm/react-native-body-highlighter_3.2.0/package/dist/assets/';
const sets={front:req(base+'bodyFront.js').bodyFront,back:req(base+'bodyBack.js').bodyBack};
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}); const p=await b.newPage();
for(const [side,arr] of Object.entries(sets)){ const flat=arr.flatMap(x=>['left','right','common'].flatMap(k=>(x.path?.[k]||[]).map((d,i)=>({slug:x.slug,k,i,d}))));
 const bb=await p.evaluate(ds=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.append(s);return ds.map(d=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);s.append(e);const r=e.getBBox();return [r.x,r.y,r.width,r.height].map(Math.round)})},flat.map(f=>f.d));
 console.log(side); flat.forEach((f,i)=>{ if(['deltoids','upper-back','trapezius','gluteal','calves','tibialis','hamstring','triceps','lower-back','quadriceps','adductors','neck','abs','obliques'].includes(f.slug)) console.log(f.slug,f.k,f.i,bb[i].join(' '),'len',f.d.length)}); }
await b.close();
