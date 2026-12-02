import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {AFFECTION_FX,AFFECTION_DURATION,nextAffectionFx,startAffectionFx,stopAffectionFx} from '../web/carinho-v89-11.js';
test('cinco efeitos sem repetição consecutiva, todos aparecem em cada grupo',()=>{
 let prev=null;for(let n=0;n<5;n++){let set=new Set();for(let i=0;i<5;i++){const x=nextAffectionFx(()=>.42);assert.notEqual(x,prev);set.add(x);prev=x;}assert.deepEqual([...set].sort(),[...AFFECTION_FX].sort());}
});
test('spritesheets RGBA 1536x128: cinco PNG independentes',async()=>{
 for(const k of AFFECTION_FX){let b=await readFile(new URL('../web/assets/carinho-v89-11/'+k+'_12x128.png',import.meta.url));assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),1536);assert.equal(b.readUInt32BE(20),128);assert.equal(b[25],6);assert.ok(b.length<30000);}
});
test('a sequência original e as regras do pet permanecem intactas',async()=>{
 const app=await readFile(new URL('../web/app.js',import.meta.url),'utf8'),css=await readFile(new URL('../web/carinho-v89-11.css',import.meta.url),'utf8');
 assert.ok(app.includes("love:[['love-look',420],['love-lean',850],['love-blink',650],['love-return',400]]"));
 assert.equal(AFFECTION_DURATION,2320);assert.ok(app.includes("const removeAffectionFx=type==='love'?startAffectionFx($('#pet-wrap')):null;"));
 assert.ok(app.includes('finally{removeAffectionFx?.();}'));assert.ok(app.includes('stopAffectionFx();'));
 assert.match(css,/pointer-events:none/);assert.match(css,/steps\(11,end\)/);assert.match(css,/prefers-reduced-motion/);
});
test('camada antiga não remove uma sessão mais recente',()=>{
 const children=new Set();const wrap={ownerDocument:{createElement(){return {dataset:{},setAttribute(){},style:{setProperty(){}},remove(){children.delete(this)}}}},append(n){children.add(n)}};
 let a=startAffectionFx(wrap),b=startAffectionFx(wrap);assert.equal(children.size,1);a();assert.equal(children.size,1);b();assert.equal(children.size,0);stopAffectionFx();
});
