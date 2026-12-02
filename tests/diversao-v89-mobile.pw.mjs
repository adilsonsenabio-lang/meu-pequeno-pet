// Teste de interface REAL via Chromium com emulação de toque, sem tocar nos dados do usuário.
import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';

const out=path.resolve('artifacts/v89-mobile');
await mkdir(out,{recursive:true});
const base='http://127.0.0.1:8765/';
const res={engine:'Chromium mobile emulation (não substitui Android físico)',testedAt:new Date().toISOString(),devices:[],errors:[]};
const chrome=process.env.CHROME_BIN||'/usr/bin/google-chrome';
const browser=await chromium.launch({headless:true,executablePath:chrome,args:['--no-sandbox','--disable-dev-shm-usage']});
let failures=0;
async function snapshot(page,name){await page.screenshot({path:path.join(out,name+'.png'),fullPage:true,animations:'disabled'});}
async function clickReal(page,selector){
 const target=page.locator(selector).first();
 await target.waitFor({state:'visible',timeout:8000});
 if(await target.isDisabled())throw new Error('Botão bloqueado: '+selector);
 await target.tap({timeout:8000}); // evento de toque real em Chromium mobile
}
async function testSize(width,height){
 const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await context.newPage();
 const report={width,height,tests:[],errors:[]};
 page.on('pageerror',err=>report.errors.push('JS: '+err.message.slice(0,250)));
 const check=(name,condition)=>{report.tests.push({name,passed:!!condition});if(!condition)throw new Error(name);};
 let save=hatch(createSave(Date.now()),Date.now()).save;
 save.needs.energy=80; // com energia para executar jogos
 if(!validateSave(save))throw new Error('Fixture de save não é válida');
 const key='meu-pequeno-pet.save.v1.test';
 await page.addInitScript(({key,json})=>{
   localStorage.setItem(key,json);
   localStorage.setItem('meu-pequeno-pet.sound','off');
 },{key,json:JSON.stringify(save)});
 try {
  await page.goto(base+'?teste=1',{waitUntil:'domcontentloaded',timeout:25000});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:25000});
  check('Jogo inicia com pet salvo',true);
  await clickReal(page,'#action-groups button[data-action-group="fun"]');
  check('Menu tem 3 jogos',await page.locator('#activity-panel [data-v89]').count()===3);
  await snapshot(page,width+'-menu');
  await clickReal(page,'#activity-panel [data-v89="bolhas"]');
  check('Bolhas inicia',await page.locator('#mini-targets.v89-active [data-v89-pop]').count()===5);
  const area=await page.evaluate(()=>{
    const pet=document.querySelector('#pet-wrap').getBoundingClientRect();
    const bottom=document.querySelector('#mini-targets .v89-bottom').getBoundingClientRect();
    return {petBottom:pet.bottom,toolbarTop:bottom.top};
  });
  report.petClearance=Math.round(area.toolbarTop-area.petBottom);
  check('Pet não está escondido pela barra inferior',area.petBottom<area.toolbarTop-2);
  await snapshot(page,width+'-bolhas');
  for(let i=0;i<5;i++)await clickReal(page,'[data-v89-pop="'+i+'"]');
  check('Todas as bolhas foram estouradas',await page.locator('[data-v89-pop]').count()===0);
  await clickReal(page,'[data-v89-again]');
  check('Mais bolhas funciona',await page.locator('[data-v89-pop]').count()===5);
  await clickReal(page,'[data-v89-exit]');
  check('Sair retorna ao pet',await page.locator('#mini-targets.v89-active').count()===0);
  await clickReal(page,'#action-groups button[data-action-group="fun"]');
  await clickReal(page,'#activity-panel [data-v89="jardim"]');
  check('Três vasos',await page.locator('[data-v89-pot]').count()===3);
  await snapshot(page,width+'-jardim');
  for(let i=0;i<3;i++){
   await clickReal(page,'[data-v89-seed="'+i+'"]');
   await clickReal(page,'[data-v89-pot="'+i+'"]');
   check('Vaso '+i+' plantado',await page.locator('[data-v89-pot="'+i+'"] small').innerText()==='💧');
   await clickReal(page,'[data-v89-pot="'+i+'"]');
  }
  check('Três plantas crescidas',await page.locator('.v89-grown').count()===3);
  await clickReal(page,'[data-v89-exit]');
  await clickReal(page,'#action-groups button[data-action-group="fun"]');
  await clickReal(page,'#activity-panel [data-v89="festa"]');
  check('Quatro mascotes',await page.locator('[data-v89-friend]').count()===4);
  await snapshot(page,width+'-festa');
  for(const id of ['mini_dragon','axolotl','ghostling','mushroom'])await clickReal(page,'[data-v89-friend="'+id+'"]');
  check('Quatro amigos convidados',await page.locator('.v89-invited').count()===4);
  await clickReal(page,'[data-v89-party]');
  check('Festa coletiva reage',await page.locator('#mini-targets.v89-celebrate').count()===1);
  await clickReal(page,'[data-v89-done]');
  await page.waitForTimeout(850);
  check('Finalização limpa a tela',await page.locator('#mini-targets.v89-active').count()===0);
  const json=await page.evaluate(key=>localStorage.getItem(key),key);
  check('Save continua válido após brincadeiras',validateSave(JSON.parse(json)));
  const over=await page.evaluate(()=>({
    viewport:window.innerWidth,
    scroll:document.documentElement.scrollWidth,
    menuMin:Math.min(...Array.from(document.querySelectorAll('#action-groups button[data-action-group]')).map(x=>x.getBoundingClientRect().width))
  }));
  report.viewport=over;
  check('Sem rolagem horizontal',over.scroll<=over.viewport+2);
  await snapshot(page,width+'-final');
 }catch(e){
  failures++;report.errors.push('FAIL: '+String(e.message||e));
  await snapshot(page,width+'-erro').catch(()=>{});
 }
 await context.close();
 res.devices.push(report);
}

for(const [w,h] of [[320,740],[390,844],[430,932]])await testSize(w,h);

const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce',locale:'pt-BR'});
const page=await context.newPage();
const save=hatch(createSave(Date.now()),Date.now()).save;save.needs.energy=20;
await page.addInitScript(v=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(v));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
const low={name:'energia baixa',tests:[],errors:[]};
try{
 await page.goto(base+'?teste=1',{waitUntil:'domcontentloaded'});
 await page.locator('#play-screen').waitFor({state:'visible',timeout:25000});
 await clickReal(page,'#action-groups [data-action-group="fun"]');
 if(await page.locator('[data-v89]').count()!==3)throw Error('Menu não abre com energia baixa');
 low.tests.push('Menu visível com 20%');
 await clickReal(page,'#activity-panel [data-v89="bolhas"]');
 if(await page.locator('#mini-targets.v89-active').count())throw Error('Brincadeira iniciou com energia baixa');
 low.tests.push('Bloqueio ao iniciar 20% preservado');
 await snapshot(page,'390-energia-baixa');
}catch(e){failures++;low.errors.push(String(e.message||e));}
res.devices.push(low);
await context.close();await browser.close();
res.failures=failures;
await writeFile(path.join(out,'report.json'),JSON.stringify(res,null,2));
process.stdout.write(JSON.stringify(res,null,2)+'\n');
if(failures||res.devices.some(x=>x.errors?.some(e=>e.startsWith('JS:'))))process.exitCode=1;
