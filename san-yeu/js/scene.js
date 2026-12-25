/* Cảnh núi đêm: các lớp chạy lệch tốc độ, vẽ một lần rồi giữ lại. */
const SC={H:216,G:172,LEN:2300};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
function paint(w,h,fn){const c=mkc(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=fn(x,y);if(!q)continue;const i=(y*w+x)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=q[3]===undefined?255:q[3];}g.putImageData(im,0,0);return c;}
const HX=a=>a.map(PX.hex);
/* mỗi đoạn núi một tông trời; "mau" là lúc trăng hoá đỏ */
const THEME={
 tim:{sky:['#160f2e','#1f1741','#2c2055','#402c68','#5c3a76','#80497c','#a85d78','#c97a72'],moon:['#fff3cf','#f7ddaa','#e6bd8c','#cf9c7c'],far:['#6d4a86','#5a3d78','#7d5690','#4a3269','#5a3f78','#8d6496','#e0b8c0'],mid:['#352a5c','#423470','#544284','#6a4f8a'],near:['#1f1c40','#2a2752','#383468','#4a3a6c'],grass:'#3f7a5c',trees:['maple','pine','maple2']},
 ngoc:{sky:['#081c28','#0c2834','#103844','#184e58','#246a6c','#3a8a80','#62a890','#98c4a0'],moon:['#f4fbd8','#dcecb4','#b8d29a','#94b48c'],far:['#2a6a70','#205660','#367a7c','#184650','#205a60','#4a8c86','#a8d0b4'],mid:['#10363e','#17464c','#22585a','#2e6a68'],near:['#0a222c','#102e38','#183e46','#204a50'],grass:'#4a8a4e',trees:['pine','pine','maple']},
 tuyet:{sky:['#101a3a','#18264e','#223664','#30507e','#46709a','#6a92b2','#94b4c8','#c4d6da'],moon:['#ffffff','#e6eefa','#c6d6ec','#a4b8d6'],far:['#54749a','#426088','#6888ac','#34507a','#42608a','#86a2c0','#f0f6fc'],mid:['#263a62','#324a76','#5c7a9e','#6a88aa'],near:['#182848','#22365c','#3e587e','#48648a'],grass:'#c4d8ea',trees:['pine','pine','pine'],snow:1},
 mau:{sky:['#0a0410','#140616','#1f081c','#2e0a20','#440e24','#5e1428','#7c1e2c','#9a3030'],moon:['#ff5a40','#e03a32','#b82430','#8a1a2c'],far:['#3a1430','#2e1028','#481a36','#240c22','#2e1026','#4e1c34','#7a2a38'],mid:['#1a0a1c','#220e22','#30142a','#34142a'],near:['#0e0612','#140818','#1e0c20','#220e22'],grass:'#3a2c38',trees:['maple','pine','maple2'],blood:1}};
