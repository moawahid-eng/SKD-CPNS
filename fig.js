// Soal figural: gambar dibuat dari aturan (kode), pengecoh = gambar yang melanggar tepat satu aturan.
(function(){
var K="#1d1530",D=Math.PI/180,F={b:K,w:"#fff",h:"url(#hz)"};
var A=function(f,w){return 'fill="'+F[f]+'" stroke="'+K+'" stroke-width="'+(w||2.2)+'" stroke-linejoin="round"'};
var sv=function(i){return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="hz" width="4.5" height="4.5" patternUnits="userSpaceOnUse"><path d="M0 2.2H4.5" stroke="'+K+'" stroke-width="1.1"/></pattern></defs>'+i+'</svg>'};
var P=function(x,y){return x.toFixed(1)+","+y.toFixed(1)};
function ngon(n,x,y,R,rot,f){var p=[];for(var i=0;i<n;i++){var a=(-90+rot+360*i/n)*D;p.push(P(x+R*Math.cos(a),y+R*Math.sin(a)))}return '<polygon points="'+p.join(" ")+'" '+A(f)+'/>'}
function star(k,R,r,rot,f){var p=[];for(var i=0;i<2*k;i++){var a=(-90+rot+180*i/k)*D,q=i%2?r:R;p.push(P(50+q*Math.cos(a),50+q*Math.sin(a)))}return '<polygon points="'+p.join(" ")+'" '+A(f)+'/>'}
function cir(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+A(f)+'/>'}
function sq(x,y,h,f){return '<rect x="'+(x-h)+'" y="'+(y-h)+'" width="'+2*h+'" height="'+2*h+'" '+A(f)+'/>'}
function tri(x,y,s,f){return ngon(3,x,y+s*.1,s*1.15,0,f)}
function arr(x,y,a,s){return '<path d="M0-10L8-1H3.5V10H-3.5V-1H-8Z" fill="'+K+'" transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')"/>'}
function pol(a,R){return [50+R*Math.sin(a*D),50-R*Math.cos(a*D)]}
var rg=function(a,b){var r=[];for(var i=a;i<=b;i++)r.push(i);return r};
var FIG=window.FIG=window.FIG||{};
function put(k,t,q,cor,dis,pos,p,c){var o=[],d=0;for(var i=0;i<5;i++)o.push(i==pos?cor:dis[d++]);FIG[k]={t:t,q:q,o:o,a:pos,p:p,c:c}}
var TS="Pilih gambar (A), (B), (C), (D), atau (E) untuk melanjutkan pola gambar yang tersedia!",TA="Pilih gambar yang tepat untuk melengkapi analogi berikut!",TM="Tentukan gambar yang melengkapi tanda tanya!";

// 26 serial: sisi, ujung bintang, warna selang-seling, putaran
var s1=function(n,f,k,r){return sv(ngon(n,50,50,44,0,"w")+star(k,28,12,r,f))};
put("p01-26",TS,[1,2,3,4].map(function(i){return s1(i+2,i%2?"b":"w",i+2,30*i)}).concat("?"),s1(7,"b",7,150),[s1(6,"b",7,150),s1(7,"w",7,150),s1(7,"b",6,150),s1(7,"b",7,120)],2,
"Empat aturan berjalan bersamaan: sisi segi banyak bertambah 1 (3 sampai 7), jumlah ujung bintang sama dengan jumlah sisi, warna bintang selang-seling hitam–putih (gambar ke-5 hitam), dan bintang berputar 30° searah jarum jam tiap langkah (5 × 30° = 150°). Tiap opsi lain melanggar tepat satu aturan.");

// 27 serial: empat panah sudut dengan siklus berbeda
var CP=["oii","io","ooio","iio"],AN=[45,315,135,225],XY=[[74,26],[26,26],[74,74],[26,74]];
var s2=function(t){var s=sq(50,50,7,"w").replace("<rect",'<rect transform="rotate(45 50 50)"');for(var j=0;j<4;j++)s+=arr(XY[j][0],XY[j][1],AN[j]+(t[j]=="i"?180:0),1.3);return sv(s)};
var st=function(t){return CP.map(function(p){return p[(t-1)%p.length]})};
var c6=st(6),fl=function(j){var x=c6.slice();x[j]=x[j]=="i"?"o":"i";return s2(x)};
put("p01-27",TS,rg(1,5).map(function(t){return s2(st(t))}).concat("?"),s2(c6),[fl(0),fl(1),fl(2),fl(3)],0,
"Tiap anak panah punya siklus sendiri: kanan atas (keluar, masuk, masuk) ulang tiap 3; kiri atas (masuk, keluar) tiap 2; kanan bawah (keluar, keluar, masuk, keluar) tiap 4; kiri bawah (masuk, masuk, keluar) tiap 3. Pada gambar ke-6: kanan atas masuk, kiri atas keluar, kanan bawah keluar, kiri bawah keluar. Tiap opsi lain membalik satu panah.");

// 28 serial: tiga baris dengan aturan berbeda
var s3=function(a,b,c){var s="";[a,b,c].forEach(function(r,i){for(var j=0;j<5;j++){var f=r.indexOf(j)>-1?"b":"w",x=16+17*j,y=22+28*i;s+=i==0?cir(x,y,7,f):i==1?sq(x,y,6.3,f):tri(x,y,7,f)}});return sv(s)};
var s3t=function(t){return s3(rg(0,t-2),[(t-1)%5],rg(t-1,4))};
put("p01-28",TS,rg(1,4).map(s3t).concat("?"),s3t(5),[s3(rg(0,4),[4],[4]),s3(rg(0,3),[0],[4]),s3(rg(0,3),[4],[3,4]),s3(rg(1,4),[4],[4])],4,
"Baris atas: bulatan hitam bertambah satu dari kiri (0 sampai 4). Baris tengah: satu persegi hitam bergeser satu petak ke kanan. Baris bawah: segitiga hitam berkurang satu dari kiri (5 sampai 1). Gambar ke-5: 4 bulatan hitam dari kiri, persegi hitam di petak ke-5, dan 1 segitiga hitam di ujung kanan.");

// 29 serial: segitiga berganti bulatan, putaran cincin
var s4=function(k,rot,inv,tin){var s="";for(var j=0;j<6;j++){var a=(60*j+rot)*D,x=(50+33*Math.sin(a)).toFixed(1),y=(50-33*Math.cos(a)).toFixed(1);
 s+=j<k?cir(x,y,6.5,((j+(inv?1:0))%2)?"w":"b"):'<g transform="translate('+x+' '+y+') rotate('+(60*j+rot+(tin?180:0))+')">'+ngon(3,0,0,9,0,"b")+'</g>'}return sv(s+cir(50,50,3.5,"b"))};
put("p01-29",TS,rg(1,4).map(function(t){return s4(t,-30*t,0,0)}).concat("?"),s4(5,-150,0,0),[s4(4,-150,0,0),s4(5,-150,1,0),s4(5,150,0,0),s4(5,-150,0,1)],1,
"Tiap langkah satu segitiga (searah jarum jam) berganti bulatan dengan warna selang-seling hitam–putih mulai dari hitam, dan seluruh cincin berputar 30° berlawanan arah jarum jam. Gambar ke-5: 5 bulatan (hitam, putih, hitam, putih, hitam), 1 segitiga menghadap keluar, cincin terputar 150° berlawanan arah jarum jam.");

// 30 analogi: putar 90° + balik warna
var G1=[[26,20],[46,20],[46,60],[74,60],[74,80],[26,80]],D1=[36,30],G2=[[20,24],[58,24],[58,44],[80,44],[80,78],[42,78],[42,58],[20,58]],D2=[30,34];
var gl=function(g,d,rot,fl,f){return sv('<g transform="rotate('+rot+' 50 50)'+(fl?' translate(100 0) scale(-1 1)':'')+'"><polygon points="'+g.map(function(p){return p.join(",")}).join(" ")+'" '+A(f)+'/>'+cir(d[0],d[1],5,f=="b"?"w":"b")+'</g>')};
put("p01-30",TA,[gl(G1,D1,0,0,"b"),":",gl(G1,D1,90,0,"w"),"=",gl(G2,D2,0,0,"b"),":","?"],gl(G2,D2,90,0,"w"),[gl(G2,D2,90,0,"b"),gl(G2,D2,0,0,"w"),gl(G2,D2,-90,0,"w"),gl(G2,D2,90,1,"w")],3,
"Aturan A ke B: gambar diputar 90° searah jarum jam dan warnanya dibalik (hitam menjadi putih). Bentuknya tidak simetris, jadi putaran searah, putaran berlawanan arah, dan pencerminan menghasilkan gambar berbeda. Opsi lain hanya memenuhi sebagian aturan.");

// 31 analogi: hapus lapisan terluar + balik warna terdalam
var ly=function(L){return sv(L.map(function(e){var R=e[2],t=e[0],f=e[1];return t=="c"?cir(50,50,R,f):t=="s"?sq(50,50,R*.8,f):t=="t"?tri(50,50,R,f):ngon(t=="h"?6:5,50,50,R,0,f)}).join(""))};
put("p01-31",TA,[ly([["s","w",44],["c","w",32],["t","b",20]]),":",ly([["c","w",32],["t","w",20]]),"=",ly([["h","w",44],["p","w",32],["s","b",20]]),":","?"],ly([["p","w",32],["s","w",20]]),[ly([["h","w",44],["p","b",32]]),ly([["p","w",32],["s","b",20]]),ly([["p","b",32],["s","b",20]]),ly([["p","w",44],["s","w",32]])],2,
"Aturan A ke B: lapisan terluar dihapus (lapisan lain tetap di ukurannya) dan warna lapisan terdalam dibalik. Pada C: heksagon dihapus, persegi terdalam berubah dari hitam menjadi putih. Pengecoh: menghapus lapisan yang salah, tidak membalik warna, membalik lapisan yang salah, atau mengubah ukuran.");

// 32 analogi: cermin kiri-kanan pola 3x3
var T9={fh:function(i){return 3*Math.floor(i/3)+2-i%3},fv:function(i){return 3*(2-Math.floor(i/3))+i%3},r90:function(i){return (i%3)*3+2-Math.floor(i/3)},r180:function(i){return 8-i},tr:function(i){return (i%3)*3+Math.floor(i/3)}};
var ap=function(S,f){return S.map(T9[f])};
var gr=function(S){var s="";for(var i=0;i<9;i++)s+='<rect x="'+(20+(i%3)*20)+'" y="'+(20+Math.floor(i/3)*20)+'" width="20" height="20" '+A(S.indexOf(i)>-1?"b":"w",1.8)+'/>';return sv(s)};
var PA=[0,1,5,7],PC=[1,2,3,8];
FIG._g={PA:PA,PC:PC,T9:T9};
put("p01-32",TA,[gr(PA),":",gr(ap(PA,"fh")),"=",gr(PC),":","?"],gr(ap(PC,"fh")),[gr(ap(PC,"fv")),gr(ap(PC,"r90")),gr(ap(PC,"r180")),gr(ap(PC,"tr"))],4,
"Aturan A ke B: pola dicerminkan kiri–kanan. Pada C, pencerminan atas–bawah, putaran 90°, putaran 180°, dan transpos menghasilkan pola yang berbeda-beda sehingga menjadi pengecoh.");

// 33 matriks: garis yang bertumpuk hilang (XOR)
var SG={H1:"M14 24H86",H2:"M14 50H86",H3:"M14 76H86",V1:"M24 14V86",V2:"M50 14V86",V3:"M76 14V86",D1:"M14 14L86 86",D2:"M86 14L14 86"};
var ln=function(S){return sv('<rect x="4" y="4" width="92" height="92" fill="#fff" stroke="'+K+'" stroke-width="2"/>'+S.map(function(k){return '<path d="'+SG[k]+'" stroke="'+K+'" stroke-width="2.8" fill="none"/>'}).join(""))};
var xr=function(a,b){return a.concat(b).filter(function(k){return !(a.indexOf(k)>-1&&b.indexOf(k)>-1)})};
var R=[[["H1","V2","D1"],["V2","H3","D2"]],[["H2","V1","V3"],["V1","D1"]],[["H1","H2","D2","V3"],["H2","V3","H3"]]],q33=[];
R.forEach(function(r,i){q33.push(ln(r[0]),ln(r[1]));if(i<2)q33.push(ln(xr(r[0],r[1])))});q33.push("?");
var x3=xr(R[2][0],R[2][1]);
put("p01-33",TM,q33,ln(x3),[ln(R[2][0].concat(R[2][1]).filter(function(k,i,a){return a.indexOf(k)==i})),ln(["H2","V3"]),ln(x3.concat("V1")),ln(x3.slice(1))],1,
"Garis yang berada di posisi yang sama pada dua kotak pertama dihapus, garis yang hanya ada di salah satunya diteruskan. Baris 3: garis horizontal tengah dan vertikal kanan bertumpuk sehingga hilang; tersisa horizontal atas, diagonal “/”, dan horizontal bawah. Pengecoh: gabungan semua garis, hanya irisan, garis tambahan, atau garis yang kurang.",3);

// 34 matriks: dua gerak berbeda arah (baris vs kolom)
var m2=function(a,b){var p=pol(a,36),c=pol(b,36);return sv(cir(50,50,36,"w")+'<path d="M50 50L'+P(p[0],p[1])+'" stroke="'+K+'" stroke-width="3.6" fill="none"/>'+cir(c[0].toFixed(1),c[1].toFixed(1),6,"w")+cir(50,50,3.5,"b"))};
var q34=[];for(var r=0;r<3;r++)for(var c=0;c<3;c++)q34.push(r==2&&c==2?"?":m2(45*c-90*r,135-90*c+45*r));
put("p01-34",TM,q34,m2(270,45),[m2(315,45),m2(270,225),m2(45,270),m2(270,135)],0,
"Dua gerak berbeda arah. Garis dari pusat: 45° searah jarum jam ke kanan, 90° berlawanan arah jarum jam ke bawah. Bulatan putih di tepi: 90° berlawanan arah jarum jam ke kanan, 45° searah jarum jam ke bawah. Sel kanan-bawah: garis ke kiri (270°), bulatan di kanan atas (45°).",3);

// 35 matriks: dua kuadrat Latin + ukuran
var m3=function(t,f,s){var S=[13,20,28][s],k=["b","h","w"][f];return sv(t==0?cir(50,50,S,k):t==1?sq(50,50,S*.85,k):tri(50,50,S,k))};
var q35=[];for(var r=0;r<3;r++)for(var c=0;c<3;c++)q35.push(r==2&&c==2?"?":m3((r+c)%3,(r+2*c)%3,r));
put("p01-35",TM,q35,m3(1,0,2),[m3(1,1,2),m3(0,0,2),m3(1,0,1),m3(2,0,2)],3,
"Tiga atribut, masing-masing punya aturan sendiri: bentuk (lingkaran, persegi, segitiga) tidak berulang di baris maupun kolom; motif (hitam, garis, putih) mengikuti kuadrat Latin lain; ukuran bertambah tiap baris. Sel kanan-bawah: persegi, hitam, ukuran besar.",3);

// ===== PAKET 02 =====
var cl=function(l){var a=[];l.forEach(function(e){for(var i=0;i<e[2];i++)a.push(e)});var n=a.length,c=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/c),cell=84/Math.max(c,r),s="";a.forEach(function(e,i){var x=8+(84-c*cell)/2+cell*(i%c+.5),y=8+(84-r*cell)/2+cell*(Math.floor(i/c)+.5),z=cell*.38;s+=e[0]=="c"?cir(x,y,z,e[1]):e[0]=="s"?sq(x,y,z*.85,e[1]):tri(x,y,z,e[1])});return sv(s)};
var f1=function(v){return v.toFixed(1)};
// 26 serial: dua titik berlawanan arah + bentuk tengah bergantian
var r26=function(b,w,c){var p=pol(45*b,36),q=pol(45*w,36);return sv(cir(50,50,36,"w")+(c?sq(50,50,8,"w"):'<rect x="42" y="42" width="16" height="16" fill="#fff" stroke="'+K+'" stroke-width="2.2" transform="rotate(45 50 50)"/>')+cir(f1(p[0]),f1(p[1]),6.5,"b")+cir(f1(q[0]),f1(q[1]),6.5,"w"))};
put("p02-26",TS,[1,2,3,4].map(function(t){return r26(t%8,((-2*t)%8+8)%8,t%2==1)}).concat("?"),r26(5,6,true),[r26(5,6,false),r26(6,6,true),r26(5,7,true),r26(3,6,true)],3,
"Dua titik bergerak berlawanan arah dengan langkah berbeda: titik hitam maju 1 posisi searah jarum jam tiap langkah, titik putih mundur 2 posisi, dan bentuk di tengah bergantian persegi dan belah ketupat. Gambar ke-5: hitam di posisi ke-5, putih di posisi ke-6 (kembali ke posisi gambar pertama), persegi di tengah. Jebakan: lupa pergantian bentuk tengah, atau menganggap titik putih bergerak 1 langkah. Target 90 dtk.");
// 27 serial: bentuk paling kiri pindah ke kanan + warna dibalik
var r27=function(L){return sv(L.map(function(e,i){var x=14+24*i;return e[0]=="c"?cir(x,50,9,e[1]):e[0]=="s"?sq(x,50,8,e[1]):e[0]=="t"?tri(x,50,9,e[1]):ngon(5,x,50,10,0,e[1])}).join(""))};
var L1=[["c","b"],["s","w"],["t","b"],["p","w"]],ro=function(L){var x=L.slice(1);x.push([L[0][0],L[0][1]=="b"?"w":"b"]);return x};
var L2=ro(L1),L3=ro(L2),L4=ro(L3),L5=ro(L4),L6=ro(L5);
put("p02-27",TS,[L1,L2,L3,L4].map(r27).concat("?"),r27(L5),[r27([L5[0],L5[1],L5[2],[L5[3][0],"w"]]),r27(L6),r27([["c","b"],L5[1],L5[2],L5[3]]),r27([L5[0],["s","w"],L5[2],L5[3]])],0,
"Tiap langkah bentuk paling kiri pindah ke ujung kanan dan warnanya dibalik. Gambar ke-5: lingkaran putih, persegi hitam, segitiga putih, segi lima hitam. Jebakan: lupa membalik warna bentuk yang pindah, menggeser dua kali (opsi B), atau mengubah warna bentuk yang tidak pindah. Target 75 dtk.");
// 28 serial: dua jarum berbeda arah + titik pada langkah genap
var r28=function(a,b,d,sw){var p=pol(a,sw?20:34),q=pol(b,sw?34:20);return sv(cir(50,50,42,"w")+'<path d="M50 50L'+P(p[0],p[1])+'" stroke="'+K+'" stroke-width="3" fill="none"/><path d="M50 50L'+P(q[0],q[1])+'" stroke="'+K+'" stroke-width="6" fill="none"/>'+(d?cir(f1(p[0]),f1(p[1]),5,"b"):"")+cir(50,50,3.5,"b"))};
put("p02-28",TS,[1,2,3,4].map(function(t){return r28(45*t%360,((-90*t)%360+360)%360,t%2==0)}).concat("?"),r28(225,270,false),[r28(225,270,true),r28(270,270,false),r28(225,90,false),r28(225,270,false,true)],2,
"Jarum panjang maju 45° searah jarum jam tiap langkah, jarum pendek mundur 90°, dan titik hitam di ujung jarum panjang hanya muncul pada langkah genap. Gambar ke-5: jarum panjang di 225°, jarum pendek di 270° (kiri), tanpa titik. Jebakan: titik tetap muncul, arah jarum pendek, atau panjang kedua jarum tertukar. Target 90 dtk.");
// 29 serial: persegi bersarang bertambah, berputar 15 derajat tiap lapis
var r29=function(n,inv,dr){var s="";for(var i=0;i<n;i++)s+=ngon(4,50,50,44-8*i,45+dr*i,((i+(inv?1:0))%2)?"b":"w");return sv(s)};
put("p02-29",TS,[1,2,3,4].map(function(t){return r29(t,0,15)}).concat("?"),r29(5,0,15),[r29(4,0,15),r29(5,1,15),r29(5,0,25),r29(5,0,-15)],4,
"Tiap langkah ditambah satu persegi di dalam, ukurannya mengecil, warna selang-seling putih–hitam dari luar, dan tiap persegi terputar 15° lebih besar daripada persegi di luarnya. Gambar ke-5: lima persegi, yang terluar putih. Jebakan: warna dimulai dari hitam, kenaikan sudut bukan 15°, atau arah putar terbalik. Target 75 dtk.");
// 30 analogi: putar 90 berlawanan arah jarum jam + balik warna petak
var cpl=function(S){return rg(0,8).filter(function(i){return S.indexOf(i)<0})},rc=function(S){return ap(ap(ap(S,"r90"),"r90"),"r90")};
var PA2=[0,3,4,8],PC2=[1,2,3,7];FIG._g2={PA2:PA2,PC2:PC2,cpl:cpl,rc:rc,ap:ap};
put("p02-30",TA,[gr(PA2),":",gr(cpl(rc(PA2))),"=",gr(PC2),":","?"],gr(cpl(rc(PC2))),[gr(rc(PC2)),gr(cpl(PC2)),gr(cpl(ap(PC2,"r90"))),gr(cpl(ap(PC2,"fh")))],1,
"Aturan A ke B: pola diputar 90° berlawanan arah jarum jam, lalu warna tiap petak dibalik. Pengecoh: hanya diputar, hanya dibalik, diputar searah jarum jam lalu dibalik, atau dicerminkan lalu dibalik. Trik: hitung petak hitam (4 menjadi 5) untuk memastikan ada pembalikan warna. Target 90 dtk.");
// 31 analogi: bentuk bertukar + warna dibalik
put("p02-31",TA,[cl([["c","b",2],["s","w",1]]),":",cl([["s","w",2],["c","b",1]]),"=",cl([["c","b",3],["s","w",2]]),":","?"],cl([["s","w",3],["c","b",2]]),[cl([["s","b",3],["c","w",2]]),cl([["c","w",3],["s","b",2]]),cl([["s","w",2],["c","b",3]]),cl([["s","w",3],["c","w",2]])],3,
"Aturan A ke B: tiap lingkaran menjadi persegi dan tiap persegi menjadi lingkaran, sekaligus warnanya dibalik; jumlah tidak berubah. Pengecoh: hanya menukar bentuk, hanya membalik warna, menukar jumlah, atau hanya membalik sebagian. Target 75 dtk.");
// 32 analogi: cermin atas-bawah + arsir
put("p02-32",TA,[gl(G1,D1,0,0,"w"),":",gl(G1,D1,180,1,"h"),"=",gl(G2,D2,0,0,"w"),":","?"],gl(G2,D2,180,1,"h"),[gl(G2,D2,0,1,"h"),gl(G2,D2,180,0,"h"),gl(G2,D2,180,1,"w"),gl(G2,D2,180,1,"b")],0,
"Aturan A ke B: dicerminkan atas–bawah dan diberi arsiran. Pengecoh: dicerminkan kiri–kanan, diputar 180° (berbeda dari cermin pada bentuk tidak simetris), tidak diarsir, atau diisi hitam. Target 75 dtk.");
// 33 matriks: kolom 1 = gabungan kolom 2 dan 3
var dots=function(S){var X=[30,70,30,70],Y=[30,30,70,70],s='<rect x="8" y="8" width="84" height="84" fill="#fff" stroke="'+K+'" stroke-width="2"/>';S.forEach(function(i){s+=cir(X[i],Y[i],9,"b")});return sv(s)};
var R33=[[[0,3],[1]],[[1,2],[2,3]],[[0,1],[1,2]]],un=function(a,b){return a.concat(b).filter(function(k,i,x){return x.indexOf(k)==i})},q33=[];
R33.forEach(function(r,i){q33.push(i==2?"?":dots(un(r[0],r[1])),dots(r[0]),dots(r[1]))});
put("p02-33",TM,q33,dots(un(R33[2][0],R33[2][1])),[dots(xr(R33[2][0],R33[2][1])),dots(R33[2][0]),dots(R33[2][1]),dots([1])],2,
"Hasil berada di kolom pertama, bukan ketiga: kolom 1 = gabungan titik kolom 2 dan kolom 3. Baris ke-2 membuktikan gabungan (bukan XOR) karena titik yang ada di keduanya tetap muncul. Baris 3: titik kiri atas, kanan atas, dan kiri bawah. Jebakan: memakai XOR, menyalin salah satu gambar, atau hanya irisan. Target 75 dtk.",3);
// 34 matriks: dua penanda mengelilingi bingkai dengan langkah berbeda
var PX=[16,50,84,84,84,50,16,16],PY=[16,16,16,50,84,84,84,50];
var r34=function(b,w){return sv('<rect x="16" y="16" width="68" height="68" fill="#fff" stroke="'+K+'" stroke-width="2.2"/>'+sq(PX[b],PY[b],7,"b")+cir(PX[w],PY[w],7,"w"))};
var q34=[];for(var r=0;r<3;r++)for(var c=0;c<3;c++)q34.push(r==2&&c==2?"?":r34((1+c+3*r)%8,((2-2*c+r)%8+8)%8));
put("p02-34",TM,q34,r34(1,0),[r34(5,0),r34(1,4),r34(0,1),r34(1,6)],4,
"Delapan posisi mengelilingi bingkai. Persegi hitam maju 1 posisi per kolom dan 3 posisi per baris; bulatan putih mundur 2 posisi per kolom dan maju 1 per baris. Sel kanan-bawah: hitam di posisi 1 (tengah atas), putih di posisi 0 (kiri atas). Jebakan: dua penanda dengan arah dan langkah berbeda, salah satunya terbawa aturan penanda lain. Target 100 dtk.",3);
// 35 matriks: jumlah kolom 3 = kolom 1 - kolom 2, warna menurut paritas
var cn=function(t,n){return cl([[t,n%2?"b":"w",n]])},CN=[[5,2,3],[6,4,2],[7,3,4]],q35=[];
for(var r=0;r<3;r++)for(var c=0;c<3;c++)q35.push(r==2&&c==2?"?":cn(["c","s","t"][r],CN[r][c]));
put("p02-35",TM,q35,cn("t",4),[cl([["t","b",4]]),cn("t",10),cn("s",4),cn("t",3)],1,
"Jumlah bentuk di kolom 3 = kolom 1 dikurangi kolom 2 (5−2=3; 6−4=2; 7−3=4); bentuk tiap baris tetap; warna hitam bila jumlahnya ganjil dan putih bila genap. Sel terakhir: 4 segitiga putih. Jebakan: menjumlahkan (10) atau mengabaikan aturan warna. Target 90 dtk.",3);
})();
