// Personagem modular em pixel art 2D. Coordenadas inteiras no palco de 200 × 200.
import {handPosition,partPosition} from './core.js?v=74';

const ink='#273249';
const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const lit=(x,y,w,h,c)=>`<rect class="pet-lit-pixel" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" style="--pet-original-light:${c}"/>`;
const b=(x,y,w,h,c)=>r(x-3,y-3,w+6,h+6,ink)+r(x,y,w,h,c);
const shape=(d,c,outline=ink)=>`<path d="${d}" fill="${c}" stroke="${outline}" stroke-width="3" stroke-linejoin="miter"/>`;
const rows=(spans,c)=>spans.map(([x,y,w,h])=>r(x,y,w,h,c)).join('');
const offsetArt=(art,x,y)=>art&&(x||y)?`<g transform="translate(${x} ${y})">${art}</g>`:art;
const shade=(hex,amount)=>{const n=parseInt(hex.slice(1),16);return '#'+[16,8,0].map(bit=>Math.max(0,Math.min(255,Math.round(((n>>bit)&255)+amount))).toString(16).padStart(2,'0')).join('')};
const id=(ids,n)=>ids[n]||ids[0];
const earIds=['cat','dog','bunny','bear','horns','unicorn','antlers','elf','bat','mouse','antenna','ram','fox','floppy','spiky','deer'];
const headIds=['round','wide','tall','square','cheeks','heart','fox','mini','pear','frog','diamond','fluffy'];
const eyeIds=['big','dots','cat','sleepy','happy','star','heart','angry','wink','wide','sparkle','shades','oval','square','diamond','crescent','lashes','shy','robot','rainbow','galaxy','teary','tiny','tall','sleepywide','gem'];
const snoutIds=['button','cat','dog','beak','dragon','pig','grin','bunny','mouse','trunk','cat3','tongue','short','long','wide','heart','whiskers','whiskerslong','whiskerscurled','whiskersdots','foxy','bunnywhiskers'];
const mouthIds=['smile','open','cat','heart','surprised','teeth','tongue','serious','grin','smirk','kiss','wave','tiny','fangs','laugh','pout','soft','none'];
const accIds=['star','crown','halo','bow','party','glasses','flower','bell','tie','wizard','headphones','scarf','sunglasses'];
const markIds=['blush','spots','stripes','freckles','forehead','swirl','brows','tuxedo','bolt','confetti','whiskers','bandage'];
const hairIds=['mane','tuft','curls','bangs','spikes','leaf','pigtails','plumes','bun','locks','beanie','curlq'];
const wingIds=['dragon','angel','fairy','bat','phoenix','tiny','butterfly','fin','dragonfly','leaf','crystal','flame'];
const tailIds=['cat','dog','pompom','dragon','fish','fox','peacock','flame','leaf','snake','bolt','spikes','feathers'];
const p=(s,k)=>s[k]<0?'none':id(({ears:earIds,head:headIds,eyes:eyeIds,snout:snoutIds,mouth:mouthIds,accessory:accIds,markings:markIds,hair:hairIds,wings:wingIds,tail:tailIds})[k],s[k]);
function headShape(s,c){
 const kind=p(s,'head');let w=78,h=66,x=61,y=61;
 if(['wide','cheeks','frog'].includes(kind)){w=90;x=55}
 if(['tall','pear','diamond'].includes(kind)){h=74;y=53}
 if(kind==='mini'){w=68;x=66;h=60;y=67}
 if(kind==='square')return b(59,60,82,67,c.p)+lit(65,65,58,4,shade(c.p,35))+r(136,68,4,44,shade(c.p,-33));
 let a=shape(`M${x+13} ${y}H${x+w-13}V${y+7}H${x+w-5}V${y+18}H${x+w}V${y+h-18}H${x+w-5}V${y+h-7}H${x+w-13}V${y+h}H${x+13}V${y+h-7}H${x+5}V${y+h-18}H${x}V${y+18}H${x+5}V${y+7}H${x+13}Z`,c.p);
 if(kind==='heart')a+=b(58,63,36,20,c.p)+b(106,63,36,20,c.p);
 if(kind==='fluffy')a+=rows([[55,85,7,19],[138,78,7,23],[63,56,15,6],[120,56,15,6]],c.p);
 if(kind==='fox')a+=rows([[55,84,9,9],[136,84,9,9]],c.p);
 if(kind==='frog')a+=b(58,61,23,18,c.p)+b(119,61,23,18,c.p);
 if(kind==='diamond')a+=rows([[67,57,15,5],[118,57,15,5],[71,125,58,5]],shade(c.p,-20));
 if(kind==='cheeks')a+=b(54,95,15,19,c.p)+b(131,95,15,19,c.p);
 if(kind==='pear')a+=r(64,65,72,8,shade(c.p,18));
 if(kind==='round')a+=r(81,65,38,3,shade(c.p,30));
 if(kind==='wide')a+=rows([[58,88,6,16],[136,88,6,16]],shade(c.p,-18));
 if(kind==='tall')a+=r(91,57,18,5,c.s);
 if(kind==='mini')a+=rows([[69,104,7,7],[124,104,7,7]],c.s);
 a+=lit(x+17,y+4,34,3,shade(c.p,37))+r(x+7,y+17,4,25,shade(c.p,20))+r(x+w-9,y+22,4,28,shade(c.p,-31))+r(x+24,y+h-8,39,3,shade(c.p,-24));
 return a;
}
function ears(s,c){
 const k=p(s,'ears');if(k==='none')return '';
 const pair=(left,right)=>left+right;
 if(k==='bunny')return pair(shape('M68 66V36H70V25H78V36H82V67Z',c.p)+r(73,32,4,24,c.s)+r(70,30,2,17,shade(c.p,35)),shape('M118 67V36H122V25H130V36H132V66Z',c.p)+r(123,32,4,24,c.s)+r(127,30,2,17,shade(c.p,35)));
 if(k==='horns'||k==='unicorn'||k==='antlers'||k==='ram'){
  let z=b(65,42,12,23,c.a)+b(123,42,12,23,c.a);
  if(k==='unicorn')z+=shape('M96 59V46H99V32H103V46H106V59Z',c.a)+r(99,45,5,2,shade(c.a,40));
  if(k==='antlers')z+=rows([[56,41,22,6],[122,41,22,6],[60,31,6,15],[134,31,6,15]],c.a);
  if(k==='ram')z+=shape('M58 63V54H67V51H77V61H72V68H63V64Z',c.a)+shape('M142 63V54H133V51H123V61H128V68H137V64Z',c.a);
  return z;
 }
 if(k==='fox'){
  const left=shape('M62 79H56V49H53V27H67V38H75V50H82V80Z',c.p)
    +shape('M65 67H61V49H60V39H67V48H73V66Z',c.s)
    +r(63,43,4,8,shade(c.s,28));
  return `<g class="fox-ear-left">${left}</g><g class="fox-ear-right" transform="translate(200 0) scale(-1 1)">${left}</g>`;
 }
 if(k==='floppy')return b(45,65,20,47,c.p)+b(135,65,20,47,c.p)+r(50,76,9,22,c.s)+r(141,76,9,22,c.s);
 if(k==='spiky')return shape('M61 73H57V34H65V25H73V47H80V73Z',c.p)+shape('M120 73V47H127V25H135V34H143V73Z',c.p);
 if(k==='deer')return rows([[68,34,6,31],[125,34,6,31],[57,38,16,6],[126,38,16,6],[57,26,6,15],[137,26,6,15],[67,25,6,16],[126,25,6,16]],c.a);
 if(k==='dog')return b(49,69,19,38,c.p)+b(132,69,19,38,c.p);
 if(k==='bear'||k==='mouse'){const size=k==='mouse'?27:20;return b(60,50,size,size,c.p)+b(120,50,size,size,c.p)+r(66,56,size-12,size-12,c.s)+r(126,56,size-12,size-12,c.s)}
 if(k==='antenna')return rows([[74,37,5,26],[121,37,5,26]],ink)+b(67,30,16,11,c.a)+b(117,30,16,11,c.a);
 if(k==='bat')return shape('M72 73H59V66H48V60H45V83H55V78H72Z',c.p)+shape('M128 73H141V66H152V60H155V83H145V78H128Z',c.p);
 if(k==='elf')return shape('M72 77H51V72H43V66H54V70H72Z',c.p)+shape('M128 77H149V72H157V66H146V70H128Z',c.p);
 return shape('M63 75V59H67V48H74V52H80V75Z',c.p)+shape('M120 75V52H126V48H133V59H137V75Z',c.p)+r(68,55,6,12,c.s)+r(126,55,6,12,c.s);
}
const eyeOffset=(x,art,position)=>offsetArt(art,x<100?-position.x:position.x,position.y);
const restingEyes=(y,fill,position)=>[76,109].map(x=>eyeOffset(x,r(x,y,16,4,fill),position)).join('');
function eyes(s,mood,color=null,position={x:0,y:0}){
 const k=p(s,'eyes'),iris=color||ink,dark=color?shade(color,-72):ink,mid=color?shade(color,-32):ink;
 const lit=color?shade(color,54):'#fff8e6';
 // Apenas a íris e seus brilhos acompanham o alvo: bordas, cílios e pálpebras
 // permanecem ancorados ao rosto. Dois grupos independentes para as pupilas.
 const gaze=(x,art)=>`<g class="pixel-pupil" data-eye="${x<100?'left':'right'}">${art}</g>`;
 const closed=['sleepy','sleep-rest','sleep-settle'].includes(mood)||k==='sleepy';
 if(closed)return restingEyes(88,mid,position);
 if(k==='sleepywide')return [74,109].map(x=>eyeOffset(x,r(x,86,20,4,mid)+r(x+3,90,14,3,iris)+gaze(x,r(x+8,90,4,3,dark)),position)).join('');
 // Olhos sorrindo estão semicerrados: preserva a expressão, sem falsas pupilas.
 if(k==='happy')return [76,111].map(x=>eyeOffset(x,r(x,88,3,4,mid)+r(x+3,84,8,5,iris)+r(x+11,88,3,4,mid),position)).join('');
 if(k==='shy')return [76,111].map(x=>eyeOffset(x,r(x,88,14,5,iris)+r(x+2,84,10,3,mid)+gaze(x,r(x+5,92,4,3,dark))+r(x-4,101,10,4,'#ef87a5'),position)).join('');
 if(k==='tiny')return [81,116].map(x=>eyeOffset(x,gaze(x,r(x-1,84,8,10,iris)+r(x+1,86,3,3,lit)),position)).join('');
 if(k==='shades')return eyeOffset(73,r(73,81,22,18,mid)+r(75,83,18,12,dark),position)
  +eyeOffset(105,r(105,81,22,18,mid)+r(107,83,18,12,dark),position)
  +r(95-position.x,85+position.y,10+2*position.x,4,mid);
 if(k==='robot')return [76,111].map(x=>eyeOffset(x,b(x-2,80,18,15,iris)+r(x+2,84,10,7,dark)+gaze(x,r(x+5,86,4,3,lit)),position)).join('');
 return [76,111].map(x=>{
 let z='';
  if(k==='oval'){z+=b(x+2,78,9,22,'#f6ead8')+gaze(x,r(x+4,84,4,11,iris)+r(x+4,84,2,3,lit));return eyeOffset(x,z,position);}
  if(k==='square'){z+=b(x-1,82,15,15,'#f6ead8')+gaze(x,r(x+4,86,7,8,iris)+r(x+5,86,3,3,lit));return eyeOffset(x,z,position);}
  if(k==='diamond'){z+=shape(`M${x+6} 76H${x+10}V80H${x+14}V90H${x+10}V96H${x+6}V90H${x+2}V80H${x+6}Z`,'#f6ead8')+gaze(x,r(x+6,83,5,8,iris)+r(x+6,83,2,3,lit));return eyeOffset(x,z,position);}
  if(k==='crescent'){z+=b(x,79,13,16,'#f6ead8')+gaze(x,r(x+3,84,7,9,iris)+r(x+6,83,5,6,'#f6ead8'));return eyeOffset(x,z,position);}
  if(k==='galaxy'){z+=b(x,82,13,17,iris)+gaze(x,r(x+4,85,5,6,mid)+r(x+7,91,3,3,lit)+r(x+5,93,2,2,'#fff8ee'));return eyeOffset(x,z,position);}
  if(k==='rainbow'){z+=b(x,82,13,17,'#fff8ee')+gaze(x,r(x+4,85,7,10,iris)+r(x+5,88,5,6,lit)+r(x+7,89,2,4,mid));return eyeOffset(x,z,position);}
  if(k==='tall'){z+=b(x,75,12,27,'#fff8ee')+gaze(x,r(x+4,79,5,18,iris)+r(x+4,79,2,6,lit));return eyeOffset(x,z,position);}
  if(k==='gem'){z+=shape(`M${x+5} 76H${x+9}V80H${x+13}V88H${x+9}V94H${x+5}V88H${x+1}V80H${x+5}Z`,'#f6ead8')+gaze(x,r(x+5,82,5,8,iris)+r(x+5,82,2,3,lit));return eyeOffset(x,z,position);}
  z+=b(x,82,13,17,'#f6ead8');
  if(k==='lashes'){
   // V68: três cílios compridos e bem conectados em cada olho, com pontinhas
   // pixeladas. Permanecem fixos quando as pupilas seguem os objetos.
   z+=r(x-1,76,3,7,mid)+r(x-3,73,2,4,mid)
     +r(x+5,73,3,10,mid)+r(x+5,70,2,4,mid)
     +r(x+12,76,3,7,mid)+r(x+15,73,2,4,mid);
  }
  if(k==='teary')z+=r(x+12,97,5,8,'#74cce9')+r(x+13,99,2,3,'#e1ffff');
  if(k==='dots')z+=gaze(x,r(x+4,86,6,9,iris)+r(x+5,86,2,3,lit));
  else if(k==='heart')z+=gaze(x,shape(`M${x+3} 87V84H${x+6}V87H${x+8}V84H${x+11}V89H${x+9}V92H${x+7}V95H${x+5}V92H${x+3}Z`,iris));
  else if(k==='star'||k==='sparkle')z+=gaze(x,r(x+4,86,7,7,iris)+r(x+6,84,3,11,iris)+r(x+5,86,2,3,lit));
  else z+=gaze(x,r(x+4,85,6,10,iris)+r(x+5,86,2,4,lit)+r(x+8,92,2,2,mid));
 if(k==='wink'&&x===111)z+=r(110,81,19,20,'#f6ead8')+r(111,88,16,4,iris);
 if(k==='cat')z+=r(x+2,83,11,3,mid);
 if(k==='wide')z+=r(x+2,81,11,2,'#fff');
 if(k==='sparkle')z+=x===76?r(75,80,4,4,lit)+r(80,79,3,3,iris):r(122,79,4,4,lit);
 if(k==='star')z+=r(x+6,77,3,6,iris);
 if(k==='angry'||['hungry','sad','dirty','potty'].includes(mood))z+=r(x+(x===111?1:0),78,14,4,dark);
 return eyeOffset(x,z,position);
 }).join('');
}

