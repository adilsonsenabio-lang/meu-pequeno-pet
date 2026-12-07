/* Runtime viewport only: larger buffer, unchanged pixel scale and ground anchor.
   Canonical 288 render/576 export remain in the frozen DOM. */
(()=>{'use strict';
 const LOGICAL=288, DISPLAY=432, GROUND=142, ORIGIN=72;
 const scale=1.2/LOGICAL; // Original CSS: 200% width * .60 scale.
 const anchor=(size)=>({x:.5,y:(Math.floor((size-144)/2)+GROUND)/size});
 const cssSize=DISPLAY*scale*100;
 // Preserve exactly the former ground position (-50% + 200% * transform).
 const ground=(-.5+2*(.68+.60*((ORIGIN+GROUND)/LOGICAL-.68)))*100;
 function position(stage,x=50,y=ground){
   if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('posição inválida');
   stage.style.setProperty('--pet-x',x+'%');stage.style.setProperty('--pet-ground',y+'%');
 }
 const c=document.getElementById('modified'),stage=c.closest('.stage'),a=anchor(DISPLAY);
 c.width=c.height=DISPLAY;
 c.style.setProperty('--pet-buffer-size',cssSize+'%');
 c.style.setProperty('--pet-anchor-y',(-a.y*100)+'%');
 position(stage);
 window.PetStageFit=Object.freeze({logical:LOGICAL,display:DISPLAY,scale,anchor,ground,position});
 refresh();
})();
