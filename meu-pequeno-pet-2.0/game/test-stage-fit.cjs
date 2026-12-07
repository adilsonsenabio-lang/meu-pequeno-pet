const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const style=()=>({values:{},setProperty(k,v){this.values[k]=v;}});
const stage={style:style()},canvas={width:288,height:288,style:style(),closest:()=>stage};let calls=0;
const ctx=vm.createContext({window:{},document:{getElementById:()=>canvas},refresh:()=>calls++});
vm.runInContext(fs.readFileSync(__dirname+'/stage-fit.js','utf8'),ctx);
const fit=ctx.window.PetStageFit;
assert.equal(canvas.width,432);assert.equal(canvas.height,432);assert.equal(calls,1);
assert(Math.abs(parseFloat(canvas.style.values['--pet-buffer-size'])-180)<1e-8);
assert(Math.abs(parseFloat(canvas.style.values['--pet-buffer-size'])/canvas.width-120/288)<1e-8);
assert(Math.abs(fit.ground-93.56666666666666)<1e-8);
assert(Math.abs(fit.anchor(432).y*432-286)<1e-8);
assert(Math.abs(parseFloat(canvas.style.values['--pet-anchor-y'])+286/432*100)<1e-8);
for(const [x,y] of [[15,92],[50,93],[85,95]]){fit.position(stage,x,y);assert.equal(stage.style.values['--pet-x'],x+'%');assert.equal(stage.style.values['--pet-ground'],y+'%');assert.equal(canvas.width,432);}
assert.throws(()=>fit.position(stage,NaN,90));
const html=fs.readFileSync(__dirname+'/index.html','utf8');assert(html.includes('tmp.width=tmp.height=288'));assert(html.includes('c.width=3456;c.height=576'));assert(html.includes('c.width=c.height=576'));
console.log('PASS buffer 432, scale invariant, ground invariant, independent world anchor, export dimensions');
