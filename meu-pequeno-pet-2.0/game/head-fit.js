/* Production head mounting, V0.2.2: original indexed sprites and source DOM remain untouched. */
(()=>{'use strict';
const originalEarLayout=earLayout,originalHairBitmap=hairBitmap,originalDrawHair=drawHair;
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const headAt=(a,x,y)=>{const h=a.head,u=x-a.hx,v=y-a.hy;return u>=0&&v>=0&&u<h.W&&v<h.H&&!!(h.original?+h.s.rows[v+h.s.top][u+h.s.left]:h.pixels[v*h.W+u]);};
const partAt=(q,x,y)=>!!(q&&x>=q.x&&y>=q.y&&x<q.x+q.W&&y<q.y+q.H&&q.pix[(y-q.y)*q.W+x-q.x]);
const horn=e=>ears[e.side].style>=3;
// Normal ears sit on the sides of the skull; the head and hair still occlude them.
// Preserve the original upright horn anchor for the hat aperture contract.
earLayout=function(a,i,m){return originalEarLayout(a,i,m).map(e=>{
 if(horn(e))return e;
 const p=ears[e.side],sign=e.side===0?1:-1,h=a.head;
 const ay=a.hy+clamp(Math.round(h.H*.43)+p.y,3,h.H-2);
 const row=clamp(ay-2,a.hy,a.hy+h.H-1);let edge=e.side===0?a.hx:a.hx+h.W-1;
 while(edge>=a.hx&&edge<a.hx+h.W&&!headAt(a,edge,row))edge+=sign;
 const ax=clamp(edge+sign*Math.max(2,Math.round(e.W*.12))+p.x,-68+e.anchor,212-e.W+e.anchor);
 return {...e,ax,ay,x:ax-e.anchor,y:ay-e.H};
 });};
// Lift only the bird tuft; find the best crown contact using its existing alpha mask.
// Manual Y is applied after the automatic correction, not reset on selection.
hairBitmap=function(a,i,m){const q=originalHairBitmap(a,i,m);if(!q||!HAIR_ART[hair.style]?.label.endsWith('Topete de ave'))return q;
 const center=a.nx,half=Math.max(2,Math.round(a.head.W*.20)),crown=[];
 for(let x=center-half;x<=center+half;x++){let y=a.hy;while(y<a.hy+a.head.H&&!headAt(a,x,y))y++;if(y<a.hy+a.head.H)for(let j=0;j<2;j++)if(headAt(a,x,y+j))crown.push([x,y+j]);}
 const manual=hair.y+2,base={...q,y:q.y-manual};let best=0,bestScore=-Infinity;
 for(let lift=0;lift<=Math.min(10,Math.max(4,Math.round(a.head.H*.19)));lift++){
  const candidate={...base,y:base.y-lift};const coverage=crown.reduce((n,[x,y])=>n+Number(partAt(candidate,x,y)),0);let contact=0;
  for(let j=0;j<candidate.pix.length;j++)if(candidate.pix[j]&&headAt(a,candidate.x+j%candidate.W,candidate.y+Math.floor(j/candidate.W)))contact++;
  if(!contact)continue;const score=coverage*100+Math.min(contact,30)-Math.abs(lift-5);if(score>bestScore){bestScore=score;best=lift;}
 }
 return {...q,y:q.y-best};
};
// Repaint the exposed horn section in front of hair, but keep its root behind
// the skull and keep hats in the original later layer (including horn apertures).
drawHair=function(ctx,a,i,m){originalDrawHair(ctx,a,i,m);if(hair.style<0)return;
 for(const e of earLayout(a,i,m).filter(horn)){const root=e.ay-Math.max(2,Math.round(e.H*.18));for(let j=0;j<e.pix.length;j++){const v=e.pix[j];if(!v)continue;const x=e.x+j%e.W,y=e.y+Math.floor(j/e.W);if(y>=root&&headAt(a,x,y))continue;ctx.fillStyle=`rgb(${e.palette[v-1].join(',')})`;ctx.fillRect(x,y,1,1);}}
};
window.PetHeadFit={version:'0.2.2',headAt,partAt,originalEarLayout,originalHairBitmap};
})();
