/* Vẽ pixel bằng mã: mỗi cây, mỗi thành phẩm là một sprite được dựng một lần rồi lưu cache. */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const ctxOf=(c,read)=>{const g=c.getContext('2d',read?{willReadFrequently:true}:undefined);g.imageSmoothingEnabled=false;return g;};
const h2r=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=h2r(a);b=h2r(b);return r2h(a.map((v,i)=>v+(b[i]-v)*t));};
/* sáng lên thì ngả vàng, tối đi thì ngả tím, để màu ấm như tranh pixel vẽ tay */
const sh=(c,f)=>f>=0?mix(c,'#fff3cf',f):mix(c,'#2a1238',-f);
const disc=(g,x,y,r,c)=>{g.fillStyle=c;for(let j=-Math.ceil(r);j<=r;j++){const w=Math.floor(Math.sqrt(Math.max(0,r*r+.6-j*j)));if(Math.abs(j)<=r)g.fillRect(Math.round(x)-w,Math.round(y)+j,w*2+1,1);}};
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const ln=(g,x0,y0,x1,y1,c,w=1)=>{g.fillStyle=c;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,1);};
const ball=(g,x,y,r,c)=>{disc(g,x,y,r,sh(c,-.28));disc(g,x-.6,y-.6,r-1,c);if(r>=2)R(g,x-r*.5,y-r*.6,Math.max(1,r/3),1,sh(c,.6));};
function outline(c,k=.55){
  const g=ctxOf(c,true),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,s=new Uint8ClampedArray(d);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(s[i+3])continue;
    for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const q=(Y*w+X)*4;
      if(s[q+3]>200){d[i]=s[q]*(1-k)+30*k;d[i+1]=s[q+1]*(1-k)+14*k;d[i+2]=s[q+2]*(1-k)+34*k;d[i+3]=255;break;}}}
  g.putImageData(im,0,0);return c;
}
const LEAF={g:'#5f9a45',s:'#8fae94',d:'#3a7347',y:'#8fbb4a',b:'#5f9c86',p:'#7d4a78',r:'#8a5348'};

