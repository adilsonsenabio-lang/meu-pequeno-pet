import {chromium} from 'playwright';
import {createSave,hatch,validateSave} from '../web/core.js';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='artifacts/v89-6-mobile';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const out=[];
async function touch(page,selector){
 const e=page.locator(selector).first();await e.waitFor({state:'visible',timeout:12000});
 if(await e.isDisabled())throw Error('Indisponível: '+selector);
 await e.tap({timeout:12000});
}
for(const [w,h] of [[320,740],[390,844],[430,932]]){
 const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce',locale:'pt-BR'});
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const result={width:w,height:h,tests:[],jsErrors:errors};
 const pass=(name,ok)=>{result.tests.push({name,ok});if(!ok)throw Error(name)};
 try{
  const save=hatch(createSave(Date.now()),Date.now()).save;
  save.needs.energy=80;save.needs.affection=25;
  if(!validateSave(save))throw Error('Fixture save inválida');
  await page.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},save);
  await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded',timeout:25000});
  await page.locator('#play-screen').waitFor({state:'visible',timeout:20000});
  const items=await page.evaluate(()=>{
   return [...document.querySelectorAll('#needs-dashboard .need-indicator')].map(b=>{
    const i=b.querySelector('.ui-v88-icon');if(!i)return {id:b.dataset.needIndicator,icon:false};
    const st=getComputedStyle(i);
    return {id:b.dataset.needIndicator,icon:true,img:st.backgroundImage,size:st.backgroundSize,positionY:st.backgroundPositionY};
   });
  });
  pass('Oito necessidades com arte e animação V88 restauradas',items.length===8&&items.every(x=>x.icon&&x.img.includes('ui-v88/idle_48/')&&x.size==='100% 100%'));
  const cue=await page.locator('#need-cue').evaluate(e=>{
    const r=e.getBoundingClientRect(),w=document.querySelector('#world').getBoundingClientRect();
    const i=e.querySelector('.need-cue-icon');
    return {parent:e.parentElement.id,visible:!e.hidden&&getComputedStyle(e).visibility!=='hidden',
      x:r.x,top:r.top,right:r.right,bottom:r.bottom,worldLeft:w.left,worldTop:w.top,worldRight:w.right,worldBottom:w.bottom,img:i?getComputedStyle(i).backgroundImage:'',pos:getComputedStyle(i).backgroundPositionY};
  });
  result.requestCue=cue;
  pass('Balão de pedido está ancorado no canto direito do cenário',cue.parent==='world'&&cue.visible&&cue.x>=cue.worldLeft+6&&cue.right<=cue.worldRight-6&&cue.top>=cue.worldTop+6&&cue.bottom<=cue.worldBottom-6);
  pass('Balão de pedido também usa NOVO ícone',cue.img.includes('needs_idle_8rows.png'));
  pass('Pedido fica no canto inferior direito',cue.bottom>=cue.worldBottom-45&&cue.right<=cue.worldRight-6);
  await page.screenshot({path:dir+'/'+w+'-necessidades.png',fullPage:true,animations:'disabled'});
  await touch(page,'#action-groups button[data-action-group="fun"]');
  pass('Menu Diversão intacto',await page.locator('#activity-panel [data-v89]').count()===3);
  await touch(page,'#activity-panel [data-v89="bolhas"]');
  const hud=await page.evaluate(()=>{
    const box=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};
    return {toolbar:box('.v89-toolbar'),hint:box('.v89-hint'),actions:box('.v89-actions'),world:box('#world'),
      bubbleCount:document.querySelectorAll('[data-v89-pop]').length,bodyOverflow:document.documentElement.scrollWidth-innerWidth};
  });
  result.hud=hud;
  pass('Voltar agora é botão compacto sem barra',hud.toolbar.w<=52&&hud.toolbar.h<=52);
  pass('Instrução visual escondida, texto preservado para acessibilidade',hud.hint.w<=2&&hud.hint.h<=2);
  pass('Controles compactos na borda direita',hud.actions.right<=hud.world.right+2&&hud.actions.w<=115);
  pass('Cinco bolhas ainda jogáveis',hud.bubbleCount===5);
  pass('Sem rolagem horizontal',hud.bodyOverflow<=2);
  await page.screenshot({path:dir+'/'+w+'-diversao-limpa.png',fullPage:true,animations:'disabled'});
  await touch(page,'[data-v89-pop="0"]');
  pass('Toque na bolha funciona',await page.locator('[data-v89-pop="0"]').count()===0);
  await touch(page,'[data-v89-exit]');
  pass('Sair retorna aos cuidados',await page.locator('#mini-targets.v89-active').count()===0);
  await touch(page,'#action-groups button[data-action-group="fun"]');
  await touch(page,'#activity-panel [data-v89="jardim"]');
  pass('Jardim abriu',await page.locator('[data-v89-pot]').count()===3);
  await touch(page,'[data-v89-pot="0"]');
  await touch(page,'[data-v89-pot="0"]');
  pass('Jardim planta e rega',await page.locator('[data-v89-pot="0"].v89-grown').count()===1);
  await page.screenshot({path:dir+'/'+w+'-jardim-limpo.png',fullPage:true,animations:'disabled'});
  await touch(page,'[data-v89-exit]');
  await touch(page,'#action-groups button[data-action-group="fun"]');
  await touch(page,'#activity-panel [data-v89="festa"]');
  pass('Festa abriu',await page.locator('[data-v89-friend]').count()===4);
  await touch(page,'[data-v89-friend="mini_dragon"]');
  pass('Festa convida amiguinho',await page.locator('[data-v89-friend="mini_dragon"][aria-pressed="true"]').count()===1);
  await touch(page,'[data-v89-party]');
  await page.screenshot({path:dir+'/'+w+'-festa-limpa.png',fullPage:true,animations:'disabled'});
  await touch(page,'[data-v89-exit]');
  await touch(page,'#needs-dashboard button[data-need-indicator="love"]');
  await page.locator('#world-effect.show').waitFor({state:'visible',timeout:18000});
  await page.waitForTimeout(240);
  const fx=await page.evaluate(()=>{
   const effect=document.querySelector('#world-effect');
   const wave=document.querySelector('#area-objects button[data-object="wave"]');
   const world=document.querySelector('#world');
   const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
   const ic=effect.querySelector('.v896-effect-icon');
   return {type:effect.dataset.careEffect,effect:rect(effect),wave:rect(wave),world:rect(world),
      background:getComputedStyle(ic).backgroundImage,row:getComputedStyle(ic).getPropertyValue('--v896-row'),
      ariaHidden:effect.getAttribute('aria-hidden'),overflow:document.documentElement.scrollWidth-innerWidth};
  });
  result.feedback=fx;
  pass('Balão de ação não interfere no botão Acenar',fx.effect.left>fx.wave.right+3);
  pass('Balão fica totalmente à direita e dentro da moldura',fx.effect.left>=fx.world.left+6&&fx.effect.right<=fx.world.right-6&&fx.effect.top>=fx.world.top+6&&fx.effect.bottom<=fx.world.bottom-6&&fx.effect.bottom>=fx.world.bottom-45);
  pass('Balão de ação mostra o NOVO ícone exclusivo do balão',fx.type==='love'&&fx.background.includes('needs_idle_8rows.png'));
  await page.screenshot({path:dir+'/'+w+'-balao-direita.png',fullPage:true,animations:'disabled'});
  await page.locator('#world-effect.show').waitFor({state:'hidden',timeout:3500});
  pass('Balão some automaticamente após o cuidado',true);
  pass('Save não foi alterado incompativelmente',validateSave(JSON.parse(await page.evaluate(()=>localStorage.getItem('meu-pequeno-pet.save.v1.test')))));
  const lowCtx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'reduce',locale:'pt-BR'});
  const lowPage=await lowCtx.newPage();
  try{
   const low=hatch(createSave(Date.now()),Date.now()).save;low.needs.energy=20;
   await lowPage.addInitScript(s=>{localStorage.setItem('meu-pequeno-pet.save.v1.test',JSON.stringify(s));localStorage.setItem('meu-pequeno-pet.sound','off');},low);
   await lowPage.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded',timeout:25000});
   await lowPage.locator('#play-screen').waitFor({state:'visible',timeout:20000});
   await touch(lowPage,'#action-groups button[data-action-group="fun"]');
   pass('Energia baixa mostra aviso e botão Dormir no próprio menu',await lowPage.locator('.v899-energy-notice [data-v899-sleep]').isVisible());
   for(const key of ['bolhas','jardim','festa']){
    await touch(lowPage,'[data-v89="'+key+'"]');
    pass('Energia baixa mantém menu aberto: '+key,await lowPage.locator('#activity-panel').isVisible()&&await lowPage.locator('.v899-energy-notice').isVisible());
   }
  }finally{await lowCtx.close();}
 }catch(e){
  result.error=String(e.message||e);
  await page.screenshot({path:dir+'/'+w+'-erro.png',fullPage:true}).catch(()=>{});
 }
 out.push(result);await ctx.close();
}
await browser.close();
await writeFile(dir+'/report.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2));
if(out.some(x=>x.error||x.jsErrors.length||x.tests.some(z=>!z.ok)))process.exitCode=1;
