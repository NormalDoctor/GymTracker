import * as where from '../tools/where.mjs';
export const { chromium } = where.need('playwright');
import { spawn } from 'child_process';
export async function open({w=390,h=844,dark=false,dpr=2,root=process.env.SRC||where.app,port=8200+Math.floor(Math.random()*700),ctxOpts={},args=[],now=process.env.NOW,setup=false,blank=false}={}){
  const srv=spawn('node',[where.root + '/tests/serve.mjs',root,String(port)]); process.on('exit',()=>srv.kill()); await new Promise(r=>srv.stdout.once('data',r));
  const b=await chromium.launch({executablePath:where.chrome,args:['--no-sandbox','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run','--disable-features=OptimizationHints,MediaRouter',...args]}); const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:true,isMobile:true,colorScheme:dark?'dark':'light',...ctxOpts}); if(now) await c.addInitScript(t=>{const R=Date,off=new R(t).getTime()-R.now(); class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)} static now(){return R.now()+off}} globalThis.Date=D},now); const p=await c.newPage(); const errs=[];
  p.on('console',m=>{ if(['error','warning'].includes(m.type())&&!/accounts.google/.test(m.text())) errs.push(m.type()+': '+m.text()) }); p.on('response',r=>{ if(r.status()===404) errs.push('404 '+r.url()) }); p.on('pageerror',e=>errs.push('PAGEERROR '+e.message+'\n'+(e.stack||'').split('\n').slice(0,6).join('\n')));
  const url=`http://127.0.0.1:${port}/`; if(!blank){ await p.goto(url); await p.waitForTimeout(700); if(!setup) await skipSetup(p); }                       // blank: the test opens the page itself, after it has prepared something
  return {b,c,p,errs,url,close:async()=>{await b.close();srv.kill()}};
}

// A new app asks what to use first. Most tests want the defaults.
export async function skipSetup(p){ const b=p.getByRole('button',{name:'Use defaults',exact:true}); if(await b.count()){ await b.click(); await p.waitForTimeout(250); } }
