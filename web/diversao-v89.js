// Diversão V89: jogos táteis isolados. PR #13 (Work) originou os conceitos e a arte.
// Nenhum estado de brincadeira é persistido; saves legados não são modificados aqui.
const GAMES=Object.freeze([
 {id:'bolhas',name:'Bolhas Encantadas',sprite:'bubbles',hint:'Toque nas bolhas'},
 {id:'jardim',name:'Jardim das Surpresas',sprite:'flowers',hint:'Plante e regue'},
 {id:'festa',name:'Festa dos Amiguinhos',sprite:'mini_dragon',hint:'Chame os amigos'}
]);
const FRIENDS=[['mini_dragon','Dragãozinho'],['axolotl','Axolote'],['ghostling','Fantasminha'],['mushroom','Cogumelinho']];
const POS=[[18,26],[46,17],[77,28],[27,57],[76,60]];
const EMOJI=['🌼','🍄','🌳'];
let session=null;
const atlas=(id)=>'./assets/album-v87/'+id+'_4frames.png';
const sticker=(id)=>'<span class="v89-sticker" aria-hidden="true" style="background-image:url('+atlas(id)+')"></span>';
export const V89_KEYS=GAMES.map(x=>x.id);
export function renderV89Menu(){
 return '<button id="activity-close" class="extra-close" type="button" aria-label="Voltar">×</button>'+
  '<div class="v89-menu-heading">✨ Diversão com o pet</div>'+
  '<div class="v89-menu">'+GAMES.map(g=>'<button type="button" class="v89-choice" data-v89="'+g.id+'" aria-label="'+g.name+'">'+sticker(g.sprite)+'<span><strong>'+g.name+'</strong><small>'+g.hint+'</small></span><span aria-hidden="true">›</span></button>').join('')+'</div>';
}
function clearSession(){
 if(!session)return;
 const s=session;session=null;
 s.controller.abort();
 for(const t of s.timers)clearTimeout(t);
 s.host.classList.remove('v89-active');
 s.host.innerHTML='';
 s.host.hidden=true;
}
export function stopV89(){clearSession();}
export function mountV89({key,host,isActive,react,finish,exit}){
 if(!V89_KEYS.includes(key)||!host)throw Error('Diversão V89 inválida: '+key);
 clearSession();
 const controller=new AbortController();
 const s={key,host,controller,timers:new Set(),state:{used:new Set(),seed:0,pots:[null,null,null],invited:new Set()}};
 session=s;host.hidden=false;host.classList.add('v89-active');
 const alive=()=>session===s&&isActive()&&!document.hidden;
 const later=(fn,ms)=>{const t=setTimeout(()=>{s.timers.delete(t);if(alive())fn();},ms);s.timers.add(t);};
 const title=GAMES.find(x=>x.id===key).name;
 host.innerHTML='<div class="v89-overlay">'+
  '<div class="v89-toolbar"><span>'+title+'</span><button data-v89-exit type="button" aria-label="Voltar aos cuidados" title="Voltar">←</button></div>'+
  '<div class="v89-field" aria-label="'+title+'"></div>'+
  '<div class="v89-bottom"><span class="v89-hint" role="status" aria-live="polite"></span><div class="v89-actions"></div></div>'+
  '</div>';
 const field=()=>host.querySelector('.v89-field');
 const actions=()=>host.querySelector('.v89-actions');
 const hint=(value)=>{const el=host.querySelector('.v89-hint');if(el)el.textContent=value;};
 const popEffect=(x,y,emoji='✦')=>{
  if(!alive())return;
  const elt=document.createElement('span');elt.className='v89-confetti';elt.textContent=emoji;
  elt.style.left=x+'%';elt.style.top=y+'%';field().append(elt);
  later(()=>elt.remove(),720);
 };
 const emotion=(name,x,y,emoji)=>{
  if(!alive())return;
  react(name);
  popEffect(x,y,emoji);
 };
 function renderBubbles(){
  const used=s.state.used;
  field().innerHTML=POS.map(([x,y],i)=>used.has(i)?'<span class="v89-bubble-gone" style="--x:'+x+'%;--y:'+y+'%">✦</span>':
   '<button class="v89-bubble" type="button" data-v89-pop="'+i+'" style="--x:'+x+'%;--y:'+y+'%" aria-label="Estourar bolha '+(i+1)+'">'+['✦','♡','✿','◇','★'][i]+'</button>').join('');
  hint(used.size===POS.length?'Que lindo! Vamos de novo?':'Toque nas bolhas coloridas');
  actions().innerHTML='<button type="button" data-v89-again title="Mais bolhas" aria-label="Mais bolhas">↻</button><button type="button" data-v89-done title="Terminar brincadeira" aria-label="Terminar brincadeira">✓</button>';
 }
 function renderGarden(){
  const pots=s.state.pots;
  field().innerHTML='<div class="v89-pots">'+pots.map((p,i)=>{
   const icon=!p?'🪴':p.stage===1?'🌱':EMOJI[p.seed];
   const desc=!p?'Plantar no vaso '+(i+1):p.stage===1?'Regar o vaso '+(i+1):'Replantar o vaso '+(i+1);
   return '<button class="v89-pot '+(p&&p.stage===2?'v89-grown':'')+'" type="button" data-v89-pot="'+i+'" aria-label="'+desc+'"><span>'+icon+'</span><small>'+(p?(p.stage===1?'💧':'✨'):'＋')+'</small></button>';
  }).join('')+'</div>';
  actions().innerHTML=EMOJI.map((e,i)=>'<button type="button" data-v89-seed="'+i+'" aria-label="Escolher '+['flor','cogumelo','árvore'][i]+'" aria-pressed="'+(s.state.seed===i)+'">'+e+'</button>').join('')+'<button type="button" data-v89-done title="Terminar brincadeira" aria-label="Terminar brincadeira">✓</button>';
  hint('Escolha uma semente e toque no vaso');
 }
 function renderParty(){
  field().innerHTML='<div class="v89-friends">'+FRIENDS.map(([id,name],i)=>
   '<button class="v89-friend '+(s.state.invited.has(id)?'v89-invited':'')+'" data-v89-friend="'+id+'" type="button" aria-pressed="'+s.state.invited.has(id)+'" aria-label="Convidar '+name+'">'+sticker(id)+'<small>'+(s.state.invited.has(id)?'♥':'＋')+'</small></button>').join('')+'</div>';
  actions().innerHTML='<button type="button" data-v89-party title="Festa" aria-label="Festa dos amiguinhos">🎉</button><button type="button" data-v89-done title="Terminar brincadeira" aria-label="Terminar brincadeira">✓</button>';
  hint('Toque nos amiguinhos para brincar');
 }
 const render=()=>{if(key==='bolhas')renderBubbles();else if(key==='jardim')renderGarden();else renderParty();};
 const click=event=>{
  const button=event.target.closest('button');if(!button||!host.contains(button)||!alive())return;
  if(button.hasAttribute('data-v89-exit')){clearSession();exit();return;}
  if(button.hasAttribute('data-v89-done')){clearSession();finish();return;}
  if(button.hasAttribute('data-v89-again')&&key==='bolhas'){
   s.state.used.clear();render();emotion('play',45,34,'♡');return;
  }
  if(button.hasAttribute('data-v89-pop')&&key==='bolhas'){
   const i=Number(button.dataset.v89Pop);
   if(s.state.used.has(i))return;
   s.state.used.add(i);render();emotion('play',...POS[i],['✦','♡','✿','◇','★'][i]);return;
  }
  if(button.hasAttribute('data-v89-seed')&&key==='jardim'){
   s.state.seed=Number(button.dataset.v89Seed);render();return;
  }
  if(button.hasAttribute('data-v89-pot')&&key==='jardim'){
   const i=Number(button.dataset.v89Pot),pot=s.state.pots[i];
   s.state.pots[i]=!pot?{seed:s.state.seed,stage:1}:pot.stage===1?{seed:pot.seed,stage:2}:null;
   render();emotion('play',25+i*25,59,'✿');return;
  }
  if(button.hasAttribute('data-v89-friend')&&key==='festa'){
   const id=button.dataset.v89Friend;
   if(s.state.invited.has(id))s.state.invited.delete(id);else s.state.invited.add(id);
   render();emotion('wave',45,32,'♥');return;
  }
  if(button.hasAttribute('data-v89-party')&&key==='festa'){
   if(!s.state.invited.size){hint('Escolha um amiguinho primeiro');return;}
   emotion('play',49,34,'🎉');
   host.classList.remove('v89-celebrate');void host.offsetWidth;host.classList.add('v89-celebrate');
   later(()=>host.classList.remove('v89-celebrate'),820);
   hint('Viva! Festa dos amiguinhos!');return;
  }
 };
 host.addEventListener('click',click,{signal:controller.signal});
 document.addEventListener('visibilitychange',()=>{
  if(session===s)host.classList.toggle('v89-paused',document.hidden);
 },{signal:controller.signal});
 render();
 return stopV89;
}
