import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {NEW_ALBUM_MASCOTS,albumExtraArt} from '../web/album-extra-v85.js';
import {ALBUM_LABELS,albumSprite} from '../web/album-v73.js';

const read=(file)=>readFile(new URL('../web/'+file,import.meta.url),'utf8');
const original=['ball','bubbles','kite','drum','car','rattle','book','plush','instrument','flowers','stars','rainbow','snow','gift'];

test('Álbum V85 preserva os 14 IDs antigos e a borboleta',async()=>{
  assert.deepEqual(Object.keys(ALBUM_LABELS),original);
  for(const id of original)assert.match(albumSprite(id),/album-v73-sprite/);
  const app=await read('app.js');
  for(const id of original)assert.ok(app.includes("'"+id+"'"),id);
  assert.match(app,/const ALBUM_OBJECTS=\['butterfly'/);
});

test('Quatro mascotes inéditos e três objetos redesenhados são SVGs completos',()=>{
  const ids=Object.keys(NEW_ALBUM_MASCOTS);
  assert.deepEqual(ids,['mini_dragon','axolotl','ghostling','mushroom']);
  assert.equal(new Set(Object.values(NEW_ALBUM_MASCOTS)).size,4);
  for(const id of [...ids,'drum','instrument','gift']){
    const art=albumExtraArt(id);
    assert.match(art,/v85-art/);
    assert.match(art,/<svg viewBox="0 0 64 64"/);
    assert.match(art,/<\/svg><\/span>$/);
    assert.doesNotMatch(art,/undefined|NaN|javascript:/);
  }
  assert.equal(albumExtraArt('desconhecido'),'');
});

test('Novos mascotes aparecem no Álbum e podem ser usados como decorações',async()=>{
  const app=await read('app.js');
  assert.match(app,/Object\.keys\(NEW_ALBUM_MASCOTS\)/);
  for(const id of Object.keys(NEW_ALBUM_MASCOTS))assert.ok(app.includes("'"+id+"'"),id);
  assert.match(app,/return albumExtraArt\(kind\)\|\|albumSprite\(kind\)/);
  assert.match(app,/data-album-moment/);
  assert.match(app,/placeDecoration\(kind/);
  assert.match(app,/const available=ALBUM_OBJECTS\.includes\(kind\)/);
});

test('Estilos do Álbum V85 respeitam o modo sem animação e telas pequenas',async()=>{
  const [css,html]=await Promise.all([read('album-v85.css'),read('index.html')]);
  assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
  assert.match(css,/@media\(max-width:350px\)/);
  assert.match(css,/#album-grid \.album-card \.album-name/);
  assert.match(html,/album-v85\.css\?v=85/);
});
