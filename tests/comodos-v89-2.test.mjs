import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const js=await readFile(new URL('../web/ui-v88.js',import.meta.url),'utf8');
const css=await readFile(new URL('../web/comodos-v89-2.css',import.meta.url),'utf8');
const html=await readFile(new URL('../web/index.html',import.meta.url),'utf8');
const app=await readFile(new URL('../web/app.js',import.meta.url),'utf8');
const atlas=await readFile(new URL('../web/assets/ui-v89-2/atlas_comodos_3x6.png',import.meta.url));

test('PNG RGBA-indexado transparente V89.2 guarda três linhas x seis quadros 48x48',()=>{
 assert.equal(atlas.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(atlas.readUInt32BE(16),288);
 assert.equal(atlas.readUInt32BE(20),144);
 assert.ok(atlas.includes(Buffer.from('tRNS')),'atlas precisa preservar transparência');
});

test('o mesmo decorador V88 reconhece Jardim, Quarto e Cozinha',()=>{
 const preamble=js.slice(0,js.indexOf('const TIMERS='));
 const start=js.indexOf('function iconFor(button){');
 const end=js.indexOf('function decorate(button){',start);
 assert.ok(start>0&&end>start);
 const fn=runInNewContext(preamble+js.slice(start,end)+'\niconFor;',{});
 for(const [area,key] of Object.entries({garden:'jardim',bedroom:'quarto',kitchen:'cozinha'})){
  assert.equal(fn({id:'',dataset:{area}}),key);
 }
 assert.equal(fn({id:'area-open',dataset:{}}),'mapa');
 assert.equal(fn({id:'album-open',dataset:{}}),'album');
});

test('6 quadros animados com alinhamento por cômodo e acessibilidade',()=>{
 assert.match(css,/288x144/);
 assert.ok(css.includes('button[data-area="garden"]{--room-art-row:0%}'));
 assert.ok(css.includes('button[data-area="bedroom"]{--room-art-row:50%}'));
 assert.ok(css.includes('button[data-area="kitchen"]{--room-art-row:100%}'));
 assert.match(css,/background-size:600% 300%!important/);
 assert.match(css,/595ms step-end 1 both/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.ok(html.includes('comodos-v89-2.css?v=89.2'));
 assert.ok(html.includes('ui-v88.js?v=89.2'));
 for(const a of ['garden','bedroom','kitchen'])
  assert.ok(app.includes('data-area="'+a+'"'),'botão não deve ser removido: '+a);
});
