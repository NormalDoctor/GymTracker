import { createRequire } from 'module'; const require=createRequire('/home/claude/.npm-global/lib/node_modules/playwright/'); const { chromium }=require('playwright');
const [,,url,out,w='1280',h='720',dpr='1',dark='']=process.argv; const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const c=await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+dpr,colorScheme:dark?'dark':'light'}); const p=await c.newPage(); p.on('console',m=>console.log(m.type(),m.text())); p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(url); await p.waitForTimeout(500); await p.screenshot({path:out}); await b.close();
