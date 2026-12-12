// Gambar soal figural (SVG dibuat otomatis). Kunci "p01-26" = soal TIU nomor 26 di Paket 01.
(function(){
var K="#1d1530",C={b:K,w:"#fff",g:"#a99fbe"};
var A=function(f){return 'fill="'+C[f]+'" stroke="'+K+'" stroke-width="2.5" stroke-linejoin="round"'};
var sv=function(i){return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">'+i+'</svg>'};
var pt=function(x,y){return x.toFixed(1)+","+y.toFixed(1)};
function reg(n,x,y,s){var p=[];for(var i=0;i<n;i++){var a=(-90+360*i/n)*Math.PI/180;p.push(pt(x+s*Math.cos(a),y+s*Math.sin(a)))}return p.join(" ")}
function sh(t,f,s,x,y){
  x=x==null?50:x;y=y==null?50:y;s=s||30;
  if(t=="c")return '<circle cx="'+x+'" cy="'+y+'" r="'+s+'" '+A(f)+'/>';
  if(t=="s")return '<rect x="'+(x-s*.85)+'" y="'+(y-s*.85)+'" width="'+s*1.7+'" height="'+s*1.7+'" '+A(f)+'/>';
  if(t=="t")return '<polygon points="'+reg(3,x,y+s*.12,s*1.1)+'" '+A(f)+'/>';
  if(t=="p")return '<polygon points="'+reg(5,x,y,s)+'" '+A(f)+'/>';
  var p=[];for(var i=0;i<10;i++){var a=(-90+36*i)*Math.PI/180,q=i%2?s*.45:s;p.push(pt(x+q*Math.cos(a),y+q*Math.sin(a)))}
  return '<polygon points="'+p.join(" ")+'" '+A(f)+'/>';
}
var ARW="M50 10 L74 42 L58 42 L58 90 L42 90 L42 42 L26 42 Z";
function ar(r,n){
  var d="",cy=50,sc=1;
  if(n){cy=34;sc=.55;for(var i=0;i<n;i++)d+='<circle cx="'+(50+(i-(n-1)/2)*14)+'" cy="84" r="5" fill="'+K+'"/>'}
  return sv('<g transform="translate(50 '+cy+') rotate('+r+') scale('+sc+') translate(-50 -50)"><path d="'+ARW+'" fill="'+K+'"/></g>'+d);
}
function hf(r){return sv('<circle cx="50" cy="50" r="34" fill="#fff" stroke="'+K+'" stroke-width="2.5"/><path d="M50 16 A34 34 0 0 0 50 84 Z" fill="'+K+'" transform="rotate('+r+' 50 50)"/>')}
function tri(r){return sv('<g transform="rotate('+r+' 50 50)">'+sh("t","b",30)+'</g>')}
function g2(b){var s="";for(var i=0;i<4;i++)s+='<rect x="'+(14+(i%2)*38)+'" y="'+(14+(i>>1)*38)+'" width="38" height="38" fill="'+(b.indexOf(i)>-1?K:"#fff")+'" stroke="'+K+'" stroke-width="2"/>';return sv(s)}
function nest(o,of,i,inf){return sv(sh(o,of,40)+sh(i,inf,17))}
function one(t,f){return sv(sh(t,f,30))}
function cl(l){
  var a=[];l.forEach(function(e){for(var i=0;i<e[2];i++)a.push(e)});
  var n=a.length,c=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/c),cell=84/Math.max(c,r),s="";
  a.forEach(function(e,i){s+=sh(e[0],e[1],cell*.38,8+(84-c*cell)/2+cell*(i%c+.5),8+(84-r*cell)/2+cell*(Math.floor(i/c)+.5))});
  return sv(s);
}
function dc(n){var c=n<=3?n:n<=6?3:4,r=Math.ceil(n/c),s="";for(var i=0;i<n;i++)s+='<circle cx="'+(50+((i%c)-(c-1)/2)*24)+'" cy="'+(50+(Math.floor(i/c)-(r-1)/2)*24)+'" r="7" fill="'+K+'"/>';return sv(s)}
var T1="Tentukan gambar berikutnya dari pola berikut!",T2="Tentukan gambar yang tepat untuk melengkapi pola berikut!",T3="Tentukan gambar yang melengkapi tanda tanya!";
function cs(a,b,c){return cl([[a,"b",b],[c[0],"b",c[1]]])}
window.FIG=Object.assign(window.FIG||{},{
"p01-26":{t:T1,q:[ar(90,1),ar(180,2),ar(270,3),"?"],o:[ar(0,2),ar(90,4),ar(180,4),ar(0,4),ar(270,4)]},
"p01-27":{t:"Setiap gambar berupa kotak 2×2 dengan satu petak hitam. Tentukan gambar ke-6!",q:[g2([0]),g2([1]),g2([2]),g2([0]),g2([3]),"?"],o:[g2([0]),g2([2]),g2([1]),g2([3]),g2([0,3])]},
"p01-28":{t:T1,q:[hf(0),tri(0),hf(90),tri(270),hf(180),tri(180),hf(270),"?"],o:[tri(0),tri(180),tri(270),hf(270),tri(90)]},
"p01-29":{t:T1,q:[ar(0),ar(45),ar(135),ar(270),"?"],o:[ar(180),ar(225),ar(90),ar(315),ar(0)]},
"p01-30":{t:T2,q:[nest("c","w","t","b"),":",nest("t","w","c","b"),"=",nest("p","w","s","b"),":","?"],o:[nest("s","w","p","b"),nest("p","w","s","b"),nest("s","b","p","w"),nest("p","b","s","w"),nest("s","b","p","b")]},
"p01-31":{t:T2,q:[ar(0),":",ar(270),"=",ar(135),":","?"],o:[ar(315),ar(225),ar(45),ar(180),ar(90)]},
"p01-32":{t:T2,q:[cl([["c","b",2],["t","b",1]]),":",cl([["c","b",4],["t","b",2]]),"=",cl([["s","b",3],["st","b",1]]),":","?"],o:[cl([["s","b",6],["st","b",1]]),cl([["s","b",4],["st","b",2]]),cl([["s","b",5],["st","b",2]]),cl([["s","b",6],["st","b",2]]),cl([["s","b",3],["st","b",2]])]},
"p01-33":{t:T3,c:3,q:[one("c","b"),one("s","w"),one("t","g"),one("t","b"),one("c","w"),one("s","g"),one("s","b"),one("t","w"),"?"],o:[one("c","b"),one("c","g"),one("t","g"),one("s","g"),one("c","w")]},
"p01-34":{t:T3,c:3,q:[g2([0]),g2([3]),g2([0,3]),g2([1]),g2([1,2]),g2([2]),g2([0,1]),g2([1,3]),"?"],o:[g2([0,3]),g2([0,1,3]),g2([3]),g2([0]),g2([0,1])]},
"p01-35":{t:"Setiap kartu berisi sejumlah titik. Tentukan jumlah titik pada kartu bertanda tanya!",c:3,q:[dc(1),dc(2),dc(3),dc(2),dc(3),dc(5),dc(3),dc(5),"?"],o:[dc(6),dc(7),dc(8),dc(9),dc(10)]}
});
})();
