// Confetes originais V89.12: 12 quadros RGBA 128px, geração reproduzível.
import {mkdirSync,writeFileSync} from 'node:fs';
function makeFrame(f){
 const W=128,a=new Uint8Array(W*W*4),cols=[[255,214,108],[255,136,184],[125,233,219],[176,159,255],[131,207,255],[255,244,190]];
 function p(x,y,c,alpha=255){x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<W){const i=(y*W+x)*4;a.set([...c,alpha],i)}}
 function star(x,y,s,c,alpha){for(let dy=-s-1;dy<=s+1;dy++)for(let dx=-s-1;dx<=s+1;dx++){const inside=(Math.abs(dx)+Math.abs(dy)<=s+1&&(Math.abs(dx)<=1||Math.abs(dy)<=1||Math.abs(dx)+Math.abs(dy)<=s-1));if(inside)p(x+dx,y+dy,[66,47,87],alpha)}for(let dy=-s;dy<=s;dy++)for(let dx=-s;dx<=s;dx++){if((Math.abs(dx)+Math.abs(dy)<=s)&&(Math.abs(dx)<=1||Math.abs(dy)<=1||Math.abs(dx)+Math.abs(dy)<=s-2))p(x+dx,y+dy,dy<0?[Math.min(255,c[0]+32),Math.min(255,c[1]+32),Math.min(255,c[2]+32)]:c,alpha)}p(x,y,[255,251,232],alpha)}
 if(f===11)return a;
 const t=f/10,e=1-Math.pow(1-t,1.8),alpha=Math.round(255*(t<.58?1:Math.max(0,(1-t)/.42)));
 if(f<4){const rad=4+f*4;for(let j=0;j<24;j++){let an=j*Math.PI/12;p(64+Math.cos(an)*rad,64+Math.sin(an)*rad,cols[j%6],Math.round(235*(1-f/4)))}star(64,64,Math.max(2,5-f),cols[0],255)}
 for(let j=0;j<12;j++){let angle=j*Math.PI/6+.17+((j%3)-1)*.09,dist=(j%2===0?51:36)*e+6;let x=64+Math.cos(angle)*dist,y=64+Math.sin(angle)*dist+8*t*t;let s=Math.max(1,Math.round((j%3===0?5:3)*(1-.52*t)));star(x,y,s,cols[j%6],alpha);if(f>=2&&f<10){let tx=64+Math.cos(angle)*(dist-7),ty=64+Math.sin(angle)*(dist-7)+8*t*t;p(tx,ty,cols[(j+2)%6],Math.round(alpha*.65));p(tx+1,ty,cols[(j+2)%6],Math.round(alpha*.65))}}
 return a;
}
function be(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255]}
function crc(a){let c=0xffffffff;for(const v of a){c^=v;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}
function chunk(t,d){let a=Array.from(t,x=>x.charCodeAt(0)).concat(Array.from(d));return be(d.length).concat(a,be(crc(a)))}
function compress(raw){let out=[],acc=0,bits=0;function bit(v,n){acc|=v<<bits;bits+=n;while(bits>=8){out.push(acc&255);acc>>>=8;bits-=8}}function rev(x,n){let r=0;for(let i=0;i<n;i++){r=(r<<1)|(x&1);x>>>=1}return r}function sym(x){let v,n;if(x<144){v=48+x;n=8}else if(x<256){v=400+x-144;n=9}else if(x<280){v=x-256;n=7}else{v=192+x-280;n=8}bit(rev(v,n),n)}const L=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],E=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];bit(1,1);bit(1,2);for(let i=0;i<raw.length;){let n=0;if(i&&raw[i]===raw[i-1])while(n<258&&i+n<raw.length&&raw[i+n]===raw[i-1])n++;if(n>=3){let k=L.length-1;while(L[k]>n)k--;sym(257+k);if(E[k])bit(n-L[k],E[k]);bit(0,5);i+=n}else{sym(raw[i]);i++}}sym(256);if(bits)out.push(acc&255);let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521}return[0x78,1].concat(out,be((b<<16)|a))}
function png(){const W=1536,H=128,frames=Array.from({length:12},(_,i)=>makeFrame(i)),raw=new Uint8Array((W*4+1)*H);for(let y=0;y<H;y++)for(let f=0;f<12;f++)raw.set(frames[f].subarray(y*512,(y+1)*512),y*(W*4+1)+1+f*512);return Uint8Array.from([137,80,78,71,13,10,26,10].concat(chunk("IHDR",be(W).concat(be(H),[8,6,0,0,0])),chunk("IDAT",compress(raw)),chunk("IEND",[])))}
const dir=new URL('../web/assets/confetes-v89-12/',import.meta.url);mkdirSync(dir,{recursive:true});writeFileSync(new URL('click_12x128.png',dir),png());