function snout(s,c,mood){
 const k=p(s,'snout');let z='';
 if(k==='none')return '';
 if(k==='button')z=b(94,105,12,8,c.s)+r(97,107,6,4,ink);
 else if(k==='cat'||k==='cat3'){z=shape('M94 106H106V111H103V114H97V111H94Z','#ef91ac')+rows([[67,110,14,2],[119,110,14,2]],ink);if(k==='cat3')z+=r(94,104,12,3,'#ffbdd1')+r(98,113,4,5,'#df7da0');}
 else if(k==='dog')z=b(81,102,38,19,c.s)+b(94,103,12,9,ink);
 else if(k==='beak')z=shape('M89 105H111V109H117V117H83V109H89Z',c.a)+r(96,109,8,3,shade(c.a,-30));
 else if(k==='dragon')z=shape('M79 105H88V102H112V105H121V119H79Z',c.s)+rows([[86,111,4,4],[110,111,4,4]],ink);
 else if(k==='pig')z=b(82,104,36,17,'#ef9db5')+rows([[91,110,5,7],[104,110,5,7]],'#b55e83');
 else if(k==='grin')z=b(85,104,30,15,c.s)+r(91,108,18,6,shade(c.s,-35));
 else if(k==='bunny')z=b(86,104,28,16,c.s)+r(96,107,8,5,'#ef91ac');
 else if(k==='mouse')z=shape('M94 104H106V110H112V116H88V110H94Z','#ef91ac')+rows([[67,110,17,2],[116,110,17,2]],ink);
 else if(k==='trunk')z=b(91,100,18,21,c.s)+b(94,118,12,12,c.s)+r(97,126,6,3,ink);
 else if(k==='tongue')z=b(86,103,28,16,c.s)+r(97,117,7,6,'#ed7994');
 else if(k==='short')z=b(91,105,18,12,c.s)+r(97,107,6,4,ink);
 else if(k==='long')z=b(89,99,22,27,c.s)+b(95,118,10,9,c.s)+r(96,107,8,5,ink);
 else if(k==='wide')z=b(76,103,48,18,c.s)+r(96,106,8,6,ink);
 else if(k==='heart')z=rows([[92,105,6,4],[102,105,6,4],[89,109,22,5],[92,114,16,4],[95,118,10,3],[98,121,4,3]],'#f28eac')+r(94,107,3,2,'#ffd5df');
 else if(k==='whiskers')z=r(94,104,12,6,'#f09ab2')+rows([[64,105,23,2],[66,112,21,2],[113,105,23,2],[113,112,21,2]],shade(c.p,-52));
 else if(k==='whiskerslong')z=r(95,103,10,7,c.s)+rows([[56,101,30,2],[57,109,29,2],[114,101,30,2],[114,109,29,2]],shade(c.p,-55));
 else if(k==='whiskerscurled')z=r(95,105,10,6,'#f19ab0')+rows([[64,105,18,2],[58,102,7,5],[66,114,17,2],[117,105,18,2],[135,102,7,5],[117,114,17,2]],shade(c.p,-55));
 else if(k==='whiskersdots')z=r(96,105,8,7,'#ee9bad')+rows([[77,106,3,3],[84,102,3,3],[82,111,3,3],[120,106,3,3],[113,102,3,3],[115,111,3,3]],shade(c.p,-55));
 else if(k==='foxy')z=rows([[94,105,12,6],[97,110,6,3]],'#4b3944')+rows([[69,109,17,2],[114,109,17,2],[72,115,13,2],[115,115,13,2]],shade(c.p,-65));
 else if(k==='bunnywhiskers')z=r(96,103,8,5,'#f5a3ba')+rows([[78,109,9,2],[69,111,8,2],[113,109,9,2],[123,111,8,2]],shade(c.p,-58))+r(98,109,4,4,c.s);

 return z;
}
function mouthArt(s,c,mood,color=null){
 const k=p(s,'mouth');
 // "Sem boca" é uma escolha explícita, inclusive nos humores especiais.
 if(k==='none')return '';
 const tone=color||'#75445c',dim=color?shade(color,-43):'#694052',lit=color?shade(color,48):'#ffdbe5';
 const sad=['sad','hungry','dirty','potty'].includes(mood),sleepy=['sleepy','sleep-rest','sleep-settle'].includes(mood);
 if(sleepy)return r(94,124,12,2,tone);
 if(sad)return rows([[91,124,4,3],[95,121,10,3],[105,124,4,3]],tone);
 if(k==='smile')return rows([[89,119,3,4],[92,123,5,3],[97,126,6,3],[103,123,5,3],[108,119,3,4]],tone);
 if(k==='open')return r(92,118,16,15,dim)+r(95,120,10,3,lit)+r(95,128,10,3,'#ee94b1');
 if(k==='cat')return rows([[89,120,3,3],[92,123,5,3],[97,120,6,3],[103,123,5,3],[108,120,3,3]],tone);
 if(k==='heart')return rows([[92,117,6,4],[102,117,6,4],[89,121,22,5],[92,126,16,3],[95,129,10,3],[98,132,4,3]],color||'#df648c')+rows([[93,119,3,2],[104,119,3,2]],lit);
 if(k==='surprised')return r(95,119,10,13,tone)+r(98,122,4,7,lit);
 if(k==='teeth')return r(89,121,22,11,dim)+r(92,123,16,5,'#fff8ee')+r(99,123,2,5,dim)+r(94,129,12,2,'#eea4bb');
 if(k==='tongue')return r(90,121,20,10,dim)+r(96,127,8,7,'#ef91b0')+r(99,130,2,4,tone);
 if(k==='serious')return r(92,125,16,3,tone);
 if(k==='grin')return rows([[89,120,3,4],[92,124,16,4],[108,120,3,4]],tone)+r(95,124,10,2,lit);
 if(k==='smirk')return rows([[93,124,14,3],[106,121,4,4],[91,125,3,2]],tone);
 if(k==='kiss')return rows([[97,119,6,3],[94,122,12,5],[97,127,6,3]],tone)+r(98,123,4,3,lit);
 if(k==='wave')return rows([[88,124,6,3],[94,121,6,3],[100,124,6,3],[106,121,6,3]],tone);
 if(k==='tiny')return r(97,124,6,3,tone);
 if(k==='fangs')return r(90,121,20,11,dim)+rows([[94,122,5,6],[101,122,5,6]],'#fff9ed')+r(96,129,9,2,'#df8fa5');
 if(k==='laugh')return r(88,119,24,13,dim)+r(91,121,18,4,'#fff8ee')+r(94,127,12,4,'#ee94ad');
 if(k==='pout')return rows([[94,122,12,4],[96,126,8,3]],tone)+r(98,123,4,2,lit);
 if(k==='soft')return rows([[91,123,4,3],[95,126,10,2],[105,123,4,3]],tone);
 return '';
}

