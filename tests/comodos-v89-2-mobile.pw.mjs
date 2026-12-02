import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const out='artifacts/comodos-v89-2';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[];
for(const [width,height] of [[320,740],[390,844],[430,932]]){
 const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'no-preference',locale:'pt-BR'});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const r={width,height};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;
  if(!validateSave(save))throw Error('Fixture save inválida');
  await page.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
  await page.locator('#play-screen').waitFor({state:'visible'});
  await page.locator('#area-open').tap();
  const buttons=page.locator('#area-map button[data-area]');
  if(await buttons.count()!==3)throw Error('Precisa haver exatamente três botões de cômodos');
  const found=await page.evaluate(()=>{
   return [...document.querySelectorAll('#area-map button[data-area]')].map(b=>{
    const el=b.querySelector('.ui-v88-icon'),s=el&&getComputedStyle(el);
    return {area:b.dataset.area,key:b.dataset.uiV88,icon:!!el,background:s?.backgroundImage,backgroundSize:s?.backgroundSize,posY:s?.backgroundPositionY};
   });
  });
  const keys={garden:'jardim',bedroom:'quarto',kitchen:'cozinha'};
  for(const b of found){
   if(b.key!==keys[b.area]||!b.icon||!b.background?.includes('atlas_comodos_3x6.png')||b.backgroundSize!=='600% 300%')
    throw Error('A arte não foi ligada ao cômodo '+JSON.stringify(b));
  }
  const images=await page.evaluate(async()=>{
   const img=new Image();img.src='./assets/ui-v89-2/atlas_comodos_3x6.png';
   await img.decode();return {w:img.naturalWidth,h:img.naturalHeight};
  });
  if(images.w!==288||images.h!==144)throw Error('Atlas não abriu ou está errado');
  r.icons=found;
  await page.screenshot({path:out+'/'+width+'-mapa.png',animations:'disabled'});
  await page.locator('#area-map button[data-area="garden"]').tap();
  const playing=await page.locator('#area-map button[data-area="garden"]').evaluate(b=>b.classList.contains('ui-v88-playing'));
  if(!playing)throw Error('O botão não acionou a animação de seis quadros');
  r.animated=true;
  await page.locator('#area-map button[data-area="bedroom"]').tap();
  await page.waitForFunction(()=>document.querySelector('#world')?.dataset.area==='bedroom',{timeout:10000});
  r.roomChanged=(await page.locator('#world').getAttribute('data-area'))==='bedroom';
  if(!r.roomChanged)throw Error('Navegação para Quarto não funcionou');
  r.passed=true;
 }catch(e){
  r.passed=false;r.error=String(e.message||e);
  await page.screenshot({path:out+'/'+width+'-erro.png'}).catch(()=>{});
 }
 r.jsErrors=errors;
 results.push(r);await ctx.close();
}
await browser.close();
await writeFile(out+'/report.json',JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(x=>!x.passed||x.jsErrors?.length))process.exitCode=1;
