/* Layered pixel-art feedback; time in active ms. No anatomy, need credit or renderer mutation. */
(function(root){'use strict';
const timelines=Object.freeze({potty:[{ms:650,icons:['potty'],label:'Hora do banheiro'},{ms:850,icons:['potty','water'],label:'Tudo certo!'},{ms:850,icons:['bath','water'],label:'Lavando as mãos'},{ms:850,icons:['check','sparkle'],label:'Limpinho!'}],injection:[{ms:700,icons:['injection'],label:'Kit de cuidado'},{ms:850,icons:['injection','love'],label:'Cuidando com carinho'},{ms:850,icons:['love','sparkle'],label:'Se sentindo melhor'},{ms:800,icons:['check','love'],label:'Tudo bem!'}]});
function duration(key){return (timelines[key]||[]).reduce((n,f)=>n+f.ms,0)}
function frame(key,t){if(!Number.isFinite(t)||t<0)return null;const seq=timelines[key];if(!seq)return null;let start=0;for(let i=0;i<seq.length;i++){const f=seq[i];if(t<start+f.ms)return {...f,index:i};start+=f.ms;}return null;}
const api={duration,frame};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PetCareFX=api;
})(typeof window==='undefined'?globalThis:window);
