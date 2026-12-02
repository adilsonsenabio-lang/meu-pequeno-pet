// Meu Pequeno Pet — Ícones V88.1 do PR #5.
// Camada visual progressiva: não substitui handlers existentes, saves nem botões.
// Cada clique reproduz seis quadros uma vez (~595ms), então retorna ao idle.
const CARE=Object.freeze({food:'comida',water:'agua',bath:'banho',potty:'banheiro',sleep:'sono',love:'carinho',play:'diversao',injection:'saude'});
const BUTTON=Object.freeze({
 'parents-open':'configuracoes','album-open':'album','outfit-open':'roupinhas',
 'shoes-open':'sapatinhos','area-open':'mapa','activity-open':'diversao',
 'test-grow':'crescimento','decoration-use':'toque',
 'create-back':'voltar','creation-cancel':'voltar','action-back':'voltar',
 'album-close':'voltar','activity-close':'voltar','wardrobe-close':'voltar',
 'room-close':'voltar','area-close':'voltar','toy-close':'voltar'
});
const IDS=new Set(['agua','album','banheiro','banho','carinho','comida','configuracoes',
 'crescimento','diversao','mapa','roupinhas','sapatinhos','saude','sono','toque','voltar']);
const TIMERS=new WeakMap();
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function iconFor(button){
 if(button.dataset.care)return CARE[button.dataset.care]||null;
 if(button.dataset.actionGroup==='fun')return 'diversao';
 if(button.dataset.actionGroup==='style')return 'roupinhas';
 return BUTTON[button.id]||null;
}
function decorate(button){
 if(!(button instanceof HTMLButtonElement))return;
 const key=iconFor(button);
 if(!key||!IDS.has(key)||button.dataset.uiV88===key)return;
 if(button.dataset.uiV88)return; // nunca duplicar ícone no mesmo botão
 const icon=document.createElement('span');
 icon.className='ui-v88-icon';
 icon.setAttribute('aria-hidden','true');
 icon.style.setProperty('--v88-idle',`url("./assets/ui-v88/idle_48/${key}.png")`);
 icon.style.setProperty('--v88-click',`url("./assets/ui-v88/clique_48/${key}_clique_6frames.png")`);
 button.insertBefore(icon,button.firstChild);
 button.dataset.uiV88=key;
 button.classList.add('ui-v88-ready');
}
function decorateIn(root){
 if(root.nodeType!==1)return;
 if(root.matches?.('button'))decorate(root);
 for(const b of root.querySelectorAll?.('button')||[])decorate(b);
}
function start(){
 decorateIn(document.body);
 const observer=new MutationObserver(records=>{
   for(const record of records)for(const node of record.addedNodes)decorateIn(node);
 });
 observer.observe(document.body,{childList:true,subtree:true});
 document.addEventListener('click',event=>{
  const button=event.target.closest?.('button.ui-v88-ready');
  if(!button||button.disabled||reduceMotion.matches)return;
  const old=TIMERS.get(button);if(old)clearTimeout(old);
  button.classList.remove('ui-v88-playing');
  // Reiniciar a animação mesmo em toques repetidos, sem bloquear o click real.
  void button.offsetWidth;
  button.classList.add('ui-v88-playing');
  TIMERS.set(button,setTimeout(()=>{button.classList.remove('ui-v88-playing');TIMERS.delete(button)},605));
 },true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
