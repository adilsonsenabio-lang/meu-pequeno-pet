/* Meu Pequeno Pet - V88 (assets aprovados, integração opcional).
 * Use: import {attachIconClickAnimation} from './icon-click-v88.js';
 * attachIconClickAnimation(button, {idleUrl:'...',sheetUrl:'...'});
 */
export function attachIconClickAnimation(button, {idleUrl,sheetUrl,frames=6,cellSize=96,duration=595}={}) {
  if(!button||!idleUrl||!sheetUrl)throw new Error('Elemento e PNGs de idle/clique são obrigatórios');
  // Hide the old visible icon but preserve its DOM node and any existing click listeners.
  const oldIcons=[...button.children].filter(el=>el.tagName==='SVG'||el.tagName==='IMG');
  const oldDisplays=oldIcons.map(el=>el.style.display);
  oldIcons.forEach(el=>el.style.display='none');
  const span=document.createElement('span'); span.className='mpp-icon-v88';
  const image=document.createElement('img');image.alt='';image.draggable=false;image.src=idleUrl;
  span.append(image);button.prepend(span);
  let timer=0;let disposed=false;
  const onClick=()=>{
    if(disposed)return;
    clearTimeout(timer);span.classList.remove('is-clicked');image.style.animation='none';image.src=idleUrl;
    void span.offsetWidth;image.src=sheetUrl;image.style.animation='';
    span.style.setProperty('--mpp-icon-frames',frames);span.style.setProperty('--mpp-icon-duration',duration+'ms');
    span.classList.add('is-clicked');
    timer=setTimeout(()=>{span.classList.remove('is-clicked');image.src=idleUrl;timer=0},duration+30);
  };
  button.addEventListener('click',onClick);
  return ()=>{disposed=true;clearTimeout(timer);button.removeEventListener('click',onClick);span.remove();oldIcons.forEach((el,i)=>el.style.display=oldDisplays[i])};
}
