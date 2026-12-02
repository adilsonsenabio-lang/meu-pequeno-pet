import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const output='artifacts/topo-respiro-v89-5';await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[];
for(const [width,height] of [[320,740],[360,800],[390,844],[430,932]]){
 const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
 const log={width,height};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;
  save.needs.energy=80;
  if(!validateSave(save))throw Error('Fixture de pet inválida');
  await page.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded',timeout:30000});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  await page.locator('#area-open').waitFor({state:'visible',timeout:10000});
  const r=await page.evaluate(()=>{
   const box=sel=>{const e=document.querySelector(sel);if(!e)throw Error('ausente '+sel);
     const a=e.getBoundingClientRect();return {x:a.x,y:a.y,w:a.width,h:a.height,right:a.right,bottom:a.bottom};};
   return {
     header:box('.game-header'),brand:box('.brand-title'),phase:box('#phase-line'),
     map:box('#area-open'),settings:box('#parents-open'),world:box('#world'),
     needs:box('#needs-dashboard'),container:box('.game-root'),
     mapParent:document.querySelector('#area-open').parentElement.id,
     mapCount:document.querySelectorAll('#area-open').length,
     oldStripCount:document.querySelectorAll('#play-screen > .area-bar').length,
     xOverflow:document.documentElement.scrollWidth-innerWidth,
     mapDisabled:document.querySelector('#area-open').disabled,
     name:document.querySelector('#phase-name').textContent
   };
  });
  log.layout=r;
  if(r.mapParent!=='header-map-slot'||r.mapCount!==1||r.oldStripCount!==0)throw Error('Mapa não foi movido corretamente');
  if(r.mapDisabled)throw Error('Mapa indevidamente desativado');
  if(r.brand.right>r.map.x-3)throw Error('Título colide com mapa: '+JSON.stringify(r));
  if(r.map.right>r.settings.x-3)throw Error('Mapa colide com Configurações');
  if(Math.abs(r.map.y-r.settings.y)>6)throw Error('Mapa e configurações desalinhados');
  if(r.phase.bottom>r.header.bottom+2)throw Error('Fase ultrapassa cabeçalho');
  const gap=r.needs.y-r.world.bottom;log.sceneGap=Math.round(gap);
  if(gap<14||gap>28)throw Error('Espaço palco/necessidades incorreto: '+gap);
  if(r.xOverflow>2)throw Error('Rolagem horizontal');
  await page.screenshot({path:output+'/'+width+'-layout.png',fullPage:true,animations:'disabled'});
  await page.locator('#area-open').tap();
  await page.locator('#area-map').waitFor({state:'visible'});
  if(await page.locator('#area-map button[data-area]').count()!==3)throw Error('Opções de cômodos ausentes');
  await page.locator('#area-map #area-close').tap();
  if(await page.locator('#area-map').isVisible())throw Error('Fechar mapa não funcionou');
  await page.locator('#parents-open').tap();
  if(!await page.locator('#parents-dialog').isVisible())throw Error('Configurações não abrem');
  await page.screenshot({path:output+'/'+width+'-settings.png',fullPage:true,animations:'disabled'});
  log.passed=true;
 }catch(e){log.passed=false;log.error=String(e.message||e);await page.screenshot({path:output+'/'+width+'-error.png',fullPage:true}).catch(()=>{});}
 log.errors=errs;results.push(log);await ctx.close();
}
const ctx=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:2});
const page=await ctx.newPage();const creation={name:'tela de criação',passed:false};
try{
 await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
 await page.locator('#create-screen').waitFor({state:'visible',timeout:20000});
 creation.passed=(await page.locator('#header-map-slot').isHidden())&&(await page.locator('#parents-open').isVisible());
 if(!creation.passed)throw Error('Mapa não foi escondido na criação ou Configurações sumiram');
 await page.screenshot({path:output+'/360-criacao.png',fullPage:true,animations:'disabled'});
}catch(e){creation.error=String(e.message||e);}
results.push(creation);await ctx.close();await browser.close();
await writeFile(output+'/report.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
if(results.some(r=>!r.passed||r.errors?.length))process.exitCode=1;
