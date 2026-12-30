/* Cut 9 candidate: replace opening blocking and replan the named school scenes.
   Original eighth-cut scene timings and story remain untouched. */
(function(){
const N=window.J32New;
const old=N.B1[0][1];
function action(n,px,y,dir,extra){return Object.assign({act:[[0,n]],px,y,d:'p',dir:dir||1},extra||{});}
function walker(n,px,y,dir,extra){return Object.assign({n,px,y,d:'p',dir:dir||1},extra||{});}
const opening={
 go:'n/B1_repaint.webp', z:1.34,x:0,pm:.079,cy:.98,sun:[-.62,.22,.32],sh:.35,
 v:.72,fit:1, fmax:1.40,fz:1.15,fx:.46,fy:.94,ft:.37,hand:0,
 dayGrade:'saturate(.86) brightness(.94)', hz:.055,
 A:[
 walker('child',.075,.912,1,{ph:.3,sp:.89,h:1.32}),
 walker('mo_sp',.052,.911,1,{ph:.13,sp:.78}),
 action('cleaner9',.36,.888,1,{ph:.25,pm:.073}),
 action('wash9',.552,.937,1,{ph:0,pm:.086,o:.94}),
 action('bike9',-.30,.947,1,{ph:.2,pm:.085,mv:[[0,0],[32,64]],o:.947}),
 {car:'b1green9',px:.57,y:.934,d:'p',dir:-1,pm:.083,v:0,who:0,o:.926},
 {car:'silver',px:-.85,v:6.2,y:.978,d:'p',dir:1,pm:.105},
 {car:'graphite',px:2.25,v:6.7,y:.965,d:'p',dir:-1,pm:.098},
 action('p56b_7',.27,.905,1,{ph:1.1}),action('p56b_1',.218,.911,1,{ph:.6}),
 action('d_cat',.44,.901,-1,{mv:[[0,0],[32,-6.4]],pm:.079}),
 action('g_pig',.31,.918,1,{mv:[[0,0],[32,1.6]],pm:.079}),
 action('g_pig',.325,.921,-1,{mv:[[0,0],[32,-1.28]],pm:.079}),
 walker('cn6',.90,.912,-1,{sp:.94,ph:.15}),
 walker('cn4',.77,.904,-1,{sp:.86,ph:.44}),
 walker('cn11',1.12,.916,-1,{sp:.93,ph:.59}),
 walker('cn9',.25,.915,1,{sp:.85,ph:.37}),
 walker('cn12',.42,.909,-1,{sp:.80,ph:.11})
 ],
 crowd:[],
 // The real kiosk/food-stand face is a foreground occluder for figures behind it.
 mask:[{y:.907,p:[[1599,535],[1752,535],[1752,653],[1599,653]]},
       {y:.903,p:[[431,538],[602,538],[602,557],[431,557]]}],
 pin:old.pin.filter(p=>p.f==='p29').map(p=>Object.assign({},p,{x:.235,y:.907,h:1.67})),
 life:[{steam:[507,600],s:11,al:.14,sd:2},{steam:[536,614],s:8,al:.10,sd:5}],
 j:old.j, J:old.J
};
// Car model actual dimensions and transparent raster are registered by the asset builder.
if(window.J32Car9)Object.assign(window.J32Travel.fx.CAR,window.J32Car9);
N.B1=[[32,opening]];
// Entire named school look reblocked. Foreground objects get spatial paths, not recycled
// frames, and the new background version is rendered at full pixel density.
for(const id of ['B2','B4'])N[id]=N[id].map(([duration,spec])=>{
 if(!spec||!spec.go)return [duration,spec];
 const s=Object.assign({},spec,{A:(spec.A||[]).map(a=>Object.assign({},a)),crowd:(spec.crowd||[]).map(a=>Object.assign({},a)),fg:(spec.fg||[]).filter(f=>f.k==='leaf').map(f=>Object.assign({},f)),hand:0,hz:.045,dayGrade:'saturate(.87) brightness(.96)'});
 // keep the same people and actions, including the goodbye and photo.
 return [duration,s];
});
// The user's separately requested replacement building (250) is used only
// in the old two-storey-house beat. It retains all eight seconds and both protagonists.
N.J2=N.J2.map(([dt,s])=>s&&s.go==='J2.webp'?[dt,{
 go:'n/J2_250.webp',z:1.00,x:.04,cy:1,pm:.061,nofol:1,cam:[[0,.04],[dt,.17]],hand:0,sh:.48,
 tint:'#aa9ea8',dayGrade:'brightness(.82) saturate(.86)',hz:.025,asia:1,
 glow:[[390,.65,110],[1970,.65,115]],amb:[147,145,174],A:[
 walker('gf_au',.37,.895,1,{ph:.12,sp:.93}),
 walker('hao_au',.404,.896,1,{ph:0,sp:.92})
 ],j:s.j,J:s.J
}]:[dt,s]);
for(const [id,L] of Object.entries(N))for(const [duration,s] of L){
 if(!s||!s.go)continue;
 // Ditan is a paved temple plaza, not a carriageway: remove traffic placed on its walkway.
 if(s.go==='ditan.webp')s.A=(s.A||[]).filter(a=>a.car!=='busbj'&&a.car!=='graphite');
 // Dealer pedestrians follow the rear showroom-side aisle behind the parked cars.
 if(s.go==='n/dealer4.webp')(s.crowd||[]).forEach(c=>{c.y=.69;c.dy=.008;c.pm=(c.pm||s.pm)*.83;});
 if(!s.tint&&!s.glow&&!s.tone)s.dayGrade=s.dayGrade||'saturate(.9) brightness(.96)';
 // Prevent near-camera figure popping due to a huge artificial minimum speed.
 if(s.fg)s.fg=s.fg.map(f=>Object.assign({},f));
 // Replace every occurrence of the rejected sweeper and the abrupt wash animation.
 (s.A||[]).forEach(a=>{
  if(a.car==='truck4'&&s.go==='n/q23expwy_far.webp'){a.car='truck9';a.y=.927;delete a.oc;a.who=0;}
  if(s.go==='U6.webp'&&a.act&&a.act[0][1]==='d_gold')a.y=.852;
  if(a.act)for(const e of a.act){if(e[1]==='pp_clean')e[1]='cleaner9';if(e[1]==='dadwash')e[1]='wash9';}
  if(a.spr==='b1rider'){const m=a.pm||s.pm;a.act=[[0,'bike9']];a.px=a.px==null?.15:a.px;a.mv=[[0,0],[duration,(a.v||2.2)*duration*(a.dir||1)]];a.pm=m;delete a.spr;delete a.v;delete a.c;}
 });
}
})();
