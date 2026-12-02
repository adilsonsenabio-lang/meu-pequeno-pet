import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {ALBUM_V87_LABELS,ALBUM_V87_IDS,albumV87Sprite} from '../web/album-v87.js';

const ROOT=resolve(import.meta.dirname,'..');
const read=name=>readFile(join(ROOT,name),'utf8');
const LEGACY=['butterfly','ball','bubbles','kite','drum','car','rattle','book','plush',
 'instrument','flowers','stars','rainbow','snow','gift'];
const NEW=['mini_dragon','axolotl','ghostling','mushroom'];
const UI=['agua','album','banheiro','banho','carinho','comida','configuracoes','crescimento',
 'diversao','mapa','roupinhas','sapatinhos','saude','sono','toque','voltar'];
const PNG_HEADER='89504e470d0a1a0a';
const checkPNG=async(path,width,height)=>{
 const png=await readFile(join(ROOT,path));
 assert.equal(png.subarray(0,8).toString('hex'),PNG_HEADER,path);
 assert.equal(png.readUInt32BE(16),width,path+' width');
 assert.equal(png.readUInt32BE(20),height,path+' height');
 assert.equal(png[25],6,path+' RGBA');
 return png.length;
};
test('V87: todos 15 IDs antigos e quatro novos preservados no Álbum',async()=>{
 assert.equal(ALBUM_V87_IDS.length,19);
 for(const id of [...LEGACY,...NEW]){
  assert.ok(ALBUM_V87_IDS.includes(id),id);
  assert.ok(ALBUM_V87_LABELS[id],id);
  assert.match(albumV87Sprite(id),new RegExp('album-v87/'+id+'_4frames\\.png'));
 }
 assert.equal(albumV87Sprite('id_invalido'),'');
 const app=await read('web/app.js');
 assert.match(app,/const ALBUM_OBJECTS=\[/);
 for(const id of [...LEGACY,...NEW])assert.match(app,new RegExp("'"+id+"'"));
 assert.match(app,/return albumV87Sprite\(kind\)\|\|TOY_ART/);
 assert.match(app,/data-album-moment/);
 assert.match(app,/function placeDecoration/);
 assert.match(app,/save\.decorations/);
});
test('V87: 19 spritesheets PNG 192×48 RGBA, frames 48×48',async()=>{
 const dir=join(ROOT,'web/assets/album-v87');
 const sheets=(await readdir(dir)).filter(x=>x.endsWith('.png'));
 assert.equal(sheets.length,19);
 for(const id of ALBUM_V87_IDS)await checkPNG('web/assets/album-v87/'+id+'_4frames.png',192,48);
});
test('V88.1: 16 ícones idle e 16 folhas click RGBA',async()=>{
 const idle=await readdir(join(ROOT,'web/assets/ui-v88/idle_48'));
 const click=await readdir(join(ROOT,'web/assets/ui-v88/clique_48'));
 assert.equal(idle.filter(x=>x.endsWith('.png')).length,16);
 assert.equal(click.filter(x=>x.endsWith('.png')).length,16);
 for(const id of UI){
  await checkPNG('web/assets/ui-v88/idle_48/'+id+'.png',48,48);
  await checkPNG('web/assets/ui-v88/clique_48/'+id+'_clique_6frames.png',288,48);
 }
});
test('V88.1: clique preserva handlers do jogo e volta ao idle',async()=>{
 const js=await read('web/ui-v88.js');
 assert.match(js,/document\.addEventListener\('click'/);
 assert.match(js,/ui-v88-playing/);
 assert.match(js,/setTimeout\(/);
 assert.match(js,/classList\.remove\('ui-v88-playing'\)/);
 assert.ok(!js.includes('stopPropagation('));
 assert.ok(!js.includes('preventDefault('));
 assert.ok(!js.includes('localStorage.'));
 const css=await read('web/ui-v88.css');
 assert.match(css,/595ms/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
test('V87/V88.1: CSS, módulos e URLs carregados pelo jogo sem romper PWA',async()=>{
 const html=await read('web/index.html');
 for(const name of ['album-v87.css','ui-v88.css','ui-v88.js','app.js'])
  assert.ok(html.includes('./'+name),name);
 const style=await read('web/album-v87.css');
 assert.match(style,/prefers-reduced-motion:reduce/);
 assert.match(style,/\.album-drag-ghost/);
 const storage=await read('web/storage.js');
 assert.match(storage,/SAVE_KEY/);
 assert.ok(!html.includes('http://')&&!html.includes('https://unpkg.com/'));
});
