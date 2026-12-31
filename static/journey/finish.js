/* The finishing pass: bloom from real light sources, then one filmic grade for the whole film.
   The filmic curve is the same everywhere. Each scene only gets a small exposure, balance and colour correction
   (finish-data.js, measured from the scenes) so that pictures painted at different times sit together. */
(function(){
var V='#version 300 es\nin vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var F1='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D T;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=texture(T,u+vec2(float(i)-1.5,float(j)-1.5)*px).rgb;c=pow(c,vec3(2.2));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(.50,.95,l);}o=vec4(sqrt(s/16.),1.);}';
var FB='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D B;uniform vec2 bs;'+
'vec3 L(float l){vec2 q=exp2(l)/bs*.75;vec3 s=textureLod(B,u,l).rgb*2.;s+=textureLod(B,u+vec2(q.x,0.),l).rgb+textureLod(B,u-vec2(q.x,0.),l).rgb+textureLod(B,u+vec2(0.,q.y),l).rgb+textureLod(B,u-vec2(0.,q.y),l).rgb;s/=6.;return s*s;}'+
'void main(){o=vec4(sqrt(L(1.)*.34+L(2.)*.30+L(3.)*.22+L(4.)*.14),1.);}';
var F2='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D T,B;uniform vec4 a,b,ga,gb;uniform float split,mx,W;'+
'vec3 film(vec3 x){x*=.60;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14)/.676,0.,1.);}'+
'float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}'+
'void main(){float w=split>=0.?step(split,u.x*W):mx;vec4 P=mix(a,b,w);vec3 G=mix(ga.rgb,gb.rgb,w);vec3 c=pow(texture(T,u).rgb,vec3(2.2));'+
'vec3 bl=texture(B,u).rgb;bl*=bl;c+=bl*P.z*(1.-min(vec3(1.),c)*.7);c*=G*P.x;'+
'vec3 f=film(c);c=mix(min(c,vec3(1.)),f,P.w);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,P.y);'+
'float s=pow(clamp(y,0.,1.),.4545);c*=mix(vec3(.975,1.,1.035),vec3(1.018,1.,.972),smoothstep(.08,.85,s));'+
'c=pow(clamp(c,0.,1.),vec3(1./2.2));o=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);}';
var S=null;
function init(){var cv=document.createElement('canvas'),g=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!g)return S={bad:1};
 function P(f){var p=g.createProgram();[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,f]].forEach(function(q){var s=g.createShader(q[0]);g.shaderSource(s,q[1]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(s));g.attachShader(p,s);});g.bindAttribLocation(p,0,'p');g.linkProgram(p);return p;}
 function X(m){var t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,m);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t;}
 var b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 S={cv:cv,g:g,p1:P(F1),pb:P(FB),p2:P(F2),b2:X(g.LINEAR),fb2:g.createFramebuffer(),t:X(g.LINEAR),b:X(g.LINEAR_MIPMAP_LINEAR),fb:g.createFramebuffer(),w:0};S.u=function(p,n){return g.getUniformLocation(p,n);};return S;}
var D={e:1,s:1,b:.05,k:.72,g:[1,1,1]};
function par(e){var q=(window.J32Grade||{})[e.s]||{};return {e:q.e||D.e,s:q.s||D.s,b:q.b!=null?q.b:D.b,k:q.k||D.k,g:q.g||D.g};}
/* cv,c: the finished picture; A,B: the two scenes on screen; split: where the passing object stands in pixels, or -1; m: dissolve */
window.J32Finish=function(cv,c,A,B,split,m){if(window.J32NoFinish)return;var s=S||init();if(s.bad)return;var g=s.g,w=cv.width,h=cv.height,bw=Math.round(w/4),bh=Math.round(h/4);
 if(s.w!==w||s.h!==h){s.cv.width=w;s.cv.height=h;s.w=w;s.h=h;g.bindTexture(g.TEXTURE_2D,s.b);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,bw,bh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,s.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,s.b,0);g.bindTexture(g.TEXTURE_2D,s.b2);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,bw,bh,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,s.fb2);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,s.b2,0);}
 g.disable(g.BLEND);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,s.t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cv);
 g.bindFramebuffer(g.FRAMEBUFFER,s.fb);g.viewport(0,0,bw,bh);g.useProgram(s.p1);g.uniform1i(s.u(s.p1,'T'),0);g.uniform2f(s.u(s.p1,'px'),1/w,1/h);g.drawArrays(g.TRIANGLES,0,3);
 g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,s.b);g.generateMipmap(g.TEXTURE_2D);g.bindFramebuffer(g.FRAMEBUFFER,s.fb2);g.useProgram(s.pb);g.uniform1i(s.u(s.pb,'B'),1);g.uniform2f(s.u(s.pb,'bs'),bw,bh);g.drawArrays(g.TRIANGLES,0,3);g.bindTexture(g.TEXTURE_2D,s.b2);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);var p=s.p2,a=par(A),b=par(B||A);g.useProgram(p);
 g.uniform1i(s.u(p,'T'),0);g.uniform1i(s.u(p,'B'),1);g.uniform4f(s.u(p,'a'),a.e,a.s,a.b,a.k);g.uniform4f(s.u(p,'b'),b.e,b.s,b.b,b.k);g.uniform4f(s.u(p,'ga'),a.g[0],a.g[1],a.g[2],0);g.uniform4f(s.u(p,'gb'),b.g[0],b.g[1],b.g[2],0);g.uniform1f(s.u(p,'split'),split);g.uniform1f(s.u(p,'mx'),m);g.uniform1f(s.u(p,'W'),w);g.drawArrays(g.TRIANGLES,0,3);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='copy';c.filter='none';c.drawImage(s.cv,0,0);c.restore();};
})();