/* sống núi lặp lại được theo chiều ngang */
function ridge(w,seed,base,amp,oct=5){const r=rnd(seed),a=[];for(let k=1;k<=oct;k++)a.push([k*(k>3?2:1),r()*6.28,amp/Math.pow(k,1.15)]);return Array.from({length:w},(_,x)=>base+a.reduce((s,[f,p,m])=>s+Math.sin(x/w*6.283*f+p)*m,0));}
function buildSky(w,ex=0,T=THEME.tim){const C=HX(T.sky),MC=HX(T.moon),H=SC.H+ex,r=rnd(7),st=Array.from({length:90},()=>[r()*w|0,r()*(96+ex)|0,r()]);
  const mx=Math.round(w*.66),my=52+Math.round(ex*.55),R=31;const c=paint(w,H,(x,y)=>{let k=Math.pow(y/(150+ex),1.25)*7;const d=Math.hypot(x-mx,y-my);if(d>R)k+=Math.max(0,1.5-(d-R)/26);k=Math.max(0,Math.min(7,k));const i=Math.floor(k);
    if(d<=R){const cr=[[-10,-9,7],[9,4,9],[-7,13,5],[13,-14,4],[-19,4,4],[2,-20,3]].some(([a,b,q])=>Math.hypot(x-mx-a,y-my-b)<q),l=(x-mx+(y-my)*.9)/R;let t=l>.75?2:l>.15?1:0;if(cr)t++;return MC[Math.min(3,t)];}
    return C[k-i>bay(x,y)&&i<7?i+1:i];});
  const g=c.getContext('2d');for(const [x,y,q] of st){if(Math.hypot(x-mx,y-my)<R+6)continue;g.fillStyle=q>.7?'#fff3cf':q>.35?'#b79ac8':'#6a5590';g.fillRect(x,y,1,1);if(q>.93){g.fillStyle='#8a70b0';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);g.fillStyle='#fff';g.fillRect(x,y,1,1);}}
  /* mây dải mỏng vắt ngang trăng */
  const cl=(x,y,l,co)=>{g.fillStyle=co;for(let i=0;i<4;i++){const s=l*(1-Math.abs(i-1.4)*.27);g.fillRect(Math.round(x-s/2+(i%2)*5),y+i,Math.round(s),1);}};
  cl(mx+20,my+12,64,T.sky[4]);cl(mx-26,my+22,54,T.sky[5]);cl(w*.2,40+ex*.6,86,'#402c68');cl(w*.32,70+ex*.8,60,'#5c3a76');cl(w*.9,84+ex,70,'#80497c');return c;}
function buildFar(w,T=THEME.tim){const a=ridge(w,3,104,20),b=ridge(w,11,128,15),C=HX(T.far);
  return paint(w,SC.H,(x,y)=>{if(y>b[x]){const s=b[(x+3)%w]-b[x];const e=(y-b[x]);if(e<1.2)return C[5];const m=Math.max(0,(y-134)/48);if(m>bay(x,y))return C[5];return(s+Math.sin(x*.21+y*.13)*.9>.3&&e<26)?C[4]:C[3];}
    if(y>a[x]){const e=y-a[x];if(e<8+Math.sin(x*.5)*3&&a[x]<96)return e<5+Math.sin(x*.9)*2?C[6]:C[2];const s=a[(x+3)%w]-a[x];const m=(y-108)/40;if(m>bay(x,y))return C[5];return s+Math.sin(x*.16+y*.2)*.8>.4?C[1]:C[0];}return null;});}
function pineRow(w,seed,base,hh,cols,n,mist){const r=rnd(seed),T=Array.from({length:n},(_,i)=>({x:(i+r()*.8)*w/n,h:hh*(.6+r()*.6),b:base+r()*8}));const [c0,c1,c2]=HX(cols),mi=PX.hex(mist);
  const c=mkc(w,SC.H),g=c.getContext('2d');g.fillStyle=cols[0];
  for(const t of T.sort((a,b)=>a.h-b.h))for(const o of [-w,0,w]){for(let y=0;y<t.h;y++){const k=y/t.h,step=(y%8)/8,half=(1+k*t.h*.25)*(.55+step*.55);const Y=Math.round(t.b-t.h+y);for(let x=-Math.round(half);x<=half;x++){const jag=((x*7+Y*3)&3)===0&&Math.abs(x)>half-2;if(jag)continue;g.fillStyle=x<-half*.35&&step>.25?cols[2]:step<.25||x>half*.4?cols[0]:cols[1];g.fillRect(Math.round(t.x+o+x),Y,1,1);}}}
  g.fillStyle=cols[0];g.fillRect(0,base,w,SC.H-base);
  const im=g.getImageData(0,0,w,SC.H),d=im.data;for(let y=0;y<SC.H;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!d[i+3])continue;const m=(y-(base-hh*.42))/(hh*1.5);if(m>bay(x,y)){d[i]=mi[0];d[i+1]=mi[1];d[i+2]=mi[2];}}g.putImageData(im,0,0);return c;}
