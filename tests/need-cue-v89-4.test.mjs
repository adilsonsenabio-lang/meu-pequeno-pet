import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=p=>readFile(new URL('../web/'+p,import.meta.url),'utf8');
test('Balao autoral transparente tem idle 96px e spritesheet de 4 frames',async()=>{
 for(const [file,w,h] of [
  ['assets/ui-v89-4/need_cue_idle_96.png',96,96],
  ['assets/ui-v89-4/need_cue_4frames_96.png',384,96]]){
   const b=await readFile(new URL('../web/'+file,import.meta.url));
   assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(b.readUInt32BE(16),w);
   assert.equal(b.readUInt32BE(20),h);
   assert.equal(b[25],6,'PNG RGBA transparente');
 }
});
test('Oito necessidades usam exatamente os icones aprovados V88',async()=>{
 const app=await read('app.js');
 const expected={food:'comida',water:'agua',clean:'banho',potty:'banheiro',energy:'sono',affection:'carinho',fun:'diversao',health:'saude'};
 const start=app.indexOf('const NEED_CUE_ART=');
 const end=app.indexOf('const NEED_CUE_LABEL=',start);
 assert.ok(start>0&&end>start);
 const mapping=app.slice(start,end);
 for(const [k,v] of Object.entries(expected)){
  assert.ok(mapping.includes(k+":'"+v+"'"),k+' must use '+v);
  const b=await readFile(new URL('../web/assets/ui-v88/idle_48/'+v+'.png',import.meta.url));
  assert.equal(b.readUInt32BE(16),48);
  assert.equal(b.readUInt32BE(20),48);
 }
 assert.match(app,/cue\.innerHTML='<span class="need-cue-bubble"/);
 assert.match(app,/cue\.hidden=!low/);
 assert.match(app,/cue\.dataset\.cueNeed=need/);
 assert.match(app,/cue\.setAttribute\('aria-label'/);
 assert.match(app,/\$\('#need-cue'\)\.addEventListener\('click'/);
 assert.ok(!app.includes("$('#need-cue').innerHTML=item("),'SVG legado não deve retornar');
});
test('Remake isolado preserva DOM, id, cache, movimento reduzido, clique',async()=>{
 const html=await read('index.html');
 const css=await read('need-cue-v89-4.css');
 assert.equal((html.match(/id="need-cue"/g)||[]).length,1);
 assert.ok(html.includes('need-cue-v89-4.css?v=89.4'));
 assert.ok(html.includes('app.js?v=89.4'));
 assert.ok(!html.includes('<use href="#i-food"/></svg></button>'));
 assert.ok(css.includes('#need-cue.need-cue'));
 assert.ok(css.includes('need_cue_4frames_96.png'));
 assert.ok(css.includes('need_cue_idle_96.png'));
 assert.ok(css.includes('background-size:400% 100%'));
 assert.ok(css.includes('prefers-reduced-motion:reduce'));
 assert.ok(css.includes('pointer-events:auto'));
 assert.ok(css.includes('.paused #need-cue'));
});
