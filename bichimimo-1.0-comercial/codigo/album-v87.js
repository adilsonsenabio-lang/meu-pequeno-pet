// Meu Pequeno Pet — Álbum V87 (spritesheets aprovadas no PR #5).
// Mantém todos os IDs antigos de save.decorations[].kind, sem alterar persistência.
export const ALBUM_V87_LABELS=Object.freeze({
  butterfly:'Borboleta', ball:'Coelhinho', bubbles:'Nuvem fofinha',
  kite:'Varinha mágica', drum:'Castelo encantado', car:'Unicórnio',
  rattle:'Fadinha', book:'Lua sonolenta', plush:'Ursinho',
  instrument:'Casinha de passarinho', flowers:'Florzinha', stars:'Estrelinha',
  rainbow:'Arco-íris feliz', snow:'Cristal mágico', gift:'Baú de tesouros',
  mini_dragon:'Dragãozinho', axolotl:'Axolote',
  ghostling:'Fantasminha', mushroom:'Cogumelinho'
});
export const ALBUM_V87_IDS=Object.freeze(Object.keys(ALBUM_V87_LABELS));
export function albumV87Sprite(kind){
  // URL só é construída para IDs pertencentes ao catálogo validado.
  if(!Object.hasOwn(ALBUM_V87_LABELS,kind))return '';
  return `<span class="album-v87-sprite" data-v87-id="${kind}"><img alt="" draggable="false" decoding="async" src="./assets/album-v87/${kind}_4frames.png"></span>`;
}
