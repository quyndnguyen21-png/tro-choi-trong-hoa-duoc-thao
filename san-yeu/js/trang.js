/* Cung trăng: cung Quảng, cây đa, chú Cuội, chị Hằng, thỏ ngọc và mặt đất trăng */
function drawCung(){const s=new PX.Spr(236,150),X=118,ngoi='#3d8f98',vang='#e8b84a',cot='#b8424a',da='#e6e0f0',lan='#d8d0ea';
  /* mái cong: x tâm, y mép dưới, nửa rộng, nửa đỉnh, cao */
  const mai=(x,y,w,t,h,b=0)=>{const g=s.blob([[x-w-7,y-5,1],[x-w+5,y-1],[x-w*.5,y+1],[x,y+1.6],[x+w*.5,y+1],[x+w-5,y-1],[x+w+7,y-5,1],[x+w*.82,y-h*.36],[x+t,y-h,1],[x-t,y-h,1],[x-w*.82,y-h*.36]],ngoi,{bev:7,b});
      const n=Math.round(w/3.2);for(let i=-n;i<=n;i++){const k=i/n;s.fold(x+k*t,y-h+2,x+k*(w-2),y-1.4,-1,g,k*2.5);}for(let i=-n;i<=n;i++)s.dot(x+i/n*(w-3),y+.4,PX.ramp(vang),i%2?4:3);
      s.cap(x-t-1,y-h,x+t+1,y-h,1.7,1.7,vang,{});for(const d of [-1,1]){s.blob([[x+d*(w+4),y-3],[x+d*(w+10),y-10,1],[x+d*(w+7),y-4],[x+d*(w-1),y-1.6]],vang,{bev:2});s.ell(x+d*(t+1),y-h-2.4,2,2.6,vang,{});s.stroke(x+d*t,y-h,x+d*(w-4),y-4,(a,c)=>{});}return g;};
  const cua=(x,y,w,h)=>{s.poly([[x-w-1,y-h-1],[x+w+1,y-h-1],[x+w+1,y],[x-w-1,y]],'#7a3038',{bev:1});const r=PX.ramp('#ffcf70');for(let j=0;j<h;j++)for(let i=-w;i<w;i++)s.dot(x+i,y-h+j,r,(i+w)%4===3||j%5===4?1:j<h*.5?4:5);};
  const den=(x,y)=>{s.line(x,y-4,x,y,'#7a3038');s.ell(x,y+3.4,3,3.4,'#e8483a',{});s.dot(x-1,y+3,'#ffd98a');s.dot(x,y+3,'#ffd98a');s.dot(x-1,y+2,'#fff0c0');s.line(x,y+7,x,y+9,PX.ramp(vang),4);};
  /* hai lầu bên */
  for(const d of [-1,1]){const x=X+d*88,b=d>0?-.18:0;s.poly([[x-17,136],[x+17,136],[x+15,128],[x-15,128]],da,{bev:2,b});s.poly([[x-11,128],[x-11,104],[x+11,104],[x+11,128]],lan,{bev:3,b});cua(x,127,4,14);for(const q of [-10,10])s.cap(x+q,127,x+q,104,1.7,1.7,cot,{b});mai(x,105,17,8,14,b);
    s.poly([[x-7,92],[x-7,80],[x+7,80],[x+7,92]],lan,{bev:2,b});cua(x,91,3,8);mai(x,81,11,3,15,b);s.ell(x,63,2.6,3.4,vang,{});den(x-d*20,107);}
  /* nền đá trắng ba bậc, lan can */
  s.poly([[X-84,142],[X+84,142],[X+80,132],[X-80,132]],da,{bev:3});s.poly([[X-70,133],[X+70,133],[X+67,123],[X-67,123]],'#f2ecf6',{bev:3});
  for(let i=-7;i<=7;i++)if(Math.abs(i)>1){s.cap(X+i*9.4,130,X+i*9.4,121,1.3,1.3,'#ffffff',{b:-.1});s.ell(X+i*9.4,119.6,1.7,1.7,'#f6e0c0',{});}for(const d of [-1,1]){s.line(X+d*17,124,X+d*66,124,PX.ramp('#ffffff'),3);s.line(X+d*17,127,X+d*66,127,PX.ramp('#ffffff'),2);}
  /* tầng dưới */
  s.poly([[X-56,122],[X-56,88],[X+56,88],[X+56,122]],lan,{bev:4});for(const x of [-42,-24,24,42])cua(X+x,121,6,24);cua(X,121,9,28);for(const x of [-54,-33,-14,14,33,54])s.cap(X+x,122,X+x,88,2.3,2.1,cot,{b:x>20?-.15:0});for(const x of [-54,-33,-14,14,33,54])s.poly([[X+x-3,122],[X+x+3,122],[X+x+3,119.4],[X+x-3,119.4]],'#f2ecf6',{bev:1});
  s.poly([[X-58,91],[X+58,91],[X+58,86],[X-58,86]],'#2f6a86',{bev:2});for(let i=-9;i<=9;i++)s.dot(X+i*6,88,PX.ramp(vang),i%2?5:3);mai(X,87,68,42,20);
  /* biển hiệu có vầng trăng */
  s.poly([[X-10,91],[X+10,91],[X+9,81],[X-9,81]],'#5a2434',{bev:2});s.ell(X,86,3.6,3.6,PX.flat('#ffe690'),{line:0});s.ell(X+1.6,85.2,2.8,2.8,PX.flat('#5a2434'),{line:0});
  /* tầng trên */
  s.poly([[X-37,69],[X-37,50],[X+37,50],[X+37,69]],lan,{bev:3});for(const x of [-26,-13,0,13,26])cua(X+x,68,4,14);for(const x of [-35,-20,-6.5,6.5,20,35])s.cap(X+x,69,X+x,50,1.8,1.7,cot,{});for(let i=-8;i<=8;i++)s.dot(X+i*5,67,PX.ramp('#ffffff'),4);mai(X,51,47,26,18);
  s.poly([[X-17,33],[X-17,22],[X+17,22],[X+17,33]],lan,{bev:2});for(const x of [-9,0,9])cua(X+x,32,3,8);mai(X,23,25,7,16);s.cap(X,6,X,2,1.5,.8,vang,{});s.ell(X,5,3,2.6,vang,{});
  for(const d of [-1,1]){den(X+d*70,88);den(X+d*49,52);}
  /* thang giữa */
  const st=s.poly([[X-11,122],[X+11,122],[X+20,143],[X-20,143]],'#fbf6ee',{bev:2});for(let y=125;y<143;y+=3)s.fold(X-20,y,X+20,y,-2,st);for(const d of [-1,1])s.cap(X+d*12,122,X+d*21,142,1.8,2.2,da,{});return s;}
