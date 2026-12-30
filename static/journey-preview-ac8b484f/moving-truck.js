/* Journey - MOVING TRUCK (Japan), 32 s.   window.J32MovingTruck = {duration, files, draw(c,w,h,t,img)}
   Stage 1600 x 704. One camera: 1.5 m high, 14 m from the truck, F = 1540 px.
   size(d) = F/d px per metre, foot y = 480 + 1.5 * size, speed on screen = 16.7 m/s * size.
   Every thing in the landscape has a place in metres and a distance; its size and speed follow from that.
   draw() depends only on t. The one scratch canvas below is cleared before every use. */
(function(){
'use strict';
var P=window.J32_X1_PATH||'x1/',F=1540,HY=480,EYE=1.5,V=60/3.6,CX=800,FIELD=2.0;   // FIELD: the rice stands half a metre lower than the road
function n(s){return P+s+'.webp';}
var files=['jp_sky','jp_hills','jp_station','jp_farm1','jp_farm2','jp_grove1','jp_grove2','jp_grove3','jp_grove4','jp_tree','jp_cedar','jp_pole','jp_lamp','jp_shed','jp_rice','jp_rail','jp_road',
 'truck','truck_people2','truck_wheel','truck_turn'].map(n);
function S(a,b,x){var u=(x-a)/(b-a);u=u<0?0:u>1?1:u;return u*u*(3-2*u);}
function H(i){var x=Math.sin(i*127.1+4.7)*43758.5453;return x-Math.floor(x);}

/* ---- the landscape, fixed once. X metres along the road, d metres from the camera.
   im: picture, m: its px per metre, ax/ay: foot point in the picture, g: eye height above its ground */
var K={jp_station:[20,1086,263],jp_farm1:[20,258,260],jp_farm2:[20,400,261],jp_grove1:[7.5,280,119],jp_grove2:[7.5,260,119],jp_grove3:[7.5,165,119],jp_grove4:[7.5,210,119],
 jp_tree:[77,241,527],jp_cedar:[57,157,658],jp_pole:[65,81,654],jp_lamp:[63,31,295],jp_shed:[77,229,236]};
var O=[],i,x,k,d;
function add(im,X,d,sc,mir,g,wind){O.push({im:im,X:X,d:d,s:sc||1,mir:!!mir,g:g||EYE,wind:wind||0,id:O.length});}
for(i=0,x=-330;x<900;i++){k=1+Math.floor(H(i*3+1)*4);if(i&&k===O[O.length-1].k)k=k%4+1;add('jp_grove'+k,x,255+H(i*3+2)*70,.86+H(i*3+3)*.3,H(i*5+2)<.5,1.2);O[O.length-1].k=k;x+=30+H(i*7+3)*22;}
add('jp_station',14,110,1,false);
add('jp_farm1',212,122,1,false);
add('jp_farm2',392,116,.96,true);
add('jp_grove2',118,150,.8,true);add('jp_grove4',152,165,.92,false);add('jp_grove1',268,150,.74,false);add('jp_grove3',318,140,.9,true);add('jp_grove4',470,150,.8,true);add('jp_grove2',520,135,.75,false);add('jp_grove3',575,150,.95,false);
var SHED=[[52,41,1,0],[171,39,.94,1],[299,43,1.06,0],[417,38,.97,1],[528,42,1.03,0]],LAMP=[[38,26.6,0],[163,27.2,1],[309,26.4,0],[409,27,1],[536,26.8,0]];
SHED.forEach(function(q){add('jp_shed',q[0],q[1],q[2],q[3],1.75);});LAMP.forEach(function(q){add('jp_lamp',q[0],q[1],1,q[2],1.7);});
for(i=0,x=-34;x<600;i++){var ced=H(i*11+5)<.40,near=SHED.some(function(q){return Math.abs(q[0]-x)<5.4;});d=ced?37+H(i*13+1)*8:30.5+H(i*13+1)*12;if(near)d=45;
 add(ced?'jp_cedar':'jp_tree',x,d,.90+H(i*17+2)*.20,H(i*19+3)<.5,1.75,1);
 if(ced&&H(i*23)<.6)add('jp_cedar',x+2.6+H(i*29)*1.8,d+1.6,.90+H(i*31)*.2,H(i*37)<.5,1.75,1); // cedars like to stand together
 x+=6.5+H(i*7+9)*11;}
var POLE=[];for(i=0,x=-62;x<620;i++){POLE.push(x);x+=25+H(i+300)*17;add('jp_pole',POLE[i],28.2,1,H(i+50)<.5,1.7);}
[100,72,54,41.5,32.5,26].forEach(function(d,i){O.push({rice:1,d:d,g:i?FIELD:1.72,ph:H(i+70)*38});});
O.sort(function(a,b){return b.d-a.d;});
var JOINT=[],SHADE=[];for(i=0,x=17;x<620;i++){JOINT.push(x);x+=31+H(i+40)*44;}for(i=0,x=-6;x<620;i++){SHADE.push([x,.55+H(i+90)*1.5,.07+H(i+130)*.07]);x+=9+H(i+110)*21;}

/* the truck picture: 1044 x 466 px, 671 px long on the stage, tires on y = 645 */
var CS=671/1018,WR=[281,392.5],WF=[838.5,392.5],TX0=465-8*CS,TY=645-456*CS,TIRE=.78/2;
function hop(u){return u<0?0:-2.6*Math.exp(-u/.42)*Math.sin(2*Math.PI*1.25*u+.12);}
function road(t,q){return .62*Math.sin(t*4.9+q)+.48*Math.sin(t*3.07+q*2.1+1)+.42*Math.sin(t*1.63+q*.7)+.10*Math.sin(t*9.7+q*3.3);}
function axle(t,m,q){var y=road(t,q)*.95,k;for(k=0;k<JOINT.length&&JOINT[k]<m;k++)if(m-JOINT[k]<V*2.4)y+=hop((m-JOINT[k])/V);return y;}
/* the second picture of the two men: [from, to] */
var TWO=[[4.6,9.8],[14.2,17.4],[22.3,28.6]];
function second(t){var a=0;TWO.forEach(function(q){a=Math.max(a,Math.min(S(q[0],q[0]+1.1,t),1-S(q[1],q[1]+1.1,t)));});return a;}

/* a joint in the asphalt: a thin line across the road, in perspective, softened by the speed */
function joint(c,X,y0,y1,w,col,a){for(var i=0;i<5;i++){var za=(y0-HY)/EYE,zb=(y1-HY)/EYE,f=(i+1)/5,ba=(V*za/90*f+za*w)/2,bb=(V*zb/90*f+zb*w)/2;c.fillStyle='rgba('+col+','+a/5+')';
 c.beginPath();c.moveTo(CX+X*za-ba,y0);c.lineTo(CX+X*za+ba,y0);c.lineTo(CX+X*zb+bb,y1);c.lineTo(CX+X*zb-bb,y1);c.fill();}}
var buf=null;
function scratch(w,h){if(!buf)buf=document.createElement('canvas');if(buf.width!==w||buf.height!==h){buf.width=w;buf.height=h;}var b=buf.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);return b;}
function tile(c,im,sy,sh,x,y,w,h,W,k){var a,b;x=x%w;if(x>0)x-=w;for(;x<W;x+=w){a=Math.round(x*k)/k;b=Math.round((x+w)*k)/k;if(b>0)c.drawImage(im,0,sy,im.naturalWidth,sh,a,y,b-a,h);}} // joints on whole pixels: no seam
function blob(c,x,y,rx,ry,col,a){c.save();c.translate(x,y);c.scale(1,ry/rx);var g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.45,'rgba('+col+','+a*.72+')');g.addColorStop(.8,'rgba('+col+','+a*.2+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore();}

function draw(c,w,h,t,img){
 t=t<0?0:t>32?32:t;
 var k=h/704,W=w/k,I=function(s){return img(n(s));},cam=V*t,im,g,z,y,j,s;
 c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.scale(k,k);
 im=I('jp_sky');c.drawImage(im,-20-2.1*t,0,im.naturalWidth,300);
 /* hills, 1000 m away */
 im=I('jp_hills');s=1.15*Math.max(1,(W+V*32*1.54)/(im.naturalWidth*1.15));c.drawImage(im,-cam*F/1000,482-300*s,im.naturalWidth*s,312*s);
 g=c.createLinearGradient(0,HY-6,0,560);g.addColorStop(0,'#55702f');g.addColorStop(1,'#64883a');c.fillStyle=g;c.fillRect(0,HY+8,W,140);
 for(j=0;j<O.length;j++){var o=O[j];z=F/o.d;
  if(o.rice){im=I('jp_rice');s=z/106;tile(c,im,0,148,-(cam+o.ph)*z,HY+o.g*z-148*s,4096*s,148*s,W,k);
   continue;}
  var q=K[o.im];s=z/q[0]*o.s;var X=CX+(o.X-cam)*z,l=(o.mir?0:0);im=I(o.im);var iw=im.naturalWidth,L=X-(o.mir?iw-q[1]:q[1])*s;
  if(L>W+12||L+iw*s<-12)continue;
  y=HY+o.g*z;
  var sh=o.wind?(Math.sin(t*1.7+o.X*.31)*.5+Math.sin(t*2.9+o.X*.7)*.28+Math.sin(t*.7+o.X*.05)*.45)*.014:0;
  c.save();c.translate(X,y);if(sh)c.transform(1,0,-sh,1,0,0);if(o.mir)c.scale(-1,1);
  c.drawImage(im,-q[1]*s,-q[2]*s,iw*s,im.naturalHeight*s);
  if(o.wind){ /* the crown moves a little more than the trunk */
   c.globalAlpha=.42;c.transform(1,0,(Math.sin(t*4.3+o.X)*.6+Math.sin(t*6.1+o.X*1.7)*.4)*.007,1,0,0);var top=q[2]*.72;c.drawImage(im,0,0,iw,top,-q[1]*s,-q[2]*s,iw*s,top*s);c.globalAlpha=1;}
  c.restore();
  if(o.im==='jp_pole')wires(c,o,cam,z,W);
 }
 /* guardrail and its grass: 17 m away, 0.8 m high, foot on y 616 */
 im=I('jp_rail');s=72.4/92.5;z=F/17;tile(c,im,0,100,-(cam+7)*z,616-95*s,im.naturalWidth*s,100*s,W,k);
 /* road: every strip at the speed of its own distance */
 im=I('jp_road');for(y=0;y<85;y+=5)tile(c,im,y,6,-cam*(619+y+2.5-HY)/EYE-y*131,619+y,2400,6.2,W,k);
 g=c.createLinearGradient(0,612,0,624);g.addColorStop(0,'rgba(40,44,24,0)');g.addColorStop(.55,'rgba(40,40,28,.5)');g.addColorStop(1,'rgba(40,40,36,0)');c.fillStyle=g;c.fillRect(0,612,W,12);
 for(j=0;j<JOINT.length;j++){var J=JOINT[j]-cam;if(J<-10||J>10)continue;joint(c,J,619,704,.035,'34,33,34',.34);}
 c.fillStyle='rgba(236,236,230,.86)';c.fillRect(0,623,W,2);
 z=(655-HY)/EYE;var bl=V*z/90;for(j=Math.floor((cam-8)/10);j<=(cam+W/z)/10+1;j++){var a=CX+(j*10-cam)*z,b=a+5*z;if(b<-bl||a>W+bl)continue;g=c.createLinearGradient(a-bl/2,0,b+bl/2,0);var e=bl/(b-a+bl);g.addColorStop(0,'rgba(238,238,232,0)');g.addColorStop(e,'rgba(238,238,232,.9)');g.addColorStop(1-e,'rgba(238,238,232,.9)');g.addColorStop(1,'rgba(238,238,232,0)');c.fillStyle=g;c.fillRect(a-bl/2,655,b-a+bl,3);}
 truck(c,k,t,cam,I);
 c.restore();
}
function wires(c,o,cam,z,W){ // from this pole to the next one, with their own weight
 var i=POLE.indexOf(o.X);if(i<0||i+1>=POLE.length)return;var a=CX+(o.X-cam)*z,b=CX+(POLE[i+1]-cam)*z,y=HY+o.g*z;
 c.strokeStyle='rgba(38,42,46,.72)';c.lineWidth=Math.max(.9,.02*z);c.beginPath();
 [[9.19,.75,.62],[9.17,.36,.70],[7.96,.70,.80]].forEach(function(q){var y0=y-q[0]*z;c.moveTo(a+q[1]*z,y0);c.quadraticCurveTo((a+b)/2,y0+2*q[2]*z,b-q[1]*z,y0);});c.stroke();}

function truck(c,k,t,cam,I){
 var off=13*Math.sin(t*.21+.3)+5*Math.sin(t*.37),tx=TX0+off,xr=tx+WR[0]*CS,xf=tx+WF[0]*CS,m=tx+(8+509)*CS;
 /* shadow: the sun is high, so it lies under the truck */
 blob(c,m-6,640,392,17,'22,24,26',.62);blob(c,m-10,637,330,10,'10,11,13',.70);blob(c,xr,645,46,5,'6,7,8',.95);blob(c,xf,645,46,5,'6,7,8',.95);
 var mf=cam+(xf-CX)/110,mr=cam+(xr-CX)/110,yf=axle(t,mf,0),yr=axle(t,mr,0),q=k*CS,pad=10,bw=Math.ceil((1044+2*pad)*q),bh=Math.ceil((466+2*pad)*q),b=scratch(bw,bh),g,j;
 b.imageSmoothingEnabled=true;b.imageSmoothingQuality='high';
 function base(){b.setTransform(q,0,0,q,pad*q,pad*q);}
 function body(){base();var a=(yf-yr)/CS/(WF[0]-WR[0]),y=yr/CS;b.transform(1,a,0,1,0,y-a*WR[0]);}
 body();b.drawImage(I('truck'),0,0);var p2=second(t);if(p2>0){b.globalAlpha=p2;b.drawImage(I('truck_people2'),740,76);b.globalAlpha=1;}
 /* light on the white box and the cab */
 b.globalCompositeOperation='source-atop';
 g=b.createLinearGradient(0,20,0,330);g.addColorStop(0,'rgba(255,246,222,.10)');g.addColorStop(.35,'rgba(190,205,200,.05)');g.addColorStop(1,'rgba(74,96,70,.15)');b.fillStyle=g;b.fillRect(-10,-10,1070,480);
 g=b.createLinearGradient(0,0,1044,0);g.addColorStop(0,'rgba(50,64,74,.07)');g.addColorStop(.5,'rgba(50,64,74,.02)');g.addColorStop(1,'rgba(50,64,74,.05)');b.fillStyle=g;b.fillRect(-10,-10,1070,480);
 var cl=.5+.5*Math.sin(t*.33+1)*Math.sin(t*.19+.5);b.fillStyle='rgba(40,54,72,'+(.085*cl).toFixed(4)+')';b.fillRect(-10,-10,1070,480);
 for(j=0;j<SHADE.length;j++){var e=SHADE[j],px=(CX+(e[0]-cam)*110-tx)/CS,r=(e[1]*110+70)/CS;if(px<-r-120||px>1044+r+120)continue;
  g=b.createLinearGradient(px-r,0,px+r,60);g.addColorStop(0,'rgba(44,62,58,0)');g.addColorStop(.5,'rgba(44,62,58,'+(e[2]*1.25).toFixed(4)+')');g.addColorStop(1,'rgba(44,62,58,0)');b.fillStyle=g;b.fillRect(-10,-10,1070,480);}
 for(j=0;j<2;j++){var gx=1250-((t*(j?95:58)+j*800)%1700),gw=j?120:210;g=b.createLinearGradient(gx-gw,0,gx+gw,90);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,250,'+(j?.16:.20)+')');g.addColorStop(1,'rgba(255,255,255,0)');b.fillStyle=g;b.fillRect(-10,-10,745,335);}
 /* the side window reflects the bright verge a little */
 b.save();b.beginPath();b.moveTo(757,90);b.lineTo(924,88);b.lineTo(938,98);b.lineTo(964,192);b.lineTo(965,234);b.lineTo(955,243);b.lineTo(770,202);b.lineTo(757,192);b.closePath();b.clip();
 for(j=0;j<3;j++){gx=1010-((t*(130+j*47)+j*210)%420);gw=34+j*16;g=b.createLinearGradient(gx-gw,90,gx+gw,130);g.addColorStop(0,'rgba(214,232,226,0)');g.addColorStop(.5,'rgba(214,232,226,.085)');g.addColorStop(1,'rgba(214,232,226,0)');b.fillStyle=g;b.fillRect(740,76,240,180);}
 b.restore();b.globalCompositeOperation='source-over';
 /* wheels: stay on the road, turn with the way driven */
 var an=(cam+off/110)/TIRE;for(j=0;j<2;j++){var u=j?WF:WR;base();b.translate(u[0],u[1]);b.drawImage(I('truck_wheel'),j*144,0,144,144,-72,-72,144,144);b.rotate(an);b.drawImage(I('truck_turn'),-72,-72);}
 c.drawImage(buf,0,0,bw,bh,tx-pad*CS,TY-pad*CS,bw/k,bh/k);
}
window.J32MovingTruck={duration:32,files:files,draw:draw};
})();
