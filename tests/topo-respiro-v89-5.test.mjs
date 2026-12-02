import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=(p)=>readFile(new URL('../web/'+p,import.meta.url),'utf8');

test('Cabeçalho tem um único mapa ao lado de Configurações, sem alterar controles',async()=>{
 const html=await read('index.html'),app=await read('app.js');
 assert.equal((html.match(/id="header-map-slot"/g)||[]).length,1);
 assert.equal((html.match(/id="parents-open"/g)||[]).length,1);
 assert.ok(html.includes('<div class="header-actions">'));
 assert.ok(html.includes('id="header-map-slot" class="header-map-slot" hidden'));
 assert.ok(app.includes("$('#header-map-slot').append($('#area-open'));"));
 assert.ok(app.includes("$('#play-screen .area-bar')?.remove();"));
 assert.ok(app.includes("$('#header-map-slot').hidden=!save||creatingNew;"));
 assert.ok(app.includes("$('#area-open').addEventListener('click'"));
 assert.ok(app.includes("$('#area-map').addEventListener('click'"));
});

test('Respiro não altera fases, saves nem o menu Visual V89.4',async()=>{
 const html=await read('index.html'),app=await read('app.js'),css=await read('topo-respiro-v89-5.css');
 assert.ok(html.includes('topo-respiro-v89-5.css?v=89.5'));
 assert.ok(html.includes('app.js?v=89.5'));
 assert.ok(html.includes('id="phase-line"'));
 assert.ok(html.includes('id="growth-dots"'));
 assert.ok(app.includes("grid.dataset.actionView=actionGroup||'';"));
 assert.ok(css.includes('#play-screen #needs-dashboard.needs-dashboard'));
 assert.ok(css.includes('margin-top:18px!important'));
 assert.ok(css.includes('margin-top:16px!important'));
 assert.ok(css.includes('#header-map-slot[hidden]'));
 assert.ok(css.includes('@media(max-width:350px)'));
});
