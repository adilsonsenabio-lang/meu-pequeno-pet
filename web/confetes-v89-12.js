// V89.12: feedback visual por clique, sem alterar qualquer handler do jogo.
export const CLICK_CONFETTI_FRAMES=12;
export const CLICK_CONFETTI_MS=700;
export const MAX_CLICK_CONFETTI=8;
export function showClickConfetti(layer,x,y){
 if(!layer||!Number.isFinite(x)||!Number.isFinite(y))return;
 while(layer.childElementCount>=MAX_CLICK_CONFETTI)layer.firstElementChild.remove();
 const node=layer.ownerDocument.createElement('span');
 node.className='v8912-click-confetti';
 node.setAttribute('aria-hidden','true');
 node.style.left=x+'px';node.style.top=y+'px';
 layer.append(node);
 const timer=setTimeout(()=>node.remove(),CLICK_CONFETTI_MS+100);
 node.addEventListener('animationend',()=>{clearTimeout(timer);node.remove()},{once:true});
 return node;
}