function drawCayDa(){const s=new PX.Spr(200,186),k='#6e5048',r=rnd(9),T=(P,a,b,o={})=>{let g;for(let i=0;i<P.length-1;i++){const n=P.length-1;g=s.cap(...P[i],...P[i+1],a+(b-a)*i/n,a+(b-a)*(i+1)/n,k,{...o,g:g||PX.id(),line:1});}return g;};
  /* rễ và thân xoắn nhiều nhánh */
  T([[92,140],[70,158],[44,170],[28,180]],8,2.4,{b:-.15});T([[106,140],[132,158],[156,168],[174,180]],8,2.4,{b:-.25});T([[90,132],[80,160],[62,182]],9,3.4);T([[106,132],[118,162],[138,182]],9,3.4,{b:-.12});
  T([[82,96],[56,78],[36,70]],7,3);T([[114,96],[142,80],[164,70]],7,3,{b:-.2});T([[100,96],[104,66],[100,40]],9,4);
  const t=s.blob([[80,184],[86,156],[80,130],[72,100],[86,84],[100,92],[116,82],[128,98],[114,130],[112,156],[120,184],[100,180]],k,{bev:14});
  for(const [a,b,c,d,q] of [[86,180,80,100,6],[92,182,92,96,-5],[99,180,101,98,5],[106,182,112,96,-5],[112,176,120,102,4]]){s.fold(a,b,c,d,-1,t,q);s.fold(a+1,b,c+1,d,-1,t,q);s.fold(a+3,b,c+3,d,1,t,q);}
  s.ell(107,148,5,7,'#4a3038',{});s.ell(107.6,149,3.2,5,'#241420',{line:0});for(let i=0;i<40;i++){const x=74+r()*50,y=96+r()*84;s.tone(x,y,r()>.5?1:-1,t);s.tone(x,y+1,r()>.5?1:-1,t);}
  /* rêu sáng ở gốc */
  for(const [x,y,a] of [[60,180,7],[96,182,9],[136,180,7],[36,179,5]])s.ell(x,y,a,2.8,'#7ab88a',{});
  /* rễ thả */
  for(const [x,y,l] of [[34,84,40],[42,90,58],[54,88,36],[142,90,46],[152,86,64],[166,82,38],[126,96,28],[70,96,26]]){const c=PX.ramp('#8a6a58');for(let i=0;i<l;i++){const X=x+Math.round(Math.sin(i*.12+x)*1.4);s.dot(X,y+i,c,2);if(i<l-7)s.dot(X+1,y+i,c,4);}s.dot(x+Math.round(Math.sin(l*.12+x)*1.4),y+l,'#c8e0a0');}
  /* tán lá: từng cụm, rắc lá lẻ ngoài rìa */
  const C=['#3f7f6c','#4c9474','#68ae7c'];for(const [x,y,a,z] of [[30,66,28,0],[170,64,28,0],[72,74,28,0],[128,74,28,0],[100,82,22,0],[48,44,32,1],[152,42,32,1],[100,56,34,1],[74,28,32,2],[126,26,32,2],[100,16,26,2]]){
    const g=s.blob(Array.from({length:14},(_,i)=>{const w=i/14*6.283,m=a*(.84+r()*.22);return[x+Math.cos(w)*m,y+Math.sin(w)*m*.62,i%2];}),C[z],{bev:12});
    for(let i=0;i<a*4.4;i++){const X=x+(r()-.5)*a*1.9,Y=y+(r()-.5)*a*1.2,d=r()<.5+(y-Y)/a*.7?1:-1;s.tone(X,Y,d,g);s.tone(X+1,Y,d,g);s.tone(X+(d>0?1:0),Y+1,d,g);}
    for(let i=0;i<a*1.5;i++){const w=r()*6.283,m=a*(.86+r()*.2);s.ell(x+Math.cos(w)*m,y+Math.sin(w)*m*.62,2.7,1.7,C[z],{rot:r()*3,line:0,b:r()*.7-.35-Math.sin(w)*.25});}}
  /* dây đỏ quấn thân, lồng đèn treo */
  {const c=PX.ramp('#d8443a');for(let x=76;x<=123;x++){const y=108+Math.sin((x-76)/47*3.14)*6;for(let q=0;q<5;q++)s.dot(x,y+q,c,q===0?5:q===4?1:x<98?4:x<112?3:2);}s.blob([[92,112],[82,106],[80,117],[91,117]],'#e8543a',{bev:3});s.blob([[95,112],[106,107],[107,118],[95,117]],'#e8543a',{bev:3,b:-.1});s.poly([[91,117],[86,131],[90,130],[94,118]],'#d8443a',{bev:2});s.poly([[94,117],[99,133],[102,129],[97,117]],'#d8443a',{bev:2});s.ell(93.4,114.6,2.8,3,'#ffd27a',{});}
  for(const [x,y] of [[62,104],[136,108],[178,90],[20,92]]){s.line(x,y-16,x,y-6,'#7a3038');s.ell(x,y,5,5.6,'#e8543a',{});s.ell(x-.6,y,2,3.6,PX.flat('#ffd98a'),{line:0});s.poly([[x-3,y-6.4],[x+3,y-6.4],[x+3,y-4.6],[x-3,y-4.6]],'#e0ac48',{bev:1});s.line(x,y+6,x,y+10,PX.ramp('#e0ac48'),4);}
  return s;}
