/* Shared 2D gait retarget. Source gait textures, measured stride, grounded stance, continuous world path. */
(function(){
 const D=window.J32GaitData;
 const wrap=x=>((x%1)+1)%1;
 function sample(n,seconds,speed,stature,phase,standIndex){
  const m=D[n]||{height:391,ground:441,strideRatio:.62,foot:null,contacts:null};
  const stride=Math.max(.2,stature*m.strideRatio),cycles=speed/stride,u=wrap((phase||0)+seconds*cycles);
  const fr=standIndex==null?Math.floor(u*96+1e-8)%96:standIndex%96;
  return {u,fr,cycles,foot:m.foot?m.foot[fr]:m.ground,m,contacts:m.contacts?m.contacts[fr]:[]};
 }
 window.J32Gait={sample,data:D};
})();
