import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='artifacts/criacao-v89-10';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[];
for(const [width,height] of [[320,740],[390,844],[430,932]]){
 const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:width===390?'no-preference':'reduce'});
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const result={width,height,errors};
 try{
 await page.goto('http://127.0.0.1:8765/?teste=1',{waitUntil:'domcontentloaded'});
 await page.locator('#create-screen').waitFor({state:'visible',timeout:20000});
 await page.locator('#create-next.ui-v88-ready').waitFor();
 const dims=await page.evaluate(()=>{
  const box=s=>{const r=document.querySelector(s).getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
  return {header:box('.game-header'),title:box('.brand-copy'),settings:box('#parents-open'),scene:box('.create-preview'),panel:box('.creator'),next:box('#create-next'),back:box('#create-back'),overflow:document.documentElement.scrollWidth-innerWidth,mirror:getComputedStyle(document.querySelector('#create-next .ui-v88-icon')).transform};
 });
 result.dims=dims;
 if(dims.header.height>80||dims.title.right>dims.settings.left||dims.scene.top<dims.header.bottom-1||Math.abs(dims.scene.width-dims.scene.height)>2||dims.panel.top-dims.scene.bottom<12||dims.overflow>1||dims.next.width<44||dims.next.height<44||!dims.mirror.startsWith('matrix(-1'))throw Error('Geometria inválida: '+JSON.stringify(dims));
 if(!await page.locator('#create-back').isDisabled())throw Error('Voltar deve iniciar bloqueado');
 await page.screenshot({path:dir+'/'+width+'-inicio.png',fullPage:true,animations:'disabled'});
 await page.locator('#create-next').tap();if(await page.locator('#create-back').isDisabled())throw Error('Voltar não liberou');
 await page.locator('#create-back').tap();if(!await page.locator('#create-back').isDisabled())throw Error('Voltar não retornou à primeira etapa');
 let steps=1;
 while(await page.locator('#create-next').getAttribute('data-final')!=='true'&&steps<30){await page.locator('#create-next').tap();steps++;}
 if(steps!==17)throw Error('Esperadas 17 etapas: '+steps);
 if(await page.locator('#create-next').getAttribute('aria-label')!=='Terminar criação')throw Error('Finalizar inválido');
 await page.screenshot({path:dir+'/'+width+'-final.png',fullPage:true,animations:'disabled'});
 result.steps=steps;result.passed=true;
 }catch(e){result.passed=false;result.error=String(e);await page.screenshot({path:dir+'/'+width+'-erro.png',fullPage:true}).catch(()=>{});}
 results.push(result);await ctx.close();
}
await browser.close();console.log(JSON.stringify(results,null,2));await writeFile(dir+'/report.json',JSON.stringify(results,null,2));if(results.some(r=>!r.passed||r.errors.length))process.exitCode=1;
