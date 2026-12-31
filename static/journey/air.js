/* Moving air: leaves and branches sway, the dappled shade on walls and pavement moves with them, and steam rises as a real plume.
   J32Air.wind(c, plate, mask, view, t, amp)  mask: R leaves, G shade, B light on the ground without its fine detail
   J32Air.steam(c, x, y, w, h, t, alpha, seed, lean, col) */
(function(){
var G=null,cv,PR={},TX=new WeakMap(),bad=false;
var V='#version 300 es\nin vec2 p;out vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var N='float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}'+
'float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}';
var W='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D P,M;uniform vec4 R;uniform vec2 S;uniform float t,A,B;'+N+
/* JP2-D the picture is read pixel by pixel in its real size (T); the wind itself goes on counting in the old size (S). For a picture that is not doubled both are the same number */'vec3 cub(vec2 uv){vec2 T=vec2(textureSize(P,0));vec2 q=uv*T-.5,f=fract(q);q-=f;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2;vec2 a=(q-.5)/T,b=(q+.5+w2/w12)/T,c=(q+2.5)/T;'+
'vec3 r=texture(P,vec2(b.x,a.y)).rgb*w12.x*w0.y+texture(P,vec2(a.x,b.y)).rgb*w0.x*w12.y+texture(P,b).rgb*w12.x*w12.y+texture(P,vec2(c.x,b.y)).rgb*w3.x*w12.y+texture(P,vec2(b.x,c.y)).rgb*w12.x*w3.y;'+
'float k=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y;return clamp(r/k,0.,1.);}'+
'vec2 sway(vec2 q,float gust){float a=no(vec3(q*.010,t*.42))-.5,b=no(vec3(q*.034+7.,t*1.05))-.5,c=no(vec3(q*.085+19.,t*2.1))-.5,d=no(vec3(q*.034+31.,t*.95))-.5;return vec2(a*1.5+b*.9+c*.42+gust*.55,d*.62+c*.26);}'+
'void main(){vec2 uv=R.xy+u*R.zw;vec4 m=texture(M,uv);vec2 q=uv*S;float gust=no(vec3(q.x*.0016-t*.33,3.,t*.10));gust=smoothstep(.35,.85,gust);'+
'float lv=smoothstep(.04,.85,m.r);vec2 d=sway(q,gust-.3)*lv*A*(.55+.75*gust);vec3 c=cub(uv-d/S);'+
'vec2 e=sway(q*.8+vec2(40.,220.),gust-.3)*B*(.55+.75*gust);float s1=m.b,s2=texture(M,uv-e/S).b;float k=clamp((s2+.03)/(s1+.03),.6,1.65);c*=mix(1.,k,m.g);'+
'float a=smoothstep(.02,.12,max(m.r,m.g));o=vec4(c*a,a);}';
var F='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform float t,A,L,sd;uniform vec3 C;'+N+
'float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*no(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}'+
'void main(){float h=1.-u.y,x=u.x*2.-1.,z=t*.16+sd*7.;float v=t*.30;'+
'float cx=L*pow(h,1.6)+(no(vec3(h*2.2-v*1.6,sd,z))-.5)*.75*h+(no(vec3(h*5.5-v*2.6,sd+4.,z))-.5)*.28*h;float wd=.13+.44*pow(h,.85);float r=(x-cx)/wd;'+
'vec3 p=vec3(x*2.1-cx*1.2,h*2.6-v*2.2,z);vec3 w=vec3(fb(p+vec3(0,0,2.)),fb(p+vec3(5.2,1.3,0.)),0.);float n=fb(vec3(p.xy*1.25+(w.xy-.5)*1.9,z*1.4));'+
'float pf=.62+.38*no(vec3(sd*3.,h*1.4-v*1.3,2.));float dn=smoothstep(.36,.74,n)*exp(-r*r*1.7)*smoothstep(0.,.07,h)*pow(1.-h,1.25)*pf*1.55;'+
'float a=clamp(1.-exp(-dn*A),0.,.92);o=vec4(C*a,a);}';
/* open water: small waves that travel and flatten toward the horizon bend the picture and its light; nothing is painted on top */
var E='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D P,M;uniform vec4 R;uniform vec2 S;uniform float t,A,ox,sc,hm,gl,hz;'+N+
'float hgt(vec2 q){return no(vec3(q.x-t*.22,q.y+t*.62,t*.24))*.62+no(vec3(q.x*2.3+t*.31+9.,q.y*2.1+t*.9,t*.42))*.27+no(vec3(q.x*5.1-t*.4,q.y*4.6+t*1.3+3.,t*.7))*.11;}'+
'void main(){float p=mix(hz,1.,u.y);float d=p*p*.75+p*.25+.035;vec2 q=vec2((u.x*S.x+ox)/sc*.030,4.6/(p+.22));float e=.16;float h0=hgt(q),sx=hgt(q+vec2(e,0.))-h0,sy=hgt(q+vec2(0.,e))-h0;'+
'vec2 dp=vec2(sx*9.,sy*15.)*A*sc*(d+.05);vec2 v=u+dp/S;v=clamp(v,vec2(0.),vec2(1.));vec3 c=texture(P,v).rgb;float L=dot(c,vec3(.3,.6,.1));'+
'c*=1.+sy*1.15*A*(.45+d)+(h0-.5)*.16*A;float g=smoothstep(.60,.80,no(vec3(q*vec2(2.2,11.)+vec2(-t*.35,t*2.2),t*1.25)))*smoothstep(-.02,.10,sy+.03)*.8;c+=g*gl*(.25+L)*vec3(.62,.60,.56)*(.35+.65*smoothstep(0.,.3,1.-p*.6));'+
'float a=smoothstep(0.,.02,u.y)*smoothstep(0.,.015,1.-u.y);if(hm>.5)a*=texture(M,R.xy+u*R.zw).a;o=vec4(clamp(c,0.,1.)*a,a);}';
/* US2-G a sea that rolls (life entry {roll:...}): swell in real perspective that comes from the open water and runs to the beach, the painted water travels with it, foam that comes and goes at the beach and
   at the posts of the far pier, and the glitter of the low sun, which follows the camera. It reads the water from a picture without the railing (P), so nothing of the railing can move.
   M: red = where water is seen, green = distance below the water line. All positions in pixels of the picture in its old size */
var Q='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D P,M;uniform vec4 R,K;uniform vec3 J;uniform float t,A;'+N+
'const vec4 a=vec4(0);'+
'vec3 wv(vec2 w,float r,float s){float n=no(vec3(w.x*.022,w.y*.012,t*.10))*2.4,g=.55+.9*no(vec3(w.x*.012+7.,w.y*.02,t*.13));vec3 h=vec3(0.);vec3 L=vec3(27.,15.5,8.7),B=vec3(1.,.55,.34),D=vec3(.10,-.24,.38);'+
'for(int i=0;i<3;i++){float k=6.2832/L[i],px=L[i]*r*r/8000.,q=k*(w.y*cos(D[i])+w.x*sin(D[i]))+s*sqrt(9.81*k)*.92*t+n*(1.+.5*float(i))+float(i)*2.1,b=B[i]*smoothstep(3.,10.,px)*g,y=sin(q)+.22*sin(2.*q+.6);h+=vec3(b*y,b*(cos(q)+.44*cos(2.*q+.6)),min(b*r*.034,.085*px)*y);}return h;}'+
'vec3 tx(vec2 p){vec2 v=vec2(p.x/K.x,(p.y-K.y)/K.z);vec2 e=vec2(.18/K.x,.18/K.z);return .5*(texture(P,v+e).rgb+texture(P,v-e).rgb);}'+
'void main(){vec2 p=R.xy+u*R.zw;vec4 m=texture(M,vec2(p.x/K.x,(p.y-K.y)/K.z));if(m.r<.004){o=vec4(0.);return;}'+
'float r=max(p.y-K.w,1.5),z=8000./r;vec2 w=vec2((p.x-J.x)*z*.001,z);float sh=smoothstep(2150.,1450.,p.x);'+   // sh: 1 = beach side, the waves run away to the beach
'vec3 h=mix(wv(w,r,1.),wv(w+vec2(31.,0.),r,-1.),sh);float dn=mix(1.,-1.,sh);'+
// the water itself travels: two copies of the picture, one half a round later, melt into each other
'float f0=t/3.8+no(vec3(w.x*.05,w.y*.03,2.))*1.7,f=fract(f0),g=fract(f0+.5),v=mix(3.4,1.5,smoothstep(50.,165.,r))*A;'+
'vec2 a1=vec2(w.x+.45*(f-.5)*3.8,z+dn*v*(f-.5)*3.8),a2=vec2(w.x+.45*(g-.5)*3.8,z+dn*v*(g-.5)*3.8);'+
'float ri=smoothstep(8.,60.,r);vec2 rp=vec2(no(vec3(p.x*.050+t*.5,w.y*.30+t*.9,t*.8))-.5,no(vec3(p.x*.046+9.,w.y*.33+t*1.1,t*.9))-.5)*ri*vec2(3.2,2.6)*A;'+
'float dy=h.z*A;vec2 q1=vec2(J.x+a1.x*8000./a1.y*0.+(p.x-J.x)+.45*(f-.5)*3.8*r/8.,K.w+8000./a1.y),q2=vec2(p.x+.45*(g-.5)*3.8*r/8.,K.w+8000./a2.y);vec2 dd=vec2(h.y*r*.012*A,dy)+rp;'+
'float ylo=K.w+.8;q1.y=max(q1.y+dd.y,ylo);q2.y=max(q2.y+dd.y,ylo);q1.x+=dd.x;q2.x+=dd.x;float e=abs(2.*f-1.);vec3 c=mix(tx(q1),tx(q2),e);'+
// light on the slopes
'float am=smoothstep(3.,40.,r);c*=1.+dn*h.y*mix(.13,.23,am)*A;vec3 sky=mix(vec3(.80,.80,.84),mix(vec3(1.,.74,.50),vec3(.62,.46,.58),smoothstep(2300.,3500.,p.x)),smoothstep(700.,1700.,p.x));c+=sky*max(0.,h.x-.35)*.055*A;'+
// foam on the crests
'float lace=no(vec3(p.x*.055,w.y*.55+dn*t*.9,t*.55))*.6+no(vec3(p.x*.14,w.y*1.4+dn*t*1.6,t*.9))*.4,fo=smoothstep(.65,1.35,h.x)*smoothstep(.50,.72,lace)*smoothstep(26.,80.,r)*.55;'+
// beach and posts
'float d=m.g*40.-8.,sc=mix(1.,.24,smoothstep(1331.,1960.,p.x)),sw=max(sc,.75),n1=no(vec3(p.x*.013,1.,t*.11)),n2=no(vec3(p.x*.045,4.,t*.2)),al=m.r;'+
'float bz=step(1331.,p.x)*(1.-smoothstep(1880.,1975.,p.x));if(bz>0.){float ph=t*1.12+n1*7.+p.x*.004,F=(-.9-2.9*sin(ph)+1.6*(n2-.5))*sc;float F2=(13.+5.*sin(ph*1.0+2.2)+4.*(n2-.5))*sc;'+
'float lc=no(vec3(p.x*.16/sc*.5,d*.5/sc,t*.7));fo=max(fo,bz*(smoothstep(-1.*sw,.6*sw,d-F)*smoothstep(6.5*sc,1.*sc,d-F)*(.55+.6*lc)*(.72-.28*sin(ph+.9))));fo=max(fo,bz*smoothstep(3.4*sc,0.,abs(d-F2))*smoothstep(.35,.62,lc)*(.45+.4*sin(ph+3.6)));al*=smoothstep(-1.4*sw,.5*sw,d-F);}'+
'float pz=1.-step(1331.,p.x);if(pz>0.){float ph=t*1.35+p.x*.021+n1*4.;fo=max(fo,smoothstep(7.5,0.,d-1.5*sin(ph))*smoothstep(.40,.66,no(vec3(p.x*.075,d*.12,t*.65)))*(.60+.35*sin(ph)));}'+
'vec3 fc=mix(vec3(.93,.92,.93),mix(vec3(1.,.90,.78),vec3(.86,.70,.74),smoothstep(2500.,3400.,p.x)),smoothstep(600.,1500.,p.x));c=mix(c,fc,clamp(fo,0.,.85));'+
// the low sun on the water. Far away the glitter stands under the sun, close by it comes toward the camera
'float dq=r/190.,gx=J.x+(J.y-J.x)*.42*dq*dq,wd=20.+150.*dq,G=exp(-pow((p.x-gx)/wd,2.))+.20*exp(-pow((p.x-gx)/(wd*3.6+190.),2.));'+
'float sy=900./(r+16.),kn=smoothstep(12.,110.,r),sp=mix(no(vec3(p.x*.36-t*.5,sy*3.1+t*1.5,t*2.1))*.62+no(vec3(p.x*.76+4.,sy*5.3+t*2.2,t*3.1))*.38,no(vec3(p.x*.19-t*.4,sy*8.5+t*1.5,t*1.9))*.62+no(vec3(p.x*.41+4.,sy*15.+t*2.2,t*2.8))*.38,kn);sp=smoothstep(.55,.74,sp+.05*h.y*dn);'+
'c+=vec3(1.,.74,.34)*sp*G*(.75+.25*smoothstep(4.,30.,r))*J.z;'+
'o=vec4(clamp(c,0.,1.)*al,al);}';
var RT=null;
function gl(){if(G||bad)return G;cv=document.createElement('canvas');G=cv.getContext('webgl2',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true});if(!G){bad=true;return null;}
 function sh(k,s){var x=G.createShader(k);G.shaderSource(x,s);G.compileShader(x);if(!G.getShaderParameter(x,G.COMPILE_STATUS)){console.error('air '+G.getShaderInfoLog(x));bad=true;}return x;}
 [['w',W],['f',F],['e',E],['q',Q]].forEach(function(e){var p=G.createProgram();G.attachShader(p,sh(G.VERTEX_SHADER,V));G.attachShader(p,sh(G.FRAGMENT_SHADER,e[1]));G.bindAttribLocation(p,0,'p');G.linkProgram(p);PR[e[0]]={p:p,u:{}};});if(bad){G=null;return null;}
 var b=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,b);G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);return G;}
