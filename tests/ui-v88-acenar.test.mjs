import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {runInNewContext} from 'node:vm';

const read=path=>readFile(resolve(import.meta.dirname,'..',path),'utf8');
const js=await read('web/ui-v88.js');
const app=await read('web/app.js');
const css=await read('web/ui-v88.css');

test('Botão Acenar do cenário usa o ícone V88 aprovado (não o SVG antigo)',()=>{
 const careStart=js.indexOf('const CARE=');
 const endConstants=js.indexOf('const IDS=',careStart);
 const startIcon=js.indexOf('function iconFor(button){');
 const endIcon=js.indexOf('function decorate(button){',startIcon);
 assert.ok(careStart>=0&&endConstants>careStart&&startIcon>=0&&endIcon>startIcon);
 const source=js.slice(careStart,endConstants)+js.slice(startIcon,endIcon);
 const iconFor=runInNewContext(source+'\niconFor;', {});
 assert.equal(iconFor({dataset:{object:'wave'},id:''}),'toque');
 assert.equal(iconFor({dataset:{object:'lamp'},id:''}),null);
 assert.equal(iconFor({dataset:{actionGroup:'style'},id:'album-open'}),'album');
 assert.equal(iconFor({dataset:{actionGroup:'style'},id:'shoes-open'}),'sapatinhos');
 assert.equal(iconFor({dataset:{actionGroup:'style'},id:'outfit-open'}),'roupinhas');
 assert.match(app,/data-object="wave" aria-label="Acenar"/);
 assert.match(app,/if\(type==='wave'\)\{wavePet\(\);return;\}/);
});

test('Acenar mantém zona de toque, animação com seis quadros e volta ao idle',async()=>{
 assert.match(css,/#area-objects button\[data-object="wave"\]\.ui-v88-ready/);
 assert.match(css,/width:48px;height:48px/);
 assert.match(js,/ui-v88-playing/);
 assert.match(js,/setTimeout\(\(\)=>\{button\.classList\.remove\('ui-v88-playing'\)/);
 assert.ok(!js.includes('stopPropagation('));
 assert.ok(!js.includes('preventDefault('));
 const png=await readFile(resolve(import.meta.dirname,'../web/assets/ui-v88/idle_48/toque.png'));
 const sheet=await readFile(resolve(import.meta.dirname,'../web/assets/ui-v88/clique_48/toque_clique_6frames.png'));
 for(const [image,w,h] of [[png,48,48],[sheet,288,48]]){
  assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(image.readUInt32BE(16),w);
  assert.equal(image.readUInt32BE(20),h);
  assert.equal(image[25],6,'PNG RGBA');
 }
});

test('Atualização do PWA utiliza URLs renovadas para novos ícones no Android',async()=>{
 const html=await read('web/index.html');
 assert.ok(html.includes('./ui-v88.js?v=88.4'));
 assert.ok(html.includes('./ui-v88.css?v=88.4'));
});
