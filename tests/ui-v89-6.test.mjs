import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=(p)=>readFile(new URL('../web/'+p,import.meta.url),'utf8');

test('novas sprites de necessidades e balões têm PNG com transparência real',async()=>{
 for(const [file,w,h] of [
  ['needs_idle_8rows.png',48,384],
  ['needs_clique_6x8.png',288,384],
  ['action_bubble_idle_96.png',96,96],
  ['action_bubble_4frames_96.png',384,96]
 ]){
  const b=await readFile(new URL('../web/assets/ui-v89-6/'+file,import.meta.url));
  assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a',file);
  assert.equal(b.readUInt32BE(16),w,file);
  assert.equal(b.readUInt32BE(20),h,file);
  assert.equal(b[25],6,'precisa ser RGBA: '+file);
 }
});

test('oito necessidades têm arte individual no atlas, no cue e no balão de ação',async()=>{
 const css=await read('ui-v89-6.css');
 for(const [need,cue] of [['food','food'],['water','water'],['bath','clean'],['potty','potty'],
   ['sleep','energy'],['love','affection'],['play','fun'],['injection','health']]){
  assert.ok(css.includes('[data-need-indicator="'+need+'"]'),need+' indicador');
  assert.ok(css.includes('[data-cue-need="'+cue+'"]'),cue+' pedido');
  assert.ok(css.includes('[data-care-effect="'+need+'"]'),need+' feedback');
 }
 assert.ok(css.includes('needs_clique_6x8.png'));
 assert.ok(css.includes('animation:v896-need-tap'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
});

test('balões de ação se posicionam à direita sem bloquear Acenar',async()=>{
 const app=await read('app.js'),css=await read('ui-v89-6.css');
 const start=app.indexOf('function effect(type){'),end=app.indexOf('function sceneObject(',start);
 assert.ok(start>=0&&end>start);
 const fn=app.slice(start,end);
 assert.ok(fn.includes("el.style.removeProperty('left')"));
 assert.ok(fn.includes("el.dataset.careEffect=type"));
 assert.ok(fn.includes("currentX>58?'39%':'11%'"));
 assert.ok(!fn.includes('el.style.left='));
 assert.ok(css.includes('right:2%!important'));
 assert.ok(css.includes('pointer-events:none'));
 assert.ok(fn.includes('effectHideTimer=setTimeout'),'O balão precisa desaparecer mesmo com movimento reduzido');
 assert.ok(css.includes('action_bubble_4frames_96.png'));
 assert.ok(app.includes("$('#area-objects').addEventListener('click'"));
});

test('minijogos mantêm funcionalidade e removem faixas de avisos visíveis',async()=>{
 const js=await read('diversao-v89.js'),css=await read('ui-v89-6.css');
 const html=await read('index.html'),app=await read('app.js');
 for(const key of ['data-v89-pop','data-v89-pot','data-v89-friend','data-v89-again','data-v89-done','data-v89-exit'])assert.ok(js.includes(key));
 assert.ok(js.includes('aria-label="Mais bolhas"'));
 assert.ok(js.includes('aria-label="Terminar brincadeira"'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-hint'));
 assert.ok(css.includes('clip:rect(0,0,0,0)'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-toolbar>span'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-actions'));
 assert.ok(html.includes('ui-v89-6.css?v=89.6'));
 assert.ok(html.includes('app.js?v=89.6'));
 assert.ok(app.includes("from './diversao-v89.js?v=89.6'"));
});
