// Makes the body diagram, app/js/data/body.js, from react-native-body-highlighter 3.2.0. Usage: node data/makebody.mjs
import { createRequire } from 'module'; import fs from 'fs'; import * as where from '../tools/where.mjs'; const req=createRequire(import.meta.url);
const base=where.root+'/data/sources/body-highlighter/dist/assets/';
const sets={front:req(base+'bodyFront.js').bodyFront,back:req(base+'bodyBack.js').bodyBack};
const map=(side,slug,k,i)=>{ if(side==='front') return {chest:'chest',obliques:'obliques',abs:'abs',biceps:'biceps',triceps:'triceps',neck:'neck',trapezius:'traps',adductors:'adductors',quadriceps:'quads',calves:'calves',forearm:'forearms'}[slug]||null;
  if(slug==='upper-back'){const lat=(k==='left'&&i===1)||(k==='right'&&i===2);return lat?'lats':'upper-back'}
  if(slug==='gluteal') return i===0?'abductors':'glutes';
  return {neck:'neck',trapezius:'traps',deltoids:'rear-delts',triceps:'triceps','lower-back':'lower-back',forearm:'forearms',adductors:'adductors',hamstring:'hamstrings',calves:'calves'}[slug]||null };
const out={front:[],back:[]};
for(const [side,arr] of Object.entries(sets)) for(const x of arr) for(const k of ['left','right','common']) (x.path?.[k]||[]).forEach((d,i)=>{ d=d.trim();
  if(side==='front'&&x.slug==='deltoids'){ out.front.push(['side-delts',d,k==='left'?'dl-o':'dr-o'],['front-delts',d,k==='left'?'dl-i':'dr-i']); return }
  out[side].push([map(side,x.slug,k,i),d]) });
let s=`// Body diagram shapes from react-native-body-highlighter 3.2.0 (MIT, Copyright (c) 2022 ELABBASSI Hicham),
// regrouped into the muscle groups this app tracks. Each entry: [muscle id or null, path, clip id for the split shoulder].
export const BODY = {\n`;
for(const side of ['front','back']) s+=`  ${side}: [\n`+out[side].map(e=>'    '+JSON.stringify(e)).join(',\n')+'\n  ],\n';
s+='};\n'; fs.writeFileSync(where.app+'/js/data/body.js',s); console.log(s.length, out.front.length,out.back.length,[...new Set([...out.front,...out.back].map(e=>e[0]))].join(' '));