function marks(s,c){
 const k=p(s,'markings');const bright=c.a,deep=shade(c.a,-62),light=shade(c.a,48);let z='';
 if(k==='none')return '';
 if(k==='blush')return rows([[61,100,12,7],[127,100,12,7]],'#ee7c9d')+rows([[63,100,8,2],[129,100,8,2]],'#ffbfd0');
 if(k==='spots')return rows([[63,78,9,8],[133,86,8,8],[71,110,5,5],[123,109,6,6]],deep)+r(65,79,4,3,light);
 if(k==='stripes')return rows([[92,65,5,11],[101,63,5,13],[110,65,5,11]],deep)+rows([[63,93,9,4],[128,93,9,4]],bright);
 if(k==='freckles')return rows([[64,102,4,4],[70,108,4,4],[65,112,3,3],[132,102,4,4],[126,108,4,4],[132,112,3,3]],deep);
 if(k==='forehead')return shape('M98 62H103V68H110V74H103V80H97V74H90V68H97Z',bright)+r(99,66,3,9,light);
 if(k==='swirl')return rows([[94,65,12,4],[103,69,4,7],[95,73,11,4],[94,76,4,4]],deep)+r(94,65,6,3,light);
 if(k==='brows')return rows([[77,68,13,4],[111,68,13,4],[77,72,4,3],[120,72,4,3]],deep);
 if(k==='tuxedo')return rows([[66,99,9,4],[125,99,9,4]],'#fff5e6')+shape('M93 110H107V114H112V119H107V124H93V119H88V114H93Z','#fff5e6');
 if(k==='bolt')return shape('M99 60H109V66H103V70H111V76H103V83H100V77H93V72H99Z',bright)+r(99,62,5,3,light);
 if(k==='confetti')return rows([[66,99,7,5],[128,99,7,5]],bright)+rows([[93,67,4,4],[103,64,5,5],[109,74,4,4]],'#ee8ca7');
 if(k==='whiskers')return rows([[53,109,22,3],[55,116,18,3],[125,109,22,3],[127,116,18,3]],deep);
 if(k==='bandage')return r(123,64,16,10,'#e7c19a')+r(127,67,9,4,'#fff0d9')+r(130,67,2,4,'#c28e72');
 return z;
}

function hair(s,c){const k=p(s,'hair');if(k==='none')return '';
 if(k==='beanie')return b(69,55,62,15,c.a)+r(76,49,48,8,c.a);
 if(k==='pigtails')return b(49,66,18,18,c.a)+b(133,66,18,18,c.a)+r(52,71,12,3,shade(c.a,40));
 if(k==='plumes')return shape('M60 74H51V62H46V54H55V62H64Z',c.a)+shape('M140 74H149V62H154V54H145V62H136Z',c.a);
 if(k==='mane')return b(55,61,14,50,c.a)+b(131,61,14,50,c.a)+r(57,69,4,35,shade(c.a,35));
 if(k==='locks')return b(55,61,14,50,c.a)+b(131,61,14,50,c.a)+rows([[55,101,8,12],[137,101,8,12]],shade(c.a,-30));
 if(k==='leaf')return b(93,52,15,10,'#72b880')+r(99,49,5,6,'#72b880');
 if(k==='spikes')return rows([[81,50,10,14],[96,46,9,18],[111,50,9,14]],c.a);
 if(k==='bangs')return b(77,59,46,9,c.a)+r(83,66,10,8,c.a);
 if(k==='curls')return b(80,53,13,12,c.a)+b(95,50,13,12,c.a)+b(110,53,13,12,c.a);
 if(k==='bun')return b(87,45,25,16,c.a)+r(93,47,11,3,shade(c.a,38));
 if(k==='curlq')return shape('M90 65V53H110V48H119V55H108V61H101V65Z',c.a);
 return b(91,53,18,12,c.a)+r(99,49,8,7,c.a);
}
// Cada desenho tem silhueta própria. As coordenadas ficam no palco usado pelas animações.
const wingPaths={
 dragon:'M70 122H62V112H51V104H39V119H43V128H38V141H48V137H54V146H61V138H70Z',
 angel:'M70 121H62V114H51V110H40V118H37V130H40V139H46V145H53V143H59V147H65V140H70Z',
 fairy:'M70 126H65V116H60V107H48V105H39V110H37V120H44V127H52V130H45V133H43V141H48V148H57V147H64V140H70Z',
 bat:'M70 122H62V113H55V106H47V100H41V116H38V137H46V131H52V140H58V135H64V143H70Z',
 phoenix:'M70 122H65V110H58V100H52V110H44V105H40V118H33V113H35V130H42V141H50V145H58V140H65V146H70Z',
 tiny:'M70 125H61V120H53V124H49V132H53V138H62V135H70Z',
 butterfly:'M70 124H65V113H59V105H47V103H38V110H36V120H41V128H52V130H42V132H38V141H41V150H51V153H60V147H65V140H70Z',
 fin:'M70 120H59V115H51V107H47V118H39V126H34V133H39V140H50V138H58V146H65V138H70Z',
 dragonfly:'M70 125H63V119H56V104H48V99H43V105H43V120H52V127H43V132H40V140H46V145H54V140H62V133H70Z',
 leaf:'M70 125H62V117H55V107H48V101H43V112H39V123H41V135H48V143H58V145H65V137H70Z',
 crystal:'M70 125H64V112H59V100H53V110H48V105H42V119H37V128H43V138H53V145H61V138H70Z',
 flame:'M70 124H63V115H58V101H53V114H47V108H45V122H38V116H40V132H37V139H44V146H55V150H64V142H70Z'};
