import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createSave,hatch,beginSleep,restSleep,endSleep,validateSave} from '../web/core.js';

test('sono recupera energia 20% mais rápido: 1,30 -> 1,56 por segundo',()=>{
 const now=1700000000000;
 const baby=hatch(createSave(now),now).save;
 const low={...baby,needs:{...baby.needs,energy:20}};
 const asleep=beginSleep(low,now);
 assert.equal(asleep.sleeping,true);
 const second=restSleep(asleep,1000,now+1000);
 assert.ok(Math.abs(second.needs.energy-21.56)<1e-8);
 assert.ok(Math.abs((second.needs.energy-20)/1.3-1.2)<1e-8);
 const five=restSleep(asleep,5000,now+5000);
 assert.ok(Math.abs(five.needs.energy-27.8)<1e-8);
 assert.equal(restSleep(asleep,5001,now+5001),asleep,'intervalos longos continuam bloqueados');
 assert.equal(restSleep(low,1000,now+1000),low,'pet acordado não recupera dormindo');
 assert.equal(endSleep(second,now+1000).sleeping,false);
 assert.ok(validateSave(five),'save continua compatível');
});
test('limite de 100 e decaimento permanecem inalterados',async()=>{
 const now=1700000000000;
 const s={...hatch(createSave(now),now).save,needs:{...createSave(now).needs,energy:99.5}};
 const asleep=beginSleep(s,now);
 assert.equal(restSleep(asleep,5000,now+5000).needs.energy,100);
 const src=await readFile(new URL('../web/core.js',import.meta.url),'utf8');
 assert.ok(src.includes('(deltaMs/1000)*1.56'));
 assert.ok(src.includes('export const NEED_DECAY_PER_SECOND='));
});
test('a Diversão preserva o mesmo módulo, controles e menu',async()=>{
 const app=await readFile(new URL('../web/app.js',import.meta.url),'utf8');
 const html=await readFile(new URL('../web/index.html',import.meta.url),'utf8');
 const css=await readFile(new URL('../web/ui-v89-6.css',import.meta.url),'utf8');
 assert.ok(app.includes("from './diversao-v89.js?v=89.6'"));
 assert.ok(html.includes('diversao-v89.css?v=89'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-toolbar'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-actions'));
 assert.ok(css.includes('#mini-targets.v89-active .v89-hint'));
 assert.ok(html.includes('ui-v89-6.css?v=89.9'));
 assert.ok(html.includes('app.js?v=89.13'));
});
