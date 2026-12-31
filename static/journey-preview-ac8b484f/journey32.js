/* Journey, 32:14 first cut. An outer clock over the untouched v40 scene code.
   Every look is [scene, seconds, spec]. spec is one of
   {v:playback second of v40, r:rate}, {art:name, a:[cx,cy,zoom], b:[...]},
   {plate:path, a, b}, {road:part} for the ending, {mem:n} for a closing memory. */
(function(){
var A='assets/journey-32/',P20='assets/journey-v20/plates/';
var L=[
/* Beijing 342 */
['B1',10,{art:'B1',a:[.30,.6,1.35],b:[.36,.6,1.35]}],['B1',12,{art:'B1',a:[.46,.66,1.5],b:[.51,.66,1.5]}],['B1',10,{art:'B1',a:[.58,.52,1.14],b:[.655,.52,1.14]}],
['B2',10,{v:3.8,r:.87}],['B2',24,{art:'B2',k:[[0,.5,.5,1.06],[7,.52,.55,1.2],[13,.77,.66,1.65],[17,.77,.66,1.68],[23,.34,.66,1.6]]}],['B2',10,{art:'ditan',a:[.47,.5,1.06],b:[.53,.5,1.06]}],
['B3',10,{art:'B3',a:[.44,.45,1.12],b:[.40,.45,1.2]}],['B3',12,{art:'B3',a:[.48,.6,1.35],b:[.56,.6,1.35]}],['B3',10,{art:'B3',a:[.36,.72,1.75],b:[.38,.72,1.7]}],
['B4',8,{v:18.5}],['B4',10,{v:34}],['B4',10,{v:44,c:1}],
['B5',10,{art:'B5',a:[.29,.6,1.32],b:[.325,.6,1.32]}],['B5',10,{art:'B5',a:[.40,.5,1.05],b:[.60,.5,1.05]}],['B5',12,{art:'B5',a:[.42,.72,1.75],b:[.42,.72,1.9]}],['B5',10,{art:'B5',a:[.62,.55,1.25],b:[.69,.55,1.25]}],
['B6',10,{v:57.4}],['B6',10,{v:67.4,c:1}],
['B7',8,{v:80.4}],['B7',12,{art:'no171',a:[.46,.55,1.2],b:[.52,.55,1.14]}],['B7',8,{art:'no171',a:[.56,.62,1.5],b:[.60,.62,1.5]}],
['B8',10,{v:108}],
['B9',10,{v:89.92,r:.655}],['B9',10,{v:96.9,r:.77}],
['B10',18,{art:'B10a',a:[.50,.52,1.05],b:[.50,.52,1.20]}],['B10',20,{art:'B10b',a:[.50,.52,1.20],b:[.50,.52,1.05]}],
['B11',10,{v:125.8}],
['B12',8,{v:138.4,r:.87}],['B12',10,{v:146.27,r:.51}],
['B13',10,{v:154.55,r:.7}],['B13',10,{v:161.55,r:.7,c:1}],
/* United States 974 */
['U1',8,{v:171.5}],['U1',10,{v:181}],
['U2',10,{art:'U2',a:[.68,.55,1.25],b:[.70,.55,1.32]}],['U2',14,{art:'U2',a:[.42,.62,1.4],b:[.30,.62,1.4]}],['U2',10,{art:'U2',a:[.175,.62,2.2],b:[.175,.62,2.4]}],
['U3',12,{art:'U3',a:[.285,.7,1.8],b:[.295,.7,1.95]}],['U3',10,{art:'U3',a:[.33,.5,1.15],b:[.40,.5,1.15]}],['U3',10,{art:'U3',a:[.66,.66,1.5],b:[.71,.66,1.5]}],['U3',10,{art:'U3',a:[.60,.5,1.1],b:[.655,.5,1.1]}],['U3',10,{art:'U3',a:[.72,.70,2.0],b:[.735,.70,2.1]}],
['U4',8,{v:212.4,r:.80}],['U4',8,{plate:'assets/journey-v29/plates/homes_photo.jpg',a:[.42,.5,1.15],b:[.58,.5,1.15],car:'sevenseat'}],
['U5',10,{v:193.85,r:.97}],['U5',8,{v:203.55,r:.97,c:1}],
['U6',8,{art:'U6',a:[.30,.66,1.55],b:[.32,.66,1.62]}],['U6',8,{art:'U6',a:[.56,.55,1.22],b:[.66,.55,1.22]}],
['U7',10,{plate:'assets/journey-v21/plates/lax_plate_photo.jpg',a:[.13,.488,1.2],b:[.19,.488,1.2],car:'sienna',tone:'#29233c'}],['U7',10,{art:'U7',a:[.345,.5,1.12],b:[.40,.5,1.12]}],['U7',6,{v:223,r:.88}],['U7',6,{v:228.8,r:.95}],['U7',12,{art:'U7',a:[.42,.68,1.6],b:[.51,.68,1.6]}],
['U8',10,{v:268.2}],
['U10',10,{v:236.6}],
['U10b',10,{art:'U10b',a:[.36,.5,1.08],b:[.46,.5,1.08]}],
['U11',10,{art:'U11',a:[.36,.5,1.08],b:[.41,.5,1.08]}],['U11',8,{art:'U11',a:[.80,.56,1.9],b:[.80,.56,2.1]}],['U11',8,{art:'U11',a:[.36,.66,1.6],b:[.39,.66,1.55]}],
['U12',10,{art:'U12',a:[.27,.68,1.5],b:[.33,.68,1.5]}],['U12',12,{art:'U12',a:[.53,.72,1.7],b:[.55,.72,1.8]}],['U12',10,{art:'U12',a:[.5,.5,1.0],b:[.52,.5,1.02]}],['U12',8,{art:'U12',a:[.5,.36,1.5],b:[.5,.36,1.4]}],
['U13',10,{art:'U13',a:[.28,.6,1.4],b:[.33,.6,1.4]}],['U13',10,{art:'U13',a:[.40,.5,1.12],b:[.50,.5,1.12]}],['U13',10,{art:'U13',a:[.66,.68,1.55],b:[.64,.68,1.62]}],
['U14',10,{v:249.6,r:.87}],['U14',10,{v:251.6,r:.87,fx:'dusk'}],
['U16',8,{v:280.2,r:.80}],['U16',8,{v:287.6,r:.66}],
['U17',8,{v:295.4}],['U17',10,{v:309.35,r:.86}],
['U18',10,{v:320}],
['U19',10,{v:341.8}],['U19',10,{v:330.9,r:.98}],
['U20',8,{art:'U20',a:[.34,.5,1.14],b:[.38,.5,1.2]}],['U20',10,{art:'U20',a:[.74,.68,1.9],b:[.745,.68,2.0]}],['U20',10,{art:'U20',a:[.745,.68,2.0],b:[.75,.68,2.1],fx:'late'}],['U20',10,{art:'U20',a:[.75,.68,2.1],b:[.75,.68,2.25],fx:'dawn'}],
['U21',8,{v:360}],['U21',10,{v:371.5,r:.78}],
['U22',10,{v:381.8}],
['U23',4,{v:393.4,r:.81}],['U23',4,{v:400,r:.41}],['U23',8,{plate:'new_assets/p8/plate29_arcadia24_3840.jpg',a:[.40,.5,1.15],b:[.56,.5,1.15],car:'sedan'}],
['U24',10,{v:403.4}],['U25',10,{v:417.6}],
['U26',10,{v:495}],['U26',10,{v:507.4}],
['U27',10,{v:519.4,r:.75}],['U27',10,{art:'arcadia',a:[.49,.5,1.08],b:[.51,.5,1.12]}],['U27',10,{art:'U36',a:[.66,.52,1.42],b:[.68,.52,1.5]}],
['U28',10,{v:535.2}],['U28',10,{v:555.1,r:.85}],['U28',10,{v:573.45,r:.85}],['U28',10,{v:582.6,r:.7}],
['U29',12,{art:'U29',a:[.27,.58,1.4],b:[.27,.60,1.5]}],['U29',8,{art:'U29',a:[.62,.5,1.2],b:[.68,.5,1.2]}],['U29',8,{art:'U29',a:[.80,.6,1.9],b:[.80,.6,1.95]}],['U29',8,{art:'U29',a:[.83,.62,2.25],b:[.835,.62,2.45],fx:'late'}],
['U30',10,{v:613.45,r:.87}],['U30',10,{v:625.4}],
['U31',10,{v:636.85,r:.89}],
['U32',10,{art:'U32',a:[.44,.5,1.08],b:[.54,.5,1.08]}],['U32',10,{v:658.7}],
['U33',10,{art:'U33',a:[.27,.62,1.45],b:[.32,.62,1.45]}],['U33',10,{art:'U33',a:[.45,.66,1.6],b:[.50,.66,1.6]}],['U33',10,{art:'U33',a:[.70,.62,1.4],b:[.73,.62,1.5]}],
['U45',14,{art:'U45',a:[.5,.56,1.12],b:[.42,.66,1.75]}],
['U36a',8,{art:'U36',a:[.70,.52,2.0],b:[.70,.52,2.15]}],
['U35',10,{plate:'assets/journey-v40/plates/central_park_photo.jpg',a:[.40,.5,1.03],b:[.62,.5,1.03]}],['U35',7,{v:689.68,r:.89}],['U35',7,{v:696.5,r:.97}],['U35',7,{v:703.98,r:.81}],['U35',13,{v:710.18,r:.93}],
['U36b',8,{art:'U36',a:[.71,.52,2.35],b:[.71,.52,2.45]}],['U36b',10,{art:'U36',a:[.735,.5,1.5],b:[.74,.5,1.4]}],
['U37',9,{art:'U37',a:[.30,.55,1.28],b:[.35,.55,1.28]}],['U37',9,{art:'U37',a:[.52,.55,1.22],b:[.63,.55,1.22]}],['U37',10,{art:'U37',a:[.79,.6,1.8],b:[.80,.6,1.95]}],
['U38',10,{v:726,fx:'dusk'}],['U39',10,{v:750}],
['U40',8,{art:'U40a',a:[.37,.5,1.05],b:[.46,.5,1.05]}],['U40',10,{v:764.6}],['U40',10,{art:'U40b',a:[.66,.62,1.45],b:[.68,.62,1.5]}],['U40',10,{art:'U40b',a:[.36,.5,1.06],b:[.44,.5,1.06]}],['U40',8,{v:777}],
['U41',9,{v:787.4,r:.87}],['U41',9,{plate:P20+'lajolla_plate_photo.jpg',a:[.70,.5,1.05],b:[.78,.5,1.05]}],
['U42',14,{art:'U42',a:[.25,.68,1.55],b:[.26,.68,1.7]}],['U42',10,{art:'U42',a:[.60,.66,1.5],b:[.62,.66,1.55]}],['U42',8,{art:'U42',a:[.62,.5,1.15],b:[.58,.5,1.05]}],
['U43',10,{v:807.4,r:.89}],['U43',10,{v:816.3,r:.89,c:1}],
['U44',10,{v:826.1,r:.96}],
/* Japan 364 */
['J1',12,{art:'J1',a:[.56,.68,1.6],b:[.57,.68,1.72]}],['J1',10,{art:'J1',a:[.27,.62,1.42],b:[.29,.62,1.42]}],['J1',12,{art:'hankyu',a:[.47,.5,1.12],b:[.53,.5,1.12]}],['J1',12,{art:'hankyu',a:[.5,.72,1.55],b:[.5,.72,1.68]}],
['J2',8,{art:'J2',a:[.36,.5,1.1],b:[.40,.5,1.1]}],['J2',10,{art:'J2',a:[.52,.44,2.1],b:[.52,.44,2.3]}],['J2',10,{art:'J2',a:[.60,.62,1.4],b:[.65,.62,1.4]}],
['J3',10,{v:836.4,r:.8}],
['J4',10,{v:845.2,r:.79}],['J4',10,{v:853.1,r:.73,c:1}],
['J5',8,{art:'J5',a:[.265,.6,1.45],b:[.27,.6,1.55]}],['J5',8,{art:'J5',a:[.355,.5,1.12],b:[.42,.5,1.12]}],['J5',10,{art:'J5',a:[.66,.62,1.35],b:[.70,.62,1.35]}],['J5',12,{art:'ricefields',a:[.48,.5,1.08],b:[.52,.5,1.08]}],['J5',10,{art:'J5',a:[.73,.66,1.7],b:[.74,.66,1.8]}],
['J6',10,{v:863.2}],['J6',10,{v:873.2,c:1}],
['J7',10,{v:886.2,r:.98}],['J7',10,{plate:P20+'dandong_plate_photo.jpg',a:[.825,.5,1.06],b:[.88,.5,1.06],fx:'snow'}],
['J8',8,{art:'J8',a:[.44,.5,1.03],b:[.50,.5,1.03]}],['J8',16,{art:'J8',a:[.655,.58,2.0],b:[.655,.58,2.35]}],['J8',8,{art:'J8',a:[.52,.52,1.12],b:[.58,.52,1.12]}],
['J9',10,{art:'J9',a:[.48,.5,1.08],b:[.52,.5,1.12]}],['J9',10,{art:'J9',a:[.48,.6,1.55],b:[.49,.6,1.62]}],['J9',10,{art:'J9',a:[.60,.5,1.45],b:[.60,.5,1.52]}],['J9',10,{art:'J9',a:[.27,.68,1.6],b:[.28,.68,1.68]}],['J9',10,{art:'J9',a:[.75,.62,1.55],b:[.755,.62,1.62]}],['J9',10,{art:'J9',a:[.5,.5,1.12],b:[.5,.5,1.0]}],
['J10',10,{v:897.7,r:.81}],['J10',10,{v:905.8,r:.79,c:1}],
['J11',10,{v:934.6,r:.93}],['J11',10,{v:943.9,r:.91,c:1}],
['J12',10,{v:953.8,r:.92}],['J12',10,{v:963,r:.89,c:1}],['J12',10,{v:980}],['J12',10,{v:999.8}],
/* The ending 254 */
['J14',12,{road:0}],['J14',12,{road:12,c:1}],['J13',10,{road:24,c:1}],['J13',12,{road:34,c:1}],['J13',18,{road:46,c:1}],['J13',10,{road:64,c:1}],['J13',8,{road:74,c:1}],['J13',6,{road:82,c:1}]
];
for(var i=0;i<12;i++)L.push(['J15',8,{mem:i,c:1}]);for(;i<17;i++)L.push(['J15',12,{mem:i,c:1}]);L.push(['J15',10,{mem:-1,c:1}]);
/* closing memories: picture(s), centre and zoom inside the finished frame, two subtitle lines each */
var M=[[["a", ["After school. My mother."], ["B2", "fuxue", 1, 0.5, 0.5, 0.62, 0.5]]],
[["b", ["Beijing, childhood", "A kite."], ["B3", "B3n", 4, 0.6, 0.6, 0.5, 0.66]]],
[["c", ["Beijing, junior high school"], ["B4", "s/61", 3, 0.33, 0.52, 0.62, 0.5]]],
[["d", ["No. 25 High School"], ["B4", "s/63", 0, 0.2, 0.43, 0.62, 0.5]]],
[["e", ["Beijing, June 2015", "Gaokao."], ["B7", "q01gate", 1.5, 0.24, 0.46, 0.62, 0.52]]],
[["f", ["Litang Road", "My father beside me."], ["B10", "litang", 8, 0.4, 0.4, 0.68, 0.46]]],
[["g", ["El Monte, 2019", "Three miles, no licence."], ["U3", "elmonte", 3, 0.5, 0.5, 0.62, 0.5]]],
[["h", ["Temple City, 2019", "Steak and orange juice."], ["U4", "s/128", 6, 0.45, 0.45, 0.66, 0.6]]],
[["i", ["With my parents", "We sold one car and bought another."], ["U7", "dealer4", 9.5, 0.58, 0.545, 0.6, 0.69]]],
[["j", ["Near the Salton Sea", "No signal until evening."], ["U11", "U11e", 2, 0.5, 0.5, 0.64, 0.5]]],
[["k", ["USC", "It was open all night."], ["U20", "leavey", 3, 0.5, 0.5, 0.62, 0.5]]],
[["l", ["Pepperdine, Malibu", "The doctorate."], ["U29", "p/94", 5.5, 0.22, 0.12, 0.4, 0.42]]],
[["m", ["Honolulu, 2025"], ["U30", "p/98", 1.2, 0.4, 0.4, 0.66, 0.42]], ["n", ["New York, October 2025", "As dense as Beijing."], ["U35", "s/133", 0, 0.5, 0.5, 0.6, 0.6]]],
[["o", ["Arcadia, December 2025", "Five or six boxes."], ["U42", "s/106", 1, 0.5, 0.58, 0.64, 0.5]], ["p", ["LAX, December 2025", "I parked it as if I would be back."], ["U43", "laxrain", 0, 0.46, 0.46, 0.62, 0.5]]],
[["q", ["Los Angeles, December 2025"], ["U43", "laxsec", 1.5, 0.24, 0.62, 0.62, 0.5]], ["r", ["Kansai, December 2025. My girlfriend."], ["J1", "p/109", 3.7, 0.42, 0.38, 0.62, 0.44]]],
[["s", ["Japan, 2025", "Dinner for two."], ["J2", "n/J2_250.webp", 1, 0.5, 0.5, 0.62, 0.5]], ["t", ["Osaka to Saijo, March 2026", "Middle seat."], ["J8", "expwy", 6, 0.62, 0.62, 0.66, 0.42]]],
[["u", ["Saijo, March 2026", "A small hammer."], ["J10", "s/116", 3, 0.5, 0.5, 0.66, 0.6]], ["v", ["Hiroshima University, 2026", "First visit."], ["J5", "hubldg", 7, 0.5, 0.5, 0.62, 0.5]]]];
function LK(q){if(!q.k){for(var i=0;i<E.length;i++)if(E[i].id===q[2][0]&&E[i].p.go&&E[i].p.go.indexOf(q[2][1])>=0){q.k=E[i];break;}if(!q.k){console.error('memory without a scene',q[0]);q.k=E[0];}}return q.k;}
function MF(q){var e=LK(q);return window.J32Travel.files(e.p,h_.cv.width,h_.cv.height,e.n);}
var h_=null;
/* second cut */
(function(N){for(var id in N){var I=[];L.forEach(function(q,i){if(q[0]===id)I.push(i);});var old=I.map(function(i){return L[i];}),a=0,b=0;old.forEach(function(q){a+=q[1];});
 var nw=N[id].map(function(q,i){b+=q[0];if(!/^keep/.test(q[1]))return [id,q[0],q[1]];var k=+q[1].slice(4),o=old[k][2];if(o.c&&N[id][i-1]&&N[id][i-1][1]!=='keep'+(k-1)){var z={};for(var y in o)if(y!=='c')z[y]=o[y];o=z;}return [id,q[0],o];});if(Math.abs(a-b)>1e-6&&!(window.J32Free||{})[id]){console.error('length',id,a,b);continue;}L.splice.apply(L,[I[0],I.length].concat(nw));}})(window.J32New||{});
var T=0,E=L.map(function(q,i){var o={i:i,id:q[0],s:T,n:q[1],p:q[2]};T+=q[1];return o;});
if(window.J32Camera8)J32Camera8.bind(E);
// Cut 9.1: stable decoded texture lifecycle. No readiness from .complete alone.
var IM={},KEEP=new Set(),CHECK=null,DS=window.__diag={attempts:0,published:0,blocked:0,missingDraw:0,missPaths:{},evictions:0,decoded:0,decodeErrors:0,peakBytes:0,drawMs:[],gatedTimes:[]};
function img(src){
 var o=IM[src];
 if(!o){
  o=IM[src]=new Image();o._path=src;o._decoded=false;o._last=performance.now();
  o.onerror=function(){o.bad=true;};o.src=src;
  o._promise=o.decode().then(function(){o._decoded=true;DS.decoded++;},function(){o.bad=true;DS.decodeErrors++;});
  var alt=(window.J32Hi||{})[src];if(alt)o._hi=img(alt);
 }
 o._last=performance.now();if(o._hi)o._hi._last=o._last;
 if(CHECK){CHECK.add(src);if(o._hi)CHECK.add(o._hi._path);}
 return o;
}
if(window.J32Travel)window.J32Travel.img=img;
function ready(o){if(o instanceof HTMLCanvasElement)return !!(o.complete&&o.naturalWidth>0&&o.width>0&&o.height>0);return !!(o&&o._decoded&&!o.bad&&o.complete&&o.naturalWidth>0&&(!o._hi||o._hi._decoded&&!o._hi.bad&&o._hi.complete&&o._hi.naturalWidth>0));}
function has(o){var ok=ready(o);if(!ok&&CHECK){DS.missingDraw++;var k=o&&o._path||'unknown';DS.missPaths[k]=(DS.missPaths[k]||0)+1;}return ok;}
function allReady(files){return files.map(img).every(ready);}
function srcOf(p){return p.plate||p.art&&A+p.art+'.webp';}
function find(t){var a=0,b=E.length-1;while(a<b){var m=(a+b+1)>>1;if(E[m].s<=t)a=m;else b=m-1;}return E[a];}
function st(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);}
function mix(a,b,u){return a+(b-a)*u;}
/* The approved walk, three people. Stride per height is each person's own. */
var W={adult:.659206,gray:.710501,blue:.779472},WI={};['blue_cream','blue_rose','blue_green'].forEach(function(k){W[k]=W.blue;});['gray_navy','gray_olive','gray_brown'].forEach(function(k){W[k]=W.gray;});
var WALK={ratio:W,force:null,
 pick:function(b,n){return [b,b==='blue'?'blue_cream':'gray_navy',b==='blue'?'blue_rose':'gray_olive',b==='blue'?'blue_green':'gray_brown'][b==='blue'?1+n%3:n%4];},
 who:function(im){var s=im&&im.src||'';if(/fig-boy/.test(s))return null;
  if(this.force)return this.force;
  if(/woman|mother|xinyu|beach|summer/.test(s))return 'blue';if(/visitor|father/.test(s))return 'gray';return 'adult';},
 draw:function(c,who,cycle,x,y,h,dir,grade){var im=WI[who];if(!im||!has(im))return false;
  var u=((cycle%1)+1)%1,f=Math.floor(u*96)%96,k=h/391;
  c.save();c.translate(x,y);c.scale((dir<0?-1:1)*k,k);c.imageSmoothingQuality='high';
  if(grade&&grade!=='none')c.filter=grade.replace(/hue-rotate\([^)]*\)/g,'').trim()||'none';
  c.drawImage(im,(f%12)*340,Math.floor(f/12)*470,340,470,-170,-440,340,470);c.restore();return true;}};
