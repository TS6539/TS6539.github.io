/* The camera is a person who walks beside him: close enough that he is always easy to find, a little left of the middle,
   with a light hand movement. Things near the camera slide past in front, out of focus. */
(function(){
var X=window.J32Travel,fx=X.fx,PATH=fx.PATH,CV=fx.CV,rnd=fx.rnd,draw0=X.draw,files0=X.files,A='assets/journey-32/';
var ACT={kitekid:1,board_wait:1,board_step:1,lax_meet:1,key_him:1,study:1,robe_walk:1,hood:1,hnl_meet:1,view_su:1,load_act:1,kix_meet:1,key_acc:1,key_bmw:1,smoke_him:1,cafe:1,snap_cam:1,snap_ph:1,bj_bye:1,hk_wait:1,hk_board:1,fx_bye:1,fx_go:1,ride:1,jr_wait:1,jr_board:1};
var DRV=/^(drv_|car_him|car_dad|px_him)/;
/* is this figure him? */
window.J32Me=function(a){if(a.nm)return false;if(a.act)return !!ACT[a.act[a.act.length-1][1]];return !a.car&&!a.spr&&!a.pin&&!a.mask&&(/^hao_(?!fa|mo)/.test(a.n||'')||a.n==='child');};
function meCar(a){return a.car&&a.who&&a.who!==0&&a.who.some(function(e){return DRV.test(e[0]);});}
function cam(s,w,hh,t,len,W){return s.jam?fx.WARP(t,len,s.jam):s.cam?(PATH(s.cam,t)-s.cam[0][1])*W/(s._v*s._pm*hh||1):t;}
function HX(s,w,hh,t,len,W){var tw=cam(s,w,hh,t,len,W),cp=s._v*s._pm*hh*tw,cf=s._v*(s.fm||s._pm)*hh*tw,b=null,B=-1;if(s.fgond){var ge=s.life.filter(function(e){return e.gond;})[0],gu=.05+.5*t/len,H_=h2_(s,hh),z_=s.z||1;return {x:gu*W-(s.x||0)*W-cp,y:(ge.cab(gu)+.09)*z_-(z_-1)*(s.cy==null?1:s.cy),car:1};}
 (s._P||[]).forEach(function(a){var pr=a.foc?9:J32Me(a)?(a.act?3:2):meCar(a)?1:0;if(!pr||pr<=B)return;var f=a.act?(a.from||a.act[0][0]):(a.t0||0);if(t<f-1e-6||a.end!=null&&t>=a.end)return;
  if(pr===1&&a.who&&!a.who.some(function(e){return DRV.test(e[0])&&(e[4]==null||t>=e[4])&&(e[5]==null||t<e[5]);}))return;
  var pm=a._pm*hh,x=a.x*hh-(a.d!=='p'?cf:cp)+(a.act?(a.mv?PATH(a.mv,t)*pm:0):a.car?(a.dir||1)*(a.mv?PATH(a.mv,t):(a.v||0)*tw)*pm+fx.CAR[a.car].m*pm/2:(a.dir||1)*a._v*pm*(t-(a.t0||0)));B=pr;b={x:x,y:a.go_&&a._y0!=null?a._y0:a.yv?PATH(a.yv,t):a.y,pm:a._pm,car:!!a.car,act:a.act};});return b;}
function h2_(s,hh){return hh*(1-(s.up||0));}
function wob(t,k){return .5*Math.sin(t*1.9+k)+.3*Math.sin(t*3.3+k*2.1)+.2*Math.sin(t*.83+k*3.7);}
/* out of focus things close to the camera, painted once */
var SP={};
function soft(key,w,h,b,f){var v=SP[key];if(v)return v;var u=document.createElement('canvas');u.width=w;u.height=h;var g=u.getContext('2d');f(g,w,h);v=SP[key]=document.createElement('canvas');v.width=w;v.height=h;var o=v.getContext('2d');o.filter='blur('+b+'px)';o.drawImage(u,0,0);return v;}
var PAL={sage:['#6e6a4c','#8a835c','#a79d74','#56533b','#b9ab82'],dark:['#0c1018','#121722','#181d28','#0a0d14','#20242c'],green:['#31431f','#4c6327','#6f8636','#93a552','#25331a'],autumn:['#8a5a1c','#c58a26','#e1b23e','#a3742a','#5d451d'],spring:['#d99fae','#f0c6cf','#fae3e6','#b9788b','#7c5a55'],night:['#11161a','#1a221f','#232c24','#0d1114','#2c3327'],palm:['#2f4326','#506a34','#7a8f49','#20301c','#94a35c'],snow:['#cfd6dc','#e6ebef','#8f8478','#6f665c','#f4f6f8']};
function leaf(kind,j){return soft('leaf'+kind+j,560,300,4.5,function(g,w,h){var P=PAL[kind]||PAL.green;g.strokeStyle='rgba(44,34,26,.9)';g.lineCap='round';for(var b=0;b<4;b++){g.lineWidth=9-b*1.6;g.beginPath();g.moveTo(w*(.5+.06*b),-10);g.quadraticCurveTo(w*(.5+(rnd(b+j*7)-.5)*.5),h*.25,w*(.12+.25*b+.06*rnd(b+3)),h*(.34+.28*rnd(b+j)));g.stroke();}
 for(var i=0;i<210;i++){var u=rnd(i*3.1+j*11),v=Math.pow(rnd(i*5.7+j*3),1.35),e=1-Math.pow(Math.abs(u-.5)*2,2.2);if(v>e*.98)continue;var x=w*(.05+.9*u),y=h*v*.86,r=9+13*rnd(i*2.3);g.save();g.translate(x,y);g.rotate(rnd(i)*6.3);g.fillStyle=P[Math.floor(rnd(i*9.1)*5)];g.globalAlpha=.86;g.beginPath();g.ellipse(0,0,r,r*.46,0,0,7);g.fill();g.restore();}});}
function post(kind){return soft('post'+kind,120,700,5,function(g,w,h){var q=g.createLinearGradient(w*.28,0,w*.72,0),d=kind==='night';if(kind==='trunk'){q.addColorStop(0,'#75675a');q.addColorStop(.3,'#5d5045');q.addColorStop(1,'#2c2520');g.fillStyle=q;g.beginPath();g.moveTo(w*.2,h);g.bezierCurveTo(w*.3,h*.6,w*.24,h*.3,w*.3,0);g.lineTo(w*.74,0);g.bezierCurveTo(w*.7,h*.3,w*.78,h*.6,w*.84,h);g.fill();g.globalCompositeOperation='source-atop';for(var i=0;i<150;i++){g.fillStyle=i%3?'rgba(30,24,20,.34)':'rgba(170,154,134,.26)';g.fillRect(w*(.2+.6*rnd(i*3.7)),h*rnd(i*5.9),3+7*rnd(i),30+80*rnd(i+4));}g.globalCompositeOperation='source-over';}else{q.addColorStop(0,d?'#3a3a44':'#7e8488');q.addColorStop(.35,d?'#22222b':'#565c61');q.addColorStop(1,d?'#0f0f15':'#2e3338');g.fillStyle=q;g.fillRect(w*.34,0,w*.32,h);}});}
var OP_={'138_8':.34,'139_5':.14,'139_10':.45};function NV_(e,v0,W,hh){var tall=(e.y||1.06)-e.h<.60,o=W*(OP_[e.n]||1);return Math.max(v0*(e.v||1.7),hh*(tall?(o+.10)/.46:Math.min(.95,(o+.10)/.62)));}X.NV=NV_;X.HX=function(){return HX.apply(null,arguments);};
function front(c,w,hh,s,t,len,q,v0){(s.fg||[]).forEach(function(e,j){var sg=e.v||(e.k==='leaf'?2.1:e.k==='man'?2.1:3.6),k=hh/704,x,im,W_,H_;
  if(e.k==='man'){var D=e.dir||-1,cyc=1.02,ht=hh*(e.h||1.16),v=v0*sg-D*cyc*(fx.RAT[e.n]||.62)*ht;
   x=w*.42+(e.t-t)*v;im=fx.F(q,e.n);if(!q.has(im))return;
   var gait=J32Gait.sample(e.n,t,cyc*(fx.RAT[e.n]||.62)*1.73,1.73,rnd(j),null),cw=im.naturalWidth/12,ch=im.naturalHeight/8,fr=gait.fr,m=gait.m,kk=ht/m.height,W_=cw/ch*470*kk,foot=gait.foot;
   if(x<-W_||x>w+W_)return;c.save();c.translate(x,hh*(e.y||1.22));c.scale(D<0?-1:1,1);c.imageSmoothingQuality='high';c.filter='blur('+(1.25*k).toFixed(2)+'px) brightness('+(e.b||.80)+') saturate(.85)';c.drawImage(im,(fr%12)*cw,Math.floor(fr/12)*ch,cw,ch,-W_/2,-foot*kk,W_,470*kk);c.restore();return;}
  if(e.k==='strip'){window.J32Travel.strip(c,w,hh,e,t,v0,q);return;}
  if(e.k==='cut'){im=q.img(A+'cut/'+e.n+'.webp');if(!q.has(im))return;H_=hh*e.h;W_=H_*im.naturalWidth/im.naturalHeight*(e.wx||1);var v3=NV_(e,v0,W_/hh,hh);x=w*.42+(e.t-t)*v3;if(x<-W_||x>w+W_)return;var bl_=(e.bl==null?1.6:e.bl)*k,sm_=v3/24*.45,pd=Math.ceil(bl_*3+sm_+2),K_=e.n+'|'+Math.round(W_)+'|'+Math.round(sm_)+(e.f||''),u_=SP[K_];if(!u_){var a_=document.createElement('canvas');a_.width=Math.ceil(W_)+2*pd;a_.height=Math.ceil(H_)+2*pd;var g_=a_.getContext('2d');g_.filter='blur('+bl_.toFixed(2)+'px)'+(e.f?' '+e.f:'');g_.imageSmoothingQuality='high';g_.drawImage(im,pd,pd,W_,H_);u_=document.createElement('canvas');u_.width=a_.width;u_.height=a_.height;g_=u_.getContext('2d');g_.globalCompositeOperation='lighter';var N_=Math.max(1,Math.min(16,Math.round(sm_/1.5)));g_.globalAlpha=1/N_;for(var i_=0;i_<N_;i_++)g_.drawImage(a_,N_>1?sm_*(i_/(N_-1)-.5):0,0);SP[K_]=u_;}c.drawImage(u_,x-W_/2-pd,hh*(e.y||1.06)-H_-pd);return;}
  if(e.k==='bush'){im=leaf(e.c||'green',j%3);var v=v0*(e.v||1.35),G=w*(e.gap||1.7),X=((e.o||0)*w+G*4-(v*t)%(G*4)),n;for(n=-1;n<5;n++){var r=rnd(n*7.3+j*3+1),X1=X+(n+.5*r)*G-G*2,W2=w*(e.w||.30)*(.7+.6*r),H2=W2*.5,sm=Math.min(W2*.5,v/48);if(X1<-W2*1.4||X1>w+W2*1.4)continue;for(var q_=0;q_<5;q_++){c.save();c.globalAlpha=1/(q_+1)*(q_?1:.95);c.translate(X1+(q_/4-.5)*sm,hh*1.02);c.scale(1,-1);c.drawImage(im,-W2/2,-H2*(1-(e.up==null?.62:e.up)),W2,H2);c.restore();}}return;}
  x=w*.42+(e.t-t)*Math.max(v0,hh*.075)*sg;
  if(e.k==='leaf'){im=leaf(e.c||'green',j%3);W_=w*(e.w||.42);H_=W_*im.height/im.width;if(x<-W_||x>w+W_)return;c.save();c.translate(x,-H_*(e.up==null?.30:e.up));c.rotate(.02*Math.sin(t*1.1+j)+.011*Math.sin(t*2.7+j*2));c.transform(1,0,.03*Math.sin(t*1.6+j),1,0,0);c.drawImage(im,-W_/2,0,W_,H_);c.restore();return;}
  if(e.k==='mist'){if(window.J32Air)J32Air.steam(c,w*e.x-(t*v0*.8)%(w*1.6)+(t*v0*.8>w*1.6*0?0:0),hh*(e.y||1.05),hh*(e.w||.9),hh*(e.h||.9),t+(e.ph||0),e.al||.8,e.sd||3,.35,e.col);return;}
  im=post(e.k==='trunk'?'trunk':e.c||'post');W_=hh*(e.w||(e.k==='trunk'?.30:.11));if(x<-W_||x>w+W_)return;c.save();c.translate(x,hh*.5);c.rotate(e.k==='trunk'?.02*(j%2?1:-1)+.012:0);c.drawImage(im,-W_/2,-hh*.54,W_,hh*1.08);c.restore();});}
/* leaves let go one by one and drift down through the whole picture, small ones far away, a few large soft ones near the camera */
function FALL(c,w,hh,s,t,v){for(var j=0;j<20;j++){var nr=j>16,T=(nr?3.4:6.5)+2.5*rnd(j*3.3),u=t/T+rnd(j*2.3),a=u%1,cn=Math.floor(u),d=nr?1.7:.55+.5*rnd(j*4.1),x=((rnd(j*5.1+cn*3)*1.5-t*v*d/w*.7-a*.10)%1.3+1.3)%1.3*w-w*.12+w*.018*Math.sin(a*9+j),y=hh*(-.05+1.08*a)*(nr?1:.93),z=hh*(nr?.019:.0078)*(.7+.6*rnd(j+9)),r=a*(6+5*rnd(j))+j;
 c.save();c.globalAlpha=(nr?.62:.95)*Math.min(1,a*14,(1-a)*10);c.translate(x,y);c.rotate(r);if(nr)c.filter='blur('+(hh*.0022).toFixed(1)+'px)';if(X.leaf(c,null,s.fall,j,r+t*.9,z*1.35,0,t)){c.restore();continue;}c.scale(1,.30+.6*Math.abs(Math.sin(r*1.3+t*2.2)));c.fillStyle=s.fall[j%s.fall.length];c.beginPath();c.moveTo(-z,0);c.quadraticCurveTo(0,-z*.8,z,0);c.quadraticCurveTo(0,z*.8,-z,0);c.fill();c.restore();}}
X.files=function(s){var f=files0.apply(X,arguments);if(s.fall)f.push(A+'q2/leaves.webp');(s.fg||[]).forEach(function(e){if(e.k==='cut')f.push(A+'cut/'+e.n+'.webp');if(e.k==='strip')e.strip.forEach(function(p){f.push(A+'cut/'+p[0]+'.webp');});if(e.k==='man'){var n=A+'walk/'+e.n+(/^(hao|gf)_/.test(e.n)?'96':'h')+'.webp';if(f.indexOf(n)<0)f.push(n);}});return f;};
X.draw0=draw0;
X.draw=function(c,w,hh,s,t,len,q){if(s.nofol){draw0(c,w,hh,s,t,len,q);return;}
 var o=q.img(A+s.go);
 var ref8=window.J32Camera8&&J32Camera8.frame(s,w,hh,t,len);
 if(ref8){
  var Z=ref8.Z,w2=ref8.w2,h2=ref8.h2,g=CV('fol',w2,h2);fx.plan(s,w2,h2,len,o);
  var W=fx.W_(s,h2,o),N=ref8.N,sx=ref8.sx,sy=ref8.sy,car=ref8.car,ox=ref8.ox,oy=ref8.oy;
  window.J32VT=ref8.vt;window.J32HP=ref8.hp;
 }else{
 if(!s._fz){fx.plan(s,w,hh,len,o);var z0=1.03,m=0;(s._P||[]).forEach(function(a){if(J32Me(a))m=Math.max(m,a._pm*(a.n==='child'||a.act&&a.act[0][1]==='kitekid'?1.28:1.73));});if(m)z0=Math.max(1.03,Math.min(s.fmax||1.6,(s.ft||.43)/m));s._fz=s.fz||z0;}
 var Z=s._fz,w2=Math.ceil(w*Z),h2=Math.ceil(hh*Z),g=CV('fol',w2,h2);fx.plan(s,w2,h2,len,o);
 var W=fx.W_(s,h2,o),N=0,sx=0,sy=0,car=0;var KW=s.win||29;for(var i=-KW;i<=KW;i++){var h=HX(s,w2,h2,Math.max(0,Math.min(len,t+i/24+.0009)),len,W),w_=1+Math.cos(i*Math.PI/(KW+1));if(h){N+=w_;sx+=h.x*w_;sy+=h.y*h2*w_;car+=h.car?w_:0;}}
 if(!N)for(var u_=Math.max(.04,KW/24-.3);u_<len&&!N;u_+=.08)[t+u_,t-u_].forEach(function(v){if(N||v<0||v>len)return;var h=HX(s,w2,h2,v,len,W);if(h){for(var lo=v,hi=v+(v<t?.09:-.09),z_=0;z_<12;z_++){var md=(lo+hi)/2,hm=md<0||md>len?null:HX(s,w2,h2,md,len,W);if(hm){lo=md;h=hm;}else hi=md;}N=1;sx=h.x;sy=h.y*h2;car=h.car?1:0;}});
 var fxx=s.fx==null?.40:s.fx,ox=(w2-w)*.42,oy=(h2-hh)*.8;if(N){ox=sx/N-w*fxx;oy=sy/N-hh*(s.fy||(.925-.045*car/N));}window.J32VT=Math.max(0,Math.min(h2-hh,oy));
 var hd=s.hand==null?(N?1-.65*car/N:1):s.hand;ox+=w*.0032*hd*wob(t,s.go.length);oy+=hh*.0044*hd*wob(t*1.13,s.go.length+5);
 if(w2-w<.05*w&&!s.fgond)ox=(w2-w)*.45+w*.0032*hd*wob(t,s.go.length);var kM=w2-w,kn=Math.min((s.knee||.045)*w,kM*.25);if(kn>.5&&!s.fgond){if(ox>kM-kn)ox=kM-kn*Math.exp(-(ox-kM+kn)/kn);if(ox<kn)ox=kn*Math.exp((ox-kn)/kn);}
 ox=Math.max(0,Math.min(w2-w,ox));oy=Math.max(0,Math.min(h2-hh,oy));
 window.J32HP=N?(sx/N-ox)/w:null;
 }
 var mx_=Math.ceil(w*.07),my_=Math.ceil(hh*.05);g.save();g.beginPath();g.rect(Math.floor(ox)-mx_,Math.floor(oy)-my_,w+2*mx_,hh+2*my_);g.clip();if(window.J32Air)J32Air.clip=[Math.floor(ox)-mx_,Math.floor(oy)-my_,Math.ceil(ox)+w+mx_,Math.ceil(oy)+hh+my_];draw0(g,w2,h2,s,t,len,q);if(window.J32Air)J32Air.clip=null;g.restore();
 c.drawImage(g.canvas,ox,oy,w,hh,0,0,w,hh);
 var v0=s.road?s._v*s.fm*h2:s.cam?Math.abs(fx.VEL(s.cam,t)*W):s._v*s._pm*h2;if(s.fg)front(c,w,hh,s,t,len,q,Math.max(v0,hh*.05));
 if(s.fall)FALL(c,w,hh,s,t,Math.max(v0,hh*.04));
 if(N&&s.vig!==0){var hx=Math.max(w*.12,Math.min(w*.88,sx/N-ox)),hy=sy/N-oy-hh*.16;c.save();c.globalCompositeOperation='multiply';c.translate(hx,hy);c.scale(1,.72);var R=w*.86,r=c.createRadialGradient(0,0,w*.17,0,0,R),a=s.vig||.24;r.addColorStop(0,'rgba(30,32,48,0)');r.addColorStop(.45,'rgba(30,32,48,'+a*.32+')');r.addColorStop(1,'rgba(30,32,48,'+a+')');c.fillStyle=r;c.fillRect(-w*2,-hh*4,w*4,hh*8);c.restore();}
};
})();
