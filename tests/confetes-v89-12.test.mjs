import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {CLICK_CONFETTI_FRAMES,CLICK_CONFETTI_MS,MAX_CLICK_CONFETTI,showClickConfetti} from '../web/confetes-v89-12.js';
const read=p=>readFile(new URL('../web/'+p,import.meta.url),'utf8');
test('PNG independente de clique: 12 quadros, RGBA 128px',async()=>{
 const b=await readFile(new URL('../web/assets/confetes-v89-12/click_12x128.png',import.meta.url));
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),1536);assert.equal(b.readUInt32BE(20),128);assert.equal(b[25],6);assert.ok(b.length<50000);assert.equal(CLICK_CONFETTI_FRAMES,12);assert.equal(CLICK_CONFETTI_MS,700);
});
test('somente clique global trocado; ritual do ovo e Carinho preservados',async()=>{
 const app=await read('app.js'),css=await read('confetes-v89-12.css'),html=await read('index.html');
 assert.ok(app.includes("showClickConfetti($('#screen-tap-sparks'),event.clientX,event.clientY)"));
 assert.ok(!app.includes("sparkBurst($('#screen-tap-sparks')"));
 assert.ok(app.includes('sparkBurst(sparkLayer,origin,true)'));
 assert.ok(app.includes("startAffectionFx($('#pet-wrap'))"));
 assert.ok(css.includes('pointer-events:none'));assert.ok(css.includes('700ms steps(12,end) 1 both'));assert.ok(css.includes('prefers-reduced-motion'));
 assert.ok(html.includes('<div id="screen-tap-sparks" aria-hidden="true"></div>'));
});
test('limite de partículas simultâneas, coordenadas e limpeza',async()=>{
 const nodes=[];const layer={get childElementCount(){return nodes.length},get firstElementChild(){return nodes[0]},ownerDocument:{createElement(){return {style:{},setAttribute(){},addEventListener(_,fn){this.end=fn},remove(){let i=nodes.indexOf(this);if(i>=0)nodes.splice(i,1)}}}},append(n){nodes.push(n)}};
 for(let i=0;i<30;i++)showClickConfetti(layer,i,10);
 assert.equal(nodes.length,MAX_CLICK_CONFETTI);assert.equal(nodes.at(-1).style.left,'29px');
 for(const n of [...nodes])n.end();assert.equal(nodes.length,0);
 assert.equal(showClickConfetti(layer,NaN,0),undefined);
});
