/* Journey - SUNSET DRIVE (ending), 88 s.   window.J32SunsetDrive = {duration, files, draw(c,w,h,t,img)}
   Stage 1600 x 704. One camera: 1.3 m above the road, 12 m from the car, F = 1452 px.
   size(d) = F/d px per metre, foot y = horizon + eye height * size, speed on screen = car speed * size.
   draw() depends only on t. The one scratch canvas below is cleared before every use. */
(function(){
'use strict';
var P=window.J32_X1_PATH||'x1/',F=1452,HY=507,EYE=1.3,SEA=5,V=50/3.6,CX=800;   // SEA: eye height above the water
function n(s){return P+s+'.webp';}
var files=['sea_sky','sea_mount','sea_mount_d','isl_big','isl_big_d','isl_a','isl_a_d','isl_b','isl_b_d','torii','sea_base','waves_0','waves_1','sea_rail','sea_rail_d','sea_road',
 'car_day','car_dusk','car_lamps','car_glass','drv_day','drv_dusk','hands_day','hands_dusk','wheel_day','wheel_dusk','wheel_turn','beam'].map(n);
function S(a,b,x){var u=(x-a)/(b-a);u=u<0?0:u>1?1:u;return u*u*(3-2*u);}
function SS(a,b,x){var u=(x-a)/(b-a);u=u<0?0:u>1?1:u;return u*u*u*(u*(u*6-15)+10);}
function H(i){var x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);}
function mix(a,b,u){return Math.round(a+(b-a)*u);}
function rgb(c,u){return 'rgb('+mix(255,c[0],u)+','+mix(255,c[1],u)+','+mix(255,c[2],u)+')';}   // white -> c, for multiply
function rgba(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+(a<0?0:a).toFixed(4)+')';}

/* fixed facts of the road: joints in the asphalt and lamp posts on our side, in metres */
var JOINT=[],POST=[],i,x;for(i=0,x=21;x<1300;i++){JOINT.push(x);x+=34+H(i)*46;}for(i=0,x=9;x<1300;i++){POST.push(x);x+=33+H(i+80)*15;}

/* the car picture: 1106 x 404 px, 540 px long on the stage, tires on y = 664 */
var CS=540/1085,CAX=560-10*CS,CAY=664-395*CS,WR=[207.2,308.4],WF=[904.4,309],RT=86.3;
var XR=(CAX+WR[0]*CS-CX)/121,XF=(CAX+WF[0]*CS-CX)/121,TIRE=.69/2;
function hop(u){return u<0?0:-1.5*Math.exp(-u/.24)*Math.sin(2*Math.PI*1.7*u+.15);}
function road(t,q){ // the unevenness that one axle meets
 return .42*Math.sin(t*7.1+q)+.30*Math.sin(t*4.37+q*2.1+1)+.26*Math.sin(t*2.23+q*.7)+.12*Math.sin(t*11.9+q*3.3);}
function axle(t,ax,q){var y=road(t,q)*.75,m=V*t+ax,k;for(k=0;k<JOINT.length&&JOINT[k]<m;k++)if(m-JOINT[k]<V*1.6)y+=hop((m-JOINT[k])/V);return y;}

/* rows of the wave pictures (see the bands of the water: every band has its own distance and so its own speed) */
var BAND=[[0,5],[5,10],[10,15],[15,21],[21,27],[27,34],[34,42],[42,50],[50,59],[59,69],[69,80],[80,92],[92,105],[105,119],[119,132]],FE=3;

/* a joint in the asphalt: a thin line across the road, in perspective, softened by the speed */
function joint(c,X,y0,y1,w,col,a){for(var i=0;i<5;i++){var za=(y0-HY)/EYE,zb=(y1-HY)/EYE,f=(i+1)/5,ba=(V*za/90*f+za*w)/2,bb=(V*zb/90*f+zb*w)/2;c.fillStyle='rgba('+col+','+a/5+')';
 c.beginPath();c.moveTo(CX+X*za-ba,y0);c.lineTo(CX+X*za+ba,y0);c.lineTo(CX+X*zb+bb,y1);c.lineTo(CX+X*zb-bb,y1);c.fill();}}
var buf=null;
function scratch(w,h){if(!buf)buf=document.createElement('canvas');if(buf.width!==w||buf.height!==h){buf.width=w;buf.height=h;}var b=buf.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);return b;}

