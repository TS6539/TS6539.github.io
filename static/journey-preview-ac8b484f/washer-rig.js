/* Duet-reference action restoration. Two different people in the two car-wash shots.
   72 single photographic meshes at 24 fps, no pedestrian walk cycle.
   Stable foot and bucket raster, animated torso load and length-constrained arm. */
(function(){
'use strict';
const frames=72;
window.J32ACT.dadwash_rig={
 c:12,n:frames,w:288,h:353,ax:43.2,m:196.55,foot:349,loop:true,
 q:Array.from({length:frames},(_,i)=>[i,1]),cycleSeconds:3
};
if(!window.J32Camera8)throw Error('Washer rig expects the Duet camera restoration first.');
const bind8=J32Camera8.bind;
J32Camera8.bind=function(looks){
 bind8(looks);
 let opening=0,later=0;
 for(const e of looks){
  const s=e.p;if(!s||!s.go)continue;
  if(e.id==='B1'){
   let p=(s.pin||[]).find(x=>x.f==='p30a');
   if(!p)throw Error('Duet opening car washer pin was not restored');
   p.mv={f:'p30a_rig',n:frames,c:12,single:true};
   p.seq=[[1,3]];  // Contact occlusion: reference frame is the same planted shoe pair.
   p.ph=0;p.pad=0;p.tone=s.dayGrade||s.tone||'none';
   // Replacement green car sits slightly closer than the old painted mask.
   // Feet on the near side of its wheel contact, and foreground sort after the car.
   p.y=.940;p.o=.938;
   opening++;
  }
  if(e.id==='B7')for(const a of s.A||[])if(a.act)for(const action of a.act)
   if(action[1]==='wash9'||action[1]==='dadwash'){
    action[1]='dadwash_rig';later++;
   }
 }
 if(opening!==1||later!==1)throw Error('Unexpected washer rig scene count: '+opening+'/'+later);
};
})();