function U(k,n){var P=PR[k];return P.u[n]===undefined?(P.u[n]=G.getUniformLocation(P.p,n)):P.u[n];}
function tex(im){var x=TX.get(im);if(x)return x;x=G.createTexture();G.bindTexture(G.TEXTURE_2D,x);G.pixelStorei(G.UNPACK_COLORSPACE_CONVERSION_WEBGL,G.NONE);var up=im,mx=G.getParameter(G.MAX_TEXTURE_SIZE);if(im.naturalWidth*(im._big||1)>mx){/* JP2-D a graphics chip that cannot hold the big picture gets it smaller; US2-G the same for the strip of water, which has no small copy */var k=mx/(im.naturalWidth*(im._big||1));up=document.createElement('canvas');up.width=mx;up.height=Math.round(im.naturalHeight*(im._big||1)*k);var ug=up.getContext('2d');ug.imageSmoothingQuality='high';ug.drawImage(im,0,0,up.width,up.height);}G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,up);[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]].forEach(function(a){G.texParameteri(G.TEXTURE_2D,a[0],a[1]);});TX.set(im,x);return x;}
function size(w,h){if(cv.width<w||cv.height<h){cv.width=Math.max(cv.width,w);cv.height=Math.max(cv.height,h);}G.viewport(0,cv.height-h,w,h);G.disable(G.SCISSOR_TEST);}
function only(x,y,w,h){var k=window.J32Air.clip;if(!k)return;var x0=Math.max(0,k[0]-x),y0=Math.max(0,k[1]-y),x1=Math.min(w,k[2]-x),y1=Math.min(h,k[3]-y);G.enable(G.SCISSOR_TEST);G.scissor(x0,cv.height-y1,Math.max(1,x1-x0),Math.max(1,y1-y0));}
window.J32Air={
 /* c: picture, src: canvas holding it; x,y,w,h region in pixels of src; v: {t,A,ox,sc,gl,hz,m,r} */
 sea:function(c,src,x,y,w,h,v){if(!gl())return;w=Math.ceil(w);h=Math.ceil(h);if(h<4)return;size(w,h);var P=PR.e;G.useProgram(P.p);G.disable(G.BLEND);G.activeTexture(G.TEXTURE0);if(!RT){RT={x:G.createTexture(),c:document.createElement('canvas')};G.bindTexture(G.TEXTURE_2D,RT.x);[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]].forEach(function(a){G.texParameteri(G.TEXTURE_2D,a[0],a[1]);});}
  if(RT.c.width!==w||RT.c.height!==h){RT.c.width=w;RT.c.height=h;}var g=RT.c.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(src,x,y,w,h,0,0,w,h);G.bindTexture(G.TEXTURE_2D,RT.x);G.pixelStorei(G.UNPACK_COLORSPACE_CONVERSION_WEBGL,G.NONE);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,RT.c);
  G.activeTexture(G.TEXTURE1);if(v.m)G.bindTexture(G.TEXTURE_2D,tex(v.m));G.uniform1i(U('e','P'),0);G.uniform1i(U('e','M'),1);var r=v.r||[0,0,1,1];G.uniform4f(U('e','R'),r[0],r[1],r[2],r[3]);G.uniform2f(U('e','S'),w,h);G.uniform1f(U('e','t'),v.t);G.uniform1f(U('e','A'),v.A||1);G.uniform1f(U('e','ox'),v.ox||0);G.uniform1f(U('e','sc'),v.sc||1);G.uniform1f(U('e','hm'),v.m?1:0);G.uniform1f(U('e','gl'),v.gl==null?.5:v.gl);G.uniform1f(U('e','hz'),v.hz||0);only(x,y,w,h);G.drawArrays(G.TRIANGLES,0,3);c.save();if(v.dx==null&&c.canvas===src)c.setTransform(1,0,0,1,0,0);/* US1-C read and written at the same pixels */c.drawImage(cv,0,0,w,h,v.dx==null?x:v.dx,v.dy==null?y:v.dy,v.dw||w,v.dh||h);c.restore();},
 /* US2-G v: {x,y,w,h} where in c, {vx,vy,vw,vh} the same region in the picture, {W,Y,H,hy} width of the picture, top and height of the strip, horizon, {sun,cam} their places, t, A, gl */
 roll:function(c,p,m,v){if(!gl())return;var w=Math.ceil(v.w),h=Math.ceil(v.h);if(h<2)return;size(w,h);G.useProgram(PR.q.p);G.disable(G.BLEND);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tex(p));G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,tex(m));G.uniform1i(U('q','P'),0);G.uniform1i(U('q','M'),1);
  G.uniform4f(U('q','R'),v.vx,v.vy,v.vw,v.vh);G.uniform4f(U('q','K'),v.W,v.Y,v.H,v.hy);G.uniform3f(U('q','J'),v.sun,v.cam,v.gl==null?1:v.gl);G.uniform1f(U('q','t'),v.t);G.uniform1f(U('q','A'),v.A||1);only(v.x,v.y,w,h);G.drawArrays(G.TRIANGLES,0,3);c.drawImage(cv,0,0,w,h,v.x,v.y,w,h);},
 wind:function(c,o,m,v,t,a,b){if(!gl())return;var w=Math.ceil(v.w),h=Math.ceil(v.h);size(w,h);var P=PR.w;G.useProgram(P.p);G.disable(G.BLEND);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tex(o));G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,tex(m));
  G.uniform1i(U('w','P'),0);G.uniform1i(U('w','M'),1);G.uniform4f(U('w','R'),v.x,v.y,v.u,v.v);G.uniform2f(U('w','S'),o.naturalWidth,o.naturalHeight);G.uniform1f(U('w','t'),t);G.uniform1f(U('w','A'),a);G.uniform1f(U('w','B'),b);only(0,0,w,h);G.drawArrays(G.TRIANGLES,0,3);c.drawImage(cv,0,0,w,h,0,0,w,h);},
 steam:function(c,x,y,w,h,t,al,sd,ln,col){if(!gl())return;var W=Math.min(420,Math.ceil(w)),H=Math.min(560,Math.ceil(h));size(W,H);G.useProgram(PR.f.p);G.disable(G.BLEND);G.uniform1f(U('f','t'),t);G.uniform1f(U('f','A'),al);G.uniform1f(U('f','sd'),sd||0);G.uniform1f(U('f','L'),ln||0);col=col||[1,.985,.96];G.uniform3f(U('f','C'),col[0],col[1],col[2]);G.drawArrays(G.TRIANGLES,0,3);c.drawImage(cv,0,0,W,H,x-w/2,y-h,w,h);}
};})();
