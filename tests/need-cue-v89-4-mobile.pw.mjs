import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';

const output='artifacts/need-cue-v89-4';
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[];
const names={food:'comida',water:'agua',clean:'banho',potty:'banheiro',energy:'sono',affection:'carinho',fun:'diversao',health:'saude'};
const types=Object.keys(names);
async function scenario(width,height,need,clickIt=false) {
 const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const log={width,height,need};
 try {
  const save=hatch(createSave(Date.now()),Date.now()).save;
  for(const key of Object.keys(save.needs))save.needs[key]=85;
  save.needs[need]=12;
  if(!validateSave(save))throw Error('Fixture inválida');
  await page.addInitScript(s=>{
    localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));
    localStorage.setItem('meu-pequeno-pet.sound','off');
  },save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded',timeout:30000});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  await page.locator('#need-cue').waitFor({state:'visible',timeout:12000});
  const actual=await page.locator('#need-cue').evaluate(button=>{
    const rect=button.getBoundingClientRect(),bubble=button.querySelector('.need-cue-bubble'),
       icon=button.querySelector('.need-cue-icon');
    return {need:button.dataset.cueNeed,aria:button.getAttribute('aria-label'),
      hasBubble:!!bubble,hasIcon:!!icon,
      background:getComputedStyle(bubble).backgroundImage,
      iconBackground:getComputedStyle(icon).backgroundImage,
      bounds:{x:rect.x,y:rect.y,w:rect.width,h:rect.height},
      overflow:document.documentElement.scrollWidth-innerWidth};
  });
  if(actual.need!==need)throw Error('Balão indica necessidade errada: '+actual.need+' vs '+need);
  if(!actual.hasBubble||!actual.hasIcon)throw Error('Criança não vê balão e ícone');
  if(!actual.iconBackground.includes(names[need]+'.png'))throw Error('Ícone V88 errado: '+actual.iconBackground);
  if(!actual.background.includes('need_cue_'))throw Error('Arte do balão não carregada: '+actual.background);
  if(actual.bounds.w<55||actual.bounds.h<55)throw Error('Área de toque pequena');
  if(actual.overflow>2)throw Error('Rolagem horizontal');
  const loaded=await page.evaluate(async()=>{
    const img=new Image();img.src='./assets/ui-v89-4/need_cue_idle_96.png';
    await img.decode();return [img.naturalWidth,img.naturalHeight];
  });
  if(loaded[0]!==96||loaded[1]!==96)throw Error('Sprite real não abriu');
  await page.screenshot({path:output+'/'+width+'-'+need+'.png',fullPage:true,animations:'disabled'});
  if(clickIt){
   await page.locator('#need-cue').tap({timeout:8000});
   log.clickSent=true;
   await page.waitForTimeout(900);
   if(errors.length)throw Error('O clique gerou erro: '+errors.join(';'));
  }
  log.passed=true;log.icon=names[need];log.bounds=actual.bounds;
 }catch(e){log.passed=false;log.error=String(e.message||e);await page.screenshot({path:output+'/'+width+'-'+need+'-erro.png',fullPage:true}).catch(()=>{});}
 log.errors=errors;results.push(log);await ctx.close();
}
for(const [w,h] of [[320,740],[390,844],[430,932]])await scenario(w,h,'food',true);
for(const need of types.filter(x=>x!=='food'))await scenario(390,844,need);
await browser.close();
await writeFile(output+'/report.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(x=>!x.passed||x.errors?.length))process.exitCode=1;
