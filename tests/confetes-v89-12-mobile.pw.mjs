import {chromium} from 'playwright';
import {createSave,hatch} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='artifacts/confetes-v89-12';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const reports=[];
for(const [width,height,reduce] of [[320,740,'no-preference'],[390,844,'no-preference'],[430,932,'reduce']]){
 const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:reduce});
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));const report={width,height,reduce,errors};
 try{
 const save=hatch(createSave(Date.now()),Date.now()).save;save.needs.energy=80;
 await page.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
 await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
 await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
 const sprite=page.locator('#screen-tap-sparks .v8912-click-confetti');
 const world=await page.locator('#world').boundingBox();const x=Math.round(world.x+world.width*.45),y=Math.round(world.y+world.height*.25);
 await page.touchscreen.tap(x,y);
 await sprite.first().waitFor({state:'attached',timeout:2000});
 const info=await sprite.first().evaluate(e=>({left:parseFloat(e.style.left),top:parseFloat(e.style.top),bg:getComputedStyle(e).backgroundImage,pointer:getComputedStyle(e).pointerEvents,animation:getComputedStyle(e).animationName}));
 if(info.left!==x||info.top!==y||!info.bg.includes('click_12x128.png')||info.pointer!=='none'||info.animation!==(reduce==='reduce'?'v8912-click-still':'v8912-click-confetti'))throw Error(JSON.stringify(info));
 if(reduce!=='reduce'){await page.waitForTimeout(170);await page.screenshot({path:dir+'/'+width+'-click.png'});}
 await sprite.first().waitFor({state:'detached',timeout:2000});
 const created=await page.evaluate(()=>{for(let i=0;i<30;i++)document.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:100+i,clientY:100}));return document.querySelector('#screen-tap-sparks').childElementCount});
 if(created!==8)throw Error('Limite simultâneo: '+created);
 await page.waitForTimeout(900);if(await sprite.count()!==0)throw Error('Resíduo de confetes');
 await page.locator('#parents-open').tap();await page.locator('#parents-dialog').waitFor({state:'visible'});
 report.passed=true;report.info=info;report.max=created;
 }catch(e){report.passed=false;report.error=String(e);await page.screenshot({path:dir+'/'+width+'-erro.png'}).catch(()=>{});}
 reports.push(report);await ctx.close();
}
await browser.close();console.log(JSON.stringify(reports,null,2));await writeFile(dir+'/report.json',JSON.stringify(reports,null,2));if(reports.some(r=>!r.passed||r.errors.length))process.exitCode=1;
