const $ = id => document.getElementById(id);
const stage = $('stage'), field = $('field'), actions = $('actions'), pet = $('pet');
const labels = {inicio:'Diversão',bolhas:'Bolhas Encantadas',jardim:'Jardim das Surpresas',festa:'Festa dos Amiguinhos',visual:'Espelho do pet'};
const names = ['Dragãozinho','Axolote','Fantasminha','Cogumelinho'];
const friends = ['mini_dragon','axolotl','ghostling','mushroom'];
const seeds = ['🌼','🍄','🌳'];
let page = 'inicio', look = 0, seed = 0, pots = [], invited = [], lap = 0, sound = false;
const note = new Audio('../../web/assets_audios/brincar01.mp3');
note.volume = .22;
function sticker(kind){
  return '<span aria-hidden="true" class="sticker" style="background-image:url(../../web/assets/album-v87/'+kind+'_4frames.png)"></span>';
}
function button(parent,label,html,fn,cls){
  const b = document.createElement('button');
  b.type='button'; b.className=cls || ''; b.setAttribute('aria-label',label); b.innerHTML=html;
  b.onclick=fn; parent.append(b); return b;
}
function place(b,x,y){b.classList.add('at');b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');return b;}
function react(x,y,mark,label){
  $('announce').textContent=label; pet.classList.remove('happy'); void pet.offsetWidth; pet.classList.add('happy');
  pet.querySelectorAll('.pixel-pupil').forEach(p=>p.style.transform='translate('+Math.sign(x-50)*2+'px,'+Math.sign(y-50)+'px)');
  field.querySelectorAll('.spark,.symbol').forEach(s=>s.remove());
  for(const [dx,dy] of [[-24,-15],[0,-32],[22,-13]]){
    const s=document.createElement('span');s.className='spark';s.setAttribute('aria-hidden','true');s.textContent=mark;
    Object.assign(s.style,{left:x+'%',top:y+'%'});s.style.setProperty('--dx',dx+'px');s.style.setProperty('--dy',dy+'px');
    s.onanimationend=()=>s.remove();field.append(s);
  }
  if(sound&&!document.hidden){note.currentTime=0;note.play().catch(()=>{});}
}
function paintPet(){
  pet.innerHTML=originalPet; pet.className=['','polish','alive'][look];
  if(look===1){
    const g=pet.querySelector('.atelier-markings');
    g.innerHTML='<path fill="#e58b98" d="M68 99h7v3h-7z M126 99h7v3h-7z"/><path fill="#ffe6df" d="M72 97h3v2h-3z M128 97h3v2h-3z M80 68h12v2H80z"/>';
  }
}
function openPage(next){
  page=next;stage.className=next;$('title').textContent=labels[next];$('back').hidden=next==='inicio';
  actions.replaceChildren();field.replaceChildren();paintPet();$('announce').textContent='';
  if(next==='inicio'){
    for(const [key,art] of [['bolhas','bubbles'],['jardim','flowers'],['festa','mini_dragon']])
      button(actions,labels[key],(key==='bolhas'?'<span class="bubble-sign" aria-hidden="true"><i></i><i></i><i></i></span>':sticker(art))+labels[key],()=>openPage(key),'door');
    button(actions,'Comparar aparências do pet','✧ Espelho do pet',()=>openPage('visual'),'look');
  } else if(next==='bolhas'){makeBubbles();}
  else if(next==='jardim'){seed=0;pots=[0,1,2].map(()=>({step:0,type:0}));garden();}
  else if(next==='festa'){invited=[false,false,false,false];party();}
  else {
    ['Original','A · Doce','B · Vivo'].forEach((n,i)=>{
      const b=button(actions,n,n,()=>{look=i;paintPet();actions.querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i));react(50,65,'✧',n);},'choice');
      b.setAttribute('aria-pressed',i===look);
    });
  }
  if(next!=='inicio')$('back').focus({preventScroll:true});
}
function makeBubbles(){
  actions.replaceChildren();field.replaceChildren();
  const points=[[20,23],[49,14],[79,27],[16,57],[83,62]];
  points.forEach(([x,y],i)=>{
    const mark=['✧','♡','✦','♢','✿'][(i+lap)%5];
    const b=place(button(field,'Estourar bolha '+(i+1),mark,()=>{
      b.remove();react(x,y,mark,'Bolha estourou');
      if(!field.querySelector('.bubble')){
        lap++;button(actions,'Mais bolhas','🫧 Mais bolhas',makeBubbles,'choice').focus({preventScroll:true});
      }
    },'bubble'),x,y); b.style.setProperty('--delay',(-i*.4)+'s');
  });
}
function garden(){
  actions.replaceChildren();field.replaceChildren();
  pots.forEach((p,i)=>{
    const icons=['🪴','🌱',seeds[p.type]], x=[17,50,83][i];
    const hint=['Plantar','Regar','Replantar'][p.step]+' no vaso '+(i+1);
    const b=place(button(field,hint,icons[p.step],()=>{
      if(p.step===0)p.type=seed;
      p.step=(p.step+1)%3;garden();field.querySelectorAll('.pot')[i].focus({preventScroll:true});
      react(x,77,['✧','🌱','💧'][p.step],['Vaso pronto','Semente plantada','Floresceu'][p.step]);
    },'pot'),x,80);b.dataset.step=p.step;
    if(p.step===1)b.insertAdjacentHTML('beforeend','<small aria-hidden="true">💧</small>');
  });
  seeds.forEach((icon,i)=>{
    const b=button(actions,'Escolher '+['flor','cogumelo','árvore'][i],icon,()=>{
      seed=i;actions.querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i));
    },'choice seed');b.setAttribute('aria-pressed',i===seed);
  });
}
function party(){
  const coords=[[19,24],[80,23],[17,69],[82,69]];
  friends.forEach((f,i)=>{
    const [x,y]=coords[i];const b=place(button(field,'Convidar '+names[i],sticker(f),()=>{
      invited[i]=true;b.classList.add('invited');b.setAttribute('aria-label','Brincar com '+names[i]);
      b.querySelector('.sticker').animate(matchMedia('(prefers-reduced-motion: reduce)').matches?[]:[
        {transform:'none'},{transform:['translateY(-8px)','rotate(-12deg)','translateY(-12px)','rotate(18deg)'][i]},{transform:'none'}],400);
      react(x,y,['✦','💧','♡','✿'][i],names[i]+' dançou com o pet');
    },'friend'),x,y);
  });
  button(actions,'Convidar todos para a festa','🎉 Festa!',()=>{
    field.querySelectorAll('.friend').forEach((b,i)=>{invited[i]=true;b.classList.add('invited');b.setAttribute('aria-label','Brincar com '+names[i]);});react(50,40,'♫','Todos dançaram juntos');
  },'choice');
}
$('back').onclick=()=>{const last=page;openPage('inicio');actions.querySelectorAll('button')[['bolhas','jardim','festa','visual'].indexOf(last)]?.focus();};
$('speaker').onclick=()=>{sound=!sound;$('speaker').setAttribute('aria-pressed',sound);$('speaker').setAttribute('aria-label',sound?'Silenciar':'Ativar som');if(!sound)note.pause();};
document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('paused',document.hidden);if(document.hidden)note.pause();});
openPage('inicio');
