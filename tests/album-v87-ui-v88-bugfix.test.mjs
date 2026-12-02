import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {MOMENTS,createSave,validateSave} from '../web/core.js';

const newMascots=['mini_dragon','axolotl','ghostling','mushroom'];
const read=path=>readFile(resolve(import.meta.dirname,'..',path),'utf8');

test('V87: mascotes novos entram no cenário e seus saves são válidos',()=>{
 const original=createSave(1700000000000);
 assert.ok(validateSave(original),'save antigo permanece válido');
 for(const kind of newMascots){
  assert.ok(MOMENTS.includes(kind),'ID ausente na validação: '+kind);
  const placed={...original,decorations:[{kind,area:'garden',x:50,y:55}]};
  assert.ok(validateSave(placed),'falha ao salvar o mascote: '+kind);
  assert.ok(validateSave(JSON.parse(JSON.stringify(placed))),'falha ao reabrir: '+kind);
 }
 assert.equal(validateSave({...original,decorations:[{kind:'mascote_invalido',area:'garden',x:50,y:55}]}),false);
 const two={...original,decorations:newMascots.slice(0,2).map(kind=>({kind,area:'garden',x:42,y:48}))};
 assert.ok(validateSave(two));
});

test('V88.2: Álbum, Roupinhas e Sapatinhos possuem ícones próprios',async()=>{
 const js=await read('web/ui-v88.js');
 const id=js.indexOf('if(button.id&&BUTTON[button.id])return BUTTON[button.id]');
 const group=js.indexOf("if(button.dataset.actionGroup==='style')");
 assert.ok(id>=0&&group>id,'a categoria Visual não pode substituir os IDs individuais');
 for(const id of ["'album-open':'album'","'outfit-open':'roupinhas'","'shoes-open':'sapatinhos'"])
  assert.ok(js.includes(id));
});

test('V88.2: oito indicadores do painel têm arte e animação de toque',async()=>{
 const js=await read('web/ui-v88.js');
 const css=await read('web/ui-v88.css');
 assert.ok(js.includes('button.dataset.needIndicator'));
 assert.ok(js.includes("#needs-dashboard .need-indicator"));
 assert.ok(js.includes("button.querySelector('.need-symbol')"));
 assert.ok(js.includes('slot.replaceChildren(icon)'));
 assert.match(css,/#needs-dashboard button\.ui-v88-ready\.ui-v88-playing/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test('V88.2: os painéis têm apenas um controle de fechar/voltar',async()=>{
 const js=await read('web/ui-v88.js');
 const css=await read('web/ui-v88.css');
 for(const id of ['area-close','album-close','room-close','activity-close','wardrobe-close','toy-close'])
  assert.ok(js.includes("'"+id+"'"),id);
 assert.ok(js.includes("node.textContent.trim()==='×'"));
 assert.match(css,/font-size:0!important/);
});
