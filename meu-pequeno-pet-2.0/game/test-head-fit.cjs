const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const l=fs.readFileSync(__dirname+'/index.html','utf8').split('\n');
const ctx=vm.createContext({window:{},console,Image:class {}});
// Execute the real source geometry and indexed art, without browser or simulated assets.
const src=[l[69].split(';document.documentElement')[0]+';',...l.slice(70,97),...l.slice(178,189),...l.slice(219,231),l[231]].join('\n');
vm.runInContext(src,ctx);vm.runInContext(fs.readFileSync(__dirname+'/head-fit.js','utf8'),ctx);
const result=vm.runInContext(`(()=>{
 const {headAt,partAt,originalEarLayout,originalHairBitmap}=window.PetHeadFit;
 let count=0,bird=0,birdGain=0,birdFully=0,minVisible=Infinity,failures=[],hornCount=0;
 function stats(a,q){let touch=0,visible=0;for(let j=0;j<q.pix.length;j++){if(!q.pix[j])continue;let x=q.x+j%q.W,y=q.y+Math.floor(j/q.W);if(headAt(a,x,y))touch++;else visible++;}return {touch,visible};}
 for(const shape of ['crown','original','round','soft','oval'])for(const size of [80,100,120])for(let f=0;f<6;f++){
 Object.assign(config.cabeca,{shape,size});const a=layout(f,config,'dom');
 for(let style=0;style<6;style++){
  for(const p of ears)Object.assign(p,earDefault(),{style});const before=originalEarLayout(a,f,'dom'),after=earLayout(a,f,'dom');
  for(const e of after){const o=before.find(x=>x.side===e.side);if(style>=3){if(JSON.stringify(e)!==JSON.stringify(o))failures.push(['horn changed',shape,size,f,style]);hornCount++;continue;}
   const s=stats(a,e);count++;minVisible=Math.min(minVisible,s.visible);if(!s.touch||!s.visible||e.ay<=o.ay||e.side===0&&e.ax>=o.ax||e.side===1&&e.ax<=o.ax)failures.push(['ear',shape,size,f,style,e.side,s,e.ax,o.ax,e.ay,o.ay]);}
 }
 Object.assign(hair,hairDefault(),{style:11});const old=originalHairBitmap(a,f,'dom'),q=hairBitmap(a,f,'dom');
 const crown=[];const half=Math.max(2,Math.round(a.head.W*.2));for(let x=a.nx-half;x<=a.nx+half;x++){let y=a.hy;while(y<a.hy+a.head.H&&!headAt(a,x,y))y++;if(y<a.hy+a.head.H)for(let j=0;j<2;j++)if(headAt(a,x,y+j))crown.push([x,y+j]);}
 const coverage=q=>crown.reduce((n,[x,y])=>n+Number(partAt(q,x,y)),0);let b=coverage(old),c=coverage(q);bird++;birdGain+=c-b;if(c===crown.length)birdFully++;
 if(q.y>old.y||shape==='crown'&&q.y===old.y||c<b||!stats(a,q).touch||JSON.stringify(q.pix)!==JSON.stringify(old.pix))failures.push(['bird',shape,size,f,b,c,crown.length,q.y,old.y]);
 }
 // Horn layer is rendered after hair but before drawHat; use a pixel recording context.
 Object.assign(config.cabeca,{...defaults(),size:120,shape:'crown'});Object.assign(hair,hairDefault(),{style:1});for(const p of ears)Object.assign(p,earDefault(),{style:3});
 const a=layout(0,config,'dom'),operations=[];drawHair({set fillStyle(c){this.c=c;},fillRect(x,y){operations.push([x,y,this.c]);}},a,0,'dom');
 let overlap=0,painted=0;const q=hairBitmap(a,0,'dom');for(const e of earLayout(a,0,'dom'))for(let j=0;j<e.pix.length;j++){let v=e.pix[j];if(!v)continue;let x=e.x+j%e.W,y=e.y+Math.floor(j/e.W);if(y>=e.ay-Math.max(2,Math.round(e.H*.18))&&headAt(a,x,y))continue;if(partAt(q,x,y)){overlap++;const last=operations.findLast(o=>o[0]===x&&o[1]===y);if(last?.[2]===\`rgb(\${e.palette[v-1].join(',')})\`)painted++;}}
 return {count,hornCount,minVisible,bird,birdGain,birdFully,overlap,painted,failures};
})()`,ctx);
console.log(JSON.stringify(result,null,2));assert.equal(result.failures.length,0);assert(result.overlap>0);assert.equal(result.painted,result.overlap);console.log('PASS geometry / horn layer / bird crown');