function wings(s,c,position){const k=p(s,'wings');if(k==='none')return '';
 const path=wingPaths[k];if(!path)return '';
 const color=['angel','fairy','butterfly','dragonfly','crystal'].includes(k)?c.s:c.a;
 let detail=rows([[48,119,5,4],[56,127,6,3]],shade(color,35));
 if(k==='butterfly'||k==='fairy')detail+=rows([[44,113,8,7],[50,137,7,6]],c.a);
 if(k==='angel')detail+=rows([[42,128,15,3],[47,136,12,3]],'#fff9e8');
 if(k==='bat'||k==='dragon')detail+=rows([[48,119,3,11],[56,125,3,9]],shade(color,-35));
 if(k==='leaf')detail+=rows([[48,117,3,18],[51,128,10,3]],shade(color,-40));
 if(k==='crystal')detail+=rows([[51,109,3,22],[55,119,5,3]],'#fff9ef');
 const joined=r(65,120,19,12,color)+shape(path,color)+detail;
 const wing=offsetArt(`<g class="pixel-wing-pose">${joined}</g>`,-position.x,position.y);
 return `<g class="pixel-wing-left">${wing}</g><g class="pixel-wing-right" transform="translate(200 0) scale(-1 1)">${wing}</g>`;
}
const tailPaths={
 cat:'M130 146H153V142H160V128H156V120H163V117H171V123H174V142H170V151H162V157H130Z',
 dog:'M130 146H149V140H154V132H162V129H170V135H174V143H170V150H164V155H130Z',
 pompom:'M130 146H154V139H161V133H167V143H162V151H155V156H130Z',
 dragon:'M130 146H153V141H162V134H169V130H176V139H171V149H162V155H130Z',
 fish:'M130 146H151V140H161V134H166V143H172V136H181V128H185V145H181V151H185V168H181V161H172V154H165V158H130Z',
 fox:'M130 146H147V137H153V128H164V121H177V125H182V136H179V146H170V155H157V159H130Z',
 peacock:'M130 146H150V140H157V133H162V122H169V117H176V121H184V128H187V139H183V149H176V155H165V159H130Z',
 flame:'M130 146H153V139H160V128H165V118H171V129H178V120H180V135H185V143H181V153H170V158H130Z',
 leaf:'M130 146H153V141H160V134H165V125H174V119H181V125H184V134H181V145H175V152H165V157H130Z',
 snake:'M130 146H154V140H165V132H175V137H171V146H164V153H170V158H179V151H185V156H183V164H175V168H164V165H158V159H130Z',
 bolt:'M130 146H151V139H160V132H166V124H176V130H171V136H182V142H174V151H166V159H158V155H130Z',
 spikes:'M130 146H147V138H152V130H158V136H163V127H169V133H174V124H180V140H176V150H167V157H130Z',
 feathers:'M130 146H150V139H157V128H163V121H169V127H175V118H181V126H186V136H183V145H176V152H167V158H130Z'};