function tile(c,im,sx0,sy,sw,sh,x,y,w,h,W){ // a strip that repeats, first copy starts at x (any value)
 var k=c.getTransform().a,a,b;x=x%w;if(x>0)x-=w;for(;x<W;x+=w){a=Math.round(x*k)/k;b=Math.round((x+w)*k)/k;c.drawImage(im,sx0,sy,sw,sh,a,y,b-a,h);}} // joints on whole pixels: no seam

function birds(c,t,W,a){if(a<=0)return;c.save();c.strokeStyle=rgba([52,40,58],.62*a);c.lineCap='round';c.lineJoin='round';
 var G=[[1330,196,-9.5,1,7,0],[1980,150,-13,.78,5,40]];
 for(var g=0;g<G.length;g++){var q=G[g];for(var i=0;i<q[4];i++){var sd=(i&1?-1:1)*Math.ceil(i/2),r=H(i*7+g*31);
  var bx=q[0]+q[2]*t+Math.abs(sd)*(23+r*9)*q[3]+Math.sin(t*.31+i)*5,by=q[1]+sd*(7+r*5)*q[3]+Math.sin(t*.47+i*1.9)*4+Math.sin(t*.13+g)*9;
  if(bx<-20||bx>W+20)continue;
  var gl=S(-.25,.35,Math.sin(t*.55+i*.8+g)),f=Math.sin(t*(15.5+r*2)+i*2.1)*gl+(1-gl)*.28,s=(4.6+r*1.3)*q[3];
  c.lineWidth=1.15*q[3];c.beginPath();c.moveTo(bx-s,by-s*.62*f);c.quadraticCurveTo(bx-s*.45,by-s*.42*f-.7,bx,by);c.quadraticCurveTo(bx+s*.45,by-s*.42*f-.7,bx+s,by-s*.62*f);c.stroke();}}
 c.restore();}