/* chú Cuội: áo bà ba, khăn rằn, búi tóc */
function drawCuoi(f=0){return drawHero({...LOOK0,hair:6,outfit:4,head:2,face:0,back:0,weapon:0,skin:2,hairC:0,main:8,sub:2},'idle',f);}
/* chị Hằng cưỡi mây, dải lụa bay */
function drawHang(f){const b=Math.sin(f/8*6.283),h=drawHero({...LOOK0,hair:2,outfit:1,head:5,face:0,back:0,weapon:0,skin:0,hairC:0,main:4,sub:4},'idle',f),s=new PX.Spr(150,140),ox=18,oy=6;
  /* dải lụa: một băng mềm quanh đường cong, đổi bề rộng theo u */
  const lua=(p,w,c,o={})=>{const n=34,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,[x,y]=p(u),[x2,y2]=p(u+.01),l=Math.hypot(x2-x,y2-y)||1,nx=-(y2-y)/l,ny=(x2-x)/l,k=w(u);A.push([x+nx*k,y+ny*k]);B.unshift([x-nx*k,y-ny*k]);}return s.poly([...A,...B],c,{bev:3,...o});};
  const cung=u=>{const a=3.45+u*2.55;return[76+Math.cos(a)*(45+Math.sin(u*9+b)*1.5),70+Math.sin(a)*(48+b)];},gl=PX.id();
  lua(cung,u=>2+Math.sin(u*12.5+b*.6)*1.1+.8,'#f29cc0',{g:gl});
  lua(u=>[33.4-Math.sin(u*3.4+b*.4)*19*u,54+u*50],u=>3-u*1.6+Math.sin(u*8)*.6,'#f29cc0',{g:gl});lua(u=>[118.4+Math.sin(u*3.6+b*.4)*17*u,54+u*44],u=>3-u*1.8+Math.sin(u*8)*.6,'#f29cc0',{g:gl});
  /* tóc dài sau lưng */
  s.blob([[66,54],[76,54],[76,66],[70,86],[62,101],[52,107,1],[57,93],[61,72]],'#3a3148',{bev:6});
  for(let y=0;y<h.h;y++)for(let x=0;x<h.w;x++){const i=y*h.w+x;if(!h.c[i]||y>76)continue;const j=(y+oy)*s.w+x+ox;s.c[j]=h.c[i];s.v[j]=h.v[i];s.g[j]=h.g[i]+1e6;}
  /* búi tóc hai vòng, trâm vàng */
  for(const [x,y,q] of [[69,46,-.35],[79,45.5,.35]]){s.ell(x,y,4.6,7,'#3a3148',{rot:q});s.ell(x,y,1.8,3.6,'#5a3a6a',{rot:q,line:0,max:2});}s.cap(64,53,85,51,1.1,1.1,'#f0c860',{});s.ell(75,50.6,2.8,2.6,'#ffe690',{});s.dot(86,53,'#e8483a');s.dot(86,55,'#f0c860');s.dot(86,56,'#e8483a');
  /* váy dài phủ mây */
  const v=s.blob([[67,78],[81,78],[86,92],[96,106],[108,118+b,1],[80,120],[52,118],[44,114+b,1],[56,104],[63,90]],'#fbeaf2',{bev:9});for(const [a,q,d] of [[69,56,-1],[73,68,1],[76,78,-1],[79,92,-1],[71,62,-1]])s.fold(a,82,q,117,d,v,2);s.poly([[66,77],[82,77],[82.6,82],[65.4,82]],'#e0668c',{bev:2});s.ell(74,80,2.4,2.4,'#f0c860',{});s.line(74,83,73,98,PX.ramp('#e0668c'),3);s.line(75,83,76,95,PX.ramp('#e0668c'),4);
  /* mây cuộn */
  const w='#d8d0f0';for(const [x,y,a,q] of [[36,122,15,-.1],[112,122,16,-.2],[56,120,17,0],[94,120,18,-.05],[75,124,20,.05],[22,127,10,-.1],[128,127,10,-.2]]){const g=s.ell(x+b*(x>75?1:-1),y,a,a*.52,w,{b:q+.25});s.fold(x-a*.4,y+1,x+a*.35,y-1,-1,g,3);}s.blob([[14,130],[40,126],[75,128],[110,126],[138,130,1],[110,135],[70,136],[36,134]],w,{bev:5,b:.1});
  return s;}
