import { createRequire } from 'module'; const require=createRequire('/home/claude/.npm-global/lib/node_modules/playwright/'); 
const { chromium }=require('playwright'); const [,,out,w,h,...files]=process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}); const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.setContent('<body style="margin:0;display:flex;background:#fff">'+files.map(f=>`<img src="data:image/svg+xml;base64,${require('fs').readFileSync(f).toString('base64')}" style="height:${h}px">`).join('')+'</body>'); await p.waitForTimeout(300); await p.screenshot({path:out}); await b.close();
