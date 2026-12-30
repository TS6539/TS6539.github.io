/* Second cut, Dec 28: travelling scenes that replace still pictures and old plates. Seconds per scene never change. */
(function(){
var HD=/*HEADS*/{"h20":{"f":"h20","o":141,"u":2,"p":[1609,501],"keep":[[1578,520],[1600,501],[1612,506],[1628,522],[1640,560],[1570,560]]},"h29":{"f":"h29","o":186,"u":2,"p":[1866,416],"keep":[[1836,440],[1846,420],[1862,424],[1870,440],[1872,432],[1880,426],[1890,430],[1896,440],[1890,460],[1850,470]]},"h36":{"f":"h36","o":156,"u":2,"p":[1487,383],"keep":[[1466,400],[1478,385],[1494,391],[1504,400],[1505,388],[1514,386],[1522,394],[1524,420],[1470,420]]},"h7":{"f":"h7","o":138,"u":2,"p":[801,384],"keep":[[772,410],[786,397],[800,394],[812,391],[826,402],[826,430],[772,430]]},"h9a":{"f":"h9a","o":193,"u":1.5,"p":[1356,180],"keep":[[1325,215],[1345,205],[1362,196],[1382,196],[1420,240],[1420,330],[1300,330],[1310,235]]},"h9b":{"f":"h9b","o":193,"u":1.5,"p":[984,370],"keep":[[900,404],[925,400],[945,396],[975,398],[990,392],[1000,402],[1012,420],[1040,480],[1040,600],[880,600]]},"h2a":{"f":"h2a","o":180,"u":3,"p":[1059,312],"keep":[[1040,328],[1055,322],[1072,322],[1090,340],[1090,370],[1030,370]]},"h2b":{"f":"h2b","o":189,"u":3,"p":[1181,280],"keep":[[1170,292],[1184,284],[1200,276],[1222,300],[1222,330],[1170,330]]}};/*END*/
function G(go,o){o.go=go+(/\.\w+$/.test(go)?'':'.webp');return o;}
function hero(n,c,o){var a={n:n,c:c,y:.945,d:'f',dir:1};for(var k in o||{})a[k]=o[k];return a;}
function duo(m,g,c,o){o=o||{};var q={},r={},k;for(k in o){q[k]=o[k];r[k]=o[k];}q.ph=.0;r.ph=.12;r.sp=o.sp2||1.0;q.sp=o.sp1||1;return [hero(g,c-(o.gap||.036),r),hero(m,c+(o.gap||.036),q)];}
function car(n,c,v,y,o){var a={car:n,c:c,v:v,y:y,d:'p',dir:1};for(var k in o||{})a[k]=o[k];return a;}
var CN=['navy_grey','gfs_green','hoodie_grey','mo_su','olive_blue','gfs_rose','navy_brown','hoodie_green','mo_sp','fa_sp'],
    CNK=['child_blue','mo_sp','child_yellow','fa_sp','hoodie_grey','gfs_green','child','navy_grey'],
    US=['hoodie_red','gfs_green','olive_tan','navy_grey','gfs_rose','hoodie_green','olive_blue','gfs'],
    JP=['navy_grey','gfs_rose','olive_tan','navy_brown','gfw','hoodie_grey','gfs_green','olive_blue'],
    NY=['navy_grey','gfw','hoodie_red','navy_brown','mo_au','hoodie_green','olive_tan','fa_au'],SP=['navy_grey','gfs_rose','olive_tan','mo_sp','hoodie_grey','olive_blue','fa_sp','gfs_green'],WN=['navy_grey','gfw','navy_brown','hoodie_grey','mo_au','fa_au'];
var NT='brightness(.46) saturate(.8)',LT='brightness(.62) sepia(.28) saturate(1.15)',DK='brightness(.86) sepia(.14)',SN='brightness(.93) saturate(.72)';
var N={};
/* ---- Beijing ---- */
function B1(z,x,A,cr){return G('B1e',{z:z,x:x,pm:.078,sh:.3,mask:[{y:.921,p:[[1124,640],[1128,628],[1145,620],[1190,614],[1215,592],[1225,588],[1300,588],[1322,605],[1336,620],[1342,636],[1340,655],[1320,660],[1312,668],[1290,668],[1282,660],[1182,660],[1172,669],[1155,666],[1145,658],[1130,650]]}],A:A,crowd:[{d:'p',n:cr,y:.908,dy:.008,set:CNK,seed:x*10}]});}
N.B1=[[10,B1(1.42,.05,[{n:'mo_sp',c:.40,y:.912,d:'p'},{n:'child',c:.44,y:.914,d:'p',ph:.3},{spr:'b1rider',c:.62,v:2.6,y:.945,pm:.083,d:'p'}],8)],
 [12,B1(1.6,.24,[{n:'mo_sp',c:.47,y:.912,d:'p'},{n:'child',c:.52,y:.914,d:'p',ph:.3},car('silver',.35,5,.985,{pm:.092,drv:0})],9)],
 [10,B1(1.42,.40,[{n:'mo_sp',c:.46,y:.912,d:'p'},{n:'child',c:.50,y:.914,d:'p',ph:.3},{spr:'b1rider',c:.3,v:2.9,y:.945,pm:.083,d:'p'},car('dgreen',.75,6,.985,{pm:.092,drv:0})],9)]];
function B2(z,x,A,n,sd){return G('B2e',{z:z,x:x,pm:.152,A:A,crowd:[{d:'p',n:n,y:.842,dy:.02,set:CNK,seed:sd}]});}
N.B2=[[10,'keep0'],[12,B2(1.18,.03,[{n:'child',c:.42,y:.852,d:'p'}],9,1)],[12,B2(1.5,.30,[{n:'child',c:.5,y:.852,d:'p'}],10,2)],
 [10,G('ditan',{z:1.22,x:.02,pm:.093,mask:[{y:.875,p:[[1048,540],[1070,520],[1880,520],[1880,690],[1700,695],[1685,712],[1590,712],[1580,695],[1290,700],[1275,712],[1190,712],[1175,700],[1060,695],[1045,670]]}],A:[{n:'child',c:.36,y:.864,d:'p'},{n:'mo_sp',c:.33,y:.862,d:'p'},car('dgreen',.6,6,.955,{pm:.105,drv:0})],crowd:[{d:'p',n:9,y:.862,dy:.008,set:CNK,seed:4}]})]];
N.B3=[[10,G('B3e',{z:1.16,x:.14,pm:.075,v:.35,sh:.35,kite:[.30,.72,.24],A:[{n:'child',c:.56,y:.80,d:'p'}]})],[12,G('B3e',{z:1.34,x:.18,pm:.075,v:.5,sh:.35,kite:[.34,.78,.20],A:[{n:'child',c:.60,y:.80,d:'p',ph:.4}]})],[10,'keep2']];
function B5(z,x,rc,n,A){return G('B5e',{z:z,x:x,pm:.125,tint:'#c08a5e',sh:.5,mask:[{y:.83,p:[[1293,548],[1300,535],[1320,527],[1345,522],[1380,515],[1405,490],[1430,477],[1470,470],[1475,462],[1500,462],[1520,472],[1545,478],[1580,500],[1585,508],[1640,520],[1650,535],[1655,560],[1650,572],[1612,580],[1605,595],[1575,598],[1560,585],[1420,585],[1410,592],[1390,597],[1365,597],[1350,580],[1300,577],[1293,560]]},{y:.835,p:[[1757,390],[2172,390],[2172,600],[1990,600],[1975,608],[1940,608],[1925,590],[1880,592],[1757,578]]}],A:[{spr:'b5rider',c:rc,v:2.3,y:.876,pm:.134,d:'p',tone:'none'}].concat(A||[]),crowd:[{d:'p',n:n,y:.807,dy:.008,set:CN,seed:z*7}]});}
N.B5=[[10,B5(1.42,.02,.45,6)],[10,B5(1.3,.20,.52,7)],[12,B5(1.62,.26,.5,6)],[10,B5(1.36,.38,.55,7,[car('taxi2',.30,5,.965,{pm:.142,drv:0,lamp:1,tone:NT})])]];
N.B4=[[8,G('r3/fuxue2010',{z:1.26,x:.02,pm:.125,A:[{n:'child_yellow',c:.60,y:.93,d:'p'},{n:'child',c:.45,y:.94,d:'p',h:1.42}],crowd:[{d:'p',n:9,y:.915,dy:.05,set:CNK,seed:3}]})],[10,G('r3/chengxian2010',{z:1.3,x:.03,pm:.125,A:[{n:'hoodie',c:.48,y:.94,d:'p',h:1.55}],crowd:[{d:'p',n:9,y:.92,dy:.05,set:CN.concat(CNK),seed:5}]})],[10,'keep2']];
N.B6=[[10,G('r3/wangfujing',{z:1.3,x:.03,pm:.118,A:[{n:'hoodie',c:.48,y:.925,d:'p'}],crowd:[{d:'p',n:13,y:.895,dy:.07,set:NY,seed:6}]})],[10,G('r3/wangfujing',{z:1.3,x:.40,pm:.118,A:[{n:'hoodie',c:.52,y:.925,d:'p'}],crowd:[{d:'p',n:14,y:.895,dy:.07,set:NY,seed:9}]})]];
N.B7=[[8,'keep0'],[12,G('no171',{z:1.24,x:.02,pm:.106,A:[{n:'hoodie',c:.52,y:.905,d:'p'}],crowd:[{d:'p',n:12,y:.875,dy:.05,set:CN.concat(['mo_su','fa_su','hoodie_red']),seed:7}]})],[8,G('r3/gaokao',{z:1.3,x:.12,pm:.118,A:[{n:'hoodie',c:.50,y:.925,d:'p'},{n:'mo_su',c:.42,y:.915,d:'p'},{n:'fa_su',c:.385,y:.905,d:'p'}],crowd:[{d:'p',n:10,y:.905,dy:.05,set:CN,seed:8}]})]];
N.B11=[[10,street('r3/bift',.077,.94,'pave_day',CN,{z:1.22,x:.22,A:[hero('hao_olive',.47)],n:6,seed:41})]];
/* ---- United States ---- */
N.U1=[[8,{land:1}],[10,G('r3/freeway',{z:1.42,x:.07,pm:.112,v:1,dusk:1,tone:'brightness(.6) saturate(.9)',A:[car('taxius',.52,2.6,.955,{pm:.122,lamp:1}),car('suv',.2,6.5,.90,{pm:.112,lamp:1}),car('black',.75,7.5,.90,{pm:.112,lamp:1})]})]];
function street(p,pm,ry,fr,cr,o){o=o||{};var s={z:o.z||1.22,x:o.x==null?.03:o.x,up:o.up||.135,pm:pm,fm:.185,front:fr,tone:o.tone,sh:o.sh,A:(o.A||[]),crowd:[{d:'f',n:o.n||6,y:.925,dy:.05,set:cr,seed:o.seed||1,sp:1}]};
 if(o.far)s.crowd.push({d:'p',n:o.fn||7,y:o.far,dy:.006,set:cr,seed:(o.seed||1)+3});return G(p,s);}
N.U17=[[8,G('bg_pepperdine.png',{z:1.28,x:.03,pm:.115,A:[hero('hao_navy',.5,{d:'p',y:.95})],crowd:[{d:'p',n:6,y:.94,dy:.02,set:US,seed:2}]})],[10,'keep1']];
N.U19=[[10,'keep0'],[10,G('bg_koreatown.png',{z:1.3,x:.03,pm:.165,tone:NT,tint:'#8d7178',sh:.55,A:[hero('hao_navy',.48,{d:'p',y:.965}),car('silver',.62,5,.80,{pm:.105,lamp:1,tone:NT})],crowd:[{d:'p',n:7,y:.95,dy:.03,set:US,seed:3}]})]];
N.U24=[[10,street('r3/philly',.087,.94,'pave_day',US,{A:[hero('hao_olive',.46),car('silver',.7,5,.975,{pm:.094})],n:6,seed:4})]];
N.U25=[[10,street('r3/hollywood',.066,.92,'pave_day',US,{A:[hero('hao_su',.46),car('suv',.3,6,.945,{pm:.075}),car('black',.8,6.5,.945,{pm:.075})],n:8,seed:5})]];
N.U26=[[10,G('r3/pier',{z:1.5,x:.02,pm:.125,A:[hero('hao_su',.48,{d:'p',y:.95})],crowd:[{d:'p',n:8,y:.945,dy:.05,set:US,seed:6}]})],[10,G('r3/pier',{z:1.5,x:.30,pm:.125,dusk:1,tone:'brightness(.56) sepia(.1) saturate(.85)',tint:'#8680a6',A:[hero('hao_su',.52,{d:'p',y:.95})],crowd:[{d:'p',n:7,y:.945,dy:.05,set:US,seed:7}],lamps:[[.052,.435],[.209,.435],[.514,.435],[.768,.435],[.93,.345]]})]];
N.U28=[[10,G('bg_pasadena.png',{z:1.3,x:.05,pm:.125,A:[hero('hao_olive',.47,{d:'p',y:.955})],crowd:[{d:'p',n:7,y:.945,dy:.03,set:US,seed:8}]})],[10,G('r3/pasadena',{z:1.5,x:.04,pm:.105,A:[hero('hao_olive',.48,{d:'p',y:.945})],crowd:[{d:'p',n:6,y:.94,dy:.03,set:US,seed:9}]})],[10,'keep2'],[10,'keep3']];
N.U30=[[10,G('r3/hnl',{z:1.42,x:.02,pm:.125,A:duo('hao_su','gf_su',.48,{d:'p',y:.945}),crowd:[{d:'p',n:7,y:.935,dy:.04,set:US,seed:10}]})],[10,G('bg_honolulu.png',{z:1.3,x:.03,pm:.15,A:duo('hao_su','gf_su',.5,{d:'p',y:.955}),crowd:[{d:'p',n:5,y:.94,dy:.05,set:US,seed:11}]})]];
N.U31=[[10,G('r3/waikiki',{z:1.45,x:.02,pm:.125,A:duo('hao_su','gf_su',.5,{d:'p',y:.945}),crowd:[{d:'p',n:5,y:.935,dy:.04,set:US,seed:12}]})]];
function U33(z,x,c,n,sd){return G('U33e',{z:z,x:x,pm:.119,A:duo('hao_su','gf_su',c,{d:'p',y:.872}),crowd:[{d:'p',n:n,y:.862,dy:.014,set:US,seed:sd}]});}
N.U33=[[10,U33(1.45,.06,.46,6,1)],[10,U33(1.55,.28,.48,6,2)],[10,U33(1.4,.38,.5,7,3)]];
N.U35=[[10,G('r3/park',{z:1.46,x:.02,pm:.118,A:[hero('hao_au',.47,{d:'p',y:.935})],crowd:[{d:'p',n:8,y:.93,dy:.03,set:NY,seed:13}]})],[10,street('r3/museum',.12,.95,'pave_day',NY,{z:1.2,A:[hero('hao_au',.48)],n:9,seed:14})],
 [8,street('r3/timessq',.108,.93,'pave_wet',NY,{z:1.2,tint:'#a098a2',tone:'brightness(.6) saturate(.9)',sh:.55,A:[hero('hao_au',.47)],n:12,seed:15})],[8,G('r3/roosevelt',{z:1.42,x:.06,pm:.13,tone:DK,A:[hero('hao_au',.48,{d:'p',y:.955})],crowd:[{d:'p',n:6,y:.95,dy:.03,set:NY,seed:16}]})],[8,street('r3/brownstone',.098,.95,'pave_day',NY,{z:1.2,x:.12,A:[hero('hao_au',.5)],n:8,seed:17})]];
N.U38=[[10,G('r3/dohenynight',{z:1.36,x:.06,up:.13,pm:.09,fm:.185,front:'pave_night',tone:'brightness(.42) sepia(.2)',tint:'#8c7050',sh:.6,A:[hero('hao_navy',.48)]})]];
N.U39=[[10,G('r3/reagan',{z:1.45,x:.03,pm:.118,A:[hero('hao_navy',.46,{d:'p',y:.925})]})]];
N.U41=[[9,G('r3/lajolla',{z:1.42,x:.02,pm:.128,A:[hero('hao_su',.46,{d:'p',y:.915})],crowd:[{d:'p',n:5,y:.905,dy:.03,set:US,seed:19}]})],[9,G('r3/lajolla',{z:1.42,x:.27,pm:.128,A:[hero('hao_su',.55,{d:'p',y:.915})]})]];
N.U43=[[10,G('r3/laxnight',{z:1.22,x:.03,up:.13,pm:.089,fm:.185,front:'pave_night',tone:'brightness(.5) sepia(.18)',tint:'#a08a66',sh:.6,A:[hero('hao_au',.44),car('suv',.25,5,.955,{pm:.096,lamp:1,tone:NT})],crowd:[{d:'f',n:5,y:.92,dy:.04,set:NY,seed:20}]})],[10,G('r3/laxnight',{z:1.42,x:.36,up:.13,pm:.089,fm:.205,front:'pave_night',tone:'brightness(.5) sepia(.18)',tint:'#a08a66',sh:.6,A:[hero('hao_au',.52,{y:.96})],crowd:[{d:'f',n:4,y:.925,dy:.03,set:NY,seed:21}]})]];
N.U44=[[10,{fly:1}]];
N.U10b=[[10,G('U10be',{z:1.3,x:0.03,cy:.55,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'honda',c:.46,v:9.15,y:.925,d:'f',dir:1}],tone:'brightness(.86)',roadtone:'#b9b6ae'})]];
N.U11=[[10,G('U11e',{z:1.42,x:.03,cy:.135,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'honda',c:.44,v:9.1,y:.925,d:'f',dir:1,lamp:1}],tone:'brightness(.42) saturate(.7)',roadtone:'#30323e'})],[8,'keep1'],[8,G('U11e',{z:1.5,x:.30,cy:.23,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'honda',c:.52,v:9.12,y:.925,d:'f',dir:1,lamp:1}],tone:'brightness(.36) saturate(.7)',roadtone:'#282a36'})]];
N.U12=[[10,'keep0'],[12,'keep1'],[10,'keep2'],[8,{art:'U12',a:[.45,.313,1.92],b:[.53,.313,1.92]}]];
N.U13=[[10,G('U13e',{z:1.25,x:0.03,cy:.55,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'honda',c:.42,v:9.2,y:.925,d:'f',dir:1}],tone:'brightness(.95) sepia(.08)',roadtone:'#d9cfc6'})],[10,G('U13e',{z:1.35,x:0.3,cy:.55,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'honda',c:.5,v:9.1,y:.925,d:'f',dir:1}],tone:'brightness(.95) sepia(.08)',roadtone:'#d9cfc6'})],[10,'keep2']];
N.U3=[[12,'keep0'],[10,G('U3e',{z:1.9,xe:.77,x:.19,cy:0.672,up:.17,pm:.104,fm:.175,road:1,tone:DK,roadtone:'#cfc4bd',A:[hero('hao_olive',0.6,{d:'p',y:.80}),{car:'green',c:0.35,v:5,y:.955,d:'f',dir:1}]})],[10,G('U3e',{z:1.95,xe:.77,x:.21,cy:0.682,up:.17,pm:.104,fm:.175,road:1,tone:DK,roadtone:'#cfc4bd',A:[hero('hao_olive',0.45,{d:'p',y:.80}),{car:'suv',c:0.6,v:5.5,y:.955,d:'f',dir:1}]})],[10,G('U3e',{z:1.9,xe:.77,x:.22,cy:0.672,up:.17,pm:.104,fm:.175,road:1,tone:DK,roadtone:'#cfc4bd',A:[hero('hao_olive',0.5,{d:'p',y:.80}),{car:'white',c:0.35,v:5,y:.955,d:'f',dir:1},{car:'black',c:0.95,v:5.5,y:.955,d:'f',dir:1}]})],[10,G('U3e',{z:2.15,xe:.77,x:.26,cy:0.711,up:.17,pm:.104,fm:.175,road:1,tone:DK,roadtone:'#cfc4bd',A:[hero('hao_olive',0.5,{d:'p',y:.80})]})]];
N.U6=[[8,street('U6',.168,.95,'pave_day',US,{z:1.16,x:.02,A:[hero('hao_su',.46,{y:.955})],n:5,seed:31})],[8,street('U6',.168,.95,'pave_day',US,{z:1.16,x:.18,A:[hero('hao_su',.52,{y:.955})],n:5,seed:32})]];
N.U37=[[9,street('U37',.09,.95,'pave_day',US,{z:1.22,x:.04,tone:DK,A:[hero('hao_olive',.47)],n:5,seed:33})],[9,street('U37',.09,.95,'pave_day',US,{z:1.22,x:.20,tone:DK,A:[hero('hao_olive',.52)],n:5,seed:34})],[10,'keep2']];
N.U40=[[8,G('U40ae',{z:1.3,x:0.03,cy:.55,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:'white',c:.45,v:9.15,y:.925,d:'f',dir:1}],roadtone:'#d8d4cc'})],[10,G('r3/psrow',{z:1.28,x:.03,up:.13,pm:.086,fm:.185,front:'pave_day',tone:DK,A:[hero('hao_navy',.46),car('white',.6,4,.955,{pm:.092})],crowd:[{d:'f',n:3,y:.925,dy:.03,set:US,seed:35}]})],[10,'keep2'],[10,'keep3'],[8,'keep4']];
/* ---- Japan ---- */
N.J1=[[12,G('J1e',{z:1.42,x:.30,pm:.152,tone:DK,A:duo('hao_au','gf_au',.46,{d:'p',y:.868}),crowd:[{d:'p',n:7,y:.852,dy:.03,set:WN,seed:1}]})],[10,G('J1e',{z:1.4,x:.02,pm:.152,tone:DK,A:duo('hao_au','gf_au',.5,{d:'p',y:.868}),crowd:[{d:'p',n:7,y:.852,dy:.03,set:WN,seed:2}]})],
 [12,G('hankyu',{z:1.3,x:.02,pm:.152,A:duo('hao_au','gf_au',.45,{d:'p',y:.955}),crowd:[{d:'p',n:8,y:.94,dy:.04,set:WN,seed:3}]})],[12,G('osaka',{z:1.3,x:.03,pm:.15,tone:'brightness(.74) sepia(.12)',A:duo('hao_au','gf_au',.5,{d:'p',y:.955}),crowd:[{d:'p',n:6,y:.945,dy:.03,set:WN,seed:4}]})]];
N.J2=[[8,G('J2',{z:1.25,x:.03,up:.13,pm:.115,fm:.185,front:'pave_night',tone:'brightness(.42) saturate(.8)',tint:'#59617c',sh:.6,A:duo('hao_au','gf_au',.48)})],[10,'keep1'],[10,'keep2']];
N.J3=[[10,G('r3/osakarain',{z:1.2,x:.03,up:.13,pm:.076,fm:.185,front:'pave_wet',rain:1,tone:'brightness(.62) saturate(.95)',tint:'#928ca8',sh:.5,A:duo('hao_au','gf_au',.48),crowd:[{d:'f',n:8,y:.925,dy:.05,set:WN,seed:5}]})]];
N.J4=[[10,G('r3/saijo',{z:1.22,x:.03,up:.13,pm:.098,fm:.185,front:'pave_day',A:duo('hao_sp','gf_sp',.45).concat([car('green',.6,5,.94,{pm:.105})]),crowd:[{d:'f',n:3,y:.92,dy:.03,set:JP,seed:6}]})],[10,G('r3/saijo',{z:1.5,x:.30,pm:.1,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.885,pm:.104}),crowd:[{d:'p',n:4,y:.88,dy:.01,set:JP,seed:7}]})]];
N.J5=[[8,G('J5e',{z:1.32,x:.02,pm:.2,tone:DK,A:[hero('hao_au',.40,{d:'p',y:.882})]})],[8,G('J5e',{z:1.32,x:.20,pm:.2,tone:DK,A:[hero('hao_au',.5,{d:'p',y:.882})]})],[10,G('J5e',{z:1.36,x:.37,pm:.2,tone:DK,A:[hero('hao_au',.52,{d:'p',y:.882})]})],
 [12,G('ricefields',{z:1.32,x:.03,pm:.165,A:[hero('hao_navy',.48,{d:'p',y:.905})]})],[10,G('ricefields',{z:1.5,x:.32,pm:.165,A:[hero('hao_navy',.5,{d:'p',y:.905})]})]];
N.J6=[[10,G('r3/matsuclean',{z:1.24,x:.04,up:.13,pm:.077,fm:.185,front:'pave_day',tone:'none',A:duo('hao_sp','gf_sp',.36).concat([{spr:'tram_orange',c:.60,v:3.4,y:.845,pm:.090,d:'p'}]),crowd:[{d:'f',n:4,y:.92,dy:.03,set:JP,seed:9}]})],[10,G('r3/matsuclean',{z:1.5,x:.34,v:2.4,pm:.077,A:[{spr:'tram_orange',c:.5,v:3.0,y:.845,pm:.090,d:'p'}],crowd:[{d:'p',n:6,y:.815,dy:.004,set:JP,seed:10}]})]];
N.J7=[[10,G('r3/yalu',{z:1.22,x:.03,up:.13,pm:.096,fm:.185,front:'pave_snow',fxs:'snow',tone:SN,sh:.32,A:duo('hao_wi','gf_wi',.46),crowd:[{d:'f',n:4,y:.92,dy:.04,set:WN,seed:11}]})],[10,G('r3/yalu',{z:1.42,x:.30,up:.13,pm:.096,fm:.185,front:'pave_snow',fxs:'snow',tone:SN,sh:.32,A:duo('hao_wi','gf_wi',.52),crowd:[{d:'f',n:3,y:.92,dy:.04,set:WN,seed:12}]})]];
N.J8=[[8,{truck:[.50,.62,0]}],[16,{truck:[.52,1.25,9]}],[8,{truck:[.50,.66,30]}]];
N.J10=[[10,G('r3/saijonight',{z:1.22,x:.04,up:.13,pm:.09,fm:.185,front:'pave_night',tone:'brightness(.40) sepia(.22)',tint:'#7b6048',sh:.6,A:duo('hao_wi','gf_wi',.47)})],[10,'keep1']];
N.J11=[[10,G('r3/hijiyama',{z:1.46,x:.05,pm:.122,A:duo('hao_sp','gf_sp',.47,{d:'p',y:.935}),crowd:[{d:'p',n:7,y:.93,dy:.04,set:SP,seed:13}]})],[10,G('r3/domeclean',{z:1.24,x:.04,up:0,pm:.15,A:duo('hao_sp','gf_sp',.42,{d:'p',y:.955}).concat([{spr:'tram_green',c:.55,v:3.6,y:.842,pm:.053,d:'p'}]),crowd:[{d:'p',n:7,y:.95,dy:.04,set:SP,seed:14}]})]];
N.J12=[[10,G('r3/univ',{z:1.24,x:.04,up:.13,pm:.072,fm:.185,front:'pave_day',A:[hero('hao_sp',.46),car('white',.4,6,.935,{pm:.08}),car('green',.95,6,.935,{pm:.08})],crowd:[{d:'f',n:6,y:.92,dy:.04,set:SP,seed:15},{d:'p',n:6,y:.842,dy:.004,set:SP,seed:16}]})],[10,G('bg_campus.png',{z:1.3,x:.03,pm:.15,A:[hero('hao_sp',.48,{d:'p',y:.945})],crowd:[{d:'p',n:7,y:.93,dy:.06,set:SP,seed:17}]})],[10,G('r3/saijospring',{z:1.22,x:.04,up:.13,pm:.094,fm:.185,front:'pave_day',A:duo('hao_sp','gf_sp',.46).concat([car('green',.7,5,.955,{pm:.1})]),crowd:[{d:'f',n:4,y:.92,dy:.04,set:SP,seed:18}]})],[10,'keep3']];
/* ---- Third pass: scenes that stood still. Heads, light, steam, leaves, traffic ---- */
function hd(n,o){var d=HD[n],r={head:n,o:d.o,u:d.u,p:d.p,keep:d.keep};for(var k in o||{})r[k]=o[k];return r;}
function V(go,cx,cy,z,o){o.z=z;o.fit=1;o.x=Math.max(0,cx-.379/z);o.cy=Math.max(0,Math.min(1,(cy-.5/z)/(1-1/z)));return G(go,o);}
function art(n,a,b,life,o){var r={art:n,a:a,b:b,life:life};for(var k in o||{})r[k]=o[k];return r;}
var FALL=['#8a5a2b','#a9743a','#6f4a26','#b98a45'],DRY=['#7a5a3c','#94714b','#614630'];
// Litang Road: the same road twice, his father beside him, then the empty seat, then the walk home
function LTG(v,c,o){var s=G('B10l',{z:1.12,x:.05,cy:1,loop:1,xe:9,pm:.19,fm:.19,drive:v,sh:.5,A:[{spr:c,c:.40,v:v*1.02,y:.952,d:'p',dir:1}]});for(var k in o||{})if(k!=='lamp')s[k]=o[k];if(o&&o.lamp){s.A[0].lamp=1;s.A[0].lh=.155;s.A[0].lt=.195;}return s;}
N.U23=[0,0,[8,'keep2']];
N.B10=[[18,LTG(1.5,'accord98')],[10,LTG(1.7,'accord98n',{x:.42,life:[{sky:[[0,'#4f5f96'],[.30,'#a98a9c'],[.46,'#f0a67e'],[.60,'#8f7f8c'],[1,'#5e5a70']]}],tone:'brightness(.60) hue-rotate(12deg)',lamp:1})],
 [10,V('B10bl',.44,.5,1.16,{pm:.212,v:.7,tint:'#c98f63',sh:.55,A:[hero('hao_navy',.50,{d:'p',y:.905})]})]];
// first night
N.U2=[[10,V('U2l',.60,.55,1.25,{pm:.128,tint:'#a3805f',tone:'brightness(.8)',sh:.55,A:[hero('hao_olive',.42,{d:'p',y:.845}),{car:'silver',c:.25,v:7,y:.955,pm:.145,d:'p',dir:1,lamp:1,drv:0,tone:NT}]})],
 [14,V('U2l',.32,.60,1.4,{pm:.128,tint:'#96704f',tone:'brightness(.72)',sh:.6,A:[hero('hao_olive',.40,{d:'p',y:.842}),{car:'black',c:.75,v:6.2,y:.955,pm:.145,d:'p',dir:1,lamp:1,drv:0,tone:NT}]})],
 [10,V('U2l',.185,.60,2.1,{pm:.128,v:.12,tint:'#8f7358',life:[{lamp:[345,425,150],from:.05,to:.30}],A:[{car:'suv',c:.55,v:4.4,y:.955,pm:.145,d:'p',dir:1,lamp:1,lh:.215,lt:.25,drv:0,tone:NT}]})]];
// the keys
N.U7=[[10,'keep0'],[10,V('U7l',.375,.5,1.14,{pm:.186,v:.35,life:[hd('h7',{amp:.7,ph:1})],A:[car('white',.2,5,.962,{pm:.197}),car('bmw',.86,5.6,.962,{pm:.197})]})],[6,'keep2'],[6,'keep3'],
 [12,V('U7l',.46,.64,1.5,{pm:.186,v:.42,life:[hd('h7',{amp:.7,ph:1})],A:[car('green',.35,4.6,.962,{pm:.197})],crowd:[{d:'p',n:3,y:.882,dy:.01,set:US,seed:53}]})]];
// tracks and mud
var MUD='176,138,98';
N.U12=[[10,G('r3/n_mojave',{z:1.16,x:.02,cy:.9,up:.19,pm:.024,fm:.112,drive:9,road:1,A:[{car:'honda',c:.46,v:9.3,y:.925,d:'f',dir:1}],tone:'none',nocurb:1,roadtone:'#d6cdc0'})],
 [12,G('U12n',{z:1.10,x:.165,xe:1,v:.12,fit:0,cy:.9,pm:.163,sh:.45,A:[{car:'hondamud',c:.47,v:1.42,y:.847,d:'p',dir:1,dust:MUD}]})],
 [18,G('r3/n_salvation',{z:1.12,x:0,fit:1,v:9,cy:1,pm:.132,sh:.42,A:[{n:'hao_olive',c:.50,y:.945,d:'p',dir:1,sp:.96},{n:'olive_tan',c:.30,y:.782,d:'p',dir:1,pm:.040,sp:.8},{n:'gfs',c:.335,y:.784,d:'p',dir:1,pm:.040,sp:.8,ph:.4},{n:'navy_grey',c:.70,y:.80,d:'p',dir:-1,pm:.048,sp:.85,ph:.2}],mask:[{y:.99,p:[[0,482],[45,486],[95,512],[140,556],[200,604],[250,650],[292,682],[0,682]]},{y:.99,p:[[2048,485],[1985,490],[1930,518],[1880,558],[1825,612],[1772,655],[1738,682],[2048,682]]}]})]];
// writing nights
function LB(cx,z,o){o.pm=.098;o.life=[hd('h20',{amp:.9,f:1}),{screen:[[1668,520],[1691,524],[1677,555],[1661,551]],glow:[1660,520,60]}].concat(o.L||[]);o.tint='#a98a66';o.tone=o.tone||'brightness(.5) saturate(.85)';o.sh=.5;return V('U20l',cx,o.cyc||.66,z,o);}
N.U20=[[14,G('r3/n_leavey',{z:1.12,x:0,fit:1,v:9,cy:1,pm:.213,sh:.5,glow:[[254,.5,150],[651,.45,150],[1010,.85,330],[1406,.45,150],[1833,.5,150]],amb:[92,94,120],tone:'brightness(.84) saturate(.95)',A:[{n:'hao_navy',c:.49,y:.962,d:'p',dir:1,sp:.88},{n:'hoodie_grey',c:.62,y:.688,d:'p',dir:1,pm:.044,sp:.85},{n:'gfw',c:.36,y:.689,d:'p',dir:-1,pm:.044,sp:.85,ph:.3},{n:'olive_blue',c:.78,y:.687,d:'p',dir:-1,pm:.044,sp:.8,ph:.6}],mask:[{y:.985,p:[[0,0],[108,0],[108,585],[121,592],[121,655],[0,668]]},{y:.99,p:[[1968,0],[2048,0],[2048,682],[1964,682],[1972,520]]}]})],
 [24,G('U20n',{z:1.16,x:0,fit:1,v:9,cy:.9,pm:.098,sh:.5,glow:[[60,.45,120],[709,.95,250],[1280,.8,190],[1650,.85,230],[2080,.75,150]],amb:[84,88,114],tone:'brightness(.80) saturate(.95)',A:[{n:'hao_navy',c:.50,y:.868,d:'p',dir:1,sp:.97},{car:'black',c:.2,v:7,y:.958,pm:.112,d:'p',dir:1,lamp:1,drv:0,tone:NT},{car:'silver',c:-1.6,v:7.4,y:.958,pm:.112,d:'p',dir:1,lamp:1,drv:0,tone:NT}],crowd:[{d:'p',n:3,y:.862,dy:.01,set:US,seed:61}]})]];
// graduation, then the winter of applications
var DESK=[[1946,443],[1987,446],[1978,496],[1935,494]];
N.U29=[[12,V('U29l',.27,.58,1.3,{pm:.212,v:.16,life:[{leaves:7,box:[150,250,1500,640],s:4,cols:FALL,wind:90}],crowd:[{d:'p',n:7,y:.842,dy:.016,set:['navy_grey','gfw','fa_au','mo_au','navy_brown','hoodie_grey','olive_tan'],seed:71}],A:[car('white',2.3,5,.96,{pm:.215})]})],
 [8,V('U29l',.60,.52,1.2,{pm:.212,v:.8,life:[hd('h29',{amp:.9,ph:1}),{leaves:16,box:[1100,150,1560,600],s:4.5,cols:DRY,wind:130,T:6}],A:[],crowd:[{d:'p',n:3,y:.862,dy:.015,set:['navy_brown','gfw','hoodie_grey'],seed:75}]})],
 [8,V('U29l',.80,.60,1.85,{pm:.212,v:.10,life:[hd('h29',{amp:.9}),{screen:DESK,glow:[1935,440,90],lines:[1950,456,24,7,4]},{leaves:9,box:[1380,140,1640,610],s:4,cols:DRY,wind:50,T:6}],A:[]})],
 [8,V('U29l',.835,.62,2.25,{pm:.212,v:.08,life:[{wash:'#7482aa',from:.12,to:.62},hd('h29',{amp:.9,ph:2}),{screen:DESK,glow:[1935,440,120],lines:[1950,456,24,7,4]},{lamp:[1840,470,210],from:.03,to:.14}],A:[]})]];
// the pineapple train now crosses the field
N.U32=[[10,art('U32l',[.42,.5,1.08],[.56,.5,1.08],[{move:'train',a:[-120,404],b:[620,404],w:612,jig:1,smoke:[.955,.05]}])],[10,G('bg_honolulu.png',{z:1.5,x:.32,pm:.15,A:duo('hao_su','gf_su',.46,{d:'p',y:.955}),crowd:[{d:'p',n:5,y:.94,dy:.05,set:US,seed:81}]})]];
N.U17=[N.U17[0],[10,G('r3/freeway',{z:1.42,x:.10,pm:.112,v:5,A:[car('bmw',.46,1.7,.955,{pm:.122}),car('suv',.12,2.3,.90,{pm:.112}),car('black',.80,1.9,.90,{pm:.112})]})]];
N.U45=[[14,V('U45l',.46,.58,1.3,{pm:.166,v:.12,life:[{flash:[1503,424],col:'90,130,255',r:14},{flash:[1530,424],col:'255,70,60',r:14,ph:.45}],A:[{car:'suv',c:-7.2,v:15,y:.962,pm:.18,d:'p',dir:-1},{car:'taxi2',c:3.2,v:15,y:.962,pm:.18,d:'p',dir:-1,drv:0}].slice(0,1)})]];
N.U37[0][1].go='U37l.webp';N.U37[1][1].go='U37l.webp';
N.U37[2]=[10,V('U37l',.80,.62,1.8,{pm:.122,v:.55,A:[hero('hao_navy',.44,{d:'p',y:.862}),{n:'gfs_rose',c:.80,y:.85,d:'p',dir:-1,ph:.3}]})];
N.J5.slice(0,3).forEach(function(q){q[1].go='J5h.webp';q[1].A[0].y=.870;});N.J6.forEach(function(q){q[1].go='r3/matsu3.webp';});
// handovers and the empty street, rebuilt with the walking figures
var HM='../journey-v29/plates/homes_photo.jpg',DL='../s4a-art/dealer.webp',S19='../../new_assets/p6/plate29_street19_3840.jpg';
N.U4=[[8,G(HM,{z:1.42,x:.02,cy:1,v:.55,fit:1,pm:.087,A:[hero('hao_olive',.42,{d:'p',y:.825}),{n:'navy_brown',c:.34,y:.823,d:'p',ph:.4},car('van',.66,.9,.955,{pm:.098,drv:0})]})],[8,'keep1']];
N.U7[2]=[6,G(DL,{z:1.12,x:.375,cy:1,xe:.655,v:.5,pm:.114,A:[hero('hao_olive',.44,{d:'p',y:.812}),{n:'fa_sp',c:.33,y:.81,d:'p',ph:.3},{n:'mo_sp',c:.27,y:.814,d:'p',ph:.7},car('van',.66,2.4,.93,{pm:.128,drv:0})]})];
N.U7[3]=[6,G(DL,{z:1.12,x:.70,cy:1,xe:.978,v:.3,up:.17,road:1,roadtone:'#cfccc6',pm:.114,fm:.150,A:[hero('hao_olive',.42,{d:'p',y:.985}),{n:'fa_sp',c:.31,y:.983,d:'p',ph:.3},{n:'mo_sp',c:.25,y:.985,d:'p',ph:.7},{car:'honda',c:.62,v:1.6,y:.945,d:'f',dir:1}]})];
N.U14=[[10,G(S19,{z:1.18,x:.36,cy:1,xe:.65,pm:.102,sh:.25,A:[hero('hao_navy',.46,{d:'p',y:.847}),{n:'gfs_green',c:.92,y:.846,d:'p',dir:-1,ph:.3}]})],[10,G(S19,{z:1.24,x:.40,cy:1,xe:.65,pm:.102,sh:.4,tone:'brightness(.5) saturate(.8)',tint:'#a7a6c8',life:[{sky:[[0,'#3a4378'],[.45,'#5f6596'],[.75,'#4c5076'],[1,'#3e4166']]}],A:[hero('hao_olive',.46,{d:'p',y:.847})]})]];
N.U16=[[8,G(HM,{z:1.42,x:.06,cy:1,v:.35,fit:1,pm:.087,A:[{n:'navy',c:.60,y:.835,d:'p',dir:-1},{n:'olive',c:.30,y:.825,d:'p',ph:.4},car('honda',.70,0,.955,{pm:.098,drv:0})]})],
 [8,G(HM,{z:1.42,x:.02,cy:1,v:.55,fit:1,pm:.087,tone:'brightness(.55) saturate(.85)',life:[{sky:[[0,'#5a5f94'],[.4,'#b98f98'],[.7,'#77708c'],[1,'#55556f']]}],A:[{n:'navy',c:.36,y:.824,d:'p',tone:'brightness(.55)'},{car:'honda',c:.62,v:2.6,y:.955,d:'p',dir:1,pm:.098,lamp:1}]})]];
N.J10[1]=[10,G('r3/saijonight',{z:1.36,x:.23,up:.13,pm:.09,fm:.185,front:'pave_night',tone:'brightness(.40) sepia(.22)',tint:'#7b6048',sh:.6,A:duo('hao_wi','gf_wi',.50)})];
var DC='../s4b-art/dealerChinese.webp';
N.U23[0]=[4,G(DC,{z:1.22,x:.02,cy:1,v:.4,fit:1,up:.17,road:1,roadtone:'#cfccc6',pm:.188,fm:.196,A:[hero('hao_olive',.17,{d:'p',y:.975}),{spr:'tow',c:.70,v:1.9,y:.965,d:'f',dir:1}]})];
N.U23[1]=[4,G(DC,{z:1.22,x:.09,cy:1,v:.4,fit:1,up:.17,road:1,roadtone:'#cfccc6',pm:.188,fm:.196,A:[hero('hao_olive',.40,{d:'p',y:.975}),{n:'navy_grey',c:.27,y:.973,d:'p',ph:.4},{car:'mazda',c:.66,v:1.4,y:.965,d:'f',dir:1}]})];
N.B2.slice(1,3).forEach(function(q){q[1].A[0].y=.831;q[1].crowd[0].y=.822;q[1].crowd[0].dy=.016;});
var SCR=[[1552,378],[1589,370],[1579,422],[1542,424]],SCR2={screen:[[1561,377],[1588,371],[1581,421],[1554,422]],glow:[1530,400,110]};
N.U36a=[[8,art('U36l',[.695,.52,2.0],[.71,.52,2.12],[hd('h36',{amp:.9}),SCR2,{sweep:3.2,t0:3,al:.35}])]];
N.U36b=[[8,art('U36l',[.70,.52,2.3],[.712,.52,2.42],[hd('h36',{amp:.9,ph:1.5}),SCR2])],[10,V('U36l',.70,.56,1.45,{pm:.209,v:.10,life:[hd('h36',{amp:.9,ph:3}),SCR2,{leaves:3,box:[1500,100,2000,600],s:4,cols:['#3a3222','#2e281c']}],A:[{car:'silver',c:.45,v:5,y:.97,pm:.218,d:'p',dir:1,lamp:1,drv:0,tone:NT}]})]];
N.U27=[[10,V('arcadia',.33,.6,1.25,{pm:.075,v:3.2,A:[car('mazda',.42,3.9,.862,{pm:.082}),car('green',.95,2.2,.862,{pm:.082}),{n:'hoodie_green',c:.25,y:.925,d:'p',pm:.108},{n:'gfs',c:.72,y:.935,d:'p',pm:.108,ph:.4}]})],
 [10,V('arcadia',.55,.6,1.25,{pm:.075,v:.9,A:[hero('hao_olive',.45,{d:'p',y:.93,pm:.108}),{n:'fa_sp',c:.2,y:.92,d:'p',pm:.108,ph:.6},{n:'gfs_rose',c:.75,y:.935,d:'p',pm:.108,dir:-1,ph:.2},car('suv',.7,6,.862,{pm:.082})]})],[10,V('U36l',.655,.56,1.42,{pm:.209,v:.14,life:[hd('h36',{amp:.9}),SCR2],A:[{car:'suv',c:.4,v:4.6,y:.97,pm:.218,d:'p',dir:1,lamp:1,lh:.215,lt:.25,drv:0,tone:NT}]})]];
// top of the tramway: he walks the terrace, a far car climbs the cable
var FAR={move:'gondola',a:[560,478],b:[800,330],w:30,w2:44,pv:[.62,.03],swing:.012,tone:'brightness(.9) saturate(.8)'};
N.U40[2]=[10,V('U40bl',.62,.62,1.4,{pm:.175,sh:.42,A:[hero('hao_navy',.46,{d:'p',y:.935}),{n:'gfw',c:.85,y:.915,d:'p',dir:-1,ph:.3}]})];
N.U40[3]=[10,V('U40bl',.33,.52,1.12,{pm:.175,v:.9,sh:.42,life:[FAR],A:[hero('hao_navy',.55,{d:'p',y:.94})]})];
// boxes, and the Mazda parked
N.U42=[[14,V('U42',.27,.64,1.45,{pm:.212,v:.22,life:[{leaves:9,box:[60,60,900,660],s:4.6,cols:FALL,wind:80}],A:[car('green',.3,4.4,.965,{pm:.215})]})],
 [10,V('U42',.61,.64,1.45,{pm:.212,v:.16,life:[{leaves:8,box:[1300,60,2150,660],s:4.6,cols:FALL,wind:80}],A:[car('silver',.1,5,.985,{pm:.225})]})],
 [8,V('U42l',.63,.5,1.12,{pm:.212,v:.25,life:[{leaves:8,box:[1100,60,2150,640],s:4.6,cols:FALL,wind:80}],A:[hero('hao_olive',.72,{d:'p',y:.925})]})]];
// first meal behind the window
var MEAL=[hd('h2a',{amp:.9,ph:.4}),hd('h2b',{amp:.8,ph:2,f:-1}),{steam:[1124,338],s:21,al:.12},{lamp:[1108,256,95],from:.16,to:.2},{sway:[926,240,964,368],amp:2.2,fix:-1}];
N.J2[1]=[10,art('J2l',[.51,.44,2.1],[.535,.44,2.3],MEAL)];
N.J2[2]=[10,V('J2l',.58,.62,1.4,{pm:.115,v:.45,life:MEAL,tint:'#59617c',A:[{car:'green',c:.42,v:4.2,y:.955,pm:.15,d:'p',dir:1,lamp:1,lh:.2,lt:.25,drv:0,tone:NT}]})];
// building the furniture: the light of one long day
function RM(o){o=o||{};var L=[{sway:[424,60,552,362],amp:7,fix:-1},{sway:[1678,60,1712,480],amp:9,fix:1,ph:1.4,over:[[1640,470],[1700,470],[1700,620],[1500,620],[1500,560]]},{birds:o.bn||0,x:o.bx||600,y:150,v:26},hd('h9a',{amp:o.ha||1,ph:.8}),hd('h9b',{amp:o.hb||1,ph:2.2})];return L.concat(o.L||[]);}
N.J9=[[10,art('J9l',[.44,.5,1.1],[.56,.5,1.12],RM({bn:5,L:[{wash:'#d6e2f2',from:.55,to:.2}]}))],
 [10,art('J9l',[.46,.51,1.35],[.52,.51,1.37],RM({hb:1.4}))],[10,art('J9l',[.57,.49,1.42],[.625,.49,1.42],RM({bn:4,bx:1100}))],
 [10,art('J9l',[.24,.68,1.6],[.31,.68,1.66],RM({L:[{lamp:[320,350,150],from:.06,to:.12},{wash:'#ffe2b4',from:.05,to:.3}]}))],
 [10,art('J9l',[.70,.5,1.4],[.76,.5,1.42],RM({ha:1.3,L:[{steam:[1880,312],s:26,al:.13},{wash:'#ffcf98',from:.25,to:.55}]}))],
 [10,art('J9l',[.46,.5,1.12],[.54,.5,1.03],RM({L:[{wash:'#8f86a6',from:.15,to:.72},{lamp:[320,350,330],from:.10,to:.55},{lamp:[1845,150,260],from:0,to:.28},{steam:[1880,312],s:26,al:.10}]}))]];
/* ---- Fourth pass: one picture, one walk. Real light on people, cars and ground ---- */
var SHR=[-.70,.25,.42],SHL=[.70,.25,.42],SHN=[-.18,.10,.20];
var CNX=['child_blue','mo_su','child_yellow','fa_su','hoodie_grey','gfs_green','navy_grey','gfs_rose','olive_blue'];
function sedan(b){var x=b[0],y=b[1],w=b[2]-b[0],h=b[3]-b[1],P=function(a){return a.map(function(q){return [x+q[0]*w,y+q[1]*h];});};
 return {y:b[4]||.93,p:P([[0,.66],[0,.44],[.05,.33],[.17,.29],[.28,.07],[.40,0],[.55,0],[.68,.13],[.79,.31],[.95,.42],[1,.62],[.99,.86],[.9,.98],[.1,.98],[.01,.85]]),win:[P([[.20,.31],[.30,.10],[.43,.06],[.445,.33]]),P([[.47,.33],[.46,.06],[.55,.07],[.655,.25],[.655,.33]])]};}
var DARK='#343c62';
function night(o,c){o.life=[{sky:[[0,'#1c2446'],[.35,'#2c3458'],[.7,'#3a3d5c'],[1,'#33364f']]}].concat(c||[]);o.amb=o.amb||[72,76,104];o.sun=null;return o;}
function shop(x,y,r,a){return {lamp:[x,y,r||120],from:a||.5,to:a||.5};}
/* Beijing */
N.B1=[[32,G('B1e',{z:1.45,x:0,pm:.078,cy:.98,sun:SHR,sh:.3,mask:N.B1[0][1].mask,A:[{n:'child',c:.50,y:.914,d:'p',ph:.3},{n:'mo_sp',c:.455,y:.912,d:'p',sp:.80},{spr:'b1rider',c:.35,v:2.2,y:.945,pm:.083,d:'p'},car('silver',-.9,4.6,.985,{pm:.092,drv:0}),car('dgreen',.9,5,.985,{pm:.092,drv:0})],crowd:[{d:'p',n:9,y:.908,dy:.008,set:CNX,seed:3}]})]];
N.B2=[[10,G('n/fuxue',{z:1.3,x:0,pm:.136,cy:.72,sun:SHR,A:[{n:'child',c:.52,y:.785,d:'p',ph:.2},{n:'mo_sp',c:.46,y:.782,d:'p',sp:.82}],crowd:[{d:'p',n:6,y:.775,dy:.02,set:CNX,seed:4}]})],
 [14,G('B2e',{z:1.12,x:0,pm:.152,sun:SHR,A:[{n:'child',c:.5,y:.831,d:'p'}],crowd:[{d:'p',n:8,y:.822,dy:.016,set:CNX,seed:1}]})],
 [20,G('ditan',{z:1.36,x:0,pm:.093,cy:.95,sun:SHR,mask:N.B2[3][1].mask.concat([{y:.875,p:[[1075,650],[1880,650],[1880,702],[1075,702]]}]),A:[{n:'child',c:.52,y:.864,d:'p'},{n:'mo_sp',c:.475,y:.862,d:'p',sp:.80},car('dgreen',.1,4.5,.955,{pm:.105,drv:0})],crowd:[{d:'p',n:9,y:.862,dy:.008,set:CNX,seed:4}]})]];
N.B3=[[32,G('n/B3n',{z:1.34,x:0,pm:.075,cy:.8,sun:SHR,sh:.3,kite:[.34,.78,.20],A:[{n:'child',c:.56,y:.80,d:'p'},{n:'fa_sp',c:.34,y:.785,d:'p',sp:.70,pm:.071},{n:'mo_sp',c:.30,y:.788,d:'p',sp:.75,pm:.071,ph:.4}]})]];
N.B4=[[10,G('n/panhut',{z:1.45,x:0,pm:.082,cy:.78,sun:SHL,A:[{n:'hoodie',c:.5,y:.696,d:'p',h:1.5},car('silver',.1,4.4,.845,{pm:.098,drv:0})],crowd:[{d:'p',n:7,y:.692,dy:.012,set:CN,seed:5}]})],
 [18,G('n/historic',{z:1.32,x:0,pm:.106,cy:.9,sun:SHR,A:[{n:'hoodie',c:.5,y:.812,d:'p',h:1.55},{n:'child_yellow',c:.55,y:.806,d:'p',ph:.5,sp:.98}],crowd:[{d:'p',n:8,y:.795,dy:.02,set:CN.concat(CNX),seed:3}],
  mask:[[60,530,365,640],[390,530,698,640],[720,530,1038,640],[1055,531,1366,640],[1385,522,1678,640],[1692,531,2005,640]].map(sedan).concat([{y:.99,p:[[0,0],[46,0],[46,682],[0,682]]},{y:.99,p:[[2006,120],[2048,120],[2048,682],[2006,682]]}])})]];
N.B5=[[16,G('n/cbd',{z:1.36,x:.03,pm:.066,cy:.95,sun:SHR,A:[{spr:'b5rider',c:.5,v:2.25,y:.955,pm:.072,d:'p',tone:'brightness(1.25) sepia(.12)'},car('taxi2',.1,6.5,.79,{pm:.060,dir:1,drv:0}),car('black',1.4,7,.79,{pm:.060,dir:-1,drv:0})],crowd:[{d:'p',n:7,y:.94,dy:.012,set:CN,seed:12}],mask:[{y:.999,p:[[1990,250],[2048,250],[2048,682],[1980,682]]}]})],
 [15,G('n/hutnight',{z:1.3,x:0,pm:.090,cy:.9,sh:.5,amb:[52,50,56],lit:[232,196,150],glow:[[122,.55,120],[560,.8,150],[920,1,160],[1362,.8,140],[1566,.5,110],[1910,.6,130]],life:[{steam:[880,415],s:26,al:.16}],A:[{n:'hoodie',c:.5,y:.845,d:'p'}],crowd:[{d:'p',n:9,y:.835,dy:.04,set:CN,seed:14}]})],
 [11,G('B5e',{z:1.16,x:0,pm:.125,sh:.5,mask:N.B5[0][1].mask,life:[{steam:[985,500],s:26,al:.16}],amb:[84,64,52],lit:[255,205,150],glow:[[232,.9,260,null,612],[520,.35,120],[1080,.7,170,null,606],[1200,.5,120],[1707,.95,280,null,612]],A:[{spr:'b5rider',c:.5,v:2.05,y:.876,pm:.134,d:'p',tone:'none',nl:1}],crowd:[{d:'p',n:7,y:.807,dy:.008,set:CN,seed:9}]})]];
N.B6=[[10,G('r3/wangfujing',{z:1.3,x:0,pm:.118,sun:SHR,A:[{n:'hoodie',c:.5,y:.925,d:'p'}],crowd:[{d:'p',n:13,y:.895,dy:.07,set:NY,seed:6}]})],[10,G('bg_dongdan.png',{z:1.15,x:0,pm:.125,sun:SHR,A:[{n:'hoodie',c:.5,y:.968,d:'p'}],crowd:[{d:'p',n:9,y:.96,dy:.03,set:CN,seed:9}]})]];
N.B9=[[10,G('n/metrocampus',{z:1.45,x:.25,pm:.062,cy:1,sun:SHR,A:[{n:'hao_olive',c:.5,y:.868,d:'p'}],crowd:[{d:'p',n:9,y:.862,dy:.012,set:CN,seed:16}],mask:[[100,545,310,614],[480,545,686,614],[860,545,1062,614]].map(function(b){var m=sedan([b[0],b[1],b[2],b[3],.93]),f=function(q){return [b[0]+b[2]-q[0],q[1]];};m.p=m.p.map(f);m.win=m.win.map(function(w){return w.map(f);});return m;})})],[10,'keep1']];
N.B11=[[10,G('n/subwayaut',{z:1.45,x:0,pm:.082,cy:.95,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.803,cs:1}),car('taxi2',.0,5,.93,{pm:.10,drv:0})],crowd:[{d:'p',n:8,y:.80,dy:.012,set:CN,seed:25}]})]];
N.B12=[[8,G('n/t3',{z:1.3,x:.02,pm:.084,cy:.92,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.846,cs:1})],crowd:[{d:'p',n:9,y:.832,dy:.018,set:CN,seed:20}],mask:[[98,543,376,640],[496,543,772,640],[891,543,1172,640],[1287,543,1567,640],[1678,543,1960,640]].map(sedan)})],
 [10,G('n/checkin',{z:1.12,x:0,pm:.145,sun:SHN,A:[hero('hao_olive',.5,{d:'p',y:.89,cs:1})],crowd:[{d:'p',n:9,y:.875,dy:.07,set:CN,seed:22}]})]];
var CM={"philly":[{"y":0.925,"p":[[378,605],[374,601],[372,590],[369,586],[364,585],[361,579],[334,576],[296,558],[237,557],[211,562],[183,580],[129,580],[128,587],[107,587],[107,601],[102,604],[102,609],[99,612],[99,628],[105,629],[107,631],[110,643],[333,642],[336,634],[369,634],[369,629],[378,620]],"win":[[[226,579],[226,584],[327,583],[327,578],[325,576],[298,563],[263,560],[245,560],[233,563]]]},{"y":0.925,"p":[[655,608],[651,604],[650,587],[640,586],[639,578],[626,564],[626,559],[615,559],[612,557],[605,557],[602,560],[583,558],[552,558],[528,562],[504,575],[499,575],[493,579],[431,578],[431,600],[425,609],[426,628],[431,630],[431,637],[433,642],[631,642],[638,640],[639,634],[650,634],[650,627],[655,623]],"win":[[[610,574],[607,568],[565,561],[554,561],[527,567],[507,578],[500,579],[499,584],[610,579]]]},{"y":0.925,"p":[[906,607],[903,604],[903,587],[898,582],[885,581],[881,577],[874,574],[865,574],[848,567],[838,567],[822,564],[800,564],[779,568],[765,576],[761,576],[750,582],[703,582],[702,587],[679,587],[679,606],[672,612],[672,628],[679,631],[681,642],[875,642],[876,639],[882,639],[883,634],[903,634],[903,626],[906,622]],"win":[]},{"y":0.925,"p":[[919,574],[919,619],[924,623],[924,634],[938,634],[940,642],[1071,642],[1077,641],[1085,634],[1106,634],[1106,622],[1109,618],[1110,599],[1106,597],[1106,587],[1100,586],[1099,578],[1096,572],[1088,564],[1087,557],[1071,556],[1060,551],[1040,547],[1039,545],[1035,544],[965,544],[963,546],[940,546],[939,557],[928,568],[925,568]],"win":[[[957,556],[959,581],[964,583],[1075,584],[1077,568],[1068,559],[1054,553],[1017,547],[978,547],[961,549]]]},{"y":0.925,"p":[[1169,587],[1169,634],[1175,635],[1175,642],[1378,642],[1386,641],[1388,634],[1399,634],[1399,628],[1402,627],[1405,623],[1405,606],[1402,602],[1402,599],[1399,597],[1399,582],[1379,581],[1352,567],[1342,567],[1338,565],[1323,563],[1258,565],[1255,558],[1249,557],[1249,550],[1239,549],[1239,541],[1202,541],[1201,550],[1184,550],[1184,586]],"win":[[[1354,577],[1346,570],[1323,566],[1256,568],[1230,578],[1230,584],[1354,582]]]},{"y":0.925,"p":[[1420,599],[1420,622],[1426,626],[1426,634],[1438,635],[1439,642],[1624,642],[1625,634],[1642,634],[1642,623],[1645,622],[1649,617],[1649,600],[1646,600],[1643,596],[1642,587],[1638,587],[1634,584],[1634,572],[1620,562],[1620,553],[1606,550],[1521,550],[1508,552],[1506,556],[1498,560],[1494,560],[1485,566],[1462,566],[1461,581],[1457,581],[1455,584],[1450,584],[1447,587],[1426,587],[1426,592]],"win":[[[1526,575],[1596,571],[1606,568],[1606,564],[1582,556],[1566,554],[1528,556]]]},{"y":0.925,"p":[[1933,606],[1929,600],[1928,587],[1924,585],[1923,579],[1895,577],[1873,566],[1857,561],[1836,562],[1835,560],[1804,560],[1799,562],[1781,562],[1749,579],[1743,579],[1738,583],[1733,583],[1730,587],[1680,587],[1680,604],[1673,610],[1673,628],[1679,629],[1680,634],[1685,634],[1686,639],[1690,643],[1893,643],[1897,634],[1928,634],[1928,626],[1933,622]],"win":[]}],"hollywood":[{"y":0.905,"p":[[30,574],[30,578],[33,579],[33,607],[44,607],[52,617],[187,617],[217,614],[218,611],[229,611],[229,605],[227,604],[229,581],[226,579],[226,575],[224,574],[224,559],[209,557],[201,550],[201,539],[174,535],[123,535],[112,537],[86,551],[70,562],[41,565],[37,567],[36,572]],"win":[[[186,551],[180,545],[157,541],[116,542],[105,545],[84,557],[79,562],[80,569],[89,569],[175,558],[186,555]]]},{"y":0.905,"p":[[565,584],[561,580],[560,565],[536,563],[509,553],[506,547],[458,546],[453,548],[437,549],[436,552],[405,568],[393,568],[370,572],[355,572],[353,583],[349,589],[349,614],[367,616],[552,615],[555,614],[555,608],[558,607],[558,597],[565,593]],"win":[[[423,569],[512,566],[516,564],[516,560],[493,552],[458,550],[440,553],[438,556],[423,563]]]},{"y":0.905,"p":[[852,572],[849,571],[848,565],[841,565],[823,561],[816,558],[814,555],[803,552],[801,549],[766,547],[737,550],[711,562],[702,568],[679,570],[676,572],[654,572],[654,580],[650,587],[650,604],[648,606],[648,615],[836,616],[839,607],[852,607],[852,600],[854,598]],"win":[[[714,565],[714,569],[807,569],[808,561],[791,553],[746,553]]]},{"y":0.905,"p":[[926,565],[927,607],[950,607],[954,611],[958,612],[958,617],[1104,616],[1107,613],[1108,607],[1118,607],[1118,599],[1121,598],[1125,592],[1123,580],[1119,576],[1119,562],[1103,548],[1103,538],[1083,538],[1064,536],[1062,534],[1018,533],[1007,535],[1005,540],[996,544],[975,559],[956,558],[938,561]],"win":[[[984,562],[996,563],[1088,554],[1088,549],[1081,543],[1061,539],[1016,539],[1009,541],[984,558]]]},{"y":0.905,"p":[[1464,586],[1460,582],[1458,567],[1439,566],[1431,563],[1426,558],[1412,553],[1390,549],[1360,549],[1344,551],[1340,555],[1329,557],[1307,570],[1290,572],[1256,572],[1256,589],[1252,597],[1250,615],[1423,616],[1424,612],[1430,611],[1434,607],[1459,607],[1459,602],[1463,599]],"win":[[[1359,553],[1358,568],[1425,569],[1423,562],[1399,554],[1385,552]]]},{"y":0.905,"p":[[1757,572],[1753,572],[1751,567],[1737,567],[1727,561],[1706,553],[1704,550],[1671,548],[1669,550],[1648,549],[1642,550],[1641,554],[1638,557],[1615,570],[1603,571],[1596,569],[1585,572],[1564,572],[1564,583],[1560,589],[1560,596],[1562,598],[1566,616],[1743,616],[1748,615],[1748,613],[1751,612],[1752,607],[1757,607]],"win":[[[1634,564],[1634,569],[1695,569],[1715,567],[1715,563],[1709,559],[1691,553],[1653,553],[1644,556],[1640,561]]]},{"y":0.905,"p":[[1980,542],[1964,538],[1911,538],[1896,541],[1879,549],[1863,560],[1853,563],[1847,563],[1845,567],[1823,568],[1818,571],[1813,583],[1813,600],[1818,602],[1818,607],[1823,608],[1823,615],[1825,616],[1979,616],[1982,601]],"win":[[[1869,567],[1897,569],[1954,559],[1954,545],[1920,543],[1898,544],[1870,560]]]}],"ktstreet":[{"y":0.9,"p":[[91,619],[246,619],[246,615],[249,614],[249,608],[254,606],[255,595],[253,594],[252,588],[249,586],[249,583],[232,583],[231,578],[223,576],[210,569],[159,566],[131,582],[94,583],[94,596],[91,599]],"win":[[[156,572],[156,580],[209,578],[209,574],[206,572],[160,570]]]},{"y":0.9,"p":[[416,577],[414,575],[414,571],[405,562],[405,560],[393,559],[390,556],[379,555],[338,556],[335,560],[323,564],[313,572],[305,576],[289,577],[286,580],[278,581],[276,583],[264,583],[264,619],[413,619],[414,607],[419,604],[419,590],[417,587]],"win":[[[340,570],[340,580],[385,580],[389,572],[389,568],[379,558],[362,558],[344,561]]]},{"y":0.9,"p":[[612,594],[608,580],[587,578],[569,570],[567,566],[553,564],[522,565],[514,567],[490,582],[444,583],[443,619],[606,619],[606,615],[608,614],[608,603],[612,602]],"win":[[[507,576],[507,580],[569,580],[568,575],[555,568],[524,568]]]},{"y":0.9,"p":[[630,619],[774,619],[776,614],[784,614],[784,583],[777,583],[776,581],[765,581],[763,577],[749,570],[738,567],[704,567],[686,574],[677,581],[634,583],[634,595],[632,597],[632,613],[630,615]],"win":[]},{"y":0.9,"p":[[955,575],[948,572],[943,567],[943,560],[933,559],[929,556],[874,558],[848,576],[832,576],[820,578],[807,584],[805,619],[948,619],[949,614],[955,614],[955,606],[958,600],[958,594],[955,590]],"win":[[[874,563],[876,575],[918,573],[930,570],[930,565],[925,562],[891,560],[878,561]]]},{"y":0.9,"p":[[1523,596],[1520,589],[1520,583],[1517,582],[1517,575],[1508,569],[1508,562],[1491,561],[1490,558],[1447,558],[1435,561],[1435,566],[1417,578],[1392,578],[1374,583],[1368,583],[1368,611],[1365,612],[1364,619],[1513,619],[1513,615],[1518,614],[1518,607],[1523,602]],"win":[[[1433,577],[1494,573],[1494,565],[1482,562],[1438,564],[1438,569],[1433,572]]]},{"y":0.9,"p":[[1690,596],[1687,592],[1687,583],[1661,582],[1660,576],[1658,574],[1647,569],[1617,568],[1610,571],[1605,571],[1589,582],[1572,581],[1565,583],[1541,583],[1541,612],[1537,615],[1537,619],[1681,619],[1683,614],[1687,614],[1687,608],[1690,605]],"win":[]},{"y":0.9,"p":[[1844,579],[1841,573],[1832,564],[1831,560],[1821,559],[1818,556],[1779,555],[1760,557],[1748,562],[1732,573],[1730,576],[1722,576],[1719,579],[1701,583],[1697,592],[1697,619],[1830,619],[1830,616],[1832,614],[1843,614],[1843,607],[1847,601]],"win":[[[1783,574],[1820,572],[1820,565],[1807,561],[1790,561],[1784,567]]]},{"y":0.9,"p":[[1968,569],[1966,565],[1956,562],[1920,561],[1903,564],[1888,572],[1879,580],[1854,583],[1854,590],[1851,594],[1852,619],[1963,619],[1963,615],[1965,614],[1965,596],[1969,592]],"win":[[[1947,565],[1909,566],[1892,574],[1891,579],[1915,580],[1947,578]]]}],"wilshire":[{"y":0.905,"p":[[71,628],[71,641],[69,644],[70,659],[210,659],[214,658],[214,650],[218,647],[217,628],[214,628],[211,625],[198,625],[196,623],[173,615],[130,614],[104,627]],"win":[[[125,621],[125,625],[156,624],[155,619],[148,617],[133,617]]]},{"y":0.905,"p":[[381,622],[367,619],[366,608],[352,607],[351,605],[333,604],[301,606],[274,622],[252,624],[251,628],[238,628],[238,653],[240,654],[241,659],[377,659],[380,658],[380,648],[383,646]],"win":[[[290,621],[350,618],[350,614],[344,610],[334,608],[304,609],[290,617]]]},{"y":0.905,"p":[[588,628],[580,623],[568,610],[548,608],[509,610],[499,613],[486,623],[469,623],[460,628],[446,628],[445,659],[581,659],[585,658],[585,654],[588,653]],"win":[[[515,618],[515,625],[564,625],[564,616],[560,612],[522,612]]]},{"y":0.905,"p":[[868,639],[866,637],[866,628],[864,626],[850,625],[834,618],[831,614],[794,613],[785,615],[765,628],[726,628],[726,639],[724,641],[724,659],[862,659],[863,654],[866,653],[866,649],[868,647]],"win":[[[783,621],[783,625],[832,625],[832,621],[824,617],[795,616]]]},{"y":0.905,"p":[[1034,626],[1032,622],[1028,622],[1022,616],[1022,609],[957,609],[944,615],[933,623],[911,624],[895,628],[895,636],[892,638],[892,659],[1029,659],[1031,655],[1031,649],[1035,647]],"win":[[[1009,613],[969,613],[969,621],[1009,620]]]},{"y":0.905,"p":[[1409,628],[1408,659],[1545,659],[1545,654],[1551,647],[1551,642],[1547,634],[1546,626],[1534,625],[1515,616],[1505,614],[1470,615],[1469,618],[1451,628]],"win":[[[1472,625],[1517,625],[1517,621],[1504,617],[1473,618]]]},{"y":0.905,"p":[[1819,628],[1819,658],[1824,659],[1954,659],[1957,653],[1961,653],[1961,647],[1963,645],[1960,623],[1957,618],[1952,617],[1948,613],[1948,609],[1880,608],[1867,614],[1855,623],[1845,623],[1833,625],[1829,628]],"win":[[[1869,619],[1869,623],[1938,625],[1938,614],[1936,612],[1881,612]]]}],"sf":[{"y":0.87,"p":[[33,570],[33,584],[35,586],[35,593],[49,593],[50,597],[55,598],[245,598],[262,597],[263,593],[289,593],[289,582],[293,581],[297,576],[298,562],[294,559],[292,548],[289,547],[289,541],[283,539],[273,539],[241,526],[219,521],[159,520],[134,527],[105,543],[96,543],[94,546],[59,551],[57,555],[35,555],[35,567]],"win":[]},{"y":0.87,"p":[[707,570],[702,563],[701,550],[680,550],[656,540],[655,535],[646,534],[643,528],[620,528],[619,530],[604,530],[603,532],[581,535],[580,538],[563,546],[549,555],[488,555],[488,573],[486,575],[488,593],[491,599],[679,599],[691,598],[692,593],[700,593],[700,586],[704,585],[707,582]],"win":[]},{"y":0.87,"p":[[970,573],[969,567],[965,562],[965,558],[963,555],[959,554],[958,545],[956,543],[956,536],[950,530],[949,525],[939,525],[937,523],[879,522],[854,523],[846,525],[832,531],[813,543],[809,543],[807,546],[785,547],[781,550],[769,552],[766,555],[753,555],[753,567],[750,570],[751,584],[753,586],[753,593],[759,593],[761,599],[922,599],[923,593],[963,593],[963,584],[968,581]],"win":[]},{"y":0.87,"p":[[998,555],[998,568],[996,570],[998,593],[1002,593],[1004,599],[1187,599],[1189,593],[1202,593],[1202,585],[1207,579],[1207,566],[1203,561],[1203,546],[1191,544],[1184,538],[1184,531],[1134,527],[1103,528],[1102,526],[1098,526],[1087,529],[1086,533],[1058,550],[1026,555]],"win":[[[1108,531],[1108,547],[1154,545],[1169,542],[1169,537],[1152,532],[1136,530]]]},{"y":0.87,"p":[[1491,569],[1487,565],[1485,549],[1459,546],[1441,538],[1427,538],[1417,534],[1375,533],[1361,536],[1350,542],[1336,542],[1325,549],[1321,549],[1315,552],[1306,552],[1293,555],[1262,555],[1262,570],[1259,573],[1259,585],[1261,588],[1262,599],[1473,599],[1475,593],[1486,593],[1486,586],[1491,582]],"win":[]}],"templecity":[{"y":0.785,"p":[[101,493],[101,529],[129,529],[135,533],[135,537],[307,537],[316,529],[353,529],[353,493],[342,493],[340,490],[297,487],[294,484],[282,484],[266,468],[266,466],[263,465],[202,462],[195,465],[195,471],[178,487],[170,487],[169,485],[147,485],[136,487],[134,490],[110,491]],"win":[[[227,480],[227,489],[278,490],[278,486],[261,468],[231,467]]]},{"y":0.785,"p":[[988,504],[984,499],[982,482],[960,480],[933,468],[931,464],[882,462],[864,464],[850,468],[824,482],[820,486],[792,489],[777,493],[763,493],[763,505],[760,507],[760,515],[763,529],[769,534],[948,534],[953,529],[984,529],[984,516],[987,515]],"win":[[[935,477],[926,471],[913,467],[863,468],[847,476],[847,485],[935,481]]]},{"y":0.785,"p":[[1732,499],[1729,495],[1728,488],[1723,477],[1723,472],[1715,472],[1693,464],[1671,459],[1626,458],[1608,460],[1578,471],[1572,480],[1554,480],[1529,488],[1521,493],[1516,493],[1516,529],[1729,529],[1729,517],[1732,514]],"win":[[[1583,484],[1607,486],[1687,478],[1695,475],[1695,469],[1670,462],[1630,461],[1614,463],[1583,476]]]}],"arcbg":[{"y":0.7,"p":[[384,532],[382,524],[351,523],[340,519],[335,515],[323,512],[320,509],[311,509],[306,506],[297,505],[260,505],[258,507],[248,508],[243,512],[220,523],[217,523],[215,526],[156,526],[154,548],[151,551],[151,567],[149,568],[149,579],[363,579],[367,567],[376,567],[376,555],[381,551],[381,548],[384,545]],"win":[[[237,519],[237,523],[324,523],[324,518],[318,515],[295,509],[262,509],[251,511]]]},{"y":0.7,"p":[[980,545],[976,539],[976,526],[973,523],[953,522],[924,512],[919,506],[872,505],[870,508],[844,511],[815,526],[765,526],[765,535],[760,538],[760,544],[765,546],[765,554],[759,562],[759,578],[953,578],[959,567],[976,567],[976,556],[980,554]],"win":[[[837,519],[837,523],[923,523],[926,521],[926,517],[915,512],[892,508],[875,508],[873,511],[847,514]]]},{"y":0.7,"p":[[1648,535],[1645,532],[1644,521],[1641,520],[1641,512],[1638,511],[1638,507],[1625,495],[1625,490],[1613,489],[1603,486],[1529,484],[1523,486],[1522,488],[1514,489],[1504,494],[1495,501],[1486,501],[1468,513],[1445,514],[1442,518],[1428,520],[1412,526],[1405,526],[1405,539],[1402,540],[1403,565],[1399,566],[1398,568],[1398,577],[1614,577],[1614,575],[1622,567],[1644,567],[1644,554],[1648,553]],"win":[[[1521,492],[1521,520],[1546,522],[1591,519],[1606,511],[1606,494],[1600,490],[1534,487],[1528,488]]]}],"arcdusk":[{"y":0.845,"p":[[383,542],[380,538],[380,534],[355,533],[335,525],[324,523],[323,520],[319,518],[302,517],[301,519],[275,520],[274,522],[264,522],[251,526],[242,526],[220,539],[206,539],[195,541],[164,541],[164,575],[179,575],[185,581],[192,581],[199,575],[315,575],[321,581],[329,581],[336,575],[382,575]],"win":[[[329,527],[324,527],[320,523],[314,521],[278,523],[276,525],[272,525],[272,536],[289,538],[329,538]]]},{"y":0.845,"p":[[1228,553],[1225,550],[1225,545],[1223,543],[1223,534],[1215,531],[1208,525],[1208,518],[1191,516],[1190,514],[1186,513],[1130,512],[1111,516],[1110,521],[1107,524],[1086,537],[1066,536],[1047,539],[1043,541],[1033,541],[1032,555],[1029,558],[1029,564],[1033,569],[1033,575],[1222,575],[1222,560],[1225,557],[1228,557]],"win":[[[1105,537],[1192,532],[1192,524],[1185,520],[1168,517],[1123,518],[1114,520],[1113,524],[1105,530]]]},{"y":0.845,"p":[[1645,541],[1645,575],[1683,575],[1688,581],[1694,581],[1697,579],[1746,579],[1751,584],[1799,584],[1802,581],[1811,579],[1815,575],[1843,575],[1843,569],[1846,565],[1846,561],[1843,560],[1843,541],[1815,540],[1790,525],[1770,523],[1740,523],[1738,525],[1718,526],[1702,536],[1698,541]],"win":[]}],"U6":[{"y":0.9,"p":[[1811,483],[1807,480],[1805,474],[1798,469],[1789,455],[1776,442],[1774,438],[1774,430],[1778,428],[1778,424],[1731,419],[1730,414],[1724,414],[1716,417],[1673,416],[1672,420],[1558,420],[1510,423],[1509,429],[1499,429],[1473,434],[1449,445],[1420,464],[1402,479],[1371,481],[1338,479],[1294,484],[1246,494],[1235,498],[1222,506],[1221,509],[1214,514],[1212,546],[1209,548],[1209,562],[1211,562],[1213,565],[1213,577],[1209,581],[1210,589],[1214,592],[1213,635],[1718,635],[1720,626],[1731,614],[1799,614],[1800,585],[1811,582],[1816,575],[1815,532],[1808,525]],"win":[[[1404,486],[1436,488],[1707,472],[1707,433],[1686,428],[1653,426],[1544,426],[1513,428],[1511,432],[1500,432],[1475,437],[1450,449],[1404,482]]]}],"psmid":[{"y":0.905,"p":[[731,543],[717,539],[683,535],[625,533],[622,531],[618,531],[616,533],[601,533],[569,507],[556,505],[553,506],[555,529],[552,534],[519,534],[514,528],[507,528],[504,530],[497,530],[495,532],[467,532],[466,536],[442,537],[437,535],[436,532],[392,534],[391,531],[388,531],[385,528],[377,528],[375,522],[363,523],[363,529],[359,530],[358,533],[355,533],[354,536],[348,538],[347,548],[350,550],[350,560],[347,561],[347,568],[350,569],[350,574],[352,577],[352,600],[411,600],[420,607],[431,607],[441,600],[643,600],[652,607],[665,607],[674,600],[727,600],[727,574],[728,569],[730,568],[730,564],[727,563],[727,549],[731,547]],"win":[]}],"laxrain":[{"y":0.9,"p":[[76,568],[78,569],[77,583],[97,584],[98,581],[151,581],[152,584],[280,584],[281,581],[375,581],[375,575],[380,570],[380,555],[379,552],[375,549],[375,528],[371,526],[367,517],[340,517],[338,521],[329,521],[294,507],[292,501],[271,500],[269,489],[265,483],[215,483],[213,485],[209,500],[194,503],[190,507],[183,509],[147,528],[85,528],[85,539],[77,545]],"win":[[[175,518],[175,525],[301,524],[299,518],[278,507],[258,504],[205,505],[197,507]]]},{"y":0.9,"p":[[987,556],[985,554],[982,554],[978,550],[977,528],[960,527],[959,525],[940,522],[901,506],[899,502],[895,501],[895,498],[891,498],[890,500],[840,498],[839,502],[818,501],[804,503],[802,506],[790,511],[762,528],[684,528],[684,581],[709,581],[711,585],[719,591],[731,590],[740,581],[902,581],[910,590],[922,591],[926,589],[933,581],[977,581],[977,567],[982,566],[987,561]],"win":[[[913,521],[886,505],[863,502],[842,503],[841,505],[811,505],[786,518],[787,525],[913,525]]]},{"y":0.9,"p":[[1455,558],[1454,551],[1448,545],[1449,528],[1447,525],[1447,517],[1444,513],[1443,508],[1436,497],[1433,495],[1433,482],[1413,481],[1410,477],[1403,475],[1291,475],[1287,483],[1260,485],[1247,489],[1241,493],[1229,493],[1224,495],[1224,505],[1217,511],[1212,511],[1212,521],[1208,525],[1186,525],[1180,528],[1120,528],[1120,581],[1157,581],[1163,589],[1169,592],[1180,592],[1184,589],[1193,589],[1195,591],[1251,591],[1253,593],[1360,593],[1364,589],[1373,589],[1378,592],[1390,592],[1401,581],[1445,581],[1445,577],[1448,576],[1448,574],[1451,573],[1454,568]],"win":[[[1215,515],[1215,525],[1393,525],[1393,479],[1294,478],[1289,486],[1262,488],[1252,491],[1244,496],[1227,498],[1227,508],[1220,514]]]},{"y":0.9,"p":[[1666,562],[1668,576],[1672,578],[1673,581],[1687,581],[1692,585],[1712,586],[1713,581],[1725,581],[1735,591],[1746,590],[1754,581],[1765,581],[1766,585],[1892,585],[1894,581],[1905,581],[1911,589],[1916,591],[1923,591],[1927,589],[1934,581],[1968,581],[1969,579],[1975,578],[1978,573],[1978,554],[1976,552],[1976,542],[1973,541],[1970,529],[1964,528],[1962,525],[1940,525],[1905,510],[1896,508],[1892,504],[1871,502],[1868,500],[1868,496],[1863,484],[1813,484],[1810,488],[1806,502],[1791,504],[1791,510],[1761,528],[1673,528],[1673,558]],"win":[[[1908,525],[1907,520],[1878,506],[1868,505],[1865,503],[1865,500],[1810,506],[1795,510],[1793,514],[1785,519],[1785,523],[1789,525]]]}],"midlot":[{"y":0.83,"p":[[631,480],[631,484],[639,492],[639,508],[635,512],[634,516],[635,528],[639,530],[639,552],[697,552],[706,557],[713,557],[721,552],[905,552],[911,556],[922,556],[928,552],[972,552],[972,544],[980,541],[982,519],[978,519],[976,517],[976,504],[972,500],[972,496],[962,496],[943,490],[912,486],[911,475],[902,475],[901,486],[889,487],[887,483],[859,467],[843,460],[841,456],[807,451],[764,451],[752,453],[729,452],[727,457],[698,465],[668,478],[654,480]],"win":[[[878,490],[878,483],[848,466],[821,456],[764,459],[741,463],[704,474],[704,480],[714,484],[846,493],[867,493]]]},{"y":0.83,"p":[[1296,508],[1297,524],[1302,526],[1302,552],[1583,552],[1583,516],[1588,515],[1589,497],[1586,493],[1586,490],[1576,490],[1559,485],[1544,485],[1523,473],[1519,473],[1518,488],[1488,488],[1461,485],[1394,483],[1390,479],[1390,470],[1404,462],[1416,458],[1436,455],[1461,455],[1461,451],[1411,450],[1384,453],[1382,466],[1357,478],[1305,478],[1302,485],[1302,491],[1300,492],[1300,503]],"win":[]},{"y":0.83,"p":[[1585,518],[1585,552],[1587,554],[1603,556],[1612,559],[1650,559],[1656,553],[1685,553],[1691,559],[1824,559],[1830,552],[1855,552],[1855,518],[1861,512],[1861,508],[1856,504],[1855,496],[1852,493],[1844,493],[1817,488],[1815,484],[1806,483],[1797,477],[1792,477],[1792,486],[1790,489],[1674,484],[1672,482],[1672,473],[1677,469],[1687,464],[1698,461],[1725,459],[1725,454],[1668,455],[1667,450],[1651,451],[1646,457],[1644,457],[1643,460],[1635,465],[1615,474],[1609,474],[1604,478],[1596,480],[1596,490],[1591,495],[1590,515]],"win":[[[1639,467],[1639,493],[1729,493],[1729,489],[1671,487],[1669,485],[1669,470],[1686,460],[1683,458],[1666,458],[1664,455],[1654,454],[1645,464]]]},{"y":0.83,"p":[[327,496],[327,552],[640,552],[640,530],[636,527],[635,514],[640,509],[639,479],[630,480],[630,485],[632,487],[631,496],[502,496],[501,487],[512,486],[512,482],[491,469],[473,463],[426,462],[406,465],[378,475],[376,477],[376,482],[380,487],[379,496]],"win":[[[383,477],[383,488],[498,492],[498,485],[501,484],[500,479],[471,466],[420,466],[409,468]]]},{"y":0.83,"p":[[306,496],[298,496],[297,490],[277,486],[264,485],[255,487],[220,487],[214,483],[209,483],[209,489],[206,492],[198,492],[196,490],[106,487],[105,496],[29,496],[29,552],[306,552]],"win":[]}],"museum":[{"y":0.92,"p":[[65,561],[65,613],[127,613],[135,623],[298,623],[306,613],[400,613],[400,605],[404,603],[408,597],[408,579],[404,576],[404,564],[400,561],[400,555],[396,548],[378,549],[354,546],[350,542],[314,525],[288,520],[280,520],[279,522],[229,521],[225,519],[212,520],[194,526],[150,551],[142,552],[132,556],[118,557],[116,561]],"win":[[[211,525],[211,535],[229,556],[246,558],[340,558],[344,549],[343,543],[316,530],[298,525]]]},{"y":0.92,"p":[[1247,586],[1240,582],[1238,561],[1235,561],[1230,557],[1196,553],[1178,553],[1167,542],[1156,535],[1153,530],[1123,525],[1072,524],[1037,529],[1036,536],[1032,536],[1001,558],[972,559],[961,561],[901,561],[901,586],[894,591],[894,601],[897,607],[900,609],[901,613],[928,614],[1238,613],[1238,608],[1241,607],[1241,605],[1244,604],[1247,600]],"win":[[[1020,558],[1150,558],[1148,549],[1140,538],[1134,534],[1116,531],[1062,531],[1045,534],[1023,549]]]},{"y":0.92,"p":[[1916,545],[1914,543],[1913,533],[1911,533],[1909,530],[1900,529],[1893,523],[1893,519],[1883,517],[1843,513],[1774,513],[1756,516],[1744,520],[1736,525],[1727,527],[1701,544],[1698,549],[1645,557],[1644,561],[1611,561],[1611,613],[1916,613]],"win":[[[1727,535],[1727,539],[1734,549],[1866,545],[1867,524],[1857,521],[1811,517],[1779,518],[1754,522]]]}],"U42l":[{"y":0.93,"p":[[1704,441],[1692,435],[1690,429],[1687,425],[1684,424],[1681,419],[1673,419],[1669,415],[1654,415],[1639,412],[1596,411],[1580,412],[1575,415],[1558,416],[1553,420],[1548,420],[1539,432],[1530,432],[1513,427],[1497,425],[1495,423],[1479,422],[1477,420],[1376,420],[1371,424],[1344,426],[1343,428],[1250,428],[1248,426],[1225,426],[1220,423],[1216,416],[1202,415],[1196,421],[1186,421],[1176,416],[1172,416],[1171,427],[1166,433],[1161,433],[1160,436],[1156,438],[1156,451],[1154,453],[1148,453],[1146,455],[1147,468],[1149,469],[1149,497],[1112,502],[1109,504],[1085,508],[1083,510],[1056,518],[1039,526],[1030,526],[1030,530],[1018,538],[1018,542],[1030,543],[1030,556],[1017,563],[1017,595],[1019,597],[1019,601],[1027,601],[1030,604],[1030,612],[1016,612],[1015,620],[1021,624],[1029,626],[1030,635],[1695,635],[1695,609],[1707,600],[1710,600],[1714,594],[1713,564],[1715,558],[1715,542],[1712,532],[1700,522],[1699,517],[1697,516],[1697,505],[1699,503],[1701,485],[1704,482]],"win":[[[1150,457],[1150,465],[1152,466],[1152,495],[1264,507],[1541,485],[1555,482],[1562,465],[1562,458],[1519,442],[1476,433],[1383,427],[1347,429],[1345,431],[1247,431],[1245,429],[1222,429],[1216,425],[1213,419],[1204,419],[1199,424],[1183,424],[1180,422],[1175,422],[1174,430],[1169,436],[1164,436],[1163,439],[1159,441],[1159,454],[1157,456]]]}]};
/* ---- United States: one picture, one walk ---- */
var CD=['hoodie_red','gfs_green','olive_tan','navy_grey','gfs_rose','hoodie_green','olive_blue','gfs','hoodie_grey','navy_brown'];
function near(go,o){var s={z:1.32,x:.02,up:.135,cy:1,fm:.155,front:'pave_day',sun:SHR};for(var k in o||{})s[k]=o[k];return G(go,s);}
function road(go,car1,o){var s={z:1.25,x:.03,cy:.55,up:.19,pm:.02,fm:.112,drive:9,road:1,A:[{car:car1,c:.45,v:9.15,y:.925,d:'f',dir:1}]};for(var k in o||{})s[k]=o[k];return G(go,s);}
N.U2=[[34,G('U2l',{z:1.32,x:0,pm:.072,cy:.98,amb:[70,74,98],glow:[[700,.9,170,null,546],[1510,1,230,null,535],[330,.35,120],[1180,.5,160]],A:[hero('hao_olive',.5,{d:'p',y:.805,sp:.92})],crowd:[{d:'p',n:7,y:.80,dy:.012,set:US,seed:6}],tone:'none'})]];
N.U4=[[16,near('n/templecity',{z:1.35,x:0,pm:.071,cy:.93,mask:CM.templecity,A:[hero('hao_olive',.5,{y:.945}),car('silver',1.6,8,.90,{pm:.080,dir:-1})],crowd:[{d:'p',n:3,y:.77,dy:.006,set:US,seed:4},{d:'f',n:4,y:.935,dy:.05,set:US,seed:7}]})]];
N.U5=[[10,G('n/usc',{z:1.25,x:.02,pm:.088,cy:.98,sh:.35,A:[hero('hao_olive',.5,{d:'p',y:.935})],crowd:[{d:'p',n:9,y:.915,dy:.06,set:CD,seed:8}]})],
 [8,G('n/dohday',{z:1.28,x:.02,pm:.098,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.945})],crowd:[{d:'p',n:8,y:.935,dy:.03,set:CD,seed:11}]})]];
N.U6=[[16,G('U6',{z:1.1,x:0,pm:.160,sun:SHR,mask:CM.U6,A:[hero('hao_su',.5,{d:'p',y:.862,sp:.9})],crowd:[{d:'p',n:7,y:.85,dy:.02,set:US,seed:3}]})]];
N.U7=[[10,'keep0'],[17,G('n/dealer4',{z:1.42,x:0,pm:.108,cy:.86,sun:SHR,A:[hero('hao_olive',.53,{d:'p',y:.80,sp:.9}),{n:'fa_sp',c:.44,y:.785,d:'p',sp:.88},{n:'mo_sp',c:.385,y:.79,d:'p',sp:.90,ph:.4},car('honda',.12,0,.735,{pm:.104,drv:0}),car('van',1.05,0,.735,{pm:.104,drv:0,dir:-1})],crowd:[{d:'p',n:2,y:.77,dy:.01,set:['navy_grey','olive_tan'],seed:2}]})],
 [17,G('n/lastall',{z:1.18,x:.01,pm:.118,cy:.95,amb:[176,154,142],lit:[255,226,186],glow:[[124,.9,260,null,585],[1926,.9,260,null,585],[1010,.35,200]],A:[hero('hao_olive',.53,{d:'p',y:.86,sp:.9}),{n:'fa_sp',c:.44,y:.845,d:'p',sp:.88},{n:'mo_sp',c:.385,y:.85,d:'p',sp:.9,ph:.4}],crowd:[{d:'p',n:4,y:.83,dy:.02,set:US,seed:7}]})]];
N.U8=[[10,G('n/vegasclear',{z:1.6,x:.03,pm:.078,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.968}),car('silver',.1,9,.885,{pm:.062,drv:0}),car('black',1.6,9,.842,{pm:.056,dir:-1,drv:0}),car('white',.35,10,.842,{pm:.056,dir:-1,drv:0})],crowd:[{d:'p',n:11,y:.965,dy:.03,set:US,seed:9}]})]];
N.U10=[[10,near('n/sf',{pm:.068,mask:CM.sf,A:[hero('hao_olive',.5,{y:.945})],crowd:[{d:'p',n:6,y:.856,dy:.012,set:US,seed:5},{d:'f',n:6,y:.94,dy:.05,set:US,seed:2}]})]];
N.U13=[[10,road('U13e','honda',{tone:'brightness(.95) sepia(.08)',roadtone:'#d9cfc6'})],[10,road('n/joshua','honda',{cy:.35,z:1.3,x:.12})],[10,'keep2']];
N.U14=[[10,near('n/ktstreet',{z:1.5,pm:.051,mask:CM.ktstreet,A:[hero('hao_navy',.52,{y:.95}),{n:'gfs_green',c:.42,y:.94,d:'f',sp:.97}],crowd:[{d:'p',n:7,y:.89,dy:.008,set:US,seed:4},{d:'f',n:5,y:.94,dy:.05,set:US,seed:6}]})],
 [10,near('n/wiltnight',{z:1.5,x:.31,pm:.051,sun:null,front:'pave_night',mask:CM.ktstreet,amb:[104,94,104],glow:[[772,.9,150],[1555,.9,170],[720,.4,80],[975,.4,80],[1130,.4,70],[1455,.5,80],[1200,.5,80]],j:'d',A:[hero('hao_navy',.5,{y:.95}),{car:'silver',c:1.4,v:9,y:.862,pm:.057,d:'p',dir:-1,lamp:1,tone:'brightness(.42)'}].slice(0,1),crowd:[{d:'p',n:6,y:.89,dy:.008,set:US,seed:14},{d:'f',n:5,y:.94,dy:.05,set:US,seed:9}]})]];
N.U16=[[16,G('n/midlot',{z:1.3,x:.02,pm:.098,cy:1,amb:[116,100,88],glow:[[98,1,300,null,590],[1965,1,300,null,590],[1000,.35,420]],mask:[],A:[hero('hao_navy',.52,{d:'p',y:.865}),{n:'navy_grey',c:.44,y:.86,d:'p',sp:.97}],crowd:[{d:'p',n:4,y:.855,dy:.012,set:US,seed:6}]})]];
N.U17=[[18,G('n/tower',{z:1.42,x:.03,pm:.072,cy:.97,sun:SHR,A:[hero('hao_navy',.5,{d:'p',y:.905})],crowd:[{d:'p',n:6,y:.905,dy:.012,set:CD,seed:8}],mask:[{y:.96,p:[[1890,682],[1895,640],[1900,600],[1925,555],[1970,520],[2048,500],[2048,682]]}]})]];
N.U18=[[10,road('n/malibu','bmw',{cy:0,z:1.12,x:.01,xe:.33})]];
N.U19=[[10,near('n/wilshire',{z:1.5,x:.04,pm:.0475,sun:SHL,mask:CM.wilshire,A:[hero('hao_navy',.5,{y:.95})],crowd:[{d:'p',n:7,y:.894,dy:.008,set:US,seed:3},{d:'f',n:7,y:.94,dy:.05,set:US,seed:8}]})],
 [10,G('bg_koreatown.png',{z:1.42,x:.03,pm:.098,cy:1,amb:[112,94,112],glow:[[270,.7,220],[640,.6,140],[1060,.8,240],[1420,.6,120],[1720,.8,260]],A:[hero('hao_navy',.5,{d:'p',y:.955})],crowd:[{d:'p',n:9,y:.945,dy:.04,set:US,seed:12}]})]];
N.U21=[[18,G('r3/freeway',{z:1.42,x:.02,pm:.112,drive:7,A:[{car:'suv',c:1.3,v:10,y:.90,pm:.112,d:'p',dir:1},{car:'silver',c:.1,v:9.2,y:.90,pm:.112,d:'p',dir:1},{spr:'tow',c:.5,v:7.05,y:.965,pm:.118,d:'p',dir:1}]})]];
N.U22=[[10,G('n/dc',{z:1.35,x:.05,pm:.095,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.918})],crowd:[{d:'p',n:8,y:.912,dy:.022,set:US,seed:7}]})]];
N.U24=[[10,near('r3/philly',{pm:.077,mask:CM.philly,A:[hero('hao_olive',.5,{y:.95})],crowd:[{d:'p',n:6,y:.913,dy:.01,set:NY,seed:5},{d:'f',n:6,y:.94,dy:.05,set:NY,seed:3}]})]];
N.U25=[[10,near('r3/hollywood',{pm:.068,mask:CM.hollywood,A:[hero('hao_su',.5,{y:.95})],crowd:[{d:'p',n:8,y:.894,dy:.01,set:US,seed:8},{d:'f',n:7,y:.94,dy:.05,set:US,seed:5}]})]];
N.U26=[[20,G('n/pier2',{z:1.38,x:0,pm:.105,cy:1,sun:[-.9,.22,.36],A:[hero('hao_su',.5,{d:'p',y:.945,sp:.92})],crowd:[{d:'p',n:12,y:.935,dy:.05,set:US,seed:10}],mask:[{y:.96,p:[[1950,660],[1966,640],[1985,600],[1990,160],[2006,160],[2014,600],[2036,640],[2045,665]]}]})]];
N.U27=[[14,G('n/arcbg',{z:1.62,x:0,pm:.082,cy:1,sun:SHR,A:[{n:'hao_olive',c:.5,y:.935,d:'p',dir:1},car('white',.1,7,.845,{pm:.070}),car('green',1.6,7,.775,{pm:.063,dir:-1})],crowd:[{d:'p',n:7,y:.93,dy:.045,set:US,seed:4}]})],
 [16,near('n/arcdusk',{z:1.35,pm:.070,sun:null,front:'pave_night',mask:CM.arcdusk,amb:[112,110,146],glow:[[415,1,190,412,575],[1628,1,190,412,575],[1000,.4,160]],A:[hero('hao_olive',.5,{y:.95})],crowd:[{d:'p',n:3,y:.835,dy:.006,set:US,seed:9},{d:'f',n:3,y:.935,dy:.04,set:US,seed:4}]})]];
N.U28=[[10,G('bg_pasadena.png',{z:1.42,x:.0,pm:.100,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.935})],crowd:[{d:'p',n:8,y:.93,dy:.04,set:US,seed:3}]})],
 [10,G('r3/pasadena',{z:1.3,x:.03,pm:.105,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.92})],crowd:[{d:'p',n:7,y:.915,dy:.03,set:US,seed:6}]})],[10,'keep2'],[10,'keep3']];
N.U30=[[10,G('r3/hnl',{z:1.4,x:.03,xe:.63,pm:.112,cy:1,sun:SHR,A:duo('hao_su','gf_su',.5,{d:'p',y:.925}),crowd:[{d:'p',n:7,y:.915,dy:.04,set:US,seed:5}]})],
 [10,road('bg_honolulu.png','kia',{z:1.42,cy:.93,x:.02,roadtone:'#d8d2c6'})]];
N.U31=[[10,G('r3/waikiki',{z:1.32,x:.0,xe:.62,pm:.105,cy:1,sun:SHR,A:duo('hao_su','gf_su',.5,{d:'p',y:.92}),crowd:[{d:'p',n:9,y:.91,dy:.05,set:US,seed:8}]})]];
N.U35=[[7,G('n/r68',{z:1.3,x:.02,pm:.100,cy:.98,sun:SHR,A:[hero('hao_au',.5,{d:'p',y:.855})],crowd:[{d:'p',n:15,y:.845,dy:.05,set:NY,seed:3}]})],
 [7,G('r3/museum',{z:1.3,x:.02,pm:.108,cy:1,sun:SHR,mask:CM.museum,life:[{steam:[1338,620],s:40,al:.2}],A:[hero('hao_au',.5,{d:'p',y:.888})],crowd:[{d:'p',n:15,y:.882,dy:.018,set:NY,seed:7}]})],
 [8,G('n/r69',{z:1.3,x:.02,pm:.092,cy:1,amb:[96,88,110],glow:[[240,.8,260],[760,.7,240],[1110,.8,260],[1500,.8,260]],A:[hero('hao_au',.5,{d:'p',y:.878})],crowd:[{d:'p',n:20,y:.868,dy:.04,set:NY,seed:5}]})],
 [7,G('n/grandc',{z:1.32,x:.03,pm:.088,cy:1,sun:[.1,.1,.1],A:[hero('hao_au',.5,{d:'p',y:.955})],crowd:[{d:'p',n:18,y:.945,dy:.07,set:NY,seed:9}]})],
 [7,G('n/subwayny',{z:1.12,x:0,pm:.170,cy:1,amb:[150,146,136],A:[hero('hao_au',.5,{d:'p',y:.93})],crowd:[{d:'p',n:10,y:.915,dy:.06,set:NY,seed:4}]})],
 [8,G('r3/park',{z:1.22,x:.02,pm:.125,cy:1,sun:SHR,life:[{leaves:9,box:[150,150,1900,640],s:4,cols:FALL,wind:90}],A:[hero('hao_au',.5,{d:'p',y:.93})],crowd:[{d:'p',n:10,y:.925,dy:.04,set:NY,seed:11}]})]];
N.U37=[[28,G('U37l',{z:1.36,x:0,pm:.090,cy:.98,sun:SHL,A:[hero('hao_olive',.5,{d:'p',y:.88,sp:.92})],crowd:[{d:'p',n:9,y:.872,dy:.03,set:US,seed:9}]})]];
N.U38=[[10,G('r3/dohenynight',{z:1.45,x:.02,pm:.078,cy:.95,amb:[72,62,64],glow:[[276,.9,170],[910,.7,130],[1135,.7,130],[1770,.9,170]],A:[hero('hao_navy',.5,{d:'p',y:.862})],crowd:[{d:'p',n:6,y:.858,dy:.008,set:CD,seed:5}]})]];
N.U39=[[10,G('r3/reagan',{z:1.2,x:.03,pm:.125,cy:1,sun:SHR,A:[hero('hao_navy',.5,{d:'p',y:.915})],crowd:[{d:'p',n:5,y:.91,dy:.03,set:US,seed:7}]})]];
N.U40=[[10,road('U40ae','mazda',{z:1.3,roadtone:'#d8d4cc'})],[18,G('n/psmid',{z:1.22,x:.0,pm:.122,cy:1,sun:SHR,mask:CM.psmid,A:[hero('hao_navy',.5,{d:'p',y:.885,sp:.93}),car('mazda',.7,6,.965,{pm:.130,dir:-1})].slice(0,1),crowd:[{d:'p',n:6,y:.88,dy:.01,set:US,seed:4}]})],
 [18,G('U40bl',{z:1.2,x:0,pm:.125,cy:1,sun:SHL,A:[hero('hao_navy',.5,{d:'p',y:.95,sp:.93})],crowd:[{d:'p',n:6,y:.94,dy:.03,set:WN,seed:6}]})]];
N.U41=[[18,G('r3/lajolla',{z:1.18,x:0,pm:.130,cy:1,sun:SHR,A:[hero('hao_su',.5,{d:'p',y:.925,sp:.9})],crowd:[{d:'p',n:8,y:.915,dy:.04,set:US,seed:5}]})]];
N.U43=[[20,G('n/laxrain',{z:1.34,x:0,pm:.090,cy:.95,amb:[118,100,78],glow:[[430,.7,240],[1035,.7,240],[1690,.7,240]],mask:CM.laxrain,A:[hero('hao_au',.5,{d:'p',y:.862,cs:1,sp:.93})],crowd:[{d:'p',n:11,y:.855,dy:.02,set:NY,seed:6}]})]];
/* ---- Japan: one picture, one walk ---- */
N.J1=[N.J1[0],N.J1[1],[12,G('hankyu',{z:1.08,x:0,pm:.153,cy:1,sun:SHN,A:duo('hao_au','gf_au',.5,{d:'p',y:.935}),crowd:[{d:'p',n:5,y:.925,dy:.03,set:JP,seed:4}]})],
 [12,G('osaka',{z:1.25,x:0,pm:.102,cy:1,amb:[128,110,122],glow:[[270,.5,200],[640,.5,200],[1080,.6,220],[1700,.6,240]],A:duo('hao_au','gf_au',.5,{d:'p',y:.945}),crowd:[{d:'p',n:6,y:.94,dy:.03,set:JP,seed:7}]})]];
N.J4=[[20,G('n/wintersaijo',{z:1.3,x:0,pm:.097,cy:.97,sun:SHL,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.883,cs:0}).concat([car('green',.1,5,.955,{pm:.106})]),crowd:[{d:'p',n:5,y:.878,dy:.012,set:JP,seed:5}]})]];
N.J5=[N.J5[0],N.J5[1],N.J5[2],[22,G('ricefields',{z:1.2,x:0,pm:.105,cy:1,sun:SHR,A:[hero('hao_navy',.5,{d:'p',y:.905,sp:.92}),car('white',.1,7,.965,{pm:.115,dir:1})],crowd:[{d:'p',n:3,y:.90,dy:.02,set:JP,seed:3}]})]];
N.J6=[[20,G('r3/matsu3',{z:1.3,x:0,pm:.104,cy:1,sun:SHL,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.972}).concat([{spr:'tram_orange',c:.3,v:4.5,y:.885,pm:.080,d:'p',dir:1}]),crowd:[{d:'p',n:6,y:.968,dy:.012,set:SP,seed:5}]})]];
N.J7=[[20,near('r3/yalu',{z:1.22,x:.0,pm:.094,front:'pave_snow',sun:[.6,.22,.24],A:duo('hao_wi','gf_wi',.5,{y:.945}),crowd:[{d:'f',n:5,y:.935,dy:.04,set:WN,seed:8}]})]];
N.J9=[[20,G('n/saijost',{z:1.42,x:0,pm:.083,cy:.95,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.866}),crowd:[{d:'p',n:5,y:.862,dy:.01,set:SP,seed:6}]})],
 [20,G('n/kurashiki',{z:1.28,x:.03,pm:.100,cy:1,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.945}),crowd:[{d:'p',n:7,y:.94,dy:.03,set:SP,seed:4}]})],
 [20,G('n/okayama',{z:1.32,x:.02,pm:.088,cy:1,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.945}).concat([car('silver',.1,7,.845,{pm:.066}),car('green',1.5,7,.815,{pm:.062,dir:-1})]),crowd:[{d:'p',n:7,y:.94,dy:.03,set:SP,seed:9}]})]];
N.J10=[[20,G('n/midsaijo',{z:1.32,x:.02,pm:.096,cy:1,amb:[104,98,112],glow:[[207,1,250,170,628],[1752,1,250,248,628],[1000,.2,200]],A:duo('hao_wi','gf_wi',.5,{d:'p',y:.905}),crowd:[{d:'p',n:3,y:.90,dy:.01,set:WN,seed:5}]})]];
N.J11=[[10,G('r3/hijiyama',{z:1.2,x:.02,pm:.118,cy:1,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.935}),crowd:[{d:'p',n:5,y:.93,dy:.03,set:SP,seed:4}]})],
 [10,G('n/r100',{z:1.32,x:.02,pm:.092,cy:1,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.958}).concat([{spr:'tram_green',c:.4,v:5,y:.868,pm:.062,d:'p',dir:1}]),crowd:[{d:'p',n:7,y:.955,dy:.02,set:SP,seed:7}]})]];
N.J12=[[10,G('n/hucherry',{z:1.5,x:.03,pm:.073,cy:.98,sun:SHR,A:[hero('hao_sp',.5,{d:'p',y:.874})],crowd:[{d:'p',n:7,y:.872,dy:.006,set:CD,seed:6}]})],
 [10,G('bg_campus.png',{z:1.3,x:.0,pm:.105,cy:1,sun:SHR,A:[hero('hao_sp',.5,{d:'p',y:.93})],crowd:[{d:'p',n:7,y:.92,dy:.03,set:CD,seed:3}]})],
 [10,G('n/kura',{z:1.32,x:.02,pm:.085,cy:1,sun:SHR,A:duo('hao_sp','gf_sp',.5,{d:'p',y:.945}),crowd:[{d:'p',n:6,y:.94,dy:.03,set:SP,seed:5}]})],
 [10,G('n/seto',{z:1.1,x:.02,pm:.140,cy:1,amb:[150,128,128],lit:[255,214,170],glow:[[520,.6,170],[1410,.6,170]],sun:[-.5,.16,.2],A:duo('hao_sp','gf_sp',.5,{d:'p',y:.93})})]];
/* ---- Last reused pictures in the US part: one picture, one use ---- */
N.U11=[[26,road('U11e','honda',{z:1.42,x:.03,cy:.135,A:[{car:'honda',c:.45,v:9.1,y:.925,d:'f',dir:1,lamp:1}],tone:'brightness(.42) saturate(.7)',roadtone:'#30323e'})]];
N.U23=[[8,G(DC,{z:1.22,x:.02,cy:1,up:.17,road:1,roadtone:'#cfccc6',pm:.188,fm:.196,A:[hero('hao_olive',.40,{d:'p',y:.975}),{n:'navy_grey',c:.27,y:.973,d:'p',ph:.4},{car:'mazda',c:.66,v:1.5,y:.965,d:'f',dir:1}]})],[8,'keep2']];
N.U29=[[14,G('U29l',{z:1.12,x:0,xe:.785,cy:1,v:.12,pm:.2,sun:SHL,life:[hd('h29',{amp:.8,f:1}),{leaves:7,box:[150,250,1500,640],s:4,cols:FALL,wind:90}],crowd:[{d:'p',n:5,y:.825,dy:.012,set:['navy_grey','gfw','olive_tan','navy_brown','hoodie_grey'],seed:71}]})],
 [22,G('bg_pepperdine.png',{z:1.5,x:0,pm:.085,cy:1,sun:SHR,A:[hero('hao_navy',.5,{d:'p',y:.942,sp:.88})],crowd:[{d:'p',n:7,y:.94,dy:.015,set:CD,seed:5}]})]];
N.U32=[[10,art('n/U32k',[.42,.5,1.08],[.56,.5,1.08],[{move:'train',a:[-120,404],b:[620,404],w:612,jig:1,smoke:[.955,.05]}])],
 [10,near('r3/alamoana',{z:1.4,x:.35,xe:.655,pm:.05,A:duo('hao_su','gf_su',.5,{y:.945}),crowd:[{d:'f',n:6,y:.935,dy:.04,set:US,seed:6}]})]];
N.U33=[[20,G('U33e',{z:1.32,x:0,pm:.119,cy:1,sun:SHR,A:duo('hao_su','gf_su',.5,{d:'p',y:.872,sp1:.95,sp2:.95}),crowd:[{d:'p',n:8,y:.862,dy:.014,set:US,seed:2}]})],
 [10,near('n/ktown',{A:duo('hao_su','gf_su',.5,{y:.945}),pm:.07,crowd:[{d:'f',n:7,y:.935,dy:.04,set:US,seed:12}]})]]; // Little Tokyo (list 11) replaces the second one
N.U21=[[18,G('r3/freeway',{z:1.42,x:.02,pm:.112,fm:.150,drive:7,A:[{car:'suv',c:1.5,v:8.6,y:.868,pm:.138,d:'f',dir:1},{car:'silver',c:-.35,v:8.4,y:.868,pm:.138,d:'f',dir:1},{spr:'tow',c:.5,v:7.05,y:.955,d:'f',dir:1}]})]];
N.U13=[N.U13[0],[20,road('n/joshua','honda',{cy:.35,z:1.3,x:.02})]];
N.U12.forEach(function(q){if(q[1].go==='U12n.webp'){q[1].A[0].v=.85;q[1].A[0].c=.5;}});
/* ---- The pictures Tianshi had painted: every place that was waiting for one ---- */
var LAMP13=[[250,.8,170,null,640],[678,.8,170,null,640],[1095,.8,170,null,640],[1510,.8,170,null,640],[1935,.8,170,null,640]];
N.B7=[[12,G('n/dongcheng',{z:1.34,x:0,pm:.096,cy:.95,sun:SHR,mask:[[70,515,365,604],[395,470,710,602],[1195,515,1550,604]].map(sedan),A:[{n:'hoodie',c:.52,y:.893,d:'p'},{n:'fa_su',c:.45,y:.89,d:'p',sp:.93}],crowd:[{d:'p',n:7,y:.885,dy:.012,set:CN,seed:7}]})],
 [16,G('n/q01gate',{z:1.18,x:0,pm:.112,cy:1,sun:SHR,A:[{n:'hoodie',c:.5,y:.90,d:'p',sp:.92}],crowd:[{d:'p',n:9,y:.885,dy:.03,set:['stu_blue','mo_su','stu_red','stu_green','fa_su','stu_blue'],seed:5}]})]];
N.B8=[[10,G('n/q02line13',{z:1.06,x:0,pm:.120,cy:1,v:.12,amb:[128,116,124],glow:LAMP13,train:{f:'line13',y:.800,m:59.172,h:.40,stop:5.6,at:.66,door:46.98,open:6.6},A:[hero('hao_olive',.44,{d:'p',y:.925,sp:.80})],crowd:[{d:'p',n:6,y:.90,dy:.07,set:CN,seed:9}]})]];
N.B9=[N.B9[0],[10,G('n/q03bift',{z:1.35,x:.02,pm:.086,cy:1,amb:[112,104,132],glow:[[483,.9,190,null,612],[1692,.9,190,null,612]],A:[hero('hao_olive',.5,{d:'p',y:.90})],crowd:[{d:'p',n:7,y:.895,dy:.03,set:CD,seed:4}]})]];
N.B10=[[38,G('n/q04litang',{z:1.12,x:0,pm:.138,cy:1,v:.10,jam:9.5,amb:[150,138,150],A:[{car:'silver',c:.25,v:.40,y:.80,pm:.118,d:'p',lag:.5,dir:-1},{car:'dgreen',c:.80,v:.42,y:.80,pm:.118,d:'p',lag:.1,dir:-1},{car:'corolla',c:.50,v:.36,y:.915,d:'p',drv:0,oc:{f:'p26',n:4,seq:[[0,5],[1,3.2],[2,3.4],[3,3]],bl:.3}},{car:'white',c:-.12,v:.37,y:.925,d:'p',lag:.5},{car:'black',c:1.12,v:.36,y:.92,d:'p',lag:-.3}],crowd:[{d:'p',n:5,y:.695,dy:.004,set:CN,seed:6}]})]];
N.B10[0][1].crowd=[];
N.U1=[[7,{land:1}],[6,G('n/q05laxout',{z:1.3,x:.02,pm:.093,cy:.95,amb:[150,118,100],glow:[[190,.6,170],[760,.7,300],[1560,.7,300],[2090,.6,170]],A:[hero('hao_olive',.5,{d:'p',y:.822,cs:1})],crowd:[{d:'p',n:7,y:.818,dy:.014,set:US,seed:4}]})],
 [5,G('n/q06fwynight_far',{near:'n/q06fwynight_near.webp',z:1.12,x:0,xe:.6,pm:.02,fm:.098,drive:14,cy:1,A:[{car:'taxius',c:.5,v:14.15,y:.90,pm:.098,d:'f',lamp:1,tone:'brightness(.62) sepia(.12)'},{car:'suv',c:.12,v:15.6,y:.79,pm:.084,d:'f',lamp:1,tone:'brightness(.5)'}]})]];
N.U3=[[14,G('U3e',{z:1.5,xe:.77,x:.10,cy:.6,up:.17,pm:.104,fm:.175,road:1,roadtone:'#cfc4bd',A:[hero('hao_olive',.5,{d:'p',y:.80,sp:.95}),{car:'green',c:.3,v:6,y:.955,d:'f',dir:1}]})],
 [19,G('n/q08elmonte',{z:1.34,x:0,pm:.088,cy:.97,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.815}),car('white',.2,8,.90,{pm:.094}),car('suv',1.7,8,.985,{pm:.102,dir:-1})]})],
 [19,G('n/q09elback',{z:1.34,x:0,pm:.090,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.905})],crowd:[{d:'p',n:3,y:.90,dy:.01,set:US,seed:8}]})]];
N.U7=[[10,G('n/q07laxhall',{z:1.18,x:0,pm:.132,cy:1,sun:SHN,A:[hero('hao_olive',.58,{d:'p',y:.845,sp:.88}),{n:'fa_sp',c:.47,y:.835,d:'p',sp:.86,cs:1},{n:'mo_sp',c:.40,y:.84,d:'p',sp:.88,ph:.4}],crowd:[{d:'p',n:7,y:.82,dy:.05,set:US,seed:3}]})],N.U7[1],N.U7[2]];
N.U26=[[10,N.U26[0][1]],[10,G('n/q12pier',{z:1.16,x:.02,pm:.108,cy:1,j:'d',amb:[84,78,104],glow:[[208,1,200,null,655],[775,1,200,null,655],[1340,1,200,null,655],[1905,1,200,null,655]],A:[hero('hao_su',.5,{d:'p',y:.945})],crowd:[{d:'p',n:8,y:.935,dy:.03,set:US,seed:6}]})]];
N.U33=[[20,N.U33[0][1]],[10,G('n/q11ltokyo',{z:1.2,x:.02,pm:.124,cy:1,sun:SHR,A:duo('hao_su','gf_su',.5,{d:'p',y:.93}),crowd:[{d:'p',n:7,y:.925,dy:.04,set:US,seed:5}]})]];
N.U36a=[[8,G('n/q14room',{z:1,x:0,xe:1,pm:.385,cy:1,sh:.35,amb:[168,140,118],glow:[[1260,.8,420]],A:[hero('hao_navy',.40,{d:'p',y:.925,sp:.62})]})]];
N.U36b=[[18,near('n/ktown',{pm:.07,A:[hero('hao_navy',.5,{y:.95})],crowd:[{d:'f',n:8,y:.94,dy:.05,set:US,seed:12}]})]];
N.U37=[[14,G('U37l',{z:1.36,x:0,pm:.090,cy:.98,sun:SHL,A:[hero('hao_olive',.5,{d:'p',y:.88})],crowd:[{d:'p',n:7,y:.872,dy:.03,set:US,seed:9}]})],
 [14,G('n/q15dtla',{z:1.3,x:.02,pm:.075,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.955,pm:.098}),car('silver',.1,8,.875,{pm:.078}),car('black',1.6,8,.815,{pm:.070,dir:-1})],crowd:[{d:'p',n:5,y:.735,dy:.004,set:US,seed:3}]})]];
N.U40=[[8,N.U40[0][1]],[14,N.U40[1][1]],[12,G('n/q16canyon',{z:1.15,x:0,xe:1,pm:.05,v:1.6,cy:.55,life:[{birds:4,x:500,y:180,v:22},{gond:1,w:170,cab:function(u){return -0.0624*u*u+(-0.7900)*u+0.8005;}}]})],
 [12,G('n/q17airmus',{z:1.2,x:0,pm:.122,cy:1,sun:SHR,A:[hero('hao_navy',.5,{d:'p',y:.905})],crowd:[{d:'p',n:4,y:.90,dy:.03,set:US,seed:6}]})]];
N.U42=[[16,G('n/q13pink',{z:1.16,x:0,pm:.122,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.915,sp:.86})],crowd:[{d:'p',n:3,y:.91,dy:.01,set:US,seed:7}]})],[16,G('U42l',{z:1.06,x:0,pm:.196,cy:1,sun:SHR,mask:CM.U42l,A:[hero('hao_olive',.45,{d:'p',y:.885,sp:.70,cs:1})]})]];
N.U43=[[7,N.U43[0][1]],[7,G('n/q18laxsec',{z:1.2,x:.05,pm:.150,cy:1,sun:SHN,amb:[176,176,184],A:[hero('hao_au',.5,{d:'p',y:.855,cs:1})],crowd:[{d:'p',n:9,y:.845,dy:.05,set:NY,seed:4}]})],
 [6,G('n/q19laxgate',{z:1.2,x:.05,pm:.158,cy:1,sun:SHN,amb:[170,150,130],A:[hero('hao_au',.5,{d:'p',y:.88,cs:1})],crowd:[{d:'p',n:8,y:.87,dy:.05,set:NY,seed:7}]})]];
N.J1=[[12,G('J1e',{z:1.12,x:0,pm:.120,cy:1,amb:[190,164,160],A:duo('hao_au','gf_au',.5,{d:'p',y:.868,cs:1}),crowd:[{d:'p',n:6,y:.855,dy:.03,set:WN,seed:1}]})],
 [10,G('n/q20kixbus_far',{near:'n/q20kixbus_near.webp',z:1.1,x:0,xe:1,pm:.02,fm:.078,drive:15,cy:1,A:[{car:'coach',c:.5,v:15.1,y:.905,d:'f',drv:0,lamp:1,tone:'brightness(.60) saturate(.9)'},{car:'white',c:.05,v:16.4,y:.80,pm:.066,d:'f',lamp:1,tone:'brightness(.42)'}]})],N.J1[2],N.J1[3]];
N.J2=[[8,N.J2[0][1]],[20,G('n/q21osknight',{z:1.38,x:0,pm:.088,cy:1,amb:[82,80,100],glow:[[518,1,170,null,625],[1838,1,170,null,625],[1580,.6,220,null,620],[410,.35,110]],A:duo('hao_au','gf_au',.5,{d:'p',y:.858}),crowd:[{d:'p',n:4,y:.853,dy:.006,set:WN,seed:5}]})]];
N.J3=[[10,G('n/osakabg',{z:1.22,x:0,pm:.105,cy:1,amb:[150,126,140],A:duo('hao_au','gf_au',.5,{d:'p',y:.955}),crowd:[{d:'p',n:6,y:.95,dy:.03,set:WN,seed:8}]})]];
N.J5=[[26,G('n/q22hubldg',{z:1.45,x:0,pm:.060,cy:1,sun:SHR,A:[hero('hao_au',.5,{d:'p',y:.945,pm:.082})],crowd:[{d:'p',n:7,y:.935,dy:.02,set:CD,seed:6}]})],N.J5[3]];
N.J8=[[32,G('n/q23expwy_far',{near:'n/q23expwy_near.webp',z:1.08,x:0,xe:1,pm:.02,fm:.125,drive:16,cy:1,A:[{car:'truckbox',c:.5,v:16.03,y:.95,d:'f',oc:{f:'p32',n:4,seq:[[0,4],[1,1.1],[0,1.2],[1,1.3],[0,3],[2,2.4],[3,7],[0,3]],bl:.35},drv:0},{car:'silver',c:-1.2,v:17.1,y:.90,pm:.112,d:'f'}]})]];
N.U45=[[14,G('n/mesa',{z:1.5,x:.12,v:0,pm:.130,cy:.95,sun:SHR,pin:[{f:'p28t',n:6,x:.3886,y:.812,h:1.83,once:1,bl:.16,rk:.004,sx:.18,seq:[[0,2],[1,2],[2,3],[3,1],[4,3.4],[5,1.4],[0,1.2]]},{f:'p27arm',x:.4235,y:.672,h:.26,o:.73,sr:0,vis:[5.9,7.15]}],
 A:[{car:'mazda',c:.60,v:0,y:.80,d:'p',drv:0,oc:{f:'p27',n:6,once:1,bl:.16,rk:.006,seq:[[0,2.2],[1,1.6],[2,1.2],[3,.9],[4,1.4],[1,5.5],[0,1.2]]}},{car:'patrol',c:.165,v:0,y:.795,d:'p',drv:0},{car:'white',c:-3.4,v:13,y:.905,d:'p',pm:.136},{car:'suv',c:-4.6,v:15,y:.985,d:'p',pm:.146,dir:-1}],life:[{flash:[374,385],col:'255,60,50',r:9},{flash:[402,385],col:'90,130,255',r:9,ph:.5}]})]];
/* people who sit or stand still now move */
(function(){var b=N.B1[0][1];b.go='n/B1n.webp';b.pin=[{f:'p29',n:6,x:.2361,y:.907,h:1.78,seq:[[0,1.6],[1,1.8],[2,3],[3,1.4],[4,1.6],[5,2]],bl:.14,sx:.25},{f:'p30b',n:6,x:.2978,y:.919,h:1.25,seq:[[0,.45],[1,.3],[2,.35],[3,.4],[4,.3],[5,.4]],bl:.26,sx:.3,ph:1},{f:'p30a',n:6,x:.5293,y:.929,h:1.75,seq:[[0,.7],[1,.5],[2,.8],[1,.4],[0,.6],[1,.5],[2,.9],[3,.9],[4,1.3],[5,1.6],[3,.7]],bl:.12,sx:.25}];b.life=(b.life||[]).concat([{steam:[525,520],s:20,al:.2}]);
var c=N.B2[1][1];c.go='n/B2n.webp';c.v=.55;c.pin=[{f:'p31x',n:6,x:.2895,y:.815,h:1.70,seq:[[0,1.4],[1,1.5],[2,1.3],[3,1.3],[4,1],[5,8]],once:1,bl:.13,sx:.15}];c.A=[{n:'child',c:.5,y:.8155,d:'p',px:.3465,t0:6.46,ph:.22,bp:1}];var K=1.81,E=function(x,y){return [(140+x*.2)*K,(200+(y-462)*.2)*K];},F=function(x,y){return [(780+x*.2333)*K,(200+(y-1185)*.2333)*K];};
c.life=(c.life||[]).concat([[E(565,735),20,0],[E(712,752),19,2],[F(178,1340),21,1],[F(385,1445),21,3.2],[F(1025,1500),22,.6],[F(1155,1530),21,2.6],[F(1292,1525),22,4.4]].map(function(q){return {bob:[q[0][0],q[0][1],q[1]],ph:q[2],amp:1.2};}));})();
(function(){var g=N.B7[1][1],k=1.81,gi=[.455,.565,.768,.80];g.mask=(g.mask||[]).concat([{y:.80,p:[[690,212],[735,212],[735,185],[1200,165],[1200,303],[690,303]].map(function(v){return [v[0]*k,v[1]*k];})}]);
g.pin=[{f:'p33',n:1,x:.408,y:.812,h:1.78,seq:[[0,9]],rk:.006,sx:.27}];g.crowd[0].n=6;
[['stu_blue',.13],['stu_red',.082],['stu_green',-.07],['stu_blue',-.17],['stu_red',-.27]].forEach(function(v,i){g.A.push({n:v[0],c:.5,px:v[1],y:.872+.006*(i%3),d:'p',ph:i*.23,sp:1+.03*(i%2),go_:gi});});g.A[0].px=.03;g.A[0].sp=.80;g.A[0].go_=gi;g.crowd[0].set=['mo_su','fa_su','stu_green','mo_sp','stu_blue'];})();
/* no place twice, and he is in every one */
N.B13=[[20,{toff:1}]];
N.U7[1][1].x=.065;
N.U23=[[16,N.U23[0][1]]];
N.U28=[N.U28[0],N.U28[1],[10,G('r3/huntington',{z:1.12,x:.01,xe:.40,pm:.112,cy:1,sun:SHR,A:[hero('hao_olive',.5,{d:'p',y:.885})],crowd:[{d:'p',n:6,y:.88,dy:.02,set:US,seed:8}]})],[10,'keep3']];
N.U36b=[[9,G('n/vessel',{z:1.3,x:.02,pm:.088,cy:1,sun:SHR,A:[hero('hao_au',.5,{d:'p',y:.945})],crowd:[{d:'p',n:13,y:.94,dy:.04,set:NY,seed:6}]})],[9,G('n/nylib',{z:1.34,x:.02,pm:.084,cy:1,sun:SHR,life:[{steam:[100,640],s:30,al:.2}],A:[hero('hao_au',.5,{d:'p',y:.955})],crowd:[{d:'p',n:13,y:.95,dy:.03,set:NY,seed:12}]})]];
N.J3=[[10,G('n/kyoto',{z:1.36,x:.06,xe:.95,pm:.088,cy:1,amb:[136,118,124],glow:[[228,.8,150,null,615],[902,.9,150,null,615],[1237,.9,150,null,615],[1643,.9,150,null,615],[610,.4,90]],A:duo('hao_au','gf_au',.5,{d:'p',y:.945}),crowd:[{d:'p',n:6,y:.94,dy:.02,set:WN,seed:8}]})]];
N.J2[1][1].amb=[116,110,126];N.J2[0][1].tone='brightness(.62) saturate(.85)';N.J10[0][1].amb=[134,124,132];
(function(){var d=N.U23[0][1];d.z=1.12;d.x=0;d.A[0].sp=.70;d.A[0].c=.53;d.A[1].sp=.71;d.A[1].c=.45;})();
/* passers-by leave the key moments clear */
(function(){N.B1[0][1].crowd.forEach(function(c,i){c.seed=9+i*7;});var b=N.B2[1][1].crowd[0];b.n=5;b.seed=17;N.U35.forEach(function(q){if(q[1].go==='n/grandc.webp')q[1].crowd[0].seed=2;});})();
/* DMV crowd in place of the painted queue */
N.U3[0][1].crowd=[{d:'p',n:5,y:.795,dy:.008,set:US,seed:3}];
N.J2[0][1].amb=[168,160,178];N.J2[0][1].tone='brightness(.74) saturate(.88)';
/* you two stay readable at night */
N.J2[0][1].amb=[206,196,206];N.J2[1][1].amb=[142,134,146];N.J10[0][1].amb=[156,144,148];
N.J2[0][1].tone='brightness(1.02) saturate(.9)';
/* car outlines traced again: Dongcheng street, campus metro, your old house */
(function(){function M(p,w){return {p:p,win:w,y:.93};}
N.B7[0][1].mask=[
M([[70,508],[97,505],[120,484],[149,469],[187,464],[230,464],[268,469],[297,479],[328,495],[363,502],[372,508],[380,539],[377,560],[358,572],[316,580],[304,594],[254,594],[247,582],[108,584],[78,587],[68,591]],[[[101,509],[120,491],[139,479],[168,472],[189,472],[183,507]],[[197,472],[235,473],[259,482],[274,494],[266,502],[192,506]]]),
M([[389,515],[404,505],[428,499],[461,494],[489,475],[523,460],[556,453],[613,452],[651,454],[687,462],[709,484],[714,501],[716,522],[719,558],[709,563],[682,575],[673,594],[628,594],[620,575],[480,577],[470,594],[428,594],[416,575],[387,565],[385,544]],[[[499,499],[518,476],[537,467],[574,462],[566,495]],[[580,462],[628,464],[651,476],[642,484],[618,491],[573,495]]]),
M([[1200,508],[1243,500],[1271,484],[1305,469],[1343,462],[1390,460],[1438,465],[1471,479],[1505,494],[1531,499],[1536,510],[1542,539],[1540,560],[1490,577],[1481,591],[1440,592],[1431,579],[1262,579],[1252,594],[1200,594],[1180,578],[1165,565],[1162,545],[1168,518]],[[[1274,506],[1298,489],[1314,472],[1338,467],[1367,465],[1364,501]],[[1372,466],[1419,468],[1443,477],[1459,489],[1450,497],[1370,501]]])];
delete N.B7[0][1].mask; // people walk on the curb side of these cars
var B=N.B9[0][1];B.mask=[
M([[100,608],[99,593],[104,585],[114,580],[153,573],[166,565],[179,558],[197,554],[241,553],[257,555],[270,559],[288,567],[306,570],[312,586],[312,602],[280,611],[267,617],[127,617],[114,611]],[[[158,574],[170,565],[184,559],[206,557],[202,573]],[[213,557],[236,557],[254,564],[258,568],[254,572],[211,573]]]),
M([[488,608],[486,595],[492,585],[505,579],[534,574],[550,565],[567,557],[591,554],[619,555],[635,557],[653,564],[679,571],[686,584],[685,600],[656,612],[648,617],[510,617],[502,610]],[[[548,575],[557,567],[570,561],[591,559],[587,574]],[[596,559],[619,559],[632,566],[637,570],[632,573],[593,575]]]),
M([[867,606],[866,592],[874,583],[912,575],[927,566],[945,560],[969,557],[997,557],[1013,560],[1029,567],[1052,573],[1057,590],[1056,604],[1031,612],[1023,618],[893,618],[887,610]],[[[927,578],[938,569],[951,563],[970,560],[967,576]],[[973,560],[997,561],[1010,566],[1017,571],[1010,575],[971,576]]])];
B.A[0].y=.8815;B.crowd[0].y=.874;B.crowd[0].dy=.010;
N.U42.forEach(function(q){if(q[1].go==='U42l.webp')q[1].mask=[M([[1012,541],[1040,523],[1085,507],[1160,495],[1205,492],[1260,466],[1315,438],[1370,425],[1435,420],[1485,422],[1535,432],[1595,453],[1645,475],[1700,485],[1701,518],[1715,536],[1715,596],[1697,618],[1637,626],[1615,649],[1525,649],[1515,646],[1195,646],[1175,649],[1095,649],[1077,645],[1006,642],[1004,570]],[[[1230,498],[1275,468],[1320,446],[1395,432],[1399,493]],[[1415,432],[1475,433],[1525,446],[1562,461],[1555,480],[1410,492]]])];});
})();
N.U43[0][1].crowd.forEach(function(c){if(c.d==='p'){c.y=.846;c.dy=.016;}});N.U43[0][1].A[0].y=.852;
N.J2[0][1].tint='#9a9db4';
N.J1.forEach(function(q){if(q[1].go==='n/q20kixbus_far.webp'){q[1].A[0].lh=.088;q[1].A[0].lt=.112;}});
/* people sized again from the cars, bicycles, suitcases and painted people nearest to them */
(function(){var K={'n/cbd':.092,'n/hutnight':.108,'n/dongcheng':.138,'n/dohday':.110,'n/q08elmonte':.102,'n/q09elback':.125,'n/lastall':.155,'n/midlot':.122,U33e:.138,'n/wintersaijo':.130,'n/saijost':.097};
for(var id in N)N[id].forEach(function(q){var s=q[1],g=s&&s.go&&s.go.replace('.webp','');if(K[g])s.pm=K[g];if(/dealerChinese/.test(g||'')){s.pm=.205;s.fm=.212;}});
N.U7.forEach(function(q){if(q[1].go==='n/lastall.webp'){var d=q[1];d.A.forEach(function(a,i){a.y-=.055;});(d.crowd||[]).forEach(function(c){c.y-=.055;});}});})();
N.B8[0][1].pm=.158;
N.B5[0][1].A.forEach(function(a){if(a.spr==='b5rider')a.pm=.098;});
N.B5.forEach(function(q){if(q[1].go==='n/hutnight.webp')q[1].glow=q[1].glow.map(function(g){return [g[0],g[1],g[2],null,535];});});
/* ---- Fourth cut, notes of Dec 28 evening ---- */
window.J32WIND={'n/B1n.webp':[3.2,0],'n/fuxue.webp':[4.6,6],'n/B2n.webp':[4.4,6],'ditan.webp':[3,6],'n/B3n.webp':[5,0],'n/panhut.webp':[4.2,4],'n/historic.webp':[4.2,5],'n/cbd.webp':[3.4,0],'n/hutnight.webp':[3.6,0],'B5e.webp':[3.4,0],'r3/wangfujing.webp':[4,0],'n/dongcheng.webp':[4.4,6],'n/q01gate.webp':[4.6,6],'n/metrocampus.webp':[3.4,0],'n/subwayaut.webp':[4.4,0],'n/q04litang.webp':[3.2,0],'n/q03bift.webp':[2.8,0],'n/q02line13.webp':[3.2,0]};
(function(){var Y={'n/fuxue':.755,'n/B2n':.765,'ditan':.815,'n/panhut':.615,'n/historic':.71,'r3/wangfujing':.722,'n/dongcheng':.805,'n/q01gate':.722,'n/t3':.735};for(var id in N)N[id].forEach(function(q){var s=q[1],g=s&&s.go&&s.go.replace('.webp','');if(Y[g])s.wy=Y[g];});})();
(function(){for(var id in N)if(/^B/.test(id))N[id].forEach(function(q){((q[1]||{}).A||[]).forEach(function(a){if(a.car==='dgreen')a.car='graphite';});});
/* the bus drives past the red wall */
var D=N.B2.filter(function(q){return /^ditan/.test(q[1].go);})[0][1];D.mask=[];D.A.push({car:'busbj',c:.42,v:3.1,y:.892,d:'p',dir:-1,pm:.100,drv:0});D.A.forEach(function(a){if(a.car==='graphite'){a.c=-.25;a.v=5.2;}});
/* kite: line length, angle, size */
N.B3[0][1].kite=[.60,58,.056];
/* Litang Road: sizes from the lamp posts and the painted lanes. Six lanes, wheels inside each lane, a car length of air here and there, stop and go that runs back through each queue */
var L=N.B10.filter(function(q){return /litang/.test(q[1].go);})[0][1],hero=L.A.filter(function(a){return a.car==='corolla';})[0];L.z=1.62;L.pm=.090;L.x=.02;
 var M={silver:4.6,white:4.9,black:5.05,suv:4.7,van:4.8,taxi2:4.7,graphite:4.8},LN=[[.737,.060],[.784,.0655],[.822,.070],[.874,.0765],[.930,.083],[.985,.0895]];
 hero.y=LN[5][0];hero.pm=LN[5][1];hero.v=.36;hero.lag=0;hero.c=.5;var A=[hero];
 function lane(n,v,dir,x0,set,lag,seed){var x=x0,y=LN[n][0],pm=LN[n][1];set.forEach(function(q,i){if(typeof q==='number'){x+=q*pm*1.62*704/1600;return;}var len=M[q]*pm*1.62*704/1600;A.push({car:q,c:x+len/2,v:v,y:y,pm:pm,d:'p',dir:dir,lag:lag+(dir>0?-1:1)*i*.5,dk:.9});x+=len+(2.2+1.6*((i*5+seed)%4)/3)*pm*1.62*704/1600;});}
 lane(5,.36,1,-.60,['silver','black'],1.1,1);lane(5,.36,1,.775,['graphite','white'],-.6,2);
 lane(4,.42,1,-.34,['taxi2','white',7.5,'graphite','white',2,'black'],2.4,3);
 lane(3,.30,1,-.28,['white',6,'black',3,'taxi2','silver',7,'graphite'],1.5,5);
 lane(2,.40,-1,-.14,['white','black',6,'silver','taxi2',5,'black','white'],.4,7);
 lane(1,.52,-1,-.20,['silver',7,'white','graphite',6,'suv','taxi2',5,'black'],1.2,4);
 lane(0,.46,-1,-.24,['black','taxi2',5,'white','silver',4,'black','suv','taxi2','white'],.9,2);
 L.A=A;
/* leaves that come down, in the season of each street */
function leaf(id,go,l){N[id].forEach(function(q){var s=q[1];if(s&&s.go&&s.go.indexOf(go)===0)s.life=(s.life||[]).concat(l);});}
var GIN=['#e8b92e','#d99f1e','#f2cf57','#c98a1a'],PLA=['#b98237','#9a6428','#cfa04a','#7d5a2c'],GRN=['#7fa044','#a3b455','#c2b04e'];
leaf('B1','n/B1n',[{leaves:9,box:[0,120,2172,650],T:9,s:4,wind:120,cols:['#f0e6da','#e9d9cf','#dfe3b6']}]);
leaf('B2','n/fuxue',[{leaves:7,box:[0,130,2048,512],T:8,s:5,wind:90,cols:GRN}]);leaf('B2','n/B2n',[{leaves:8,box:[0,150,2172,590],T:8,s:5,wind:80,cols:GRN}]);
leaf('B6','r3/wangfujing',[{leaves:16,box:[0,260,2172,650],T:8,s:5,wind:80,cols:GIN}]);leaf('B6','bg_dongdan',[{leaves:16,box:[0,120,2048,600],T:8,s:6,wind:90,cols:PLA}]);
leaf('B4','n/historic',[{leaves:16,box:[0,150,2048,560],T:7.5,s:5,wind:80,cols:GIN}]);leaf('B7','n/dongcheng',[{leaves:12,box:[0,120,2048,575],T:8,s:5,wind:70,cols:GRN.concat(GIN)}]);
leaf('B8','n/q02line13',[{leaves:8,box:[0,200,2048,560],T:7,s:3.4,wind:60,cols:GIN}]);leaf('B9','n/q03bift',[{leaves:14,box:[0,120,2172,640],T:8.5,s:5,wind:70,cols:PLA}]);
leaf('B11','n/subwayaut',[{leaves:20,box:[0,140,2048,600],T:8,s:5,wind:90,cols:GIN}]);
})();
(function(){var B=N.B1[0][1];B.pin.forEach(function(p){if(p.f==='p29'){p.mv={f:'seller',n:240,c:16};p.pad=.045;}});})();
(function(){var B=N.B1[0][1];B.life=B.life.filter(function(e){return !e.steam;}).concat([{steam:[507,612],s:13,al:.15,sd:2},{steam:[536,622],s:9,al:.10,sd:5}]);})();
(function(){var Y={'U33e':.79,'n/q11ltokyo':.845,'n/psmid':.835,'n/vessel':.872,'n/nylib':.885,'n/wintersaijo':.83,'bg_pasadena.png':.858,'n/saijost':.785,'U6':.755,'n/q09elback':.79};for(var id in N)N[id].forEach(function(q){var s=q[1],g=s&&s.go&&s.go.replace('.webp','');if(Y[g])s.wy=Y[g];});})();
/* ---- US first half, notes of Dec 28 evening ---- */
function SIZE(s,f){var near=(s.A||[]).concat(s.crowd||[]).some(function(a){return !a.car&&!a.spr&&a.d!=='p';});if(near)s.fm*=f;else s.pm*=f;(s.A||[]).forEach(function(a){if(a.pm&&!a.car&&!a.spr)a.pm*=f;});}
(function(){function look(go){for(var id in N)for(var i=0;i<N[id].length;i++){var s=N[id][i][1];if(s&&s.go===go)return s;}return null;}
/* family members are never strangers in a crowd */
for(var id in N)N[id].forEach(function(q){((q[1]||{}).crowd||[]).forEach(function(c){var k=c.set.filter(function(n){return !/^(fa|mo|gf|hao)_/.test(n);});if(k.length>2)c.set=k;});});
/* Ralphs: cars stand in front of the pavement, the door opens for whoever comes near */
var U=look('U2l.webp');U.mask=(U.mask||[]).concat([{y:.829,p:[[0,492],[95,492],[128,500],[160,524],[225,532],[246,548],[252,572],[236,584],[172,588],[158,598],[125,598],[108,588],[0,588]]},{y:.829,p:[[1955,560],[1960,536],[2060,520],[2100,498],[2172,494],[2172,590],[2085,590],[2072,598],[2036,598],[2022,586],[1960,580]]}]);
U.life=(U.life||[]).concat([{door:[[1500,428,1567,558,45],[1655,428,1726,558,-45]],at:1611,clip:[1500,1728],near:120,ramp:130}]);
/* Santa Monica: the shoes of whoever walks behind the car show under the bumper, not next to it */
var V=look('U6.webp');V.mask[0].p=V.mask[0].p.map(function(p){return p;}).filter(function(p){return !(p[0]===1213&&p[1]===635);}).reduce(function(o,p){o.push(p);if(p[0]===1214&&p[1]===592)o.push([1236,597],[1284,603],[1290,622],[1312,636]);return o;},[]);
/* San Francisco: the cable car stands in front of the far pavement */
var S=look('n/sf.webp');S.mask.push({y:.87,p:[[1576,452],[1580,428],[1600,414],[1668,402],[1672,380],[2048,378],[2048,625],[1625,625],[1590,612],[1576,600]]});
/* Las Vegas: your parents walk with you */
var G=look('n/vegasclear.webp'),h=G.A.filter(function(a){return a.n==='hao_olive';})[0];[['fa_su',-.085,.97,.35],['mo_su',-.135,.97,.7]].forEach(function(e){var b={};for(var k in h)b[k]=h[k];b.n=e[0];b.c=h.c+e[1];b.y=h.y-.004;b.ph=e[3];b.sp=(h.sp||1)*1.04;G.A.push(b);});
/* the lake at night: faster, moon, water that glitters, posts at the roadside, lamps that light the road */
N.U11.forEach(function(q){var s=q[1];if(s.go!=='U11e.webp')return;s.drive=17;s.A.forEach(function(a){if(a.car){a.v=17.1;a.beam=1.7;}});s.life=[{stars:220,box:[0,150,2172,330]},{moon:[1180,235,9]},{water:[0,497,2172,540],n:420,moon:1180},{posts:[1.35,.815,.052,.62]}];});
V.life=(V.life||[]).concat([{table:'table6',n:192,at:[496,412],bw:304,bh:122}]);
var M_=look('n/malibu.webp');M_.life=(M_.life||[]).concat([{v:.021,flock:[[.30,.30,.036],[.245,.335,.033],[.36,.325,.034],[.19,.375,.030],[.42,.355,.031]]}]);
})();

/* ---- US second half, notes of Dec 28, 19:35 ---- */
(function(){function look(go){for(var id in N)for(var i=0;i<N[id].length;i++){var s=N[id][i][1];if(s&&s.go===go)return s;}return null;}
/* people on the near pavement, sized from doors, benches and cars in each picture */
var SZ={'n/arcbg.webp':1.42,'r3/waikiki.webp':1.45,'r3/park.webp':1.30,'r3/lajolla.webp':1.22,'U37l.webp':1.12,'r3/philly.webp':1.28,'n/sf.webp':1.25,'n/arcdusk.webp':1.12};
for(var g in SZ){var s=look(g);if(s)SIZE(s,SZ[g]);}
look('n/arcbg.webp').A.forEach(function(a){if(a.car==='white')a.pm*=1.22;if(a.car==='green'){a.pm*=1.06;a.car='graphite';}});
look('r3/philly.webp').mask[3].p=[[920.6, 574.0], [920.6, 619.0], [926.8, 623.0], [926.8, 634.0], [944.1, 634.0], [946.5, 642.0], [1108.0, 642.0], [1115.4, 641.0], [1125.3, 634.0], [1151.2, 634.0], [1151.2, 622.0], [1154.9, 618.0], [1156.1, 599.0], [1151.2, 597.0], [1151.2, 587.0], [1143.8, 586.0], [1142.6, 578.0], [1138.9, 572.0], [1129.0, 564.0], [1127.8, 557.0], [1108.0, 556.0], [1094.5, 551.0], [1069.8, 547.0], [1068.6, 545.0], [1063.7, 544.0], [977.3, 544.0], [974.9, 546.0], [946.5, 546.0], [945.3, 557.0], [931.7, 568.0], [928.0, 568.0]];
/* air and water */
[['r3/hollywood',3.6],['n/arcbg',3.8],['n/arcdusk',3.6],['r3/pasadena',3.8],['r3/huntington',3.6],['r3/hnl',4],['r3/waikiki',4],['r3/museum',4],['r3/park',4],['n/vessel',3.4],['n/nylib',3.6],['U37l',3.4],['n/q15dtla',4],['r3/reagan',3.4],['n/psmid',3.4],['n/q17airmus',3.4],['n/q13pink',3.6],['U42l',3.4],['r3/philly',3.8],['U3e',3.4],['n/q08elmonte',3.4],['n/templecity',3.6],['n/usc',3.6],['n/dohday',3.6],['U6',4],['n/vegasclear',3.8],['n/wilshire',3.6],['U29l',3.6],['r3/lajolla',3]].forEach(function(q){J32WIND[q[0]+'.webp']=[q[1],0];});
J32WIND['bg_pasadena.png']=[3.8,0];J32WIND['bg_honolulu.png']=[4,0];
function addL(g,L){var s=look(g);if(!s){return;}s.life=L.concat(s.life||[]);}
addL('bg_honolulu.png',[{sea:'bg_honolulu',y:[469,584],amp:1.1,n:260}]);addL('r3/lajolla.webp',[{sea:'r3_lajolla',y:[270,543],amp:1.2,n:380},{v:.034,flock:[[.36,.115,.062],[.29,.150,.056],[.43,.165,.052]]}]);
addL('r3/waikiki.webp',[{sea:'r3_waikiki',y:[383,560],n:200}]);addL('r3/hnl.webp',[{sea:'r3_hnl',y:[418,509],n:160}]);addL('U6.webp',[{sea:'U6',y:[424,463],amp:.7,n:160}]);addL('n/malibu.webp',[{sea:'n_malibu',y:[279,318],amp:.7,n:260}]);addL('n/pier2.webp',[{sea:'n_pier2',y:[470,612],amp:.8,n:260,col:'255,214,170'}]);
addL('n/seto.webp',[{sea:'n_seto',y:[325,560],amp:1.1,n:420,col:'255,226,190',sun:1752,gl:.5},{boat:'ferry',at:[712,290],v:7,wl:67},{v:.022,flock:[[.30,.22,.020],[.27,.245,.018],[.34,.235,.019]]}]);
addL('r3/pasadena.webp',[{spray:[1623,560,26,120],n:260,al:.5}]);addL('r3/museum.webp',[{spray:[74,470,30,92],n:200,al:.5},{spray:[768,470,30,92],n:200,al:.5}]);addL('n/dohday.webp',[{spray:[1086,612,44,58],n:260,al:.45}]);
/* dtla: only he is on the near pavement, the others are across the road */
(function(d){d.A[0].pm*=1.5;d.A[1].pm*=1.18;d.A[2].pm*=1.05;})(look('n/q15dtla.webp'));
/* Japan: trees move too */
[['n/kyoto.webp',3.4],['n/q22hubldg.webp',3.4],['ricefields.webp',3],['n/saijost.webp',3.2],['n/kurashiki.webp',4.4],['n/okayama.webp',3.6],['r3/hijiyama.webp',3.8],['n/r100.webp',3.6],['n/hucherry.webp',3.6],['bg_campus.png',3.4],['n/kura.webp',3.4],['n/seto.webp',3.2]].forEach(function(q){J32WIND[q[0]]=[q[1],0];});
/* Japan sizes, measured from bicycles (1.05 m), drink machines (1.83 m), vans, benches and doors */
var SJ={'hankyu.webp':1.15,'osaka.webp':1.5,'J2.webp':1.25,'n/q21osknight.webp':1.36,'n/kyoto.webp':1.45,'n/q22hubldg.webp':1.6,'r3/matsu3.webp':1.35,'r3/yalu.webp':1.3,'n/saijost.webp':1.17,'n/kurashiki.webp':1.4,'n/okayama.webp':1.5,'n/midsaijo.webp':1.35,'r3/hijiyama.webp':1.2,'n/r100.webp':1.45,'n/hucherry.webp':1.3,'bg_campus.png':1.15,'n/kura.webp':1.4,'U6.webp':1.09};
for(var g in SJ){var s=look(g);if(!s){console.log('no look',g);continue;}if(g==='n/q22hubldg.webp'){s.pm*=1.6;s.A.forEach(function(a){if(a.pm&&!a.car)a.pm*=1.25;});}else SIZE(s,SJ[g]);}
look('n/okayama.webp').A.forEach(function(a){if(a.car&&a.pm)a.pm*=1.22;});
/* Inland Sea: the sun is low on the right, behind them, so shadows are long and fall to the lower left like those of the lanterns */
look('n/seto.webp').sunf=[-1.75,.42,.40];
/* US sizes, second pass: doors 2.1 m, sedans 1.45 m, hydrant 0.75 m, railings 1.1 m */
var SU={'n/q08elmonte.webp':1.25,'n/q09elback.webp':1.2,'n/templecity.webp':1.4,'n/usc.webp':1.3,'n/q07laxhall.webp':1.25,'n/dealer4.webp':1.25,'n/ktstreet.webp':1.3,'n/wiltnight.webp':1.3,'n/wilshire.webp':1.15,'r3/hollywood.webp':1.25,'n/pier2.webp':1.2,'n/arcdusk.webp':1.3,'bg_pepperdine.png':1.4,'r3/hnl.webp':1.25,'n/q11ltokyo.webp':1.2,'n/subwayny.webp':1.3,'n/nylib.webp':1.2,'n/q17airmus.webp':1.4,'n/q13pink.webp':1.55,'n/hutnight.webp':1.3,'bg_dongdan.png':1.3,'n/q02line13.webp':1.22,'n/q03bift.webp':1.35,'n/cbd.webp':1.25,'n/q18laxsec.webp':1.2,'n/q19laxgate.webp':1.2};
for(var g in SU){var s=look(g);if(!s){console.log('no look',g);continue;}SIZE(s,SU[g]);}
})();
/* ---- Fifth cut: the new pictures of Dec 28 ---- */
(function(){
window.J32Free=window.J32Free||{};function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function secs(id,re,n){N[id][idx(id,re)][0]=n;free(id);}
function drop(id,re){var i=idx(id,re),q=N[id].splice(i,1);free(id);return q[0];}
function put(id,re,q,after){var i=idx(id,re);N[id].splice(i+(after?1:0),0,q);free(id);}
function P_(n,o){o.go='p/'+n+'.webp';return o;}
function wind(o){for(var k in o)J32WIND['p/'+k+'.webp']=o[k];}
wind({61:[4.2,6],62:[4.0,0],63:[2.6,0],75:[4.2,0],92:[3.4,0],93:[3.8,0],94:[3.2,0],98:[4.2,0],101:[4.6,0],106:[3.6,0],112:[3.2,0]});
function teen(s,to){(s.A||[]).forEach(function(a){if(a.n==='hoodie'){a.n=to;delete a.h;}});}
var TOWN=['navy_grey','gfs_green','hoodie_grey','olive_blue','gfs_rose','navy_brown'],STU=['stu_blue','stu_red','stu_green'];
/* BEIJING. The kite is shorter, and the three school pictures follow childhood */
secs('B3',/B3n/,16);
teen(lk('B4',/panhut/),'hao_14');teen(lk('B4',/historic/),'hao_14');
var g61=[[1222,300],[1300,280],[1300,195],[1440,195],[1440,290],[2161,290],[2161,572],[1790,572],[1610,566],[1222,565]];
N.B4.push([11,P_(61,{z:1.06,x:0,pm:.165,cy:1,sun:[-.7,.25,.42],wy:.77,wo:[800,1300],A:[
 {n:'hao_14',px:.13,y:.835,d:'p',go_:[.44,.585,.70,.76]},{n:'stu_blue',px:.185,y:.828,d:'p',ph:.4,h:1.6,go_:[.44,.585,.70,.76]},{n:'stu_red',px:.03,y:.845,d:'p',ph:.7,h:1.55,sp:1.02,go_:[.44,.585,.70,.76]},{n:'stu_green',px:.27,y:.832,d:'p',ph:.1,h:1.58,go_:[.44,.585,.70,.76]},
 {spr:'b1rider',c:.2,v:2.3,y:.95,pm:.178,d:'p'},{car:'silver',c:1.5,v:5.2,y:.99,pm:.185,d:'p',dir:1}],
 crowd:[{d:'p',n:6,y:.84,dy:.02,set:['mo_sp','stu_blue','fa_sp','stu_red','stu_green','gfs_green'],seed:4}],mask:[{y:.775,p:g61}],
 life:[{leaves:14,box:[0,160,2160,610],T:8,s:6,wind:80,cols:['#e8b92e','#d99f1e','#f2cf57','#a3b455']},{birds:5,x:900,y:70,v:26}]})]);
N.B4.push([8,P_(62,{z:1,x:0,pm:.20,cy:1,sun:[-.7,.2,.36],A:[
 {n:'hao_14',c:.5,y:.90,d:'p',sp:1.05},{n:'stu_blue',c:.36,y:.885,d:'p',ph:.5,h:1.6,sp:1.0},{n:'stu_green',c:.70,y:.93,d:'p',ph:.2,h:1.6,sp:1.08}],
 crowd:[{d:'p',n:7,y:.80,dy:.035,pm:.098,set:STU,seed:3},{d:'p',n:4,y:.90,dy:.05,set:STU,seed:8}],life:[{birds:6,x:300,y:60,v:30}]})]);
N.B4.push([11,P_(63,{z:1.06,x:0,pm:.175,cy:1,sun:[.7,.25,.40],wy:.815,wo:[790,1290],A:[
 {n:'hao_17',px:.10,y:.885,d:'p',go_:[.38,.535,.715,.62]},{n:'stu_red',px:.16,y:.875,d:'p',ph:.4,h:1.7,go_:[.38,.535,.715,.62]},{n:'stu_blue',px:-.01,y:.90,d:'p',ph:.7,h:1.68,go_:[.38,.535,.715,.62]},{n:'stu_green',px:.24,y:.88,d:'p',ph:.15,h:1.66,go_:[.38,.535,.715,.62]}],
 crowd:[{d:'p',n:7,y:.915,dy:.05,set:['stu_blue','gfs_green','stu_red','stu_green','mo_sp','navy_grey'],seed:6}],mask:[{y:.81,p:[[1290,555],[1290,385],[1430,300],[1670,300],[1670,460],[2172,460],[2172,590],[1290,590]]}],
 life:[{birds:5,x:760,y:90,v:-24}]})]);free('B4');
/* the evenings: fewer, him at 17 */
secs('B5',/hutnight/,11);['hutnight'].forEach(function(k){teen(lk('B5',new RegExp(k)),'hao_17');});
drop('B6',/dongdan/);teen(lk('B6',/wangfujing/),'hao_17');
teen(lk('B7',/dongcheng/),'hao_17');teen(lk('B7',/q01gate/),'hao_17');lk('B7',/q01gate/).wo=[940,1255];
/* the boy holds the line in his hand */
var kt=lk('B3',/B3n/);kt.A[0]={act:[[0,'kitekid']],px:.42,y:.80,d:'p',dir:-1,mv:[[0,0],[16,1.6]]};kt.A[1].c=.62;kt.A[2].c=.66;kt.kite=[.60,56,.056];kt.v=.35;
/* his father washes the car in the hutong */
var dc=lk('B7',/dongcheng/);dc.A=dc.A.filter(function(a){return a.n!=='fa_su';});dc.A.push({act:[[0,'dadwash']],px:.534,y:.866,d:'p'});dc.A[0].y=.90;
/* Line 13: he waits, the doors open, he steps in, the doors close and the train leaves about two and a half seconds later */
var l13=lk('B8',/line13/);secs('B8',/line13/,14);l13.v=0;l13.x=.10;l13.train={f:'line13',y:.8,m:59.172,h:.4,stop:4.4,at:.66,door:46.98,open:4.9,shut:9.0,go:11.6,acc:1.15};
var BM=[[0,0],[6.6,.12],[7.5,.90],[8.1,1.0]];l13.A=[{n:'hao_olive',at:[3.6,.60],y:.86,d:'p',end:3.6},{n:'navy_brown',at:[3.6,.603],y:.965,pm:.255,d:'p',dir:-1,keep:1,ph:.2},{act:[[3.6,'board_wait'],[6.2,'board_step']],px:.60,y:.86,d:'p',end:7.35,cut:1,fade:.001,mv:BM,yv:[[0,.86],[6.6,.86],[7.35,.781]],pv:[[0,.19276],[6.45,.19276],[7.35,.153]]}];
l13.train.pax={act:[[6.2,'board_step'],[7.72,'board_wait']],from:7.35,end:99,mv:BM.map(function(e){return [e[0],e[1]-1.20];}),sh:0,tint:'rgb(236,226,214)'};
/* suitcase in hand at the airport */
['t3','checkin'].forEach(function(k){var q=lk('B12',new RegExp(k));q.A.forEach(function(a){if(/^hao_/.test(a.n)){a.n='hao_case';delete a.cs;}});});
/* Litang Road: his father in the front passenger seat, he drives */
secs('B10',/litang/,34);lk('B10',/litang/).A.forEach(function(a){if(a.car==='corolla'){delete a.oc;delete a.drv;a.who=[['car_dad',-.02,0,.98]];a.dk=.8;}});
})();

/* US, first half */
(function(){
function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function secs(id,re,n){N[id][idx(id,re)][0]=n;free(id);}
function P_(n,o){o.go='p/'+n+'.webp';return o;}
N.U1.unshift([9,{fly:71}]);
lk('U1',/laxout/).A[0].n='hao_case';delete lk('U1',/laxout/).A[0].cs;
var fi=idx('U1',/fwynight/);N.U1[fi]=[9,P_(72,{near:'p/fwy.webp',nf:1,z:1,x:.10,xe:.95,up:.155,pm:.012,fm:.105,drive:17,cy:1,nl:[[.128,.05],[.503,.05],[.893,.05]],amb:[112,98,96],
 A:[{car:'taxius',c:.50,v:17.12,y:.984,pm:.114,d:'f',lamp:1,tone:'brightness(.66) sepia(.12)'},{car:'suv',c:.05,v:18.4,y:.926,pm:.108,d:'f',lamp:1,tone:'brightness(.55)'},{car:'black',c:1.1,v:16.2,y:.926,pm:.108,d:'f',lamp:1,tone:'brightness(.7)'},{car:'white',c:1.9,v:17,y:.866,pm:.102,d:'f',dir:-1,lamp:1,tone:'brightness(.5)'},{car:'graphite',c:-1.2,v:17.6,y:.813,pm:.098,d:'f',dir:-1,lamp:1,tone:'brightness(.6)'}]})];free('U1');
/* paid for by: the muddy tracks and the neon street go, the night lake is shorter */
N.U12.splice(idx('U12',/U12n/),1);N.U19.splice(idx('U19',/koreatown/),1);secs('U11',/U11e/,13);free('U12','U19');
/* LAX: his parents come out with their cases, he meets them at the curb, a shuttle passes, they drive off */
var hall=lk('U7',/laxhall/);secs('U7',/laxhall/,7);hall.A=[{n:'hao_fa',c:.52,y:.845,d:'p',sp:.92},{n:'hao_mo',c:.40,y:.838,d:'p',sp:.94,ph:.4}];
N.U7.splice(idx('U7',/laxhall/)+1,0,[17,P_(75,{z:1.16,x:0,cam:[[0,.09],[11.5,.13],[17,.335]],pm:.120,cy:1,sun:[-.7,.22,.40],wy:.775,A:[
 {n:'hao_fa',at:[3.7,.342],y:.850,d:'p',end:3.65,sp:.95},{n:'hao_mo',at:[3.7,.3635],y:.847,d:'p',end:3.65,ph:.4,sp:.98},{n:'hao_su',at:[3.7,.386],y:.850,d:'p',dir:-1,end:3.65},
 {act:[[3.65,'lax_meet']],px:.330,y:.850,d:'p',end:10.95,cut:1,fade:.001},
 {car:'hl',sw:[[0,'hl_o'],[10.9,'hl']],px:.545,y:.905,pm:.140,d:'p',mv:[[0,0],[12.2,0],[14,2.6],[17,17]],who:[['px_mum',-.95,.05,1,10.9],['car_dad',-.12,0,1,10.9]]},
 {car:'suv',c:0,at:[4.6,.5],v:8.5,y:.975,pm:.155,d:'p'},{car:'coach',at:[10.9,.47],v:9,y:.985,pm:.158,d:'p'},{car:'taxius',at:[8.0,.5],v:8.2,y:.975,pm:.155,d:'p'},{car:'white',at:[1.2,.5],v:8.8,y:.975,pm:.155,d:'p'}],
 crowd:[{d:'p',n:7,y:.815,dy:.035,pm:.112,set:['hoodie_red','gfs_green','olive_tan','navy_grey','gfs_rose','olive_blue','gfs'],seed:5}],life:[{birds:4,x:500,y:60,v:28}]})]);
/* the Accord: the dealer shakes hands and gives him the key */
var dl=lk('U7',/dealer4/);delete dl.v;dl.cam=[[0,.065],[5.2,.165],[17,.235]];dl.A=[{n:'hao_olive',at:[4.6,.40],y:.80,d:'p',end:4.6},{act:[[4.55,'key_him']],px:.40,y:.80,d:'p',fade:.1},
 {act:[[0,'key_man',1e-6],[4.6,'key_man']],px:.4446,y:.80,d:'p'},{n:'fa_su',at:[4.6,.355],y:.755,d:'p',pm:.114,sp:.55},{n:'mo_su',at:[4.6,.325],y:.758,d:'p',pm:.115,sp:.57,ph:.4},
 {car:'accord_d',tone:'saturate(.28) brightness(1.02)',px:.555,y:.772,pm:.120,d:'p',v:0,who:0},{car:'van',px:.80,y:.735,pm:.104,d:'p',dir:-1,v:0,who:0}];
/* his own cars with him at the wheel */
[['U10b',/U10be/,'accord_d',.9],['U11',/U11e/,'accord_n',.62],['U12',/mojave/,'accord_d',.95],['U13',/U13e/,'accord_d',.9],['U13',/joshua/,'accord_d',.9]].forEach(function(e){lk(e[0],e[1]).A.forEach(function(a){if(a.car==='honda'){a.car=e[2];a.who=[['drv_olive',0,0,1]];a.dk=e[3];a.tone=e[2]==='accord_n'?'brightness(.9)':/mojave/.test(String(e[1]))?'saturate(.25) brightness(1.03)':'saturate(.6)';}});});
lk('U18',/malibu/).A.forEach(function(a){if(a.car==='bmw'){a.car='bmw_d';a.who=[['drv_navy',0,0,1]];a.dk=.92;}});
/* San Francisco: the cable car runs on its track with people in it */
var sf=lk('U10',/sf\.webp/);sf.x=0;sf.xe=.765;sf.fit=0;delete sf.v;sf.A.push({car:'cc_a',c:.42,v:2.6,y:.905,pm:.112,d:'p',who:0});
/* the breakdown and the tow, one shot */
secs('U21',/freeway/,26);var fw=lk('U21',/freeway/),HZ={bmw_b:[[22,150,60],[985,176,55]],bmw_d:[[22,115,60],[985,140,55]],tow_l:[[905,12,70]],tow_t:[[1095,14,70]]};delete fw.drive;
fw.z=1.25;fw.x=0;fw.cy=.95;fw.pm=.10;fw.cam=[[0,0],[20.5,.03],[26,.385]];fw.sun=fw.sun||[-.7,.2,.36];fw.A=[
 {car:'bmw_b',sw:[[0,'bmw_b'],[12.75,'bmw_d']],px:.165,y:.845,pm:.10,d:'p',who:0,hz:HZ,mv:[[0,0],[14.2,0],[15.2,.5],[18.8,4.4],[19.5,4.55]],ramp:[4.7,.268,-.05],end:20.55},
 {act:[[0,'key_him',1e-6]],px:.492,y:.824,d:'p',pm:.098,end:12.2,cut:1},
 {car:'tow_l',sw:[[0,'tow_l'],[12.75,'tow_t'],[20.55,'tow_l']],px:.4217,y:.846,yv:[[0,.92],[8.6,.92],[11.2,.846],[21.6,.846],[24.4,.92],[26,.92]],pm:.10,d:'p',mv:[[0,-95],[7.4,-17],[9.2,-3.6],[11.2,0],[21.4,0],[23.2,2.4],[26,15.5]],hz:HZ,who:[['drv5',.22,0,1],['px_him',-.02,.05,1,12.2]],load:{car:'bmw_w',x:150,y:214,t0:20.55}},
 {car:'coach',at:[12.75,.41],v:17,y:.985,pm:.128,d:'p'},{car:'coach',at:[20.55,.41],v:17,y:.985,pm:.128,d:'p',tone:'hue-rotate(150deg) brightness(.95)'},
 {car:'suv',at:[1.4,.3],v:21,y:.965,pm:.112,d:'p'},{car:'silver',at:[3.6,.3],v:22,y:.965,pm:.112,d:'p'},{car:'black',at:[5.2,.3],v:20,y:.965,pm:.112,d:'p'},{car:'taxius',at:[14.6,.3],v:21,y:.965,pm:.112,d:'p'},{car:'white',at:[16.8,.3],v:22,y:.965,pm:.112,d:'p'},{car:'graphite',at:[18.5,.3],v:20,y:.965,pm:.112,d:'p'},{car:'suv',at:[24.6,.45],v:23,y:.975,pm:.112,d:'p'}];
lk('U23',/dealerChinese/).A.forEach(function(a){if(a.car==='mazda'){a.car='mz_r';a.who=[['drv_navy',0,0,1]];}});
})();
/* US, second half */
(function(){
function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function secs(id,re,n){N[id][idx(id,re)][0]=n;free(id);}
function P_(n,o){o.go='p/'+n+'.webp';return o;}
var US_=['hoodie_red','gfs_green','olive_tan','navy_grey','gfs_rose','hoodie_green','olive_blue','gfs'],SUN=[-.7,.25,.42];
/* the Huntington: rose garden, then the Chinese garden */
var h=idx('U28',/huntington/);N.U28.splice(h,2,
 [10,P_(92,{z:1.1,x:0,pm:.165,cy:1,sun:SUN,A:[{n:'hao_olive',c:.5,y:.875,d:'p'}],crowd:[{d:'p',n:7,y:.865,dy:.07,set:US_,seed:3}],life:[{spray:[1656,352,26,30],n:90},{birds:5,x:700,y:90,v:26},{leaves:6,box:[300,250,1900,600],s:3.4,cols:['#f0b6b8','#f6d7cf','#e79aa2'],wind:70}]})],
 [10,P_(93,{z:1.1,x:0,pm:.150,cy:1,sun:SUN,A:[{n:'hao_olive',c:.5,y:.945,d:'p'}],crowd:[{d:'p',n:6,y:.935,dy:.03,set:US_,seed:9}],life:[{sea:'p_93',y:[466,531],amp:1.0,n:150},{birds:4,x:1100,y:70,v:-24}]})]);free('U28');
/* Pepperdine: studying outside, then the graduation above the sea in Malibu */
var bp=lk('U29',/pepperdine/);N.U29=[[18,bp],[18,P_(94,{z:1.08,x:0,cam:[[0,0],[5,.015],[18,.125]],pm:.235,cy:1,sun:[-.6,.2,.34],
 A:[{act:[[0,'robe_walk']],px:.012,y:.583,pm:.150,d:'p',mv:[[0,-.74],[3.35,2.86]],end:3.35,cut:1,fade:0},{act:[[3.35,'hood']],px:.1635,y:.583,pm:.150,d:'p',fade:.001},
  {act:[[0,'g_prof']],px:.262,y:.575,pm:.147,d:'p'},{act:[[0,'g_photo']],px:.335,y:.80,pm:.215,d:'p'},{act:[[0,'g_pals']],px:.425,y:.79,pm:.212,d:'p',dir:-1},{act:[[0,'g_mum']],px:.52,y:.81,pm:.218,d:'p'},{act:[[0,'g_girl']],px:.55,y:.82,pm:.22,d:'p'},{act:[[0,'g_hug']],px:.63,y:.78,pm:.208,d:'p'},{act:[[0,'g_cap']],px:.72,y:.80,pm:.214,d:'p'},{act:[[0,'g_grad']],px:.80,y:.785,pm:.21,d:'p',dir:-1},{act:[[0,'g_usher']],px:.875,y:.80,pm:.214,d:'p',dir:-1}],
 mask:[{y:.60,p:[[362,392],[400,385],[470,378],[560,372],[600,365],[615,372],[615,440],[362,440]]}],
 life:[{sea:'p_94',y:[271,361],amp:.7,n:180},{birds:5,x:700,y:80,v:26}]})]];free('U29');
bp.A=[{act:[[0,'study']],px:.385,y:.99,pm:.162,d:'p'},{n:'gfs_green',c:.2,y:.945,d:'p',sp:.95},{n:'olive_blue',c:.95,y:.94,d:'p',dir:-1}];bp.v=.18;bp.x=.09;bp.life=(bp.life||[]).concat([{birds:5,x:900,y:60,v:26}]);
/* Honolulu: he picks her up at the curb in the green Mustang; then Diamond Head */
N.U30=[[18,P_(98,{z:1.14,x:0,cam:[[0,.10],[13,.15],[18,.33]],pm:.122,cy:1,sun:SUN,wy:.70,A:[
 {act:[[0,'hnl_wait']],px:.372,y:.780,d:'p',end:2.95,cut:1},{n:'hao_su',at:[3.0,.4101],y:.780,d:'p',dir:-1,end:2.95},{act:[[2.95,'hnl_meet']],px:.372,y:.780,d:'p',end:13.55,cut:1,fade:.001},
 {car:'mus',sw:[[0,'mus_o'],[13.5,'mus']],px:.565,y:.880,pm:.148,d:'p',mv:[[0,0],[14.2,0],[15.6,2.4],[18,14]],who:[['car_him',.05,0,1,13.5],['px_gfs',.12,.08,1,13.5]]},
 {car:'coach',at:[13.5,.50],v:9,y:.985,pm:.165,d:'p'},{car:'suv',at:[1.5,.4],v:8,y:.965,pm:.158,d:'p'},{car:'taxius',at:[6,.4],v:8.5,y:.965,pm:.158,d:'p'},{car:'silver',at:[9.5,.4],v:8,y:.965,pm:.158,d:'p'}],
 crowd:[{d:'p',n:6,y:.755,dy:.03,pm:.114,set:US_,seed:7}],life:[{birds:4,x:500,y:60,v:26}]})]];
var wk=lk('U31',/waikiki/);wk.x=.10;wk.xe=.98;wk.fit=0;wk.v=.55;wk.A=[{act:[[0,'view_su']],px:.560,y:.905,d:'p'}];
N.U32=[[12,P_(101,{z:1.12,x:0,pm:.10,cy:1,sun:SUN,v:.45,A:[{car:'mus',px:-.10,y:.965,pm:.148,d:'p',mv:[[0,0],[3.2,7.6],[8.2,11.2],[12,17.6]],who:[['car_him',.05,0,1],['px_gfs',.12,.08,1]]},{car:'white',px:.22,y:.962,pm:.148,d:'p',mv:[[0,0],[3,6.5],[8,10],[12,17.4]]},{car:'suv',c:1.2,v:7,dir:-1,y:.85,pm:.118,d:'p'},{car:'taxius',c:2.4,v:7.5,dir:-1,y:.85,pm:.118,d:'p'}],
 crowd:[{d:'p',n:9,y:.775,dy:.014,pm:.098,set:US_,seed:5}],life:[{sea:'p_101',y:[369,480],amp:1.2,n:300},{birds:5,x:500,y:110,v:28}]})],[10,lk('U32',/alamoana/)]];
lk('U32',/alamoana/).A.push({car:'kia',c:.90,v:0,y:.884,pm:.128,d:'f',who:0});free('U30','U31','U32');
/* the police stop, whole: pulled over, the officer walks up, the licence through the window */
var F=[[462,40,95,'255,50,40'],[508,34,95,'70,120,255']];
N.U45=[[22,P_(102,{z:1.05,x:0,cam:[[0,0],[7,.05],[22,.115]],pm:.160,cy:1,sun:[-.6,.22,.38],A:[
 {car:'mz_r',px:.660,y:.74,yv:[[0,.668],[2.4,.668],[5,.742],[22,.742]],pm:.160,d:'p',mv:[[0,-22],[2.0,-9],[4.2,-1.5],[5.8,0]],who:[['drv_navy',.05,0,1]],hz:{mz_r:[[60,112,60],[960,155,50]]}},
 {car:'patrol',px:.265,y:.738,o:.75,yv:[[0,.668],[3.6,.668],[6,.738],[22,.738]],pm:.160,d:'p',mv:[[0,-34],[3.0,-12],[5.6,-1.6],[7.2,0]],fl:F},
 {act:[[7.6,'troop_walk']],px:.305,y:.722,o:.745,yv:[[0,.722],[9.2,.722],[10.7,.772],[22,.772]],pm:.160,d:'p',mv:[[0,0],[7.6,0],[12.4,5.95],[13,6.05]],end:12.82,cut:1,fade:0},{act:[[12.7,'troop_act',1.25]],px:.305,y:.772,pm:.160,d:'p',mv:[[0,6.05],[22,6.05]],fade:.12},
 {car:'suv',at:[9.5,.4],v:15,y:.668,pm:.143,d:'p'},{car:'white',at:[13,.4],v:16,dir:-1,y:.505,pm:.106,d:'p'},{car:'truckbox',at:[17.2,.4],v:14,y:.668,pm:.143,d:'p'},{car:'graphite',at:[4.5,.5],v:16,dir:-1,y:.505,pm:.106,d:'p'},{car:'silver',at:[20.6,.4],v:16,dir:-1,y:.505,pm:.106,d:'p'}],
 life:[{birds:3,x:900,y:60,v:18}]})]];N.U36a.splice(idx('U36a',/q14room/),1);if(!N.U36a.length)delete 0;free('U45','U36a');
/* Times Square at night, people on the red steps */
N.U35[idx('U35',/r69/)]=[8,P_(104,{z:1.06,x:0,pm:.225,cy:1,sh:.5,wet:.35,tint:'rgb(196,186,202)',A:[{n:'hao_au',c:.5,y:.865,d:'p'}],crowd:[{d:'p',n:9,y:.855,dy:.08,set:['navy_grey','gfw','hoodie_grey','olive_tan','navy_brown','gfw','hoodie_red'],seed:12}],life:[{steam:[1845,330],s:34,al:.16},{screen:[[235,95],[425,145],[425,315],[235,320]]},{screen:[[1300,120],[1548,52],[1552,190],[1300,212]]}]})];
/* the tram up the canyon with people in it */
lk('U40',/q16canyon/).life.forEach(function(e){if(e.gond){e.img='cars/tram_a.webp';e.w=250;e.top=.075;e.f='brightness(.96) saturate(.95)';}});
lk('U40',/U40ae/).A.forEach(function(a){if(a.car==='mazda'){a.car='mz_r';a.who=[['drv_navy',0,0,1]];}});
/* the pink house in Arcadia: he loads his cases into the Mazda and drives off */
N.U42[idx('U42',/q13pink/)]=[16,P_(106,{z:1.12,x:0,cam:[[0,.0],[10,.05],[17,.27]],pm:.178,cy:1,sun:SUN,A:[
 {n:'hao_load',at:[4.4,.316],y:.835,yv:[[0,.832],[2.4,.836],[4.3,.948],[16,.948]],d:'p',end:4.52},{act:[[4.4,'load_act']],px:.300,y:.948,d:'p',end:10.55,cut:1,fade:.1},
 {car:'mz_l',sw:[[0,'mz_lo'],[10.5,'mz_r']],px:.507,y:.955,pm:.180,d:'p',mv:[[0,0],[11.4,0],[12.8,2.0],[17,12.6]],who:[['drv_navy',0,0,1,10.5]]},
 {car:'truckbox',at:[10.5,.42],v:7.5,y:1.045,pm:.215,d:'p'}],crowd:[{d:'p',n:3,y:.825,dy:.01,pm:.16,set:['gfs_green','navy_grey','olive_tan'],seed:4}],life:[{birds:4,x:700,y:60,v:26},{leaves:6,box:[1300,200,2100,600],s:4,cols:['#7d8a3e','#a3b455','#c2b04e'],wind:60}]})];
/* one departure: the pink house, then straight to LAX, no second house */
N.U42[idx("U42",/106/)][0]=15;N.U42.splice(idx('U42',/U42l/),1);[8,15,14].forEach(function(n,k){N.U43[k][0]=n;});N.U43[1][1].A[0].sp=(N.U43[1][1].A[0].sp||1)*.9;N.U43[2][1].A[0].sp=(N.U43[2][1].A[0].sp||1)*.94;free('U42','U43');
})();
/* JAPAN */
(function(){
function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function secs(id,re,n){N[id][idx(id,re)][0]=n;free(id);}
function P_(n,o){o.go='p/'+n+'.webp';return o;}
var JP=['navy_grey','gfw','hoodie_grey','olive_tan','navy_brown','olive_blue'],TI='rgb(232,216,222)';
lk('J4',/wintersaijo/).wo=[1600,1780];
[lk('J6',/matsu3/),lk('J7',/yalu/)].forEach(function(e){e.A.slice(0,2).forEach(function(q){if(q.n)q.sp=(q.sp||1)*(/yalu/.test(e.go)?.9:.94);});});
var bus=lk('J1',/kixbus/),osk=lk('J1',/osaka/);bus.A.forEach(function(a){if(a.car==='coach')a.car='bus_c';});
N.J1=[[22,P_(109,{z:1.1,x:0,cam:[[0,0],[16,.07],[22,.20]],pm:.122,cy:1,tint:TI,ttone:'brightness(.93) sepia(.08)',sh:.45,A:[
 {n:'hao_coat',at:[3.6,.3035],y:.765,d:'p',end:3.68},{act:[[0,'kix_wait']],px:.302,y:.763,d:'p',end:3.55,cut:1},{act:[[3.55,'kix_meet']],px:.302,y:.765,d:'p',end:12.55,cut:1,fade:.12},
 {n:'hao_coat',at:[12.5,.2795],t0:12.5,y:.766,d:'p',end:19},{n:'gf_coat',at:[12.5,.306],t0:12.5,y:.763,d:'p',end:19,ph:.3},
 {car:'bus_c',px:.76,y:.905,pm:.152,d:'p',tone:'brightness(.93) sepia(.06)',mv:[[0,-90],[12.2,-22],[14.6,-5.5],[17.0,0],[19.5,0],[20.8,1.2],[22,4]],who:0},
 {car:'black',at:[2.0,.4],v:8,y:.925,pm:.156,d:'p'}],
 crowd:[{d:'p',n:8,y:.745,dy:.03,pm:.114,set:JP,seed:5}],life:[{birds:4,x:500,y:60,v:26}]})],
 [10,bus],
 [18,P_(112,{z:1,x:0,cam:[[0,0],[7,.03],[18,.10]],pm:.185,cy:1,sun:[-.6,.2,.30],A:[
 {n:'hao_coat',at:[3.4,.4022],y:.872,d:'p',end:3.48},{n:'gf_coat',at:[3.4,.4378],y:.869,d:'p',end:3.48,ph:.3},
 {act:[[3.35,'jr_wait'],[8.6,'jr_board',1.05]],px:.42,y:.872,d:'p',end:9.55,cut:1,fade:.12,mv:[[0,0],[8.7,0],[10.4,.25]],yv:[[0,.872],[8.55,.872],[9.55,.797],[18,.796]]},
 {car:'jr2_c',px:-.0277,y:.974,o:.79,pm:.185,d:'p',who:0,sh:0,sun:0,mv:[[0,-70],[2,-38],[4.4,-9],[6.6,0],[14.0,0],[15.8,2.0],[18,9]],dr:{o:'jr2_o',d:[533,1725,2622,3842,4742,5842],hw:117,y:[349,735],t:[7.1,11.2]},pax:{i:4,act:[[8.6,'jr_board',1.05]],from:9.55,end:99,mv:[[0,0],[8.7,0],[10.4,.25],[11.2,.95]],sh:0}}],
 mask:[{y:.80,p:[[0,568],[2172,568],[2172,724],[0,724]]}],crowd:[{d:'p',n:5,y:.90,dy:.06,pm:.20,set:JP,seed:6}],life:[{birds:4,x:900,y:60,v:24}]})],[12,osk]];
N.J9.splice(idx('J9',/saijost/),1);secs('J12',/seto/,14);free('J1','J9');
lk('J8',/expwy/).A.forEach(function(a){if(a.car==='truckbox'){a.car='truck3';a.who=0;}});
lk('J9',/kurashiki/).life=(lk('J9',/kurashiki/).life||[]).concat([{boat:'boatr',at:[300,560],v:16,wl:38}]);
lk('J12',/seto/).life.push({boat:'boatf',at:[980,392],v:9,wl:44});
lk('J12',/seto/).life.push({birds:6,x:700,y:170,v:22});
})();
(function(){for(var id in N)if(/^[BJ]/.test(id))N[id].forEach(function(q){if(q[1]&&typeof q[1]==='object')q[1].asia=1;});[['J9',/kurashiki/,.91],['J9',/okayama/,.93],['J10',/midsaijo/,.90],['J5',/q22hubldg/,.95]].forEach(function(r){N[r[0]].forEach(function(q){if(q[1]&&q[1].go&&r[1].test(q[1].go))q[1].A.forEach(function(a){if(/^(hao|gf)_/.test(a.n||''))a.sp=(a.sp||1)*r[2];});});});
(function(){N.B11.forEach(function(q){(q[1]&&q[1].A||[]).forEach(function(a){if(a.n==='hao_olive'&&a.cs){a.n='hao_case';a.cs=0;}});});N.U43.forEach(function(q){(q[1]&&q[1].A||[]).forEach(function(a){if(a.n==='hao_au'&&a.cs){a.n='hao_tie';a.cs=0;}});});})();
})();
/* ---- Sixth cut: his review of the whole fifth cut ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q[0],i);});}
var GR=['#6f8636','#93a552','#b5b94f','#4f6a28'],AU=['#e8b92e','#d99f1e','#f2cf57','#a3b455'],PK=['#f6d7dd','#f0c1ca','#fff0f2'],JC=['#a68ad2','#bda5e2','#8f77bb'],RD=['#c24a2a','#d9772c','#e0a33a','#8f3a22'];
/* what stands and passes near the camera in each kind of place: leaf colour, near post or trunk, passers-by */
var BJ=['navy_grey','mo_sp','olive_tan','fa_sp'],US=['olive_tan','gfs_rose','navy_grey','hoodie_green','gfs_green'],JP=['navy_grey','gfw','olive_tan','hoodie_grey'];
var K=[[/fuxue|B2n/,'green','trunk',0,GR],[/ditan/,'autumn','trunk',0,AU],[/panhut|historic/,'green','post',BJ,GR],[/p\/61/,'autumn','trunk',0,AU],[/p\/62/,'autumn','trunk',0,AU],[/p\/63/,0,'post',BJ,0],[/hutnight/,'night','post',0,0],[/wangfujing/,0,'post',BJ,0],[/dongcheng/,'autumn','trunk',0,AU],[/q01gate/,'green','trunk',BJ,GR],[/metrocampus/,'green','post',0,GR],[/bift/,'green','trunk',0,GR],[/subwayaut/,'autumn','trunk',BJ,AU],
 [/U2l|U3e/,'night','post',0,0],[/elmonte/,'palm','post',0,0],[/elback/,'green','post',0,GR],[/templecity/,'green','trunk',0,GR],[/usc\.webp/,'spring','trunk',US,JC],[/dohday/,'green','trunk',US,GR],[/^U6|\/U6/,'palm','trunk',US,0],[/lastall/,'palm','post',0,0],[/vegasclear/,'palm','trunk',0,0],[/sf\.webp/,'green','post',0,0],[/salvation/,0,0,0,0],[/ktstreet|wiltnight|midlot/,'night','post',0,0],[/wilshire/,'palm','post',US,0],[/n_leavey/,'night','trunk',US,GR],[/U20n/,'night','trunk',0,0],[/n\/dc/,'spring','trunk',US,PK],[/dealerChinese/,'palm','post',0,0],[/philly/,'autumn','trunk',US,AU],[/hollywood/,'palm','post',US,0],[/q12pier|pier2/,0,'post',US,0],[/arcbg|arcdusk/,'night','trunk',0,JC],[/pasadena/,'green','trunk',US,GR],[/p\/9[23]/,'night',0,0,GR],
 [/U33e/,'palm','trunk',0,0],[/r68|museum/,'autumn','post',US,RD],[/grandc|subwayny/,0,'post',US,0],[/r3\/park/,'autumn','trunk',US,RD],[/vessel|nylib/,'autumn','post',US,RD],[/U37l|q15dtla/,'palm','post',US,0],[/dohenynight/,'night','trunk',0,0],[/psmid/,'palm','trunk',0,0],[/lajolla/,'palm',0,0,0],
 [/osaka\.webp/,'night','post',JP,0],[/J2\.webp|osknight/,0,'post',JP,0],[/kyoto/,'autumn','trunk',JP,RD],[/hubldg|bg_campus/,'green','trunk',JP,GR],[/ricefields/,'green',0,0,0],[/matsu3/,'green','trunk',0,GR],[/yalu/,'snow','trunk',0,0],[/kurashiki/,'green','trunk',JP,GR],[/okayama/,'green','trunk',0,GR],[/hijiyama|hucherry/,'spring','trunk',0,PK],[/r100|kura\.webp/,'spring','post',0,PK],[/seto/,'green','trunk',0,GR]];
each(function(o,id,n,ix){var w=(o.A||[]).some(function(a){return /^(hao_(?!fa|mo)|child$|hoodie$)/.test(a.n||'');});if(!w||o.fg)return;var g=o.go.length+ix;for(var i=0;i<K.length;i++)if(K[i][0].test(o.go)){var k=K[i],F=[];
 if(k[1])F.push({k:'leaf',c:k[1],t:n*(.30+.06*(g%4)),w:.40},{k:'leaf',c:k[1],t:n*(1.02+.05*(g%3)),w:.46,up:.22});
 if(k[2])F.push({k:k[2]==='trunk'?'trunk':'post',c:k[1]==='night'?'night':'post',t:n*(.56+.05*(g%3))});
 if(k[3]&&n>=8)F.push({k:'man',n:k[3][g%k[3].length],t:n*(.80-.04*(g%3)),dir:-1});
 if(k[4]&&!(o.life||[]).some(function(e){return e.leaves;})&&o.life!==0)o.fall=k[4];o.fg=F;break;}});
})();
/* water that moves */
(function(){
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function add(o){o.life=(o.life||[]).concat([].slice.call(arguments,1));}
add(lk('J9',/kurashiki/),{sea:'n_kurashiki',y:[482,606],amp:.8,gl:.18});
add(lk('U17',/tower/),{sea:'n_tower',y:[361,470],amp:.7,gl:.2});
add(lk('U29',/pepperdine/),{sea:'bg_pepperdine',y:[476,588],amp:.7,gl:.3});
add(lk('U26',/q12pier/),{sea:'n_q12pier',y:[467,561],amp:1,gl:.12});
add(lk('U11',/U11e/),{sea:'U11e',y:[384,474],amp:.8,gl:.10});
add(lk('U38',/dohenynight/),{sea:'r3_dohenynight',y:[603,682],amp:1.1,gl:.25},{spray:[1023,508,30,40],n:130,al:.4},{spray:[1023,545,62,30],n:200,al:.34});
})();
/* BEIJING */
(function(){
function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
/* the boy in red says goodbye and walks in through the gate of his school */
var g=lk('B2',/B2n/),ch=g.A[0];ch.go_=[.435,.500,.739,.86];g.v=null;delete g.v;g.cam=[[0,0],[6,.03],[13,.21]];
g.mask=(g.mask||[]).concat([{y:.744,p:[[1135,330],[1262,330],[1262,300],[1700,300],[1700,549],[1262,549],[1135,549]]}]);
/* then the kite, still a small boy; his parents stand and watch */
var dt=N.B2.splice(idx('B2',/ditan/),1)[0],kt=lk('B3',/B3n/);
N.B2[0][0]=12;N.B2[1][0]=13;N.B3[0][0]=16;
kt.fz=1.06;kt.fx=.46;kt.A[1].stand=kt.A[2].stand=1;kt.A[1].px=.47;kt.A[2].px=.505;delete kt.A[1].c;delete kt.A[2].c;
/* then the red wall of Ditan Park, now fourteen, on the way to school with two friends */
var d=dt[1];d.A=[{n:'hao_14',c:.44,y:.905,d:'p'},{n:'stu_green',c:.60,y:.885,d:'p',ph:.3,h:1.58,sp:1.01}].concat(d.A.filter(function(a){return a.car;}));d.crowd=[{d:'p',n:5,y:.86,dy:.03,set:['fa_sp','gfs_green','olive_tan','mo_sp'],seed:7}];
d.fmax=2;N.B3.push([19,d]);free('B2','B3');
/* his father's hand lies on the car he washes */
})();
(function(){
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
/* the blue train passes over the street */
var m=lk('B9',/metrocampus/);m.z=1;m.fmax=1.34;m.fy=.97;m.life=(m.life||[]).concat([{move:'bluetrain',a:[-1500,214],b:[1560,214],w:1886}]);
/* the exam: mothers, fathers and helpers wait along the wall and at the gate */
var e=lk('B7',/q01gate/);e.crowd=(e.crowd||[]).concat([{d:'p',n:9,y:.835,dy:.04,st:9,set:['mo_sp','fa_sp','mo_su','fa_su','olive_tan','navy_grey','fa_au','mo_au','gfs_rose'],seed:11}]);
})();
/* US */
(function(){
function free(){[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
/* in the air nothing stands in the way: the flight melts from one picture into the next */
N.B13[0][1].cout=1.5;N.B13[0][1].j='d';N.U1.forEach(function(q,i){q[1].j='d';q[1].J=i<2?.25:.6;});N.U1[0][1].cin=1.3;N.U1[0][1].cout=1.4;N.U1[1][1].cin=1.1;N.U1[1][1].cl=['#7d5aa8','#c884b0','#e6a4a4'];
/* driving: a nearer camera, a road side that rushes by, shrubs close to the lens */
[['U10b',/U10be/,.13,'green',.22,.07,.62],['U12',/mojave/,.10,'sage',.20],['U13',/U13e/,.11,'sage',.20,.58,1],['U13',/joshua/,.12,'sage',.20,.25,.72],['U11',/U11e/,.075,'dark',.18]].forEach(function(e){var s=lk(e[0],e[1]);s.fz=1.34;s.fx=.36;s.verge=[e[2],1,e[5]||0,e[6]||1];s.fg=[{k:'bush',c:e[3],w:e[4],gap:1.1},{k:'bush',c:e[3],w:e[4]*1.4,gap:2.3,o:.6,v:1.6}];});
var mb=lk('U18',/malibu/);mb.fz=1.22;mb.fx=.36;mb.fg=[{k:'bush',c:'sage',w:.16,gap:1.5}];
/* the light goes on: first the late gold, then the pink after sunset */
N.U13=[[14,lk('U13',/joshua/)],[16,lk('U13',/U13e/)]];N.U13[1][1].j='d';N.U13[1][1].J=1.6;free('U13');
/* the freeway at night: palms and lamps, few walls, nothing twice */
var fy=lk('U1',/p\/72/);fy.near='p/fwy2.webp';fy.nl=[[0.1183, 0.05], [0.2431, 0.05], [0.485, 0.05], [0.6264, 0.05], [0.7623, 0.05], [0.9977, 0.05]];fy.fz=1.12;fy.fx=.34;
/* LOVE and the heart stay in the picture with him */
var sv=lk('U12',/salvation/);sv.fmax=1.22;sv.fx=.38;sv.ft=.5;
/* his parents look at a car while he shakes hands */
var dl=lk('U7',/dealer4/);dl.A.forEach(function(a){if(a.n==='fa_su'||a.n==='mo_su'){delete a.at;delete a.c;a.stand=1;a.y=.752;a.px=a.n==='fa_su'?.690:.726;if(a.n==='mo_su')a.dir=-1;a.pm=.117;a.d='p';}});
/* the breakdown: white smoke on the move, he rolls to the shoulder, the tow truck comes, loads the car and drives on */
var fw=lk('U21',/freeway/),HZ={bmw_b:[[50,168,44],[964,203,40]],bmw_d:[[50,130,44],[964,167,40]],bmw_w:[[50,130,44],[964,167,40]],tow_l:[[905,12,70]],tow_t:[[1095,14,70]]};
fw.A.forEach(function(a){if(a.car==='bmw_b'){a.car='bmw_d';a.sw=[[0,'bmw_d'],[8.95,'bmw_b'],[12.75,'bmw_d']];a.hz=HZ;a.hz0=4;a.mv=[[0,-10.5],[2,-6.4],[4.4,-2.3],[6.2,-.25],[7,0],[14.2,0],[15.2,.5],[18.8,4.4],[19.5,4.55]];a.yv=[[0,.925],[1.6,.925],[5.2,.845],[26,.845]];a.who=[['drv_navy',0,0,1,0,8.95]];
  a.smk=[{t0:0,t1:7.6,x:.06,y:.30,r:1.5,al:.72,dt:.028,life:4.6},{t0:0,t1:7.6,x:.10,y:.24,r:1.0,al:.5,dt:.05,life:2.6,up:.3},{t0:3.2,t1:12.6,x:4.05,y:.92,r:.75,al:.34,dt:.07,life:3,up:.95,w:.45,kick:.05}];}
 if(a.act&&a.act[0][1]==='key_him'){a.act=[[8.95,'key_him',1e-6]];a.fade=0;a.px=.415;a.end=12.2;}
 if(a.hz)a.hz=HZ;if(/^(suv|silver|black|taxius|white|graphite)$/.test(a.car)&&a.at)a.v=a.v*1.55;
 if(a.car==='tow_l'){a.mv=[[0,-95],[7.4,-17],[9.2,-3.6],[11.2,0],[21.4,0],[22.8,1.8],[24.2,6],[26,15.5]];}});
fw.A.push({car:'coach',at:[8.95,.285],v:19,y:.985,pm:.128,d:'p',tone:'hue-rotate(205deg) saturate(.8)'});fw.cam=[[0,0],[20.5,.03],[26,.41]];
/* the dealer: he drives the BMW up, they shake hands and the key changes hands, then the Mazda is his */
var dc=lk('U23',/dealerChinese/);dc.wind=1;J32WIND['../s4b-art/dealerChinese.webp']=[5.5,0];delete dc.v;dc.cam=[[0,0],[16,.05]];dc.fz=1.32;dc.crowd=[{d:'p',n:3,y:.90,dy:.01,set:['gfs_rose','olive_tan','hoodie_green'],seed:3}];
dc.A=[{car:'bmw_d',px:.16,y:1.115,pm:.205,d:'p',mv:[[0,-8.5],[2.2,-3.6],[4.2,-.4],[5,0]],who:[['drv_olive',0,0,1,0,6.1]],end:11.6},
 {act:[[6.1,'key_him']],px:.415,y:.945,d:'p',end:11.6,cut:1,fade:0},{act:[[0,'key_man',1e-6],[6.1,'key_man']],px:.4746,y:.945,d:'p',end:11.6,cut:1},{n:'navy_grey',stand:1,dir:-1,t0:11.6,px:.44,y:.93,d:'p',keep:1},
 {car:'mz_r',px:.735,y:1.115,pm:.205,d:'p',mv:[[0,0],[12.5,0],[13.8,1.6],[16,9.5]],who:[['drv_olive',0,0,1,11.6]]},
 {car:'coach',at:[6.1,.33],v:15,y:1.20,pm:.245,d:'p'},{car:'coach',at:[11.6,.50],v:15,y:1.20,pm:.245,d:'p',tone:'hue-rotate(150deg)'}];dc.fg=[{k:'leaf',c:'green',t:3,w:.4,v:0}];delete dc.fall;
})();
/* cities */
(function(){
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
function add(o){o.life=(o.life||[]).concat([].slice.call(arguments,1));}
/* windows go on and off in the evening pictures */
var WN={"n/wiltnight.webp":[[1902,245,1923,287],[421,208,438,258],[296,321,336,349],[280,257,293,279],[1804,240,1838,282],[643,300,660,327],[46,27,59,48],[466,322,487,350],[2003,206,2049,228],[372,201,392,227],[627,261,644,286]],"U20n.webp":[[870,289,909,317],[328,335,349,389],[2024,289,2038,321],[828,289,863,317],[1964,289,1990,321],[395,342,426,392],[2079,417,2142,438],[212,334,269,388],[546,385,569,423],[137,334,194,388],[1852,290,1921,321],[1012,290,1031,330]],"r3/dohenynight.webp":[[538,298,561,335],[188,392,219,458],[1679,335,1719,350],[1151,266,1174,297]],"n/kyoto.webp":[[1402,208,1446,236],[1646,343,1721,400],[658,333,691,408],[1730,344,1801,401],[518,317,533,392],[105,349,159,388],[1809,337,1840,406],[1963,338,2005,394],[1286,209,1334,236],[1868,335,1911,413]],"osaka.webp":[[1550,289,1593,372],[626,158,671,206],[1713,50,1737,71],[1011,297,1052,361],[1694,299,1739,347],[223,320,273,339],[223,275,278,317],[1644,305,1688,347],[937,296,988,357]],"r3/n_leavey.webp":[[1440,303,1461,343],[334,230,348,263],[1046,315,1061,352],[784,228,801,267],[990,314,1042,353],[1085,279,1097,304],[1466,229,1497,269],[855,187,877,212],[873,279,897,310],[787,304,800,337],[667,287,717,338]],"J2.webp":[[1201,252,1344,364]],"n/q21osknight.webp":[[197,248,328,319],[1074,422,1188,492],[2041,219,2143,298]],"n/midsaijo.webp":[[464,199,568,253],[699,199,784,253],[1051,199,1155,253],[464,316,568,370],[1051,316,1155,370]],"B5e.webp":[[1172,199,1225,265]],"n/arcdusk.webp":[[754,440,835,495],[1001,436,1051,487],[1380,436,1461,495],[1700,436,1747,491],[1913,440,1978,495]]};for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&o.go&&WN[o.go])add(o,{winl:WN[o.go],t0:i+1});});
/* traffic both ways on the streets behind him */
function cars(o,L){L.forEach(function(e){o.A.push({car:e[0],c:e[1],v:e[2],y:e[3],dir:e[4],pm:o.pm*(e[3]>.96?1.16:1.06),d:'p',lamp:e[5]?1:0,tone:e[5]||undefined});});}
var DAY1=[['white',.9,8.5,.944,-1],['graphite',2.1,8,.944,-1],['black',3.3,9,.944,-1],['silver',-.4,8.8,.985,1],['taxius',-1.5,8.2,.985,1],['suv',-2.7,9,.985,1]];
cars(lk('U25',/hollywood/),DAY1);cars(lk('U24',/philly/),[['graphite',1.3,7.5,.95,-1],['white',-.5,7.8,.99,1],['black',2.6,8,.95,-1]]);cars(lk('U19',/wilshire/),DAY1);cars(lk('U14',/ktstreet/),DAY1.slice(1,5));
var NT='brightness(.42) saturate(.8)';cars(lk('U14',/wiltnight/),[['white',1.1,8,.944,-1,NT],['suv',-.3,8.4,.985,1,NT],['taxius',2.4,8.2,.944,-1,NT],['black',-1.6,8.6,.985,1,NT]]);
/* Times Square: the camera steps back, the big screens change, the people on the steps move, steam drifts by */
var ts=lk('U35',/p\/104/);ts.fz=1.03;ts.z=1;ts.pm=.205;ts.fx=.36;
var HD=[[771,390,20],[855,387,20],[705,318,14],[760,321,14],[612,271,12],[653,271,12],[598,332,15],[812,292,13],[871,286,13],[930,263,14],[1017,341,16],[1075,338,16],[1156,387,20],[1226,396,20],[1292,303,14],[1359,292,13],[1358,353,17],[1434,350,16],[1446,280,12],[1479,280,12],[1564,338,15],[803,237,12],[1058,269,12],[1012,263,12],[402,394,20],[489,400,19],[494,314,16],[1663,391,20]];
ts.life=HD.map(function(h,i){return {bob:h,ph:i*1.37,amp:.75+.5*((i*7)%3)/2};}).concat([
 {ad:[[0,0],[226,0],[226,203],[0,196]],im:['r3/waikiki.webp','n/kyoto.webp'],T:3.1,ph:.6},{ad:[[258,112],[418,158],[418,330],[258,333]],im:['r3/lajolla.webp','n/hucherry.webp'],T:2.7,ph:1.9},{ad:[[627,69],[798,71],[798,172],[627,178]],im:['p/101.webp','r3/hollywood.webp'],T:3.4,ph:2.6},{ad:[[1330,85],[1548,56],[1548,204],[1330,190]],im:['n/seto.webp','p/93.webp'],T:2.9,ph:.2},{ad:[[1735,0],[1945,0],[1945,214],[1735,246]],im:['r3/yalu.webp','p/98.webp'],T:3.7,ph:1.2},{ad:[[1985,215],[2172,191],[2172,318],[1985,340]],im:['r3/museum.webp','n/kurashiki.webp'],T:2.5,ph:2}],
 [{steam:[1845,330],s:40,al:.2},{steam:[1690,560],s:70,al:.16,sd:9},{steam:[330,590],s:80,al:.16,sd:4}]);
ts.fg=[{k:'mist',x:.80,y:1.06,w:.9,h:1.0,al:1.0,sd:5,col:[.86,.80,.92]},{k:'mist',x:1.35,y:1.06,w:1.0,h:.9,al:.9,sd:8,ph:3,col:[.90,.80,.86]},{k:'man',n:'gfw',t:5.8,dir:-1,b:.5}];ts.crowd[0].n=11;
/* the cabin of the tram, and the camera rides with it */
var cy=lk('U40',/q16canyon/);cy.fgond=1;cy.fz=1.42;cy.fx=.42;cy.fy=.52;cy.hand=.8;cy.life.forEach(function(e){if(e.gond){e.cut=.115;}});
})();
/* JAPAN */
(function(){
function idx(id,re){for(var i=0;i<N[id].length;i++){var g=N[id][i][1]&&N[id][i][1].go||'';if(re.test(g))return i;}console.log('missing',id,re);return -1;}
function lk(id,re){return N[id][idx(id,re)][1];}
lk('J1',/p\/112/).A.forEach(function(a){if(a.car==='jr2_c'){a.car='hk_c';a.dr.o='hk_o';}});
/* the truck: the camera close beside it, the road side rushing by */
var x=lk('J8',/expwy/);x.fz=1.34;x.fx=.42;x.fg=[{k:'bush',c:'green',w:.20,gap:1.6},{k:'bush',c:'green',w:.30,gap:3.1,o:.7,v:1.7}];
})();
/* objects the shadows climb: [x from, x to, foot, top] in plate px and height fraction */
(function(){var O={
'r3/wangfujing':[[325,352,.835],[250,410,.84,.79],[1040,1070,.835],[985,1120,.84,.79],[1655,1685,.835],[1600,1760,.84,.79],[2105,2135,.835]],
'n/q01gate':[[135,170,.80],[515,545,.80],[690,715,.80],[1400,1430,.80],[1640,1670,.80],[1965,1992,.80]],
'n/historic':[[175,195,.745],[740,770,.745],[1115,1121,.75],[1150,1165,.745],[1880,1900,.745]],
'n/dongcheng':[[70,370,.845,.69],[385,715,.845,.68],[740,930,.83,.73],[1155,1530,.845,.69],[1560,1660,.84,.72],[1675,1780,.83,.71],[1800,2048,.84,.64]],
'n/usc':[[355,378,.855],[450,466,.875],[688,708,.875],[1205,1228,.88,.80],[1335,1360,.855],[1668,1690,.875]],
'r3/museum':[[60,405,.885,.79],[890,1245,.885,.79],[1600,1920,.885,.79]],
'n/hucherry':[[1600,1765,.84,.74],[1810,1985,.84,.74]]};
for(var id in N)N[id].forEach(function(q){var s=q[1],g=s&&s.go&&s.go.replace('.webp','');if(O[g]&&s.sun)s.ob=O[g];});})();
/* his father washes the car itself: the cloth is on the window */
(function(){N.B7.forEach(function(q){var s=q[1];if(s.go&&/dongcheng/.test(s.go))s.A.forEach(function(a){if(a.act&&a.act[0][1]==='dadwash'){a.px=.615;a.y=.872;}});});})();
/* the bicycle has no pedalling picture yet: he walks these two streets */
(function(){N.B5.forEach(function(q){var s=q[1];(s.A||[]).forEach(function(a){if(a.spr==='b5rider'){delete a.spr;delete a.v;delete a.pm;delete a.tone;delete a.nl;a.n='hao_17';a.c=.5;if(/B5e/.test(s.go))a.y=.845;}});});})();
(function(){N.B5.forEach(function(q){var s=q[1];if(!/cbd/.test(s.go||''))return;s.fmax=1.14;s.A.forEach(function(a){if(a.car==='taxi2'){a.dir=-1;a.c=2.55;a.v=7;}});});})();
(function(){N.B9.forEach(function(q){var s=q[1];if(!/metrocampus/.test(s.go||''))return;s.fmax=1.48;s.fy=.985;s.A.forEach(function(a){if(a.n==='hao_olive')a.y=.906;});});})();
(function(){var K=[['U30',/p\/98/,3],['U31',/waikiki/,15]];for(var id in N)N[id].forEach(function(q){var s=q[1];if(!s||!s.go)return;K.forEach(function(k){if(k[1].test(s.go))s.crowd.forEach(function(c){c.seed=k[2];});});if(/alamoana/.test(s.go))s.fmax=1.18;});})();
(function(){for(var id in N)N[id].forEach(function(q){var s=q[1];if(s&&/grandc/.test(s.go||''))s.fg=(s.fg||[]).filter(function(f){return f.k!=='post'&&f.k!=='trunk';});});})();
/* LAX in the rain: he waits a moment in the gap between two cars, then goes on, so he can be seen */
(function(){N.U43.forEach(function(q){var s=q[1];if(!/laxrain/.test(s.go||''))return;var h=s.A[0];h.at=[3.2,.215];delete h.c;h.t0=0;h.from=3.2;s.A.unshift({n:h.n,at:[0,.215],stand:1,end:3.2,y:h.y,d:h.d,cs:h.cs});s.A[1]={n:h.n,at:[3.2,.215],y:h.y,d:h.d,dir:1,cs:h.cs,sp:.93,t0:3.2};s.cam=[[0,0],[8,.05]];});})();
(function(){for(var id in N)N[id].forEach(function(q){var s=q[1];if(s&&/q12pier|pier2/.test(s.go||''))(s.life||[]).forEach(function(e){if(e.sea)e.amp=(e.amp||1)*.55;});});})();
(function(){for(var id in N)N[id].forEach(function(q){var s=q[1];if(!s||!s.go)return;if(/B1n/.test(s.go))s.fmax=1.95;if(/B3n/.test(s.go)){s.fz=1.3;s.fx=.60;s.fy=.94;}if(/U2l/.test(s.go))s.fmax=1.8;});})();
(function(){N.B2.forEach(function(q){if(/B2n/.test(q[1].go||''))q[1].fy=.89;});})();
(function(){N.B2.forEach(function(q){var s=q[1];if(/B2n/.test(s.go||''))s.fg=s.fg.filter(function(f){return f.k!=='trunk';});});})();
(function(){N.B7.forEach(function(q){var s=q[1];if(/q01gate/.test(s.go||''))s.A.forEach(function(a){if(a.go_)a.go_=[a.go_[0],a.go_[1],.752,a.go_[3]];});});})();
(function(){N.B4.forEach(function(q){var s=q[1];if(/p\/61/.test(s.go||'')){s.A[0].px=.045;s.A[0].sp=.8;delete s.A[0].c;}});})();
/* line 13: people wait on the platform, nobody walks along the edge in front of the open doors */
(function(){N.B8.forEach(function(q){var s=q[1];if(!/line13/.test(s.go||''))return;s.crowd=[];[['gfs_rose',.86,.85],['navy_grey',.905,.845],['hoodie_grey',.335,.848],['olive_blue',.245,.852]].forEach(function(e){s.A.unshift({n:e[0],at:[0,e[1]],y:e[2],stand:1,keep:1,d:'p',ph:e[1]*3%1});});s.A.unshift({n:'gfs_green',at:[0,.47],y:.838,d:'p',dir:-1,keep:1});});})();
(function(){N.B9.forEach(function(q){var s=q[1];if(!/metrocampus/.test(s.go||''))return;s.fmax=1.3;s.fy=.94;s.front='pave_day';s.up=.15;s.fm=.112;s.A.forEach(function(a){if(a.n==='hao_olive'){a.y=.945;a.d='f';a.c=.46;}});});})();
/* the breakdown: the camera drives along with him while the exhaust pours white smoke, then he rolls to the shoulder */
(function(){N.U21.forEach(function(q){var s=q[1];if(!/r3\/freeway\.webp/.test(s.go||''))return;var F=function(v){return (v*2048+1900)/3948;};s.go='r3/freeway_x.webp';
s.A.forEach(function(a){if(a.px!=null)a.px=F(a.px);if(a.at)a.at=[a.at[0],F(a.at[1])];
 if(a.smk){a.mv=[[0,-27],[1,-18.7],[2,-11.3],[3,-5.76],[4,-2.07],[5,-.23],[5.5,0]].concat(a.mv.filter(function(e){return e[0]>7;}));a.yv=[[0,.925],[1.4,.925],[5,.845],[26,.845]];a.smk[0].al=.6;a.smk[0].r=1.9;a.smk[0].up=.85;a.smk[1].al=.5;a.smk[1].r=1.4;a.hz0=2.4;}
 if(a.act&&a.act[0][1]==='key_him')a.end=12.75;if(a.who)a.who.forEach(function(w){if(w[0]==='px_him'&&w[4]===12.2)w[4]=12.75;});});
s.cam=[[0,0],[1,(1900-18.7*68.2)/3948],[2,(1900-11.3*68.2)/3948],[3,(1900-5.76*68.2)/3948],[4,(1900-2.07*68.2)/3948],[5,(1900-.23*68.2)/3948],[5.5,1900/3948],[20.5,F(.03)],[26,F(.41)]];});})();
/* a slightly slower stroll in the long pictures, so he starts and ends well inside the frame */
(function(){for(var id in N)N[id].forEach(function(q){var s=q[1];if(!s||!s.go)return;var k=/q09elback|ricefields/.test(s.go)?.82:/q08elmonte|lastall|n_leavey|wintersaijo|matsu3|yalu|n\/kurashiki|U33e|q19laxgate|q18laxsec|n\/okayama/.test(s.go)?.87:0;if(!k)return;s.A.forEach(function(a){if(a.n&&!a.act&&!a.car&&!a.stand&&!a.go_)a.sp=(a.sp||1)*k;});});})();
/* ---- Seventh cut: the pictures of Dec 29 ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function find(re){var r=null;each(function(o,id,q,i){if(!r&&re.test(o.go))r={o:o,id:id,q:q,i:i};});if(!r)console.log('missing',re);return r;}
function free(){window.J32Free=window.J32Free||{};[].forEach.call(arguments,function(k){J32Free[k]=1;});}
function lk(re){return find(re).o;}
function put(re,spec){var f=find(re);f.q[1]=spec;free(f.id);return spec;}
function ren(s,a,b){(s.A||[]).forEach(function(e){if(e.n===a){e.n=b;delete e.h;}});}
function S(n,o){o.go='s/'+n+'.webp';return o;}
var W={61:[3.2,5],62:[3.8,0],106:[3.6,0],128:[3.2,0],129:[3.2,0],130:[3.6,0],132:[3.0,0],155:[3.4,0]};for(var k in W)J32WIND['s/'+k+'.webp']=W[k];
var DAY=[-.7,.25,.42],GR=['#6f8636','#93a552','#b5b94f','#4f6a28'],AU=['#e8b92e','#d99f1e','#f2cf57','#a3b455'];
var GZ=['stu_gz1','stu_gz2'],NS=['stu_n1','stu_n2'],TOWN=['navy_grey','gfs_green','hoodie_grey','olive_blue','gfs_rose','navy_brown'];
/* --- Fuxue primary: his mother brings him, he waves, walks in through the red gate and looks back once --- */
ren(lk(/n\/fuxue/),'mo_sp','mo_su');
put(/n\/B2n/,S(155,{z:1.12,x:0,cam:[[0,.03],[4,.10],[13,.155]],pm:.145,cy:1,sun:DAY,wy:.84,fz:1.5,fy:.86,A:[
 {n:'child',at:[2.9,.418],y:.90,d:'p',end:3.0,sp:1.06},{n:'mo_su',at:[2.9,.372],y:.897,d:'p',end:3.0,sp:.80},
 {act:[[2.95,'fx_bye'],[5.4,'fx_go',.8]],px:.418,y:.90,d:'p',dir:-1,fade:.04,cut:1,mv:[[0,0],[5.5,0],[8.9,1.05],[12.4,1.62],[13,1.64]],yv:[[0,.90],[5.5,.90],[8.9,.832],[10.2,.80],[12.4,.774],[13,.773]],pv:[[0,.1624],[5.5,.1624],[8.9,.1434],[12.4,.121],[13,.1205]]},
 {n:'mo_su',t0:2.95,px:.372,y:.897,d:'p',stand:1,end:6.18,ph:.3},{act:[[6.1,'mum_photo']],px:.372,y:.897,d:'p',fade:.06},
 {n:'child_blue',at:[12.4,.36],y:.885,d:'p',sp:1.05,ph:.4},{n:'child_yellow',at:[12.8,.34],y:.89,d:'p',ph:.1},
 {n:'olive_blue',px:.592,y:.789,pm:.1225,d:'p',stand:1,keep:1,ph:.4,dir:-1},{n:'navy_grey',px:.655,y:.899,d:'p',stand:1,keep:1,ph:.7,dir:-1},{n:'gfw',px:.688,y:.896,d:'p',stand:1,keep:1,ph:.2,dir:-1},
 {n:'hoodie_grey',at:[1.0,.56],y:.912,pm:.148,d:'p',keep:1,ph:.3},{n:'gfs_green',at:[13,.545],y:.913,pm:.148,d:'p',dir:-1,keep:1,ph:.6},{n:'navy_brown',at:[2.0,.13],y:.905,pm:.147,d:'p',dir:-1,keep:1,ph:.1}],
 crowd:[],
 life:[{leaves:7,box:[0,130,2172,560],T:8,s:5,wind:90,cols:GR},{birds:5,x:700,y:60,v:24}],fall:GR,fg:[{k:'leaf',c:'green',t:4.2,w:.40},{k:'leaf',c:'green',t:13.4,w:.46,up:.22}],asia:1}));
/* --- uniforms: royal blue at Guozijian, navy with the three stripes at No. 25 --- */
[/^ditan/,/n\/panhut/,/n\/historic/].forEach(function(r){var s=lk(r);ren(s,'hoodie','hao_gzj');ren(s,'hao_14','hao_gzj');});
(function(){var s=lk(/n\/historic/);(s.fg||[]).forEach(function(e){if(e.c==='green')e.c='autumn';});s.fall=AU;})();
[/n\/hutnight/,/r3\/wangfujing/,/n\/q01gate/,/n\/dongcheng/].forEach(function(r){ren(lk(r),'hao_17','hao_n25');});
function mask63(){var s=lk(/s\/63/);s.mask=[{y:.86,p:[[0,0],[1004,0],[1004,480],[1004,640],[0,640]]},{y:.86,p:[[1180,0],[2172,0],[2172,640],[1180,640]]}];find(/s\/61/).q[0]=9;find(/s\/62/).q[0]=11;find(/s\/63/).q[0]=10;}
function dress(s,m){(s.A||[]).forEach(function(a){if(m[a.n])a.n=m[a.n];});(s.crowd||[]).forEach(function(c){c.set=c.set.map(function(n){return m[n]||n;});});}
dress(lk(/n\/q01gate/),{stu_blue:'stu_n1',stu_red:'stu_n2',stu_green:'stu_n1'});
/* --- Guozijian middle school: gate, then the yard --- */
put(/p\/61/,S(61,{z:1.0,x:0,pm:.200,cy:1,sun:DAY,wy:.86,wo:[785,1397],A:[
 {n:'hao_gzj',px:-.02,y:.888,d:'p',sp:.88,go_:[.40,.518,.755,.55]},{n:'stu_gz1',px:.09,y:.880,d:'p',ph:.4,h:1.6,go_:[.40,.518,.755,.55]},{n:'stu_gz2',px:-.10,y:.894,d:'p',ph:.7,h:1.55,sp:.98,go_:[.40,.518,.755,.55]},{n:'stu_gz1',px:.18,y:.884,d:'p',ph:.1,h:1.58,go_:[.40,.518,.755,.55]}],
 crowd:[{d:'p',n:6,y:.888,dy:.012,set:['mo_sp','stu_gz1','fa_sp','stu_gz2','gfs_green','stu_gz1'],seed:4},{d:'p',n:4,y:.775,dy:.02,pm:.115,set:GZ,seed:9}],
 mask:[{y:.85,p:[[0,215],[480,215],[480,120],[625,120],[625,210],[785,210],[785,600],[625,628],[0,628]]},{y:.85,p:[[1397,210],[1545,210],[1545,120],[1690,120],[1690,215],[2172,215],[2172,625],[1545,625],[1397,600]]}],
 life:[{leaves:14,box:[0,160,2160,640],T:8,s:6,wind:80,cols:AU},{birds:5,x:900,y:60,v:26}],fall:AU,fg:[{k:'leaf',c:'autumn',t:3.4,w:.4},{k:'trunk',c:'post',t:6.4},{k:'leaf',c:'autumn',t:11.4,w:.46,up:.22}],asia:1}));
put(/p\/62/,S(62,{z:1.06,x:0,pm:.178,cy:1,sun:[-.7,.2,.36],A:[
 {n:'hao_gzj',c:.5,y:.945,d:'p',sp:1.05},{n:'stu_gz1',c:.36,y:.93,d:'p',ph:.5,h:1.6,sp:1.0},{n:'stu_gz2',c:.72,y:.935,d:'p',ph:.2,h:1.6,sp:1.08}],
 crowd:[{d:'p',n:8,y:.875,dy:.03,pm:.105,set:GZ,seed:3},{d:'p',n:4,y:.935,dy:.02,set:GZ,seed:8}],life:[{birds:6,x:300,y:60,v:30}],fall:GR,fg:[{k:'leaf',c:'green',t:2.4,w:.4},{k:'leaf',c:'green',t:8.2,w:.46,up:.22},{k:'trunk',c:'post',t:4.5}],asia:1}));
/* --- No. 25 High --- */
put(/p\/63/,S(63,{z:1.06,x:0,pm:.165,cy:1,sun:[.7,.25,.4],wy:.84,wo:[1004,1180],A:[
 {n:'hao_n25',px:-.03,y:.945,d:'p',go_:[.455,.525,.773,.66]},{n:'stu_n2',px:.05,y:.935,d:'p',ph:.4,h:1.7,go_:[.455,.525,.773,.66]},{n:'stu_n1',px:-.11,y:.952,d:'p',ph:.7,h:1.68,go_:[.455,.525,.773,.66]},{n:'stu_n1',px:.13,y:.94,d:'p',ph:.15,h:1.66,go_:[.455,.525,.773,.66]}],
 crowd:[{d:'p',n:7,y:.945,dy:.02,set:['stu_n1','gfs_green','stu_n2','gfs_rose','navy_grey'],seed:9}],
 life:[{birds:5,x:760,y:60,v:-24}],fg:[{k:'post',c:'post',t:6.7},{k:'man',n:'mo_sp',t:3.6,dir:-1}],asia:1}));
mask63();
/* --- the boy on his bicycle --- */
(function(){var s=lk(/n\/cbd/);s.A=s.A.filter(function(a){return a.n!=='hao_17';});s.A.unshift({act:[[0,'ride']],px:.10,y:.965,d:'p',mv:[[0,0],[16,19]]});s.cam=[[0,0],[16,.44]];})();
(function(){var s=lk(/^B5e/);s.A=s.A.filter(function(a){return a.n!=='hao_17';});s.A.unshift({act:[[0,'ride']],px:.12,y:.86,d:'p',mv:[[0,0],[11,14.5]]});s.cam=[[0,0],[11,.5]];})();
/* --- his father washes the 2004 Corolla --- */
(function(){var s=lk(/n\/dongcheng/);s.A.forEach(function(a){if(a.act&&a.act[0][1]==='dadwash'){a.px=.556;a.y=.873;}});(s.fg||[]).forEach(function(e){if(e.k==='trunk')e.t=2.4;});s.A.push({car:'corolla',px:.655,y:.862,pm:.138,d:'p',v:0,who:0});})();

/* --- his mother and father take him to the airport: they walk in together, a hug, and he goes on alone --- */
(function(){var f=find(/n\/t3/),g=find(/n\/checkin/),s=f.o;f.q[0]=5;g.q[0]=13;free(f.id);s.A=[{n:'hao_sucase',c:.42,y:.846,d:'p',dir:1,sp:.96},{n:'fa_su',c:.32,y:.842,d:'p',ph:.35,sp:1.03},{n:'mo_su',c:.50,y:.840,d:'p',ph:.7,sp:1.07}];
s=g.o;s.cam=[[0,.10],[9,.135],[13,.235]];s.A=[{act:[[0,'bj_bye']],px:.31,y:.89,d:'p',end:10.2,cut:1},{act:[[10.2,'par_bye']],px:.31,y:.89,d:'p',fade:.001},{n:'hao_sucase',at:[10.2,.3252],t0:10.2,y:.892,d:'p',ph:.52,sp:.95}];})();
(function(){ren(lk(/n\/q05laxout/),'hao_case','hao_sucase');})();
/* --- autumn leaves in front of autumn trees --- */
[/n\/q03bift/].forEach(function(r){var s=lk(r);(s.fg||[]).forEach(function(e){if(e.c==='green')e.c='autumn';});s.fall=AU;});
(function(){var s=lk(/n\/usc\.webp/);(s.fg||[]).forEach(function(e){if(e.c==='spring')e.c='green';});})();
/* --- the Temple City house, coming home with the shopping --- */
put(/n\/templecity/,S(128,{hy:.912,z:1.24,x:.02,fz:1.07,pm:.082,cy:.98,sun:DAY,A:[{n:'hao_bag',c:.5,y:.893,d:'p',dir:1},{car:'silver',c:3.3,v:7,y:.985,d:'p',dir:1,pm:.095}],crowd:[{d:'p',n:3,y:.888,dy:.004,set:['gfs_green','olive_tan','navy_grey'],seed:7}],
 life:[{birds:5,x:900,y:60,v:24}],fall:GR,fg:[{k:'leaf',c:'green',t:5.8,w:.4},{k:'trunk',c:'post',t:10.6},{k:'leaf',c:'green',t:17.6,w:.46,up:.22}]}));
/* --- the Accord: they shake hands, he gets the key; his father looks at the car, his mother takes a picture --- */
(function(){var s=lk(/n\/dealer4/);s.A=s.A.filter(function(a){return !(a.act&&/key_/.test(a.act[0][1]))&&!/^(fa|mo)_su$/.test(a.n||'');});
s.A.push({act:[[4.6,'key_acc']],px:.4,y:.8,d:'p',fade:.001},{act:[[0,'acc_wait']],px:.4,y:.8,d:'p',end:4.6,cut:1},{act:[[0,'dad_look']],px:.700,y:.768,pm:.118,d:'p'},{act:[[0,'mum_photo']],px:.735,y:.770,pm:.118,d:'p',dir:-1});})();
/* --- Las Vegas: cars keep right, the sign is far away and small --- */
put(/n\/vegasclear/,S(129,{z:1.08,x:.10,fz:1.09,pm:.118,cy:1,sun:DAY,A:[{n:'hao_olive',c:.5,y:.955,d:'p',dir:1},{n:'fa_su',c:.415,y:.948,d:'p',ph:.35,sp:1.04},{n:'mo_su',c:.35,y:.950,d:'p',ph:.7,sp:1.04},
 {car:'silver',c:.1,v:11,y:.862,d:'p',dir:1,pm:.088},{car:'suv',c:-1.2,v:12.5,y:.862,d:'p',dir:1,pm:.088},{car:'white',c:.75,v:13,y:.803,d:'p',dir:1,pm:.074},{car:'black',c:1.5,v:12,y:.742,d:'p',dir:-1,pm:.060},{car:'taxius',c:.55,v:12.5,y:.700,d:'p',dir:-1,pm:.050},{car:'white',c:2.3,v:11.5,y:.700,d:'p',dir:-1,pm:.050}],
 crowd:[{d:'p',n:7,y:.945,dy:.006,set:['hoodie_red','gfs_green','olive_tan','navy_grey','gfs_rose','hoodie_green','olive_blue','gfs'],seed:9}],fg:[{k:'leaf',c:'palm',t:3.6,w:.4},{k:'trunk',c:'post',t:6.6},{k:'leaf',c:'palm',t:11.2,w:.46,up:.22}]}));
/* --- the breakdown: he gets out, coughs and calls for help --- */
(function(){var s=lk(/r3\/freeway/),T1=6.3,T2=14.4,T3=21,m=function(t){return t===8.95?T1:t===12.75?T2:t===20.55?T3:t;};
s.A.forEach(function(a){if(a.at)a.at[0]=m(a.at[0]);if(a.sw)a.sw.forEach(function(e){e[0]=m(e[0]);});if(a.end!=null)a.end=m(a.end);if(a.load)a.load.t0=m(a.load.t0);if(a.who)a.who.forEach(function(w){for(var i=4;i<w.length;i++)w[i]=m(w[i]);});
 if(a.act&&a.act[0][1]==='key_him'){a.act=[[T1,'smoke_him',1.3]];a.px=.622;}
 if(a.car==='bmw_d'){a.mv=[[0,-27],[1,-18.7],[2,-11.3],[3,-5.76],[4,-2.07],[5,-.23],[5.5,0],[15.6,0],[16.6,.5],[19.6,4.4],[20.2,4.55]];if(a.smk&&a.smk[2])a.smk[2].t1=14;}
 if(a.car==='tow_l'){a.mv=[[0,-110],[9.0,-17],[10.8,-3.6],[12.8,0],[21.8,0],[23,1.6],[24.3,6],[26,15]];a.yv=[[0,.92],[10.2,.92],[12.8,.846],[22,.846],[24.6,.92],[26,.92]];}});
 s.A=s.A.filter(function(a){return !(a.at&&!a.sw&&a.car!=='coach'&&a.at[0]>4.6&&a.at[0]<8);});})();
/* --- the BMW goes, the Mazda comes: two keys and a handshake --- */
(function(){var s=lk(/dealerChinese/);s.A=s.A.filter(function(a){return !(a.act&&/key_/.test(a.act[0][1]))&&a.n!=='navy_grey'&&a.car!=='coach';});var T0=5.3,T1=12.5;
s.A.forEach(function(a){if(a.car==='bmw_d'){a.who=[['drv_olive',0,0,1,0,T0]];a.end=T1;}if(a.car==='mz_r'){a.who=[['drv_olive',0,0,1,T1]];a.mv=[[0,0],[13.1,0],[14.3,1.5],[16,8]];}});
s.A.push({act:[[T0,'key_bmw',1.36]],px:.415,y:.945,d:'p',end:T1,cut:1,fade:0},{act:[[0,'bmw_wait']],px:.415,y:.945,d:'p',end:T0+.03},{act:[[T1-.2,'bmw_wait']],px:.415,y:.945,d:'p',cut:1,fade:.03},
 {car:'coach',at:[T0,.33],v:15,y:1.2,pm:.245,d:'p'},{car:'coach',at:[T1,.5],v:15,y:1.2,pm:.245,d:'p',tone:'hue-rotate(150deg)'});})();
/* --- Philadelphia --- */
put(/r3\/philly/,S(130,{z:1.62,x:.035,pm:.077,cy:1,sun:DAY,A:[{n:'hao_olive',c:.5,y:.928,d:'p',dir:1},{car:'suv',c:1.5,v:8,y:.985,d:'p',dir:1,pm:.082}],crowd:[{d:'p',n:7,y:.915,dy:.008,set:['navy_grey','gfw','hoodie_red','navy_brown','hoodie_green','olive_tan'],seed:5}],
 life:[{birds:5,x:1500,y:60,v:26}],fall:['#c24a2a','#d9772c','#e0a33a','#e8b92e'],fg:[{k:'leaf',c:'autumn',t:3,w:.4},{k:'trunk',c:'post',t:5.6},{k:'man',n:'navy_grey',t:8,dir:-1},{k:'leaf',c:'autumn',t:10.4,w:.46,up:.22}]}));
/* --- writing his papers at a cafe by the sea in Malibu --- */
put(/bg_pepperdine/,S(132,{z:1,x:0,cam:[[0,.17],[18,.235]],pm:.235,cy:1,sun:DAY,fz:1.12,fx:.44,A:[{act:[[0,'cafe']],px:.432,y:.885,pm:.246,d:'p'},{n:'gfs_green',c:.2,y:.955,pm:.262,d:'p',sp:.95},{n:'olive_blue',c:1.0,y:.965,pm:.264,d:'p',dir:-1},{n:'hoodie_green',c:-.7,y:.845,pm:.213,d:'p',ph:.4},{n:'gfs_rose',c:1.9,y:.842,pm:.212,d:'p',dir:-1,ph:.3}],crowd:[],
 life:[{sea:'s_132',y:[375,500],amp:.8,gl:.4},{birds:5,x:1500,y:70,v:-22}],fg:[{k:'leaf',c:'palm',t:7,w:.36},{k:'man',n:'olive_tan',t:12,dir:-1}]}));
/* --- Times Square from further back, every screen on --- */
put(/p\/104/,(function(){var o=S('133p',{z:1.0,x:.03,pm:.19,cy:1,sh:.5,wet:.35,tint:'rgb(196,186,202)',A:[{n:'hao_au',c:.5,y:.885,d:'p'}],crowd:[{d:'p',n:9,y:.878,dy:.012,set:['navy_grey','gfw','hoodie_grey','olive_tan','navy_brown','gfw','hoodie_red'],seed:12},{d:'p',n:8,y:.765,dy:.03,pm:.125,set:['navy_grey','gfw','hoodie_red','olive_tan','navy_brown','hoodie_green'],seed:21}],
 life:[{"f":1,"ad":[[2112,0],[2013,1],[1725,135],[1724,174],[1727,307],[1733,308],[2060,239],[2065,236],[2065,204],[2067,202],[2071,206],[2081,206],[2116,196],[2117,164]],"im":["r3/waikiki.webp","p/93.webp"],"T":3.1,"ph":0.0,"b":1.05},{"f":1,"ad":[[87,0],[83,194],[81,232],[83,234],[412,305],[416,166],[415,117],[182,0]],"im":["r3/hollywood.webp","r3/waikiki.webp"],"T":2.7,"ph":1.37,"b":1.05},{"f":1,"ad":[[1685,41],[1679,41],[1537,133],[1534,137],[1536,338],[1538,345],[1648,322],[1652,320],[1653,309],[1655,310],[1656,318],[1666,318],[1674,315],[1674,311],[1668,308],[1673,304],[1678,304],[1681,306],[1678,310],[1678,314],[1686,314],[1689,312]],"im":["r3/museum.webp","r3/hollywood.webp"],"T":3.4,"ph":2.74,"b":1.05},{"f":1,"ad":[[2066,259],[2057,258],[1728,321],[1729,402],[1751,402],[2067,377],[2067,346],[2066,344],[2052,344],[2050,342],[2050,321],[2059,316],[2066,316],[2067,303],[2063,300],[2066,298]],"im":["n/hucherry.webp","r3/museum.webp"],"T":2.9,"ph":4.11,"b":1.0},{"f":1,"ad":[[1003,144],[1003,323],[1175,324],[1176,145],[1174,143]],"im":["r3/yalu.webp","n/hucherry.webp"],"T":3.7,"ph":5.48,"b":1.0},{"f":1,"ad":[[78,265],[75,345],[76,370],[266,385],[268,332],[267,298],[92,265]],"im":["n/kyoto.webp","r3/yalu.webp"],"T":2.5,"ph":0.85,"b":1.0},{"f":1,"ad":[[437,158],[434,327],[500,342],[554,352],[556,219],[553,216],[441,158]],"im":["n/seto.webp","n/kyoto.webp"],"T":3.1,"ph":2.22,"b":1.0},{"f":1,"ad":[[783,215],[782,352],[822,354],[862,326],[863,330],[869,330],[872,328],[872,323],[870,321],[873,320],[883,325],[883,355],[892,356],[892,331],[894,322],[893,224],[798,215]],"im":["n/kurashiki.webp","n/seto.webp"],"T":2.7,"ph":3.59,"b":1.0},{"f":1,"ad":[[1392,219],[1366,223],[1265,245],[1265,323],[1267,349],[1275,350],[1277,348],[1276,325],[1288,320],[1323,344],[1327,345],[1394,339],[1394,261]],"im":["p/101.webp","n/kurashiki.webp"],"T":3.4,"ph":4.96,"b":1.0},{"f":1,"ad":[[293,306],[292,356],[289,360],[289,392],[416,402],[418,329],[328,311]],"im":["p/98.webp","p/101.webp"],"T":2.9,"ph":0.33,"b":1.0},{"f":1,"ad":[[1020,76],[1020,128],[1022,135],[1156,135],[1157,133],[1156,74],[1021,74]],"im":["r3/lajolla.webp","p/98.webp"],"T":3.7,"ph":1.7,"b":1.0},{"f":1,"ad":[[504,0],[502,171],[506,175],[529,186],[541,194],[546,194],[548,0]],"im":["p/93.webp","r3/lajolla.webp"],"T":2.5,"ph":3.07,"b":1.0},{"f":1,"ad":[[565,265],[563,359],[564,386],[629,396],[631,382],[631,292],[630,290],[569,265]],"im":["r3/waikiki.webp","p/93.webp"],"T":3.1,"ph":4.44,"b":1.0},{"f":1,"ad":[[2128,246],[2073,256],[2073,316],[2075,320],[2081,322],[2081,329],[2085,332],[2086,339],[2084,343],[2075,345],[2077,376],[2132,372],[2130,271]],"im":["r3/hollywood.webp","r3/waikiki.webp"],"T":2.7,"ph":5.81,"b":1.0},{"f":1,"ad":[[1037,6],[1038,67],[1140,66],[1139,5]],"im":["r3/museum.webp","r3/hollywood.webp"],"T":3.4,"ph":1.18,"b":1.0},{"f":1,"ad":[[435,345],[434,404],[436,406],[542,413],[541,389],[544,371],[542,363],[451,346]],"im":["n/hucherry.webp","r3/museum.webp"],"T":2.9,"ph":2.55,"b":1.0},{"f":1,"ad":[[1520,207],[1516,207],[1479,227],[1479,291],[1481,331],[1520,322],[1521,319]],"im":["r3/yalu.webp","n/hucherry.webp"],"T":3.7,"ph":3.92,"b":1.0},{"f":1,"ad":[[1495,91],[1490,91],[1457,123],[1458,216],[1464,216],[1496,196]],"im":["n/kyoto.webp","r3/yalu.webp"],"T":2.5,"ph":5.29,"b":1.0},{"f":1,"ad":[[660,260],[659,367],[686,374],[692,374],[693,275],[692,273],[665,260]],"im":["n/seto.webp","n/kyoto.webp"],"T":3.1,"ph":0.66,"b":1.0},{"f":1,"ad":[[1472,246],[1467,246],[1443,262],[1445,364],[1452,364],[1471,359],[1473,357]],"im":["n/kurashiki.webp","n/seto.webp"],"T":2.7,"ph":2.03,"b":1.0},{"f":1,"ad":[[1189,243],[1190,343],[1193,346],[1197,346],[1199,339],[1202,345],[1218,346],[1219,246],[1212,244]],"im":["p/101.webp","n/kurashiki.webp"],"T":3.4,"ph":3.4,"b":1.0},{"f":1,"ad":[[987,248],[959,251],[957,253],[957,320],[960,331],[975,331],[972,337],[972,342],[975,344],[985,343],[987,339]],"im":["p/98.webp","p/101.webp"],"T":2.9,"ph":4.77,"b":1.0},{"f":1,"ad":[[1521,335],[1481,344],[1482,402],[1497,402],[1507,399],[1516,400],[1522,398]],"im":["r3/lajolla.webp","p/98.webp"],"T":3.7,"ph":0.14,"b":1.0},{"f":1,"ad":[[743,72],[743,192],[760,206],[764,206],[765,94],[747,72]],"im":["p/93.webp","r3/lajolla.webp"],"T":2.5,"ph":1.51,"b":1.0},{"f":1,"ad":[[1190,157],[1188,160],[1189,238],[1213,240],[1214,159]],"im":["r3/waikiki.webp","p/93.webp"],"T":3.1,"ph":2.88,"b":1.0},{"f":1,"ad":[[745,238],[745,335],[761,342],[765,342],[766,250],[749,238]],"im":["r3/hollywood.webp","r3/waikiki.webp"],"T":2.7,"ph":4.25,"b":1.0},{"f":1,"ad":[[988,162],[963,165],[963,243],[965,245],[988,242]],"im":["r3/museum.webp","r3/hollywood.webp"],"T":3.4,"ph":5.62,"b":1.0},{"f":1,"ad":[[1439,273],[1433,273],[1423,279],[1421,284],[1423,358],[1436,356],[1440,352]],"im":["n/hucherry.webp","r3/museum.webp"],"T":2.9,"ph":0.99,"b":1.0},{"f":1,"ad":[[2117,199],[2106,199],[2089,206],[2083,205],[2071,209],[2072,234],[2079,235],[2118,226]],"im":["r3/yalu.webp","n/hucherry.webp"],"T":3.7,"ph":2.36,"b":1.0}].concat([{bob:[939.1,433.4,10.0],ph:0.00,amp:0.45},{bob:[977.7,432.0,10.0],ph:1.37,amp:0.57},{bob:[908.7,400.3,7.0],ph:2.74,amp:0.69},{bob:[934.0,401.7,7.0],ph:4.11,amp:0.45},{bob:[866.0,378.7,6.0],ph:5.48,amp:0.57},{bob:[884.8,378.7,6.0],ph:6.85,amp:0.69},{bob:[859.5,406.7,7.5],ph:8.22,amp:0.45},{bob:[958.0,388.3,6.5],ph:9.59,amp:0.57},{bob:[985.1,385.6,6.5],ph:10.96,amp:0.69},{bob:[1012.2,375.0,7.0],ph:12.33,amp:0.45},{bob:[1052.3,410.9,8.0],ph:13.70,amp:0.57},{bob:[1078.9,409.5,8.0],ph:15.07,amp:0.69},{bob:[1116.2,432.0,10.0],ph:16.44,amp:0.45},{bob:[1148.4,436.2,10.0],ph:17.81,amp:0.57},{bob:[1178.8,393.4,7.0],ph:19.18,amp:0.69},{bob:[1209.6,388.3,6.5],ph:20.55,amp:0.45},{bob:[1209.1,416.4,8.5],ph:21.92,amp:0.57},{bob:[1244.1,415.0,8.0],ph:23.29,amp:0.69},{bob:[1249.6,382.8,6.0],ph:24.66,amp:0.45},{bob:[1264.8,382.8,6.0],ph:26.03,amp:0.57},{bob:[953.8,363.0,6.0],ph:27.40,amp:0.69},{bob:[1071.1,377.7,6.0],ph:28.77,amp:0.45},{bob:[1050.0,375.0,6.0],ph:30.14,amp:0.57},{bob:[811.7,398.4,8.0],ph:31.51,amp:0.69},{bob:[1349.4,433.9,10.0],ph:32.88,amp:0.45}],[{steam:[1560,520],s:46,al:.10},{steam:[560,540],s:52,al:.10,sd:9},{steam:[1900,600],s:80,al:.08,sd:4}]),fz:1.06,fx:.38,fg:[{k:'mist',x:.8,y:1.06,w:.9,h:1,al:1,sd:5,col:[.86,.8,.92]},{k:'man',n:'gfw',t:5.8,dir:-1,b:.5}]});return o;})());
/* --- the pink house in Arcadia, from his own photos --- */
(function(){var f=find(/p\/106/),s=f.o;f.q[1]=S(106,{hy:.846,z:1.4,x:.28,cam:[[0,.27],[10,.32],[15,.455]],pm:.135,cy:1,sun:DAY,A:[
 {n:'hao_load',at:[4.4,.5815],y:.812,yv:[[0,.812],[2.9,.818],[4.3,.915],[15,.915]],pv:[[0,.157],[2.9,.160],[4.3,.189],[15,.189]],d:'p',end:4.4},{act:[[4.4,'load_act']],px:.585,y:.915,d:'p',end:10.55,cut:1,fade:.001},{car:'silver',at:[4.4,.60],v:8.5,y:1.005,pm:.166,d:'p'},
 {car:'mz_l',sw:[[0,'mz_lo'],[10.5,'mz_r']],px:.742,y:.925,pm:.137,d:'p',mv:[[0,0],[11.4,0],[12.8,2],[15,8.6]],who:[['drv_navy',0,0,1,10.5]]},{car:'truckbox',at:[10.5,.675],v:7.5,y:1.02,pm:.160,d:'p'}],
 crowd:[{d:'p',n:3,y:.815,dy:.004,pm:.112,set:['gfs_green','navy_grey','olive_tan'],seed:4}],life:[{birds:4,x:1100,y:60,v:26}],fall:GR});free(f.id);})();
/* --- the hug at Kansai airport --- */
(function(){var s=lk(/p\/109/);s.A.forEach(function(a){if(a.car==='bus_c')a.mv=[[0,-110],[15.4,-24],[17.6,-6],[19.4,0],[21,0],[22,.5]];if(a.end===19)a.end=20.4;if(a.act&&a.act[0][1]==='kix_meet'){a.end=13.33;a.fade=.001;}if(a.at&&a.at[0]===3.6){a.end=3.55;a.at=[3.6,.2995];}if(a.at&&a.at[0]===12.5){a.t0=13.32;a.at=[13.32,a.n==='gf_coat'?.3241:.2996];a.ph=a.n==='gf_coat'?.02:.52;}});})();
/* --- the Hankyu train --- */
(function(){var s=lk(/p\/112/),T=8.1,k=1.3;s.hy=.862;s.A=s.A.filter(function(a){return !(a.act&&/jr_/.test(a.act[0][1]));});
var mv=[[0,0],[T+.25,0],[T+1.5,.12],[T+2.6,.16]],yv=[[0,.872],[T+.35,.872],[T+1.45,.797],[18,.796]];
s.A.forEach(function(a){if(a.n==='gf_coat')a.at=[3.4,.4123-.0234];if(a.n==='hao_coat')a.at=[3.4,.3832-.0234];if(a.pax){a.pax={i:4,act:[[T,'hk_board',k]],from:T+1.45,end:99,mv:mv.map(function(e){return [e[0],e[1]-.38];}),sh:0};}});
s.A.push({act:[[3.35,'hk_wait'],[T,'hk_board',k]],px:.3556,y:.872,d:'p',end:T+1.45,cut:1,fade:.001,mv:[[0,0],[T+.25,0],[T+.6,.16],[T+1.45,.80]],yv:yv});s.A.forEach(function(a){if(a.at&&a.at[0]===3.4)a.end=3.35;});s.crowd=[{d:'p',n:4,y:.935,dy:.02,pm:.2,set:['navy_grey','gfw','hoodie_grey','olive_tan'],seed:6},{d:'p',n:4,y:.592,dy:.004,pm:.092,st:4,set:['navy_brown','olive_blue','gfw','hoodie_grey'],seed:15}];})();
/* --- the moving truck: the driver holds the wheel, the three of them move and talk --- */
lk(/n\/q23expwy_far/).A.forEach(function(a){if(a.car==='truck3'){a.car='truck4';a.oc={f:'p115',n:6,seq:[[0,3],[1,1.4],[2,1.2],[3,1.6],[2,.9],[4,2.2],[0,2.6],[5,2],[1,1.5]],bl:.4};a.drv=0;}});
/* --- their apartment in Saijo --- */
put(/n\/midsaijo/,S(116,{z:1.16,x:.0,fz:1.10,pm:.092,cy:.98,sh:.5,amb:[150,146,160],glow:[[118,1,150,170,640],[655,.5,90,null,610],[1650,.4,90,null,610]],A:[{n:'gf_wi',c:.45,y:.888,d:'p',dir:1,ph:.12,sp:.9},{n:'hao_wi',c:.53,y:.890,d:'p',dir:1,sp:.9},{car:'honda',c:1.8,v:6.5,y:.955,d:'p',dir:-1,pm:.096}],crowd:[{d:'p',n:3,y:.885,dy:.004,set:['navy_grey','gfw','navy_brown'],seed:5}],
 life:[{winl:[[296,146,399,210],[842,147,919,211],[299,302,400,366],[845,303,919,366],[298,459,400,528],[1095,463,1211,523]],t0:1},{birds:5,x:1500,y:70,v:20}],asia:1}));
/* --- photo stops: the camera or the phone comes out, then he walks on --- */
function stop(re,who,act,t1,sec,x0,off,sp){var s=lk(re),n=sec,v=1.17*(sp||1)*s.pm/3,x1=x0+v*t1,D=5.5,i;for(i=0;i<s.A.length;i++){var a=s.A[i];if(/^hao_(?!fa|mo)/.test(a.n||'')){s.A.splice(i,1,{n:who,at:[t1,x1],y:a.y,d:a.d||'p',end:t1,sp:sp||1},{act:[[t1,act]],px:x1,y:a.y,d:a.d||'p',end:t1+D,cut:1,fade:.001},{n:who,at:[t1+D,x1],t0:t1+D,y:a.y,d:a.d||'p',sp:sp||1});break;}}
 var c=function(x){return Math.max(0,x-off);};s.cam=[[0,c(x0)],[t1,c(x1)],[t1+D,c(x1)+.012],[n,c(x1+v*(n-t1-D))]];}
stop(/r3\/n_salvation/,'hao_cam','snap_cam',6.5,18,.19,.19);
stop(/n\/sf\.webp/,'hao_cam','snap_cam',2.4,10,.29,.28);
(function(){var m=[[/n\/usc\.webp/,'hao_cup'],[/n\/dohday/,'hao_ph'],[/n\/dc\.webp/,'hao_cam'],[/n\/q15dtla/,'hao_cup'],[/^bg_pasadena/,'hao_ph'],[/n\/q08elmonte/,'hao_bag']];m.forEach(function(e){ren(lk(e[0]),'hao_olive',e[1]);});})();

})();
/* ---- Eighth cut: the rest of picture queue 2 ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function find(re){var r=null;each(function(o,id,q,i){if(!r&&re.test(o.go))r={o:o,id:id,q:q,i:i};});if(!r)console.log('missing',re);return r;}
function lk(re){return find(re).o;}
var W={131:[3.4,0],112:[3.0,0],76:[2.4,0],78:[3.2,0]};for(var kw in W)J32WIND['s/'+kw+'.webp']=W[kw];
/* who walks and who stands about, by place and year */
var CN=['cn1','cn7','cn3','cn10','cn5','cn4','cn11','cn6','cn12','cn9','cn2','cn8'],US=['us1','us4','us12','us9','us3','us14','us19','us10','us6','us21','us24','us2','us13','us5','us22','us17','us23','us7','us15','us26','us8','us20','us25','us11','us18','us27','us28'],JP=['jp1','jp4','jp2','jp8','jp7','jp5','jp10','jp3','jp9','jp6'];
var F03=['p56b_1','p56b_4','p56b_5','p56b_0','p56b_7','p56b_6','p56b_2'],F15=['p57b_0','p57b_4','p57b_6','p57b_1','p57b_7','p57b_3','p57b_5','p57b_2'],
 FUS=['p67_1','p67_2','p70_5','p67_3','p67_6','p70_7','p67_0'],FU2=['p67_1','p67_2','p69_0','p67_3','p67_6','p69_5','p67_0'],FCA=['p69_0','p69_1','p69_5','p69_4','p69_6','p69_7'],FJP=['p88_0','p88_2','p88_1','p88_4','p88_6','p88_3','p88_7','p88_5'],FST=['p89_0','p89_4','p89_1','p89_2','p89_6','p89_3','p89_7'],FAP=['p59b_0','p59b_1','p59b_3','p59b_4','p59b_6','p59b_7','p59b_2','p59b_5'],FLX=['p70_0','p70_1','p70_2','p70_3','p70_4','p70_6','p70_7'];
var GEN=/^(navy|olive|hoodie|gfs|gfw|gfa|blue|gray|adult|navy_\w+|olive_(?!$)\w+|hoodie_\w+|gfs_\w+)$/,no=0;
function reg(id){return id.charAt(0)==='B'?CN:id.charAt(0)==='U'?US:JP;}
each(function(o,id,q,i){no++;var L=reg(id),k=no*5;
 (o.crowd||[]).forEach(function(c){if(!c.set.some(function(n){return GEN.test(n);}))return;var stu=c.set.filter(function(n){return !GEN.test(n);}),m=c.set.map(function(n){return GEN.test(n)?L[(k++)%L.length]:n;});if(!stu.length){m=[];for(var z=0;z<L.length;z++)m.push(L[(k+z)%L.length]);k+=c.n;}c.set=m;});
 (o.A||[]).forEach(function(a){if(a.n&&GEN.test(a.n)){a.n=L[(k++)%L.length];delete a.h;}});
 (o.fg||[]).forEach(function(e){if(e.k==='man'&&GEN.test(e.n||''))e.n=L[(k++)%L.length];});
 o.fs=no*.37;if(!o.figs)o.figs=L===CN?(id<'B7'&&id.length<3?F03:F15):L===US?(/lax|hnl/.test(o.go||'')?FUS:FU2):FJP;
 /* real birds */
 (o.life||[]).forEach(function(e){if(!e.birds)return;var sea=(o.life||[]).some(function(v){return v.sea;});e.fly2=sea?'b_gull':L===CN?(no%2?'b_mag':'b_pig'):'b_pig';e.n=Math.min(4,e.birds);e.s=sea?26:19;e.sd=no;e.hz=sea?1:1.35;e.gl=sea?.55:.3;delete e.birds;});});
function p(n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*7.3)%3};for(var k in o||{})a[k]=o[k];return a;}
function prop(n,x,y,hm,o){var a={prop:n,px:x,y:y,d:'p',hm:hm,dir:1};for(var k in o||{})a[k]=o[k];return a;}
function add(re,L){var s=lk(re);s.A=(s.A||[]).concat(L);return s;}
function fig(re,F){lk(re).figs=F;}
/*SCENES*/
window.J32Free=window.J32Free||{};function free(k){J32Free[k]=1;}function S13(n,o){o.go='s/'+n+'.webp';return o;}
function mvA(n,x,y,v,len,o){return p(n,x,y,v<0?-1:1,Object.assign({mv:[[0,0],[len,v*len]]},o||{}));}
function kill(re,f){var s=lk(re);s.A=s.A.filter(function(a){return !f(a);});}
var GZF=['p54b_0','p54b_3','p54b_5','p54b_1','p54b_4'],N25=['p54a_0','p54a_1','p54a_3','p54a_4','p54a_2','p54a_5','p54a_6'];
/* ===== BEIJING ===== */
add(/n\/B1n/,[mvA('d_cat',.44,.899,-.45,32),p('pp_clean',.36,.903,1),p('p56b_7',.27,.905,1),p('p56b_1',.245,.902,1),mvA('g_pig',.31,.918,.05,32),mvA('g_pig',.325,.924,-.04,32),mvA('g_spar',.40,.921,.05,32)]);
add(/n\/fuxue/,[mvA('g_spar',.40,.80,.06,12),mvA('g_spar',.42,.806,-.05,12)]);
(function(){var s=lk(/s\/155/);s.A=s.A.filter(function(a){return !(a.stand&&a.px>.6);});s.A.push(p('pp_duck',.655,.912,1,{pm:.150,ph:0}),p('pp_old',.785,.900,-1),p('pp_bike',.150,.896,1));})();
add(/^ditan/,[mvA('g_pig',.30,.90,.08,19),mvA('g_pig',.32,.91,-.05,19),mvA('g_pig',.62,.905,.07,19)]);
(function(){var s=lk(/n\/panhut/);s.A.push(p('pp_seller',.404,.612,1,{pm:.059,sh:0,ph:1.2,tint:'rgb(214,212,210)'}));s.mask=(s.mask||[]).concat([{y:.6195,p:[[800,449],[966,449],[966,480],[800,480]]}]);})();
(function(){var s=lk(/n\/historic/);s.A.push(p('pp_clean',.455,.806,1),mvA('d_cat',.70,.80,-.5,18));})();
fig(/s\/61/,GZF);fig(/s\/62/,GZF);fig(/s\/63/,N25);fig(/n\/cbd/,['p57b_4','p57b_0','p57b_1','p57b_5']);
add(/s\/62/,[p('p54b_0',.27,.885,1,{pm:.135}),p('p54b_3',.31,.884,-1,{pm:.135}),p('p54b_5',.70,.90,-1,{pm:.15})]);
add(/s\/63/,[p('p54a_0',.23,.955,1),p('p54a_1',.275,.95,-1),p('p54a_3',.72,.952,-1)]);
add(/n\/hutnight/,[mvA('d_cat',.62,.852,-.5,11,{tint:'rgb(120,96,84)'})]);
add(/r3\/wangfujing/,[mvA('g_pig',.44,.93,.07,10),mvA('g_pig',.46,.94,-.06,10),mvA('g_pig',.50,.935,.05,10)]);
/* the exam: police at the gate, guards, two rows of parents, students with their papers */
(function(){var s=lk(/n\/q01gate/),b=.108,wo_=s.wo=[948,1256],f=.124;s.crowd=[{d:'p',n:4,y:.862,dy:.01,pm:.116,st:0,set:['p','q'].length?['cn4','stu_n1','cn9','stu_n2']:[],seed:9}];
 var B=[['p52a_0',.045,1],['p52b_1',.095,1],['p52a_1',.145,1],['p51_2',.185,1],['p52a_2',.222,1],['p52b_2',.262,1],['p52a_3',.305,1],['p51_0',.345,1],['p50_0',.385,1],['p53_0',.43,1],['p53_2',.462,1],['p53_3',.742,1],['p50_1',.60,-1],['p51_1',.635,-1],['p52a_4',.672,-1],['p52b_0',.715,1],['p52a_5',.765,-1],['p52a_6',.805,-1],['p52b_3',.845,-1],['p52a_7',.885,-1],['p52b_4',.925,-1],['p51_3',.965,-1]];
 B.forEach(function(e,i){s.A.push(p(e[0],e[1],(e[1]>.56&&e[1]<.67?.818:e[1]>.66?.808:e[1]>.52?.800-.006*(i%3):.792)+.006*(i%3),e[2],{pm:b}));});
 [['p50_3',.665,.915,-1],['p52b_5',.72,.922,1],['p50_4',.80,.918,-1],['p53_5',.86,.925,-1],['p53_6',.90,.92,-1],['p51_5',.335,.922,1],['p52b_6',.15,.924,1]].forEach(function(e){s.A.push(p(e[0],e[1],e[2],e[3],{pm:f}));});})();
/* Line 13: a train of its real height, people inside, the doors slide open in front of him */
(function(){var s=lk(/n\/q02line13/),px_=s.train.pax;s.A.forEach(function(a){if(a.pv){a.pv=[[0,.2043],[6.45,.2043],[7.35,.158]];a.yv=[[0,.8516],[6.6,.8516],[7.35,.781]];a.mv=[[0,0],[6.55,.1],[7.0,.82],[7.35,1.55],[8,1.6]];}});delete s.train;s.A.push({car:'l13_c',px:.5405,y:.990,o:.79,pm:.15,d:'p',who:0,sh:0,cl:646,b:1,tone:'brightness(.74) sepia(.16) saturate(1.05)',mv:[[0,-30.5],[1.1,-17.2],[2.2,-7.6],[3.3,-1.9],[4.4,0],[11.6,0],[12.6,.7],[13.4,2.3],[14,4.2]],dr:{o:'l13_o',d:[597,1671,2701,3730,4848,5836],hw:150,y:[186,640],t:[4.9,9.0]},pax:Object.assign({i:3},px_)});
 s.A=s.A.filter(function(a){return !(a.stand);});s.A.push(p('p57b_1',.245,.852,1,{keep:1}),p('p57b_4',.335,.848,1,{keep:1}),p('p57b_0',.86,.85,-1,{keep:1}),p('p57b_3',.905,.845,-1,{keep:1}));})();
fig(/n\/subwayaut/,['p57b_0','p57b_1','p57b_6','p57b_2','p57b_7']);
/* the airport: agents behind their desks, a line with luggage, a porter and a cleaner */
fig(/n\/t3/,FAP);add(/n\/t3/,[p('p60_5',.62,.838,-1),p('p59b_4',.26,.835,1)]);
(function(){var s=lk(/n\/checkin/);s.crowd=[{d:'p',n:4,y:.868,dy:.008,st:0,set:['cn6','cn11','cn3','cn9'],seed:3}];
 [['p60_0',.245,.668,1],['p60_1',.335,.668,-1]].forEach(function(e,i){s.A.push(p(e[0],e[1],e[2],e[3],{pm:.082,sh:0,ph:i*1.7}));});s.mask=(s.mask||[]).concat([{y:.669,p:[[0,484],[2172,484],[2172,505],[0,505]]}]);
 [['p59b_0',.690,1],['p59b_1',.655,1],['p59b_2',.622,1],['p59b_3',.585,1],['p59b_4',.548,1],['p59b_5',.415,1],['p59b_6',.378,1],['p59b_7',.225,1]].forEach(function(e){s.A.push(p(e[0],e[1],.812,e[2],{pm:.120}));});
 s.A.push(p('p60_2',.75,.815,-1,{pm:.122}),p('p60_3',.165,.815,1,{pm:.122}),p('p60_4',.80,.862,-1),p('p60_5',.46,.80,-1,{pm:.115}));})();
/* ===== US, first half ===== */
fig(/n\/q05laxout/,FLX);
/* USC: the walk under the jacarandas */
(function(){var f=find(/n\/usc\.webp/),o=f.q[1],s=S13(131,{z:1.10,x:.02,pm:.158,cy:1,sun:[-.7,.22,.36],A:[{n:'hao_cup',c:.5,y:.90,d:'p',dir:1}],crowd:[{d:'p',n:7,y:.880,dy:.012,set:US,seed:8}],figs:FCA,fall:o.fall,fs:o.fs,fg:[{k:'leaf',c:'spring',t:4.2,w:.4},{k:'leaf',c:'green',t:10.7,w:.46,up:.22}],life:[{fly2:'b_pig',n:3,x:900,y:70,v:26,s:19,hz:1.35,gl:.3,sd:3}]});f.q[1]=s;free(f.id);
 s.A.push(p('p69_2',.36,.715,1,{pm:.12}),p('p69_3',.50,.716,-1,{pm:.12}),mvA('sk_board',.02,.80,3.4,10,{pm:.142}),mvA('sk_bike',.98,.775,-3.6,10,{pm:.136}),p('p69_0',.44,.785,1,{pm:.138}),p('p69_1',.47,.785,-1,{pm:.138}),mvA('d_squ',.58,.735,-.9,10,{pm:.13}),p('p69_5',.66,.79,-1,{pm:.139}));})();
fig(/n\/dohday/,FCA);add(/n\/dohday/,[p('p69_4',.30,.932,1),mvA('d_squ',.62,.93,-.8,8),mvA('g_pig',.45,.915,.08,8)]);
/* Santa Monica: the three friends eat, talk and laugh */
(function(){var s=lk(/^U6\.webp/);s.life=s.life.filter(function(e){return !e.table;});s.A.push(p('pp_eat',.3045,.842,1,{pm:.170}));s.life.push({fly2:'b_gull',n:3,x:700,y:120,v:30,s:34,sd:4});s.A.push(mvA('g_gull',.40,.826,.12,16,{pm:.165}),mvA('g_gull',.43,.832,-.08,16,{pm:.165}),mvA('d_gold',.95,.868,-1.05,16));})();
/* LAX: people with a purpose, and the white Sienna */
(function(){var s=lk(/n\/q07laxhall/);fig(/n\/q07laxhall/,FLX);s.A.push(p('p70_0',.66,.80,-1,{pm:.15}),p('p70_3',.60,.785,-1,{pm:.142}),p('p70_4',.80,.80,-1,{pm:.15}),p('p70_6',.33,.79,1,{pm:.145}));
 s=lk(/p\/75/);fig(/p\/75/,FLX);s.A.forEach(function(a){if(a.car==='hl'){a.car='sie';a.sw=[[0,'sie_o'],[10.9,'sie']];}});s.A.push(p('p70_1',.16,.805,1,{pm:.112}),p('p70_5',.66,.80,-1,{pm:.112}),p('p70_2',.735,.81,-1,{pm:.114}),p('p70_7',.85,.805,-1,{pm:.112}));})();
/* San Francisco without the painted cable car */
(function(){var f=find(/n\/sf\.webp/),s=f.o;s.go='s/76.webp';s.mask=[];s.crowd=s.crowd.slice(1);s.xe=1;s.life=(s.life||[]).concat([{fly2:'b_gull',n:4,x:500,y:110,v:26,s:24,sd:9}]);free(f.id);})();
/* roads that never repeat: far land, things in the middle distance, things right beside the car */
function strips(re,mid,near){var s=lk(re);s.life=(s.life||[]).concat(mid||[]);s.fg=(s.fg||[]).filter(function(e){return e.k!=='bush';}).concat(near||[]);return s;}
var JT=[['135_0',.62],['135_1',.20],['135_2',.30],['135_3',.52],['135_4',.24],['135_5',.60],['135_6',.20],['135_7',.26],['135_8',.58],['135_9',.17]],JL=[['135_10',.30],['135_11',.20],['135_12',.09],['135_14',.24],['135_15',.18],['135_16',.13],['135_17',.26],['135_1',.24],['135_4',.26]];
var ST=[['136_0',.52],['136_1',.44],['136_2',.56],['136_6',.36],['136_1',.40]],SL_=[['136_3',.17],['136_4',.14],['136_5',.18],['136_7',.26],['136_8',.20],['136_9',.18],['136_10',.18],['136_11',.18],['136_12',.12],['136_15',.16]];
var SQ=[['137_5',.20],['137_7',.42],['137_8',.36],['137_9',.40]],TR=[['137_0',1.5],['137_2',1.5],['137_4',1.5],['137_6',1.5]];
strips(/U10be/,[{strip:SQ,gap:.95,y:.80,v:.62,sd:2}],[{k:'strip',strip:TR,gap:13,y:1.16,v:2.9,sd:5,wx:.5,b:'brightness(.62) blur(2px)'},{k:'strip',strip:[['137_7',.27],['137_9',.27],['137_8',.23]],gap:2.6,y:1.10,v:1.9,sd:8,b:'brightness(.75) blur(1.5px)'}]);
strips(/U11e/,[{strip:ST,gap:1.7,y:.80,v:.55,sd:3,skip:.25,b:'brightness(.62)'},{strip:SL_,gap:.42,y:.815,v:.68,sd:7,b:'brightness(.60)'}],[{k:'strip',strip:SL_,gap:1.05,y:1.09,v:1.4,sd:4,b:'brightness(.42) blur(1.5px)'}]);
strips(/r3\/n_mojave/,[{strip:JL,gap:.40,y:.815,v:.62,sd:2,b:'brightness(1.06) saturate(.9)'}],[{k:'strip',strip:JL,gap:1.0,y:1.09,v:1.35,sd:6,b:'blur(1.5px)'}]);
(function(){var s=lk(/n\/joshua/);strips(/n\/joshua/,[{strip:JL,gap:.46,y:.80,v:.66,sd:12}],[{k:'strip',strip:JL,gap:1.0,y:1.10,v:1.35,sd:9,b:'blur(1.5px)'}]);
 var f=find(/^U13e/),e=f.o;f.q[1]=S13('134a',Object.assign({},e,{x:0,A:e.A}));f.q[1].life=[{strip:JT,gap:.62,y:.775,v:.42,sd:21,b:'brightness(.86) saturate(.92)'},{strip:JL,gap:.40,y:.805,v:.66,sd:5,b:'brightness(.88)'},{fly2:'b_pig',n:2,x:900,y:150,v:18,s:18,sd:8}];f.q[1].fg=[{k:'strip',strip:JL,gap:1.0,y:1.10,v:1.35,sd:3,b:'brightness(.8) blur(1.5px)'},{k:'strip',strip:[['135_8',1.2],['135_3',1.2]],gap:4.6,y:1.12,v:1.6,sd:2,b:'brightness(.6) blur(3px)'}];delete f.q[1].mask;free(f.id);})();
/* the night freeway: motels, water tower, palms and lit houses pass behind the rail */
(function(){var s=lk(/p\/72/);s.life=(s.life||[]).concat([]);s.midn=[{strip:[['140_1',.62],['140_3',.22],['140_9',.60],['140_11',.50],['140_8',.36],['140_5',.20],['140_10',.62],['140_6',.40],['140_7',.50],['140_4',.26]],gap:.66,y:.80,v:.36,sd:4,b:'brightness(.62) sepia(.2)'}];})();
/* the tow truck driver works beside the car */
add(/r3\/freeway_x/,[]);
/* the Mazda dealer with free spaces in front */
(function(){var f=find(/dealerChinese/),s=f.o;s.go='s/78.webp';s.up=0;s.road=0;delete s.road;delete s.roadtone;s.z=1.06;s.pm=.200;s.cam=[[0,0],[16,.05]];s.sun=[-.6,.22,.36];delete s.fm;delete s.front;s.A.forEach(function(a){if(a.car==='coach')return;if(a.car){a.y=.985;a.pm=.200;}else{a.y=.895;a.pm=.190;}});
 s.crowd=[];s.fg=[{k:'leaf',c:'palm',t:5,w:.4,v:0}];s.life=[{fly2:'b_pig',n:4,x:500,y:70,v:26,s:19,hz:1.35,gl:.3,sd:5}];s.A.push(p('p67_1',.315,.752,1,{pm:.165}));free(f.id);})();
/* ===== US, second half ===== */
(function(){var s=lk(/r3\/hollywood/);s.A=s.A.filter(function(a){return !(a.car&&/^(silver|white)$/.test(a.car));});
 s.A.push({car:'tbus',c:1.55,v:6.2,y:.944,dir:-1,pm:.0721,d:'p',who:0},{car:'tvan',c:-.35,v:7.2,y:.985,dir:1,pm:.079,d:'p',who:0},prop('147_1',.18,.893,2.0,{pm:.068}),prop('147_4',.545,.893,2.35,{pm:.068}),prop('147_3',.36,.893,2.25,{pm:.068}),p('p67_5',.315,.892,1),p('p67_2',.42,.893,-1),p('p67_1',.56,.894,-1),p('p70_5',.225,.893,-1));s.life=(s.life||[]).concat([{smk:[1215,556],s:16,al:.35,T:3,row:2,n:3}]);})();
(function(){var s=lk(/n\/pier2/);s.life.push({heli:'heli_b',x:1010,y:88,v:38,w:78},{heli:'heli_r',x:1640,y:30,v:-42,w:60},{fly2:'b_peli',n:3,x:250,y:215,v:125,s:52,sd:3,gl:.6},{fly2:'b_gull',n:4,x:1200,y:300,v:-24,s:30,sd:6});s.A.push(mvA('sk_board',.0,.935,3.0,10),mvA('g_gull',.42,.905,.1,10),mvA('g_gull',.55,.91,-.08,10),p('p67_6',.36,.915,-1));})();
add(/n\/q12pier/,[mvA('g_gull',.42,.90,.1,10,{tint:'rgb(120,112,124)'}),p('p67_3',.55,.905,1)]);
/* Times Square: invented advertisements on every screen, people on the red steps */
(function(){var s=lk(/s\/133p/),AD=[1,5,3,7,0,2,4,6].map(function(i){return 'q2/ad'+i+'.webp';}),z=0;s.life.forEach(function(e){if(!e.ad)return;var x=e.ad.map(function(v){return v[0];}),y=e.ad.map(function(v){return v[1];}),r=(Math.max.apply(null,x)-Math.min.apply(null,x))/(Math.max.apply(null,y)-Math.min.apply(null,y)),w=r>1.25?[1,5,7,3]:r<.8?[0,4,6,2]:[2,3,7,5];e.im=[0,1,2].map(function(k){return 'q2/ad'+w[(z+k)%4]+'.webp';});z++;});
 s.life=s.life.filter(function(e){return !e.bob;});
 [['p152_0',.40,.690,.074],['p152_3',.475,.694,.074],['p152_5',.545,.692,.074],['p152_1',.605,.695,.074],['p152_2',.435,.640,.064],['p152_6',.52,.642,.064],['p152_7',.575,.640,.064],['p152_4',.485,.585,.055]].forEach(function(e){s.A.push(p(e[0],e[1],e[2],1,{pm:e[3],sh:0}));});
 s.A.push({n:'us29',at:[4,.62],y:.80,pm:.145,d:'p',dir:-1,keep:1},prop('147_4',.80,.775,2.35,{pm:.128,tone:'brightness(.8)'}));s.life.push({smk:[1880,560],s:110,al:.5,T:3.4,row:1,n:3},{smk:[420,600],s:120,al:.45,T:3.8,row:1,n:3,ph:1});})();
/* Central Park */
(function(){var s=lk(/r3\/park/);s.A.push(p('pp_feed',.245,.872,1,{pm:.150}),{n:'us29',at:[4,.60],y:.905,d:'p',dir:-1,keep:1},mvA('d_bulldog',.12,.935,.9,8),mvA('d_squ',.52,.86,-1.0,8,{pm:.13}),p('p67_0',.51,.862,1,{pm:.142}));[.275,.29,.305,.33,.35].forEach(function(x,i){s.A.push(mvA('g_pig',x,.885+.012*(i%3),(i%2?-1:1)*.07,8,{ph:i*.6}));});})();
/* La Jolla: the sea lions move */
(function(){var s=lk(/r3\/lajolla/),q=.056;s.A.push(p('sl_bull',.535,.612,1,{pm:q,sh:0}),mvA('sl_walk',.60,.628,.10,18,{pm:q,sh:0}),p('sl_seal',.485,.642,-1,{pm:q,sh:0}),p('sl_seal',.665,.625,1,{pm:q*.95,sh:0,ph:4}),p('sl_bull',.70,.64,-1,{pm:q*.95,sh:0,ph:2.6}),mvA('g_gull',.40,.905,.1,18),mvA('g_gull',.43,.915,-.08,18));
 s.life=s.life.filter(function(e){return !e.flock;}).concat([{fly2:'b_peli',n:4,x:200,y:120,v:30,s:62,sd:3,gl:.6},{fly2:'b_gull',n:4,x:1300,y:230,v:-26,s:32,sd:6}]);})();
/* graduation, waikiki, malibu: birds of the sea */
(function(){var s=lk(/r3\/dohenynight/);s.mask=(s.mask||[]).concat([{y:.90,p:[[954,571],[990,569],[991,546],[1018,542],[1023,514],[1028,514],[1031,542],[1057,546],[1057,569],[1093,571],[1086,595],[1046,603],[1056,629],[990,629],[999,603],[961,595]]}]);})();
fig(/n\/q18laxsec/,FLX);fig(/n\/q19laxgate/,FLX);fig(/n\/laxrain/,FLX);
(function(){var s=lk(/n\/q16canyon/);s.life.forEach(function(e){if(e.gond)e.ppl=1;});})();
/* ===== JAPAN ===== */
fig(/p\/109/,FST);
(function(){var f=find(/p\/112/),o=f.o,T=8.1,k=1.3,X=.462,Y=.668,q=.150;f.q[1]=S13(112,{asia:1,z:1.18,x:.06,cam:[[0,.10],[7,.12],[18,.17]],pm:q,cy:1,sun:[-.6,.2,.3],fs:o.fs,figs:FST,fall:null,A:[
 {n:'hao_coat',at:[3.4,X+.0035],y:Y,d:'p',end:3.35},{n:'gf_coat',at:[3.4,X+.0275],y:Y-.003,d:'p',end:3.35,ph:.3},
 {car:'hky_c',px:X+.018-.1248,y:.689,o:.50,pm:.128,d:'p',who:0,sh:0,sun:0,cl:616,mv:[[0,-60],[2,-31],[4.2,-8],[6.2,0],[13.4,0],[15.2,1.6],[18,9]],dr:{o:'hky_o',d:[700,1684,2668,3767,4736,5720],hw:140,y:[186,612],t:[6.7,11.0]},pax:{i:3,act:[[T,'hk_board',k]],from:T+1.45,end:99,mv:[[0,-.38],[T+.25,-.38],[T+1.5,-.26],[T+2.6,-.22]],sh:0}},
 {act:[[3.35,'hk_wait'],[T,'hk_board',k]],px:X,y:Y,d:'p',end:T+1.45,cut:1,fade:.001,mv:[[0,0],[T+.25,0],[T+.6,.14],[T+1.45,.68]],yv:[[0,.6083],[T+.35,.6083],[T+1.45,.4595],[18,.4595]],pv:[[0,q*1.18],[T+.35,q*1.18],[T+1.45,.1516],[18,.1516]]},
 p('p89_0',.30,.705,1,{pm:.156}),p('p89_4',.565,.70,-1,{pm:.155}),p('p89_1',.62,.71,-1,{pm:.157}),p('p89_7',.70,.665,-1,{pm:.149})],
 mask:[{y:.52,p:[[0,0],[2172,0],[2172,82],[0,82]]},{y:.555,p:[[142,60],[182,60],[182,404],[126,404],[126,392],[142,386]]},{y:.555,p:[[734,60],[770,60],[770,404],[730,404]]},{y:.555,p:[[1408,60],[1444,60],[1444,404],[1404,404]]},{y:.555,p:[[2004,60],[2040,60],[2040,404],[2000,404]]},{y:.555,p:[[264,320],[508,320],[508,404],[264,404]]},{y:.555,p:[[1656,320],[1900,320],[1900,404],[1656,404]]},{y:.53,p:[[268,82],[430,82],[430,140],[268,140]]},{y:.53,p:[[958,82],[1212,82],[1212,144],[958,144]]},{y:.53,p:[[1732,82],[1896,82],[1896,140],[1732,140]]}],
 crowd:[{d:'p',n:5,y:.80,dy:.03,pm:.175,keep:1,set:JP,seed:6}],life:[{fly2:'b_pig',n:2,x:900,y:150,v:24,s:19,sd:2,hz:1.35}],hy:.655});free(f.id);})();
add(/n\/hucherry/,[mvA('d_sika',.62,.868,-.75,10,{pm:.088})]);
add(/r3\/yalu/,[mvA('g_gull',.5,.93,.08,20)]);
add(/n\/kurashiki/,[p('p88_3',.52,.925,-1),p('p88_7',.30,.925,1)]);
add(/n\/wintersaijo/,[mvA('g_crow',.62,.868,.10,20),mvA('g_crow',.66,.872,-.07,20)]);
fig(/bg_campus/,['p88_0','p89_0','p88_4','p89_3']);
/* ===== things close to the camera: a tree trunk, a lamp, a letter box, a bicycle ===== */
var CB={post:[['139_7',1.55,1.22],['139_7',1.55,1.22],['139_5',1.45,1.20]],low:[['139_1',.40,1.10],['139_8',.40,1.10],['139_3',.40,1.10],['139_2',.40,1.10]]},CU={trunk:['138_0',1.35,1.18,.55],post:[['138_6',1.60,1.24],['138_11',1.55,1.22]],low:[['138_2',.40,1.12],['138_3',.27,1.10],['138_5',.27,1.10],['138_7',.40,1.12],['138_9',.40,1.12],['138_10',.32,1.10]]},CJ={post:[['139_10',1.75,1.26]],low:[['139_14',.36,1.10],['139_15',.40,1.12],['139_12',.44,1.12],['139_13',.38,1.10]]};
var qn=0;Object.keys(window.J32New||{}).forEach(function(id){J32New[id].forEach(function(q){if(q[1])q[1].J32D=q[0];});});each(function(o,id){if(o.road||o.drive||/^(s\/112|s\/133p|n\/q02line13|n\/checkin|n\/q07laxhall|n\/q18laxsec|n\/q19laxgate|n\/grandc|n\/subwayny|n\/t3|p\/94|s\/132|n\/q16canyon|n\/laxrain|p\/75|p\/109|n\/pier2|n\/q12pier|r3\/lajolla)/.test(o.go)||!o.fg)return;var C=id.charAt(0)==='B'?CB:id.charAt(0)==='U'?CU:CJ,dk=(o.glow||o.night||/^J2|osaka|osknight|kyoto|s\/116/.test(o.go))?'brightness(.36)':'brightness(.92)';qn++;
 o.fg.forEach(function(e){var c=e.k==='trunk'?(/dc|s\/130|r3\/park|vessel|nylib|r68|museum|reagan/.test(o.go)?['138_8',1.45,1.16,.9]:C.trunk):e.k==='post'?C.post[qn%C.post.length]:null;if(!c)return;e.k='cut';e.n=c[0];e.h=c[1];e.y=c[2];e.v=2.1;e.wx=c[3]||1;e.bl=2.4;e.f=dk+(c[0]==='138_6'?' saturate(.35)':'');delete e.c;delete e.w;});
 if(/s\/76|s\/78|dealer/.test(o.go)){o.fg=o.fg.filter(function(e){return e.k!=='cut';});return;}var L=/p\/92|p\/93|pasadena|museum|n\/dc|tower/.test(o.go)?C.low[2]:C.low[qn%C.low.length],P=o.fg.filter(function(e){return e.k==='cut'||e.k==='man';}).map(function(e){return e.t;}),T=[2.2,4,5.6,7.4,9.2,11,13,15],D=o.J32D||10,bt=null,bd=0;if(/s\/155|s\/129|q01gate|n_salvation|r3\/yalu|n\/seto|arcdusk/.test(o.go))return;T.forEach(function(t){if(t>D-1.5)return;var d=Math.min.apply(null,P.map(function(x){return Math.abs(x-t);}).concat([9]));if(d>bd){bd=d;bt=t;}});if(bt==null||bd<1.4)return;var hp=(o.A||[]).filter(function(q){return /^hao/.test(q.n||'');})[0],hs=(hp&&hp.d!=='p'?(o.fm||o.pm):(hp&&hp.pm||o.pm))*(hp&&hp.d!=='p'?1:(o.z||1)*(1-(o.up||0)));if(hs<.118){console.log&&(window.J32LOW=(window.J32LOW||[]).concat([o.go+' '+hs.toFixed(3)]));return;}o.fg.push({k:'cut',n:L[0],h:L[1],y:L[2],v:1.9,t:bt,f:dk,bl:2.6});});

each(function(o){var z=o.z||1,t=(1-1/z)*(o.cy==null?.5:o.cy)*724+(o.up||0)*560/z;(o.life||[]).forEach(function(e){if((e.fly2||e.heli)&&e.y<t+34)e.y=t+34+e.y*.35;});});
/* maskfix: a parked car in front hides everyone who walks or stands behind it */
(function(){var s=lk(/n\/historic/);console.log&&0;(s.mask||[]).forEach(function(m){m.y=Math.max(m.y,.93);if(m.p[0][0]>1380&&m.p[0][0]<1390){m.p=[[1385,605],[1386,590],[1389,580],[1390,560],[1395,552],[1410,537],[1414,531],[1432,526],[1450,522],[1480,520],[1520,521],[1545,526],[1560,533],[1582,545],[1600,556],[1613,559],[1650,565],[1668,573],[1676,584],[1677,605],[1674,618],[1390,618]];m.win=[[[1437,551],[1446,540],[1462,534],[1505,531],[1511,559],[1450,556]],[[1514,531],[1540,532],[1562,543],[1578,555],[1570,560],[1520,560]]];}});})();
/* uniqstu: fewer copies of the same classmate */
(function(){var a=lk(/s\/61/);a.crowd[0].set=['mo_sp','cn7','cn3','stu_gz2','cn10','cn4'];a.crowd[1].n=3;var b=lk(/s\/62/);b.crowd[0].n=5;b.crowd[0].st=9;b.crowd[0].set=['stu_gz1','cn8'];b.crowd[1].n=2;b.crowd[1].set=['stu_gz2','stu_gz1'];var c=lk(/s\/63/);c.crowd[0].set=['cn7','cn4','cn11','cn3','cn10','cn5','cn9','cn2'];})();
/* lastfix: no bench behind a parked car, no birds under the airport roof */
fig(/n\/psmid/,['p67_1','p67_3','p70_5','p67_2']);(function(){[/p\/109/,/p\/75/].forEach(function(r){var s=lk(r);s.life=(s.life||[]).filter(function(e){return !e.fly2;});});})();

/* winfix: only real windows go dark and light again */
(function(){var BAD={'n/wiltnight.webp':[8],'r3/dohenynight.webp':[2],'n/kyoto.webp':[0,2,4,5,6,7,8,9],'osaka.webp':[0,2,5],'r3/n_leavey.webp':[10],'n/midsaijo.webp':[1,2],'n/arcdusk.webp':[0,1,2]},TR={'n/arcdusk.webp':{3:[0,.27,0,0],4:[.05,.24,.10,.12]},'B5e.webp':{0:[.04,.22,.05,.05]}};
each(function(o){(o.life||[]).forEach(function(e){if(!e.winl||e.fx_)return;e.fx_=1;var B=BAD[o.go]||[],T=TR[o.go]||{};e.winl=e.winl.map(function(b,i){var t=T[i];if(!t)return b;var w=b[2]-b[0],h=b[3]-b[1];return [b[0]+w*t[0],b[1]+h*t[1],b[2]-w*t[2],b[3]-h*t[3]];}).filter(function(b,i){return B.indexOf(i)<0;});});});})();
lk(/s\/78/).win=62;lk(/p\/75/).win=54;lk(/r3\/freeway_x/).win=54;
/* rocks in front at La Jolla */
(function(){var o=lk(/r3\/lajolla/);o.mask=(o.mask||[]).concat([{y:.985,p:[[1729,682],[1753,672],[1766,661],[1797,646],[1833,629],[1859,620],[1882,618],[1892,620],[1903,621],[1917,617],[1940,610],[1971,599],[1997,596],[2022,591],[2050,591],[2050,682]]},{y:.985,p:[[0,571],[12,575],[29,588],[51,594],[74,598],[94,608],[111,620],[125,637],[135,649],[148,641],[169,633],[205,629],[246,633],[282,638],[307,647],[333,659],[353,672],[371,682],[0,682]]}]);})();
/* the steps at Fuxue are low: the wall a shadow could climb stands far behind them */
lk(/s\/155/).wy=.70;
/* castfix: people one remembers walk by at most twice in the whole country, far apart; the others take turns */
(function(){var ALL=[];for(var i=1;i<=28;i++)if(i!==16)ALL.push('us'+i);
var RARE={us20:[/s\/128/,/grandc/],us22:[/ktstreet/,/U37l/],us18:[/lastall/,/q15dtla/],us13:[/s\/76/,/laxrain/],us27:[/hollywood/,/vessel/],us5:[/U6\.webp/,/lajolla/]},SOME={us9:1,us3:1,us19:1,us26:1,us7:1,us28:1},last={},cnt={},no=0;
ALL.forEach(function(n,i){last[n]=-30+(i*11)%28;cnt[n]=0;});var isU=function(n){return /^us\d+$/.test(n||'')&&n!=='us29';};
each(function(o,id){if(id.charAt(0)!=='U'||!o.go)return;var used={},want=[];Object.keys(RARE).forEach(function(n){if(RARE[n].some(function(r){return r.test(o.go);}))want.push(n);});
 (o.A||[]).forEach(function(a){if(isU(a.n))a._us=1;});
 var cr=(o.crowd||[]).filter(function(c){return (c.set||[]).some(isU);}),fg=(o.fg||[]).filter(function(e){return e.k==='man'&&isU(e.n);}),A=(o.A||[]).filter(function(a){return isU(a.n);});if(!cr.length&&!fg.length&&!A.length)return;no++;
 var some=0;function pick(){if(want.length){var w=want.shift();used[w]=1;return w;}var air=/lax|hnl|kix|checkin|p\/75/.test(o.go);var P=ALL.filter(function(n){return !RARE[n]&&!used[n]&&(!SOME[n]||(cnt[n]<7&&no-last[n]>=5&&some<2))&&(n!=='us28'||air||/grandc|t3/.test(o.go));});if(!P.length)P=ALL.filter(function(n){return !RARE[n]&&!used[n];});if(!P.length)return 'us1';
  P.sort(function(a,b){return last[a]-last[b]||cnt[a]-cnt[b];});var n=P[0];used[n]=1;if(SOME[n])some++;return n;}
 var got=[];A.forEach(function(a){a.n=pick();got.push(a.n);delete a.h;});
 cr.forEach(function(c){var off=Math.floor((c.seed||0)*3),stu=c.set.filter(function(n){return !isU(n);});if(stu.length){c.set=c.set.map(function(n){if(!isU(n))return n;var m=pick();got.push(m);return m;});return;}
  var T=[];for(var j=0;j<c.n;j++){var stn=c.st===9||c.st!==0&&c.n>4&&j%4===1;T.push(stn&&o.figs&&o.figs.length?null:pick());}T.forEach(function(n){if(n)got.push(n);});c._T=T;c._off=off;});
 cr.forEach(function(c){if(!c._T)return;var rest=ALL.filter(function(n){return !RARE[n]&&!used[n]&&!SOME[n];}),r=0,M=c._T.map(function(n){return n||rest[r++]||'us1';}).concat(rest.slice(r)),k=M.length,S=[];M.forEach(function(n,j){S[(j+c._off)%k]=n;});c.set=S;delete c._T;});
 fg.forEach(function(e){e.n=pick();got.push(e.n);});
 got.forEach(function(n){last[n]=no;cnt[n]++;});});})();
/* the man close to the camera at the exam gate passes long before he turns in */
(lk(/n\/q01gate/).fg||[]).forEach(function(e){if(e.k==='man')e.t=5.4;});
/* one sees him through the windows of the green car, and the two cars on the road pass at a normal town speed */
(function(){var s=lk(/n\/B1n/);(s.mask||[]).forEach(function(m){if(m.p[0][0]!==1124)return;m.wa=.36;m.win=[[[1208.3,613],[1224.2,596.7],[1250,595.3],[1248.3,617.5],[1209.2,618]],[[1255.8,594.2],[1290,594.2],[1296.7,616.7],[1255.8,617.2]],[[1294.2,595.3],[1304,595],[1320,615.3],[1301.3,615.8]]];});
s.A.forEach(function(a){if(a.car==='silver'){a.v=9;a.c=1.9;}if(a.car==='graphite'){a.v=9.4;a.c=-3.3;}});
var u=lk(/U6\.webp/);u.mask=(u.mask||[]).filter(function(m){return m.p[0][0]!==1811;});})();
/* at the supermarket he strolls from the lawn to the trolleys, clear of both parked cars */
(function(){var s=lk(/U2l\.webp/);s.A.forEach(function(a){if(/^hao_/.test(a.n||'')&&a.c!=null&&!a.stand)a.sp=(a.sp||1)*.85;});})();
/* a second small boy in red stood behind the green car: a grandmother stands there now */
fig(/n\/B1n/,F03.map(function(n){return n==='p56b_6'?'p56b_4':n==='p56b_4'?'p56b_6':n;}));
/* a tall thing and a person close to the camera never pass right after each other */
each(function(o){var F=o.fg||[],T=F.filter(function(e){return /cut|trunk|post/.test(e.k)&&(e.k!=='cut'||(e.y||1.06)-e.h<.6);}),D=o.J32D||10;F.forEach(function(m){if(m.k!=='man')return;T.forEach(function(c){if(Math.abs(m.t-c.t)<1.28)m.t=c.t+2.2<D-.7?c.t+2.2:c.t-2.4;});});});
/* no wall close by, or a gap in it: the shadow stays on the ground there */
[/n\/q09elback/,/n\/vessel/,/n\/nylib/,/bg_pasadena/,/n\/psmid/].forEach(function(r){delete lk(r).wy;});lk(/U6\.webp/).wo=[610,1490];lk(/n\/q11ltokyo/).wo=[1190,1580];
})();
/* ---- Ninth pass, Beijing: one camera across the street, sizes from distances ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function lk(re){var r=null;each(function(o){if(!r&&re.test(o.go))r=o;});if(!r)console.log('missing',re);return r;}
function p(n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*7.3)%3};for(var k in o||{})a[k]=o[k];return a;}
/* [foot line of the measured thing, picture heights per metre there, how fast sizes change towards the camera] */
var G={'n/B1n':[.914,.078,2],'n/fuxue':[.785,.150,2.5],'s/155':[.9,.145,3.5],'n/B3n':[.80,.092,1.9],'ditan':[.905,.108,3],'n/panhut':[.696,.090,3],'n/historic':[.812,.112,5],'s/61':[.888,.188,2.4],'s/62':[.945,.150,1.5],'s/63':[.945,.172,2.2],'n/hutnight':[.845,.1404,3],'r3/wangfujing':[.925,.125,2.5],'n/dongcheng':[.90,.138,5],'n/q01gate':[.90,.124,4],'n/q03bift':[.90,.118,2.5],'n/subwayaut':[.803,.088,4],'n/t3':[.846,.084,5],'n/checkin':[.89,.145,2.2]};
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
each(function(o){var k=o.go.replace('.webp',''),g=G[k];if(!g)return;o.geo=g;var r=g[1]/o.pm;o.pm=g[1];(o.A||[]).forEach(function(a){if(a.d!=='p'||a.spr||a.sh===0||a.act&&a.act[0][1]==='pp_seller')return;if(a.car){return;}a.pm=geo(g,a.y);if(a.pv)a.pv=a.pv.map(function(e){return [e[0],e[1]*r];});});
 /* the man who leaned back with his newspaper stays at home */
 (o.crowd||[]).forEach(function(c){c.set=c.set.map(function(n){return n==='cn6'?'cn3':n;}).filter(function(n,i,L){return L.indexOf(n)===i;});});(o.fg||[]).forEach(function(e){if(e.n==='cn6')e.n='cn3';});});
lk(/n\/B1n/).zf=1.72;
/* kite: father points at it, mother shades her eyes */
(function(){var s=lk(/n\/B3n/);s.A=s.A.filter(function(a){return !/^(fa|mo)_/.test(a.n||'');});s.A.push(p('kt_dad',.475,.785,1,{ph:0,pm:geo(s.geo,.785)}),p('kt_mum',.515,.789,1,{ph:1.4,pm:geo(s.geo,.789)}));})();
/* the breakfast window: she stands in the shade of the roof, steam rises in front of her */
(function(){var s=lk(/n\/panhut/);s.A.forEach(function(a){if(a.act&&a.act[0][1]==='pp_seller'){a.tint='rgb(158,142,126)';}});})();
/* car wash */
(function(){var s=lk(/n\/dongcheng/);s.A.forEach(function(a){if(a.act&&a.act[0][1]==='dadwash'){a.act=[[0,'dadwash2']];a.px=.545;}});})();
/* the exam: his parents walk with him, stop before the gate and see him off; the camera stays with them */
(function(){var s=lk(/n\/q01gate/),g=s.geo;s.A=s.A.filter(function(a){return !(a.act&&/^(p51_5|p52b_6|p53_2|p53_0)$/.test(a.act[0][1]));});s.holdt=9.5;s.cam=[[0,0],[16,.03]];(s.pin||[]).forEach(function(e){e.h=1.5;});s.A.forEach(function(a){if(/^stu_/.test(a.n||'')&&!a._cr&&(a.px!=null?a.px:a.at?a.at[1]:0)<-.04){if(a.px!=null)a.px-=.07;else a.at[1]-=.07;a.v=a.v?.98:a.v;}});s.vh=.98;s.A.push({n:'fa_su',at:[9.3,.325],y:.897,pm:geo(g,.897),d:'p',ph:.35,sp:.915,end:9.3,keep:1},{act:[[9.3,'gk_dad']],px:.325,y:.897,pm:geo(g,.897),d:'p',fade:.04,cut:1},{n:'mo_su',at:[9.0,.353],y:.893,pm:geo(g,.893),d:'p',ph:.75,sp:.955,end:9.0,keep:1},{act:[[9.0,'gk_mum']],px:.353,y:.893,pm:geo(g,.893),d:'p',fade:.04,cut:1});})();
/* Line 13: glass in the doors, the people inside stay where they are */
(function(){var s=lk(/n\/q02line13/);s.A.forEach(function(a){if(a.car==='l13_c')a.dr.p='l13_p',a.pax=Object.assign({},a.pax,{k:1.2});if(a.pv)a.pv=[[0,.2043],[6.45,.2043],[7.35,.190]];});})();
/* under the Line 13 viaduct he walks on the near pavement, the others across the road */
(function(){var s=lk(/n\/metrocampus/);s.geo=[.874,.062,1e6];s.gm=s.fm=.146;s.vh=1.2;s.zf=1.22;s.A.forEach(function(a){if(a.n==='hao_olive')a.y=.888;});(s.fg||[]).forEach(function(e){if(e.n==='139_5')e.n='139_7';});})();
/* the two bicycle rides */
(function(){var s=lk(/n\/cbd/),b=lk(/^B5e/);
 function T(L,k){return L.map(function(t,i){return {k:k,t:t,d:k==='leaf'?6.6:6,c:'green'};});}
 s.ride={v:3.75,S:.215,y:.93,yk:.752,bz:1.25,by:.6975,bg:[['s/161a.webp',.752,159,0]],sun:[-.55,.20,.30],mark:[236,236,230],ma:.82,
  road:[[0,[70,71,76]],[.10,[84,84,90]],[.45,[92,92,97]],[1,[104,103,106]]],lanes:[36,31,21.5],lines:[26.6,26.2,16.9],rail:16.6,
  cars:[{n:'silver',D:33.5,v:-10,x:1,t:.4},{n:'taxi2',D:28.8,v:-9,x:1.0,t:3.0},{n:'white',D:33.5,v:-10.5,x:1,t:6.2},{n:'black',D:28.8,v:-9.5,x:1,t:9.3},{n:'graphite',D:33.5,v:-10,x:1,t:12.6},{n:'black',D:19,v:9.6,x:-.28,t:4.4},{n:'taxi2',D:19,v:9,x:-.28,t:10.8}],
  oth:[{n:'rd_a',D:15.2,v:3.95,x:.60,t:0},{n:'rd_d',D:15.3,v:3.2,x:1.10,t:3.2},{n:'rd_c',D:15.4,v:5.7,x:-.10,t:6.6},{n:'rd_b',D:15.2,v:3.05,x:1.12,t:9.2}]};
 s.fg=T([1.9,5.6,9.3,13.0],'trunk').concat(T([.6,3.9,7.7,11.2,14.9],'leaf'));
 b.ride={v:3.45,S:.215,y:.93,yk:.832,bz:1.10,by:.7965,night:1,bg:[['s/162.webp',.845,0,0],['B5e.webp',.829,300,0]],mark:[190,142,92],ma:.34,road:[[0,[58,34,18]],[.25,[70,42,23]],[.7,[52,31,18]],[1,[34,21,14]]],lanes:[],lines:[16.9],
  lamps:[231,1049,2060,3482],of:'blur(.5px) saturate(1.05)',cf:'brightness(.42) sepia(.55)',cars:[{n:'taxi2',D:19,v:8.6,x:-.28,t:3.4}],oth:[{n:'rd_b',D:15.2,v:3.0,x:.86,t:0},{n:'rd_a',D:15.3,v:2.95,x:1.12,t:5.4}]};
 b.fg=[{k:'trunk',t:3.1,d:6},{k:'trunk',t:7.6,d:6}];})();
/* nobody walks twice in one scene */
[[/n\/q01gate/,['cn2','cn5','cn1'],['cn4','cn12','cn9','cn11']],[/s\/63/,['cn1'],null]].forEach(function(e){var o=lk(e[0]),seen={},k=0;o.A.forEach(function(a){if(!/^stu_/.test(a.n||''))return;if(seen[a.n]&&e[1][k])a.n=e[1][k++];seen[a.n]=1;});if(e[2])(o.crowd||[]).forEach(function(c){c.set=e[2];});});
/* Dec 30: a pedaling rider past the car wash, and the kite inside the picture with the parents looking at it */
(function(){var s=lk(/n\/B1n/);s.A=s.A.filter(function(a){return a.spr!=='b1rider';});s.A.push(p('rd_d',-.52,.945,1,{ph:0,mv:[[0,0],[32,70.4]],pm:geo(s.geo,.945)}));
 var k=lk(/n\/B3n/);k.kite=[.385,56,.050];window.J32WIND['n/B3n.webp']=[2.6,0];k.A.forEach(function(a){(a.act||[]).forEach(function(e){if(/^kt_/.test(e[1]))a.dir=-1;});if(/^kt_/.test(a.n||''))a.dir=-1;});})();
/* the boy in pale green looked see-through against the stone lion, though he is solid against the stone: darker clothes there */
(function(){var o=lk(/s\/63/);(o.crowd||[]).forEach(function(c){if(c.set)c.set=c.set.map(function(n){return n==='cn5'?'cn11':n;});});})();
})();


/* ---- Ninth pass, United States, first half ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function fd(re){var r=null;each(function(o,id,q,i){if(!r&&re.test(o.go))r={o:o,q:q};});if(!r)console.log('missing',re);return r;}
function lk(re){return fd(re).o;}
function p(n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*7.3)%3};for(var k in o||{})a[k]=o[k];return a;}
/* foot line of the measured thing, picture heights per metre there, change towards the camera */
var G={'n/q05laxout':[.822,.093,2.5],'U2l':[.805,.100,2],'U3e':[.80,.104,3],'n/q08elmonte':[.815,.1275,2],'n/q09elback':[.905,.155,2.6],'s/128':[.893,.108,2.4],'s/131':[.90,.165,2.5],'n/dohday':[.945,.115,2],'U6':[.862,.172,1.4],'n/q07laxhall':[.845,.180,2.2],'p/75':[.85,.128,1.8],'n/dealer4':[.80,.145,2.2],'n/lastall':[.805,.150,2],'s/129':[.955,.118,3.1],'n/midlot':[.865,.135,2],'n/tower':[.905,.090,2.2],'U20n':[.90,.104,2.2],'n/dc':[.918,.104,2.2]};
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
window.J32Geo15=G;
each(function(o){var k=o.go.replace('.webp',''),g=G[k];if(!g)return;o.geo=g;o.geo2=1;var r=g[1]/o.pm;o.pm=g[1];(o.A||[]).forEach(function(a){if(a.d!=='p'||a.spr||a.car)return;a.pm=geo(g,a.y);if(a.pv)a.pv=a.pv.map(function(e){return [e[0],e[1]*r];});});});
/* streets where he walks on the near pavement and the plate is across the road */
[/n\/ktstreet/,/n\/wiltnight/,/n\/wilshire/].forEach(function(r){var s=lk(r);s.geo=[.95,s.pm,1e6];s.gm=s.fm;s.vh=1.2;s.zf=s.zf||Math.max(1.03,.40/(s.fm*1.78));});
/* Santa Monica: he walks on the pavement, the friends sit at the wall, the birds are gulls of 60 cm */
(function(){var s=lk(/^U6\.webp/),g=s.geo;s.A=s.A.filter(function(a){return !(a.act&&/^(pp_eat|g_gull)$/.test(a.act[0][1]));});s.A.forEach(function(a){if(a.n==='hao_su'){a.y=.838;a.pm=geo(g,a.y);}if(a.act&&a.act[0][1]==='d_gold'){a.y=.846;a.pm=geo(g,a.y);}});s.crowd.forEach(function(c){c.y=.832;c.dy=.012;});
 s.A.push(p('tb_us',.300,.806,1,{pm:geo(g,.806)}),p('g_gull',.415,.822,1,{pm:geo(g,.822)*.62,mv:[[0,0],[16,3.2]]}),p('g_gull',.445,.829,-1,{pm:geo(g,.829)*.62,mv:[[0,0],[16,-2.4]]}));s.go='s/183.webp';
 s.life.forEach(function(e){if(e.fly2)e.s=(e.s||26)*.62;});})();
/* arrivals: father with his case, elbow bent */
(function(){each(function(o){(o.A||[]).forEach(function(a){if(a.n==='hao_fa')a.n='us_fa';});});})();
/* the terminal kerb: a shorter greeting, then the van leaves with everybody seated */
(function(){var f=fd(/p\/75/),s=f.o,g=s.geo;f.q[0]=14;s.cam=[[0,.06],[4.4,.12],[8.2,.135],[9.6,.15],[14,.40]];s.win=40;
 s.A=s.A.filter(function(a){return !(a.car||a.n==='hao_su'||a.n==='us_fa'||a.n==='hao_mo'||a.act&&a.act[0][1]==='lax_meet');});
 var pm=geo(g,.85);s.A.push({n:'us_fa',at:[4.3,.3385],y:.85,pm:pm,d:'p',end:4.25,sp:1},{n:'hao_mo',at:[4.3,.361],y:.847,pm:pm,d:'p',ph:.4,end:4.25,sp:1.03},{n:'hao_su',at:[4.3,.386],y:.85,pm:pm,d:'p',dir:-1,end:4.25},{act:[[4.25,'lax_meet',1.12]],px:.33,y:.85,pm:pm,d:'p',end:8.35,cut:1,fade:.001},
  {car:'sie',sw:[[0,'sie_o'],[8.3,'sie']],px:.545,y:.905,pm:.146,d:'p',mv:[[0,0],[9.0,0],[10.2,.9],[11.4,3.6],[12.6,8.1],[14,15.2]],dk:.80,who:[['st_him',.28,.15,.93,8.3],['st_dad',.12,.17,.98,8.3],['st_mum',-.86,.20,.98,8.3]]},
  {car:'taxius',at:[5.9,.5],v:8.2,y:.975,pm:.162,d:'p'},{car:'suv',at:[2.0,.45],v:8.8,y:.975,pm:.162,d:'p'},{car:'coach',at:[8.3,.44],v:11,y:.985,pm:.166,d:'p'},{car:'white',at:[12.2,.40],v:9,y:.975,pm:.162,d:'p'});})();
/* the car dealer: his parents come in with him, walk on past him and take pictures in front of the car */
(function(){var f=fd(/n\/dealer4/),s=f.o,g=s.geo;f.q[0]=20;s.cam=[[0,.065],[5.2,.165],[12,.215],[20,.262]];
 s.A.forEach(function(a){if(a.act&&/^(key_acc|acc_wait)$/.test(a.act[0][1])||a.n==='hao_olive')a.pm=geo(g,.80);if(a.car==='accord_d')a.pm=.131;if(a.car==='van')a.pm=.115;});
 s.A=s.A.filter(function(a){return !(a.act&&/^(dad_look|mum_photo)$/.test(a.act[0][1]));});
 var y1=.823,y2=.817;s.A.push({n:'fa_su',at:[12.6,.715],y:y1,pm:geo(g,y1),d:'p',end:12.6,ph:.35,keep:1},{act:[[12.6,'dad_look']],px:.715,y:y1,pm:geo(g,y1),d:'p',dir:-1,fade:.05,cut:1},{n:'mo_su',at:[11.6,.612],y:y2,pm:geo(g,y2),d:'p',end:11.6,ph:.7,keep:1},{act:[[11.6,'mum_photo']],px:.612,y:y2,pm:geo(g,y2),d:'p',fade:.05,cut:1});})();
/* Salvation Mountain: the visitors stand and look, and one walks */
(function(){var s=lk(/n_salvation/);s.A=s.A.filter(function(a){return !/^us/.test(a.n||'');});[['p67_1',.300,.783,1,.040],['p67_3',.318,.784,-1,.040],['p69_4',.405,.792,1,.043],['p67_6',.660,.800,-1,.047],['p70_2',.690,.801,1,.047],['p67_2',.560,.790,-1,.042]].forEach(function(e){s.A.push(p(e[0],e[1],e[2],e[3],{pm:e[4]*.74}));});})();
/* the freeway: other vehicles pass in front, two people sit in the tow truck */
(function(){var s=lk(/freeway_x/),k=0,V=['v_van','v_garb','v_box'],PM=[.146,.140,.150];s.A.filter(function(a){return a.car==='coach';}).sort(function(a,b){return a.at[0]-b.at[0];}).forEach(function(a){a.car=V[k];a.pm=PM[k];delete a.tone;k++;});
 s.A.forEach(function(a){if(a.car==='tow_l'){a.who=(a.who||[]).filter(function(e){return !/^(drv|px_|car_)/.test(e[0]);});a.who=[['st_tow',.20,.16,.94],['st_him2',.06,.18,.94,14.4]];a.dk=.74;}});})();
/* the Mazda: he hands over the key, walks round the back, gets in on the far side and drives off */
(function(){var f=fd(/s\/78/),s=f.o;f.q[0]=18;fd(/^U2l/).q[0]=32;window.J32Free=window.J32Free||{};J32Free.U2=1;J32Free.U23=1;s.fz=1.10;s.win=44;s.cam=[[0,0],[3.4,.01],[8.4,.045],[11.4,.17],[14.2,.20],[18,.31]];
 s.A=[{car:'bmw_w',px:.150,y:.985,pm:.2,d:'p',mv:[[0,-8.5],[1.6,-3.4],[2.8,-.4],[3.3,0]],who:[['drv_olive',0,0,1,0,3.6]]},
  {car:'mz_r',px:.660,y:.985,pm:.2,d:'p',mv:[[0,0],[14.4,0],[15.5,1.1],[16.6,4.2],[18,10.2]],who:[['drv_olive',0,0,1,14.05]]},
  {act:[[3.6,'key_bmw',1.7]],px:.415,y:.895,d:'p',end:8.5,cut:1,fade:0,pm:.19},{act:[[0,'bmw_wait']],px:.415,y:.895,d:'p',end:3.63,pm:.19},{act:[[8.5,'bmw_wait']],px:.415,y:.895,d:'p',cut:1,fade:.03,pm:.19},
  {n:'hao_olive',at:[8.5,.372],t0:8.5,end:11.5,y:.888,pm:.189,d:'p',ph:.05,fi:0,sp:1.08},
  {act:[[11.5,'getin',1.25]],px:.655,y:.888,d:'p',end:14.05,cut:1,fade:0,pm:.189,yv:[[0,.888],[12.3,.888],[13.4,1.0],[14.1,1.006]],sh:0},
  {car:'v_van',at:[3.6,.33],v:15,y:1.2,pm:.262,d:'p'}].concat(s.A.filter(function(a){return !(a.car||a.act&&/bmw/.test(a.act[0][1]));}));})();
/* Las Vegas: the whole sign is in the picture */
lk(/s\/129/).zf=1.36;
})();
/* ---- Tenth pass, United States, second half ---- */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function lk(re){var r=null;each(function(o){if(!r&&re.test(o.go))r=o;});if(!r)console.log('missing',re);return r;}
function st(n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*7.3)%3};for(var k in o||{})a[k]=o[k];return a;}
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
/* his size against doors, rails and cars of each picture: factor on the old scale */
var K={'n/pier2':1,'bg_pasadena.png':1.03,'r3/pasadena':1.05,'p/92':1.03,'p/93':1,'U33e':1.12,'n/q11ltokyo':1.03,'n/r68':1.12,'r3/museum':1.05,'n/grandc':1,'n/subwayny':1.17,'r3/park':1.03,'n/vessel':1.03,'n/nylib':1.03,'U37l':1.05,'r3/dohenynight':1.06,'r3/reagan':1,'n/psmid':1.03,'n/q17airmus':1.17,'r3/lajolla':1.02,'n/laxrain':1.08,'n/q18laxsec':1.15,'n/q19laxgate':1.08,'n/arcbg':1.02};
each(function(o){var k=o.go.replace('.webp',''),f=K[k];if(!f||o.geo)return;var m=(o.A||[]).filter(function(a){return !a.car&&!a.spr&&!a.act&&!a.prop&&a.d==='p'&&!a.pm;})[0],y=m?m.y:.92,g=[y,o.pm*f,2.2],r=f;o.geo=g;o.geo2=1;o.pm=g[1];
 (o.A||[]).forEach(function(a){if(a.d!=='p'||a.spr||a.car||a.prop)return;if(a.pm)a.pm*=r;else a.pm=geo(g,a.y);if(a.pv)a.pv=a.pv.map(function(e){return [e[0],e[1]*r];});});});
/* more people stay where they are, fewer walk */
each(function(o,id){if(!/^U(2[4-9]|3|4)/.test(id))return;o.stat=1;(o.crowd||[]).forEach(function(c){if(c.n>5)c.n=Math.max(5,Math.round(c.n*.8));});});
/* Philadelphia, drawn again at the size it is seen */
(function(){var s=lk(/s\/130/),g=[.87,.210,2.4];s.go='s/190.webp';s.z=1;s.zf=1.03;s.x=.01;s.geo=g;s.geo2=1;s.pm=geo(g,.913);s.life=[];
 s.A=[{n:'hao_olive',c:.5,y:.913,d:'p',dir:1},st('p69_5',.335,.885,1,{pm:geo(g,.885)}),st('st_sketch',.62,.893,-1,{pm:geo(g,.893)})];s.crowd=(s.crowd||[]).slice(0,1).map(function(c){c.n=5;c.y=.90;c.dy=.012;c.d='p';return c;});})();
/* the pier, seen from the sea through a long lens */
(function(){var s=lk(/q12pier/),g=[.548,.1125,1e6];s.go='s/191.webp';s.z=1.1;s.zf=1.236;s.cy=.5;s.amb=[190,152,138];s.x=.005;s.pm=g[1];s.geo=g;s.fg=[];s.figs=[];s.glow=[[652,1,88,null,392],[1793,1,88,null,392]];s.life=[{sea:'s_191',y:[284,724],amp:.62,n:320,gl:.16},{fly2:'b_gull',n:3,x:1500,y:210,v:-20,s:22,sd:5}];
 s.A=[{n:'hao_su',c:.5,y:.551,d:'p',dir:1},st('st_fish',.105,.533,-1),st('st_selfie',.345,.541,1),st('st_ice',.705,.533,1),{n:'us4',px:.93,y:.543,d:'p',dir:-1,ph:.3},{n:'us12',px:.60,y:.546,d:'p',dir:-1,ph:.6}];s.crowd=[];s.A.push({prop:'rail_pier',px:.5,y:.5665,hm:1.12,pm:.1125,d:'p'});})();
/* Honolulu: he comes up to her, they hug for real, then both drive off in the grey Mustang */
(function(){var s=lk(/p\/98/),y=.78,X=.392;s.stat=1;delete s.wy;s.pm=.126;s.cam=[[0,.06],[6.2,.115],[13,.15],[18,.33]];
 s.A=s.A.filter(function(a){return !(a.act&&/^hnl/.test(a.act[0][1]))&&a.n!=='hao_su'&&a.car!=='coach';}).concat([
  {act:[[0,'hnl_her']],px:X,y:y,pm:.126,d:'p',end:5.6,cut:1,keep:1},{n:'hao_su',at:[5.6,X-.0205],y:y,pm:.126,d:'p',end:5.6,keep:1},{act:[[5.6,'hnl_hug']],px:X,y:y,pm:.126,d:'p',end:13.62,cut:1,fade:.001,keep:1},
  {car:'v_box',at:[13.6,.40],v:10,y:1.0,pm:.185,d:'p'}]);})();
/* groups who sit, draw, fish and take pictures */
[[/r3\/hollywood/,[['st_selfie',.70,.893,-1]]],[/n\/pier2/,[['st_fish',.60,.895,-1],['p69_5',.33,.90,1]]],[/n\/arcbg/,[['st_mumkid',.62,.875,1]]],[/bg_pasadena/,[['st_sketch',.50,.90,1]]],[/p\/92/,[['st_ice',.42,.85,1]]],[/r3\/waikiki/,[['st_selfie',.62,.855,1]]],[/U33e/,[['st_ice',.72,.815,1]]],[/n\/r68/,[['st_old',.28,.80,1]]],[/r3\/park/,[['st_chess',.40,.875,1],['st_old',.70,.872,1]]],[/n\/vessel/,[['st_selfie',.45,.91,-1]]],[/n\/nylib/,[['st_sketch',.52,.915,-1]]],[/U37l/,[['st_mumkid',.55,.82,1]]],[/r3\/reagan/,[['st_old',.52,.875,1]]],[/r3\/lajolla/,[['st_sketch',.40,.885,-1],['st_mumkid',.66,.89,1]]]].forEach(function(e){var s=lk(e[0]);if(!s)return;e[1].forEach(function(b){var o={};if(s.geo)o.pm=geo(s.geo,b[2]);s.A.push(st(b[0],b[1],b[2],b[3],o));});});
/* Dec 30: nothing large passes in front of the hug in Honolulu */
(function(){var s=lk(/p\/98/);s.A=s.A.filter(function(a){return !(a.car==='taxius'||a.car==='v_box');});})();
})();
/* ---- Tenth pass, Japan ---- */
(function(){
N.J8=[[32,{mod:'truck'}]];
var SW={p88_6:'jp_post',p89_0:'jp_suit',p88_1:'jp_map'};
for(var id in N)if(/^J/.test(id))N[id].forEach(function(q){var s=q[1];if(!s||typeof s!=='object'||!s.go)return;s.stat=1;
 if(s.figs)s.figs=s.figs.map(function(n){return SW[n]||n;});
 (s.A||[]).forEach(function(a){if(a.act)a.act=a.act.map(function(e){return SW[e[1]]?[e[0],SW[e[1]]].concat(e.slice(2)):e;});});
 (s.crowd||[]).forEach(function(c){if(c.n>5&&c.d==='p')c.n=6;});});
/* the campus in spring, two new stretches of street, each twice as long as the picture shows */
function lk(re){var r=null;N&&Object.keys(N).forEach(function(id){N[id].forEach(function(q){var o=q[1];if(!r&&o&&o.go&&re.test(o.go))r=o;});});return r;}
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
[[/hucherry/,'s/201.webp',[.84,.190,1.7],.842,.03],[/bg_campus/,'s/202.webp',[.93,.202,2.0],.935,.06]].forEach(function(e,k){var s=lk(e[0]),g=e[2];s.go=e[1];s.z=1;s.zf=1.06;s.cy=1;s.x=e[4];s.geo=g;s.geo2=1;s.pm=g[1];delete s.ob;s.fg=(s.fg||[]).filter(function(a){return a.k==='leaf';});
 (s.A||[]).forEach(function(a){if(/^hao/.test(a.n||'')){a.y=e[3];delete a.pm;}});(s.crowd||[]).forEach(function(c){c.n=5;c.y=e[3]-.012;c.dy=.012;delete c.pm;});
 var S=k?[['jp_suit',.30,.905,1],['p89_3',.47,.915,1],['p89_2',.487,.912,-1]]:[['p89_4',.375,.80,1],['jp_post',.60,.80,1]];S.forEach(function(b){s.A.push({act:[[0,b[0]]],px:b[1],y:b[2],d:'p',dir:b[3],ph:b[1]*5%3,pm:geo(g,b[2])});});});
/* Dec 30: no deer on the campus, and winter clothes on the frozen river */
[/s\/201/,/s\/202/].forEach(function(r){var s=lk(r);s.A=s.A.filter(function(a){return !(a.act&&/^d_sika$/.test(a.act[0][1]));});});
lk(/r3\/yalu/).figs=['p88_0','jp_map','p88_4','jp_post'];
})();
/* ==== changes.js start ==== */
/* United States, first half: Tianshi's notes of Dec 30. One block per scene, in film order. Runs last, so it wins over everything above it.
   px = place across the background 0..1, y = foot line 0..1. P(sheet, px, y, dir) puts somebody down at the right size for that spot. */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function lk(re){var r=null;each(function(o){if(!r&&re.test(o.go))r=o;});if(!r)console.log('missing',re);return r;}
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
function P(s,n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*7.3)%3};if(s.geo)a.pm=geo(s.geo,y);for(var k in o||{})a[k]=o[k];return a;}
function add(s){for(var i=1;i<arguments.length;i++)s.A.push(arguments[i]);}
function drop(s,re){s.A=s.A.filter(function(a){return !(a.act&&re.test(a.act[0][1]));});}
/* fewer walkers: n of them, nobody standing among them by chance */
function walkers(s,n,set){s.crowd=(s.crowd||[]).filter(function(c){return n>0;}).map(function(c,i){var k={};for(var z in c)k[z]=c[z];k.n=i?Math.min(n,2):n;k.st=0;if(set)k.set=set;return k;});s.stat=0;}

/* ---- for the whole half ---- */
var US1=/q05laxout|p\/72|U2l|U3e|q08elmonte|q09elback|s\/128|s\/131|dohday|s\/183|q07laxhall|p\/75|dealer4|lastall|s\/129|s\/76|U10be|U11e|mojave|salvation|joshua|s\/134a|ktstreet|wiltnight|midlot|n\/tower|malibu|wilshire|leavey|U20n|freeway_x|n\/dc|s\/78/;
each(function(s){if(!US1.test(s.go))return;
 /* us14 (beard, checked shirt) and us22 (tall white hat): their arms never swing. Nobody uses them here any more */
 (s.crowd||[]).forEach(function(c){c.set=c.set.filter(function(n){return !/^us(14|22|9|20)$/.test(n);});});
 /* the guitar player, the man with the camera and the still boy with the board come only where they are put by hand */
 if(s.figs)s.figs=s.figs.filter(function(n){return !/^p67_(2|3|6)$/.test(n);});
 /* nobody walks close past the camera, cut off at the waist */
 if(s.fg)s.fg=s.fg.filter(function(e){return e.k!=='man';});});
/* three trunks close to the camera hid him for 0.4 to 0.75 seconds: slim lamp posts instead, so he is covered for a moment only */
[[/^s\/183/,/^138_0$/,'138_6'],[/n\/dc/,/^138_8$/,'138_6'],[/^s\/129/,/^138_0$/,'138_11']].forEach(function(e){var s=lk(e[0]);s.fg=s.fg.map(function(f){if(f.k!=='cut'||!e[1].test(f.n))return f;var g={};for(var k in f)g[k]=f[k];g.n=e[2];return g;});});
/* wind in every tree. Masks in wind/ (red = leaves, water, flags); trunks, walls and poles are left out */
[['U2l',2.6],['U3e',3.2],['n/q08elmonte',3.2],['n/q09elback',3.2],['s/183',3.6],['n/q07laxhall',2.2],['p/75',3.8],['n/dealer4',3.4],['n/lastall',2.8],['n/q05laxout',3.4],['n/ktstreet',3.2],['n/wiltnight',3],['n/midlot',3],['n/tower2',4.6],['n/wilshire',3.4],['r3/n_leavey',2.8],['U20n',1.8],['r3/freeway_x',3],['n/dc',3],['n/dohday',3.4]].forEach(function(e){J32WIND[e[0]+'.webp']=[e[1],0];});

/* 0:16 the terminal at dusk. 0:19: the man on the right is a traveller who holds something */
(function(){var s=lk(/n\/q05laxout/);walkers(s,0);
 add(s,{n:'us4',at:[3,.485],y:.815,d:'p',ph:.3,pm:geo(s.geo,.815)},P(s,'p70_5',.435,.812,-1),P(s,'p70_7',.30,.811,1),{n:'us28',at:[3,.245],y:.812,d:'p',dir:-1,ph:.6,pm:geo(s.geo,.812)});})();
/* 0:31 the street at night. 0:38: a boy rolls his skateboard to and fro */
(function(){var s=lk(/^U2l/);walkers(s,2);s.A[0].sp=.76;s.A[0].c=.5;
 add(s,P(s,'s_skate',.226,.797,1,{ph:0}),P(s,'s_grocer',.655,.795,-1,{ph:3}),P(s,'p69_0',.545,.79,1));})();
/* 1:03 */
(function(){var s=lk(/^U3e/);walkers(s,1);add(s,P(s,'p69_6',.29,.765,1),P(s,'p69_1',.335,.768,-1));})();
/* 1:17 */
(function(){var s=lk(/n\/q08elmonte/);add(s,P(s,'p69_7',.395,.79,1),{n:'us18',at:[8,.62],y:.80,d:'p',dir:-1,ph:.2,pm:geo(s.geo,.80)});})();
/* 1:36 */
(function(){var s=lk(/n\/q09elback/);walkers(s,1);s.A[0].sp=.79;add(s,P(s,'p67_5',.335,.875,1));})();
/* 1:55 */
(function(){var s=lk(/^s\/128/);walkers(s,2);})();
/* 2:11 the campus */
(function(){var s=lk(/^s\/131/);walkers(s,2,['us2','us21','us11','us15','us8']);})();
/* 2:21 the fountain runs, the cleaner sweeps the brick path beside the bench */
(function(){var s=lk(/n\/dohday/);walkers(s,2);drop(s,/^(g_pig|p69_7)$/);
 s.life=[{fount:[1014,508,548,50,600,122],n:460}];
 add(s,P(s,'s_sweep',.645,.928,1),P(s,'g_pig',.375,.94,1,{mv:[[0,0],[8,.64]],pm:.10}));})();
/* 2:29 Santa Monica */
(function(){var s=lk(/^s\/183/);walkers(s,2);add(s,P(s,'p69_5',.60,.808,-1));})();
/* 2:45 the arrivals hall */
(function(){var s=lk(/n\/q07laxhall/);walkers(s,3,['us28','us4','us6','us10','us15','us25']);})();

/* 2:52 the kerb. Greeting; a delivery van passes and when it is gone he stands at the open boot; he bends, takes the silver case and lifts it in (3:00); his parents walk to the doors on the
   pavement side; the coach passes three seconds later than before, and then the van leaves with all three */
(function(){var s=lk(/^p\/75/),pm=.128,y=.85,T0=2.4,TL=5.65,TG=10.85;s.cam=[[0,.05],[2.4,.105],[6.5,.135],[11.4,.14],[12.6,.155],[14,.30]];s.win=40;s.crowd=[{d:'p',n:2,y:.812,dy:.02,pm:.112,set:['us6','us15','us28','us4'],seed:3,st:0}];
 s.A=s.A.filter(function(a){return a.act&&/^p70_/.test(a.act[0][1]);});
 s.A.push({n:'us_fa',at:[T0,.3385],y:y,pm:pm,d:'p',end:T0-.05,sp:1,ph:.35},{n:'hao_mo',at:[T0,.361],y:.847,pm:pm,d:'p',ph:.33,end:T0-.05,sp:1.03},{n:'hao_su',at:[T0,.386],y:y,pm:pm,d:'p',dir:-1,end:T0-.05,ph:.38},
  {act:[[T0-.05,'lax_meet',1.3]],px:.33,y:y,pm:pm,d:'p',end:TL,cut:1,fade:0},
  {car:'v_van',at:[TL,.365],v:8,y:.985,pm:.170,d:'p'},
  {n:'us_fa',at:[TL,.352],t0:TL,y:.846,pm:pm,d:'p',end:10.2,sp:1},{n:'mo_su',at:[TL,.372],t0:TL,y:.843,pm:pm,d:'p',ph:.4,end:9.9,sp:1.05,keep:1},
  {act:[[TL,'s_load']],px:.3935,y:.890,pm:.146,d:'p',end:TG,cut:1,fade:0,sh:.4},
  {n:'hao_su',at:[TG,.394],t0:TG,y:.886,pm:.146,d:'p',end:12.7,ph:.28,sp:1.1},
  {car:'sie',sw:[[0,'sie_o'],[11.35,'sie']],px:.545,y:.905,pm:.146,d:'p',mv:[[0,0],[12.4,0],[13.1,.5],[14,3.6],[15,9]],dk:.80,who:[['st_him',.28,.15,.93,12.1],['st_dad',.12,.17,.98,9.9],['st_mum',-.86,.20,.98,9.6]]},
  {car:'suv',at:[.9,.45],v:8.8,y:.975,pm:.162,d:'p'},{car:'coach',at:[11.45,.44],v:12.5,y:.985,pm:.166,d:'p'});
 window.J32Me=(function(f){return function(a){return a.act&&a.act[0][1]==='s_load'?true:f(a);};})(window.J32Me);})();

/* 3:06 the car dealer. The car stands still, the camera follows him in, rests while his mother takes a photo of his father in front of the car (3:23), then goes on with him */
(function(){var s=lk(/n\/dealer4/),g=s.geo,y1=.842,y2=.838;walkers(s,0);s.cam=[[0,.03],[4.6,.12],[7.5,.15],[15,.158],[16.4,.18],[20,.29]];s.win=36;
 s.A=s.A.filter(function(a){return a.car;});s.A.forEach(function(a){delete a.v;});
 var y=.80,pm=geo(g,y);
 s.A.push({n:'hao_olive',at:[3.6,.395],y:y,d:'p',end:3.6,pm:pm,ph:.18},{act:[[0,'acc_wait']],px:.395,y:y,d:'p',end:3.6,cut:1,pm:pm,idle:.7},{act:[[3.6,'key_acc',1.05]],px:.395,y:y,d:'p',from:3.6,end:15.2,cut:1,fade:0,pm:pm,idle:.7},
  {act:[[3.6,'key_acc',1.05]],px:.395,y:y,d:'p',from:15.2,cut:1,fade:0,pm:pm,idle:.7,box:[.424,1]},{n:'hao_olive',at:[15.2,.395],t0:15.2,y:y+.004,d:'p',pm:pm,ph:.26},
  {n:'fa_su',at:[9.4,.655],y:y1,pm:geo(g,y1),d:'p',end:9.4,ph:.21,keep:1},{act:[[9.35,'s_dad']],px:.655,y:y1,pm:geo(g,y1),d:'p',dir:-1,from:9.35,fade:.25,cut:1},
  {n:'mo_su',at:[8.6,.502],y:y2,pm:geo(g,y2),d:'p',end:8.6,ph:.73,keep:1},{act:[[8.55,'s_mum',.95]],px:.502,y:y2,pm:geo(g,y2),d:'p',from:8.55,fade:.12,cut:1});})();
/* 3:26 */
(function(){var s=lk(/n\/lastall/);walkers(s,2);})();
/* 3:43 Las Vegas: the one man with a camera of this half */
(function(){var s=lk(/^s\/129/);walkers(s,2);add(s,P(s,'p67_3',.43,.95,1));})();
/* 3:53 San Francisco */
(function(){var s=lk(/^s\/76/);walkers(s,2);})();

/* 4:36 the painted hill. 4:40 the camera ran past the end of the picture, so everybody slid; 4:53 he walked on the spot. Now he walks 7.7 m, takes his photo, and walks on, and the camera goes with him as far as the picture reaches */
(function(){var s=lk(/n_salvation/),x0=.46;s.cam=[[0,.0],[6.5,.17],[12,.185],[18,.318]];s.win=40;
 s.A.forEach(function(a){if(a.at)a.at=[a.at[0],x0];if(a.act&&a.act[0][1]==='snap_cam')a.px=x0;});
 s.A=s.A.filter(function(a){return !(a.act&&/^p/.test(a.act[0][1]));});
 [['p67_1',.300,.783,1,.040],['p69_1',.318,.784,-1,.040],['p69_4',.405,.792,1,.043],['p69_0',.660,.800,-1,.047],['p69_6',.690,.801,1,.047],['p69_5',.560,.790,-1,.042]].forEach(function(e){s.A.push(P(s,e[0],e[1],e[2],e[3],{pm:e[4]*.74}));});})();
/* 5:08 Joshua Tree. 5:12: the birds are the farthest thing, so they are painted first and pass behind the trees */
(function(){var s=lk(/^s\/134a/);s.life=s.life.filter(function(e){return e.fly2;}).concat(s.life.filter(function(e){return !e.fly2;}));})();

/* 5:24 Koreatown by day. 5:28: a cook turns burgers at his grill, a woman in blue eats at a small table. px counts along the near pavement */
(function(){var s=lk(/n\/ktstreet/),near=function(n,x,y,d,o){var a={act:[[0,n]],px:.02+x/3.9,y:y,d:'f',dir:d,ph:(x*3.1)%4};for(var k in o||{})a[k]=o[k];return a;};
 s.crowd=[{d:'p',n:3,y:.89,dy:.008,set:['us6','us12','us21','us24'],seed:4,st:0},{d:'f',n:1,y:.935,dy:.01,set:['us25'],seed:6,st:0}];
 s.A=s.A.filter(function(a){return a.n!=='us22';});s.A.push(near('s_taco',2.02,.930,1),near('s_cafe',2.95,.928,-1),near('p69_0',.72,.932,1));
 s.fg.forEach(function(e){if(e.k==='leaf')e.c='green';});})();
/* 5:34 the same quarter at night: the one guitar player of this half */
(function(){var s=lk(/n\/wiltnight/);s.crowd=[{d:'p',n:3,y:.89,dy:.008,set:['us6','us11','us17','us23'],seed:14,st:0},{d:'f',n:2,y:.935,dy:.012,set:['us12','us15'],seed:9,st:0}];
 s.A.push({act:[[0,'p67_6']],px:.31+2.35/3.9,y:.932,d:'f',dir:-1,ph:1.2});})();
/* 5:44 the lot at midnight: the string of lamps glimmers */
(function(){var s=lk(/n\/midlot/),B=[[114,203],[189,225],[265,241],[340,252],[411,258],[475,260],[559,253],[588,247],[652,254],[712,260],[775,263],[831,262],[860,261],[919,254],[978,245],[1032,232],[1092,232],[1136,244],[1187,252],[1217,259],[1274,261],[1321,264],[1375,263],[1431,260],[1480,252],[1518,246],[1583,250],[1636,254],[1694,251],[1754,244],[1815,234],[1880,219],[1948,197]];walkers(s,1);s.life=(s.life||[]).concat([{bulbs:B}]);})();
/* 6:00 Pepperdine, on a picture with twice as many pixels, so all measures in picture pixels are doubled */
(function(){var s=lk(/n\/tower/);s.go='n/tower2.webp';walkers(s,2);s.life=[{sea:'n_tower2',y:[722,940],amp:.7,gl:.2}];s.mask.forEach(function(m){m.p=m.p.map(function(q){return [q[0]*2,q[1]*2];});});
 add(s,P(s,'s_draw',.595,.893,1,{ph:1}));})();
/* 6:28 */
(function(){var s=lk(/n\/wilshire/);s.crowd=[{d:'p',n:3,y:.894,dy:.008,set:['us6','us11','us17','us23'],seed:3,st:0},{d:'f',n:2,y:.935,dy:.012,set:['us10','us21','us25'],seed:8,st:0}];
 s.A.push({act:[[0,'s_coffee']],px:.04+2.3/3.7,y:.932,d:'f',dir:-1,ph:2});})();
/* 6:38 the library: the pool moves, nobody passes in front of the camera */
(function(){var s=lk(/r3\/n_leavey/);s.A[0].sp=.74;s.life=[{sea:'r3_n_leavey',y:[466,583],amp:.55,gl:.10}].concat(s.life||[]);})();
/* 6:52 */
(function(){var s=lk(/^U20n/);walkers(s,2);})();
/* 7:16 the breakdown. He stands clear of the bonnet; the wheels of the car roll on the bed of the tow truck */
(function(){var s=lk(/freeway_x/);s.A.forEach(function(a){if(a.act&&a.act[0][1]==='smoke_him')a.px=.6345;if(a.ramp)a.ramp=[4.7,.268,.07];});})();
/* 7:42 Washington: water and flags move, an old man feeds the pigeons */
(function(){var s=lk(/n\/dc/);walkers(s,2);s.life=[{sea:'n_dc',y:[525,626],amp:.6,gl:.10}].concat(s.life||[]);add(s,P(s,'s_pigeon',.50,.905,1));})();
/* 7:52 the Mazda. 8:02: he passes in front of the salesman, so he is never covered; 8:10: the camera stays inside the picture and nobody slides */
(function(){var s=lk(/^s\/78/);s.cam=[[0,0],[3.4,.01],[8.4,.045],[11.4,.15],[14.2,.18],[18,.27]];
 s.A.forEach(function(a){if(a.car==='bmw_w')a.mv=[[0,-3.1],[1.2,-1.1],[2.4,-.1],[3.0,0]];if(a.n==='hao_olive'){a.y=.904;a.pm=.193;a.at=[8.5,.404];a.ph=.27;}if(a.act&&a.act[0][1]==='bmw_wait'&&a.act[0][0]>0)a.fade=0;if(a.act&&a.act[0][1]==='getin'){a.pm=.193;a.yv=[[0,.904],[12.3,.904],[13.4,1.0],[14.1,1.006]];}if(a.car==='mz_r')a.mv=[[0,0],[14.4,0],[15.5,.7],[16.6,2.5],[18,5.6],[19,8.4]];});})();
/* his parents in America: walking sheets with today's faces. The Beijing scenes keep the old ones */
each(function(s){if(US1.test(s.go)||/tower2/.test(s.go))(s.A||[]).forEach(function(a){var m={fa_su:'fa_ud',fa_sp:'fa_ue',mo_su:'mo_ud',mo_sp:'mo_ue'}[a.n];if(m)a.n=m;});});
})();

/* ==== changes.js end ==== */
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 3:30 the camera rests at the exam gate, so a trunk close to it stood in the picture and hid him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/q01gate/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='trunk';});});})();
/* ==== changes us2 start ==== */
/* Journey, United States, second half (832 to 1316). One block per scene. It runs last, so it wins over everything above it. */
(function(){
function each(f){for(var id in N)N[id].forEach(function(q,i){var o=q[1];if(o&&typeof o==='object'&&o.go)f(o,id,q,i);});}
function lk(re){var r=null;each(function(o){if(!r&&re.test(o.go))r=o;});if(!r)console.log('missing',re);return r;}
function geo(g,y){return Math.max(g[1]*.62,Math.min(g[1]*1.7,g[1]+(y-g[0])/g[2]));}
/* cast of one scene. S = stays there: name, place across the picture, foot line, direction. W = walks: name, [second, place], foot line, direction. The size comes from the foot line */
function cast(s,g){g=g||s.geo;return {
 S:function(n,x,y,d,o){var a={act:[[0,n]],px:x,y:y,d:'p',dir:d||1,ph:(x*17.3)%3,pm:geo(g,y)};for(var k in o||{})a[k]=o[k];s.A.push(a);},
 W:function(n,at,y,d,o){var a={n:n,at:at,y:y,d:'p',dir:d||1,ph:(at[1]*7.7)%1,pm:geo(g,y)};for(var k in o||{})a[k]=o[k];s.A.push(a);}};}
function drop(s,re){s.A=s.A.filter(function(a){return !(a.act&&re.test(a.act[0][1])||a.car&&re.test(a.car)||a.n&&re.test(a.n));});}
function me(s){return s.A.filter(function(a){return /^hao_/.test(a.n||'');})[0];}
function wind(go,v){window.J32WIND[go]=[v,0];}
/* people who sit on something painted: legs still, only the upper body breathes */
for(var i=0;i<8;i++)if(window.J32ACT['p152_'+i]){J32ACT['p152_'+i].sit=.42;J32ACT['p152_'+i].rim=1;/* US2-E */}
/* sheets 232 to 238, cut out, with drawn in-between pictures: two friends, couple with nuts, man with phone, woman with book, ukulele, security officer, yawning passenger */
/*NEW7*/var N7={"n_talk":{"c":14,"n":63,"w":261,"h":248,"ax":130.2,"m":205.2,"loop":true,"q":[[0,9],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,7],[10,1],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,22],[19,1],[20,1],[21,1],[22,1],[23,1],[24,1],[25,1],[26,1],[27,1],[28,26],[29,1],[30,1],[31,1],[32,1],[33,1],[34,1],[35,1],[36,1],[37,1],[38,1],[39,1],[40,1],[41,1],[42,1],[43,18],[44,1],[45,1],[46,1],[47,1],[48,1],[49,1],[50,1],[51,1],[52,1],[53,40],[52,1],[50,1],[48,1],[46,1],[44,1],[42,1],[40,1],[38,1],[36,1],[34,1],[32,1],[30,1],[28,1],[54,1],[55,1],[56,1],[57,1],[58,1],[59,1],[60,1],[61,1],[62,1]],"soft":1,"sit":0.42},"n_nuts":{"c":14,"n":87,"w":270,"h":266,"ax":135.7,"m":206.48,"loop":true,"q":[[0,34],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,5],[15,1],[16,1],[17,1],[18,1],[19,1],[20,1],[21,1],[22,1],[23,1],[24,1],[25,12],[26,1],[27,1],[28,1],[29,1],[30,1],[31,1],[32,1],[33,1],[34,1],[35,1],[36,2],[37,1],[38,1],[39,1],[40,1],[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1],[49,14],[50,1],[51,1],[52,1],[53,1],[54,1],[55,1],[56,1],[57,1],[58,1],[59,1],[60,24],[61,1],[62,1],[63,1],[64,1],[65,1],[66,1],[67,1],[68,1],[69,1],[70,1],[71,1],[72,1],[73,16],[74,1],[75,1],[76,1],[77,1],[78,1],[79,1],[80,1],[81,1],[82,1],[83,1],[84,1],[85,1],[86,1]],"soft":1,"sit":0.42},"n_look":{"c":22,"n":50,"w":176,"h":260,"ax":86.9,"m":215.6,"loop":true,"q":[[0,50],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,8],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,1],[19,1],[20,16],[21,1],[22,1],[23,1],[24,1],[25,1],[26,1],[27,1],[28,1],[29,1],[30,22],[31,1],[32,1],[33,1],[34,1],[35,1],[36,1],[37,1],[38,1],[39,1],[40,10],[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1],[49,54],[48,1],[47,1],[46,1],[45,1],[44,1],[43,1],[42,1],[41,1],[40,6],[39,1],[38,1],[37,1],[36,1],[35,1],[34,1],[33,1],[32,1],[31,1],[30,6],[29,1],[28,1],[27,1],[26,1],[25,1],[24,1],[23,1],[22,1],[21,1],[20,6],[19,1],[18,1],[17,1],[16,1],[15,1],[14,1],[13,1],[12,1],[11,1],[10,1],[9,1],[8,1],[7,1],[6,1],[5,1],[4,1],[3,1],[2,1],[1,1]],"soft":1,"sit":0.45},"n_read":{"c":19,"n":60,"w":199,"h":355,"ax":84.8,"m":272.0,"loop":true,"q":[[0,84],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,5],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,1],[19,1],[20,4],[21,1],[22,1],[23,1],[24,1],[25,1],[26,1],[27,1],[28,1],[29,1],[30,1],[31,3],[32,1],[33,1],[34,1],[35,1],[36,1],[37,1],[38,1],[39,1],[40,1],[41,6],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1],[49,1],[50,1],[51,70],[52,1],[53,1],[54,1],[55,1],[56,1],[57,1],[58,1],[59,1]],"soft":1,"sit":0.45},"n_uke":{"c":17,"n":30,"w":223,"h":348,"ax":126.0,"m":261.0,"loop":true,"q":[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[15,3],[16,1],[17,1],[18,1],[19,1],[20,1],[21,1],[22,1],[23,1],[24,1],[25,2],[26,1],[27,1],[28,1],[29,1]],"soft":1,"sit":0.55},"n_guard":{"c":23,"n":55,"w":164,"h":486,"ax":57,"m":265,"loop":true,"q":[[0,30],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,1],[19,1],[20,2],[21,1],[22,1],[23,1],[24,1],[25,1],[26,1],[27,1],[28,16],[29,1],[30,1],[31,1],[32,1],[33,1],[34,1],[35,1],[36,1],[37,1],[38,1],[39,1],[40,1],[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,34],[49,1],[50,1],[51,1],[52,1],[53,1],[54,1]],"soft":1},"n_yawn":{"c":12,"n":98,"w":301,"h":359,"ax":103.0,"m":273.0,"loop":true,"q":[[0,46],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[13,1],[14,1],[15,1],[16,1],[17,1],[18,1],[19,1],[20,1],[21,1],[22,1],[23,1],[24,1],[25,1],[26,1],[27,1],[28,1],[29,5],[30,1],[31,1],[32,1],[33,1],[34,1],[35,1],[36,1],[37,1],[38,38],[39,1],[40,1],[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[47,1],[48,1],[49,1],[50,1],[51,1],[52,1],[53,1],[54,1],[55,1],[56,4],[57,1],[58,1],[59,1],[60,1],[61,1],[62,1],[63,1],[64,1],[65,1],[66,1],[67,1],[68,1],[69,1],[70,1],[71,1],[72,1],[73,1],[74,1],[75,1],[76,1],[77,1],[78,14],[79,1],[80,1],[81,1],[82,1],[83,1],[84,1],[85,1],[86,1],[87,1],[88,60],[89,1],[90,1],[91,1],[92,1],[93,1],[94,1],[95,1],[96,1],[97,1]],"soft":1,"sit":0.7}};for(var k7 in N7)J32ACT[k7]=N7[k7];/*END7*/
var FALLC=['us1','us2','us4','us6','us9','us11','us12','us14','us17','us21','us24','us28'],SUM=['us8','us27','us23','us26','us7','us3','us25','us5'],SF=['p67_3','p67_6','p67_2','p69_0'];

/* 0:40 to 1:10, the change from day to night, is on the list "leave as it is", so it is untouched. DAY=1 switches on a proposal for it: camera a little closer, he stays nearer to the middle, more people who sit or stand, slimmer trunks */
var DAY=0;
/* nobody walks past close to the camera any more, and trunks close to the camera are slimmer (Pasadena stays as it is) */
var MY=/s\/190|r3\/hollywood|n\/pier2|p\/9[23]|s\/132|U33e|n\/r68|r3\/museum|s\/133p|r3\/park|n\/vessel|n\/nylib|U37l|n\/q15dtla|r3\/dohenynight|n\/psmid|r3\/lajolla/;
each(function(s){if(!(MY.test(s.go)||DAY&&/n\/arc/.test(s.go))||!s.fg)return;s.fg=s.fg.filter(function(e){return e.k!=='man';});s.fg.forEach(function(e){if(e.n==='138_0')e.wg=.66;if(e.n==='138_8')e.wg=.6;if(e.n==='138_11')e.wg=.7;if(e.k==='leaf'&&e.c==='night'&&/p\/9[23]|n\/arcbg/.test(s.go))e.c='green';});});

/* 0:00 Philadelphia */
(function(){var s=lk(/s\/190/),c=cast(s);s.crowd=[];c.S('p67_1',.475,.888,1);c.W('us24',[2,.20],.900,1,{sp:.9});c.W('us4',[3,.45],.896,-1);c.W('us12',[7,.76],.899,-1);wind('s/190.webp',2.6);})();
/* 0:10 Hollywood: fewer on the near pavement */
(function(){var s=lk(/r3\/hollywood/);s.crowd[1].n=4;s.crowd[1].set=['us24','us4','us12','us25','us2','us21'];})();
/* 0:20 on the pier */
(function(){var s=lk(/n\/pier2/);s.crowd[0].n=5;})();
/* 0:30 the pier from the sea: a couple sits on the painted bench, nobody brings a second one */
(function(){var s=lk(/s\/191/);drop(s,/^st_ice|^us4$/);s.A.splice(1,0,{act:[[0,'p152_7']],px:.705,y:.5335,d:'p',dir:1,ph:1.1});})();
/* 0:40, only the proposal */
if(DAY)(function(){var s=lk(/n\/arcbg/),h=me(s),c;s.zf=1.3;delete h.c;h.at=[0,.085];h.sp=.93;s.crowd=[];drop(s,/^st_mumkid/);c=cast(s);c.S('st_mumkid',.60,.906,1);c.S('p69_0',.36,.912,1);c.S('p67_6',.80,.912,-1);c.W('us12',[3,.45],.915,-1);c.W('us8',[9,.78],.918,-1);})();
/* 1:40 the gulls flew through the pavilion */
(function(){var s=lk(/p\/93/);s.life=s.life.filter(function(e){return !e.fly2;});})();
/* 1:50 the cafe: people who stay, nobody passes in front of the table */
(function(){var s=lk(/s\/132/),g=[.885,.246,2.2],c;s.A=s.A.filter(function(a){return a.act;});s.life=s.life.filter(function(e){return !e.fly2;});c=cast(s,g);c.S('st_sketch',.665,.872,-1);c.S('p67_3',.755,.846,1);c.S('p69_5',.335,.850,1);c.W('us8',[9,.62],.848,-1,{sp:.9});c.W('us23',[4,.80],.852,-1,{sp:.88});})();
/* the hood went from the hand to the shoulders in one picture (four drawn steps are missing in the sheet): now the two pictures melt into each other in two frames */
(function(){var h=window.J32ACT.hood;if(!h)return;var q=h.q.slice(),i=q.map(function(e){return e[0];}).indexOf(16);if(q[i+5]&&q[i+5][0]===21)q.splice(i,6,[16,5],[21,1]);h.q=q;h.blend=3;h.T=0;h._W=null;})();
/* 2:08 graduation: the camera a little farther back, so the guests have feet and the stage is whole */
(function(){var s=lk(/p\/94/);s.fz=1.12;s.fy=.68;s.fx=.30;s.cam=[[0,0],[5,.004],[18,.03]];
 s.A.forEach(function(a){var n=a.act&&a.act[0][1];if(n==='robe_walk'||n==='hood')a.y=.5895;if(n==='robe_walk')a.ph=.4;if(n==='hood')a.fade=0;if(n==='g_prof'){a.px=.226;a.y=.560;a.pm=.142;}});
 /* the professor with the hood appeared out of nowhere when he arrived: now he waits there from the start (first picture of the same sheet, only its right half) */
 s.A.push({act:[[0,'hood',.0001]],px:.1635,y:.5895,pm:.15,d:'p',fade:0,end:3.35,cut:1,nm:1,box:[.1772,.26]});
 s.mask=[{y:.602,p:[[356,420],[369,405],[389,392],[434,392],[452,387],[482,382],[500,390],[521,382],[540,376],[558,375],[582,372],[602,377],[610,403],[612,450],[395,511],[393,429],[378,424]]}];})();
/* 2:26 Honolulu: he walks up to her, they hug softly until the end. No car passes. The Mustang waits with its boot open */
(function(){var s=lk(/p\/98/);drop(s,/^suv|^silver/);s.A.forEach(function(a){if(a.car==='mus'){a.car='mus_o';delete a.sw;delete a.mv;a.who=0;a.v=0;}if(a.act&&a.act[0][1]==='hnl_hug'){a.end=18.6;a.fade=0;}if(a.n==='hao_su')a.ph=.671;/* feet together when the hug begins, and no empty picture in between */});s.life=s.life.filter(function(e){return !e.fly2;});/* no birds under the roof */
 s.cam=[[0,.06],[6.2,.115],[18,.165]];s.crowd[0].set=SUM;s.figs=SF;})();
/* 2:44 Waikiki */
(function(){var s=lk(/r3\/waikiki/),g=[.905,.15225,2.2],c=cast(s,g);s.crowd=[];drop(s,/^st_selfie/);s.A.forEach(function(a){if(a.act&&a.act[0][1]==='view_su')a.pm=g[1]*1.03;});/* in this sheet he measured 1.73 m, now 1.78 m */c.S('st_selfie',.68,.858,1);c.S('st_mumkid',.80,.868,1);c.S('n_uke',.343,.836,1);c.W('us26',[4,.50],.874,-1);c.W('us5',[8,.75],.880,-1);})();
/* 2:54 the coast road: the Mustang stays in the picture to the end */
(function(){var s=lk(/p\/101/);s.A.forEach(function(a){if(a.car==='mus')a.mv=[[0,0],[3.2,7.6],[8.2,11.2],[12,14.6]];if(a.car==='white')a.mv=[[0,0],[3,6.5],[8,10],[12,16.2]];});s.crowd[0].set=SUM;s.figs=SF;})();
/* 3:06 the Kia is parked on the road, not on the pavement */
(function(){var s=lk(/r3\/alamoana/);s.A.forEach(function(a){if(a.car==='kia'){a.y=.859;a.pm=.112;}});s.crowd=[{d:'f',n:4,y:.935,dy:.03,set:SUM,seed:6,st:9},{d:'f',n:1,y:.930,dy:0,set:['us26'],seed:3}];s.figs=SF;/* four stay, one comes toward them, nobody walks between the two */wind('r3/alamoana.webp',3.2);})();
/* 3:16 the market street: a slower stroll, both stay in the picture */
(function(){var s=lk(/U33e/),c;s.zf=1.2;s.A.forEach(function(a){if(/^(hao|gf)_/.test(a.n||'')){var h=a.n[0]==='h';delete a.c;a.at=[0,h?.088:.066];a.sp=h?.76:.7548;}});drop(s,/^st_ice/);c=cast(s);c.S('st_ice',.475,.857,1);s.figs=['p67_1','p69_0','p67_3','p67_6','p69_5'];s.crowd[0].n=5;wind('U33e.webp',3);})();
/* 3:36 */
wind('n/q11ltokyo.webp',3.2);
/* 4:08 New York in October: warm clothes, one bench only */
(function(){var s=lk(/n\/r68/);drop(s,/^st_old/);s.crowd[0].n=8;s.crowd[0].set=FALLC;s.figs=['p67_1','p69_0','p67_6','p69_5','p70_5','p67_0'];})();
/* 4:15 the museum: readers and buyers stand in front of the book stalls, the water runs in the fountains */
(function(){var s=lk(/r3\/museum/),c=cast(s);s.crowd=[];c.S('p67_1',.262,.8862,-1);c.S('p69_0',.400,.8866,1);c.S('p70_5',.655,.8864,-1);c.S('p67_5',.590,.8860,1);c.S('p70_6',.800,.8864,-1);c.W('us24',[3,.56],.8858,-1);c.W('us9',[3,.24],.8856,1,{sp:.9});
 s.life=s.life.filter(function(e){return !e.spray;}).concat([{fount:[82,398,474,66,486,72],n:320,al:.5,lw:.6},{fount:[661,398,436,50,455,64],n:260,al:.5,lw:.6}]);})();
/* 4:22 Times Square: living people on free places of the steps, in the size of the painted ones, and the painted ones sway a little */
(function(){var s=lk(/s\/133p/),g=[.885,.19,2.2],c;s.A=s.A.filter(function(a){return !a.act;});s.crowd=[];c=cast(s,g);
 [['n_nuts',.577,.700,.097],['n_look',.481,.700,.097],['n_talk',.4055,.700,.093],['p152_5',.592,.603,.072],['p152_1',.356,.700,.096]].forEach(function(e){c.S(e[0],e[1],e[2],1,{pm:e[3],sh:0});});
 c.S('p69_5',.660,.795,-1,{pm:.142});c.S('p70_5',.735,.790,1,{pm:.140});c.S('p67_6',.285,.800,1,{pm:.144});c.W('us4',[3,.52],.815,-1,{pm:.150});c.W('us12',[5,.70],.835,-1,{pm:.160});wind('s/133p.webp',1.5);})();
/* 4:44 Central Park: they sit on the painted benches, and people pass behind the trees */
(function(){var s=lk(/r3\/park/),c;drop(s,/^p67_0|^st_/);s.crowd=[];s.fg=s.fg.filter(function(e){return e.n!=='138_2';});/* no mailbox in the park */s.A.forEach(function(a){var n=a.act&&a.act[0][1];if(n==='pp_feed')a.px=.335;if(n==='g_pig')a.px+=.085;});c=cast(s);c.S('p152_5',.262,.884,1);c.S('n_read',.500,.884,1);c.S('p152_6',.553,.884,1);c.S('p152_7',.815,.884,1);c.S('st_chess',.640,.890,1);
 /* the man in the suit is gone: he only walked, right in front of the woman who reads */c.W('us24',[6,.80],.908,-1);c.W('us9',[4,.44],.7085,1,{pm:.050});c.W('us17',[4,.60],.7080,-1,{pm:.050});c.W('us4',[2,.36],.7078,1,{pm:.049});
 s.mask=(s.mask||[]).concat([[[727,300],[757,300],[756,470],[763,488],[721,488],[728,470]],[[956,400],[972,400],[972,470],[977,484],[950,484],[956,470]],[[1090,405],[1106,405],[1106,470],[1110,484],[1086,484],[1090,470]],[[1386,400],[1401,400],[1401,470],[1405,484],[1381,484],[1386,470]],[[835,365],[847,365],[849,482],[833,482]],[[1434,365],[1446,365],[1448,482],[1432,482]]].map(function(p){return {y:.7095,p:p};}));})();
/* 4:52 */
(function(){var s=lk(/n\/vessel/),c;s.crowd=[];drop(s,/^st_selfie/);c=cast(s);c.S('st_selfie',.450,.928,-1);c.S('p67_1',.335,.930,1);c.S('p69_0',.600,.930,1);c.S('p70_5',.715,.930,-1);c.W('us24',[3,.62],.934,-1);c.W('us12',[6,.80],.936,-1);c.W('us9',[4,.36],.933,1,{sp:.9});c.S('g_pig',.505,.962,1,{mv:[[0,0],[9,.6]]});c.S('g_pig',.655,.965,-1,{mv:[[0,0],[9,.5]]});
 s.life=(s.life||[]).concat([{sea:'n_vessel',y:[500,608],amp:.55,gl:.18}]);})();
/* 5:01 the library: the woman who draws sits on the pavement, not in the hedge */
(function(){var s=lk(/n\/nylib/),c;s.crowd=[];drop(s,/^st_sketch/);c=cast(s);c.S('st_sketch',.560,.946,-1);c.S('p67_6',.275,.944,1);c.S('p67_1',.430,.945,1);c.S('p67_0',.755,.940,1);c.W('us12',[3,.52],.948,-1);c.W('us24',[7,.74],.949,-1);c.W('us2',[4,.37],.947,1,{sp:.92});s.life.push({fount:[1325,528,550,25,578,36],n:420,al:.42,lw:.38});})();
/* 5:10 the pond moves */
(function(){var s=lk(/U37l/);s.life=(s.life||[]).concat([{sea:'U37l',y:[380,562],amp:.45,gl:.12}]);})();
/* 5:24 somebody sits on the near pavement too */
(function(){var s=lk(/n\/q15dtla/),g=[.955,.147,2.2],c=cast(s,g);c.S('st_old',.63,.905,1);})();
/* 5:38 the campus at night: lamps light him and the ground, people sit on the painted benches */
(function(){var s=lk(/r3\/dohenynight/),h=me(s),c;h.y=.875;s.geo=[.875,.08268,2.2];s.amb=[112,98,96];s.glow=[[276,.9,170,null,592],[910,.85,150,null,566],[1135,.85,150,null,566],[1770,.9,170,null,592]];s.crowd=[];c=cast(s);
 c.S('p152_7',.365,.8600,1);c.S('p152_6',.622,.8600,1);c.S('p69_0',.700,.8640,-1);c.W('us9',[4,.50],.8660,-1);c.W('us21',[8,.74],.8670,-1);
 s.life=s.life.filter(function(e){return !e.spray;}).concat([{fount:[1024.6,505,541,31,571,46],n:420,al:.42,lw:.38}]);/* the old outline of the fountain was two boxes and cut his legs away between the bowls: now the stone hides him and the falling water covers him half (win) */
 s.mask[0].p=[[1023.7,504],[1019.4,520],[1017.5,533],[992.5,537],[991,541],[989,569.6],[967,572],[960,576],[957,590],[956,624],[998,627.5],[1053,627.5],[1094,624],[1092,590],[1088.5,576],[1082,571.5],[1059,569.6],[1058,541],[1056,537],[1031,535.6],[1030,520],[1027,507]];
 s.mask[0].win=[[[992,542],[1000,546],[1010,553],[1013,553.8],[1014,558],[1016.3,563],[1011.9,568.8],[990,569.2]],[[1056.5,542],[1050,545.6],[1040,552.5],[1034,553.7],[1034,558],[1031,562.5],[1036,568.7],[1058,569.2]],[[960.6,580],[970,583.7],[980,592],[992.5,598.7],[1006,600],[1004,602.5],[1009,611],[1000,620],[998,627],[956.5,624],[957.5,592]],[[1088,580],[1077.5,583.7],[1069,592.5],[1056,599.4],[1041,600.6],[1043,603.7],[1040.6,611],[1049,620],[1053,627],[1093.5,624],[1091.5,592]]];s.mask[0].wa=.5;
 /* the trunk passes before he reaches the fountain, so he is not hidden twice in a row */s.fg.forEach(function(e){if(e.n==='138_0')e.t=3.4;});
 s.mask[0].life=[{fount:[1024.6,505,541,31,571,46],n:420,al:.42,lw:.38},{fount:[1024.6,574,576,62,634,74],n:520,al:.36,lw:.38}];wind('r3/dohenynight.webp',2.4);})();
/* 5:58 desert wind */
wind('U40ae.webp',5);
/* 6:06 Palm Springs: summer clothes, the pool moves */
(function(){var s=lk(/n\/psmid/),c=cast(s);s.crowd=[];c.S('p67_3',.415,.874,1);c.S('p67_2',.700,.874,-1);c.W('us26',[6,.60],.878,-1);c.W('us23',[7,.38],.876,1,{sp:.88});c.W('us7',[14,.93],.879,-1);s.life=(s.life||[]).concat([{sea:'n_psmid',y:[430,545],amp:.5,gl:.25}]);})();
/* 6:32 the airfield: visitors look at the aeroplane, he stays in the picture */
(function(){var s=lk(/n\/q17airmus/),h=me(s),c;s.zf=1.25;delete h.c;h.at=[0,.085];h.sp=.90;s.crowd=[];c=cast(s);c.S('st_selfie',.500,.862,1);c.S('p67_3',.660,.866,1);c.S('p67_2',.330,.868,1);c.S('st_mumkid',.880,.864,-1);c.W('us7',[8,.76],.880,-1);})();
/* 6:44 La Jolla: one scarf only, he ends before the rock */
(function(){var s=lk(/r3\/lajolla/),h=me(s);delete h.c;h.at=[0,.105];h.sp=.80;s.A.forEach(function(a){if(a.act&&a.act[0][1]==='st_sketch')a.px=.365;});s.crowd[0].n=5;s.crowd[0].set=['us3','us15','us2','us23','us5','us8','us26'];})();
/* 7:02 Arcadia: he walks on the road from the start (his size changed while he walked, so he glided; beside the car he was 2.4 m tall and shrank in one frame; now 1.78 m at the scale of the car all the time), the car stands within reach of his arms, he drives off but stays in the picture */
(function(){var s=lk(/s\/106/);drop(s,/^silver/);s.life=s.life.filter(function(e){return !e.fly2;});s.A.forEach(function(a){if(a.n==='hao_load'){delete a.yv;delete a.pv;a.y=.915;a.pm=.137;a.ph=.8777;}if(a.act&&a.act[0][1]==='load_act'){a.pm=.137;a.fade=0;}if(a.car==='mz_l'){a.px=.718;a.sw=[[0,'mz_lo']];a.end=10.5;delete a.mv;a.who=0;a.v=0;}});
 /* two pictures of the car that face opposite ways: as one car it jumped 2.8 m forward when the picture changed. Now two entries with the back wheel on the same spot */
 s.A.push({car:'mz_r',px:.716,y:.925,pm:.137,d:'p',t0:10.5,mv:[[0,0],[11.6,0],[13,.7],[15,2.8]],who:[['drv_navy',0,0,1]]});/* a car passes for half a second while he puts the cases down: there is no drawing of that move */s.A.push({car:'suv',at:[4.4,.592],v:8.5,y:1.005,pm:.166,d:'p'});
 s.fz=1.1;s.cam=[[0,.235],[4.4,.285],[10,.315],[15,.47]];})();
/* 7:17 LAX: he waits, then walks off out of the same pose and stays clear of the silver car */
(function(){var s=lk(/n\/laxrain/),c;s.A.forEach(function(a){if(a.n!=='hao_tie')return;a.at[1]=.219;if(a.stand)a.end=5;else{a.t0=a.at[0]=5;a.ph=.3022;}});s.cam=[[0,0],[4.8,0],[8,.035]];s.crowd=[];c=cast(s);c.S('p70_7',.266,.8475,-1);c.S('p70_6',.296,.8465,1);c.S('p70_3',.525,.8460,-1);c.W('us28',[1.5,.235],.8450,-1);c.W('us12',[6.5,.30],.8455,-1);
 s.mask[1].p=s.mask[1].p.filter(function(q){return !(q[0]===762&&q[1]===528||q[0]===684);});var P=s.mask[1].p,i=P.map(function(q){return q[0];}).indexOf(790);P.splice.apply(P,[i+1,0].concat([[762,529],[741,532],[706,542],[680,548],[668,556],[668,581]]));})();
/* 7:25 security: he waits for his turn, then goes */
function line(s,x,y,pm,t0,sp){s.A=[{n:'hao_tie',at:[0,x],stand:1,end:t0,y:y,pm:pm,d:'p',dir:1,cs:0},{n:'hao_tie',at:[t0,x],t0:t0,ph:.3022,y:y,pm:pm,d:'p',dir:1,cs:0,sp:sp}];s.crowd=[];}
(function(){var s=lk(/n\/q18laxsec/),c;s.zf=1.2;line(s,.13,.855,.207,2.6,.80);s.cam=[[0,.03],[2.4,.03],[15,.365]];c=cast(s);c.S('p70_2',.330,.838,-1);c.S('p70_1',.512,.842,-1);c.S('p70_3',.690,.840,1);c.S('p70_4',.925,.838,-1);c.S('n_guard',.606,.840,-1,{ph:.14});/* he waves him on when he comes */c.W('us12',[11,.80],.843,-1);})();
/* 7:40 the gate: people sit in the painted chairs and wait */
(function(){var s=lk(/n\/q19laxgate/),c;s.zf=1.2;line(s,.15,.88,.204768,1.8,.8178);s.cam=[[0,.03],[1.6,.03],[14,.365]];c=cast(s);[['p152_7',.0665],['p152_6',.345],['p152_3',.434],['p152_5',.551],['p152_0',.641]].forEach(function(e){c.S(e[0],e[1],.782,1);});c.S('p70_7',.725,.852,-1);c.S('p70_2',.800,.846,1);c.S('n_yawn',.252,.786,1,{ph:0});})();
})();

/* ==== changes us2 end ==== */
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 3:30 the camera rests at the exam gate, so a trunk close to it stood in the picture and hid him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/q01gate/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='trunk';});});})();
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 3:30 the camera rests at the exam gate, so a trunk close to it stood in the picture and hid him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/q01gate/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='trunk';});});})();
/* Pasadena 1:18 and 1:29 of the US second half: the blurred man who passed in front of him is out */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/pasadena/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});});})();
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 3:30 the camera rests at the exam gate, so a trunk close to it stood in the picture and hid him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/q01gate/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='trunk';});});})();
/* Pasadena 1:18 and 1:29 of the US second half: the blurred man who passed in front of him is out */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/pasadena/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});});})();
/* ==== changes jp start ==== */
/* ==== Japan, eighteenth pass (1316 to 1680). One block per scene. It runs last, so it wins over everything above it. ==== */
(function(){
var fx=window.J32Travel.fx,W32=window.J32WIND;
function lk(re){var r=null;Object.keys(N).forEach(function(id){if(!/^J/.test(id))return;N[id].forEach(function(q){var o=q[1];if(!r&&o&&o.go&&re.test(o.go))r=o;});});return r;}
/* his winter coat, the approved walk of hao_coat with an empty hand (the suitcase grip is gone) */
fx.RAT.hao_wc=fx.RAT.hao_coat;fx.HT.hao_wc=1.78;
/* the same walk with black shoes, for the airport: in the hug he wears black shoes */
fx.RAT.hao_ca=fx.RAT.hao_coat;fx.HT.hao_ca=1.78;fx.TOW.hao_ca=fx.TOW.hao_coat;
/* her walk in the camel coat with the light shoes she wears in the hug and on the platform */
fx.RAT.gf_ca=fx.RAT.gf_wi;fx.HT.gf_ca=1.61;
/* walking speed at sp 1, to give two people the same speed over the ground */
function v1(n){var h=fx.HT[n];return 1.02*fx.RAT[n]*h*Math.sqrt(1.73/h);}
/* size by distance: the camera is 1.5 m high, so the size grows evenly from the eye line to his foot line */
/* H = how much the painter's own eye line lies above the ground in this picture, read from its doors, vending machines, benches and cars */
function G(s,y0,pm0,H){s._g0=[y0,pm0,H||1.6];s.crowd=[];s.figs=[];}
function pm(s,y){var g=s._g0;return Math.max(g[1]*.6,g[1]+(y-g[0])/g[2]);}
/* the ten new people, sheets 239 to 248 (six painted steps each, soft steps in between, feet on one place). The last text is the order of the pictures: a-b runs through them, a:n rests n/24 s on one */
var NEW={
 s_angler:[{c:9,n:96,w:429,h:464,ax:161.0,m:360,sit:0.44},"0:14 1-14 15:10 16-29 30:16 31-46 47:8 48-61 62:14 63-82 83:12 84-95"],
 s_bento:[{c:12,n:65,w:340,h:480,ax:171.0,m:361,sit:0.52},"0:14 1-9 10:12 11-30 31:5 32-39 40:12 41-51 52:40 53-64"],
 s_cold:[{c:23,n:74,w:175,h:487,ax:85.0,m:273},"0:30 1-22 23:12 24-33 34:34 35-48 49:10 50-60 61:24 62-73"],
 s_drink:[{c:30,n:78,w:133,h:490,ax:62.0,m:297},"0:34 1-23 24:30 25-36 37:20 38-51 52:20 53-64 65:30 66-77"],
 s_gran:[{c:10,n:94,w:376,h:466,ax:154.0,m:355,sit:0.7},"0:34 1-31 32:40 33-50 51:24 52-65 66:36 67-80 81:20 82-93"],
 s_pupils:[{c:20,n:86,w:203,h:497,ax:99.0,m:276},"0:30 1-14 15:22 16-27 28:12 29-42 43:26 44-57 58:18 59-70 71:16 72-85"],
 s_shop:[{c:10,n:54,w:387,h:472,ax:82.0,m:272},"0-17 18:3 19-52 53:5"],
 s_son:[{c:15,n:78,w:259,h:491,ax:108.0,m:299},"0:30 1-35 36:40 37-64 65:22 66-77"],
 s_staff:[{c:19,n:46,w:212,h:484,ax:48.0,m:267},"0:40 1-12 13:26 14-25 26:34 27-44 45:30 44-27 26:20"],
 s_watch:[{c:22,n:65,w:179,h:484,ax:67.0,m:272},"0:46 1-29 30:34 31-51 52:30 53-64"]};
Object.keys(NEW).forEach(function(k){var a=NEW[k][0];a.loop=true;a.soft=1;a.q=[];NEW[k][1].split(' ').forEach(function(e){var m=e.split(':'),r=e.split('-');if(m[1])a.q.push([+m[0],+m[1]]);else for(var i=+r[0],z=+(r[1]==null?r[0]:r[1]),d=z<i?-1:1;;i+=d){a.q.push([i,1]);if(i===z)break;}});window.J32ACT[k]=a;});
var TONE='saturate(.86) brightness(.97)',cnt=0;
/* somebody who stands: sheet, place, foot line, direction. Everybody has an own tempo (tm), an own start (ph) and an own strength */
function st(s,n,px,y,dir,o){cnt++;var r=(cnt*.61803)%1,r2=(cnt*.41421)%1,a={act:[[0,n,.80+.36*r2]],px:px,y:y,d:'p',dir:dir,ph:+(r*9).toFixed(2),pm:pm(s,y),tm:+(.76+.5*r).toFixed(3),idle:1.05+.4*r2};if(!s.glow&&!s.tint)a.tone=TONE;if(NEW[n]){a.act[0][2]=1;a.idle=.55;}for(var k in o||{})a[k]=o[k];s.A.push(a);return a;}
/* one of the walkers standing on the spot (students who talk) */
function sw(s,n,px,y,dir){cnt++;var a={n:n,stand:1,px:px,y:y,d:'p',dir:dir,ph:(cnt*.7236)%1,pm:pm(s,y)};if(!s.glow&&!s.tint)a.tone=TONE;s.A.push(a);return a;}
/* somebody who walks: name, [second, place], foot line, direction, tempo of the steps */
function wa(s,n,at,y,dir,sp,o){cnt++;var a={n:n,at:at,y:y,d:'p',dir:dir,sp:sp||.95,ph:(cnt*.7236)%1,pm:pm(s,y)};if(!s.glow&&!s.tint)a.tone=TONE;for(var k in o||{})a[k]=o[k];s.A.push(a);return a;}
function me(s){return s.A.filter(function(a){return /^hao_/.test(a.n||'');});}
function gf(s){return s.A.filter(function(a){return /^gf_/.test(a.n||'');});}
function wear(s,h,g,sp){me(s).forEach(function(a){a.n=h;if(sp)a.sp=sp;});gf(s).forEach(function(a){a.n=g;if(sp)a.sp=sp*v1(h)/v1(g);});}
function shift(s,d){me(s).concat(gf(s)).forEach(function(a){if(a.c!=null)a.c+=d;});}
function drop(s,re){s.A=s.A.filter(function(a){return !(a.act&&re.test(a.act[0][1]));});}
function sea(s,n,y0,y1,amp,gl){(s.life=s.life||[]).push({sea:n,y:[y0,y1],amp:amp,gl:gl});}
var AUT=['#c24a2a','#d9772c','#e0a33a','#8f3a22'];
/* every scene lets its leaves fall in its own way (JP-A) */
Object.keys(N).forEach(function(id){if(/^J/.test(id))N[id].forEach(function(q,i){var o=q[1];if(!o||!o.go)return;o.fsd=(id.charCodeAt(1)*7+id.length*31+i*13)%97+.37;o.soft=1;/* JP-D */if(o.glow||o.tint)o.rim=1;/* JP-E */
 /* no blurred passer-by, twice as large as he is, right in front of him; and the white bicycle in front is a dark one, so that it does not look see-through */
 o.fg=(o.fg||[]).filter(function(e){return e.k!=='man';});o.fg.forEach(function(e){if(e.n==='139_15'&&!o.glow)e.f='brightness(.42) contrast(1.15)';});});});

/* her shadow lies under her feet, not beside her: the middle of this sheet is now where she stands */
window.J32ACT.kix_wait.ax=292.5;
/* 0:00 Kansai airport: travellers, a cleaner, somebody who waits, instead of a photographer and a pupil */
var s=lk(/p\/109/);G(s,.765,.122);
st(s,'p89_6',.222,.726,1);st(s,'p89_7',.418,.738,1);st(s,'jp_suit',.487,.728,-1);st(s,'p89_1',.580,.736,1);st(s,'p88_3',.533,.73,-1);
wa(s,'jp4',[8,.40],.716,-1,1.0);wa(s,'jp3',[17,.24],.72,1,.86);
/* same clothes before, during and after the hug: her camel wool coat, his black shoes */
s.A.forEach(function(a){if(a.n==='hao_coat')a.n='hao_ca';if(a.n==='gf_coat')a.n='gf_ca';if(a.t0===13.32)a.sp=a.n==='hao_ca'?.95:.95*v1('hao_ca')/v1('gf_ca');
 /* walking, hug and walking on melt into each other, and the change comes while his legs are together */
 if(a.n==='hao_ca'&&!a.t0){a.ph=.232;a.at=[3.55,.3010];a.end=3.62;a.fo=.08;}if(a.t0===13.32){a.fi=1;a.at=[13.42,a.n==='hao_ca'?.2976:.3214];if(a.n==='hao_ca')a.ph=.21;}
 if(a.act&&a.act[0][1]==='kix_wait'){a.end=3.62;a.px+=0.02416;}if(a.act&&a.act[0][1]==='kix_meet'){a.act[0][0]=3.50;a.fade=.10;delete a.cut;a.end=13.53;}});

/* the bus waits at its stop already: before, it drove in between the camera and the two and hid them for five seconds. Now they are seen until they walk behind its rear end to get in */
s.A.forEach(function(a){if(a.car==='bus_c'){a.px=.952;a.mv=[[0,0],[22,0]];}if(a.t0===13.32)a.end=21.25;});

/* 0:32 Hankyu: nobody close to the camera who is cut off at the knees and hides the two while they get in */
s=lk(/s\/112/);G(s,.70,.155);s.A=s.A.filter(function(a){return !(a.act&&/^(jp_suit|p89_)/.test(a.act[0][1]));});
s.A.forEach(function(a){if(a.n==='gf_coat')a.n='gf_ca';if(/^(gf_ca|hao_coat)$/.test(a.n||'')){a.at=[3.35,a.n==='gf_ca'?.4895:.4667];a.end=3.43;a.fo=.08;}if(a.act&&a.act[0][1]==='hk_wait'){a.act[0][0]=3.32;a.fade=.10;}});W32['s/112.webp']=[2.6,0];
st(s,'jp_suit',.236,.705,1);st(s,'p89_4',.556,.70,1);st(s,'p89_3',.580,.703,-1);st(s,'s_staff',.655,.684,1,{ph:.77});st(s,'p89_7',.722,.692,-1);
wa(s,'jp4',[1,.56],.722,1,1.0);/* 239: the station employee points at the line when the train leaves */

/* 0:50 Osaka, evening at the canal */
s=lk(/osaka/);G(s,.945,.153,3);shift(s,-.055);
st(s,'s_watch',.385,.914,1,{ph:0});/* 243 */st(s,'p88_0',.60,.910,1);st(s,'p89_1',.80,.913,-1);
wa(s,'jp2',[2,.46],.922,1,.9);wa(s,'jp10',[7,.80],.927,-1,.97);
sea(s,'osaka',638,722,.62,.16);s.life.push({bulbs:[[602,443],[864,454],[1608,456],[1808,456],[152,451],[208,451]],r:26});W32['osaka.webp']=[2.6,0];

/* 1:02 the quiet street: on the other side a neighbour comes home with the shopping */
s=lk(/J2\.webp/);s.A.push({n:'jp4',at:[4.4,.70],y:.8625,d:'p',dir:-1,sp:.95,ph:.4,pm:.107});

/* 1:10 Osaka at night: snow on the hedges and roofs, so winter clothes */
s=lk(/q21osknight/);G(s,.858,.11968,4);wear(s,'hao_wc','gf_wi',.93);shift(s,-.03);
st(s,'jp_suit',.622,.835,1);st(s,'p89_2',.762,.838,-1);st(s,'jp_map',.425,.836,-1);
wa(s,'jp4',[7,.55],.843,-1,.97);wa(s,'jp3',[16.5,.86],.846,-1,.84);

/* 1:30 Kyoto */
s=lk(/n\/kyoto/);G(s,.945,.1276);
st(s,'jp_map',.452,.916,1);st(s,'p88_2',.585,.913,-1);st(s,'p88_7',.735,.917,-1);
wa(s,'jp3',[3.2,.56],.922,-1,.84);wa(s,'jp2',[1.5,.52],.926,1,.96);
s.fg.forEach(function(e){if(e.n==='139_14'){e.n='139_12';e.h=.44;}});/* no hydrangeas in autumn */W32['n/kyoto.webp']=[2.6,0];
s.life.push({bulbs:[[226,482],[902,493],[1236,486],[1644,488]],r:30});

/* 1:40 Saijo in winter, snow on the roofs: winter clothes, somebody sweeps, somebody feeds the birds */
s=lk(/wintersaijo/);G(s,.883,.13);wear(s,'hao_wc','gf_wi',.80);shift(s,-.03);
s.A.forEach(function(a){if(a.car){delete a.c;a.at=[4,.16];a.v=8;}});
st(s,'jp_map',.262,.857,1);st(s,'p88_4',.432,.858,-1);st(s,'p67_5',.552,.861,1);st(s,'s_drink',.752,.858,-1);/* 248 */st(s,'jp_post',.872,.857,1);
wa(s,'jp3',[8,.62],.862,-1,.84);W32['n/wintersaijo.webp']=[2.4,0];

/* 2:00 the university building: students, a professor, a cleaner instead of pupils in school uniform */
s=lk(/q22hubldg/);G(s,.945,.1025);shift(s,-.03);W32['n/q22hubldg.webp']=[2.3,0];
sw(s,'jp5',.262,.905,1);sw(s,'jp1',.281,.907,-1);st(s,'s_bento',.392,.903,1,{ph:1});/* 246, on his own step */st(s,'jp_suit',.500,.912,1);st(s,'p88_4',.610,.900,-1);st(s,'p89_1',.795,.906,-1);
cnt++;/* 246 sits here in place of a student who only walked by (cnt++ keeps the rhythm of all the others) */wa(s,'jp9',[19,.80],.916,-1,.92);wa(s,'jp2',[12,.52],.910,1,1.02);

/* 2:26 rice fields: the car to the left is in the lane near us */
s=lk(/ricefields/);G(s,.905,.105,3);shift(s,-.03);
s.A.forEach(function(a){if(a.car){a.dir=-1;delete a.c;a.at=[13,.62];a.v=9;}});
st(s,'p88_0',.335,.848,1);st(s,'p88_3',.560,.852,-1);st(s,'p88_5',.541,.856,1);st(s,'p88_7',.782,.850,-1);
wa(s,'jp7',[8,.50],.868,-1,.88);
s.life=s.life||[];sea(s,'ricefields',470,618,.30,.10);W32['ricefields.webp']=[3,0];

/* 2:48 Matsuyama in autumn: red trees on the castle hill, so autumn clothes and autumn leaves; people wait at the stop, not on the rails */
s=lk(/matsu3/);G(s,.972,.1404);wear(s,'hao_au','gf_au');shift(s,-.03);s.fall=AUT;s.fg.forEach(function(e){if(e.k==='leaf')e.c='autumn';});
[['p89_2',.168,1],['p89_3',.186,-1],['p89_1',.262,1],['p88_0',.402,1],['p88_2',.505,-1]].forEach(function(e){st(s,e[0],e[1],.824,e[2],{pm:.0775});});
st(s,'jp_suit',.600,.9585,-1);st(s,'jp_map',.800,.9590,-1);
wa(s,'jp8',[9,.66],.9605,-1,.9);W32['r3/matsu3.webp']=[2.6,0];

/* 3:08 the frozen river: everybody in winter clothes, he in his dark coat */
s=lk(/r3\/yalu/);s.crowd=[];s.figs=[];wear(s,'hao_wc','gf_wi',.72);shift(s,-.035);
[['p67_5',.500,.900,1],['s_cold',.715,.902,-1],['jp_map',.930,.903,-1]]/* 247; everybody here has a coat now (the old man with the cane only had a thin jacket) */.forEach(function(e){s._g0=[.945,.2015];st(s,e[0],e[1],e[2],e[3],{d:'f',pm:.2015+(e[2]-.945)/3});});
W32['r3/yalu.webp']=[1.7,0];

/* 4:00 Kurashiki */
s=lk(/kurashiki/);G(s,.945,.14,3.6);shift(s,-.03);W32['n/kurashiki.webp']=[3.4,0];drop(s,/^p88_/);
st(s,'p88_7',.292,.914,1);st(s,'p89_1',.432,.910,1);st(s,'p88_3',.565,.916,-1);st(s,'jp_map',.735,.912,-1);
st(s,'s_shop',.474,.590,1,{pm:.0465,idle:.2});/* 240: the shops are on the other side of the canal, so he sweeps there, in front of the wooden gate */
cnt++;/* 240 is here in place of a woman who only walked by */wa(s,'jp10',[15,.86],.920,-1,.97);

/* 4:20 Okayama: the tram stands at its stop, cars to the right in the lane far from us, cars to the left in the near one (they were the wrong way round) */
s=lk(/okayama/);G(s,.945,.132,3.5);W32['n/okayama.webp']=[2.9,0];
s.A.forEach(function(a){if(a.car==='silver'){a.y=.812;a.pm=.0755;}if(a.car==='green'){a.y=.858;a.pm=.084;}});
st(s,'p89_3',.262,.912,1);st(s,'p89_4',.281,.910,-1);st(s,'jp_suit',.452,.914,-1);st(s,'jp_post',.640,.911,1);st(s,'s_gran',.800,.914,-1);/* 242, on her own bench: there is none in this street */
wa(s,'jp2',[3,.40],.918,1,1.0);
s.life=s.life||[];sea(s,'n_okayama',441,478,.5,.14);

/* 4:40 the flat in Saijo: no birds in front of the wall; the car next to the far pavement drives to the right, as cars do in Japan */
s=lk(/s\/116/);G(s,.89,.092,3);s.A.forEach(function(a){if(a.car){a.dir=1;delete a.c;a.at=[6,.24];a.lamp=1;}});s.life=s.life.filter(function(e){return !e.fly2;});
st(s,'jp_post',.292,.866,1);st(s,'p89_1',.610,.878,-1);st(s,'p88_0',.735,.877,1);
wa(s,'jp4',[9,.60],.881,-1,.95);W32['s/116.webp']=[2.4,0];

/* 5:00 Hijiyama */
s=lk(/hijiyama/);G(s,.935,.1416);W32['r3/hijiyama.webp']=[3,0];
st(s,'p88_3',.392,.906,1);st(s,'p88_5',.374,.910,1);st(s,'p88_0',.585,.904,-1);st(s,'p88_7',.765,.905,1);
wa(s,'jp5',[5.5,.70],.915,-1,.9);

/* 5:10 Hiroshima: nobody stands on the tram rails */
s=lk(/n\/r100/);G(s,.958,.1334,2);W32['n/r100.webp']=[2.7,0];
st(s,'p89_1',.300,.933,1);st(s,'jp_map',.500,.934,-1);st(s,'s_son',.640,.934,1,{ph:5.6});/* 244 */st(s,'p88_7',.835,.935,-1);
wa(s,'jp10',[9.4,.72],.941,-1,.98);
s.life=s.life||[];sea(s,'n_r100',498,594,.6,.16);

/* 5:20 the campus in spring: he was too small next to the bicycles (their handlebars reached the foreheads of the people), now everybody has the size of the bicycles, the hedge and the vending machine */
s=lk(/s\/201/);s.A=s.A.filter(function(a){return !a.act;});s.pm=.25;s.geo=[.842,.25,2];G(s,.842,.25,2);delete s.geo2;
st(s,'p88_4',.185,.803,-1);st(s,'s_pupils',.500,.806,1);/* 241 */st(s,'jp_post',.715,.802,1);
wa(s,'jp1',[1.2,.40],.818,1,.9);wa(s,'jp4',[7.5,.68],.820,-1,.95);
s.life=s.life||[];W32['s/201.webp']=[2.8,0];

/* 5:30 campus with the pond */
s=lk(/s\/202/);s.A=s.A.filter(function(a){return !a.act;});G(s,.935,.202,2.4);delete s.geo2;
st(s,'jp_suit',.268,.905,1);sw(s,'jp5',.430,.909,1);sw(s,'jp10',.449,.911,-1);st(s,'p88_0',.622,.904,1);
wa(s,'jp1',[5,.60],.915,-1,.88);wa(s,'jp9',[9.4,.78],.918,-1,.92);
s.life=s.life||[];sea(s,'s_202',480,545,.45,.14);W32['s/202.webp']=[2.8,0];

/* 5:40 in front of the brewery and the university */
s=lk(/n\/kura\./);G(s,.945,.119);W32['n/kura.webp']=[2.6,0];
st(s,'p88_2',.325,.898,1);st(s,'p88_7',.492,.901,-1);sw(s,'jp10',.690,.900,1);sw(s,'jp1',.709,.902,-1);
wa(s,'jp5',[4.5,.66],.916,-1,.9);

/* 5:50 the Seto sea in the evening: no bright green leaves in the red light */
s=lk(/n\/seto/);s.fall=null;s.fg.forEach(function(e){if(e.k==='leaf')e.c='night';});
s._g0=[.93,.14,1.6];st(s,'s_angler',.600,.906,1);/* 245, on his own stool at the wall, the rod over the sea */
})();

/* ==== changes jp end ==== */
/* 4:00 the view started past the end of the picture, so the camera could not follow him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/metrocampus/.test(o.go||''))o.x=0;});})();
/* Beijing: nobody cut off at the waist close to the camera (his note at 6:49 of the US first half), and at 2:24 two classmates stand behind his path, not in front of him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(!o||!o.go)return;if(/^(n\/(panhut|historic|q01gate|subwayaut|fuxue|cbd|hutnight|dongcheng|q03bift)|s\/6[123]|r3\/wangfujing|ditan|B5e|s\/155)/.test(o.go)&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});if(/^s\/63/.test(o.go))o.A=o.A.map(function(a){if(!(a.act&&/^p54a_[01]$/.test(a.act[0][1])))return a;var c={};for(var z in a)c[z]=a[z];c.y=.928;c.pm=.172+(.928-.945)/2.2;return c;});});})();
/* 3:30 the camera rests at the exam gate, so a trunk close to it stood in the picture and hid him */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/q01gate/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='trunk';});});})();
/* Pasadena 1:18 and 1:29 of the US second half: the blurred man who passed in front of him is out */(function(){for(var k in N)N[k].forEach(function(q){var o=q[1];if(o&&/pasadena/.test(o.go||'')&&o.fg)o.fg=o.fg.filter(function(e){return e.k!=='man';});});})();
/* ==== Japan round 2 and sharper backgrounds, Dec 30 ==== */
/* Your changes. One block per scene. It runs last, so it wins over everything above it. */
/* ==== Japan, second round (JP2) ==== */
(function(){
var fx=window.J32Travel.fx,W32=window.J32WIND;
/* backgrounds that exist in double size (JP2-C): add a name here and put the big file into assets/journey-32/sharp/, with __ in place of / */
window.J32SHARP=(window.J32SHARP||[]).concat(['n/kyoto.webp','n/okayama.webp','n/malibu.webp','r3/alamoana.webp','r3/n_mojave.webp']);
function lk(re){var r=null;Object.keys(N).forEach(function(id){if(!/^J/.test(id))return;N[id].forEach(function(q){var o=q[1];if(!r&&o&&o.go&&re.test(o.go))r=o;});});return r;}
/* walking speed at sp 1, to give two people the same speed over the ground */
function v1(n){var h=fx.HT[n];return 1.02*fx.RAT[n]*h*Math.sqrt(1.73/h);}

/* 1:02 her building (new-pictures/250.webp = n/gfhome.webp) in place of the old two-storey house J2.webp.
   The closing memory "Japan, 2025. Dinner for two." (film second 1901 to 1913) still shows the old house: it gets the scene as it was (JP2-B). */
var s=lk(/J2\.webp/),old={};for(var k in s)old[k]=k==='A'?s.A.map(function(a){var b={};for(var z in a)b[z]=a[z];return b;}):s[k];
/* his word, Dec 30: her building also in the closing memory, so the old scene is not kept */
/* everything that was made for the old house is out: pavement strip, tint, lit window, stone lantern, post */
['front','up','fm','tone','tint','sh','life','fg','figs','stat','mask','lamps','xe','x'].forEach(function(k){delete s[k];});
s.go='n/gfhome.webp';s.z=1;s.fz=1.06;s.fy=.946;s.vig=.12;
/* sizes: a car is 1.5 m and a small van 1.9 m high in the picture, that makes 47 picture pixels a metre at the far cars, 57 at the near ones and 70 on the pavement. He is 125 pixels high, the lamps 4.7 m */
var PX=2172,PY=724,PM=70/PY,Y=648/PY,hv=v1('hao_au')*.98;s.pm=PM;
s.fx=.20;s.cam=[[0,0],[8,.225],[9.2,.240]];
s.A=[{n:'gf_au',at:[0,(270-70)/PX],y:Y,d:'p',dir:1,ph:.12,sp:hv/v1('gf_au')},{n:'hao_au',at:[0,270/PX],y:Y,d:'p',dir:1,ph:0,sp:.98,hero:1},
 /* one neighbour comes home, under the second lamp */{n:'jp4',at:[6.7,1951/PX],y:645/PY,pm:68.4/PY,d:'p',dir:-1,sp:.95,ph:.4}];
/* early evening: soft blue light, and the two street lamps light whoever passes under them */
s.amb=[150,154,176];s.lit=[255,220,172];s.glow=[[388,.9,140],[1968,.9,140]];s.rim=1;
/* the two poles stand at the kerb, in front of the people */
s.mask=[{y:651/PY,p:[[365,470],[381,470],[382,651],[366,651]]},{y:652/PY,p:[[1942,470],[1958,470],[1960,652],[1943,652]]}];
W32['n/gfhome.webp']=[2.4,0];
})();

window.J32New=N;
})();