function draw(c,w,h,t,img){
 t=t<0?0:t>88?88:t;
 var k=h/704,W=w/k,I=function(s){return img(n(s));};
 var d=S(68,76,t),blk=S(76,80,t),cam=V*t,vis=blk<1;
 c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.fillStyle='#000';c.fillRect(0,0,w,h);c.scale(k,k);
 if(vis){
  var g,im,s;
  /* sky: practically at rest, only the clouds drift a little */
  im=I('sea_sky');s=Math.max(1,(W+130)/im.naturalWidth);c.drawImage(im,-8-1.15*t,(HY+3)-510*s,im.naturalWidth*s,510*s);
  if(d>0){c.globalCompositeOperation='multiply';g=c.createLinearGradient(0,0,0,HY);g.addColorStop(0,rgb([66,58,112],d));g.addColorStop(.55,rgb([122,82,146],d));g.addColorStop(1,rgb([206,134,150],d));c.fillStyle=g;c.fillRect(0,0,W,HY+3);
   c.globalCompositeOperation='lighter';c.fillStyle=rgba([10,13,36],d);c.fillRect(0,0,W,HY+3);c.globalCompositeOperation='source-over';}
  /* water: the colours of the sky in it stay, the waves pass */
  im=I('sea_base');c.drawImage(im,-8,HY,im.naturalWidth*s,134);
  function land(name,x0,dist,foot,mir){ // x0: screen x at t = 0
   var im=I(name),z=F/dist,X=x0-cam*z;if(X>W||X+im.naturalWidth<0)return null;return [name,im,X,HY+foot-im.naturalHeight];}
  var L=[land('sea_mount',-20,14000,1.5),land('isl_a',1235,3200,2.6),land('isl_b',1700,2600,2.9),land('isl_big',318,1500,4.9)];
  for(var j=1;j<L.length;j++)if(L[j]){var q=L[j];im=q[1];c.save();c.globalAlpha=.30;c.translate(0,q[3]+im.naturalHeight-1);c.scale(1,-.34);c.drawImage(im,q[2],-im.naturalHeight);c.restore();}
  var tz=F/220,tk=tz/9.34,im2=I('torii'),tx=CX-(cam-V*42.9)*tz-111*tk,tf=HY+SEA*tz,tor=tx<W&&tx>-222*tk; // torii: 16.6 m high, 220 m away, passes 0:33 to 0:53, just in front of the car at 0:40
  if(tor)for(var r=0;r<94;r+=2){var sr=161-(r+2)/tk*.98;if(sr<0)break;var am=.35+r*.045;c.globalAlpha=.52*(1-r/100);
   c.drawImage(im2,0,sr,222,2/tk,tx+Math.sin(r*.55-t*3.1)*am+Math.sin(r*.21+t*1.7)*am*.8,tf-1+r,222*tk,2.5);}
  c.globalAlpha=1;
  for(var b=0,row=0;b<BAND.length;b++){var y0=BAND[b][0],y1=BAND[b][1],hh=y1-y0+2*FE,z=(y0+y1)/2/SEA;
   tile(c,I('waves_0'),0,row,2560,hh,-(cam+.55*t)*z-b*377,HY+y0-FE,2560,hh,W);
   tile(c,I('waves_1'),0,row,2560,hh,-(cam-.75*t)*z-b*911,HY+y0-FE,2560,hh,W);row+=hh;}
  if(d>0){c.globalCompositeOperation='multiply';g=c.createLinearGradient(0,HY,0,637);g.addColorStop(0,rgb([146,116,152],d));g.addColorStop(1,rgb([70,68,116],d));c.fillStyle=g;c.fillRect(0,HY,W,134);
   c.globalCompositeOperation='lighter';c.fillStyle=rgba([5,8,24],d);c.fillRect(0,HY,W,134);c.globalCompositeOperation='source-over';}
  for(j=0;j<L.length;j++)if(L[j]){c.drawImage(L[j][1],L[j][2],L[j][3]);if(d>0){c.globalAlpha=d;c.drawImage(I(L[j][0]+'_d'),L[j][2],L[j][3]);c.globalAlpha=1;}}
  birds(c,t,W,1-S(66,71,t));
  if(tor)c.drawImage(im2,tx,tf-161*tk,222*tk,164*tk);
  /* asphalt, y 637 to 704: every strip at the speed of its own distance */
  im=I('sea_road');for(var y=0;y<67;y+=4){z=(HY<0?0:(637+y+2-HY))/EYE;tile(c,im,0,y,2400,5,-cam*z-y*131,637+y,2400,5.2,W);}
  for(j=0;j<JOINT.length;j++){var X=JOINT[j]-cam;if(X<-9||X>9)continue;joint(c,X,637,704,.03,'16,13,20',.40);}
  if(d>0){c.globalCompositeOperation='multiply';c.fillStyle=rgb([74,72,112],d);c.fillRect(0,637,W,67);c.globalCompositeOperation='source-over';}
  g=c.createLinearGradient(0,634,0,643);g.addColorStop(0,'rgba(20,15,24,0)');g.addColorStop(.35,'rgba(20,15,24,.55)');g.addColorStop(1,'rgba(20,15,24,0)');c.fillStyle=g;c.fillRect(0,634,W,9);
  /* railing: 14.5 m away, 100 px per metre, 1.1 m high, foot on y 637 */
  im=I('sea_rail');z=im.naturalWidth/2;tile(c,im,0,0,im.naturalWidth,220,-cam*100,527,z,110,W);
  if(d>0){c.globalAlpha=d;tile(c,I('sea_rail_d'),0,0,im.naturalWidth,220,-cam*100,527,z,110,W);c.globalAlpha=1;}
  /* 1:16 to 1:20 it all goes black */
  if(blk>0){c.fillStyle='rgba(0,0,0,'+blk.toFixed(4)+')';c.fillRect(0,0,W,704);}
 }
 /* the white line, 5 px; 1:24 to 1:27 it rises from 653 to 533 */
 c.fillStyle='#ece9e2';c.fillRect(0,653-120*SS(84,87,t),W,5);
 /* the car: keeps its speed; from 1:20 the camera slows down, so the car leaves to the right */
 var out=t<80?0:(W-CAX+30)*Math.pow((t-80)/3.85,2.5),cx=CAX+out;
 if(cx<W+5){car(c,k,t,cx,d,blk,I);}
 c.restore();
}

function blob(c,x,y,rx,ry,col,a){if(a<=0)return;c.save();c.translate(x,y);c.scale(1,ry/rx);var g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,rgba(col,a));g.addColorStop(.45,rgba(col,a*.72));g.addColorStop(.8,rgba(col,a*.2));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore();}