function buildGround(w,T=THEME.tim){const s=new PX.Spr(w,SC.H-SC.G+52),r=rnd(21),H=s.h,top=8;
  s.put(0,top,w-1,H-1,'#5a3f4e',{lv:3},(x,y)=>1);const e='#5a3f4e';
  for(let i=0;i<250;i++){const x=r()*w,y=top+7+r()*(H-top),a=3+r()*7;for(const o of [-w,0,w])s.ell(x+o,y,a,a*.62,r()>.5?'#6a5264':'#4d3a50',{b:-.25-(y-top)/H*.5});}
  for(let y=0;y<H;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s.c[i]&&s.v[i]>1&&(y-top)/H>.35+bay(x,y)*.8)s.v[i]--;}
  const g=PX.ramp(T.grass);for(let x=0;x<w;x++){const d=4+Math.round(Math.sin(x*.7)*1.2+Math.sin(x*.23)*1.6+((x*13)%5===0?2:0));for(let y=0;y<d;y++){const i=(top+y)*w+x;s.c[i]=g;s.v[i]=y===0?4:y<2?3:y<d-1?2:1;}}
  for(let i=0;i<w/5;i++){const x=Math.floor(r()*w),h=2+r()*5|0,l=r()>.5?1:-1;for(let k=0;k<h;k++){const X=(x+(k>h*.6?l:0)+w)%w,j=(top-k)*w+X;s.c[j]=g;s.v[j]=k>h-2?5:3;}}
  return s.canvas({edge:'#1b1230'});}