/* thỏ ngọc giã thuốc, mặc yếm đỏ */
function drawTho(up){const s=new PX.Spr(64,60),w='#f8f4fa',y=up?-7:4,e=up?1:0;
  s.ell(7,50,4,3.8,w,{});s.blob([[9,56],[8,44],[14,35],[24,36],[29,46],[28,56]],w,{bev:8});s.ell(13,51,6.4,6,w,{});s.ell(16,57,8,2.6,w,{});
  s.blob([[17,37],[27,37],[30,46],[25,52],[19,47]],'#d8443a',{bev:3});s.dot(24,43,'#ffd66a');s.dot(23,44,'#ffd66a');s.dot(25,44,'#ffd66a');s.dot(24,45,'#ffd66a');
  s.blob([[13,18],[7-e,6],[9-e,0],[14,4],[18,16]],w,{bev:3,b:-.2});s.blob([[19,17],[18,4],[22,0],[25,6],[24,17]],w,{bev:3});s.line(10-e,5,14,14,PX.ramp('#f0a0b4'),4);s.line(21,5,21,15,PX.ramp('#f0a0b4'),4);s.line(22,6,22,15,PX.ramp('#f0a0b4'),3);
  const h=s.blob([[9,25],[13,17],[22,16],[30,21],[32,27],[27,33],[16,34],[10,31]],w,{bev:8});s.ell(24,24,2,2.8,'#c8324a',{line:0,max:3});s.dot(23,23,'#fff');s.dot(24,25,'#5a1020');s.dot(24,24,'#5a1020');s.dot(31,26,'#e8708c');s.dot(30,26,'#e8708c');s.dot(29,29,'#8a5060');s.dot(28,30,'#8a5060');for(const [x,Y] of [[19,29],[20,29],[21,29],[20,30]])s.dot(x,Y,'#f8b8c8');s.tone(14,30,-1,h);
  const m=s.poly([[38,41],[60,41],[57,50],[60,57],[38,57],[41,50]],'#5aa89a',{bev:6});s.fold(41,46,57,46,-1,m);s.fold(41,53,57,53,-1,m);s.ell(49,41,11.4,3,'#8ad0c0',{});s.ell(49,40.8,7.6,1.8,PX.flat('#fff0b0'),{line:0});
  s.cap(47,14+y,48.6,36+y,1.7,1.7,'#d8a868',{});s.cap(48.4,29+y,48.8,37+y,3.6,3.8,'#c08a50',{});s.cap(25,40,45,24+y,2.8,2.6,w,{});s.cap(22,42,45,28+y,2.8,2.6,w,{});s.ell(46,26+y,3.2,3,w,{});
  if(up)for(const [x,Y] of [[41,34],[56,32],[52,27]]){s.dot(x,Y,'#fff0b0');s.dot(x,Y-1,'#ffd66a');}return s;}
