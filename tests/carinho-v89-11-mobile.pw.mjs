import {chromium} from 'playwright';
import {createSave,hatch} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='artifacts/carinho-v89-11';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const reports=[];
for(const [width,height,reduce] of [[320,740,'no-preference'],[390,844,'reduce']]){
 const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:reduce});
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const report={width,height,reduce,errors,effects:[]};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;save.needs.affection=25;save.needs.energy=80;
  await page.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded',timeout:30000});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  const love=page.locator('#needs-dashboard [data-need-indicator="love"]');
  for(let n=0;n<5;n++){
   await love.tap({timeout:15000});const el=page.locator('#pet-wrap > .v8911-affection-fx');await el.waitFor({state:'attached',timeout:10000});
   const info=await el.evaluate(e=>({key:e.dataset.affectionFx,background:getComputedStyle(e).backgroundImage,pointer:getComputedStyle(e).pointerEvents,parent:e.parentElement.id,animation:getComputedStyle(e).animationName}));
   if(!info.background.includes(info.key+'_12x128.png')||info.pointer!=='none'||info.parent!=='pet-wrap')throw Error(JSON.stringify(info));
   if(reduce==='reduce'&&info.animation!=='none')throw Error('reduzir movimento ignorado');
   report.effects.push(info.key);await page.waitForTimeout(1000);
   await page.screenshot({path:dir+'/'+width+'-'+info.key+'.png',fullPage:true});
   await el.waitFor({state:'detached',timeout:5000});await page.waitForFunction(()=>!document.querySelector('#needs-dashboard [data-need-indicator="love"]').disabled);
  }
  if(new Set(report.effects).size!==5)throw Error('Repetição ou efeito ausente');
  const stored=JSON.parse(await page.evaluate(()=>localStorage.getItem('meu-pequeno-pet.save.v1.test')));
  if(JSON.stringify(stored.appearance)!==JSON.stringify(save.appearance))throw Error('Aparência alterada');
  if(stored.needs.affection<=save.needs.affection)throw Error('Carinho deixou de funcionar');
  report.passed=true;
 }catch(e){report.error=String(e);report.passed=false;await page.screenshot({path:dir+'/'+width+'-error.png',fullPage:true}).catch(()=>{});}
 reports.push(report);await ctx.close();
}
await browser.close();console.log(JSON.stringify(reports,null,2));await writeFile(dir+'/report.json',JSON.stringify(reports,null,2));if(reports.some(x=>!x.passed||x.errors.length))process.exitCode=1;