/* vật trang trí */
const PROPS={
 torii(){const s=new PX.Spr(156,136),c='#d8452e',k='#38283c';for(const [x,b] of [[116,-.2],[36,0]]){const g=s.cap(x,34,x+(x>76?4:-4),124,5,6,c,{b});s.cap(x+(x>76?4:-4),121,x+(x>76?4:-4),130,7,8,k,{b});for(let i=0;i<6;i++)s.fold(x+2,44+i*13,x+3,50+i*13,-1,g);}
   s.poly([[16,48],[136,48],[136,56],[16,56]],c,{bev:4});s.poly([[70,30],[82,30],[82,48],[70,48]],c,{bev:3});s.poly([[67,27],[85,27],[84,50],[68,50]],'#e0ac48',{bev:2});s.poly([[70,30],[82,30],[81,47],[71,47]],k,{bev:2});s.map(73,33,['.ggg.','..g..','ggggg','.g.g.','g...g','.ggg.','..g..','ggggg'],{g:'#f4d27a'});
   s.blob([[4,20,1],[30,26],[76,28],[122,26],[148,20,1],[144,33,1],[120,35],[76,36],[32,35],[8,33,1]],c,{bev:4});s.blob([[0,10,1],[30,18],[76,20],[122,18],[153,10,1],[149,22,1],[122,27],[76,28],[30,27],[4,22,1]],k,{bev:5,b:.1});
   /* dây thừng thiêng */
   for(let i=0;i<26;i++){const t=i/25,x=36+t*80,y=60+Math.sin(t*3.14)*13;s.ell(x,y,3.2,3.6,'#d9b878',{rot:.7});}for(const t of [.2,.4,.6,.8]){const x=36+t*80,y=64+Math.sin(t*3.14)*13;s.poly([[x-2,y],[x+3,y],[x+1,y+5],[x+5,y+5],[x+2,y+11],[x+6,y+11],[x+3,y+17],[x-1,y+11],[x+1,y+10],[x-3,y+5]],'#f4eede',{bev:2,min:3});}return s;},
 lamp(){const s=new PX.Spr(44,66),c='#8a8a96';s.poly([[8,58],[36,58],[38,64],[6,64]],c,{bev:3});s.cap(22,38,22,57,4.4,5,c,{});s.poly([[11,34],[33,34],[30,40],[14,40]],c,{bev:3});s.poly([[14,20],[30,20],[30,34],[14,34]],c,{bev:3});s.poly([[17,22],[27,22],[27,32],[17,32]],PX.flat('#ffcf6a'),{line:1});s.line(22,22,22,31,'#8a5a3a');s.dot(19,27,'#fff6d0');s.dot(25,28,'#fff6d0');s.blob([[4,19,1],[12,13],[18,9],[26,9],[32,13],[40,19,1],[32,21],[12,21]],c,{bev:4});s.ell(22,6,3.4,4,c,{});for(const [x,y] of [[7,18],[9,17],[10,18],[13,15],[12,59],[14,60],[30,59],[18,46]])s.dot(x,y,'#5f9a5a');return s;},
 jizo(){const s=new PX.Spr(32,42),c='#9a98a4';s.poly([[4,36],[28,36],[30,41],[2,41]],c,{bev:3,b:-.1});s.blob([[8,37],[7,26],[11,18],[21,18],[25,26],[24,37]],c,{bev:6});s.ell(16,12,7.4,8,c,{});s.blob([[9,18],[16,17],[23,18],[22,26],[16,29],[10,26]],'#c83a40',{bev:3});s.map(12,11,['kk..kk','......','......','..kk..'],{k:'#4a4454'});s.ell(16,4.6,7,3,'#c83a40',{});s.dot(8,30,'#5f9a5a');s.dot(9,31,'#5f9a5a');s.dot(23,33,'#5f9a5a');return s;},
 maple(q=1){const s=new PX.Spr(150,150),r=rnd(q*77),k='#4a3040';s.cap(74,148,70,100,8,5.4,k,{});s.cap(70,102,48,66,5,3,k,{});s.cap(70,100,96,62,4.6,2.8,k,{});s.cap(72,108,76,60,4,2.4,k,{b:-.1});for(const [x,d] of [[62,-1],[86,1]])s.cap(74,142,x,149,4,2,k,{});
   const C=['#c8402e','#d8602e','#b03038'];for(const [x,y,a,z] of [[96,34,30,2],[52,32,32,2],[76,24,32,0],[36,56,26,0],[112,54,26,1],[74,48,30,0]]){const g=s.blob(Array.from({length:12},(_,i)=>{const t=i/12*6.283,m=a*(.8+r()*.28);return[x+Math.cos(t)*m,y+Math.sin(t)*m*.66,i%2];}),C[z],{bev:13,b:z===2?-.25:0});
     for(let i=0;i<120;i++){const X=x+(r()-.5)*a*2,Y=y+(r()-.5)*a*1.3,dd=r()>.45?1:-1;s.tone(X,Y,dd,g);s.tone(X+1,Y,dd,g);s.tone(X,Y+1,dd,g);}
     for(let i=0;i<46;i++){const t=r()*6.283,m=a*(.86+r()*.2);s.ell(x+Math.cos(t)*m,y+Math.sin(t)*m*.68,2.6,1.7,C[z],{rot:r()*3,line:0,b:r()*.7-.4});}}return s;},
 pine(){const s=new PX.Spr(140,170),k='#5a3a42',l='#2f6a5a',r=rnd(5);const tk=[[70,168],[66,130],[76,98],[68,66],[74,34]];for(let i=0;i<4;i++){const g=s.cap(...tk[i],...tk[i+1],8-i*1.6,6.4-i*1.6,k,{});for(let j=0;j<6;j++)s.fold(tk[i][0]-5,tk[i][1]-j*6,tk[i][0]+4,tk[i][1]-j*6-3,-1,g);}s.cap(76,98,112,86,3.4,2,k,{});s.cap(68,72,30,62,3,2,k,{});
   for(const [x,y,a] of [[112,82,26],[30,58,28],[100,52,24],[48,34,24],[76,20,30]]){const g=s.blob([[x-a,y+3,1],[x-a*.7,y-5],[x-a*.2,y-11],[x+a*.4,y-10],[x+a*.85,y-3],[x+a,y+4,1],[x+a*.5,y+6],[x,y+4],[x-a*.5,y+7]],l,{bev:8});for(let i=0;i<34;i++){const X=x+(r()-.5)*a*1.8,Y=y-2+(r()-.5)*13;s.fold(X,Y+2,X+1,Y-1,r()>.4?1:-1,g);}}return s;},
 bush(){const s=new PX.Spr(76,46),r=rnd(3);for(const [x,y,a,b] of [[20,28,17,-.1],[56,28,17,-.25],[38,22,21,0],[30,34,18,0],[50,35,16,-.12]]){const g=s.blob(Array.from({length:14},(_,i)=>{const t=i/14*6.283,m=a*(i%2?1.04:.84);return[x+Math.cos(t)*m,y+Math.sin(t)*m*.72,i%2];}),'#3a6a56',{bev:8,b});for(let i=0;i<30;i++){const X=x+(r()-.5)*a*1.6,Y=y+(r()-.5)*a*1.1;s.fold(X,Y,X+2,Y-1,r()>.5?1:-1,g);}}return s;},
 rock(){const s=new PX.Spr(84,30);const g=s.blob([[2,8,1],[14,4],[40,3],[68,4],[81,8,1],[74,18],[58,25],[38,28],[20,23],[8,16]],'#6d5a72',{bev:9});s.fold(20,12,30,22,-1,g);s.fold(52,10,58,22,-1,g);const m=PX.ramp('#3f7a5c');for(let x=2;x<82;x++){let y=0;while(y<29&&!s.c[y*84+x])y++;const d=3+((x*7)%5>2?2:0)+Math.round(Math.sin(x*.5));for(let k=0;k<d;k++){const i=(y+k)*84+x;if(s.c[i]){s.c[i]=m;s.v[i]=k===0?5:k<2?3:2;}}}return s;}
};
function glow(r,c){const [a,b,d]=PX.hex(c);return paint(r*2,r*2,(x,y)=>{const q=1-Math.hypot(x-r+.5,y-r+.5)/r;if(q<=0)return null;return[a,b,d,Math.floor(q*5+bay(x,y)*.9)*15];});}
/* tia nổ khi trúng đòn */
function burst(r,k,cols){const s=new PX.Spr(r*2+4,r*2+4),c=r+2;cols.forEach((q,j)=>{const n=16,m=r*(1-j*.26);s.poly(Array.from({length:n},(_,i)=>{const t=i/n*6.283+k,R=i%2?m*.45:m*(i%4?.78:1);return[c+Math.cos(t)*R,c+Math.sin(t)*R];}),PX.flat(q),{line:0});});return s.canvas({edge:cols[0]});}
function crescent(R,a0,a1,cols){const s=new PX.Spr(R*2+6,R*2+6),c=R+3;cols.forEach((q,j)=>{const P=[],n=14;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push([c+Math.cos(a)*(R-j*1.5),c+Math.sin(a)*(R-j*1.5)]);}for(let i=n;i>=0;i--){const t=i/n,a=a0+(a1-a0)*t,w=Math.sin(t*3.14)*(R*.36-j*3);P.push([c+Math.cos(a)*(R-w-j*.5),c+Math.sin(a)*(R-w-j*.5)]);}s.poly(P,PX.flat(q),{line:0});});return s.canvas({edge:cols[0]});}
/* ---- nhà ---- */
function buildRoom(w,h,ex){const s=new PX.Spr(w,h+ex),B=h+ex,G=SC.G+ex,wd='#7a4e3a',dk='#4a2e34';
  s.put(0,0,w-1,B-1,'#6a4640',{lv:2},()=>1);
  for(let y=0;y<G;y++)for(let x=0;x<w;x++){const i=y*w+x;if(y%16===0)s.v[i]=1;else if(((x+(y>>4)*37)%74)===0)s.v[i]=1;else if(((x*3+y*7+(y>>4)*13)%29)===0)s.v[i]=3;if(y<ex+30&&bay(x,y)>(y/(ex+30)))s.v[i]=Math.max(0,s.v[i]-1);}
  for(let x=-10;x<w;x+=150){s.poly([[x,0],[x+9,0],[x+9,G],[x,G]],dk,{bev:3});}
  s.poly([[0,ex+18],[w,ex+18],[w,ex+27],[0,ex+27]],dk,{bev:3});
  for(let x=0;x<w;x+=46){s.poly([[x,G+2],[x+46,G+2],[x+46,B],[x,B]],x%92?'#8a5e42':'#7e553c',{bev:4});for(let k=0;k<5;k++)s.fold(x+4+k*3,G+6+k*9,x+36,G+6+k*9,-1);}
  s.poly([[0,G-3],[w,G-3],[w,G+4],[0,G+4]],'#a8744e',{bev:3});return s.canvas({edge:'#1b1230'});}