/* ---- hoa: vẽ một bông quanh (x,y) ---- */
const FL={
 daisy(g,x,y,a,b,r){for(let k=0;k<14;k++){const t=k/14*6.283,L=Math.cos(t+2.4);ln(g,x+Math.cos(t)*1.5,y+Math.sin(t)*1.5,x+Math.cos(t)*r,y+Math.sin(t)*r*.88,L>.2?sh(a,.35):L<-.4?sh(a,-.2):a);}ball(g,x,y,Math.max(1.6,r*.4),b);},
 cone(g,x,y,a,b,r){for(let k=-3;k<=3;k++)ln(g,x+k*.8,y,x+k*2,y+r-Math.abs(k)*.7,k<0?sh(a,.25):k>1?sh(a,-.2):a,2);disc(g,x,y-1,3,b);R(g,x-2,y-3,1,1,sh(b,.6));R(g,x,y-4,1,1,sh(b,.5));R(g,x+1,y-2,1,1,sh(b,.4));},
 rose(g,x,y,a,b,r){disc(g,x,y,r,sh(a,-.25));disc(g,x-.6,y-.8,r-1,a);for(const [q,w,s] of [[-r*.55,3,-.32],[0,4,.35],[r*.45,3,-.25]]){R(g,x-w/2-1,y+q,w,1,sh(a,s));}R(g,x-1,y-1,2,1,b);R(g,x+1,y,1,2,sh(a,-.4));R(g,x-r+1,y-1,1,2,sh(b,.2));R(g,x-2,y-r+1,2,1,sh(b,.3));},
 cup(g,x,y,a,b,r){disc(g,x,y,r,sh(a,-.2));R(g,x-r,y-r+1,2,r,a);R(g,x+r-1,y-r+1,2,r,sh(a,-.25));disc(g,x-1,y+.5,r-1.5,a);R(g,x-1,y-r,3,2,sh(a,.25));R(g,x-r+1,y-1,1,3,sh(a,.45));disc(g,x,y-1,1.2,b);},
 star(g,x,y,a,b,r=4){for(let k=0;k<5;k++){const t=k/5*6.283-1.57;disc(g,x+Math.cos(t)*r*.62,y+Math.sin(t)*r*.62,r*.42,k===1||k===2?sh(a,-.16):k===4||k===0?sh(a,.3):a);}disc(g,x,y,r>3?1:.6,b);},
 lily(g,x,y,a,b,r){for(let k=0;k<6;k++){const t=k/6*6.283-1.57;ln(g,x,y,x+Math.cos(t)*r*1.15,y+Math.sin(t)*r,k%2?sh(a,-.18):a,2);R(g,x+Math.cos(t)*r*1.2,y+Math.sin(t)*r*1.1,1,1,sh(a,.3));}for(const q of [-2,0,2])R(g,x+q,y+1-Math.abs(q),1,2,b);},
 trump(g,x,y,a,b,r){R(g,x-1,y+1,3,r+2,sh(a,-.25));disc(g,x,y,r,sh(a,-.12));disc(g,x-.5,y-.6,r-1,a);for(let k=0;k<5;k++){const t=k/5*6.283-1.57;ln(g,x,y,x+Math.cos(t)*(r-1),y+Math.sin(t)*(r-1),sh(b,.1));}disc(g,x,y,1,sh(b,.3));},
 globe(g,x,y,a,b,r){ball(g,x,y,r,a);for(let k=0;k<r*4;k++){const t=k*2.4,q=Math.sqrt(k/(r*4))*r;R(g,x+Math.cos(t)*q,y+Math.sin(t)*q,1,1,k%3?b:sh(a,-.3));}},
 thistle(g,x,y,a,b,r){ball(g,x,y+2,r*.62,mix('#6f9150',b,.18));R(g,x-1,y+2,1,1,'#b9cf8a');R(g,x+1,y+3,1,1,'#4b6a3a');for(let k=-3;k<=3;k++)ln(g,x+k*.6,y,x+k*1.35,y-r+Math.abs(k)*.6,k%2?b:k<0?sh(a,.2):a);},
 pea(g,x,y,a,b,r){disc(g,x,y-1,r*.8,a);R(g,x-r*.5,y-r*.8,2,1,sh(a,.4));disc(g,x,y+1.5,r*.45,b);R(g,x,y-2,1,3,sh(a,-.3));},
 iris(g,x,y,a,b,r){ln(g,x-1,y,x-r,y+r*.8,sh(a,-.15),2);ln(g,x+1,y,x+r-1,y+r*.8,sh(a,-.25),2);ln(g,x,y,x,y+r,a,2);R(g,x-3,y+2,2,1,b);R(g,x+2,y+2,2,1,b);R(g,x,y+2,1,3,b);disc(g,x-1.6,y-3,2,sh(a,.3));disc(g,x+1.6,y-3,2,a);R(g,x,y-r-1,1,3,sh(a,.4));},
 orchid(g,x,y,a,b,r){for(const t of [-1.57,-2.7,-.44,2.5,.64])disc(g,x+Math.cos(t)*r*.66,y+Math.sin(t)*r*.6,r*.36,t<-2?sh(a,.25):a);disc(g,x,y+r*.55,r*.36,b);R(g,x-1,y+r*.9,3,1,sh(b,-.2));R(g,x,y,1,1,'#ffe27a');},
 lotus(g,x,y,a,b,r){for(const [dx,s] of [[-r-1,-.2],[r+1,-.28]])ln(g,x,y+3,x+dx,y-1,sh(a,s),3);for(const [dx,dy,s] of [[-r*.7,-r*.75,.12],[r*.7,-r*.75,-.12],[-r*.35,-r,.4],[r*.35,-r,.08]])ln(g,x,y+3,x+dx,y+dy,sh(a,s),3);ln(g,x,y+3,x,y-r*.6,sh(a,.25),3);disc(g,x,y+1,1.6,b);R(g,x-3,y+4,7,1,sh(a,-.3));},
 passion(g,x,y,a,b,r){for(let k=0;k<10;k++){const t=k*.628;ln(g,x,y,x+Math.cos(t)*r,y+Math.sin(t)*r,k%2?'#f4ecff':a,2);}for(let k=0;k<16;k++){const t=k*.393;R(g,x+Math.cos(t)*r*.62,y+Math.sin(t)*r*.62,1,1,b);}disc(g,x,y,1.4,'#e9e39a');R(g,x,y-2,1,2,'#5a8a3a');},
 edel(g,x,y,a,b,r){for(let k=0;k<8;k++){const t=k*.785;ln(g,x,y,x+Math.cos(t)*r*(k%2?.7:1.05),y+Math.sin(t)*r*(k%2?.65:.95),k>3?a:sh(a,-.14),2);}for(const [dx,dy] of [[0,0],[-2,0],[2,0],[-1,-1],[1,1]])R(g,x+dx,y+dy,1,1,b);},
 bellup(g,x,y,a,b,r){disc(g,x,y+1,r-1,sh(a,-.2));for(let k=0;k<5;k++){const t=k/5*6.283-1.57;ln(g,x,y,x+Math.cos(t)*r*1.1,y+Math.sin(t)*r,k<3?a:sh(a,.25),2);}R(g,x,y,1,1,b);},
 hbell(g,x,y,a,b,r=2){R(g,x-1,y,3,1,sh(a,.2));R(g,x-r,y+1,r*2+1,2,a);R(g,x+r,y+1,1,2,sh(a,-.25));R(g,x-r,y+3,1,1,b);R(g,x,y+3,1,1,b);R(g,x+r,y+3,1,1,b);},
 hops(g,x,y,a,b,r){for(let j=0;j<6;j++){const w=[1,3,4,4,3,1][j];R(g,x-w/2,y+j,w+1,1,j%2?a:b);R(g,x-w/2,y+j,1,1,sh(a,.3));}},
 berry(g,x,y,a,b,r=2){ball(g,x,y,r,a);R(g,x-1,y-1,1,1,sh(a,.75));},
 dot(g,x,y,a,b){R(g,x,y,2,2,a);R(g,x,y,1,1,sh(a,.4));R(g,x+1,y+1,1,1,b);}
};
FL.crocus=(g,x,y,a,b,r)=>{FL.cup(g,x,y,a,b,r);ln(g,x-1,y-r+1,x-2,y-r-3,b);ln(g,x,y-r+1,x,y-r-3,b);ln(g,x+1,y-r+1,x+3,y-r-2,b);};
FL.mandrake=FL.bellup;
/* ---- lá ---- */
function leaf(g,t,x,y,d,L,c,s=1){
  const hi=sh(c,.28),lo=sh(c,-.25);
  if(t==='op'){for(const q of [-1,1]){const w=4*s;ln(g,x,y,x+q*w,y-1.5*s,q<0?hi:lo,1);ln(g,x+q,y+1,x+q*w,y-.5*s,c);if(s>.8)ln(g,x+q*2,y+2,x+q*(w-1),y+.5,lo);}}
  else if(t==='ndl'){for(const q of [-1,1])ln(g,x,y,x+q*3*s,y-2*s,q<0?hi:c);}
  else if(t==='fern'){for(const q of [-1,1]){const w=6*s;ln(g,x,y,x+q*w,y-2*s,c);for(let k=2;k<w;k+=2){R(g,x+q*k,y-k*.33-1,1,1,hi);R(g,x+q*k,y-k*.33+1,1,1,lo);}}}
  else if(t==='rnd'){const X=x+d*4*s;ln(g,x,y,X,y-1,lo);disc(g,X,y-1,2.6*s,lo);disc(g,X-.5,y-1.6,2*s,c);R(g,X-1,y-2.5*s,1,1,hi);R(g,X,y-1,1,2,hi);}
  else if(t==='pal'){const X=x+d*4*s;ln(g,x,y,X,y-1,lo);for(const a of [-2.7,-2.1,-1.57,-1,-.4])ln(g,X,y,X+Math.cos(a)*4*s,y+Math.sin(a)*4*s,a<-1.6?hi:a>-1.2?lo:c,2);}
  else if(t==='big'){const w=9*s;for(let k=0;k<w;k++){const q=Math.sin(k/w*3.14)*2.6*s;R(g,x+d*k,y-k*.45-q+(k>w*.6?(k-w*.6)*.9:0),1,q*2+1,d<0?(k%3?c:hi):(k%3?c:lo));}ln(g,x,y,x+d*w*.8,y-w*.3,d<0?hi:sh(c,.12));}
  else {const w=6*s;ln(g,x,y,x+d*w,y-3*s,d<0?hi:c,1);ln(g,x,y+1,x+d*(w-1),y-2*s,d<0?c:lo,1);}
}
function clump(g,rnd,x,y,rx,ry,c,n){
  const cs=[sh(c,-.42),sh(c,-.2),c,sh(c,.2),sh(c,.42)];
  g.fillStyle=cs[0];for(let j=-ry;j<=ry;j++){const w=rx*Math.sqrt(1-(j/ry)**2);g.fillRect(Math.round(x-w),Math.round(y+j),Math.round(w*2),1);}
  const pts=[];for(let i=0;i<n;i++){const a=rnd()*6.283,q=Math.sqrt(rnd());pts.push([Math.cos(a)*q*rx,Math.sin(a)*q*ry]);}
  pts.sort((a,b)=>(b[0]/rx+b[1]/ry)-(a[0]/rx+a[1]/ry));
  pts.forEach(([a,b],i)=>{const l=Math.min(4,Math.max(0,Math.round((-(a/rx)*.8-(b/ry)*1.2+1)*1.7+rnd()*.9-.3)));R(g,x+a,y+b,2,1,cs[l]);if(i%2)R(g,x+a-1,y+b+1,2,1,cs[Math.max(0,l-1)]);});
}
function potion(g,x,y){R(g,x+9,y,6,4,'#b98350');R(g,x+9,y,6,1,'#e2b67a');R(g,x+10,y+4,4,6,'#cfeef0');disc(g,x+12,y+19,10,'#cfeef0');disc(g,x+12,y+20,8,'#f2801e');disc(g,x+11,y+19,6,'#ffb52e');R(g,x+5,y+13,14,2,'#ffe07a');R(g,x+5,y+15,2,5,'#ffffff');for(const [a,b,w] of [[13,14,3],[12,16,3],[11,18,6],[13,20,3],[12,22,3],[11,24,2]])R(g,x+a-1,y+b,w,2,'#fffdf0');}
/* ---- bàn tay cầm dụng cụ, đầu dụng cụ ở (6,8) ---- */
const toolCache={};
function toolSprite(t){
  if(toolCache[t])return toolCache[t];const c=mk(56,60),g=ctxOf(c,true),sk='#f2b98c',sd='#cf8560',sl='#ffd9b0',cl='#4a5c94';
  const arm=(x,y)=>{for(let i=0;i<20;i++){R(g,x+6+i*.8,y+8+i,13,1,i<4?'#e9dcc0':i%5===4?'#3c4a7c':cl);R(g,x+6+i*.8,y+8+i,2,1,i<4?'#fff6df':'#7284bd');}R(g,x+3,y+3,11,7,sk);};
  const fist=(x,y)=>{arm(x,y);disc(g,x+5,y+3,5,sk);R(g,x,y-1,9,2,sl);for(let k=0;k<3;k++){R(g,x-1,y+k*3-1,6,2,sk);R(g,x-1,y+k*3+1,6,1,sd);}R(g,x+4,y-3,5,3,sl);R(g,x+4,y,5,1,sd);};
  if(t==='dig'){ln(g,17,17,29,28,'#8a5530',3);ln(g,17,17,29,28,'#c48a56');R(g,14,14,5,5,'#d8b25a');for(let j=0;j<12;j++){const w=j<4?j*2+1:8-(j>9?2:0);R(g,5+j*.8,6+j*.8,w*.8,1,j%3?'#a9b6bd':'#8494a0');R(g,5+j*.8,6+j*.8,2,1,'#e6eef0');}ln(g,5,6,14,15,'#cfdade',2);fist(25,24);}
  else if(t==='seed'){arm(16,14);disc(g,20,15,6,sk);ln(g,18,12,8,9,sk,3);ln(g,18,17,8,12,sk,3);R(g,8,9,9,1,sl);R(g,9,13,9,1,sd);ball(g,6,10,1.6,'#8a5a30');R(g,3,14,2,2,'#a8763f');R(g,7,17,2,2,'#8a5a30');}
  else if(t==='pat'){arm(18,12);disc(g,20,13,7,sk);for(let k=0;k<4;k++){R(g,3+k,9+k*3,15,2,sk);R(g,3+k,8+k*3,13,1,sl);R(g,3+k,11+k*3,14,1,sd);}R(g,17,6,6,3,sk);}
  else if(t==='water'){const m='#5f98a0';ln(g,7,9,18,18,m,3);R(g,3,6,6,6,sh(m,.25));R(g,3,6,1,6,'#d4eef0');R(g,17,13,19,17,m);R(g,17,13,4,17,sh(m,.35));R(g,31,13,5,17,sh(m,-.25));R(g,17,13,19,2,sh(m,.5));R(g,17,28,19,2,sh(m,-.35));FL.star(g,26,22,'#f6ead0','#e8a83c',4);ln(g,20,12,28,5,sh(m,-.2),2);ln(g,28,5,38,12,sh(m,-.2),2);ln(g,38,12,36,24,sh(m,-.2),2);fist(33,13);}
  else {ln(g,6,8,22,20,'#dfe8ea',2);ln(g,8,14,22,20,'#9fb0b8',2);R(g,20,19,3,3,'#d8b25a');ln(g,22,21,28,26,'#b8433a',3);disc(g,29,20,4,'#c94b45');disc(g,29,20,2,'#0000');fist(27,22);}
  return toolCache[t]=outline(c,.7);
}
/* biểu tượng 16x16 cho giao diện */
const ICON={
 book:g=>{R(g,2,2,12,12,'#a8442f');R(g,2,2,2,12,'#7a2c22');R(g,5,12,9,2,'#f6ead0');FL.star(g,9,7,'#ffe9a8','#e8a83c',3);},
 bag:g=>{disc(g,8,10,5,'#c79458');disc(g,7,9,3.5,'#e2b67a');R(g,5,2,6,3,'#e2b67a');R(g,4,5,8,1,'#c94b45');},
 craft:g=>{R(g,3,8,10,4,'#8d97a0');R(g,4,12,8,2,'#6d7782');R(g,2,7,12,2,'#c3ccd0');ln(g,8,8,13,1,'#c79458',2);},
 shop:g=>{R(g,2,8,12,6,'#a56c3e');for(let i=0;i<6;i++)R(g,2+i*2,3,2,5-(i%2),i%2?'#f6ead0':'#c94b45');R(g,6,9,4,5,'#5a3420');},
 gacha:g=>{disc(g,8,6,5,'#dcecee');ball(g,6,7,1.6,'#e0607a');ball(g,10,7,1.6,'#6f9ae0');ball(g,8,4,1.6,'#f2c23c');R(g,3,10,10,5,'#c94b45');R(g,6,11,4,2,'#ffe9a8');},
 order:g=>{R(g,3,1,10,14,'#f6ead0');R(g,3,1,10,2,'#c79458');R(g,5,5,6,1,'#8a6a4a');R(g,5,8,6,1,'#8a6a4a');R(g,5,11,4,1,'#8a6a4a');},
 coin:g=>{disc(g,8,8,6,'#c9862a');disc(g,7.5,7.5,5,'#f6c846');R(g,7,5,2,6,'#c9862a');R(g,5,4,2,1,'#fff1b0');},
 gear:g=>{for(let k=0;k<8;k++)R(g,7+Math.cos(k*.785)*5.5,7+Math.sin(k*.785)*5.5,3,3,'#c3a27a');disc(g,8,8,4.4,'#c3a27a');disc(g,8,8,1.6,'#4a2c20');},
 garden:g=>{R(g,1,11,14,4,'#8a5a38');R(g,1,11,14,1,'#b9824f');ln(g,5,11,5,5,'#5f9a45');ln(g,11,11,11,6,'#5f9a45');FL.star(g,5,4,'#ffc2d6','#f2c23c',3);FL.star(g,11,5,'#fff','#f2c23c',2.8);},
 home:g=>{for(let i=0;i<7;i++)R(g,8-i,1+i,i*2+1,1,'#b5442f');R(g,3,8,11,7,'#ecd3a2');R(g,7,10,3,5,'#7a4a2c');R(g,4,9,2,2,'#8fd0f0');R(g,11,9,2,2,'#8fd0f0');},
 dry:g=>{R(g,0,2,16,1,'#c79458');for(const [x,c] of [[3,'#9b7fd4'],[8,'#e0607a'],[13,'#f2c23c']]){ln(g,x,3,x,8,'#7d9a52');R(g,x-1,8,3,5,c);}},
 lock:g=>{R(g,3,7,10,8,'#c79458');R(g,5,2,6,2,'#8a97a0');R(g,4,3,2,5,'#8a97a0');R(g,10,3,2,5,'#8a97a0');R(g,7,10,2,3,'#4a2c20');},
 dig:g=>{ln(g,9,8,14,13,'#a56c3e',2);for(let j=0;j<7;j++)R(g,2+j*.8,2+j*.8,5,1,j%2?'#a9b6bd':'#dfe8ea');},
 seed:g=>{ball(g,6,7,2.6,'#a8763f');ball(g,11,10,2.2,'#8a5a30');R(g,6,3,1,2,'#8fbb4a');R(g,7,2,2,1,'#8fbb4a');},
 cover:g=>{for(let j=0;j<6;j++)R(g,7-j,6+j,2+j*2,1,j<1?'#a87044':'#7a4a2c');R(g,5,2,2,2,'#7a4a2c');R(g,10,3,2,2,'#a87044');},
 pat:g=>{R(g,3,5,10,6,'#f2b98c');R(g,3,3,2,3,'#f2b98c');R(g,6,2,2,4,'#f2b98c');R(g,9,2,2,4,'#f2b98c');R(g,12,4,2,4,'#f2b98c');R(g,3,10,10,2,'#cf8560');},
 water:g=>{disc(g,8,10,4.2,'#5fa8e0');R(g,7,3,2,4,'#5fa8e0');R(g,8,1,1,3,'#5fa8e0');R(g,5,9,1,3,'#dff2ff');},
 cut:g=>{ln(g,2,2,10,10,'#dfe8ea',2);ln(g,13,2,5,10,'#a9b6bd',2);for(const x of [4,12]){R(g,x-2,10,5,5,'#c94b45');R(g,x-1,11,3,3,'#fbf0d6');}}
};
const iconCache={};
const iconCanvas=n=>iconCache[n]||(iconCache[n]=(()=>{const c=mk(16,16);ICON[n](ctxOf(c,true));return outline(c,.8);})());
/* chữ số 3x5 cho đồng hồ trên chậu */
const GL={'0':[7,5,5,5,7],'1':[2,6,2,2,7],'2':[7,1,7,4,7],'3':[7,1,7,1,7],'4':[5,5,7,1,1],'5':[7,4,7,1,7],'6':[7,4,7,5,7],'7':[7,1,1,2,2],'8':[7,5,7,5,7],'9':[7,5,7,1,7],':':[0,2,0,2,0]};
function digits(g,str,x,y,c){const w=str.length*4-1;x=Math.round(x-w/2);R(g,x-2,y-2,w+4,9,'#2a1620');g.fillStyle=c;for(const ch of str){GL[ch].forEach((r,j)=>{for(let k=0;k<3;k++)if(r&(4>>k))g.fillRect(x+k,y+j,1,1);});x+=4;}}
