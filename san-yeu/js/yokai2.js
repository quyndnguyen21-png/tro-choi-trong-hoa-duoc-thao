/* Quái các vùng khác: Việt Nam, Đông Nam Á, Trung Hoa, Hàn Quốc, trời Tây. cr: chỗ đội vương miện, bu: chỗ mọc cục u */
{
/* đổi màu một phần của khối g theo điều kiện */
const paintOn=(s,g,c,f)=>{const r=PX.ramp(c);for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=y*s.w+x;if(s.g[i]===g&&s.v[i]&&f(x,y))s.c[i]=r;}};
const mouth=(s,p,n=4)=>s.blob(p,'#4a1020',{bev:3,b:-.2});
const chain=(s,P,r0,r1,c,o={})=>{const n=P.length-1,m=Math.max(r0,r1)+1,X=P.map(q=>q[0]),Y=P.map(q=>q[1]);return s.put(Math.min(...X)-m,Math.min(...Y)-m,Math.max(...X)+m,Math.max(...Y)+m,c,o,(x,y)=>{let k=9,ex=0,ey=0;for(let i=0;i<n;i++){const a=P[i],dx=P[i+1][0]-a[0],dy=P[i+1][1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1e-6))),R=r0+(r1-r0)*(i+t)/n,u=(x-a[0]-dx*t)/R,v=(y-a[1]-dy*t)/R,q=u*u+v*v;if(q<k){k=q;ex=u;ey=v;}}return k>1?null:-.52*ex-.68*ey+Math.sqrt(1-k)*.52;});};
const curve=(P,k=5)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)));}}o.push(P[P.length-1]);return o;};
YOKAI.push(
{id:'codai',n:'Bà chị cổ dài',cr:[36,17],bu:[45,13],draw(s,t,bad){const b=Math.sin(t*TAU),sk='#f0d2bc',k='#2f7c7e',hr='#2c2438',hx=36,hy=32+b*2,y=b*.8;
  /* áo kimono xoè đất */
  const g=s.blob([[66,54+y],[80,53+y],[89,64+y],[91,80],[98,95],[103,104,1],[52,104,1],[56,92],[60,78],[58,64+y]],k,{bev:10});for(const [a,c,d,e] of [[72,80,66,103],[78,80,79,103],[84,80,92,103]])s.fold(a,c,d,e,-1,g,1);paintOn(s,g,'#e8b45a',(x,Y)=>Y>99);
  for(const [a,q] of [[64,93],[76,88],[88,96],[84,74],[71,99]]){for(let i=0;i<5;i++){const w=i/5*TAU;s.dot(a+Math.cos(w)*2.2,q+Math.sin(w)*2.2,'#f4a8b8');}s.dot(a,q,'#fff0c0');}
  s.poly([[58,68+y],[90,66+y],[91,79],[59,80]],'#c23a44',{bev:4});s.line(59,74,90,73,'#f0d890');s.ell(94,70+y,6,8,'#c23a44',{b:-.25});s.ell(72,74,2.6,2.2,'#f0d890',{});
  /* cổ uốn vòng */
  const N=curve([[72,56+y],[78,44+y],[90,34+y],[88,18+y],[72,12+b],[60,20+b],[52,31+b],[hx+6,hy+6]],5),ng=chain(s,N,4.4,3.8,sk);for(let i=3;i<N.length-4;i+=3)s.fold(N[i][0]-2.5,N[i][1]-2,N[i][0]+2.5,N[i][1]+2,-1,ng);
  s.poly([[62,54+y],[72,66+y],[81,53+y],[85,56+y],[74,71+y],[60,58+y]],'#f4eede',{bev:2});
  /* tay áo */
  const u=bad?-b*2:8;const sl=s.blob([[62,58+y],[54,62+y],[44,60+y+u],[42,66+y+u],[45,84+y+u,1],[56,80+y+u],[66,72+y]],k,{bev:7});s.fold(58,64+y,50,80+y+u,-1,sl);s.line(42,65+y+u,45,83+y+u,'#e8b45a');s.ell(40,63+y+u,3.6,3.2,sk,{});claws(s,37,62+y+u,-1.7,3,5,'#d03a4a',2.2);
  /* đầu */
  s.ell(hx+5,hy-9,16,12,hr,{});s.ell(hx+7,hy-21,8.6,6.6,hr,{});const hb=s.blob([[hx+4,hy-12],[hx+16,hy-10],[hx+20,hy+2],[hx+16,hy+14,1],[hx+8,hy+8]],hr,{bev:6});s.fold(hx+12,hy-8,hx+15,hy+8,1,hb);
  s.blob([[hx-12,hy-4],[hx-9,hy-11],[hx,hy-13],[hx+10,hy-9],[hx+11,hy+1],[hx+6,hy+9],[hx-3,hy+13],[hx-9,hy+8]],sk,{bev:7,min:2,max:4});
  const f=s.blob([[hx-14,hy-2,1],[hx-13,hy-13],[hx-2,hy-19],[hx+12,hy-14],[hx+14,hy+4,1],[hx+9,hy-4],[hx+1,hy-10],[hx-6,hy-8]],hr,{bev:5});for(const q of [-8,-4,0,5])s.fold(hx+q,hy-14,hx+q+1,hy-9,2,f);
  s.line(hx-1,hy-22,hx+22,hy-17,'#e8b84a');s.ell(hx+22,hy-17,2,2,'#d8452e',{});for(let i=0;i<3;i++)s.dot(hx+22,hy-14+i*2,'#ffd66a');for(let i=0;i<5;i++){const w=i/5*TAU;s.ell(hx-4+Math.cos(w)*3,hy-18+Math.sin(w)*3,1.9,1.9,'#f0869c',{});}s.dot(hx-4,hy-18,'#fff0c0');
  eye(s,hx-11,hy-3,{w:7,h:5,sl:1,bad,iris:'#c8302e'});eye(s,hx+1,hy-3,{w:8,h:5,sl:-1,bad,iris:'#c8302e'});
  if(bad){s.blob([[hx-9,hy+4],[hx-2,hy+5],[hx+6,hy+2],[hx+2,hy+9],[hx-5,hy+10]],'#5a1020',{bev:3});teeth(s,hx-7,hy+5,3,3,2.4);const w=Math.sin(t*TAU+1);s.blob([[hx-5,hy+8],[hx+1,hy+8],[hx-1+w,hy+17],[hx-5+w*2,hy+22],[hx-7+w,hy+16]],'#e0506a',{bev:3});}else s.map(hx-6,hy+7,['.mm.','m..m'],{m:'#a02838'});
  s.dot(hx-10,hy+3,'#f0a0a0');s.dot(hx-9,hy+3,'#f0a0a0');s.dot(hx+7,hy+3,'#f0a0a0');}},
{id:'ongke',n:'Ông Kẹ',cr:[48,16],bu:[62,20],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.2,sk='#8a7a64',cl='#4a3a3e',pt='#3a3040';
  /* bao tải to, có cái gì đang ngọ nguậy */
  const w=Math.sin(t*TAU*2)*1.6,sa=s.blob([[68,30+y],[80,22+y],[98,30+y],[111,50+y],[112,72+y],[100,86+y],[82,86+y],[70,72+y]],'#b08a56',{bev:14});for(let i=0;i<13;i++)for(let j=0;j<13;j++)if((i+j)%2)s.tone(72+i*3+j%3,28+j*4.6+y,-1,sa);s.ell(100+w,56+y,6,7,'#b08a56',{line:2,b:.12});s.ell(92-w,72+y,5,5,'#b08a56',{line:2,b:.1});s.poly([[82,46+y],[94,44+y],[95,56+y],[84,58+y]],'#8a5a3a',{bev:2});for(const [a,q] of [[82,46],[88,45],[94,44],[95,56],[89,57],[84,58]])s.line(a-1,q-1+y,a+1,q+1+y,'#f0e0b8');
  for(const [x,k] of [[70,-.3],[50,0]]){const g=s.poly([[x-7,72+y],[x+8,72+y],[x+8,93],[x+4,95],[x,92],[x-4,96],[x-8,92]],pt,{bev:6,b:k});s.fold(x,75,x-1,92,-1,g);s.cap(x,91,x-1,98,4,3.8,sk,{b:k});s.ell(x-4,100.6,8,3.6,sk,{b:k});claws(s,x-10,101,-1.2,3,3);}
  const bd=s.blob([[38,44+y],[50,35+y],[70,36+y],[80,48+y],[80,66+y],[77,80],[60,83],[42,80],[37,64+y]],cl,{bev:12});s.fold(56,42+y,55,80,-2,bd);s.fold(57,42+y,56,80,1,bd);for(const q of [50,59,68])s.ell(53,q+y,1.6,1.6,'#c8a868',{});s.fold(44,56+y,42,76,-1,bd,1);s.fold(70,52+y,74,76,-1,bd,-1);s.poly([[64,62+y],[75,61+y],[75,72+y],[65,73+y]],'#6a5a72',{bev:2});for(const a of [64,68,72])s.line(a,61+y,a,63+y,'#c8b8a0');
  /* tay quàng dây bao */
  s.cap(74,48+y,84,40+y,6.4,5.4,cl,{b:-.15});s.cap(84,40+y,77,31+y,4.6,4.2,sk,{b:-.1});s.ell(75,29+y,5.4,4.8,sk,{});s.line(66,30+y,83,27+y,'#e0c890');s.line(66,31+y,83,28+y,'#a8804a');
  /* đầu: râu dài, mắt sáng dưới vành nón */
  const hx=50,hy=32+y;s.ell(hx,hy,15,14,sk,{});s.ell(hx+13,hy+2,4,5,sk,{b:-.1});
  const be=s.blob([[hx-15,hy+3],[hx-6,hy+5],[hx+5,hy+5],[hx+15,hy+2],[hx+14,hy+16],[hx+7,hy+26],[hx+4+b,hy+38,1],[hx-2,hy+30],[hx-6+b,hy+36,1],[hx-10,hy+24],[hx-16,hy+14]],'#8c8894',{bev:7});for(const q of [-9,-4,1,6,10])s.fold(hx+q,hy+8,hx+q*.6+b,hy+28,q%2?-1:1,be,.7);
  s.blob([[hx-9,hy-1],[hx-6,hy-4],[hx-2,hy-1],[hx-1,hy+4],[hx-6,hy+7],[hx-11,hy+4]],sk,{bev:4,b:.1});
  if(bad){mouth(s,[[hx-10,hy+9],[hx-2,hy+8],[hx+8,hy+8],[hx+4,hy+15],[hx-6,hy+16]]);teeth(s,hx-8,hy+9,2,4,4);s.poly([[hx+2,hy+9],[hx+6,hy+9],[hx+4,hy+13]],'#e8b84a',{bev:2});}else s.map(hx-6,hy+10,['.mmm.','m...m'],{m:inkD});
  eye(s,hx-13,hy-6,{w:8,h:5,sl:1,bad,white:'#ffe27a',iris:'#e8501e'});eye(s,hx+1,hy-6,{w:9,h:5,sl:-1,bad,white:'#ffe27a',iris:'#e8501e'});
  const n=s.poly([[hx-27,hy-5],[hx-1,hy-25],[hx+1,hy-25],[hx+27,hy-7],[hx+20,hy-4],[hx,hy-8],[hx-20,hy-3]],'#dcc48a',{bev:7});for(const q of [-22,-14,-6,3,11,19])s.fold(hx,hy-24,hx+q,hy-5,-1,n);for(const q of [7,13])s.fold(hx-q*1.2,hy-25+q,hx+q*1.2,hy-26+q,-1,n,1.4);s.line(hx+9,hy-20,hx+13,hy-14,'#6a5030');s.line(hx+14,hy-15,hx+10,hy-12,'#6a5030');
  /* tay trước vươn ra chộp */
  const u=bad?b*3:10;s.cap(41,56+y,32,65+y,7.4,6,cl,{});s.cap(32,65+y,20,58+y+u,5,4.2,sk,{});s.ell(17,57+y+u,5.6,5,sk,{});claws(s,14,55+y+u,-1.8,4,6,'#e8dcc0',2.7);}},
{id:'mada',n:'Ma da',cr:[50,16],bu:[62,12],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.6,sk='#7fb6a4',hr='#1f3440',hx=50,hy=34+y;
  /* vũng nước */
  s.ell(60,99,46,5.4,'#2c6a8c',{min:2,max:4});for(let i=0;i<4;i++){const x=22+i*20+((t*20)%20);s.line(x,97+i%3*2,x+8,97+i%3*2,'#9fe0f0');}
  const hb=s.blob([[hx-4,hy-18],[hx+14,hy-14],[hx+24,hy+2],[hx+27+b,hy+24],[hx+34,hy+44],[hx+38+b*2,hy+62,1],[hx+26,hy+56],[hx+22,hy+66,1],[hx+12,hy+50],[hx,hy+20]],hr,{bev:9});for(const q of [0,6,12])s.fold(hx+12+q*.6,hy-6,hx+18+q+b,hy+50,q===6?2:1,hb,1.5);
  const g=s.blob([[40,54+y],[52,49+y],[66,52+y],[73,66+y],[75,84],[82,98,1],[34,98,1],[38,84],[37,68+y]],'#c4d4c8',{bev:9});for(const [a,q,c] of [[46,58,40],[55,60,54],[66,60,70]])s.fold(a,q+y,c,96,-1,g,1);paintOn(s,g,'#6fa49c',(x,Y)=>Y>88+Math.sin(x*.7)*2);paintOn(s,g,'#8fbcb0',(x,Y)=>Y<=88+Math.sin(x*.7)*2&&Y>80+Math.sin(x*.5+1)*2.5);
  s.cap(68,58+y,82,66+y,5,4,sk,{b:-.3});s.cap(82,66+y,88,78+y,4,3.4,sk,{b:-.3});s.ell(89,81+y,4.4,4.4,sk,{b:-.3});claws(s,89,84+y,.1,4,5,'#d8f0e0',2.2);
  s.blob([[hx-14,hy-3],[hx-10,hy-12],[hx+1,hy-15],[hx+12,hy-10],[hx+14,hy+1],[hx+9,hy+11],[hx,hy+16],[hx-9,hy+12]],sk,{bev:8});
  eye(s,hx-12,hy-3,{w:9,h:7,sl:1,bad,white:'#eafff4',iris:'#2a8a9a'});eye(s,hx+3,hy-3,{w:9,h:7,sl:-1,bad,white:'#eafff4',iris:'#2a8a9a'});
  if(bad){mouth(s,[[hx-8,hy+7],[hx-1,hy+6],[hx+7,hy+6],[hx+5,hy+13],[hx-1,hy+15],[hx-7,hy+13]]);teeth(s,hx-6,hy+7,4,3,3);}else s.map(hx-4,hy+9,['.mmm.','m...m'],{m:'#204048'});
  /* tóc ướt rũ trước mặt */
  const f=s.blob([[hx-17,hy+26,1],[hx-19,hy+4],[hx-16,hy-10],[hx-6,hy-20],[hx+8,hy-19],[hx+18,hy-9],[hx+20,hy+10],[hx+17,hy+30,1],[hx+13,hy+12],[hx+12,hy-4],[hx+4,hy-6],[hx+2,hy+4,1],[hx-1,hy-6],[hx-7,hy-5],[hx-12,hy+2],[hx-13,hy+14]],hr,{bev:6});for(const q of [-9,-4,2,8,13])s.fold(hx+q*.5,hy-18,hx+q*1.15,hy-6,2,f,.5);
  const lf=s.ell(hx+4,hy-18,9,3.6,'#5a9a4a',{rot:.1});s.fold(hx-3,hy-18,hx+11,hy-17,-1,lf);s.ell(hx-1,hy-21,3.6,3,'#f0a6bd',{});s.ell(hx-3,hy-22.6,1.8,2.2,'#ffd0dc',{});s.line(hx+17,hy-8,hx+21,hy+16,'#4a8a4a');s.dot(hx+22,hy+6,'#6ab05a');s.dot(hx+20,hy+12,'#6ab05a');
  const u=bad?b*3:9;chain(s,curve([[42,60+y],[32,68+y],[22,62+y+u],[14,54+y+u]],4),5.2,3.4,sk);s.ell(12,51+y+u,5,4.6,sk,{});claws(s,10,48+y+u,-2.5,4,7,'#d8f0e0',2.6);
  for(let i=0;i<4;i++){const d=(t+i*.27)%1;s.ell([24,36,72,90][i],70+y+d*24,1.2,2,'#9fe0f0',{});}}},
{id:'malai',n:'Ma lai rút ruột',cr:[52,10],bu:[66,8],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*3-2,sk='#f0c8a4',hr='#2a1c2c',hx=52,hy=34+y,w=b*2;
  /* tóc bay */
  const hb=s.blob([[hx,hy-20],[hx+16,hy-16],[hx+28,hy-6],[hx+42+w,hy-2],[hx+54+w,hy-10,1],[hx+48+w,hy+6],[hx+58+w,hy+12,1],[hx+42,hy+18],[hx+46+w,hy+28,1],[hx+28,hy+20],[hx+10,hy+14]],hr,{bev:9});for(const q of [-4,4,11])s.fold(hx+12,hy+q-4,hx+44+w,hy+q+2,q===4?2:1,hb,-2);
  /* bộ đồ lòng phát sáng, treo lủng lẳng */
  const ro=curve([[hx+2,hy+14],[hx+6+w*.3,hy+28],[hx-2+w*.6,hy+40],[hx+7+w,hy+52],[hx+1+w*1.6,hy+66]],6);chain(s,ro,3.4,1.6,'#c8566a');
  for(const [d,a] of [[-1,8],[1,10]]){s.blob([[hx+3,hy+20],[hx+d*a,hy+19],[hx+d*(a+7),hy+28],[hx+d*(a+4),hy+38],[hx+d*3+2,hy+34]],'#f08a96',{bev:5,b:d>0?-.15:0});}
  const p=1+Math.max(0,b)*.18;s.blob([[hx+2,hy+27],[hx-3,hy+23],[hx-8*p,hy+27],[hx-7*p,hy+34],[hx+1,hy+42*1,1],[hx+9*p,hy+34],[hx+10*p,hy+27],[hx+6,hy+23]],'#e83a4a',{bev:5,min:2});s.dot(hx-4,hy+27,'#ffd8d0');s.dot(hx-4,hy+28,'#ffd8d0');
  const co=chain(s,curve([[hx-8,hy+46+w*.3],[hx+14,hy+45],[hx+15,hy+52],[hx-6,hy+52],[hx-8,hy+59],[hx+13,hy+59],[hx+8+w,hy+68]],6),3.6,2.8,'#f0a07a');
  /* đầu */
  s.blob([[hx-16,hy-3],[hx-12,hy-13],[hx,hy-17],[hx+13,hy-12],[hx+16,hy],[hx+11,hy+11],[hx+1,hy+17],[hx-10,hy+12]],sk,{bev:9,min:2});s.ell(hx+15,hy+2,3,4.4,sk,{b:-.1});s.ell(hx+16,hy+8,2,2.6,'#e8b84a',{});
  const f=s.blob([[hx-18,hy+4,1],[hx-17,hy-10],[hx-8,hy-20],[hx+7,hy-21],[hx+18,hy-10],[hx+19,hy+2,1],[hx+12,hy-6],[hx+3,hy-13],[hx-5,hy-11],[hx-13,hy-5]],hr,{bev:6});for(const q of [-9,-4,2,8])s.fold(hx+q*.8,hy-18,hx+q*1.2,hy-12,2,f);
  eye(s,hx-13,hy-5,{w:9,h:7,sl:1,bad,iris:'#e8301e',white:'#fff0b0'});eye(s,hx+2,hy-5,{w:10,h:7,sl:-1,bad,iris:'#e8301e',white:'#fff0b0'});
  if(bad){mouth(s,[[hx-11,hy+4],[hx-2,hy+6],[hx+10,hy+2],[hx+6,hy+11],[hx-1,hy+13],[hx-8,hy+11]]);teeth(s,hx-9,hy+5,5,3.2,3);s.poly([[hx-6,hy+12],[hx-3,hy+12],[hx-5,hy+7]],'#fbefd2',{bev:2});s.poly([[hx+2,hy+12],[hx+5,hy+11],[hx+3,hy+7]],'#fbefd2',{bev:2});}else s.map(hx-5,hy+7,['.mmmm.','m....m'],{m:'#8a2838'});
  s.dot(hx-12,hy+4,'#f0908a');s.dot(hx-11,hy+4,'#f0908a');s.dot(hx+9,hy+4,'#f0908a');s.dot(hx+10,hy+4,'#f0908a');
  for(let i=0;i<6;i++){const a=i/6*TAU+t*TAU/6*(i%2?1:-1),X=hx+4+Math.cos(a)*(30+i%3*7),Y=hy+36+Math.sin(a)*24;s.dot(X,Y,'#fff6b0');s.dot(X+1,Y,'#d8e85a');s.dot(X,Y+1,'#d8e85a');}}},
{id:'moc',n:'Mộc tinh',cr:[54,10],bu:[76,22],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1,wd='#7a5638',lf='#4f8a42';
  /* rễ */
  for(const [P,k] of [[[[72,80],[86,90],[92,102],[106,103]],-.3],[[[64,82],[72,94],[78,103],[88,103]],-.2],[[[50,82],[40,92],[32,102],[18,103]],0],[[[56,84],[54,96],[48,103],[38,103]],0]])chain(s,curve(P,5),7,1.8,wd,{b:k});
  /* cành tay xa */
  chain(s,curve([[74,52+y],[88,50+y],[96,40+y-b*2],[104,42+y-b*3]],4),5.4,2.4,wd,{b:-.25});for(const [a,q] of [[108,34],[112,42],[108,50]])s.cap(103,42+y-b*3,a,q+y-b*3,1.8,.8,wd,{b:-.2});s.ell(97,34+y-b*2,6,4,lf,{b:-.1});
  const tr=s.blob([[40,30+y],[52,24+y],[70,25+y],[80,34+y],[78,52+y],[82,70],[86,88],[70,92],[52,92],[36,90],[41,70],[38,50+y]],wd,{bev:13});
  for(const [x,d] of [[42,1],[47,-1],[52,1],[60,-1],[67,1],[73,-1],[78,1]]){s.fold(x,66,x+d*3,90,-1,tr,d);s.fold(x+1,68,x+1+d*3,88,1,tr,d);}for(const [x,q] of [[73,48],[76,60],[69,30]])s.fold(x,q+y,x+1,q+9+y,-1,tr,1);const mo=(x,Y,r)=>{const g=s.ell(x,Y,r,r*.5,'#6aa04a',{line:0,clip:tr});};mo(76,82,8);mo(44,86,9);mo(72,34+y,6);s.ell(77,70,4.4,5.4,wd,{b:.1});s.ell(77,70,2.2,3,'#3a2230',{line:0});
  /* mặt khoét trong thân */
  eye(s,41,43+y,{w:11,h:8,sl:1,bad,white:'#ffe86a',iris:'#e87a1e'});eye(s,59,43+y,{w:12,h:8,sl:-1,bad,white:'#ffe86a',iris:'#e87a1e'});
  if(bad){s.poly([[37,36+y],[54,44+y],[54,48+y],[37,41+y]],wd,{bev:3,b:.15});s.poly([[75,34+y],[57,44+y],[57,48+y],[76,40+y]],wd,{bev:3,b:.05});}
  s.ell(55,54+y,3.6,4.4,wd,{b:.12});
  if(bad){s.blob([[40,62+y],[50,60+y,1],[56,64+y],[64,60+y,1],[74,61+y],[72,72],[64,77],[50,78],[42,72]],'#2a1018',{bev:4,b:-.4});for(const [x,q,h] of [[43,62,6],[50,61,5],[58,63,6],[66,61,6]])s.poly([[x,q+y],[x+5,q+y],[x+2,q+h+y]],'#e8d0a0',{bev:2});for(const [x,q] of [[47,77],[56,78],[65,76]])s.poly([[x,q],[x+5,q],[x+2,q-6]],'#e8d0a0',{bev:2});s.ell(57,71,3,2,PX.flat('#ff9a3a'),{line:0});}else{s.blob([[46,68],[56,64],[68,68],[64,73],[50,73]],'#2a1018',{bev:4,b:-.4});}
  /* tán lá */
  for(const [x,q,a,k] of [[82,22,18,-.2],[34,22,17,0],[70,12,18,-.05],[46,12,18,.05],[58,20,20,.05]]){const g=s.blob(Array.from({length:12},(_,i)=>{const w=i/12*TAU,m=a*(i%2?1.05:.82);return[x+Math.cos(w)*m,q+y*.6+Math.sin(w)*m*.6,i%2];}),lf,{bev:7,b:k});for(let i=0;i<22;i++){const X=x+Math.sin(i*2.4)*a*.8,Y=q+Math.cos(i*1.7)*a*.42;s.fold(X,Y,X+2,Y-1,i%2?1:-1,g);}}
  for(const [x,h] of [[24,20],[31,12],[84,16],[92,24]]){for(let i=0;i<h;i++)s.dot(x+Math.sin(i*.3+t*TAU)*.9,30+i,i%5<2?'#8ac05a':'#4a7a3a');}s.ell(44,6,3,3,'#d8452e',{});s.ell(76,9,3,3,'#d8452e',{});s.ell(28,22,2.6,2.6,'#d8452e',{});
  const u=bad?b*3:8;chain(s,curve([[39,66+y],[29,71+y],[20,62+y+u],[14,60+y+u]],4),5.4,3,wd);for(const [a,q] of [[4,54],[3,62],[7,70],[13,72]])s.cap(13,60+y+u,a,q+y+u,2,.8,wd,{});}},
{id:'pocong',n:'Ma bó chiếu nhảy',cr:[56,16],bu:[68,18],draw(s,t,bad){const b=Math.sin(t*TAU),h=-Math.max(0,b)*7,sq=b<0?-b*1.4:0,y=h+sq,c='#e6e0d0';
  const g=s.blob([[44,40+y],[46,24+y],[56,17+y],[68,20+y],[76,32+y],[82,50+y],[80,72+y],[73,90+y],[66,97+y],[50,97+y],[42,86+y],[38,66+y],[40,50+y]],c,{bev:15});
  /* nút buộc trên đầu, dưới chân */
  s.blob([[52,18+y],[46,8+y,1],[53,10+y],[56,3+y,1],[61,10+y],[69,6+y,1],[65,19+y]],c,{bev:4});s.cap(51,18+y,67,19+y,2.2,2.2,'#a8885a',{});s.blob([[50,95+y],[43,104+y,1],[52,102+y],[58,104.6+y,1],[65,102+y],[74,104+y,1],[68,95+y]],c,{bev:4});s.cap(49,95+y,68,95+y,2.2,2.2,'#a8885a',{});
  /* nếp vải quấn */
  for(const [a,q,d,e] of [[42,56,80,48],[39,66,82,58],[40,76,80,70],[44,86,76,82]]){s.fold(a,q+y,d,e+y,-1,g,3);s.fold(a,q+1+y,d,e+1+y,1,g,3);}for(const q of [60,78]){s.cap(38,q+y,82,q-5+y,2,2,'#a8885a',{});s.ell(46,q+y-1,3.4,2.8,'#c8a870',{});s.line(45,q+2+y,42,q+8+y,'#a8885a');s.line(47,q+2+y,48,q+8+y,'#a8885a');}
  paintOn(s,g,'#b8a488',(x,Y)=>Y>88+y+Math.sin(x*.8)*2);for(const [a,q,r] of [[73,40,3],[70,90,4],[45,70,2.6]])s.ell(a,q+y,r,r*.7,'#c4b090',{line:0,clip:g});
  /* mặt hốc đen */
  s.blob([[42,38+y],[45,29+y],[55,25+y],[66,29+y],[69,40+y],[64,51+y],[54,55+y],[45,50+y]],'#4a3a3c',{bev:7,b:-.2});s.blob([[45,39+y],[48,32+y],[55,29+y],[63,33+y],[65,41+y],[60,49+y],[54,51+y],[48,48+y]],'#6a6a58',{bev:6});
  eye(s,45,35+y,{w:8,h:6,sl:1,bad,white:'#ff8a5a',iris:'#fff0a0'});eye(s,57,35+y,{w:8,h:6,sl:-1,bad,white:'#ff8a5a',iris:'#fff0a0'});for(const x of [51,55])s.dot(x,43+y,inkD);
  if(bad){s.blob([[47,45+y],[54,44+y],[62,45+y],[59,51+y],[50,51+y]],'#1a0c14',{bev:2,b:-.4});teeth(s,49,45+y,4,2.8,2.4,'#d8d0a0');}else s.map(51,46+y,['.mmm.','m...m'],{m:inkD});
  s.dot(48,42+y,'#c8c4b0');s.dot(47,43+y,'#c8c4b0');s.dot(62,44+y,'#c8c4b0');
  if(h<-3)for(const x of [44,56,70])s.line(x,102,x,99,'#b8a8c0');}},
{id:'tikba',n:'Ngựa tinh cẳng dài',cr:[44,16],bu:[56,10],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.4,c='#6e4a44',mn='#2c2030',far=-.3;
  const tl=s.blob([[80,62],[92,60],[102+b*2,72],[106+b*3,92,1],[98+b*2,84],[96+b*2,98,1],[90,80],[82,72]],mn,{bev:6});s.fold(88,64,101+b*2,86,2,tl,-2);
  /* chân ngựa dài ngoằng */
  for(const [P,k] of [[[[72,66],[90,76],[80,90],[84,99]],far],[[[60,68],[44,78],[54,90],[48,99]],0]]){s.cap(...P[0],...P[1],7.4,5,c,{b:k});s.cap(...P[1],...P[2],4.6,3.2,c,{b:k});s.cap(...P[2],...P[3],3.2,3.4,c,{b:k});s.blob([[P[3][0]-5,96],[P[3][0]+4,96],[P[3][0]+6,104,1],[P[3][0]-9,104,1]],'#d8c4a0',{bev:3,b:k});s.blob([[P[3][0]-5,90],[P[3][0]+4,90],[P[3][0]+6,98,1],[P[3][0],96],[P[3][0]-7,98,1]],mn,{bev:3,b:k});}
  s.cap(78,42+y,92,50+y,5.6,4.2,c,{b:far});s.cap(92,50+y,90,66+y,4,3.2,c,{b:far});s.ell(90,69+y,4.4,4.6,c,{b:far});claws(s,90,72+y,0,4,4,'#d8c4a0',2.2);
  const bd=s.blob([[48,40+y],[60,33+y],[76,35+y],[83,45+y],[78,56+y],[76,70],[62,74],[52,70],[52,56+y]],c,{bev:10});s.fold(54,46+y,65,50+y,-1,bd,1.4);s.fold(66,50+y,78,45+y,-1,bd,1.4);for(const q of [56,61,66]){s.fold(57,q+y,64,q+1+y,-1,bd,.6);s.fold(67,q+1+y,74,q-1+y,-1,bd,.6);}
  const ls=s.poly([[50,66],[78,65],[80,74],[72,86],[64,76],[56,86],[49,76]],'#c83a3a',{bev:4});paintOn(s,ls,'#f0c050',(x,Y)=>(x+Y)%9<2);s.cap(50,66,79,65,2.2,2.2,'#e0ac48',{});
  /* cổ và bờm */
  const mg=s.blob([[50,8+y],[64,8+y],[78,18+y],[90+b,28+y,1],[82,30+y],[92+b,42+y,1],[80,42+y],[82,54+y,1],[66,46+y],[56,28+y]],mn,{bev:8});for(const q of [0,8,16])s.fold(60+q*.5,14+q+y,80+q*.4,26+q+y,2,mg,-1);
  s.cap(64,40+y,54,24+y,10,9,c,{});
  s.blob([[52,12+y],[53,1+y,1],[60,9+y]],c,{bev:3});s.blob([[45,12+y],[43,1+y,1],[51,9+y]],c,{bev:3});
  const hd=s.blob([[42,14+y],[50,10+y],[61,14+y],[64,26+y],[56,34+y],[44,37+y],[32,44+y],[21,45+y],[17,39+y],[22,32+y],[32,25+y]],c,{bev:8});const bl=s.blob([[43,14+y],[47,13+y],[40,26+y],[27,35+y],[25,33+y],[36,24+y]],'#e0c8b0',{bev:4,line:2});
  s.blob([[17,40+y],[24,33+y],[31,36+y],[30,43+y],[21,46+y]],'#a87a72',{bev:4,line:2});s.ell(21,38.5+y,2,1.6,inkD,{line:0,max:2});
  if(bad){s.blob([[21,45+y],[32,42+y],[44,37+y],[42,45+y],[32,51+y],[24,51+y]],'#4a1020',{bev:3,b:-.2});for(let i=0;i<5;i++)s.poly([[23+i*3.6,44.6-i*.9+y],[26+i*3.6,44-i*.9+y],[26+i*3.6,48-i*.9+y],[23+i*3.6,48.4-i*.9+y]],'#f4e8c8',{bev:2});const q=(t*2)%1;flame(s,17-q*6,42+y-q*8,8*(1-q)+2,t,['#8a7a90','#b8a8c0','#e8e0f0']);}else s.fold(20,43+y,40,38+y,-3,hd,.5);
  eye(s,37,20+y,{w:9,h:7,sl:1,bad,white:'#ffd84a',iris:'#d8301e'});if(bad)s.poly([[33,15+y],[47,21+y],[47,24+y],[33,19+y]],mn,{bev:2});
  s.blob([[44,10+y],[54,4+y],[58,12+y],[50,18+y],[46,26+y,1],[45,17+y],[40,20+y,1]],mn,{bev:4});
  const u=bad?b*3:8;s.cap(52,42+y,38,54+y,6,4.6,c,{});s.cap(38,54+y,24,60+y+u,4.2,3.4,c,{});s.ell(21,61+y+u,4.8,4.6,c,{});claws(s,18,61+y+u,-1.3,4,5,'#d8c4a0',2.4);s.cap(27,56+y+u,30,62+y+u,1.8,1.8,'#e0ac48',{});}},
{id:'cuong',n:'Cương thi',cr:[52,16],bu:[68,30],draw(s,t,bad){const b=Math.sin(t*TAU),y=-Math.max(0,b)*6,sk='#93b48c',k='#2e3f78',go='#e0ac48';
  for(const [x,q] of [[70,-.3],[56,0]]){s.cap(x,88+y,x,96+y,5,4.6,'#2a2438',{b:q});s.blob([[x-11,102+y],[x-9,96+y],[x,94+y],[x+6,97+y],[x+6,103.6+y],[x-10,103.6+y]],'#2a2438',{bev:4,b:q});s.line(x-9,102+y,x+5,102+y,'#f0ead8');}
  s.blob([[70,44+y],[82,46+y],[88,60+y],[84,72+y],[76,70+y]],k,{bev:7,b:-.25});
  const g=s.blob([[46,42+y],[58,36+y],[72,38+y],[80,48+y],[80,66+y],[85,90+y,1],[44,91+y,1],[47,70+y],[45,54+y]],k,{bev:11});s.fold(60,60+y,58,89+y,-1,g);s.fold(72,58+y,76,88+y,-1,g,-1);paintOn(s,g,'#4f9ab0',(x,Y)=>Y>84+y+Math.sin(x*.9)*1.6);paintOn(s,g,go,(x,Y)=>Y>81+y+Math.sin(x*.9)*1.6&&Y<=83+y+Math.sin(x*.9)*1.6);
  /* ô thêu trước ngực */
  s.poly([[51,52+y],[69,51+y],[69,70+y],[51,71+y]],go,{bev:2});s.poly([[53,54+y],[67,53+y],[67,68+y],[53,69+y]],'#b83440',{bev:2});s.map(55,55+y,['...ww.....','..wwww..y.','.wwkww....','kkwwwww...','...wwwwww.','....wwwwww','....l..www','...ll.l...','bb..l..bbb','.bbbbbbb..','b.bb.bb.bb'],{w:'#f4f0e4',k:inkD,y:'#ffd66a',l:'#e0ac48',b:'#5ab0c8'});
  /* hai tay duỗi thẳng */
  const u=bad?0:7;for(const [o,q] of [[-5,-.2],[2,0]]){const Y=52+o+y+u,sl=s.blob([[60,Y-7],[42,Y-7],[31,Y-8],[28,Y+9,1],[42,Y+7],[60,Y+7]],k,{bev:6,b:q});s.fold(56,Y+1,34,Y+3,-1,sl);s.line(30,Y-7,28,Y+7,go);s.line(31,Y-7,29,Y+7,go);s.cap(28,Y,18,Y+1,3.4,3,sk,{b:q});s.ell(15,Y+1,4.4,3.8,sk,{b:q});for(let i=0;i<4;i++)s.poly([[13,Y-2+i*2],[13,Y+i*2],[3,Y-.6+i*2]],'#5a4a66',{bev:2,b:q});}
  const hx=54,hy=36+y*.9;s.ell(hx,hy,14.5,15,sk,{});s.ell(hx+13,hy+2,3.4,4.8,sk,{b:-.15});s.blob([[hx+10,hy-6],[hx+19,hy-2],[hx+22,hy+16],[hx+27+b*2,hy+34],[hx+23+b*2,hy+36],[hx+16,hy+18]],'#241e2e',{bev:3});
  eye(s,hx-13,hy-1,{w:9,h:6,sl:1,bad,white:'#f4f8d8',iris:'#d8301e'});eye(s,hx+3,hy-1,{w:9,h:6,sl:-1,bad,white:'#f4f8d8',iris:'#d8301e'});for(const x of [hx-9,hx+7])s.fold(x-4,hy+7,x+3,hy+7,-2,0);
  if(bad){mouth(s,[[hx-9,hy+8],[hx-1,hy+8],[hx+8,hy+7],[hx+5,hy+13],[hx-6,hy+13]]);s.poly([[hx-7,hy+8],[hx-3,hy+8],[hx-5,hy+16]],'#fbefd2',{bev:2});s.poly([[hx+2,hy+8],[hx+6,hy+8],[hx+4,hy+15]],'#fbefd2',{bev:2});}else s.map(hx-5,hy+9,['.mmm.','m...m'],{m:inkD});
  /* mũ quan, bùa dán trán */
  s.blob([[hx-14,hy-12],[hx-10,hy-20],[hx,hy-23],[hx+10,hy-20],[hx+14,hy-12]],'#2a2438',{bev:5});s.blob([[hx-20,hy-10],[hx-14,hy-15],[hx,hy-14],[hx+14,hy-15],[hx+20,hy-10],[hx+14,hy-7],[hx,hy-8],[hx-14,hy-7]],'#3a3048',{bev:3});for(const q of [-7,0,7])s.fold(hx,hy-22,hx+q,hy-15,q?1:2,0);s.cap(hx,hy-23,hx,hy-25,2.4,2.4,'#d83a34',{});s.ell(hx,hy-28,2.4,2.2,go,{});for(const q of [3,6,9])s.line(hx+2,hy-22,hx+q+3,hy-14,'#d83a34');
  const w=b*1.6;s.blob([[hx-5,hy-11,1],[hx+4,hy-11,1],[hx+3-w*.5,hy+1],[hx+2-w,hy+11,1],[hx-6-w,hy+11,1],[hx-6-w*.5,hy]],'#f4d85a',{bev:2,min:3});for(const q of [-8,-5,-2,1,4,7])s.line(hx-3-w*(q+8)*.06,hy+q,hx+1-w*(q+8)*.06,hy+q+(q%2),'#c4343c');s.line(hx-1,hy-8,hx-2-w*.8,hy+8,'#c4343c');}},
{id:'nien',n:'Niên thú',cr:[38,22],bu:[52,20],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.2,c='#2f8a86',mn='#d8402e',go='#f0b440',be='#f2ddb0';
  const curl=(x,Y,r,q=mn,k=0)=>{const g=s.ell(x,Y,r,r,q,{b:k});for(let a=0;a<7;a+=.35){const m=r*.75*(1-a/8);s.tone(x+Math.cos(a)*m,Y+Math.sin(a)*m,-1,g);}};
  /* đuôi lửa */
  for(const [x,Y,r] of [[96,52,8],[104,44+b,8],[106,32+b*2,7],[100,24+b*2,6]])curl(x,Y,r,mn,-.1);flame(s,103,20+b*2,14,t,['#d8431e','#f59a2c','#ffe690']);
  for(const [x,k] of [[92,-.3],[56,-.3]]){s.cap(x,72,x,94,7,5.4,c,{b:k});s.ell(x-3,99,8.4,5,c,{b:k});claws(s,x-9,101,-1.2,3,4);}
  const bd=s.blob([[46,56+y],[60,48+y],[80,50+y],[96,56+y],[101,70],[94,84],[76,87],[56,85],[46,74]],c,{bev:13});for(let j=0;j<5;j++)for(let i=0;i<8;i++){const x=56+i*6+(j%2)*3,Y=54+j*5+y;s.fold(x-2,Y,x+2,Y,-1,bd,-1.6);}s.blob([[50,80],[70,84],[90,81],[84,88],[60,89]],be,{bev:3});
  for(const [x,Y] of [[60,48],[69,46],[78,47],[87,50]])s.blob([[x-4,Y+3+y],[x+2,Y-9+y,1],[x+5,Y+4+y]],go,{bev:3});
  for(const x of [84,48]){s.cap(x+2,74,x,95,8,6,c,{});curl(x+6,88,4,mn);s.ell(x-3,99.4,9.6,5,c,{});claws(s,x-10,101,-1.2,4,4.4,'#f4e8c8',2.8);}
  /* bờm xoắn quanh đầu */
  const hx=36,hy=52+y;for(const [a,q,r] of [[20,-14,8],[25,-3,9],[24,9,9],[18,20,8],[8,25,7],[12,-21,8],[2,-25,7]])curl(hx+a,hy+q,r,mn,a>20?-.12:0);
  s.blob([[hx+10,hy-14],[hx+22,hy-22,1],[hx+18,hy-8]],c,{bev:3,b:-.1});
  const hd=s.blob([[hx-20,hy-2],[hx-16,hy-14],[hx-4,hy-20],[hx+10,hy-17],[hx+18,hy-4],[hx+16,hy+10],[hx+6,hy+19],[hx-8,hy+20],[hx-19,hy+13]],c,{bev:11});
  const hn=s.blob([[hx-6,hy-17],[hx-8,hy-30],[hx-16,hy-42,1],[hx-1,hy-32],[hx+4,hy-17]],be,{bev:4});for(const q of [-20,-25,-30])s.fold(hx-9,hy+q,hx+3,hy+q-1,-1,hn);
  for(const x of [hx-12,hx+8])s.blob([[x-8,hy-8],[x-2,hy-15],[x+7,hy-11],[x+5,hy-6]],go,{bev:3});
  eye(s,hx-17,hy-8,{w:11,h:9,sl:1,bad,white:'#fff4c8',iris:'#d8301e'});eye(s,hx+2,hy-8,{w:12,h:9,sl:-1,bad,white:'#fff4c8',iris:'#d8301e'});
  mouth(s,[[hx-21,hy+7],[hx-8,hy+9],[hx+12,hy+5],[hx+13,hy+12],[hx+4,hy+22+(bad?2:-4)],[hx-10,hy+23+(bad?2:-4)],[hx-20,hy+16]]);if(bad){s.blob([[hx-10,hy+17],[hx,hy+14],[hx+6,hy+18],[hx-2,hy+23],[hx-9,hy+23]],'#f0708a',{bev:3});for(const x of [hx-12,hx-4,hx+4])s.poly([[x,hy+22],[x+4,hy+22],[x+2,hy+18]],'#fff4d8',{bev:2});}teeth(s,hx-17,hy+8,6,4.4,4,'#fff4d8');for(const x of [hx-19,hx+7])s.poly([[x,hy+7],[x+5,hy+7],[x+2,hy+16]],'#fff4d8',{bev:2.4});
  s.blob([[hx-14,hy+2],[hx-10,hy-3],[hx-4,hy-2],[hx+1,hy+3],[hx-2,hy+8],[hx-12,hy+8]],go,{bev:4});s.dot(hx-11,hy+4,inkD);s.dot(hx-10,hy+4,inkD);s.dot(hx-4,hy+4,inkD);s.dot(hx-3,hy+4,inkD);
  chain(s,curve([[hx-13,hy+6],[hx-22,hy+6],[hx-27,hy+12+b*2],[hx-32,hy+8+b*2]],4),1.6,.7,go);for(const [a,q] of [[-2,26],[3,27],[-7,25]])curl(hx+a,hy+q+1,3.4,be);}},
{id:'dokkae',n:'Yêu tinh Hàn',cr:[50,16],bu:[64,16],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.3,c='#4d86b4',hr='#e0703a',wh='#ece4d4',far=-.3;
  /* chuỳ gai */
  const cy=bad?0:16;s.cap(84,58+y+cy,90,34+y+cy,2.6,3.4,'#8a5a3a',{b:-.1});const cg=s.blob([[86,40+y+cy],[84,22+y+cy],[90,8+y+cy],[101,8+y+cy],[106,20+y+cy],[100,40+y+cy]],'#a8703e',{bev:8});for(const [a,q] of [[89,32],[98,34],[90,22],[100,23],[94,12],[95,28]])s.blob([[a-2.6,q+2+y+cy],[a-1,q-4+y+cy,1],[a+2.6,q+2+y+cy]],'#e8d8b0',{bev:2});s.fold(87,36+y+cy,89,14+y+cy,1,cg);
  for(const [x,k] of [[72,far],[50,0]]){const g=s.blob([[x-9,72+y],[x+9,72+y],[x+11,84],[x+6,93],[x-6,93],[x-11,84]],wh,{bev:7,b:k});s.fold(x-2,75,x-4,91,-1,g,1);s.fold(x+4,75,x+4,91,-1,g,-1);s.cap(x-5,92,x+5,92,2.4,2.4,'#c23a44',{b:k});s.ell(x-3,99.6,9,4.6,c,{b:k});claws(s,x-9,101,-1.2,3,3.6);}
  s.cap(76,46+y,86,58+y,7.4,6,c,{b:far});s.ell(86,60+y+cy*.4,6,5.6,c,{b:far});
  const bd=s.blob([[36,46+y],[48,37+y],[70,37+y],[82,46+y],[84,62+y],[78,77],[60,80],[42,77],[34,62+y]],c,{bev:13});
  /* áo gi-lê hở bụng */
  s.poly([[38,43+y],[50,36+y],[53,50+y],[46,74],[36,70]],'#b8404a',{bev:6});s.poly([[68,36+y],[82,44+y],[83,72],[72,75],[64,50+y]],'#b8404a',{bev:6,b:-.15});s.line(50,37+y,53,50+y,'#f0d078');s.line(53,50+y,46,73,'#f0d078');s.line(68,37+y,64,50+y,'#f0d078');s.line(64,50+y,72,74,'#f0d078');s.fold(56,60+y,62,60+y,-1,bd,1);s.dot(59,66+y,c,1);s.dot(59,67+y,c,1);
  s.cap(38,74,81,73,3.2,3.2,'#4a7a4a',{});s.blob([[50,74],[56,72],[58,86],[53,90,1],[50,84]],'#4a7a4a',{bev:3});s.blob([[58,74],[62,74],[66,85],[61,88,1]],'#4a7a4a',{bev:3,b:-.1});s.ell(56,74,3.4,3,'#5a9a5a',{});
  const hx=50,hy=30+y;s.blob([[hx+6,hy-12],[hx+20,hy-10],[hx+24,hy+4],[hx+30+b,hy+14,1],[hx+21,hy+13],[hx+22+b,hy+24,1],[hx+12,hy+14]],hr,{bev:7});
  s.poly([[hx+15,hy-2],[hx+29,hy-7],[hx+18,hy+7]],c,{bev:4,b:-.1});
  s.blob([[hx-18,hy+1],[hx-15,hy-10],[hx-4,hy-16],[hx+9,hy-14],[hx+18,hy-3],[hx+17,hy+9],[hx+8,hy+17],[hx-6,hy+18],[hx-16,hy+11]],c,{bev:10});
  /* búi tóc, sừng */
  const f=s.blob([[hx-18,hy-3,1],[hx-15,hy-14],[hx-3,hy-20],[hx+12,hy-17],[hx+20,hy-3,1],[hx+12,hy-8],[hx+6,hy-6,1],[hx+1,hy-11],[hx-5,hy-7,1],[hx-9,hy-10]],hr,{bev:5});for(const q of [-8,-2,5,11])s.fold(hx+q*.7,hy-18,hx+q*1.2,hy-10,1,f);
  const h=s.blob([[hx-9,hy-15],[hx-8,hy-22],[hx-12,hy-29,1],[hx-1,hy-23],[hx+2,hy-16]],'#ecd09a',{bev:4});for(const q of [-17,-20,-23])s.fold(hx-9,hy+q,hx+1,hy+q-1,-1,h);
  eye(s,hx-14,hy-4,{w:10,h:8,sl:1,bad});eye(s,hx+2,hy-4,{w:11,h:8,sl:-1,bad});if(bad){s.poly([[hx-17,hy-9],[hx-3,hy-3],[hx-3,hy],[hx-17,hy-5]],hr,{bev:2,b:-.2});s.poly([[hx+15,hy-10],[hx+1,hy-3],[hx+1,hy],[hx+16,hy-6]],hr,{bev:2,b:-.2});}
  s.ell(hx-4,hy+5,5,3.8,c,{b:.15});s.dot(hx-7,hy+6,inkD);s.dot(hx-2,hy+6,inkD);s.ell(hx+13,hy+8,3.4,3.2,'#6a9ac4',{});
  if(bad){mouth(s,[[hx-13,hy+9],[hx-3,hy+10],[hx+10,hy+8],[hx+6,hy+15],[hx-8,hy+16]]);teeth(s,hx-10,hy+10,4,4,2.6);for(const x of [hx-12,hx+6])s.poly([[x,hy+14],[x+4,hy+14],[x+1,hy+5]],'#fff0cc',{bev:2.5});}else s.map(hx-6,hy+11,['.mmmm.','m....m'],{m:inkD});
  s.cap(40,50+y,29,62+y,8,6.6,c,{});const u=bad?-b*2:6;s.cap(29,62+y,20,54+y+u,6,5,c,{});s.ell(18,51+y+u,6,5.6,c,{});claws(s,16,47+y+u,-2.8,4,4,'#f0e2c0',2.8);s.cap(22,60+y+u,27,55+y+u,2,2,'#e0ac48',{});
  if(bad)flame(s,18,42+y,11,t,['#2f9a6a','#6fe0a0','#e8ffd8']);}},
{id:'cao',n:'Cáo chín đuôi',cr:[36,38],bu:[48,38],draw(s,t,bad){const b=Math.sin(t*TAU),y=b,c='#f0e4d8',tp='#f08a3c';
  /* chín đuôi xoè như quạt */
  for(let i=0;i<9;i++){const j=[0,8,1,7,2,6,3,5,4][i],a=-2.75+j*.33+Math.sin(t*TAU+j*.8)*.05,L=(j>5?39:47)-Math.abs(j-4)*1.4,C=Math.cos(a),S=Math.sin(a),q=(u,v)=>[74+C*u-S*v,74+S*u+C*v];const g=s.blob([q(0,-3),q(L*.4,-6.5),q(L*.76,-8.4),[...q(L*1.2,0),1],q(L*.76,8.4),q(L*.4,6.5),q(0,3)],c,{bev:6,b:j===4?.05:-.12+(j%2)*.08});s.fold(...q(L*.2,1),...q(L*.9,1),-1,g,.8);paintOn(s,g,tp,(x,Y)=>{const u=(x-74)*C+(Y-74)*S;return u>L*.82+((x+Y)%3);});paintOn(s,g,'#c84a3a',(x,Y)=>((x-74)*C+(Y-74)*S)>L*1.03);}
  /* thân ngồi */
  const bd=s.blob([[44,62+y],[54,56+y],[66,60+y],[80,72],[86,88],[82,100],[66,103],[52,100],[44,84]],c,{bev:12});s.blob([[68,84],[78,80],[87,88],[86,99],[76,103],[66,101],[64,92]],c,{bev:8,b:.03});s.ell(66,101,9,3.4,c,{});for(const x of [60,64,68])s.dot(x,102,'#c8a890');
  for(const [x,k] of [[56,-.2],[45,0]]){const g=s.cap(x,76,x-3,97,5.6,3.8,c,{b:k});s.ell(x-6,100.6,7,3.4,'#4a3038',{b:k});s.cap(x-2,90,x-3,96,4.2,4,'#4a3038',{b:k});if(bad)claws(s,x-11,101.4,-1.2,3,3,'#fff4e0',1.9);}
  s.blob([[42,64+y],[52,62+y],[58,70+y],[54,82],[48,88,1],[42,80]],'#fffaf0',{bev:6});for(const [a,q] of [[46,72],[50,76],[47,82]])s.fold(a,q,a+2,q+4,-1,0);
  /* dây chuỗi */
  for(let i=0;i<9;i++){const a=.1+i*.36;s.ell(49+Math.cos(a)*11,63+y+Math.sin(a)*7,2.2,2.2,i===4?'#e8b84a':'#c23a44',{});}
  const hx=36,hy=50+y;for(const [x,d,k] of [[hx-9,-1,0],[hx+10,1,-.1]]){s.blob([[x-7,hy-8],[x+d*3-3,hy-24],[x+d*7,hy-34,1],[x+d*4+5,hy-20],[x+7,hy-7]],c,{bev:4,b:k});s.blob([[x-3,hy-10],[x+d*3,hy-22],[x+d*5,hy-28,1],[x+4,hy-10]],'#e88a7a',{bev:3,line:0,b:k});s.blob([[x+d*4-2,hy-26],[x+d*7,hy-34,1],[x+d*4+3.4,hy-25]],'#4a3038',{bev:2,line:0});}
  const hd=s.blob([[hx-17,hy-3],[hx-12,hy-13],[hx,hy-16],[hx+13,hy-13],[hx+19,hy-2],[hx+21,hy+8,1],[hx+11,hy+10],[hx,hy+13],[hx-8,hy+17],[hx-15,hy+18],[hx-17,hy+13],[hx-15,hy+7]],c,{bev:9});s.blob([[hx-14,hy+6],[hx-7,hy+4],[hx+2,hy+8],[hx-4,hy+14],[hx-12,hy+17],[hx-16,hy+14]],'#fffaf0',{bev:4,line:2});s.ell(hx-15.4,hy+11.6,2.6,2.2,inkD,{max:3});
  eye(s,hx-14,hy-4,{w:9,h:6,sl:1,bad,white:'#ffe27a',iris:'#d8301e'});eye(s,hx+3,hy-4,{w:10,h:6,sl:-1,bad,white:'#ffe27a',iris:'#d8301e'});if(bad)for(const [a,q,d,e] of [[-16,-7,-5,-3],[13,-7,3,-3]])s.line(hx+a,hy+q,hx+d,hy+e,'#c8303a');
  s.map(hx-3,hy-13,['..r..','.rrr.','r.r.r','..r..'],{r:'#d8303a'});for(const [a,q] of [[11,4],[13,6]]){s.line(hx+a,hy+q,hx+a+5,hy+q-1,'#d8303a');}
  if(bad){s.blob([[hx-13,hy+15],[hx-5,hy+13],[hx+3,hy+9],[hx+1,hy+16],[hx-8,hy+20]],'#5a1626',{bev:3});teeth(s,hx-10,hy+14.6,3,3.4,3);flame(s,hx-20,hy+8+b,12,t,['#2c62c8','#6fb8f4','#f0fbff']);s.ell(hx-20,hy+5+b,3,3,'#f0fbff',{line:0,min:4});}else s.fold(hx-13,hy+15,hx+2,hy+10,-3,0,.8);}}
);
YOKAI.push(
{id:'bi',n:'Bù nhìn đầu bí',cr:[52,16],bu:[66,18],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.4,p='#ec8028',ck='#4a3a5c';
  /* lưỡi hái */
  const q=bad?0:6;s.cap(96,20+q,88,102,1.8,1.8,'#8a6040',{b:-.1});const bl=s.blob([[97,16+q],[92,8+q],[78,3+q],[60,7+q,1],[76,9+q],[86,15+q],[92,24+q]],'#b8c0d0',{bev:3});s.cap(94,19+q,97,24+q,2.6,2.6,'#6a4a30',{});
  /* cọc và rơm */
  s.cap(63,74,62,103,3,3,'#8a6040',{b:-.1});for(const x of [44,54,72,80])for(let i=-1;i<2;i++)s.line(x,90,x+i*2.4,97+i%2,i?'#e0bc60':'#b8903a');
  const g=s.blob([[44,46+y],[56,40+y],[70,41+y],[82,48+y],[86,66+y],[92,88+b,1],[82,84],[77,97+b,1],[68,86],[60,99-b,1],[52,87],[42,96+b,1],[40,82],[32,88-b,1],[39,64+y]],ck,{bev:10});for(const [a,c] of [[50,46],[62,60],[74,80]])s.fold(a,54+y,c,84,-1,g,1);s.poly([[66,66],[76,65],[77,76],[67,77]],'#c8503a',{bev:2});for(const [a,c] of [[66,66],[71,65],[76,66],[77,72],[72,77],[67,76]])s.line(a-1,c,a+1,c,'#f0dca0');
  s.cap(41,71+y*.5,84,69+y*.5,2,2,'#c8a050',{});s.line(56,72,54,82,'#c8a050');s.line(57,72,60,81,'#c8a050');
  s.cap(78,50+y,92,58+y+q*.5,6,5,ck,{b:-.25});for(const [a,c] of [[96,56],[98,61],[95,65]])s.cap(91,59+y+q*.5,a,c+y+q*.5,1.6,1,'#c8a050',{b:-.1});
  const hx=52,hy=30+y;s.blob([[hx-14,hy+15],[hx,hy+12],[hx+14,hy+14],[hx+20,hy+20,1],[hx+8,hy+20],[hx+2,hy+27,1],[hx-6,hy+20],[hx-18,hy+24,1]],'#8a3a3a',{bev:4});
  const hd=PX.id();for(const [d,a,w] of [[-15,0,10],[16,-.15,10],[-8,.04,12],[9,-.04,12],[0,.08,12]])s.ell(hx+d,hy,w,17,p,{b:a});
  s.blob([[hx-3,hy-14],[hx-2,hy-22],[hx+5,hy-27],[hx+9,hy-25],[hx+5,hy-21],[hx+5,hy-14]],'#6a8a3a',{bev:4});s.ell(hx+13,hy-15,7,3.4,'#6a9a3a',{rot:.3});for(let i=0;i<9;i++)s.dot(hx-6-i*.9,hy-16+Math.sin(i*1.3)*2.4,'#7aa04a');
  /* mặt khoét, lửa bên trong */
  const gl=PX.flat('#ffc63a'),hot=PX.flat('#fff2a0');if(PANIC){eye(s,hx-15,hy-8,{w:10,h:8});eye(s,hx+4,hy-8,{w:10,h:8});}
  else if(bad){for(const P of [[[hx-17,hy-10],[hx-3,hy-1],[hx-14,hy+2]],[[hx+17,hy-11],[hx+3,hy-1],[hx+15,hy+2]]]){s.poly(P,gl,{});}s.poly([[hx-13,hy-5],[hx-7,hy-1],[hx-12,hy]],hot,{line:0});s.poly([[hx+13,hy-5],[hx+7,hy-1],[hx+12,hy]],hot,{line:0});}
  else{eye(s,hx-15,hy-5,{w:9,h:5,bad:0});eye(s,hx+5,hy-5,{w:9,h:5,bad:0});}
  if(bad||PANIC){s.poly([[hx-19,hy+3],[hx-13,hy+6],[hx-10,hy+4],[hx-5,hy+8],[hx-1,hy+5],[hx+5,hy+8],[hx+9,hy+4],[hx+13,hy+6],[hx+19,hy+2],[hx+14,hy+11],[hx+9,hy+10],[hx+5,hy+14],[hx,hy+11],[hx-5,hy+14],[hx-9,hy+10],[hx-14,hy+11]],gl,{});s.poly([[hx-8,hy+8],[hx,hy+8],[hx+9,hy+7],[hx+3,hy+11],[hx-5,hy+11]],hot,{line:0});s.poly([[hx-3,hy+2],[hx,hy-3],[hx+3,hy+2]],gl,{});}else s.map(hx-6,hy+6,['..mmmmmm..','.m......m.','m........m'],{m:inkD});
  const u=bad?b*3:7;s.cap(44,52+y,30,60+y+u*.6,6,5,ck,{});s.blob([[33,55+y+u*.6],[26,54+y+u],[24,68+y+u,1],[34,66+y+u*.6]],ck,{bev:3});for(const [a,c] of [[14,50],[11,57],[13,64],[19,68]])s.cap(25,60+y+u,a,c+y+u,1.8,1,'#d8b058',{});}},
{id:'uop',n:'Xác ướp',cr:[52,12],bu:[66,16],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.2,c='#d8c49a',far=-.28;
  const wrap=(g,x0,y0,x1,y1,n,sl=3)=>{for(let i=0;i<n;i++){const Y=y0+(y1-y0)*i/n;s.fold(x0,Y+(i%2?sl:0),x1,Y+(i%2?0:sl),-1,g,.6);s.fold(x0,Y+1+(i%2?sl:0),x1,Y+1+(i%2?0:sl),1,g,.6);}};
  /* dải băng bay */
  for(const [P,k] of [[[[78,50],[92,46+b*2],[100,54-b*2],[112,48+b*3]],-.2],[[[74,74],[88,80+b*2],[98,74-b*2],[110,82+b*2]],-.1]]){const Q=curve(P,6),A=Q.map(([x,q])=>[x,q-3+y]),B=Q.map(([x,q])=>[x,q+3+y]).reverse();s.poly([...A,...B],c,{bev:3,b:k});}
  for(const [x,k] of [[72,far],[52,0]]){const g=s.cap(x,74,x-1,95,8,6,c,{b:k});wrap(g,x-9,74,x+9,98,6);const h=s.ell(x-4,99.4,9,4.8,c,{b:k});s.fold(x-8,96,x-6,103,-1,h);s.fold(x-3,95,x-1,103,-1,h);}
  s.cap(78,46+y,90,58+y,7,5.6,c,{b:far});s.cap(90,58+y,88,72+y,5.4,4.6,c,{b:far});s.ell(88,75+y,5.6,5.4,'#7a8a6a',{b:far});claws(s,87,78+y,0,4,4);
  const bd=s.blob([[40,44+y],[52,36+y],[70,36+y],[82,45+y],[80,60+y],[78,78],[60,82],[44,78],[41,60+y]],c,{bev:12});wrap(bd,38,46+y,84,80,8,5);for(const [x,q,r] of [[70,66,4],[48,62,3]]){s.ell(x,q+y,r+1,r*.7,'#5a4a4a',{line:0,clip:bd,b:-.3});}
  /* vòng cổ vàng và bọ hung */
  for(const [r,k] of [[22,'#3a7a9a'],[18,'#e0ac48'],[14,'#c23a44'],[10,'#e0ac48']])s.put(30,38+y,92,66+y,k,{line:r===22?1:2},(x,Y)=>{const dx=(x-61)/r,dy=(Y-39-y)/(r*.86);return dy>0&&dx*dx+dy*dy<1?.4-dx*.4+.1:null;});s.ell(61,58+y,5,4.4,'#3aa0b0',{});s.line(61,55+y,61,62+y,inkD);for(const d of [-1,1])s.blob([[61+d*4,56+y],[61+d*11,53+y],[61+d*13,57+y,1],[61+d*5,60+y]],'#e0ac48',{bev:2});
  const hx=54,hy=28+y;/* khăn vua */
  const nm=s.blob([[hx-12,hy-14],[hx+2,hy-19],[hx+15,hy-13],[hx+22,hy+2],[hx+25,hy+20,1],[hx+14,hy+20,1],[hx+12,hy],[hx-10,hy-6]],'#e0ac48',{bev:6});paintOn(s,nm,'#2f5a94',(x,Y)=>Math.floor(Y-hy+Math.abs(x-hx)*.5+60)%6<3);
  const hd=s.ell(hx-1,hy,15,16,c,{});wrap(hd,hx-17,hy-12,hx+15,hy+16,7,4);
  const nb=s.blob([[hx-17,hy-5,1],[hx-13,hy-15],[hx+1,hy-20],[hx+14,hy-14],[hx+18,hy-3,1],[hx+1,hy-10]],'#e0ac48',{bev:4});paintOn(s,nb,'#2f5a94',(x,Y)=>(Math.floor(Math.abs(x-hx)+60)%6)<3&&Y<hy-10);chain(s,curve([[hx-4,hy-13],[hx-6,hy-20],[hx-3,hy-26],[hx-9,hy-27]],3),2.4,2,'#58a05a');s.dot(hx-9,hy-28,'#d8301e');
  for(const [x,w] of [[hx-9,7],[hx+6,7]])s.blob([[x-w,hy-3],[x,hy-7],[x+w,hy-4],[x+w-1,hy+3],[x,hy+5],[x-w+1,hy+3]],'#2a1a28',{bev:3,b:-.4});
  if(bad){for(const [x,r] of [[hx-9,3.8],[hx+6,3.4]]){s.ell(x,hy-1,r+1.4,r+.6,PX.flat('#2f8a5a'),{line:0});s.ell(x,hy-1,r,r-.4,PX.flat('#8affa0'),{line:0});s.ell(x-1,hy-2,1.2,1.2,PX.flat('#f4fff0'),{line:0});}}else{eye(s,hx-14,hy-3,{w:8,h:4,bad:0,white:'#caffd0'});eye(s,hx+3,hy-3,{w:8,h:4,bad:0,white:'#caffd0'});}
  if(bad){mouth(s,[[hx-9,hy+7],[hx,hy+7],[hx+8,hy+6],[hx+5,hy+13],[hx-6,hy+14]]);teeth(s,hx-7,hy+8,4,3.2,2.6,'#e8d8a0');}else s.map(hx-5,hy+9,['.mmm.','m...m'],{m:inkD});
  const u=bad?-b*2:8;const a=s.cap(44,50+y,31,58+y+u*.5,7,5.6,c,{});const f=s.cap(31,58+y+u*.5,17,50+y+u,5.4,4.4,c,{});for(let i=0;i<4;i++)s.fold(20+i*4,46+y+u+i,22+i*4,56+y+u+i,-1,f);s.ell(14,48+y+u,5.4,5,'#7a8a6a',{});claws(s,11,46+y+u,-2,4,5,'#f0e2c0',2.6);s.blob([[24,56+y+u],[29,58+y+u],[27+b,70+y+u,1],[24+b,68+y+u]],c,{bev:2});}},
{id:'soi',n:'Người sói',cr:[46,14],bu:[60,18],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.5,c='#6a6474',li='#a49aa4',far=-.3;
  const tl=s.blob([[80,70],[92,66],[104+b*2,70],[112+b*3,84,1],[102+b*2,86],[96,94,1],[90,82],[80,80]],c,{bev:7});for(const q of [0,6])s.fold(86+q,72,102+q*.4+b*2,82+q*.4,-1,tl,-1);
  for(const [x,k] of [[74,far],[52,0]]){const g=s.blob([[x-9,70],[x+9,70],[x+10,82],[x+5,90],[x+2,87,1],[x-2,91],[x-5,87,1],[x-9,89]],'#3f5a86',{bev:6,b:k});s.fold(x,72,x-1,87,-1,g);s.cap(x+2,86,x+3,94,4.4,3.4,c,{b:k});s.ell(x-3,99.8,9.6,4.4,c,{b:k});claws(s,x-10,101,-1.2,4,4.4,'#f0e8d8',2.6);}
  s.cap(80,44+y,93,56+y,8,6,c,{b:far});s.cap(93,56+y,94,72+y,5.6,4.8,c,{b:far});s.ell(94,75+y,6,5.6,c,{b:far});claws(s,93,79+y,0,4,5.4,'#f0e8d8',2.7);
  /* thân lưng gù, lông tua */
  const bd=s.blob([[42,46+y],[54,36+y],[70,30+y],[84,36+y],[90,50+y,1],[84,54+y],[86,64+y,1],[79,68],[74,76],[58,78],[46,72],[42,60+y]],c,{bev:13});const be=s.blob([[44,50+y],[54,46+y],[63,52+y],[62,66],[57,75],[48,72],[43,62+y]],li,{bev:7,line:2});for(const [a,q] of [[48,54],[54,52],[52,62],[58,60],[50,69]])s.fold(a,q+y,a+1,q+5+y,-1,be);for(const [a,q] of [[70,38],[77,42],[72,48],[80,52],[70,58],[76,62]])s.fold(a,q+y,a+4,q+5+y,-1,bd);
  /* áo sơ mi rách */
  const sh=s.blob([[66,34+y],[80,35+y],[85,46+y],[82,56+y,1],[77,51+y],[73,62+y,1],[68,54+y],[64,44+y]],'#b83a40',{bev:5,b:-.05});paintOn(s,sh,'#5a2030',(x,Y)=>Math.floor(x+100)%7<2||Math.floor(Y-y+100)%7<2);
  s.cap(47,72,80,71,2.4,2.4,'#6a4028',{});s.poly([[54,69],[61,69],[61,75],[54,75]],'#e0ac48',{bev:2});
  const hx=48,hy=30+y;for(const [x,d,k] of [[hx+2,-.4,0],[hx+15,.8,-.1]]){s.blob([[x-6,hy-9],[x-2+d*3,hy-20],[x+d*6,hy-29,1],[x+5+d*2,hy-18],[x+7,hy-7]],c,{bev:4,b:k});s.blob([[x-2,hy-10],[x+d*4,hy-22,1],[x+4,hy-9]],'#c87a80',{bev:3,line:0,b:k});}
  const rf=s.blob([[hx+4,hy-12],[hx+18,hy-10],[hx+27,hy-2,1],[hx+21,hy+3],[hx+27,hy+11,1],[hx+19,hy+12],[hx+20,hy+21,1],[hx+8,hy+18],[hx-6,hy+20,1],[hx-6,hy+8]],c,{bev:6,b:-.05});
  const hd=s.blob([[hx-10,hy-8],[hx,hy-14],[hx+12,hy-12],[hx+18,hy-2],[hx+15,hy+9],[hx+4,hy+12],[hx-10,hy+10],[hx-25,hy+9],[hx-31,hy+3],[hx-28,hy-2],[hx-16,hy-3]],c,{bev:9});s.blob([[hx-29,hy+2],[hx-18,hy+1],[hx-6,hy+4],[hx+2,hy+9],[hx-10,hy+10],[hx-25,hy+9]],li,{bev:4,line:2});s.ell(hx-29,hy-1,3.8,3,inkD,{max:3});s.dot(hx-31,hy-2,'#fff');
  if(bad){s.blob([[hx-27,hy+9],[hx-14,hy+8],[hx+2,hy+8],[hx-1,hy+15],[hx-10,hy+19],[hx-22,hy+18]],'#5a1626',{bev:4,b:-.2});s.blob([[hx-20,hy+15],[hx-8,hy+13],[hx-6,hy+16],[hx-14,hy+19]],'#e8607a',{bev:3});teeth(s,hx-26,hy+8,7,3.7,4.4);for(const x of [hx-23,hx-14,hx-8])s.poly([[x,hy+18],[x+3.4,hy+18],[x+1.6,hy+13]],'#fbefd2',{bev:2});}else s.fold(hx-27,hy+8,hx,hy+8,-3,0,.6);
  eye(s,hx-10,hy-7,{w:9,h:6,sl:1,bad,white:'#ffe04a',iris:'#d8301e'});if(!bad||PANIC)eye(s,hx+3,hy-7,{w:7,h:5,sl:-1,bad});else eye(s,hx+4,hy-7,{w:7,h:5,sl:-1,bad,white:'#ffe04a',iris:'#d8301e'});if(bad){s.poly([[hx-13,hy-12],[hx+1,hy-6],[hx+1,hy-3],[hx-13,hy-8]],c,{bev:2,b:-.25});s.poly([[hx+13,hy-12],[hx+3,hy-6],[hx+3,hy-3],[hx+13,hy-8]],c,{bev:2,b:-.25});}
  const u=bad?-b*3:8;s.cap(45,50+y,32,60+y+u*.5,8,6.4,c,{});const f=s.cap(32,60+y+u*.5,19,52+y+u,6.4,5,c,{});for(const [a,q] of [[30,64],[25,61]])s.poly([[a-2,q+y+u*.6],[a+4,q+y+u*.6],[a+3,q+7+y+u*.6]],c,{bev:2});s.ell(16,50+y+u,6.4,6,c,{});claws(s,12,48+y+u,-2,4,7,'#f0e8d8',3);}},
{id:'dracu',n:'Bá tước hút máu',cr:[54,14],bu:[68,12],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*1.2,sk='#d8d4e4',k='#2a2236',rd='#b82438',w=b*2.4;
  /* áo choàng */
  const cp=s.blob([[50,38+y],[72,36+y],[88,50+y],[98+w*.4,72],[104+w,97,1],[94+w*.6,92],[88+w*.5,101,1],[78,95],[68,102,1],[56,96],[44,102,1],[36,94],[24-w*.6,98,1],[30,76],[38,54+y]],k,{bev:12});for(const [a,c] of [[84,92],[78,80],[44,34]])s.fold(a,56+y,c,92,1,cp,1);
  s.blob([[48,44+y],[74,43+y],[82,58+y],[86,78],[88,92],[76,90],[66,95],[54,91],[42,94],[38,88],[42,66]],rd,{bev:9});for(const [a,c] of [[46,44],[78,82]])s.fold(a,58+y,c,88,-1,0,.6);
  for(const [x,q] of [[68,-.25],[55,0]]){const g=s.cap(x,74,x-1,96,6,4.6,'#3c3450',{b:q});s.fold(x,76,x-1,94,-1,g);s.blob([[x-12,103.4],[x-8,98],[x+1,96],[x+5,99],[x+5,103.6]],'#1e1828',{bev:3,b:q+.1});s.line(x-7,100,x-3,99,'#8a80a0');}
  s.blob([[48,44+y],[60,39+y],[74,43+y],[76,60+y],[73,78],[60,80],[50,78],[47,60+y]],'#3c3450',{bev:8});s.poly([[54,43+y],[68,42+y],[62,64+y]],'#f0ecf4',{bev:3});s.poly([[53,46+y],[60,55+y],[61,74],[52,74]],rd,{bev:3});s.poly([[70,45+y],[64,55+y],[63,74],[71,74]],rd,{bev:3,b:-.15});for(const q of [60,66,72])s.dot(62,q,'#ffd66a');s.poly([[57,43+y],[62,46+y],[67,43+y],[66,49+y],[62,47+y],[58,49+y]],'#1e1828',{bev:2});s.ell(62,50+y,2.8,3.4,'#e0ac48',{});s.dot(62,50+y,'#ff4a50');s.dot(61,50+y,'#ff4a50');
  /* cổ áo dựng */
  s.blob([[46,48+y],[40,34+y],[36,20+y,1],[50,34+y],[56,44+y]],k,{bev:4});s.blob([[72,46+y],[82,34+y],[88,18+y,1],[74,30+y],[66,42+y]],k,{bev:4,b:.05});s.blob([[72,42+y],[79,33+y],[84,24+y,1],[74,33+y]],rd,{bev:3});
  const hx=56,hy=28+y;s.blob([[hx+9,hy-2],[hx+20,hy-11,1],[hx+14,hy+6]],sk,{bev:3,b:-.15});
  s.blob([[hx-13,hy-3],[hx-10,hy-12],[hx,hy-15],[hx+11,hy-11],[hx+13,hy],[hx+9,hy+10],[hx,hy+17],[hx-5,hy+16],[hx-11,hy+8]],sk,{bev:8,min:2});
  const f=s.blob([[hx-15,hy-1,1],[hx-14,hy-13],[hx-4,hy-20],[hx+9,hy-18],[hx+17,hy-7],[hx+16,hy+7,1],[hx+11,hy-3],[hx+7,hy-9],[hx-1,hy-3,1],[hx-6,hy-10],[hx-11,hy-7]],'#221c2e',{bev:6});for(const q of [-7,-2,4,10])s.fold(hx-2+q*.4,hy-6,hx+q,hy-17,2,f,.8);
  eye(s,hx-12,hy-3,{w:8,h:5,sl:1,bad,white:'#ffe0d8',iris:'#e81e2e'});eye(s,hx+2,hy-3,{w:9,h:5,sl:-1,bad,white:'#ffe0d8',iris:'#e81e2e'});if(bad){s.line(hx-13,hy-7,hx-4,hy-3,'#221c2e');s.line(hx-13,hy-6,hx-4,hy-2,'#221c2e');s.line(hx+12,hy-8,hx+2,hy-3,'#221c2e');s.line(hx+12,hy-7,hx+2,hy-2,'#221c2e');}s.fold(hx-4,hy+1,hx-5,hy+5,-1,0);
  if(bad){mouth(s,[[hx-9,hy+7],[hx-1,hy+8],[hx+8,hy+6],[hx+4,hy+12],[hx-5,hy+13]]);for(const x of [hx-7,hx+1])s.poly([[x,hy+7],[x+3.6,hy+7],[x+1.6,hy+14]],'#ffffff',{bev:2});s.dot(hx+3,hy+15,'#d8303a');s.dot(hx+3,hy+16,'#d8303a');}else s.map(hx-5,hy+9,['.mmm.','m...m'],{m:'#8a2838'});
  /* tay hất áo choàng, dơi con */
  const u=bad?-b*2:9;s.cap(48,50+y,37,59+y+u*.4,5.8,4.8,'#3c3450',{});s.cap(37,59+y+u*.4,27,50+y+u,4.6,4,'#3c3450',{});s.cap(28,51+y+u,25,48+y+u,3.8,3.4,'#f0ecf4',{});s.ell(23,46+y+u,4.8,4.4,sk,{});claws(s,20,44+y+u,-2.4,4,6,'#4a4258',2.4);
  if(bad)for(const [x,Y,q] of [[14,22,0],[104,28,.4]]){const f=Math.sin((t+q)*TAU*2)*4,Y2=Y+Math.sin((t+q)*TAU)*3;s.blob([[x,Y2-1],[x-5,Y2-4-f],[x-11,Y2-1-f,1],[x-7,Y2+2],[x-3,Y2+3,1],[x,Y2+3],[x+3,Y2+3,1],[x+7,Y2+2],[x+11,Y2-1-f,1],[x+5,Y2-4-f]],k,{bev:3,b:.2});s.ell(x,Y2,2.6,3,k,{b:.2});s.dot(x-1,Y2-1,'#ff5a4a');s.dot(x+1,Y2-1,'#ff5a4a');}}},
{id:'rong',n:'Rồng lửa trời Tây',boss:1,W:200,H:176,cr:[58,25],bu:[92,14],draw(s,t,bad){const b=Math.sin(t*TAU),y=b*2,c='#b8342e',be='#f0c074',far=-.3,wg='#7a2438';
  /* cánh dơi */
  const wing=(ox,oy,sg,k)=>{const f=b*7,T=[[ox+46*sg,oy-62+f],[ox+72*sg,oy-34+f],[ox+78*sg,oy-2+f*.6],[ox+62*sg,oy+26+f*.3]],J=[ox+16*sg,oy-44+f*.7];const P=[[ox,oy+8],[ox+4*sg,oy-20+f*.3],[...J,1],[...T[0],1]];for(let i=0;i<3;i++){const a=T[i],d=T[i+1];P.push([(a[0]+d[0])/2-9*sg,(a[1]+d[1])/2+3]);P.push([...d,1]);}P.push([ox+30*sg,oy+22]);const g=s.blob(P,wg,{bev:9,b:k});for(const q of T){s.stroke(...J,...q,(x,Y)=>s.tone(x,Y+2,-1,g));s.cap(...J,...q,3,1.4,c,{b:k});}s.cap(ox,oy,...J,6,4,c,{b:k});s.blob([[J[0]-3,J[1]+2],[J[0]-2*sg,J[1]-10,1],[J[0]+4,J[1]]],'#e8dcc0',{bev:2,b:k});};
  wing(132,76+y,.72,-.28);
  /* đuôi */
  const T=curve([[140,140],[168,150],[186,140],[188,118+b*3],[176,104+b*4]],6);chain(s,T,15,4,c,{b:-.15});s.blob([[176,108+b*4],[164,98+b*4],[172,86+b*4,1],[184,94+b*4],[190,108+b*4,1]],c,{bev:4,b:-.05});for(let i=6;i<T.length-2;i+=4)s.blob([[T[i][0]+4,T[i][1]+6],[T[i][0]+15-i*.2,T[i][1]+3,1],[T[i][0]+6,T[i][1]-5]],'#e8a03e',{bev:2,b:-.1});
  /* chân sau, thân, bụng */
  s.ell(150,140,20,20,c,{b:far*.5});s.cap(150,150,146,162,9,8,c,{b:far*.5});s.ell(140,163,15,6,c,{b:far*.5});claws(s,129,164,-1.2,4,6,'#f0e2c0',4);
  const bd=s.blob([[92,86+y],[112,78+y],[134,84+y],[154,104],[158,130],[146,152],[118,158],[94,150],[82,128],[82,104+y]],c,{bev:20});const bl=s.blob([[86,96+y],[102,94+y],[112,112],[112,138],[102,154],[90,146],[82,126]],be,{bev:10});for(let i=0;i<7;i++){s.fold(82,102+i*8,113,104+i*8,-2,bl,1.4);s.fold(82,103+i*8,113,105+i*8,1,bl,1.4);}
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){const x=118+i*7+(j%2)*3.5,Y=92+j*9;s.fold(x-3,Y,x+3,Y,-1,bd,-2.4);}
  wing(120,74+y,-.0001+1,0);
  for(const [x,k] of [[122,0]]){s.ell(x+6,140,18,18,c,{b:k});s.cap(x+2,150,x-4,162,9,8,c,{b:k});s.ell(x-10,163,17,6.4,c,{b:k});claws(s,x-23,164,-1.2,4,7,'#f0e2c0',4.4);}
  /* cổ */
  const N=curve([[104,100+y],[116,72+y],[108,46+y],[86,36+y]],7);chain(s,N,19,13,c);const N2=N.map(([x,q],i)=>[x-9+i*.12,q+5]);const ng=chain(s,N2.slice(0,-3),9,6,be);for(let i=1;i<N2.length-4;i+=2)s.fold(N2[i][0]-9,N2[i][1]+2,N2[i][0]+8,N2[i][1]-2,-2,ng,1);for(let i=2;i<N.length-2;i+=4)s.blob([[N[i][0]+11,N[i][1]+6],[N[i][0]+27,N[i][1]-3,1],[N[i][0]+13,N[i][1]-8]],'#e8a03e',{bev:3});
  /* đầu */
  const hx=70,hy=42+y,jw=bad?7+Math.max(0,b)*4:0;
  for(const [x,Y,k] of [[hx+24,hy-14,-.2],[hx+12,hy-18,0]]){const g=s.blob([[x-6,Y+4],[x,Y-8],[x+13,Y-20],[x+31,Y-25,1],[x+22,Y-12],[x+11,Y+6]],'#ecd8a8',{bev:5,b:k});for(let i=0;i<5;i++)s.fold(x-3+i*5,Y-4-i*3.6,x+6+i*4,Y+3-i*4.4,-1,g);}
  s.blob([[hx-34,hy+15+jw],[hx-20,hy+15+jw*.8],[hx+10,hy+10],[hx+20,hy+12],[hx+12,hy+22+jw*.4],[hx-10,hy+26+jw],[hx-30,hy+24+jw]],c,{bev:6,b:-.1});
  if(bad){s.blob([[hx-34,hy+9],[hx-4,hy+9],[hx+14,hy+10],[hx+2,hy+15+jw*.3],[hx-20,hy+18+jw*.8],[hx-33,hy+17+jw]],'#5a1020',{bev:5,b:-.3});flame(s,hx-14,hy+17+jw*.6,13,t,['#d8431e','#f59a2c','#ffe690']);for(let i=0;i<5;i++)s.poly([[hx-31+i*7,hy+18+jw-i*1.6],[hx-26+i*7,hy+17+jw-i*1.6],[hx-29+i*7,hy+10+jw-i*1.4]],'#fff0cc',{bev:2.4});}
  const hd=s.blob([[hx-42,hy+3],[hx-36,hy-7],[hx-24,hy-8],[hx-10,hy-15],[hx+8,hy-20],[hx+24,hy-13],[hx+30,hy],[hx+24,hy+13],[hx+10,hy+14],[hx-10,hy+12],[hx-34,hy+13],[hx-42,hy+10]],c,{bev:12});
  for(let i=0;i<6;i++)s.poly([[hx-39+i*7.4,hy+11],[hx-33+i*7.4,hy+11],[hx-36.4+i*7.4,hy+18+(i%2?0:3)]],'#fff0cc',{bev:2.4});
  s.blob([[hx-41,hy-2],[hx-35,hy-10],[hx-28,hy-6],[hx-31,hy+1]],c,{bev:4,b:.1});s.ell(hx-35,hy-3,2.6,2,inkD,{line:0,max:2});for(const [a,q] of [[-22,-3],[-15,-6],[-18,2],[-8,-2],[18,2],[22,6],[14,8]])s.fold(hx+a-2,hy+q,hx+a+2,hy+q,-1,hd,-1.4);
  s.blob([[hx+20,hy+2],[hx+36,hy-4,1],[hx+30,hy+4],[hx+38,hy+10,1],[hx+28,hy+11],[hx+31,hy+20,1],[hx+18,hy+12]],wg,{bev:4});
  s.ell(hx-2,hy-6,9,7,'#6a1a2a',{b:-.2});eye(s,hx-9,hy-10,{w:14,h:9,sl:1,bad,white:'#ffe04a',iris:'#e84a1e'});if(bad)s.poly([[hx-15,hy-17],[hx+9,hy-9],[hx+9,hy-4],[hx-15,hy-12]],c,{bev:3,b:.1});
  if(bad)for(let i=0;i<3;i++){const q=(t+i*.33)%1;s.ell(hx-38+Math.sin(i*2+t*TAU)*2,hy-12-q*18,3.4-q*2.4,3-q*2,'#8a8294',{});}
  /* tay trước ngắn */
  const u=bad?-b*3:6;s.cap(96,110+y,78,118+y+u*.5,8,6,c,{});s.cap(78,118+y+u*.5,64,110+y+u,6,5,c,{});s.ell(61,108+y+u,7,6,c,{});claws(s,56,107+y+u,-1.8,4,8,'#f0e2c0',3.4);}}
);
}
