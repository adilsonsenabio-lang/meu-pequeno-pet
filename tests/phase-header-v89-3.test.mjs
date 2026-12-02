import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=p=>readFile(new URL('../web/'+p,import.meta.url),'utf8');
test('Fase e crescimento mudam para o cabeçalho; sem barra após o mundo',async()=>{
 const html=await read('index.html');
 const start=html.indexOf('<header class="game-header">');
 const end=html.indexOf('</header>',start);
 const head=html.slice(start,end);
 assert.equal((html.match(/id="phase-line"/g)||[]).length,1);
 assert.equal((html.match(/id="phase-name"/g)||[]).length,1);
 assert.equal((html.match(/id="growth-dots"/g)||[]).length,1);
 assert.ok(head.includes('id="phase-line" class="phase-line" hidden'));
 assert.ok(head.includes('id="growth-dots"'));
 const play=html.slice(html.indexOf('<section id="play-screen"'),html.indexOf('id="care-grid"'));
 assert.ok(!play.includes('<div class="phase-line">'),'faixa de fase não deve ficar entre cenário e necessidades');
 assert.ok(html.includes('./phase-header-v89-3.css?v=89.3'));
});
test('Fase aparece no jogo e esconde durante criação sem mudar lógica de evolução',async()=>{
 const app=await read('app.js');
 assert.ok(app.includes("$('#phase-line').hidden=!save||creatingNew;"));
 assert.ok(app.includes("$('#phase-name').textContent=save.name?"));
 assert.ok(app.includes("$('#growth-dots').innerHTML=growthCharm(save.phase);"));
 const css=await read('phase-header-v89-3.css');
 assert.ok(css.includes('.game-header #phase-line.phase-line'));
 assert.ok(css.includes('.game-header #phase-line[hidden]{display:none!important}'));
 assert.ok(css.includes('.game-header #growth-dots .growth-charm'));
});
