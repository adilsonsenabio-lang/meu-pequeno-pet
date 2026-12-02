// Arte original: 12 quadros RGBA 128×128, sem qualquer pixel do pet.
import {mkdirSync,writeFileSync} from 'node:fs';
const N=12,S=128,U=64;
const palette=["#00000000","#63344fff","#a23b68ff","#df5789ff","#ff90adff","#ffc9d7ff","#fff5e9ff","#f4a744ff","#ffe18bff","#fff6bdff","#533c54ff","#d58a71ff","#f3b49aff","#ffdec0ff","#a0d8daff","#5c899eff"];
const rgba=palette.map(x=>[1,3,5,7].map(i=>parseInt(x.slice(i,i+2),16)));
function art(kind,frame){
 const buf=new Uint8Array(U*U);
 function p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&x<U&&y>=0&&y<U)buf[y*U+x]=c}
 function rect(x,y,w,h,c){for(let a=0;a<w;a++)for(let b=0;b<h;b++)p(x+a,y+b,c)}
 function poly(points,c){let min=Math.floor(Math.min(...points.map(a=>a[1]))),max=Math.ceil(Math.max(...points.map(a=>a[1])));for(let y=min;y<=max;y++)for(let x=0;x<U;x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){let [xi,yi]=points[i],[xj,yj]=points[j];if((yi>y+.5)!==(yj>y+.5)&&(x+.5<(xj-xi)*(y+.5-yi)/(yj-yi)+xi))inside=!inside}if(inside)p(x,y,c)}}
 const heartRows=["..##...##..",".####.####.","###########","###########",".#########.","..#######..","...#####...","....###....",".....#....."];
 function heart(cx,cy,k=1,gold=false,fade=false){const w=11*k,h=9*k;let ox=Math.round(cx-w/2),oy=Math.round(cy-h/2);for(let y=0;y<9;y++)for(let x=0;x<11;x++){if(heartRows[y][x]!=="#")continue;let edge=[[-1,0],[1,0],[0,-1],[0,1]].some(([a,b])=>heartRows[y+b]?.[x+a]!=="#");let col=edge?(gold?7:fade?2:1):gold?(y>5?7:8):fade?5:(y>=5?3:4);if(!edge&&x<4&&y<4)col=gold?9:5;rect(ox+x*k,oy+y*k,k,k,col)}if(k>1)rect(ox+2*k,oy+2*k,k,1,6)}
 function tiny(cx,cy,c=4){p(cx-1,cy-1,c);p(cx+1,cy-1,c);rect(cx-2,cy,5,1,c);rect(cx-1,cy+1,3,1,c);p(cx,cy+2,c)}
 function star(x,y,r=3,c=8){for(let i=-r;i<=r;i++){p(x+i,y,i===0?9:c);p(x,y+i,i===0?9:c)}if(r>2){p(x-1,y-1,6);p(x+1,y-1,6);p(x-1,y+1,6);p(x+1,y+1,6)}p(x,y,6)}
 function ring(cx,cy,rx,ry,c){for(let j=0;j<42;j++){let a=j*Math.PI*2/42;p(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,c)}}
 function hand(cx,cy,tilt=0){
  // Palm with four stepped fingers to the left, thumb beneath, cuff to right.
  const shapes=[[10,[[0,7],[2,5],[7,5],[7,3],[12,3],[12,2],[18,2],[18,4],[22,4],[22,6],[28,6],[28,15],[22,15],[20,18],[14,19],[10,17],[7,14],[3,14],[3,12],[0,12]]],[12,[[2,7],[8,7],[8,5],[13,5],[13,4],[17,4],[17,6],[21,6],[21,8],[25,8],[25,13],[21,13],[18,17],[14,17],[11,15],[8,12],[5,12],[5,10],[2,10]]],[13,[[3,7],[10,7],[10,5],[17,5],[17,7],[21,7],[21,11],[18,12],[13,11],[9,10],[3,9]]],[11,[[10,13],[13,14],[16,15],[20,13],[18,17],[14,17]]],[14,[[22,7],[28,7],[28,14],[22,14]]],[15,[[26,7],[28,7],[28,14],[26,14]]]];
  for(const [c,pts] of shapes)poly(pts.map(([x,y])=>[x+cx,y+cy+Math.round(tilt*(x-14)/14)]),c);
  rect(cx+5,cy+7,5,1,6);rect(cx+9,cy+9,5,1,11);rect(cx+14,cy+7,4,1,11);
 }
 if(frame===0||frame===11)return buf;
 const t=(frame-1)/9;
 if(kind==="chuva"){
   const particles=[[11,19,0,1],[52,22,1,1],[7,38,2,1],[57,39,3,1],[20,13,4,1],[45,11,5,1],[15,48,6,1],[50,48,7,1]];
   for(const [x,y,delay,k] of particles){let a=frame-delay;if(a<1||a>6)continue;const yy=y+13-a*3,xx=x+Math.round(Math.sin(a*.8+delay)*2);if(a===1||a===6)tiny(xx,yy,5);else heart(xx,yy,k,false,a===5);if(a===3)star(xx+5,yy-5,2,8)}
 }else if(kind==="mao"){
   const x=[58,53,46,38,34,36,34,37,45,54][frame-1],y=[5,6,8,11,12,10,12,11,8,5][frame-1];hand(x,y,frame%2?.5:0);
   if(frame>=4&&frame<=9){let a=frame-4;star(27+Math.round(Math.sin(a)*3),12-a,2,8);if(a>=2)heart(16,19-a*2,1,false,a===5);if(a>=3)tiny(47,5+a,5);}
 }else if(kind==="abraco"){
   const a=frame<=5?frame/5:(11-frame)/6, x=Math.round(9+16*a),y=Math.round(35-8*a);
   if(frame<=2||frame>=9){heart(x,y,1);heart(64-x,y,1)}else if(frame<=6){heart(x,y,2);heart(64-x,y,2);for(let j=0;j<5;j++)star(12+j*10,15-Math.round(3*Math.sin(j)),2,8);ring(32,36,23-Math.round(a*4),16,5);}else{heart(32,12,2);star(13,28,3);star(51,28,3);tiny(21,39,4);tiny(43,39,4);}
 }else if(kind==="beijos"){
   for(let j=0;j<3;j++){const age=frame-j*2;if(age<1||age>6)continue;let x=j%2===0?Math.round(11+age*3):Math.round(53-age*3);let y=32-age*4-j*2;if(age===1||age===6)tiny(x,y,5);else heart(x,y,age===3?2:1,false,age===5);star(x+(j%2?6:-6),y+4,2,8);}
   if(frame>=3&&frame<=8)star(32,7,2,8);
 }else if(kind==="explosao"){
   const rays=[[-1,-.25],[-.8,-.8],[0,-1],[.8,-.8],[1,-.25],[-.95,.45],[.95,.45],[-.55,.75],[.55,.75]];
   let radius=10+frame*2.4;for(let i=0;i<rays.length;i++){let [dx,dy]=rays[i],x=Math.round(32+dx*radius),y=Math.round(33+dy*radius*.92);if(x<3||x>60||y<3||y>60)continue;if(i%3===0&&frame>=3&&frame<=7)heart(x,y,1,i===0);else if(i%3===1)star(x,y,frame<8?3:1,i%2?8:5);else{rect(x,y,2,2,i%2?14:4);p(x+1,y-1,6)}}if(frame>=2&&frame<=5){ring(32,31,11+frame*2,10+frame*2,5);star(32,8,3);}
 }
 return buf;
}
function be(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255]}
function crc(a){let c=0xffffffff;for(const b of a){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function chunk(type,data){let t=Array.from(type,x=>x.charCodeAt(0)),a=t.concat(Array.from(data));return be(data.length).concat(a,be(crc(a)))}
function compress(raw){
 let out=[],acc=0,bits=0;
 function bit(v,n){acc|=v<<bits;bits+=n;while(bits>=8){out.push(acc&255);acc>>>=8;bits-=8}}
 function rev(x,n){let r=0;for(let i=0;i<n;i++){r=(r<<1)|(x&1);x>>>=1}return r}
 function symbol(x){let v,n;if(x<144){v=48+x;n=8}else if(x<256){v=400+x-144;n=9}else if(x<280){v=x-256;n=7}else{v=192+x-280;n=8}bit(rev(v,n),n)}
 const L=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
 const D=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 let m=new Map();const key=i=>((raw[i]<<16)|(raw[i+1]<<8)|raw[i+2])>>>0;
 bit(1,1);bit(1,2);
 for(let i=0;i<raw.length;){let len=0,dist=0;const k=key(i),prev=m.get(k);if(i+2<raw.length&&prev!==undefined&&i-prev<=32768){dist=i-prev;while(len<258&&i+len<raw.length&&raw[i+len]===raw[i+len-dist])len++}
 if(len>=3){let l=L.length-1;while(L[l]>len)l--;symbol(257+l);if(LE[l])bit(len-L[l],LE[l]);let d=D.length-1;while(D[d]>dist)d--;bit(rev(d,5),5);if(DE[d])bit(dist-D[d],DE[d]);for(let j=0;j<len;j++)if(i+j+2<raw.length)m.set(key(i+j),i+j);i+=len}
 else{symbol(raw[i]);if(i+2<raw.length)m.set(k,i);i++}}
 symbol(256);if(bits)out.push(acc&255);
 let a=1,b=0;for(const x of raw){a=(a+x)%65521;b=(b+a)%65521}return [0x78,0x01].concat(out,be((b<<16)|a));
}
function png(kind){let frames=Array.from({length:N},(_,i)=>art(kind,i));const w=S*N,raw=new Uint8Array((w*4+1)*S);for(let y=0;y<S;y++){for(let x=0;x<w;x++){const c=frames[Math.floor(x/S)][Math.floor(y/2)*U+Math.floor((x%S)/2)];raw.set(rgba[c],y*(w*4+1)+1+x*4)}}return Uint8Array.from([137,80,78,71,13,10,26,10].concat(chunk("IHDR",be(w).concat(be(S),[8,6,0,0,0])),chunk("IDAT",compress(raw)),chunk("IEND",[])))}
const dir=new URL('../web/assets/carinho-v89-11/',import.meta.url);mkdirSync(dir,{recursive:true});for(const k of ["chuva","mao","abraco","beijos","explosao"])writeFileSync(new URL(k+'_12x128.png',dir),png(k));