Object.assign(PROPS,{
 door(){const s=new PX.Spr(84,120);s.poly([[2,2],[82,2],[82,120],[2,120]],'#4a2e34',{bev:4});for(const x of [8,44]){s.poly([[x,10],[x+33,10],[x+33,118],[x,118]],PX.flat('#2c2055'),{line:1});for(let y=12;y<117;y++)for(let i=1;i<32;i++){const Y=(y-12)/105;s.dot(x+i,y,Y<.6?(Y*2.2>bay(i,y)+.5?'#5c3a76':'#2c2055'):(y+((i*5)%7)>88?'#1f1c40':'#80497c'));}s.line(x+16,10,x+16,118,'#7a4e3a',2);for(const y of [36,64,92])s.line(x,y,x+32,y,'#7a4e3a',2);}s.ell(30,26,8,8,PX.flat('#fff3cf'),{line:0});s.line(24,10,24,118,'#7a4e3a',2);return s;},
 bench(){const s=new PX.Spr(104,72);for(const x of [12,90])s.poly([[x-4,34],[x+4,34],[x+4,71],[x-4,71]],'#5a3830',{bev:2});s.poly([[8,50],[94,50],[94,55],[8,55]],'#5a3830',{bev:2});s.poly([[2,28],[102,28],[102,37],[2,37]],'#8a5a3a',{bev:4});
  s.ell(22,22,9,7,'#4a4a5a',{});s.ell(22,17,7.4,2.4,'#2a2438',{});s.cap(28,16,34,6,1.4,1.4,'#a8784a',{});for(const [x,y,a] of [[46,14,.1],[54,16,-.15],[62,14,.05]])talisman(s,x,y,a,12);s.ell(76,24,4,4,'#c23a44',{});s.cap(76,14,76,20,1,1.4,'#e0ac48',{});s.poly([[84,20],[98,20],[98,28],[84,28]],'#c8a060',{bev:2});s.cap(86,18,96,13,1.6,1.6,'#a9b4c8',{});s.ell(30,62,8,8,'#a87a3a',{});s.ell(30,54,4,2.4,'#6a4028',{});s.poly([[52,56],[78,56],[78,70],[52,70]],'#6a4a3a',{bev:3});return s;},
 tu(){const s=new PX.Spr(92,116);s.poly([[4,8],[60,8],[60,112],[4,112]],'#8a3a3a',{bev:5});for(const x of [8,33]){s.poly([[x,14],[x+23,14],[x+23,106],[x,106]],'#b04a42',{bev:3});s.ell(x===8?28:36,62,2,3,'#e0ac48',{});}s.map(14,28,['..g..','.ggg.','ggggg','.ggg.','..g..'],{g:'#e0ac48'});s.map(42,28,['..g..','.ggg.','ggggg','.ggg.','..g..'],{g:'#e0ac48'});
  s.ell(76,62,14,30,'#7a4e3a',{});s.ell(76,62,11,27,PX.flat('#8fb8d8'),{line:1});for(let i=0;i<20;i++){s.dot(70+i*.5,72-i*1.4,'#d8ecf8');s.dot(74+i*.5,74-i*1.4,'#b8d8ec');}s.poly([[72,92],[80,92],[84,114],[68,114]],'#7a4e3a',{bev:3});return s;},
 nem(){const s=new PX.Spr(70,18);s.blob([[2,8],[10,5],[62,5],[69,9],[66,17],[4,17]],'#e9e2d6',{bev:4});s.blob([[24,3],[64,3],[69,9],[67,16],[22,16]],'#5a78c4',{bev:5});s.ell(11,6,8,4.4,'#f4eede',{});return s;}
});
