import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {V89_KEYS,renderV89Menu,stopV89} from '../web/diversao-v89.js';
import {createSave,hatch,canPlay,MIN_ENERGY_TO_PLAY,validateSave} from '../web/core.js';
const src=(p)=>readFile(resolve(import.meta.dirname,'..',p),'utf8');

test('V89 menu shows exactly three interactive games; old game menu stays hidden',()=>{
 assert.deepEqual(V89_KEYS,['bolhas','jardim','festa']);
 const html=renderV89Menu();
 for(const id of V89_KEYS)assert.match(html,new RegExp('data-v89="'+id+'"'));
 assert.equal((html.match(/data-v89="/g)||[]).length,3);
 assert.ok(!html.includes('data-toy='));
 assert.ok(html.includes('id="activity-close"'));
 assert.ok(html.includes('aria-label='));
 stopV89();
});

test('V89 entry permitted at low energy, gameplay still protects 30% threshold',async()=>{
 const app=await src('web/app.js');
 const menu=app.slice(app.indexOf('function openDiversao(){'),app.indexOf('function closeActivityPanel(){'));
 const launch=app.slice(app.indexOf('function launchDiversaoV89('),app.indexOf('async function launchActivity('));
 assert.ok(!menu.includes('if(!canPlay(save))'),'menu must not lock on low energy');
 assert.match(launch,/if\(!canPlay\(save\)\)\{explainLowEnergy\(\)/);
 assert.match(app,/panel\.innerHTML=renderV89Menu\(\)/);
 assert.match(app,/event\.target\.closest\('\[data-v89\]'\)/);
 assert.match(app,/stopV89\(\);\s*stopGaze\(\)/);
 const save=hatch(createSave(1700000000000),1700000000000).save;save.needs.energy=20;
 assert.equal(canPlay(save),false);
 assert.ok(validateSave(save),'legacy save should be valid with 20% energy');
 save.needs.energy=MIN_ENERGY_TO_PLAY;
 assert.equal(canPlay(save),true);
 assert.ok(validateSave(save));
});

test('V89 retains original game assets and same save version',async()=>{
 const html=await src('web/index.html');
 assert.match(html,/diversao-v89\.css\?v=89/);
 assert.match(html,/app\.js\?v=89/);
 const js=await src('web/diversao-v89.js');
 assert.match(js,/AbortController\(\)/);
 assert.match(js,/visibilitychange/);
 assert.match(js,/clearTimeout/);
 assert.match(js,/prefers-reduced-motion|mountV89/);
 for(const id of ['bubbles','flowers','mini_dragon','axolotl','ghostling','mushroom']){
  const png=await readFile(resolve(import.meta.dirname,'../web/assets/album-v87',id+'_4frames.png'));
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),192);
  assert.equal(png.readUInt32BE(20),48);
 }
});

test('V89 has touch-size controls and motion-reduction support',async()=>{
 const css=await src('web/diversao-v89.css');
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/#mini-targets\.v89-active/);
 assert.match(css,/pointer-events:auto/);
 assert.match(css,/min-height:44px/);
 assert.match(css,/min-width:44px/);
});

 test('V89.9 mantém o menu aberto ao tocar jogo com energia baixa e oferece sono',async()=>{
 const app=await src('web/app.js');
 assert.match(app,/if\(!canPlay\(save\)\)\{showDiversaoEnergyNotice\(\);explainLowEnergy\(\);return;\}/);
 assert.ok(app.includes('data-v899-sleep'));
 assert.ok(app.includes("closeActivityPanel();void doCare('sleep');return;"));
 });
