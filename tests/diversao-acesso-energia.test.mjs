import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {runInNewContext} from 'node:vm';
import {createSave,canPlay,MIN_ENERGY_TO_PLAY} from '../web/core.js';

const app=await readFile(resolve(import.meta.dirname,'../web/app.js'),'utf8');
const start=app.indexOf('function updatePlayAvailability(){');
const end=app.indexOf('function syncNeedButtons(){',start);
assert.ok(start>=0&&end>start,'não encontrou o controlador real de Diversão');
const updateFn=app.slice(start,end);

function updateWith({energy,status='ready',phase='baby',sleeping=false}){
 const save={...createSave(1700000000000),phase,sleeping};
 save.needs={...save.needs,energy};
 function button(){return {disabled:null,attrs:{},setAttribute(k,v){this.attrs[k]=v},title:''};}
 const group=button(),activity=button(),legacy=button();
 const indicator={attrs:{},title:'',classList:{values:new Map(),toggle(k,v){this.values.set(k,v)}},setAttribute(k,v){this.attrs[k]=v}};
 const document={
  querySelectorAll(selector){
   assert.equal(selector,'[data-action-group="fun"],#activity-open');
   return [group,activity];
  },
  querySelector(selector){
   if(selector==='[data-need-indicator="play"]')return indicator;
   if(selector==='#care-grid [data-care="play"]')return legacy;
   assert.fail('seletor inesperado '+selector);
  }
 };
 runInNewContext(updateFn+'\nupdatePlayAvailability();',{status,save,canPlay,MIN_ENERGY_TO_PLAY,document});
 return {save,group,activity,legacy,indicator};
}

test('Diversão continua acessível quando o pet está acordado e com menos de 30% de energia',()=>{
 const ui=updateWith({energy:20});
 assert.equal(canPlay(ui.save),false,'mecânica de 30% deve ser preservada');
 for(const button of [ui.group,ui.activity,ui.legacy])
  assert.equal(button.disabled,false,'a entrada da diversão deve responder ao toque');
 assert.equal(ui.group.attrs['aria-disabled'],'false');
 assert.match(ui.group.title,/30%/);
 assert.equal(ui.indicator.classList.values.get('is-unavailable'),true,'indicador ainda deve sinalizar energia insuficiente');
 assert.match(app,/if\(!canPlay\(save\)\)\{showDiversaoEnergyNotice\(\);explainLowEnergy\(\);return;\}/);
});

test('Diversão continua disponível após recuperar energia e não altera o limite para jogar',()=>{
 const ui=updateWith({energy:60});
 assert.equal(canPlay(ui.save),true);
 assert.equal(ui.group.disabled,false);
 assert.equal(ui.indicator.classList.values.get('is-unavailable'),false);
});

test('Diversão permanece bloqueada durante sono, ovo e ações em andamento',()=>{
 for(const options of [
  {energy:80,status:'sleeping',sleeping:true},
  {energy:80,status:'ready',phase:'egg'},
  {energy:80,status:'moving'}
 ]){
  const ui=updateWith(options);
  assert.equal(ui.group.disabled,true,JSON.stringify(options));
  assert.equal(ui.activity.disabled,true);
  assert.equal(ui.group.attrs['aria-disabled'],'true');
 }
});
