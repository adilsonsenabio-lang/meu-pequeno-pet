// Meu Pequeno Pet — Ícones V88.1 do PR #5.
// Camada visual progressiva: não substitui handlers existentes, saves nem botões.
// Cada clique reproduz seis quadros uma vez (~595ms), então retorna ao idle.
const CARE=Object.freeze({food:'comida',water:'agua',bath:'banho',potty:'banheiro',sleep:'sono',love:'carinho',play:'diversao',injection:'saude'});
// Ícones próprios dos três cômodos, derivados da arte original aprovada.
const ROOM_ICONS=Object.freeze({garden:'jardim',bedroom:'quarto',kitchen:'cozinha'});
const BUTTON=Object.freeze({
 'parents-open':'configuracoes','album-open':'album','outfit-open':'roupinhas',
 'shoes-open':'sapatinhos','area-open':'mapa','activity-open':'diversao',
 'test-grow':'crescimento','decoration-use':'toque',
 'create-back':'voltar','create-next':'voltar','creation-cancel':'voltar','action-back':'voltar',
 'album-close':'voltar','activity-close':'voltar','wardrobe-close':'voltar',
 'room-close':'voltar','area-close':'voltar','toy-close':'voltar'
});
const IDS=new Set(['agua','album','banheiro','banho','carinho','comida','configuracoes',
 'crescimento','diversao','mapa','roupinhas','sapatinhos','saude','sono','toque','voltar',
 'jardim','quarto','cozinha']);
const TIMERS=new WeakMap();
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function iconFor(button){
 if(button.dataset.care)return CARE[button.dataset.care]||null;
 // Os indicadores de necessidades usam data-need-indicator (não data-care).
 if(button.dataset.needIndicator)return CARE[button.dataset.needIndicator]||null;
 // Os IDs de Álbum, Roupinhas e Sapatinhos precedem o agrupamento 'style'.
 if(button.id&&BUTTON[button.id])return BUTTON[button.id];
 // O controle Acenar é criado dinamicamente em renderArea e usa data-object.
 if(button.dataset.object==='wave')return 'toque';
 // Botões do seletor de cômodos usam data-area (não data-action-group).
 if(button.dataset.area)return ROOM_ICONS[button.dataset.area]||null;
 if(button.dataset.actionGroup==='fun')return 'diversao';
 if(button.dataset.actionGroup==='style')return 'roupinhas';
 return null;
}
function decorate(button){
 const isNeed=button.matches?.('#needs-dashboard .need-indicator');
 if(!(button instanceof HTMLButtonElement)&&!isNeed)return;
 const key=iconFor(button);
 if(!key||!IDS.has(key)||button.dataset.uiV88===key)return;
 if(button.dataset.uiV88)return; // não duplicar no mesmo botão
 const icon=document.createElement('span');
 icon.className='ui-v88-icon';
 icon.setAttribute('aria-hidden','true');
 icon.style.setProperty('--v88-idle',`url("./assets/ui-v88/idle_48/${key}.png")`);
 icon.style.setProperty('--v88-click',`url("./assets/ui-v88/clique_48/${key}_clique_6frames.png")`);
 if(isNeed){
  // Mantém a estrutura de nome, barra e expressão do painel.
  const slot=button.querySelector('.need-symbol');
  if(!slot)return;
  slot.replaceChildren(icon);
 }else{
  button.insertBefore(icon,button.firstChild);
  // O texto "×" era mostrado sob o novo ícone de voltar.
  if(['area-close','room-close','album-close','activity-close','wardrobe-close','toy-close'].includes(button.id)){
   for(const node of button.childNodes){
    if(node.nodeType===3&&node.textContent.trim()==='×')node.textContent='';
   }
  }
 }
 button.dataset.uiV88=key;
 button.classList.add('ui-v88-ready');
}
function decorateIn(root){
 if(root.nodeType!==1)return;
 const selector='button, #needs-dashboard .need-indicator';
 if(root.matches?.(selector))decorate(root);
 for(const item of root.querySelectorAll?.(selector)||[])decorate(item);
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
