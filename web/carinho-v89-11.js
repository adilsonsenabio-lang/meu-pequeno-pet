// Cinco efeitos externos em PNG: não alteram aparência, rig, movimentos ou save.
export const AFFECTION_FX=Object.freeze(['chuva','mao','abraco','beijos','explosao']);
export const AFFECTION_DURATION=2320; // 420+850+650+400 da sequência original.
let bag=[],last=null,current=null;
export function nextAffectionFx(random=Math.random){
 if(!bag.length){
  bag=[...AFFECTION_FX];
  for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
  if(bag[0]===last){[bag[0],bag[1]]=[bag[1],bag[0]];}
 }
 last=bag.shift();return last;
}
export function stopAffectionFx(){if(current){current.remove();current=null;}}
export function startAffectionFx(wrap){
 if(!wrap)return ()=>{};
 stopAffectionFx();
 const key=nextAffectionFx(),node=wrap.ownerDocument.createElement('span');
 node.className='v8911-affection-fx';node.dataset.affectionFx=key;
 node.setAttribute('aria-hidden','true');
 node.style.setProperty('--affection-sheet','url("./assets/carinho-v89-11/'+key+'_12x128.png")');
 node.style.setProperty('--affection-duration',AFFECTION_DURATION+'ms');
 wrap.append(node);current=node;
 return ()=>{node.remove();if(current===node)current=null;};
}
