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

test('oito botões usam V88; novos ícones V89.6 apenas nos balões de ação e pedido',async()=>{
 const css=await read('ui-v89-6.css');
 const old=await read('ui-v88.css');
 const cue=await read('need-cue-v89-4.css');
 const needs=['comida','agua','banho','banheiro','sono','carinho','diversao','saude'];
 assert.ok(css.includes('needs_idle_8rows.png'), 'Novo atlas usado SOMENTE nos balões');
 assert.ok(css.includes('needs_clique_6x8.png'), 'Novo atlas de clique usado SOMENTE nos balões');
 assert.ok(!css.includes('#needs-dashboard .need-symbol'), 'O V88 deve continuar sendo responsável pelas necessidades');
 assert.ok(!css.includes('#needs-dashboard button.ui-v88-ready'), 'Nenhuma animação V88 pode ser substituída');
 assert.ok(css.includes('#world > #need-cue.need-cue .need-cue-icon'), 'O balão de pedido deve ter o novo ícone');
 assert.ok(css.includes('#world > #need-cue.need-cue{'), 'O pedido fica no canto direito do cenário');
 assert.ok(old.includes('#needs-dashboard .need-symbol>.ui-v88-icon'));
 assert.ok(old.includes('animation:ui-v88-click 595ms'));
 assert.ok(cue.includes('background-image:var(--need-cue-icon)'));
 for(const [i,key] of needs.entries()){
  const type=['food','water','bath','potty','sleep','love','play','injection'][i];
  assert.ok(css.includes('#world-effect[data-care-effect="'+type+'"] .v896-effect-icon'));
  assert.ok(css.includes('#world > #need-cue[data-cue-need="'+['food','water','clean','potty','energy','affection','fun','health'][i]+'"] .need-cue-icon'));
  for(const [subpath,w,h] of [['idle_48/'+key+'.png',48,48],['clique_48/'+key+'_clique_6frames.png',288,48]]){
   const png=await readFile(new URL('../web/assets/ui-v88/'+subpath,import.meta.url));
   assert.equal(png.readUInt32BE(16),w);
   assert.equal(png.readUInt32BE(20),h);
  }
 }
 assert.ok(css.includes('animation:v897-balloon-icon-click 595ms'));
 assert.ok(css.includes('needs_clique_6x8.png'));
 assert.ok((await read('app.js')).includes("$('#world').append($('#need-cue'));"));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
});

test('balões de ação se posicionam à direita sem bloquear Acenar',async()=>{
 const app=await read('app.js'),css=await read('ui-v89-6.css');
 const start=app.indexOf('function effect(type){'),end=app.indexOf('function sceneObject(',start);
 assert.ok(start>=0&&end>start);
 const fn=app.slice(start,end);
 assert.ok(fn.includes("el.style.removeProperty('left')"));
 assert.ok(fn.includes("el.dataset.careEffect=type"));
 assert.ok(fn.includes("el.style.removeProperty('--v896-effect-bottom')"));
 assert.ok(!fn.includes('el.style.left='));
 assert.ok(css.includes('right:clamp(12px,4%,18px)!important'));
 assert.ok(css.includes('pointer-events:none'));
 assert.ok(fn.includes('effectHideTimer=setTimeout'),'O balão precisa desaparecer mesmo com movimento reduzido');
 assert.ok(css.includes('need_cue_4frames_96.png'));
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
 assert.ok(html.includes('ui-v89-6.css?v=89.9'));
 assert.ok(html.includes('app.js?v=89.10'));
 assert.ok(app.includes("from './diversao-v89.js?v=89.6'"));
 assert.ok(app.includes("from './core.js?v=89.7'"));
});


test('V89.8: balões rosa responsivos com margem interna e sem tapar Acenar',async()=>{
 const css=await read('ui-v89-6.css'),app=await read('app.js'),html=await read('index.html');
 assert.ok(css.includes('right:clamp(12px,4%,18px)!important'));
 assert.ok(css.includes('top:auto!important'));
 assert.ok(css.includes('width:clamp(54px,17vw,62px)!important'));
 assert.ok(css.includes('bottom:clamp(12px,4%,18px)!important'));
 assert.ok(css.includes('width:clamp(54px,18vw,66px)!important'));
 assert.ok(css.includes('need_cue_idle_96.png'));
 assert.ok(css.includes('need_cue_4frames_96.png'));
 assert.ok(!css.includes('action_bubble_idle_96.png'));
 assert.ok(app.includes("el.style.removeProperty('--v896-effect-bottom')"));
 assert.ok(app.includes("if(!cue.querySelector('.need-cue-bubble'))"),'Não reiniciar a animação ao atualizar barras');
 assert.ok(html.includes('ui-v89-6.css?v=89.9'));
 assert.ok(html.includes('app.js?v=89.10'));
});

 test('V89.9: ambos os balões ficam embaixo e o aviso legado perde a placa',async()=>{
 const css=await read('ui-v89-6.css'),app=await read('app.js');
 assert.ok(css.includes('#world > #world-effect.show ~ #need-cue.need-cue{visibility:hidden;pointer-events:none}'));
 assert.ok(css.includes('background:var(--v899-prop-icon,none) no-repeat center/contain'));
 assert.ok(app.includes('showDiversaoEnergyNotice()'));
 assert.ok(app.includes("if(type==='play'){openDiversao();return;}"));
 });