window.J32Make=function(h){h_=h;
 var B=null,B2=null;
 function buf(b){var w=h.cv.width,hh=h.cv.height;if(!b||b.width!==w||b.height!==hh){b=document.createElement('canvas');b.width=w;b.height=hh;}return b;}
 function card(c,w,hh,name){c.fillStyle='#23282d';c.fillRect(0,0,w,hh);c.fillStyle='#8d959c';c.textAlign='center';
  c.font='400 '+Math.round(hh*.036)+'px system-ui,sans-serif';c.fillText(name||'',w/2,hh*.49);c.fillStyle='#626a71';c.font='400 '+Math.round(hh*.024)+'px system-ui,sans-serif';c.fillText('picture to come',w/2,hh*.545);}
 function flat(c,w,hh,o,p,u){
  if(!has(o)){card(c,w,hh,p.n);return;}
  if(p.k){var K=p.k,kt=u*p._n,i=0;while(i<K.length-2&&K[i+1][0]<=kt)i++;var m=st(K[i][0],K[i+1][0],kt),pose=[1,2,3].map(function(j){return mix(K[i][j],K[i+1][j],m);});p={n:p.n,a:pose,b:pose,life:p.life,_t:p._t,_n:p._n};}
  var iw=o.naturalWidth,ih=o.naturalHeight,a=p.a||[.5,.5,1.04],b=p.b||[a[0]+.02,a[1],a[2]*1.04],z=mix(a[2],b[2],u);
  var base=Math.max(hh/ih,w/iw)*z,sw=w/base,sh=hh/base,cx=mix(a[0],b[0],u)*iw,cy=mix(a[1],b[1],u)*ih;
  var sx=Math.max(0,Math.min(iw-sw,cx-sw/2)),sy=Math.max(0,Math.min(ih-sh,cy-sh/2));
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(o,sx,sy,sw,sh,0,0,w,hh);
  if(p.life)window.J32Travel.LIFE(c,w,hh,o,{k:base,ox:-sx*base,oy:-sy*base},p.life,p._t||0,p._n,{img:img,has:has,st:st,mix:mix});
 }
 function fx(c,w,hh,p,t){
  if(p.fx==='night'){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#26345c';c.fillRect(0,0,w,hh);c.restore();}
  else if(p.fx==='dusk'){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#5b6a9c';c.fillRect(0,0,w,hh);c.restore();}
  else if(p.fx==='late'){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#b9b2c6';c.fillRect(0,0,w,hh);c.restore();}
  else if(p.fx==='dawn'){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#d9d3cf';c.fillRect(0,0,w,hh);c.restore();}
  else if(p.fx==='snow'){c.save();c.fillStyle='#fff';for(var i=0;i<170;i++){var r=(i*0.61803)%1,q=(i*0.41421)%1,d=.35+.65*((i*0.7548)%1),y=((q+t*(.035+.05*d))%1.05)*hh,x=((r+t*.006*d+Math.sin(t*.7+i)*.004)%1)*w;c.globalAlpha=.30+.45*d;c.beginPath();c.arc(x,y,hh*(.0012+.0026*d),0,7);c.fill();}c.restore();}
 }
 function draw(e,t){ // t is local seconds, may run a little past the look for a join
  var p=e.p,c=h.ctx,w=h.cv.width,hh=h.cv.height;
  if(p.v!=null&&!p.go){var ok=h.v40(p.v+t*(p.r||1));if(ok===false)return false;if(p.fx){c.save();c.setTransform(1,0,0,1,0,0);fx(c,w,hh,p,t);c.restore();}return true;}
  if(p.go||p.land||p.fly||p.toff||p.truck){var z2={img:img,has:has,st:st,mix:mix},fl=window.J32Travel.files(p,w,hh,e.n);if(!allReady(fl))return false;
   c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';
   if(p.go)window.J32Travel.draw(c,w,hh,p,t,e.n,z2);else window.J32Travel.special(c,w,hh,p,t,e.n,z2);
   if(p.fxs)fx(c,w,hh,{fx:p.fxs},t);c.restore();return true;}
  var s=srcOf(p),o=s&&img(s);if(o&&!ready(o))return false;if(p.life&&!allReady(window.J32Travel.lifeFiles(p.life)))return false;p._t=t;
  p._n=e.n;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';
  if(o){if(p.car){c.save();c.beginPath();c.rect(0,0,w,hh*.8);c.clip();c.translate(0,-hh*.2);}flat(c,w,hh,o,p,Math.max(0,Math.min(1.05,t/e.n)));if(p.car){c.restore();if(!p.tone)STRIP(c,w,hh,p,t/e.n,o);}fx(c,w,hh,p,t);if(p.car){if(p.tone){B2=buf(B2);var g2=B2.getContext('2d');g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='source-over';g2.clearRect(0,0,w,hh);STRIP(g2,w,hh,p,t/e.n,o);CARS(g2,w,hh,p.car,t,e.n);g2.globalCompositeOperation='source-atop';g2.globalAlpha=.52;g2.fillStyle=p.tone;g2.fillRect(0,0,w,hh);g2.globalAlpha=1;c.drawImage(B2,0,0);LAMP(c,w,hh,p.car,t);}else CARS(c,w,hh,p.car,t,e.n);}if(has(o))h.overlay&&h.overlay(c);}
  else if(p.road!=null)ROAD(c,w,hh,p.road+t);
  else MEM(c,w,hh,p.mem,t,e.n);
  c.restore();return true;
 }
 var CT={sienna:{f:'../s4a-art/sienna.webp',m:5.09,w:[[301,410],[1079,409]],r:101,rim:69},sevenseat:{f:'sevenseat_cut.webp',m:4.95,w:[[228.6,324],[871.2,323.4]],r:83.4,rim:58},sedan:{f:'sedan_cut.webp',m:4.66,w:[[207.4,275.4],[854.2,275.4]],r:82.2,rim:57}};
 function STRIP(c,w,hh,p,u,o){var r=img(A+'road_strip.webp');if(!has(r))return;var k=hh*.2/r.naturalHeight,W=r.naturalWidth*k,z=mix(p.a[2],p.b[2],u),pan=mix(p.a[0],p.b[0],u)*o.naturalWidth*Math.max(hh/o.naturalHeight,w/o.naturalWidth)*z;var x=-(pan%W);c.imageSmoothingQuality='high';for(;x<w;x+=W)c.drawImage(r,x,hh*.8,W+1,hh*.2+1);}
 function LAMP(c,w,hh,n,t){var W=w*CT[n].m*.0605,x=w*.06+w*.115*t;H=W*512/1300,y=hh*.93-H;c.save();c.globalCompositeOperation='screen';c.save();c.translate(x+W*1.38,hh*.945);c.scale(1,.12);var g=c.createRadialGradient(0,0,0,0,0,W*.62);g.addColorStop(0,'rgba(255,226,170,.40)');g.addColorStop(.5,'rgba(255,222,165,.16)');g.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,W*.62,0,7);c.fill();c.restore();[[.935,.49,.09,'rgba(255,238,205,.95)'],[.05,.42,.05,'rgba(255,70,35,.55)']].forEach(function(q){var a=x+W*q[0],b=y+H*q[1],r=W*q[2],g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,q[3]);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(a,b,r,0,7);c.fill();});c.restore();}
 function CARS(c,w,hh,n,t,len){var C=CT[n],im=img(A+C.f);if(!has(im))return;var W=w*C.m*.0605,k=W/im.naturalWidth,v=w*.115,x=w*.06+v*t,y=hh*.93-im.naturalHeight*k,a=v*t/(C.r*k);
  c.save();c.fillStyle='rgba(12,14,18,.5)';c.filter='blur('+(hh*.006).toFixed(1)+'px)';c.beginPath();c.ellipse(x+W*.5,hh*.928,W*.49,hh*.011,0,0,7);c.fill();c.filter='none';c.imageSmoothingQuality='high';
  c.translate(x,y);c.scale(k,k);
  var d=img(A+'driver.png');if(has(d)){var fx=n==='sedan'?520:590,fy=n==='sedan'?44:52;c.save();c.beginPath();c.rect(fx-20,fy-10,170,n==='sedan'?72:92);c.clip();c.filter='brightness(.5)';c.drawImage(d,fx,fy,140*.74,180*.74);c.restore();}
  c.drawImage(im,0,0);C.w.forEach(function(q){c.save();c.translate(q[0],q[1]);c.beginPath();c.arc(0,0,C.rim,0,7);c.clip();c.rotate(a);c.drawImage(im,q[0]-C.r,q[1]-C.r,2*C.r,2*C.r,-C.r,-C.r,2*C.r,2*C.r);c.restore();});c.restore();}
 /* The ending, first drawn with plain shapes. T is seconds since 28:00. */
 function ROAD(c,w,hh,T){window.J32Road(c,w,hh,T,{img:img,has:has,st:st,mix:mix});}
 function MEM(c,w,hh,n,t,len){window.J32Mem(c,w,hh,n,t,len,{img:img,has:has,st:st,mix:mix,M:M,LK:LK,dir:A+'mem/',card:card});}
 // All look assets are pinned as a set, including the prior and next looks and both sides of a wipe.
 function lookFiles(e){
  var p=e.p, f=[],s=srcOf(p);if(s)f.push(s);
  if(p.life)f=f.concat(window.J32Travel.lifeFiles(p.life));
  if(p.go||p.land||p.fly||p.toff||p.truck)f=f.concat(window.J32Travel.files(p,h.cv.width,h.cv.height,e.n));
  if(p.road!=null)f=f.concat(J32RoadFiles);
  if(p.car)f=f.concat([A+CT[p.car].f,A+'driver.png',A+'road_strip.webp']);
  if(p.mem>=0)M[p.mem].forEach(function(q){f=f.concat(MF(q));});
  if(e.i){var wp=wipeOf(e,E[e.i-1]);if(wp)f.push(wp);}
  if(e._dynamic)f=f.concat(Array.from(e._dynamic));
  return Array.from(new Set(f));
 }
 var warmIndex=-1,warmEpoch=0;
 function protect(f){KEEP.add(f);var o=img(f);if(o._hi)KEEP.add(o._hi._path);return o;}
 function warm(t){
  var e=find(Math.min(T-1e-6,t));warmEpoch++;KEEP=new Set();
  var list=[e];if(e.i)list.push(E[e.i-1]);
  for(var i=e.i+1;i<E.length&&(i===e.i+1||E[i].s<t+22);i++)list.push(E[i]);
  var epoch=warmEpoch;
  list.forEach(function(q){lookFiles(q).forEach(protect);});
  // Once each plate has decoded, resolve the deterministic planned crowd and all its atlases.
  list.forEach(function(q){if(q.p.go){var o=img(A+q.p.go);o._promise.then(function(){if(epoch===warmEpoch&&ready(o))lookFiles(q).forEach(protect);});}});
  if(e.i!==warmIndex){warmIndex=e.i;prune();}
 }
 function prune(){
  var keys=Object.keys(IM),size=keys.reduce(function(n,k){var o=IM[k];return n+4*o.naturalWidth*o.naturalHeight;},0);
  DS.peakBytes=Math.max(DS.peakBytes,size);
  var linked=new Set();keys.forEach(function(k){if(IM[k]._hi)linked.add(IM[k]._hi._path);});
  var candidates=keys.filter(function(k){return !linked.has(k);}).sort(function(a,b){return IM[a]._last-IM[b]._last;});
  var now=performance.now();
  for(var i=0;i<candidates.length&&size>950e6;i++){
   var k=candidates[i],o=IM[k],pair=[k];if(o._hi)pair.push(o._hi._path);
   if(pair.some(function(f){return KEEP.has(f)||!IM[f]||!IM[f]._decoded||now-IM[f]._last<10000;}))continue;
   pair.forEach(function(f){var v=IM[f];size-=4*v.naturalWidth*v.naturalHeight;delete IM[f];DS.evictions++;});
  }
 }
 function memReady(e){return !(e.p.mem>=0)||allReady(M[e.p.mem].flatMap(MF));}
 /* A near object (trunk, wall, column) crosses from right to left and carries the next place in behind it. */
 var WP={tree:'w_tree.webp',brick:'w_brick.webp',stone:'w_stone.webp',palm:'w_palm.webp',wood:'w_wood.webp',red:'w_red.webp'},JW=.92;
 function wipeOf(e,q){if(e.p.c||e.p.road!=null||e.p.mem!=null||q.p.mem!=null)return null;var j=e.p.j;if(j==='d')return null;return A+'n/'+(WP[j]||(/^B/.test(e.id)?(e.i%2?WP.tree:WP.stone):/^U/.test(e.id)?(e.i%3===0?WP.brick:e.i%3===1?WP.palm:WP.stone):(e.i%2?WP.wood:WP.stone)));}
 var FI=null;
 function render(t){
  var start=performance.now(),e=find(Math.min(T-1e-6,Math.max(0,t))),l=t-e.s,prev=e.i&&t<T&&l<Math.max(JW,e.p.J||.5)&&!e.p.c?E[e.i-1]:null;
  DS.attempts++;
  // Every required dependency is synchronously checked before touching even the work canvas.
  var files=lookFiles(e).concat(prev?lookFiles(prev):[]);
  if(!allReady(files)){DS.blocked++;if(DS.gatedTimes.length<200)DS.gatedTimes.push(t);return false;}
  // A second preflight catches crowd dependencies after the plate dimensions become available.
  if(!allReady(lookFiles(e).concat(prev?lookFiles(prev):[]))){DS.blocked++;return false;}
  CHECK=new Set();window.J32UnsafeTexture=false;FI=null;var ok;
  try{ok=render0(t);}finally{
   var used=CHECK;CHECK=null;
   e._dynamic=e._dynamic||new Set();used.forEach(function(f){e._dynamic.add(f);KEEP.add(f);});
   // Dynamic requests from any draw branch, including shadows and transition layers, invalidate the frame.
   if(window.J32UnsafeTexture||!Array.from(used).every(function(f){return ready(IM[f]);}))ok=false;
  }
  if(ok===false){DS.blocked++;if(DS.gatedTimes.length<200)DS.gatedTimes.push(t);return false;}
  if(FI&&window.J32Finish)window.J32Finish(h.cv,h.ctx,FI[0],FI[1],FI[2],FI[3]);
  DS.published++;DS.drawMs.push(performance.now()-start);if(DS.drawMs.length>3000)DS.drawMs.shift();return true;
 }
 function render0(t){
  t=Math.max(0,Math.min(T,t));
  var e=find(Math.min(T-1e-6,t)),l=t-e.s,J=e.p.J||.5;
  if(t>=T){e=E.filter(function(q){return q.p.road===34;})[0];l=6;} // rest on the torii, never on black
  if(!memReady(e)||e.p.road!=null&&J32RoadFiles.filter(function(f){return !ready(img(f));}).length||e.p.car&&!(ready(img(A+CT[e.p.car].f))&&ready(img(A+'driver.png'))&&ready(img(A+'road_strip.webp'))))return false;
  var wq=e.i&&l<JW&&t<T?wipeOf(e,E[e.i-1]):null;if(wq){var wi=img(wq);if(!ready(wi))return false;if(has(wi)){
    var q=E[e.i-1];if(draw(q,q.n+l)===false)return false;var w=h.cv.width,hh=h.cv.height;
    B=buf(B);var g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(h.cv,0,0);
    if(draw(e,l)===false)return false;var ow=w*.30,xb=w+ow*.55-(w+ow*1.1)*(l/JW),c=h.ctx;
    c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';
    if(xb>0){c.save();c.beginPath();c.rect(0,0,Math.min(w,xb),hh);c.clip();c.drawImage(B,0,0);c.restore();}
    c.drawImage(wi,xb-ow/2,0,ow,hh);c.restore();FI=[q,e,Math.max(0,xb),0];return true;}}
  if(e.i&&l<J&&!e.p.c&&t<T){
    var q=E[e.i-1];if(draw(q,q.n+l)===false)return false;
    B=buf(B);var g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(h.cv,0,0);
    if(draw(e,l)===false)return false;
    var c=h.ctx;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1-st(0,J,l);c.globalCompositeOperation='source-over';c.filter='none';c.drawImage(B,0,0);c.restore();FI=[q,e,-1,st(0,J,l)];return true;
  }
  FI=[e,e,-1,0];return draw(e,l)!==false;
 }
 return {END:T,render:render,manage:warm,looks:E,find:find,walk:WALK,missing:function(){return Object.keys(IM).filter(function(f){return IM[f].bad;});}};
};
window.J32Walk=WALK;window.J32Looks=E;window.J32Total=T;
})();
/* ---- the ending: the coast road, the torii, the dark, the white line ---- */
(function(){
var A='assets/journey-32/',V=690,NEAR=900;
function ease(T,a,b,v0,v1){ // distance covered when speed goes from v0 to v1 between a and b
 function g(x){if(x<=a)return v0*x;var u=Math.min(1,(x-a)/(b-a)),s=u*u*u-.5*u*u*u*u;return v0*a+(b-a)*(v0*u+(v1-v0)*s)+Math.max(0,x-b)*v1;}return g(T);}
window.J32Road=function(c,w,hh,T,q){
 var st=q.st,im=function(n){return q.img(A+n);},k=hh/V,W=w/k;
 var far=im('end_far.webp'),tor=im('end_torii.png'),hill=im('end_hill.webp'),hills=im('end_hills.png'),rail=im('end_rail.png'),gnd=im('end_ground.webp'),car=1,drv=1;
 var road=st(46,52,T),rim=st(51,58,T),sea=st(57,62.4,T),last=st(61.4,64,T),stop=74;
 var camS=T<stop?0:ease(T-stop,0,6,0,NEAR),near=NEAR*T-camS,wheel=NEAR*T; // the car keeps its speed, the camera slows and stops
 var fs=-305+53*(-24.5)+ease(T,38,46,53,5);
 c.save();c.fillStyle='#000';c.fillRect(0,0,w,hh);c.scale(k,k);c.imageSmoothingQuality='high';
 var rise=st(82,88,T)*(hh*.17)/k;
 if(last<1){
  // far water, islands and sky; the picture is continued by its own mirror image on both sides
  var iw=far.naturalWidth,i0=Math.floor(fs/iw);
  for(var i=i0;i*iw<fs+W;i++){c.save();c.translate(i*iw-fs,0);if(i&1){c.translate(iw,0);c.scale(-1,1);}c.drawImage(far,-1,0,iw+2,far.naturalHeight);if(rim>0){c.globalAlpha=.9*rim;c.drawImage(hills,-1,230,iw+2,hills.naturalHeight);}c.restore();}
  var lf=1-Math.min(1,rim*1.5);if(lf>0){c.save();c.strokeStyle='rgba(38,34,44,'+(.75*lf)+')';c.lineCap='round';for(var bi_=0;bi_<9;bi_++){var ph=bi_*1.7,bx_=((260+bi_*47+(bi_%3)*18+T*(24+bi_%4*3))%(W+260))-130,by_=118+(bi_%5)*17+Math.sin(T*.8+ph)*7,sp=5+bi_%3*1.6,fl=Math.sin(T*(6.4+bi_%3)+ph)*(Math.sin(T*.5+ph)>-.2?1:.15);c.lineWidth=1.25;c.beginPath();c.moveTo(bx_-sp,by_-sp*.55*fl);c.quadraticCurveTo(bx_-sp*.4,by_-sp*.28*fl-1,bx_,by_);c.quadraticCurveTo(bx_+sp*.4,by_-sp*.28*fl-1,bx_+sp,by_-sp*.55*fl);c.stroke();}c.restore();}
  if(window.J32Air&&last<1&&rim<.98){var tm=c.getTransform(),Y0=Math.round(tm.f+396*tm.d),Y1=Math.round(tm.f+604*tm.d);c.save();c.setTransform(1,0,0,1,0,0);window.J32Air.sea(c,c.canvas,0,Y0,c.canvas.width,Math.min(c.canvas.height,Y1)-Y0,{t:T,A:1.15*(1-rim*.6),ox:fs*tm.a,sc:c.canvas.height/704,gl:.20*(1-rim),hz:0});c.restore();}
  // light goes only down: near water first, then the hills' foot, then all of it
  if(rim>0){var g=c.createLinearGradient(0,0,0,383);g.addColorStop(0,'rgba(4,6,14,'+(.62*rim)+')');g.addColorStop(.6,'rgba(6,7,14,'+(.34*rim)+')');g.addColorStop(1,'rgba(8,7,12,'+(.16*rim)+')');c.fillStyle=g;c.fillRect(0,0,W,383.5);
   var dk=.30*rim+.70*sea,near2=Math.min(1,.55*rim+sea*1.6),g2=c.createLinearGradient(0,383,0,604);g2.addColorStop(0,'rgba(5,6,12,'+Math.min(1,.18*rim+.82*sea*sea)+')');g2.addColorStop(.45,'rgba(4,5,10,'+Math.min(1,dk)+')');g2.addColorStop(1,'rgba(2,3,6,'+near2+')');c.fillStyle=g2;c.fillRect(0,383,W,221);}
  if(rim>.05){c.save();c.globalAlpha=Math.min(1,rim*1.4);c.filter='brightness('+Math.max(.0,.62-.62*st(54,62,T)).toFixed(3)+')';c.drawImage(tor,1250-fs,270);c.restore();}
  if(last>0){c.fillStyle='rgba(0,0,0,'+last+')';c.fillRect(0,0,W,604);}
  // wooded hills close to the road, which open at 28:12
  var ms=260*T,hw=hill.naturalWidth/.6,hhh=hill.naturalHeight/.6;
  [-1830,4425-hw].forEach(function(x){var X=x-ms;if(X>W||X+hw<0)return;c.drawImage(hill,X,598-hhh,hw,hhh);});
  // rail
  if(rim<1){var rw=rail.naturalWidth,rx=-(near%rw);c.save();c.globalAlpha=1-rim;if(rim>0)c.filter='brightness('+(1-.8*rim).toFixed(2)+')';for(var x=rx;x<W;x+=rw)c.drawImage(rail,x,500);c.restore();}
  if(rim>0){c.fillStyle='rgba(3,4,7,'+(rim*.0)+')';}
 }
 // ground: kerb, asphalt and the painted line, all at road speed
 var gw=gnd.naturalWidth,gx=-(near%gw),gh=gnd.naturalHeight;
 for(var x2=gx;x2<W;x2+=gw)c.drawImage(gnd,0,0,gw,gh,x2,590,gw+.6,gh);
 if(rim>0){var g5=c.createLinearGradient(0,572,0,592);g5.addColorStop(0,'rgba(0,0,0,0)');g5.addColorStop(1,'rgba(0,0,0,'+rim+')');c.fillStyle=g5;c.fillRect(0,572,W,28);c.fillStyle='rgba(0,0,0,'+rim+')';c.fillRect(0,598,W,42);}
 if(road>0){var g3=c.createLinearGradient(0,V,0,622);g3.addColorStop(0,'rgba(0,0,0,'+Math.min(1,road*1.35)+')');g3.addColorStop(1,'rgba(0,0,0,'+Math.min(1,road*.72+rim*.5)+')');c.fillStyle=g3;c.fillRect(0,622,W,V-622);}
 // head lamp pool on the road ahead
 var cx=T<stop?560:560+camS,lamp=st(44,56,T);
 if(lamp>0){var lx=cx+455;c.save();c.translate(lx+40,651);c.scale(1,.052);var g4=c.createRadialGradient(60,0,10,230,0,430);g4.addColorStop(0,'rgba(255,230,184,'+(.50*lamp)+')');g4.addColorStop(.35,'rgba(255,220,165,'+(.26*lamp)+')');g4.addColorStop(1,'rgba(255,208,150,0)');c.fillStyle=g4;c.beginPath();c.arc(230,0,430,0,7);c.fill();c.restore();}
 // the road's own paint stays lit
 var ly=640-rise,lv=Math.max(road,rim);
 if(lv>0){if(rise>0){c.fillStyle='#000';c.fillRect(0,600,W,V-600);}
  c.save();c.globalAlpha=lv;var worn=1-last;c.fillStyle='#ece9e2';c.fillRect(0,ly,W,5.2);
  if(worn>0){c.globalAlpha=lv*worn*.5;c.fillStyle='#8f8c88';for(var n=0;n<26;n++){var p=((n*.61803)%1)*gw*5,xx=((p-near)%(gw*5)+gw*5)%(gw*5);if(xx<W)c.fillRect(xx,ly+((n*7)%5),6+(n*13)%26,1);}}
  c.restore();}
 // the car
 if(cx<W+40){var cy=398,dim=1-.42*rim;
  c.save();c.translate(cx,0);
  c.fillStyle='rgba(0,0,0,'+(.55)+')';c.save();c.filter='blur('+(4*k).toFixed(1)+'px)';c.beginPath();c.ellipse(228,637,214,6.5,0,0,7);c.fill();c.restore();
  var hb=im('cars/hb9_d.webp'),hn=im('cars/hb9_n.webp'),TV=window.J32Travel,nt=st(42,54,T),sc=328/697,bx=64-200*sc,by=638-390*sc,wa=wheel/(89*sc);
  c.save();c.translate(bx,by+Math.sin(T*8.3)*.25);c.scale(sc,sc);
  c.filter=dim<1?'brightness('+dim.toFixed(3)+')':'none';c.drawImage(hb,0,0);if(nt>0){c.globalAlpha=nt;c.drawImage(hn,0,0);c.globalAlpha=1;}c.restore();
  c.save();c.translate(bx,by);c.scale(sc,sc);c.filter=dim<1?'brightness('+dim.toFixed(3)+')':'none';[[200,301],[897,301]].forEach(function(u,i_){TV.wheel(c,nt>.5?hn:hb,[u[0],u[1]],64,wa,NEAR/(89*sc)/24);});c.filter='none';c.restore();
  c.restore();
  if(false&&lamp>0){c.save();c.globalCompositeOperation='lighter';var r=c.createRadialGradient(cx+14,549,2,cx+14,549,58);r.addColorStop(0,'rgba(255,40,24,'+(.42*lamp)+')');r.addColorStop(1,'rgba(255,20,10,0)');c.fillStyle=r;c.fillRect(cx-50,485,130,130);
   var r2=c.createRadialGradient(cx+482,575,2,cx+482,575,54);r2.addColorStop(0,'rgba(255,238,205,'+(.6*lamp)+')');r2.addColorStop(1,'rgba(255,225,180,0)');c.fillStyle=r2;c.fillRect(cx+424,517,120,120);c.restore();}
 }
 c.restore();
};
window.J32RoadFiles=['end_far.webp','end_torii.png','end_hill.webp','end_hills.png','end_rail.png','end_ground.webp','cars/hb9_d.webp','cars/hb9_n.webp','spr/boatf.png','spr/ferry3.png','spr/boatr.png','spr/pelican.webp'].map(function(n){return A+n;});
/* ---- closing memories on the white line ---- */
var edge={};
var MC=[null,null,null];
function live(k,m,t,iw,ih,q){var e=q.LK(m),r=m[2],f=r[6],W=Math.round(iw/f),H=Math.round(W*.44),v=MC[k]||(MC[k]=document.createElement('canvas')),b=MC[2]||(MC[2]=document.createElement('canvas'));if(b.width!==W||b.height!==H){b.width=W;b.height=H;}if(v.width!==iw||v.height!==ih){v.width=iw;v.height=ih;}
 var tt=Math.min(e.n-.05,r[2]+t),g=b.getContext('2d'),p=e.p,sv={};g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';if(!p._mem){var c={};for(var z in p)c[z]=p[z];['_k','_P','_pt','_ps','_x0'].forEach(function(z){delete c[z];});if(p._x0!=null)c.x=p._x0;if(c.cam)c.cam=c.cam.slice();p._mem=c;}
 window.J32Travel.draw0(g,W,H,p._mem,tt,e.n,q);
 g=v.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,iw,ih);var u=Math.min(1,t/7.5),cx=(r[3]+(r[4]-r[3])*u)*W,x=Math.max(0,Math.min(W-iw,cx-iw/2)),y=Math.max(0,Math.min(H-ih,r[5]*H-ih/2));g.drawImage(b,x,y,iw,ih,0,0,iw,ih);
 g.globalCompositeOperation='destination-in';var l=g.createLinearGradient(0,0,iw,0);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(.12,'#000');l.addColorStop(.88,'#000');l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,iw,ih);
 var n=g.createLinearGradient(0,0,0,ih);n.addColorStop(0,'rgba(0,0,0,0)');n.addColorStop(.22,'#000');n.addColorStop(1,'#000');g.fillStyle=n;g.fillRect(0,0,iw,ih);g.globalCompositeOperation='source-over';return v;}