/* cụm đá, tinh thể và hoa trăng rải trên mặt đất */
function drawDa(k){const s=new PX.Spr(44,34);if(k===0){s.blob([[4,32],[6,22],[14,16],[24,19],[30,32]],'#c8a4a0',{bev:6});s.blob([[20,32],[24,24],[34,24],[40,32]],'#b48c98',{bev:5});}
  if(k===1){for(const [x,h,a,c] of [[14,20,-.25,'#8a9cf0'],[22,30,.05,'#a8b8fc'],[31,18,.3,'#7a86dc']]){const X=x+a*h,Y=32-h;s.poly([[x-4,32],[X-3.4,Y+7],[X,Y],[X+3.4,Y+7],[x+4,32]],c,{bev:3});s.line(x,31,X,Y+3,PX.ramp(c),5);}}
  if(k===2)for(const [x,y] of [[9,18],[20,11],[31,17],[25,23]]){s.line(x,31,x,y,PX.ramp('#6aa88a'),3);for(let i=0;i<5;i++){const w=i/5*6.28-1.57;s.ell(x+Math.cos(w)*3,y+Math.sin(w)*2.6,2.1,1.9,'#d8ccff',{line:i?2:1});}s.dot(x,y,'#ffe690');s.dot(x-1,y,'#ffe690');}return s;}