function car(c,k,t,cx,d,blk,I){
 var lit=1-blk,xr=cx+WR[0]*CS,xf=cx+WF[0]*CS,m=(xr+xf)/2;
 /* contact shadow: wide and weak under the body, small and dark under the tires */
 blob(c,m+2,658,300,15,[14,10,20],.55*lit);blob(c,m,655,236,9,[8,6,12],.62*lit);
 blob(c,xr,664,44,4.6,[5,4,8],.95*lit);blob(c,xf,664,44,4.6,[5,4,8],.95*lit);
 if(d>0&&lit>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.62*S(68.5,74,t)*lit;c.drawImage(I('beam'),cx-CAX+1060,637,760,67);c.restore();
  blob(c,cx+2,668,120,7,[255,46,30],.16*d*lit);}
 /* suspension: only the body moves, front and rear axle each for itself */
 var yf=axle(t,XF,0),yr=axle(t,XR,0),q=k*CS,pad=8,bw=Math.ceil((1106+pad*2)*q),bh=Math.ceil((404+pad*2)*q),b=scratch(bw,bh);
 b.imageSmoothingEnabled=true;b.imageSmoothingQuality='high';
 function base(){b.setTransform(q,0,0,q,pad*q,pad*q);}
 function body(){base();var a=(yf-yr)/CS/(WF[0]-WR[0]),y=yr/CS;b.transform(1,a,0,1,0,y-a*WR[0]);}
 var br=Math.sin(t*1.55)*.55+Math.sin(t*.61+1)*.25,st=(Math.sin(t*.83)*.55+Math.sin(t*1.97+.6)*.3+Math.sin(t*3.3+2)*.15)*.030; // breath in px of the picture, wheel in rad
 function put(v){ // one light version of the car: driver, hands on the wheel, clear glass, body
  body();b.save();b.translate(484,28+134);b.scale(1,1+br/134*.75);b.drawImage(I('drv_'+v),Math.sin(t*.37)*.35,-134);b.restore();
  b.save();b.translate(484+118,28+118+br*.2);b.rotate(st);b.drawImage(I('hands_'+v),-118,-118);b.restore();
  b.drawImage(I('car_glass'),250,20);b.drawImage(I('car_'+v),0,0);}
 if(d<1)put('day');
 if(d>0){b.globalAlpha=d;put('dusk');b.globalAlpha=1;}
 /* light on the paint, only where the car is */
 b.globalCompositeOperation='source-atop';body();var g,j;
 var day=1-.55*d;for(j=0;j<2;j++){var gx=1106-((t*(j?47:28)+j*760)%1900)+300,gw=j?250:380;g=b.createLinearGradient(gx-gw,0,gx+gw,150);g.addColorStop(0,'rgba(255,214,176,0)');g.addColorStop(.5,'rgba(255,214,176,'+((j?.09:.13)*day*lit).toFixed(4)+')');g.addColorStop(1,'rgba(255,214,176,0)');b.fillStyle=g;b.fillRect(-10,-10,1130,424);}
 var cl=.5+.5*Math.sin(t*.21+.4)*Math.sin(t*.13+2);b.fillStyle='rgba(40,26,58,'+(.055*cl*lit).toFixed(4)+')';b.fillRect(-10,-10,1130,424);
 for(j=0;j<POST.length;j++){var px=(CX+(POST[j]-V*t)*121-CAX)/CS;if(px<-420||px>1530)continue;
  g=b.createLinearGradient(px-230,40,px+230,-40);g.addColorStop(0,'rgba(34,22,48,0)');g.addColorStop(.5,'rgba(34,22,48,'+(.15*(1-.6*d)*lit).toFixed(4)+')');g.addColorStop(1,'rgba(34,22,48,0)');b.fillStyle=g;b.fillRect(-10,-10,1130,424);}
 /* road and evening: darker towards the sill */
 g=b.createLinearGradient(0,210,0,360);g.addColorStop(0,'rgba(30,20,34,0)');g.addColorStop(1,'rgba(30,20,34,.20)');b.fillStyle=g;b.fillRect(-10,200,1130,230);
 b.globalCompositeOperation='source-over';
 /* wheels: stay on the road, turn with the way driven */
 var an=V*t/TIRE;for(j=0;j<2;j++){var u=j?WF:WR;base();b.translate(u[0],u[1]);
  if(d<1)b.drawImage(I('wheel_day'),j*188,0,188,188,-94,-94,188,188);if(d>0){b.globalAlpha=d;b.drawImage(I('wheel_dusk'),j*188,0,188,188,-94,-94,188,188);b.globalAlpha=1;}
  b.rotate(an);b.drawImage(I('wheel_turn'),-94,-94);}
 /* night: the car gets darker, its lamps do not */
 var dk=.12*d+.36*blk;if(dk>0){b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-atop';b.fillStyle='rgba(6,7,20,'+dk.toFixed(4)+')';b.fillRect(0,0,bw,bh);b.globalCompositeOperation='source-over';}
 if(d>0){body();b.globalAlpha=d;b.drawImage(I('car_lamps'),0,0);b.globalAlpha=1;}
 c.drawImage(buf,0,0,bw,bh,cx-pad*CS,CAY-pad*CS,bw/k,bh/k);
}
window.J32SunsetDrive={duration:88,files:files,draw:draw};
})();
