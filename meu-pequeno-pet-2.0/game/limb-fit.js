/* V0.2.3 production proportions. Frozen DOM sprites and release are unmodified. */
(function(root){'use strict';
const defaults={arms:115,legs:120},revision=1;
function migrateAppearance(a,rev){if(!a||rev===revision)return a;const next=JSON.parse(JSON.stringify(a));for(const key of Object.keys(defaults))for(const p of next[key]||[])if(p.length===100)p.length=defaults[key];return next;}
// Keep the existing sole/ground contract at 142. Add only the room required by
// requested extra length; the torso and head move together relative to the feet.
function extraSpace(baseSpace,desired,ratio){return Math.max(0,Math.ceil(Math.min(desired,Math.min(baseSpace,desired/ratio)*ratio)-baseSpace));}
const api={defaults,revision,migrateAppearance,extraSpace};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}root.PetLimbFit=api;
for(const key of ['arms','legs'])for(const p of key==='arms'?arms:legs)p.length=defaults[key];
const priorLayout=layout;let rise=0,cache=new WeakMap(),lastKey='';
const down=LEG_ART.map(art=>{let n=1;for(const f of art.frames)for(let k=0;k<f.length;k++)if(f[k])n=Math.max(n,Math.floor(k/64)-10);return n;});
function recalc(cfg=config){const key=JSON.stringify([cfg,legs.map(p=>[p.style,p.length,p.size,p.spacing])]);if(key===lastKey)return;lastKey=key;let next=0;
 for(const m of ['dom','classic'])for(let side=0;side<2;side++){const p=legs[side];if(p.style<0||p.length<=100)continue;let space=Infinity;for(let j=0;j<6;j++)space=Math.min(space,142-hip(priorLayout(j,cfg,m),side,p).y);const desired=.68*priorLayout(0,cfg,m).body.H/40*p.size/120*p.length/100*down[p.style];next=Math.max(next,extraSpace(space,desired,p.length/100));}
 if(next!==rise){rise=next;cache=new WeakMap();hatCycleKey='';fittedHairCache.clear();faceViewKey='';snoutKey='';for(const map of v22Maps)map.clear();}
}
layout=function(i,cfg,m='dom'){const a=priorLayout(i,cfg,m);if(!rise)return a;if(!cache.has(a))cache.set(a,{...a,by:a.by-rise,ny:a.ny-rise,hy:a.hy-rise});return cache.get(a);};
const oldRefresh=refresh;refresh=function(){recalc();return oldRefresh();};
// Reset selected parts to the new defaults; never reset unrelated customization.
const ar=$('arm_reset'),lr=$('leg_reset'),all=$('reset');const aReset=ar.onclick,lReset=lr.onclick,allReset=all.onclick;
ar.onclick=()=>{aReset();for(const i of armTargets())arms[i].length=defaults.arms;armSync();};
lr.onclick=()=>{lReset();for(const i of legTargets())legs[i].length=defaults.legs;legSync();};
all.onclick=()=>{allReset();for(const p of arms)p.length=defaults.arms;for(const p of legs)p.length=defaults.legs;armSync();legSync();};
api.rise=()=>rise;armSync();legSync();
})(typeof window==='undefined'?globalThis:window);
