// Layout Visual V89.1: as quatro ações numa linha próxima das necessidades.
import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';

const base='http://127.0.0.1:8765/';
const out='artifacts/visual-menu-v89-1';
await mkdir(out,{recursive:true});
const chrome=process.env.CHROME_BIN||'/usr/bin/google-chrome';
const browser=await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const reports=[];
for(const [width,height] of [[320,740],[360,800],[390,844],[430,932]]){
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const report={width,height};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;
  save.needs.energy=85;
  if(!validateSave(save))throw Error('save fixture inválida');
  await page.addInitScript(s=>{
    localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));
    localStorage.setItem('meu-pequeno-pet.sound','off');
  },save);
  await page.goto(base+'?teste=1',{waitUntil:'domcontentloaded'});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  await page.locator('#action-groups [data-action-group="style"]').tap();
  const ids=['#album-open','#outfit-open','#shoes-open','#action-back'];
  const rects=await page.evaluate(ids=>ids.map(id=>{
   const element=document.querySelector(id),r=element.getBoundingClientRect();
   return {id,hidden:element.hidden,width:r.width,height:r.height,x:r.x,y:r.y};
  }),ids);
  if(rects.some(x=>x.hidden||x.width<44||x.height<44))throw Error('Algum botão ficou oculto ou menor que o alvo de toque: '+JSON.stringify(rects));
  if(!rects.every(r=>Math.abs(r.y-rects[0].y)<=2))throw Error('Botões Visual não estão na mesma linha: '+JSON.stringify(rects));
  if(!rects.every((r,i)=>i===0||r.x>=rects[i-1].x+rects[i-1].width-2))throw Error('Ordem/colisão dos quatro botões incorreta');
  const needs=await page.locator('#needs-dashboard').boundingBox();
  const space=rects[0].y-(needs.y+needs.height);
  if(space<5||space>25)throw Error('Espaço entre necessidades e botões Visual fora do esperado: '+space+'px');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
  if(overflow)throw Error('Rolagem horizontal inesperada');
  await page.screenshot({path:out+'/'+width+'-visual.png',fullPage:true,animations:'disabled'});
  await page.locator('#action-back').tap();
  if(!(await page.locator('#action-groups').isVisible()))throw Error('Voltar não retornou ao menu principal');
  if(await page.locator('#care-grid').isVisible())throw Error('Visual não fechou ao tocar Voltar');
  report.space=space;report.buttons=rects;report.passed=true;
 }catch(error){
  report.passed=false;report.error=String(error.message||error);
  await page.screenshot({path:out+'/'+width+'-error.png',fullPage:true}).catch(()=>{});
 }
 report.jsErrors=errors;
 reports.push(report);await context.close();
}
await browser.close();
await writeFile(out+'/report.json',JSON.stringify(reports,null,2));
console.log(JSON.stringify(reports,null,2));
if(reports.some(r=>!r.passed||r.jsErrors.length))process.exitCode=1;
