import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const root='artifacts/phase-v89-3';await mkdir(root,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const reports=[];
for(const [w,h] of [[320,740],[360,800],[390,844],[430,932]]){
 const context=await browser.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const rep={width:w,height:h};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;
  save.name='Liz';if(!validateSave(save))throw Error('Save de teste inválido');
  await page.addInitScript(s=>{
   localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));
   localStorage.setItem('meu-pequeno-pet.sound','off');
  },save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  await page.locator('#phase-line').waitFor({state:'visible',timeout:10000});
  const layout=await page.evaluate(()=>{
   const box=sel=>{const r=document.querySelector(sel).getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
   return {header:box('.game-header'),brand:box('.brand-title'),phase:box('#phase-line'),growth:box('#growth-dots'),settings:box('#parents-open'),world:box('#world'),needs:box('#needs-dashboard'),name:document.querySelector('#phase-name').textContent,overflow:document.documentElement.scrollWidth-innerWidth,parent:document.querySelector('#phase-line').parentElement.className};
  });
  rep.layout=layout;
  if(layout.parent!=='brand-copy')throw Error('Fase não foi movida para dentro do cabeçalho');
  if(!layout.name.includes('Bebê'))throw Error('Fase não mantém texto do pet');
  if(layout.phase.top<layout.brand.bottom-3||layout.phase.bottom>layout.header.bottom+1)throw Error('Badge mal posicionado no cabeçalho');
  if(layout.phase.right>=layout.settings.left-2)throw Error('Badge colide com configurações');
  if(layout.world.top<layout.header.bottom-1)throw Error('Cenário invade cabeçalho');
  const gap=layout.needs.top-layout.world.bottom;
  rep.gap=Math.round(gap);
  if(gap<0||gap>22)throw Error('Ainda sobrou uma faixa entre cenário e necessidades: '+gap);
  if(layout.overflow>2)throw Error('Rolagem horizontal inesperada');
  if(layout.growth.width<20)throw Error('Charm de crescimento sumiu');
  await page.screenshot({path:root+'/'+w+'-jogo.png',fullPage:true,animations:'disabled'});
  await page.locator('#parents-open').tap();
  if(!(await page.locator('#parents-dialog').isVisible()))throw Error('Configurações do cabeçalho não funcionam');
  rep.passed=true;
 }catch(e){rep.passed=false;rep.error=String(e.message||e);await page.screenshot({path:root+'/'+w+'-erro.png',fullPage:true}).catch(()=>{});}
 rep.jsErrors=errors;reports.push(rep);await context.close();
}
const c=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:2});
const p=await c.newPage();let creation={name:'criação sem pet',passed:false};
try{
 await p.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
 await p.locator('#create-screen').waitFor({state:'visible',timeout:20000});
 creation.passed=(await p.locator('#phase-line').isHidden());
 if(!creation.passed)throw Error('Badge aparece na criação sem pet');
}catch(e){creation.error=String(e.message||e);}
reports.push(creation);await c.close();await browser.close();
console.log(JSON.stringify(reports,null,2));
await writeFile(root+'/report.json',JSON.stringify(reports,null,2));
if(reports.some(r=>!r.passed||r.jsErrors?.length))process.exitCode=1;