window.J32Mem=function(c,w,hh,n,t,len,q){
 var st=q.st,ly=(640/690-.17)*hh,px=Math.max(14,Math.round(hh*.0284));
 c.fillStyle='#000';c.fillRect(0,0,w,hh);
 function line(){c.globalAlpha=1;c.fillStyle='#ece9e2';c.fillRect(0,ly,w,5.2*hh/690);}
 if(n<0){line();return;}
 var M=q.M[n],two=M.length>1,iw=Math.round(w*(two?.38:.42)),ih=Math.round(iw*.62),drift=-w*.0032*t;
 M.forEach(function(m,j){var on=two?(j?st(5,6.6,t):st(0,2,t)):st(0,2,t),off=two?1-st(10,12,t):1-st(6.5,8,t),a=on*off;if(a<=0)return;
  var x=(two?(j?w*.545:w*.075):(w-iw)/2)+drift,im=1;
  {var lv_=live(j,m,Math.max(0,t-(two&&j?5:0)),iw,ih,q);c.globalAlpha=a;c.filter='brightness(.92)';c.drawImage(lv_,x,ly-ih);c.filter='none';}
  var ta=(two?(j?st(5.5,6.8,t):st(.5,2,t)):st(.5,2,t))*off;c.globalAlpha=ta;c.fillStyle='#d9d6cf';c.textAlign='left';c.textBaseline='alphabetic';c.font='400 '+px+'px Georgia,"Times New Roman",serif';
  m[1].forEach(function(s,i){c.fillText(s,x+iw*.05,ly+hh*.062+i*px*1.45);});});
 line();
};
})();