function tail(s,c){const k=p(s,'tail');if(k==='none')return '';const path=tailPaths[k];if(!path)return '';
 let z=r(116,145,24,12,c.p)+shape(path,c.p)+r(135,147,16,3,shade(c.p,35));
 if(k==='pompom')z+=shape('M163 127H172V130H179V137H181V145H176V151H166V148H160V141H160V133H163Z',c.s)+r(165,132,7,4,'#fff8ee');
 if(k==='fox')z+=shape('M168 123H177V127H180V136H177V143H170V138H165V131Z',c.s);
 if(k==='fish')z+=rows([[174,139,3,15],[180,135,3,7],[180,155,3,7]],c.s);
 if(k==='peacock')z+=shape('M164 130H170V125H176V130H180V138H176V144H169V141H164Z',c.a)+r(170,131,6,8,'#4c9596');
 if(k==='leaf')z+=rows([[165,135,14,3],[171,129,3,16]],shade(c.p,-45));
 if(k==='flame')z+=shape('M168 144V136H172V132H175V139H179V145H175V151H168Z',c.a);
 if(k==='bolt')z+=r(164,136,8,3,c.a)+r(168,145,7,3,c.a);
 if(k==='dragon'||k==='spikes')z+=rows([[153,137,5,5],[163,132,5,5],[173,128,5,5]],c.a);
 if(k==='feathers')z+=rows([[165,129,3,18],[175,127,3,18]],c.s);
 if(k==='dog')z+=r(163,134,7,5,c.s);
 return z;
}
function bodyWidth(s,stage){
 const widths=[56,64,48,78,53,70,73,61,76,50,67,75];
 return Math.max(46,Math.min(88,(widths[s.body]||64)+(stage==='adult'?9:stage==='child'?3:-5)));
}
function body(s,c,stage){
 const wide=bodyWidth(s,stage);
 const x=100-Math.floor(wide/2),y=stage==='adult'?111:stage==='child'?116:120,h=176-y;
 const outline=stage==='baby'
  ?`M${x+9} ${y}H${x+wide-9}V${y+7}H${x+wide-3}V${y+15}H${x+wide}V${y+h-10}H${x+wide-3}V${y+h}H${x+3}V${y+h-10}H${x}V${y+15}H${x+3}V${y+7}H${x+9}Z`
  :stage==='child'
  ?`M${x+15} ${y}H${x+wide-15}V${y+5}H${x+wide-9}V${y+13}H${x+wide-4}V${y+23}H${x+wide}V${y+h-7}H${x+wide-6}V${y+h}H${x+6}V${y+h-7}H${x}V${y+23}H${x+4}V${y+13}H${x+9}V${y+5}H${x+15}Z`
  :`M${x+10} ${y}H${x+wide-10}V${y+5}H${x+wide-3}V${y+17}H${x+wide}V${y+29}H${x+wide-4}V${y+h-8}H${x+wide-12}V${y+h}H${x+12}V${y+h-8}H${x+4}V${y+29}H${x}V${y+17}H${x+3}V${y+5}H${x+10}Z`;
 let z=shape(outline,c.p,'#12171d');
 z+=r(82,y+20,36,Math.min(22,h-23),c.s);
 z+=lit(x+10,y+5,wide-25,3,shade(c.p,38))+r(x+5,y+17,4,h-29,shade(c.p,23))+r(x+wide-9,y+17,4,h-29,shade(c.p,-35));
 z+=r(86,y+23,13,3,shade(c.s,18));
 if(s.body===3||s.body===6||s.body===8)z+=rows([[x-3,y+25,6,13],[x+wide-3,y+25,6,13]],c.p);
 if(s.body===5||s.body===10)z+=r(87,y+34,26,4,shade(c.s,-30));
 if(s.body===7)z+=r(93,y+12,14,5,c.a);
 if(s.body===0)z+=r(96,y+11,8,5,c.s);
 if(s.body===1)z+=r(92,y+14,16,3,shade(c.p,30));
 if(s.body===4)z+=r(88,y+11,24,3,c.s);
 if(s.body===6)z+=rows([[x+3,y+27,7,5],[x+wide-10,y+27,7,5]],shade(c.p,-20));
 if(s.body===8)z+=r(x+8,y+h-7,wide-16,4,shade(c.p,-25));
 if(s.body===9)z+=r(96,y+12,8,7,c.a);
 if(s.body===10)z+=rows([[x+4,y+19,5,5],[x+wide-9,y+19,5,5]],c.a);
 if(s.body===11)z+=rows([[x-5,y+16,7,6],[x+wide-2,y+16,7,6],[x+4,y+5,6,5]],c.s);
 if(s.body===0||s.body===11)z+=rows([[x-4,y+23,7,11],[x+wide-3,y+20,7,13]],c.p);
 if(s.body===2||s.body===4||s.body===9)z+=r(x+5,y+8,wide-10,6,c.a);
 if(stage==='child')z+=rows([[x+10,y+11,4,5],[x+wide-14,y+11,4,5]],shade(c.p,40));
 if(stage==='adult')z+=rows([[x+10,y+10,9,4],[x+wide-19,y+10,9,4],[x+15,y+h-9,wide-30,3]],shade(c.p,40));
 return z;
}
/** V58: uma junção curta e orgânica; deixa o rosto legível, sem separar a cabeça do tronco. */
function neckBridge(c,stage){
 const y=stage==='adult'?101:stage==='child'?105:109;
 const bottom=stage==='adult'?138:stage==='child'?141:144;
 return `<g class="pixel-neck">${r(92,y,16,bottom-y,c.p)}${r(93,y+2,4,bottom-y-5,shade(c.p,22))}${r(105,y+4,3,bottom-y-7,shade(c.p,-25))}</g>`;
}
const HANDS={
 drop:{palm:'V27H28V33H24V38H12V35H8V28H11V24H16V20H21V17H25',light:[[12,28,3,4],[16,24,5,3]],shadow:[[21,34,4,2]]},
 bear:{palm:'V27H32V35H28V39H23V37H20V42H14V38H11V41H5V37H3V29H7V25H12V22H16V20H21V17H25',light:[[16,24,5,2]],pad:[[6,34,3,3],[15,37,3,3],[24,33,3,3],[12,28,7,5]]},
 star:{palm:'V24H36V29H32V34H28V39H24V42H11V38H7V29H10V24H15V21H16V20H21V17H25',light:[[11,31,3,5],[15,25,5,2]],accent:[[19,28,2,9],[16,31,8,3],[17,29,6,7]]},
 fan:{palm:'V25H29V30H27V34H24V30H22V36H19V41H14V35H11V38H5V35H3V29H7V25H12V22H16V20H21V17H25',light:[[7,29,4,3],[12,25,6,3]],shadow:[[14,33,5,2]]},
 shell:{palm:'V28H28V34H24V39H12V36H7V31H13V33H18V29H14V26H10V23H15V21H21V17H25',light:[[16,23,7,3]],shadow:[[21,31,4,4],[15,35,8,2]]},
 fist:{palm:'V25H32V31H28V35H12V32H7V24H10V20H21V17H25',light:[[11,23,5,3],[16,21,5,2]],shadow:[[13,28,7,2],[20,26,3,4]]},
 heart:{palm:'V25H33V34H29V40H24V43H12V40H7V36H4V28H8V24H13V22H16V20H21V17H25',light:[[8,29,4,4]],pad:[[12,28,5,3],[20,28,5,3],[12,31,13,4],[14,35,9,2],[17,37,3,2]]},
 dragon:{palm:'V26H28V31H24V35H21V38H17V35H14V41H9V38H6V32H9V27H13V23H16V20H21V17H25',light:[[13,26,5,3]],shadow:[[20,29,4,3]],pad:[[9,34,4,5],[17,33,4,4]]}
};
function handArt(s,c,stage,options){
 const {x:distance,y:height}=handPosition(options.handPosition);
 const x=102-Math.floor(bodyWidth(s,stage)/2)-distance;
 const y=(stage==='child'?142:139)+height;
 const key=Object.hasOwn(HANDS,options.hands)?options.hands:'shell';
 const model=HANDS[key];
 const scale=partScale(options.partSizes,'hands');
 const outline=`M25 15H34V22H31${model.palm}Z`;
 const transform=key==='shell'?'matrix(0 -1 -1 0 18 29)':'translate(-29 -18)';
 const art=`<g transform="${transform}">${shape(outline,c.p)}${rows(model.light,shade(c.p,40))}${rows(model.shadow||[],shade(c.p,-35))}${rows(model.pad||[],key==='dragon'?'#fff4c9':shade(c.p,115))}${rows(model.accent||[],'#ffc43d')}</g>`;
 const hand=`<g transform="translate(${x} ${y})"><g class="pixel-hand-joint"><g transform="scale(${scale})">${art}</g></g></g>`;
 return `<g class="pixel-paw-left">${hand}</g><g class="pixel-paw-right" transform="translate(200 0) scale(-1 1)">${hand}</g>`;
}
function feet(s,c,stage,position,footwear){
 const y=stage==='baby'?184:186;
 const k=s.feet<0?'none':s.feet;
 if(k==='none')return '';
 const one=x=>{
  // Pequenas pernas ficam atrás das patas. As duas regiões sempre se sobrepõem.
  if(footwear==='heels')return b(x+9,169,11,y-172,c.p)+r(x+11,y-6,3,3,shade(c.p,25));
  if(OPEN_SHOES.has(footwear))return b(x+8,169,11,y-167,c.p)+b(x+2,y-4,23,7,c.p)+r(x+6,y,14,2,shade(c.p,-20));
  if(SHOE_COLORS[footwear])return b(x+9,169,10,y-170,c.p)+r(x+11,y-4,3,3,shade(c.p,25));
  let z=b(x+8,169,11,y-167,c.p)+r(x+10,174,4,9,shade(c.p,25));
  z+=b(x,y-5,26,8,c.p);
  if([1,5,7].includes(k))z+=rows([[x+6,y-2,4,4],[x+16,y-2,4,4]],c.s);
  if([3,6,10].includes(k))z+=r(x,y-3,26,5,c.a);
  if(k===2)z+=r(x+6,y-2,15,3,ink);
  if(k===4||k===8||k===9)z+=r(x+2,y-4,21,4,c.a);
  if(k===11)z+=r(x===67?65:128,y-4,7,8,c.s);
  return z;
 };
 return offsetArt(`<g class="pixel-foot-left">${one(67)}</g>`,-position.x,position.y)
  +offsetArt(`<g class="pixel-foot-right">${one(107)}</g>`,position.x,position.y);
}
const SHOE_COLORS={
 shoes:'#e99dbb',sneakers:'#74a6c6',boots:'#a787bc',slippers:'#e8c5a4',
 sandals:'#c6876a',rainboots:'#edad53',rollers:'#8795ca',highTops:'#81b6ad',
 ballet:'#dca3bd',flipflops:'#7cb6a4',loafers:'#a17766',snowboots:'#b5b3ce'
};
const OPEN_SHOES=new Set(['sandals','flipflops']);
function fittedShoe(kind){
 const color=SHOE_COLORS[kind],sole='#402a49',cream='#fff0d9';
 if(!color)return '';
 // The foot joint is at x=13. The toe projects outwards; both sides share
 // the same silhouette and vertical contact point. Only skates add wheels.
 let profile='M3 5H7V2H15V5H19V8H24V10H27V15H24V17H3V15H1V8H3Z';
 const stripe=(x,y,w,h,c=cream)=>r(x,y,w,h,c);
 let accents=stripe(5,14,19,2,shade(color,-35));
 switch(kind){
  case 'shoes': accents+=stripe(8,5,8,3)+stripe(16,8,3,3)+stripe(22,11,3,2,'#ffd7e7'); break;
  case 'sneakers': profile='M3 2H9V4H14V6H18V9H25V11H28V16H25V18H3V16H1V8H3Z'; accents=stripe(4,14,21,2)+stripe(8,6,4,2)+stripe(12,8,4,2)+stripe(16,10,4,2); break;
  case 'boots': case 'rainboots': case 'snowboots': {
   profile='M4 -6H18V-4H20V6H24V9H27V15H25V18H2V16H1V9H4Z';
   accents+=stripe(6,-4,2,11,shade(color,45))+stripe(18,9,5,2,shade(color,35));
   if(kind==='boots')accents+=stripe(6,-4,12,3,'#d8bce9')+stripe(13,3,5,3,'#f4c097')+stripe(15,4,1,1,sole);
   if(kind==='rainboots')accents+=stripe(6,-4,12,2,'#fce29d')+shape('M11 -1H13V1H15V3H16V6H10V3H11Z','#fff1bc','none');
   if(kind==='snowboots')accents+=stripe(5,-4,14,4,'#fff4df')+stripe(7,0,4,1,'#fff4df')+stripe(14,0,4,1,'#fff4df')+stripe(9,4,8,2,'#e8dff5')+stripe(9,7,8,2,'#e8dff5');
   for(const x of [6,12,18])accents+=stripe(x,16,3,1,sole);
   break;
  }
  case 'slippers': profile='M3 8H12V5H17V3H22V6H25V9H28V15H25V17H3V15H1V11H3Z'; accents+=stripe(15,6,8,3,'#fff1d2')+stripe(13,9,12,2,'#fff1d2'); break;
  case 'sandals': return shape('M1 12H4V11H26V13H28V16H25V18H2V16H1Z',color)+stripe(5,14,20,2,'#e7b17a')+stripe(6,4,4,9,color)+stripe(17,6,4,8,color)+stripe(7,6,2,4,'#fbd7a9')+stripe(18,8,2,3,'#fbd7a9');
  case 'rollers': profile='M4 -4H16V-2H19V7H23V9H26V12H28V15H25V17H2V15H1V9H4Z'; accents=stripe(7,-1,8,2)+stripe(7,3,8,2)+stripe(7,7,9,2)+stripe(3,15,22,2,sole)+stripe(5,16,6,4,sole)+stripe(18,16,6,4,sole)+stripe(6,17,4,2,'#f5b5cd')+stripe(19,17,4,2,'#f5b5cd'); break;
  case 'highTops': profile='M4 -7H16V-5H19V5H23V9H27V15H24V18H3V16H1V8H4Z'; accents=stripe(5,14,20,2)+stripe(8,-3,7,2)+stripe(8,1,7,2)+stripe(8,5,7,2)+stripe(5,7,3,6,'#527b7a'); break;
  case 'ballet': profile='M2 8H7V6H10V9H17V6H23V8H26V10H28V15H25V17H3V15H1V11H2Z'; accents+=stripe(9,5,3,6,'#f8dddc')+stripe(14,7,3,5,'#f8dddc')+stripe(19,10,5,2,'#fff3f0'); break;
  case 'flipflops': return shape('M1 13H7V12H26V14H28V17H25V18H2V16H1Z',color)+stripe(4,15,21,2,'#97d1b8')+shape('M9 7H13V9H16V10H18V7H21V6H24V9H22V11H20V14H17V12H14V11H11V9H9Z','#ffe2ad','none');
  case 'loafers': profile='M3 6H8V8H14V4H20V6H23V9H26V11H28V15H25V18H3V16H1V10H3Z'; accents+=stripe(14,8,9,3,'#ecc18a')+stripe(17,9,3,1,sole); break;
 }
 return shape(profile,color,sole)+accents;
}
// Salto de três quartos, em pixels inteiros: bico redondo e salto de bloco.
function princessHeel(x,y,left){
 const shoeOutline='#49324b',berry='#aa527b',rose='#d986ad',glint='#f5bad3';
 const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
 const art=path('M5 2H7V0H13V2H15V4H17V6H19V5H23V6H25V8H27V11H25V13H15V12H12V10H10V14H4V12H3V7H4V4H5Z',shoeOutline)
  +path('M7 2H12V4H14V6H16V8H19V7H23V8H25V11H16V10H13V8H8V10H5V7H6V4H7Z',berry)
  +path('M11 5H14V7H16V8H19V7H23V8H25V10H16V9H13V8H11Z',rose)
  +path('M7 2H11V4H12V6H9V4H7Z',rose)
  +r(6,7,2,5,rose)+r(6,6,3,2,'#f1ca8b')+r(7,6,1,1,'#fff1bd')
  +r(21,8,2,1,glint)+r(19,10,5,1,'#bc6892');
 // O centro de cada sapato fica sob a perna, sem alongar para fora do pé.
 return `<g transform="translate(${left?x+27:x} ${y-2}) scale(${left?-1:1} 1)">${art}</g>`;
}
function shoeArt(kind,stage,position){
 if(!kind||kind==='none')return '';
 const y=stage==='baby'?178:180;
 let z='';
 for(const x of [67,107]){
  const left=x===67;
  const profile=fittedShoe(kind);
  const shoe=kind==='heels'?princessHeel(x,y,left):`<g transform="translate(${left?x+27:x} ${y-4}) scale(${left?-1:1} 1)">${profile}</g>`;
  z+=offsetArt(`<g class="pixel-shoe-${left?'left':'right'}" data-worn-shoe="${kind}">${shoe}</g>`,left?-position.x:position.x,position.y);
 }return z;
}
function accessory(s,c){const k=p(s,'accessory');if(k==='none')return '';
 if(k==='star')return shape('M98 138H102V144H108V148H113V153H107V159H103V164H98V160H93V156H88V150H94V145H98Z',c.a)+r(98,148,5,4,shade(c.a,50));
 if(k==='crown')return b(82,44,36,15,c.a)+rows([[84,37,7,10],[96,33,8,13],[110,37,7,10]],c.a)+r(98,48,5,5,'#75c9cc');
 if(k==='party')return shape('M87 58H113L102 29H98Z',c.a)+r(97,39,5,5,c.s);
 if(k==='wizard')return shape('M79 58H121V53H108L102 29H98L91 53H79Z',c.a)+r(98,43,5,5,'#fff2a8');
 if(k==='halo')return b(77,40,46,7,c.a);
 if(k==='bow')return b(76,130,18,15,c.a)+b(106,130,18,15,c.a)+r(95,134,10,8,c.s);
 if(k==='glasses')return b(71,82,25,17,c.a)+b(104,82,25,17,c.a)+r(96,86,8,4,c.a);
 if(k==='sunglasses')return r(69,80,27,18,shade(c.a,-70))+r(104,80,27,18,shade(c.a,-70))+r(73,84,19,11,'#283447')+r(108,84,19,11,'#283447')+r(96,84,8,4,c.a)+r(74,83,8,2,shade(c.a,55))+r(109,83,8,2,shade(c.a,55));
 if(k==='flower')return b(122,56,16,15,c.a)+r(127,61,6,5,c.s);
 if(k==='bell')return b(94,132,12,16,c.a)+r(98,143,4,4,ink);
 if(k==='tie')return shape('M94 130H106V139H103L108 151H92L97 139H94Z',c.a);
 if(k==='headphones')return b(64,62,9,30,c.a)+b(127,62,9,30,c.a)+r(73,58,54,6,c.a);
 if(k==='scarf')return b(77,125,46,7,c.a)+r(116,131,9,18,c.a);
 return '';
}
// Silhueta da roupa do catálogo, ajustada ao tronco em coordenadas inteiras.
// Os ombros seguem a largura da fase; a saia termina acima da passada.
function princessDress(bodyTop,w){
 const side=Math.round(w*.40), flair=Math.round(w*.57), shoulder=side+2;
 const mid=Math.round(w*.34), waist=Math.round(w*.31);
 const a=100-side,b=100+side,L=100-shoulder,R=100+shoulder;
 const y=bodyTop+1,belt=y+16;
 const hem=175,t=(hem-belt),a2=belt+Math.round(t*.28),a3=belt+Math.round(t*.54),a4=belt+Math.round(t*.81);
 const lip=hem-3;
 const outer=`M${a+5} ${y}H92V${y+4}H108V${y}H${b-5}V${y+3}H${R-4}V${y+7}H${R}V${y+16}H${b-5}V${belt}H${100+waist}V${a2}H${100+mid+4}V${a3}H${100+side+3}V${a4}H${100+flair}V${lip}H${96+flair}V${hem}H${104-flair}V${lip}H${100-flair}V${a4}H${97-side}V${a3}H${96-mid}V${a2}H${100-waist}V${belt}H${a+5}V${y+16}H${L}V${y+7}H${L+4}V${y+3}H${a+5}Z`;
 const rosette=(x,y)=>rows([[x+1,y,2,1],[x,y+1,4,2],[x+1,y+3,2,1]],'#fff1aa');
 return `<g class="outfit-fit" data-garment="princess" data-torso-top="${bodyTop}" data-roupa-top="${y}" data-roupa-bottom="${hem}" data-body-width="${w}" data-fit-width="${flair*2}">`
   +('<path d="'+outer+'" fill="#bc689c" stroke="#402a49" stroke-width="2"/>')
   +rows([[a+1,y+6,9,8],[b-10,y+6,9,8],[90,y+7,20,9]],'#e69ac7')
   +rows([[a+1,y+6,6,3],[b-7,y+6,6,3],[94,y+9,12,3]],'#ffd2e5')
   +shape(`M${100-waist+7} ${belt+3}H${93+waist}V${a2}H${98+mid}V${a3}H${101+side}V${a4}H${96+flair}V${lip-1}H${104-flair}V${a4}H${99-side}V${a3}H${102-mid}V${a2}H${100-waist+7}Z`,'#e69ac7','#e69ac7')
   +rows([[96,belt+5,8,a3-belt-3],[93,a3,14,a4-a3],[90,a4,20,lip-a4]],'#ffd2e5')
   +rows([[101+mid,a3+3,3,a4-a3-3],[103+side,a4+2,4,lip-a4-1]],'#a95e91')
   +rows([[100-waist,belt,waist*2,3],[104-flair,hem-3,flair*2-8,2]],'#f3b96d')
   +rosette(98,belt-2)+rosette(99-mid,a4-5)+rosette(97+mid,a4-5)
   +'</g>';
}
// Roupas desenhadas para o corpo: medidas inteiras em cada fase e contorno estável.
// As formas e os sinais do catálogo reaparecem no pet, sem carimbar sobre ele o cartão.
function garmentShell(stage,x,w,y,bottom,cut){
 const right=x+w;
 // O contorno veste os patamares anatômicos dos ombros e da cintura.
 const [collar,step,upper,first,second,third]=stage==='adult'?[10,3,0,5,17,29]
   :stage==='child'?[15,9,4,5,13,23]:[9,3,0,7,15,20];
 const fitted=cut==='vest'||cut==='overalls';
 const hem=stage==='adult'?10:stage==='child'?6:3;
 const flare=cut==='dress'?Math.round(w*.09):cut==='robe'?Math.round(w*.035):0;
 const start=y+(fitted?1:0),a=y+first,b=y+second,c=y+third;
 const low=bottom-(stage==='baby'?8:7);
 const notch=cut==='suit'||cut==='overalls'?4:0;
 const neck=y+(fitted?6:3);
 return ['M',x+collar,' ',start,'H94V',neck,'H106V',start,'H',right-collar,
   'V',a,'H',right-step,'V',b,'H',right-upper,'V',c,'H',right,
   'V',low,'H',right-hem+flare,'V',bottom,
   notch?('H106V'+(bottom-notch)+'H94V'+bottom):'',
   'H',x+hem-flare,'V',low,'H',x,'V',c,'H',x+upper,'V',b,'H',x+step,'V',a,'H',x+collar,'Z'].join('');
}
const OUTFIT_PALETTES={
 dress:['#e99dbb','#ba647f','#ffd1df','dress'],overalls:['#7b9db8','#536d94','#d8e9eb','overalls'],
 vest:['#8d789d','#655370','#fff2e0','vest'],cardigan:['#ddae9d','#ac796f','#f8d8c6','jacket'],
 sailor:['#8eb7c3','#668b9b','#eef5e9','shirt'],pajamas:['#b9a5d4','#8e77b1','#e4d5f6','suit'],
 hoodie:['#8ca4cc','#687ca8','#9db4d4','jacket'],raincoat:['#e8bc57','#b88d45','#f3ce6e','jacket'],
 kimono:['#d995af','#b07595','#f6dae3','robe'],superhero:['#4979c0','#365880','#a1c7f2','shirt'],
 pirate:['#6a5f81','#443b59','#b8a6c9','jacket'],astronaut:['#d7dee9','#98abc6','#f1f3e7','suit'],
 bee:['#eacb4a','#bd9345','#fff6b9','shirt'],wizardrobe:['#795e9f','#584678','#ac89cb','robe'],
 winter:['#8bb5b4','#547c82','#e9e9e5','jacket'],chef:['#f2e9dc','#b5a6b0','#fff9f1','shirt'],
 sport:['#76b3a0','#4e8b7f','#eaf7d5','shirt'],flower:['#9cc989','#739d78','#cde8a3','dress'],
 dinosaur:['#75bd8a','#4b9581','#c3df9b','suit']
};
function outfitArt(kind,s,stage){
 const bodyTop=stage==='adult'?111:stage==='child'?116:120;
 const w=bodyWidth(s,stage);
 if(kind==='princess')return princessDress(bodyTop,w);
 if(!Object.hasOwn(OUTFIT_PALETTES,kind))return '';
 const [base,dark,light,cut]=OUTFIT_PALETTES[kind];
 const y=bodyTop,bottom=cut==='shirt'?173:cut==='jacket'||cut==='vest'?174:175;
 const wide=w;
 const x=100-Math.floor(wide/2);
 const X=n=>x+Math.round(n*wide/32),Y=n=>y+Math.round(n*(bottom-y)/32);
 const ink='#402a49',cream='#fff2e0',gold='#f6ce76';
 const draw=(outline,color,edge=false)=>{
  const tokens=outline.match(/[MHVLZ]|-?\d+/g),d=[];
  for(let i=0;i<tokens.length;){
   const op=tokens[i++];
   d.push(op==='H'?op+X(Number(tokens[i++])):op==='V'?op+Y(Number(tokens[i++])):op==='M'||op==='L'?op+X(Number(tokens[i++]))+' '+Y(Number(tokens[i++])):op);
  }
  return edge?shape(d.join(''),color,ink):`<path d="${d.join('')}" fill="${color}"/>`;
 };
 const px=(c,...coords)=>coords.map(([l,t,ww,hh])=>r(X(l),Y(t),Math.max(1,X(l+ww)-X(l)),Math.max(1,Y(t+hh)-Y(t)),c)).join('');
 const pockets=(c=light)=>px(c,[9,21,5,3],[18,21,5,3]);
 const placket=(c=cream)=>px(c,[15,7,2,19],[19,10,2,2],[19,15,2,2],[19,20,2,2]);
 const seam=(c=dark)=>px(c,[9,27,14,1],[6,19,1,6],[25,19,1,6]);
 const waistband=(c=dark)=>px(c,[8,20,16,3])+px(ink,[13,19,6,5])+px(gold,[14,20,4,3])+px(c,[15,21,2,1]);
 const collar=(c=cream)=>draw('M11 4H21V8H19V10H13V8H11Z',c);
 const cross=(c,cx,cy)=>px(c,[cx,cy+2,7,3],[cx+2,cy,3,7]);
 const cuffs=(c=cream)=>px(c,[5,15,3,1],[24,15,3,1]);
 let a='';
 if(kind==='superhero')a+=draw('M4 14H7V16H25V14H28V25H30V29H2V25H4Z','#c05c78',true);
 const outline=garmentShell(stage,x,w,y,bottom,cut);
 a+='<path d="'+outline+'" fill="'+base+'" stroke="'+ink+'" stroke-width="2"/>';
 a+=px(light,[8,8,3,1],[5,19,1,6])+px(dark,[26,19,1,6]);
 if(cut==='shirt'||cut==='vest'||cut==='jacket')a+=seam();
 if(cut==='suit'||cut==='overalls')a+=px(dark,[8,27,6,3],[18,27,6,3],[7,16,2,10],[23,16,2,10]);
 if(cut==='dress'||cut==='robe')a+=px(dark,[6,25,2,4],[9,23,2,5],[24,25,2,4],[21,23,2,5]);
 switch(kind){
  case 'dress':
   a+=px(light,[12,7,8,3],[10,14,12,2],[7,27,18,2],[14,17,3,7],[17,22,2,5]);break;
  case 'overalls':
   a+=px(light,[8,5,2,9],[22,5,2,9],[11,13,10,7])+px(gold,[8,12,3,2],[21,12,3,2])+px(dark,[13,16,6,2],[7,24,3,2],[22,24,3,2]);break;
  case 'vest':
   a+=draw('M12 4H14V7H16V10H18V7H20V4H22V8H20V11H18V15H14V11H12Z',cream)+px(dark,[15,15,2,11])+px(gold,[15,17,2,2],[15,22,2,2])+pockets(dark);break;
  case 'cardigan':
   a+=placket(cream)+pockets(light)+px(light,[7,5,4,3],[21,5,4,3]);break;
  case 'sailor':
   a+=draw('M8 4H24V8H22V11H19V13H17V16H15V13H13V11H10V8H8Z',light)+px('#d7758e',[14,12,4,6],[15,18,2,3])+cuffs(cream);break;
  case 'pajamas':
   a+=draw('M15 8H19V10H17V12H16V14H18V15H21V14H23V17H21V20H15V19H13V16H12V12H13V10H15Z',cream)+px(gold,[21,7,3,3],[9,20,2,2],[24,21,2,2])+cuffs(light);break;
  case 'hoodie':
   a+=draw('M10 6H13V8H19V6H22V9H20V11H12V9H10Z','#758bb6')+px(light,[13,8,6,2],[12,11,1,5],[19,11,1,5])+draw('M10 20H12V18H20V20H22V24H10Z','#718bb4');break;
  case 'raincoat':
   a+=draw('M10 5H13V7H19V5H22V8H21V10H11V8H10Z',light)+px('#a48968',[13,8,6,2])+placket('#fff5c7')+cuffs('#fff5c7')+px('#fdf1b2',[8,26,16,2]);break;
  case 'kimono':
   a+=draw('M8 5H12L20 17H16Z','#f8e8df')+draw('M20 5H24L16 18H12Z','#f6dae3')+waistband('#8d6b98')+cuffs(cream);break;
  case 'superhero':
   a+=draw('M16 7L24 13L16 20L8 13Z',gold)+px('#e2828d',[15,11,2,5],[13,13,3,2])+cuffs('#c05c78')+px(gold,[8,23,16,3]);break;
  case 'pirate':
   a+=collar('#f1d2bc')+px('#f1d2bc',[15,10,2,9])+waistband('#ac815d')+cuffs('#f1d2bc');break;
  case 'astronaut':
   a+=draw('M10 7H22V9H24V15H22V17H10V15H8V9H10Z',light,true)+px('#7bc5ce',[10,10,12,4])+px('#e8fbfa',[11,10,5,1])+px(gold,[10,19,4,3],[18,19,4,3])+cuffs('#a0becb');break;
  case 'bee':
   a+=px('#293a4c',[7,9,18,4],[7,19,18,4])+px(light,[12,5,8,2],[10,14,5,2])+cuffs('#293a4c');break;
  case 'wizardrobe':
   a+=cross('#f4e3a1',12,8)+px(gold,[15,10,2,3],[7,21,3,3],[22,21,3,3],[12,26,8,2])+cuffs(light);break;
  case 'winter':
   a+=draw('M8 4H13V6H19V4H24V9H21V11H11V9H8Z',light)+placket('#f1dfd2')+cuffs(light)+px(light,[8,26,16,3]);break;
  case 'chef':
   a+=collar('#e3beb1')+px('#677a8b',[11,11,2,2],[19,11,2,2],[11,15,2,2],[19,15,2,2],[11,19,2,2],[19,19,2,2])+cuffs(light)+px('#91b5c8',[8,24,16,3]);break;
  case 'sport':
   a+=px(light,[7,7,18,3])+draw('M12 14H21V17H19V23H16V17H12Z','#f8f3e0')+cuffs('#f9e7b6');break;
  case 'flower':
   a+=cross('#f6d5df',12,9)+px('#eebf64',[14,11,3,3])+px('#e8e6a9',[8,22,3,3],[21,22,3,3],[7,27,18,2]);break;
  case 'dinosaur':
   a+=draw('M11 8H13V6H18V8H21V10H24V13H22V15H18V13H15V11H11Z','#f5c77e')+px(ink,[18,9,2,2])+draw('M13 17H19V19H22V24H19V26H13V24H10V19H13Z',light)+px(dark,[6,19,3,3],[23,19,3,3]);break;
 }
 return `<g class="outfit-fit" data-garment="${kind}" data-torso-top="${bodyTop}" data-roupa-top="${y}" data-roupa-bottom="${bottom}" data-body-width="${w}" data-fit-width="${wide}">${a}</g>`;
}
const CUSTOM_PARTS=new Set(['tail','wings','ears','eyes','snout','mouth','accessory','hands']);
const PART_TINT={pink:'#ff8fa8',blue:'#7fd3ff',mint:'#6fe0cf',gold:'#ffcf40',purple:'#c9a7ff',cream:'#fff4c9',brown:'#a8714a'};
export const partScale=(sizes,key)=>{const raw=sizes?.[key];return typeof raw==='number'&&Number.isFinite(raw)?Math.max(.85,Math.min(1.2,raw)):1;};
const partGroup=(content,sizes,key,x,y)=>`<g transform="translate(${x} ${y}) scale(${partScale(sizes,key)}) translate(${-x} ${-y})">${content}</g>`;
export function pixelPet(s,c,o={}){
 const stage=o.stage||'baby', mood=o.mood||'happy';
 const headScale=stage==='adult'?.78:stage==='child'?.9:1;
 const headLift=stage==='adult'?-21:stage==='child'?-17:-14;
 const tint=k=>CUSTOM_PARTS.has(k)&&k!=='mouth'?PART_TINT[o.partColors?.[k]]:null; // V84.17: boca sempre na cor original
 const tone=k=>({p:c.p,s:c.s,a:c.a,...(tint(k)?(k==='snout'?{s:tint(k)}:k==='eyes'?{}:k==='ears'?{p:tint(k),a:tint(k)}:{p:tint(k),a:tint(k),s:tint(k)}):{})});
 const scaled=(k,art,x,y)=>partGroup(art,o.partSizes,k,x,y);
 // A boca permanece ancorada à cabeça, inclusive durante inclinação/olhar e crescimento.
 const mouthShift=typeof o.mouthOffset==='number'&&Number.isFinite(o.mouthOffset)?Math.max(-8,Math.min(8,Math.round(o.mouthOffset))):0;
 const tailOffset=partPosition('tail',o.partPositions?.tail);
 const wingOffset=partPosition('wings',o.partPositions?.wings);
 const feetOffset=partPosition('feet',o.partPositions?.feet);
 const tailArt=offsetArt(`<g class="atelier-tail">${scaled('tail',tail(s,tone('tail')),132,150)}</g>`,tailOffset.x,tailOffset.y);
 const eyePosition=partPosition('eyes',o.partPositions?.eyes);
 const eyesArt=eyes(s,mood,tint('eyes'),eyePosition);
 const outfit=outfitArt(o.outfit,s,stage);
 const dressedStar=outfit&&p(s,'accessory')==='star';
 const pinX=100+Math.round(bodyWidth(s,stage)*.28),pinY=(stage==='adult'?111:stage==='child'?116:120)+15;
 const pinScale=partScale(o.partSizes,'accessory');
 const pinShade=tone('accessory').a;
 const brooch=dressedStar?('<g data-garment-brooch="star" transform="translate('+pinX+' '+pinY+') scale('+pinScale+')">'
   +'<path d="M-1-5H1V-2H4V0H2V2H3V4H1V3H-1V4H-3V2H-2V0H-4V-2H-1Z" fill="'+pinShade+'" stroke="#402a49" stroke-width="1"/>'
   +r(-1,-1,2,1,shade(pinShade,50))+'</g>'):'';
 const bodyPart=`<g class="atelier-body">${outfit?'':body(s,c,stage)}<g class="pixel-outfit">${outfit}${brooch}</g>${handArt(s,tone('hands'),stage,o)}</g>`;
 const headPart=`<g class="atelier-head"><g class="atelier-ears">${scaled('ears',ears(s,tone('ears')),100,74)}</g>${headShape(s,c)}<g class="atelier-markings">${marks(s,c)}</g><g class="atelier-hair">${hair(s,c)}</g><g class="atelier-eyes">${scaled('eyes',eyesArt,100,88)}</g><g class="atelier-eyes-shut">${restingEyes(89,ink,eyePosition)}</g><g class="atelier-snout" transform="translate(0 -2) translate(100 108) scale(.78) translate(-100 -108)">${scaled('snout',snout(s,tone('snout'),mood),100,108)}</g><g class="atelier-mouth" transform="translate(0 ${-9+mouthShift})" data-mouth-offset="${mouthShift}">${scaled('mouth',mouthArt(s,c,mood,tint('mouth')),100,125)}</g><g class="atelier-eating-mouth">${b(91,106,18,17,'#713d4e')+r(95,117,10,4,'#e58ea2')}</g><g class="atelier-accessory">${dressedStar?'':scaled('accessory',accessory(s,tone('accessory')),100,97)}</g><g class="care-cup">${b(107,108,17,20,'#e5eff0')+r(109,116,13,3,'#76c5d3')}</g><g class="care-sponged">${b(121,89,17,15,c.a)}</g><g class="care-dirt">${r(68,101,7,7,'#80684f')+r(125,102,7,7,'#80684f')}</g><g class="care-suds">${r(68,109,11,8,'#fff')+r(125,109,11,8,'#fff')}</g></g>`;
 // Se a roupa cobre a região do joelho, desenhar a perna atrás do tecido.
 // O sapato fica na frente e mantém as mesmas animações e posição do pé.
 const legArt=feet(s,c,stage,feetOffset,o.shoes);
 const shoeLayer=`<g class="pixel-shoes">${shoeArt(o.shoes,stage,feetOffset)}</g>`;
 const backLegs=outfit?`<g class="atelier-feet" data-foot-layer="behind-garment">${legArt}</g>`:'';
 const frontFeet=`<g class="atelier-feet">${outfit?'':legArt}${shoeLayer}</g>`;
 return `<g class="pixel-pet" shape-rendering="crispEdges"><ellipse class="pet-ground-contact" cx="100" cy="${(stage==='baby'?190:192)+feetOffset.y}" rx="${36+feetOffset.x}" ry="3" fill="#15282a" opacity=".3"/>${tailArt}<g class="atelier-wings">${scaled('wings',wings(s,tone('wings'),wingOffset),100,125)}</g><g class="atelier-neck">${neckBridge(c,stage)}</g>${backLegs}${bodyPart}${frontFeet}<g transform="translate(0 ${headLift}) translate(100 120) scale(${headScale}) translate(-100 -120)">${headPart}</g></g>`;
}