function buildTrang(W,H){const wide=W>300,hz=Math.round(H*.6),R=Math.max(W*1.5,420),cx=W*.5,cy=hz+R,C=HX(['#0b0a24','#141036','#221648','#38205e','#56306e','#7e4478','#a86280']),M=HX(['#fffbe8','#fbeac4','#f0d2a8','#dcb09c','#b8879a','#8a6490','#5e4676']),r=rnd(31),day=x=>cy-Math.sqrt(R*R-(x-cx)*(x-cx));
  const cr=[];for(let i=0;i<260&&cr.length<(wide?17:15);i++){const v=Math.pow(r(),.7),y=hz+12+v*(H-hz),q=(5+r()*13)*(.45+v*1.1),x=r()*W;if(y>day(x)+q*.4+3&&cr.every(c=>Math.hypot(c[0]-x,(c[1]-y)*2.4)>c[2]+q+5))cr.push([x,y,q]);}
  const no=(x,y)=>Math.sin(x*.031+y*.052)+Math.sin(x*.067-y*.041+2)*.6+Math.sin(x*.13+y*.11)*.25;
  const c=paint(W,H,(x,y)=>{const e=y-day(x);if(e<0){/* trời: tối ở trên, hồng tím sát đường chân, vắt ngang một dải ngân hà */
      let k=Math.pow(Math.max(0,1+e/(H*.62)),2.1)*5.4;const d=((x-W*.5)*.5+(y-hz*.42))/(H*.13),n=no(x*1.4,y*1.4);k+=Math.max(0,1.35-Math.abs(d+n*.4))*(1.1+n*.35);k=Math.max(0,Math.min(6,k));const i=Math.floor(k);return C[k-i>bay(x,y)&&i<6?i+1:i];}
    if(e<1.2)return M[0];const v=e/(H-hz);let k=.35+v*2.5+(x/W-.4)*.8+no(x,y*2.6)*.36+(e<4?-.5:0);
    for(const [a,b,q] of cr){const u=(x-a)/q,w=(y-b)/(q*.4),l=Math.hypot(u,w);if(l<1){k+=w<-.25-u*.3?2.1:w<.35?1.25:.55;if(l>.86&&w>0)k-=.7;break;}if(l<1.24){k+=w+u*.4<0?-1.2:w>.5?.95:-.1;break;}}
    k=Math.max(0,Math.min(6,k));const i=Math.floor(k);return M[k-i>bay(x,y)&&i<6?i+1:i];}),g=c.getContext('2d');
  for(let i=0;i<W*H/420;i++){const x=r()*W|0,y=r()*hz|0,q=r();if(y>day(x)-3)continue;g.fillStyle=q>.8?'#fffbe8':q>.5?'#c8b8f0':q>.25?'#8a78c0':'#ffb8c8';g.fillRect(x,y,1,1);if(q>.965){g.fillStyle='#a890e0';g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5);g.fillStyle='#fff';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);}}
  /* trái đất có quầng khí quyển */
  const Ex=Math.round(wide?W*.93:W*.18),Ey=Math.round(wide?H*.16:H*.1),E=new PX.Spr(56,56),e=E.ell(28,28,23,23,'#3a86d0',{});for(const p of [[[10,22],[16,13],[25,9],[31,13],[27,20],[21,22],[20,28],[14,29]],[[30,24],[38,20],[47,24],[48,33],[41,40],[35,36],[34,29]],[[17,35],[24,34],[28,40],[24,48],[18,43]]]){const w=E.blob(p,'#5cb464',{bev:5,line:0});}for(const [a,b,l] of [[12,31,15],[27,16,14],[32,43,11],[22,25,9]])E.cap(a,b,a+l,b-1.6,1.7,1,'#f6faff',{line:0});
  for(let y=0;y<56;y++)for(let x=0;x<56;x++){const i=y*56+x,d=Math.hypot(x+.5-28,y+.5-28);if(d>23)E.c[i]=null;else if(E.c[i]){const l=(x-28)+(y-28);if(l>17)E.v[i]=Math.max(1,E.v[i]-(l>25?2:1));}}
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(glow(44,'#3a78d8'),Ex-44,Ey-44);g.restore();g.drawImage(E.canvas(),Ex-28,Ey-28);
  /* dãy núi trăng phía xa */
  const nui=(sd,h,a,b)=>{const q=rnd(sd),p=[];let x=-20;while(x<W+30){p.push([x,h*(.35+q()*.65)]);x+=16+q()*26;}const Y=x=>{for(let i=0;i<p.length-1;i++)if(x<p[i+1][0]){const t=(x-p[i][0])/(p[i+1][0]-p[i][0]);return p[i][1]+(p[i+1][1]-p[i][1])*t+(i%2?1:-1)*Math.sin(t*9)*.9;}return 0;};
    const A=HX(a);for(let x=0;x<W;x++){const t=Math.round(day(x)-Y(x));for(let y=t;y<day(x);y++){const k=(y-t)/h,u=x+(y-t)*.55,s=Y(u+3)-Y(u-3)+Math.sin(u*.4+y*.5)*.5;g.fillStyle=`rgb(${(y===t?A[3]:k*1.5>bay(x,y)+.25?A[2]:s>0?A[1]:A[0]).map(Math.round)})`;g.fillRect(x,y,1,1);}}};
  nui(5,Math.min(34,H*.15),['#4e3474','#6a4888','#7e5490','#a87ca8']);nui(8,Math.min(18,H*.08),['#7e5c94','#a07ea8','#b890ac','#e0bcc4']);
  return{c,day:x=>Math.round(day(x)),Ex,Ey};}
/* mây trôi ngang chân cung điện */
function drawMay(w,sd){const s=new PX.Spr(w,30),r=rnd(sd);for(let i=0;i<w/11;i++){const x=12+r()*(w-24),k=1-Math.abs(x/w-.5)*1.5,a=5+k*9;s.ell(x,24-k*7*r(),a,a*.55,'#e4d8f4',{b:.3});}s.blob([[2,26,1],[w*.2,20],[w*.5,18],[w*.8,20],[w-2,26,1],[w*.5,29]],'#e4d8f4',{bev:5,b:.25});return s;}