// Miniaturas da criação: só a peça, sem sobreposição do restante do pet.
// As coordenadas e cores vêm dos mesmos moldes usados na prévia grande.
export function pixelPartPreview(key,s,c,opts={}){
 const stage='baby', neutral={x:0,y:0};
 const tint=PART_TINT[opts.partColors?.[key]];
 const tone=tint?(key==='snout'?{...c,s:tint}:key==='ears'?{...c,p:tint,a:tint}:{p:tint,s:tint,a:tint}):c;
 switch(key){
  case 'head':return headShape(s,c);
  case 'body':return body(s,c,stage);
  case 'ears':return ears(s,tone);
  case 'eyes':return eyes(s,'happy',tint);
  case 'snout':return snout(s,tone,'happy');
  case 'mouth':return mouthArt(s,c,'happy');
  case 'markings':return marks(s,c);
  case 'hair':return hair(s,c);
  case 'feet':return feet(s,c,stage,neutral);
  case 'tail':return tail(s,tone);
  case 'wings':return wings(s,tone,neutral);
  case 'hands':return handArt(s,tone,stage,{hands:opts.hands,handPosition:neutral,partSizes:{}});
  case 'accessory':return accessory(s,tone);
  default:return '';
 }
}

// Miniatura de um pé vestido, sem compor o corpo ou a cabeça.
export function pixelFootwearPreview(kind,s,c,stage='baby'){
 if(!kind||kind==='none'||!SHOE_COLORS[kind]&&kind!=='heels')return '';
 const neutral={x:0,y:0};
 const art=feet(s,c,stage,neutral,kind)+shoeArt(kind,stage,neutral);
 // A janela contém só o pé direito e a canela; o pé esquerdo fica fora.
 return `<svg class="wardrobe-card-icon fitted-shoe-icon" viewBox="102 164 39 33" aria-hidden="true" shape-rendering="crispEdges">${art}</svg>`;
}
