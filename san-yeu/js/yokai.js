/* Yêu quái. Con nào cũng quay mặt sang trái, có 8 khung thở và trạng thái "ngoan" sau khi bị đấm. */
const YK={W:120,H:112,X:60,Y:104};
const TAU=Math.PI*2;
const inkD='#22121f';
/* mắt: hung thì xếch, ngoan thì chữ T khóc nhè */
/* PANIC: quái đang hoảng, mắt trợn tròn con ngươi bé xíu */
let PANIC=0,NGU=0;
function eye(s,x,y,o={}){
  const {w=7,h=5,iris='#f2c23a',sl=1,bad=1,white='#fff3d6',lid=null}=o;x=Math.round(x);y=Math.round(y);
  if(PANIC){const cx=x+w/2,cy=y+h/2,r=Math.max(3.4,w*.52);s.ell(cx,cy,r+1,r+1.4,inkD,{line:0,max:1});s.ell(cx,cy,r,r+.4,'#fff8ea',{line:0,min:3});s.dot(cx-1,cy,inkD);s.dot(cx,cy,inkD);s.dot(cx-1,cy+1,inkD);s.dot(cx,cy+1,inkD);return;}
  if(NGU){for(let i=0;i<w;i++)s.dot(x+i,y+2+(i===0||i===w-1?0:1),inkD);return;}
  if(!bad){for(let i=0;i<w;i++)for(let j=0;j<2;j++)s.dot(x+i,y+j+(i===0||i===w-1?1:0),inkD);for(let j=2;j<h+5;j++){s.dot(x+1,y+j,'#9fdcff');s.dot(x+2,y+j,'#e4f7ff');if(w>5)s.dot(x+w-2,y+j,'#9fdcff');}return;}
  for(let i=-1;i<=w;i++){const t0=y+Math.round((sl>0?i:w-1-i)*.36),bot=y+h-(i<1||i>w-2?1:0);for(let j=t0-1;j<=bot;j++){const e=j===t0-1||i===-1||i===w||j===bot;s.dot(x+i,j,e?inkD:white);if(j===t0-1&&lid)s.dot(x+i,j-1,lid,1);}}
  const ix=x+Math.round(w*(o.look||.3)),iy=y+Math.floor(h*.45);for(let a=0;a<3;a++)for(let b=0;b<Math.min(3,h-2);b++)s.dot(ix+a,iy+b,iris);s.dot(ix+1,iy,inkD);s.dot(ix+1,iy+1,inkD);s.dot(ix,iy,'#ffffff');
}
function flame(s,x,y,h,t,cols=['#2c62c8','#4fa3ec','#c8f0ff'],lean=0){
  cols.forEach((c,i)=>{const k=1-i*.3,a=Math.sin(t*TAU+i)*h*.12+lean*h;s.blob([[x-h*.36*k,y-h*.22*k],[x-h*.3*k+a*.4,y-h*.55*k],[x+a,y-h*1.15*k+(i?h*.02:0),1],[x+h*.3*k+a*.3,y-h*.5*k],[x+h*.36*k,y-h*.18*k],[x,y+h*.08]],PX.flat(c),{line:0,min:3,max:3});});
}
function claws(s,x,y,a,n=3,L=4,c='#f0e2c0',sp=2.4){for(let i=0;i<n;i++){const q=(i-(n-1)/2)*sp,X=x+Math.cos(a)*q,Y=y-Math.sin(a)*q;const w=L>5.5?2.3:1.2,bx=L>5.5?Math.cos(a)*w:w,by=L>5.5?-Math.sin(a)*w:0,o=L>5.5?1:-.6;s.poly([[X-bx,Y-by+(o<0?o:0)],[X+bx,Y+by+(o<0?o:0)],[X+Math.sin(a)*L,Y+Math.cos(a)*L]],c,{bev:2});}}
function teeth(s,x,y,n,w,h,c='#fbefd2',dir=1){for(let i=0;i<n;i++)s.poly([[x+i*w,y],[x+i*w+w-.4,y],[x+i*w+w*.45,y+h*dir]],c,{bev:2});}
/* cục u và băng gạc của đứa vừa ăn đấm */
function beaten(s,x,y,sz=1){s.ell(x,y,5*sz,5.6*sz,'#ee8088',{});s.dot(x-2*sz,y-3*sz,'#ffd8d4');s.dot(x-1*sz,y-3*sz,'#ffd8d4');s.map(x-3,y+1,['.w.w.','wrwrw','.w.w.'],{w:'#fff6e4',r:'#e6c9a8'});}

const YOKAI=[
{id:'den',n:'Quỷ đèn lồng',lv:1,el:'Lửa',drop:'Giấy đèn cháy',job:'Đứng soi đường ban đêm',draw(s,t,bad){
  const b=Math.sin(t*TAU),cx=60,cy=60-b*1.2,rx=27+b*.5,ry=30-b*.4;
  for(const [x,k,d] of [[74,-.35,0],[48,0,0]]){s.cap(x,86,x-1,97,4.4,3.6,'#c8996a',{b:k});s.ell(x-3,101,7,3.4,'#c8996a',{b:k});claws(s,x-8,101,-1.3,3,3,'#f0e2c0',1.8);}
  s.cap(83,62+b,94,76+b,4.4,3.8,'#c8996a',{b:-.3});s.ell(95,80+b,4.8,4.6,'#c8996a',{b:-.3});claws(s,95,83+b,.1,3,4);
  const g=s.ell(cx,cy,rx,ry,'#e58a3e',{});
  /* giấy sáng từ trong ra */
  for(let y=30;y<92;y++)for(let x=32;x<90;x++){const d=Math.hypot((x-54)/24,(y-68)/20);if(d<1)s.tone(x,y,d<.45?2:1,g);}
  for(let k=-4;k<=4;k++){const yy=cy+k*6.4,w=rx*Math.sqrt(Math.max(0,1-(k*6.4/ry)**2));for(let x=-w;x<=w;x++){const Y=yy+3.2*(1-(x/w)**2);s.tone(cx+x,Y,-2,g);s.tone(cx+x,Y+1,1,g);}}
  for(const q of [-.62,.1,.72])for(let v=-1;v<1;v+=.03)s.tone(cx+q*rx*Math.sqrt(1-v*v),cy+v*ry,-1,g);
  s.poly([[38,37],[82,37],[76,29],[44,29]],'#4a3040',{bev:4});s.poly([[46,88],[74,88],[71,94],[49,94]],'#4a3040',{bev:4});s.line(41,35,79,35,'#c99a42');s.line(49,91,71,91,'#c99a42');
  s.stroke(0,0,1,0,()=>{});for(let a=3.14;a<6.28;a+=.08)s.dot(60+Math.cos(a)*9,29+Math.sin(a)*9,'#c99a42',a<4.4?4:2);
  /* miệng rách có lửa */
  const m=bad?[[33,62],[42,66],[50,64,1],[56,68],[66,65,1],[74,66],[84,60,1],[80,76],[70,84],[56,86],[42,82],[35,73]]:[[44,74],[56,71],[68,74],[64,79],[48,79]];
  const mg=s.blob(m,'#5a1626',{bev:5,b:-.3});
  if(bad){flame(s,56,83,17,t,['#d8431e','#f59a2c','#ffe690']);flame(s,69,81,10,t+.4,['#d8431e','#f59a2c','#ffe690']);
    for(const [x,y,h] of [[37,64,6],[44,66,7],[52,66,6],[62,66,7],[70,66,6],[77,64,6]])s.poly([[x-3,y-1],[x+3,y-1],[x,y+h]],'#fbefd2',{bev:2.5});
    for(const [x,y] of [[42,82],[50,85],[64,85],[73,82]])s.poly([[x-2.6,y+1],[x+2.6,y+1],[x,y-5]],'#fbefd2',{bev:2.5});
    const w=Math.sin(t*TAU+1)*2;const tg=s.blob([[46,74],[36,76],[26,82+w],[21,91+w],[25,94+w],[31,87+w],[42,83],[50,80]],'#d8485a',{bev:4});s.fold(45,78,26,89+w,-1,tg,-1.4);}
  const br='#6a2c1c';
  eye(s,39,48,{w:11,h:9,sl:1,bad,iris:'#e8431e'});eye(s,62,48,{w:12,h:9,sl:-1,bad,iris:'#e8431e'});
  if(bad){s.poly([[34,41],[51,48],[52,52],[33,46]],'#c8622a',{bev:3});s.poly([[77,39],[60,48],[59,52],[79,44]],'#b04e24',{bev:3});}
  s.line(78,36,82,48,br,2);s.line(80,42,77,46,br,2);s.line(81,42,85,44,br,2);
  s.cap(37,62+b,26,69+b,4.6,4,'#d6a878',{});s.ell(23,66+b,5,4.8,'#d6a878',{});claws(s,21,63+b,-2.4,3,5);
}},
{id:'dudu',n:'Ô ma một mắt',lv:4,el:'Gió',drop:'Nan ô mục',job:'Che nắng cho cả vườn',draw(s,t,bad){
  const b=Math.sin(t*TAU),h=Math.max(0,b)*4,cx=60,y0=-h;
  s.cap(61,80+y0,60,92+y0,3.6,3,'#c88a62',{});s.ell(58,96+y0,6.4,3.2,'#c88a62',{});for(const x of [53,56,59])s.dot(x,96+y0,'#8a5038');
  s.poly([[49,99+y0],[69,99+y0],[69,101.4+y0],[49,101.4+y0]],'#8a5a3a',{bev:2});s.poly([[52,101+y0],[55,101+y0],[55,104+y0],[52,104+y0]],'#6a4028',{bev:2});s.poly([[63,101+y0],[66,101+y0],[66,104+y0],[63,104+y0]],'#6a4028',{bev:2});s.line(52,97+y0,58,94+y0,'#c23a44');s.line(63,97+y0,58,94+y0,'#c23a44');
  const c1='#7a4a86',sw=b*1.5;
  const pts=[[60,12+y0,1],[70,24+y0],[80,42+y0],[86+sw,62+y0],[88+sw,76+y0,1],[80+sw*.6,79+y0],[74+sw*.5,83+y0,1],[66,81+y0],[60,86+y0,1],[53,81+y0],[46+sw*.4,83+y0,1],[39+sw*.6,79+y0],[31+sw,75+y0,1],[34+sw,60+y0],[41,41+y0],[51,23+y0]];
  const g=s.blob(pts,c1,{bev:13});
  /* dải hoa văn và nan ô */
  for(let y=0;y<112;y++)for(let x=20;x<100;x++){const i=y*s.w+x;if(s.g[i]!==g||!s.v[i])continue;const v=(y-12-y0-Math.abs(x-60)*.12);if((v>14&&v<18)||(v>52&&v<57))s.c[i]=PX.ramp('#e2b45a');else if(v>=57)s.c[i]=PX.ramp('#4d3a72');}
  for(const q of [-30,-15,0,15,29])s.fold(60,14+y0,60+q+(sw*.6),82+y0,-2,g,q*.05);for(const q of [-29,-14,1,16])s.fold(60,16+y0,60+q+(sw*.6),82+y0,1,g,q*.05);
  s.cap(60,6+y0,60,14+y0,1.8,2.8,'#c99a42',{});
  if(bad){s.ell(56,46+y0,12,11,'#fff3d6',{min:3});s.ell(53,47+y0,6.6,6.8,'#d8431e',{});s.ell(52,47+y0,3,4.4,inkD,{line:0,max:3});s.dot(50,44+y0,'#fff');s.dot(51,44+y0,'#fff');s.dot(50,45+y0,'#fff');
    s.line(64,41+y0,67,39+y0,'#c23a44');s.line(63,51+y0,66,53+y0,'#c23a44');s.line(61,40+y0,63,38+y0,'#c23a44');s.poly([[41,36+y0],[56,39+y0],[70,34+y0],[69,31+y0],[56,33+y0],[43,31+y0]],'#5c3468',{bev:3});}
  else eye(s,48,46+y0,{w:15,h:9,bad:0});
  const m=s.blob([[42,64+y0],[56,61+y0],[72,63+y0],[69,72+y0],[56,75+y0],[45,72+y0]],'#4a1426',{bev:4,b:-.2});
  if(bad){teeth(s,45,64+y0,5,5,4);const w=Math.sin(t*TAU+.8)*3;const tg=s.blob([[50,68+y0],[60,67+y0],[60,78+y0],[54+w*.4,88+y0],[44+w,97+y0],[36+w,95+y0],[38+w,89+y0],[47+w*.4,83+y0],[50,76+y0]],'#e0506a',{bev:5});s.fold(55,71+y0,41+w,92+y0,-1,tg,-1.6);}
  for(const [x,d] of [[36,-1],[84,1]]){const u=bad?-b*2:6;s.cap(x,62+y0,x+d*10,54+y0+u,2.6,2.2,'#c88a62',{b:d>0?-.3:0});s.ell(x+d*12,51+y0+u,3.6,3.6,'#c88a62',{b:d>0?-.3:0});claws(s,x+d*12.4,48+y0+u,3.14-d*.3,3,4);}
}},
{id:'meo',n:'Mèo hai đuôi',lv:8,el:'Lửa ma',drop:'Lông mèo tinh',job:'Bắt chuột trong kho',draw(s,t,bad){
  const b=Math.sin(t*TAU),f='#6e7286',st=(g,a)=>a.forEach(q=>{s.fold(...q,-2,g);s.fold(q[0]+1,q[1],q[2]+1,q[3],-2,g);});
  /* hai đuôi có lửa */
  for(const [k,d] of [[-.25,8],[0,0]]){const w=Math.sin(t*TAU+d)*3,P=[[84,72],[95+d*.4,66],[98+d*.5+w*.3,54],[92+d+w*.6,43],[96+d+w,31]];
    for(let i=0;i<4;i++){const g=s.cap(P[i][0],P[i][1],P[i+1][0],P[i+1][1],3.8-i*.35,3.5-i*.35,f,{b:k});s.fold(P[i][0]-3,P[i][1]-2,P[i][0]+3,P[i][1]-4,-2,g);}
    flame(s,96+d+w,30,15,t+d*.1,bad?undefined:['#5a5468','#8a8496','#c0bccc']);}
  for(const [x,k] of [[78,-.35],[48,-.35]]){s.cap(x+4,78,x+2,97,5,3.4,f,{b:k});s.ell(x-1,100,6,3.2,f,{b:k});}
  const bk=bad?-4:2;const g=s.blob([[38,64],[44,55+bk+b],[60,50+bk*1.8+b],[76,54+bk+b],[88,66],[86,82],[74,86],[52,84],[40,80]],f,{bev:12});
  for(const x of [56,63,70,77,83])st(g,[[x,46+bk,x+3,60+b],[x+3,60+b,x+1,70]]);
  s.ell(80,78,9.5,11,f,{});for(const q of [0,5])s.fold(74,72+q,84,70+q,-2,0,.6);
  for(const x of [76,46]){const lg=s.cap(x+3,80,x-1,97,5.4,3.8,f,{});s.fold(x-4,87,x+5,85,-2,lg);s.fold(x-4,91,x+4,90,-2,lg);s.ell(x-4,100.4,6.6,3.4,'#e6e2ea',{});if(bad)claws(s,x-9,101,-1.2,3,3,'#fff6e4',1.8);}
  const hy=58+b*.8,hx=34;
  for(const [x,d,k] of [[24,-1,0],[44,1,-.15]]){s.poly([[x-7,hy-8],[x+d*5,hy-25],[x+7,hy-9]],f,{bev:4,b:k});s.poly([[x-3+d*.6,hy-10],[x+d*3.6,hy-20],[x+3+d*.4,hy-10]],'#e88a94',{bev:3,line:0,b:k});}
  const hd=s.blob([[hx-17,hy-1],[hx-14,hy-10],[hx-6,hy-14],[hx+6,hy-14],[hx+14,hy-10],[hx+17,hy-1],[hx+14,hy+8],[hx+5,hy+12],[hx-5,hy+12],[hx-14,hy+8]],f,{bev:9});
  for(const q of [-3,0,3])s.fold(hx+q,hy-14,hx+q*.7,hy-8,-2,hd);for(const y of [0,4]){s.fold(hx+10,hy+y,hx+17,hy+y-2,-2,hd);s.fold(hx-16,hy+y-2,hx-12,hy+y,-2,hd);}
  s.ell(hx-3,hy+7,8,5,'#e6e2ea',{line:0,clip:hd});
  eye(s,hx-13,hy-5,{w:9,h:7,sl:1,bad,white:'#ffe14a',iris:'#e8941e'});eye(s,hx+3,hy-5,{w:10,h:7,sl:-1,bad,white:'#ffe14a',iris:'#e8941e'});
  s.map(hx-4,hy+3,['nnn','.n.'],{n:'#d8586a'});
  if(bad){s.blob([[hx-9,hy+6],[hx-3,hy+7],[hx+4,hy+6],[hx+2,hy+11],[hx-7,hy+11]],'#5a1626',{bev:3});teeth(s,hx-8,hy+7,2,3,4);teeth(s,hx-1,hy+7,2,3,4);}else s.map(hx-5,hy+7,['m.m.m','.m.m.'],{m:inkD});
  for(const q of [0,3]){s.line(hx-11,hy+5+q,hx-20,hy+4+q*1.6,'#f4f0fa');s.line(hx+10,hy+5+q,hx+19,hy+4+q*1.6,'#f4f0fa');}
  s.cap(hx-8,hy+13,hx+9,hy+13,1.8,1.8,'#c23a44',{});s.ell(hx-1,hy+15.5,3,3,'#e8b84a',{});s.dot(hx-1,hy+16,inkD);s.dot(hx-1,hy+17,inkD);
}},
{id:'quy',n:'Quỷ đỏ vác chuỳ',lv:14,el:'Đất',drop:'Sừng quỷ mẻ',job:'Bổ củi, vác đá',draw(s,t,bad){
  const b=Math.sin(t*TAU),c='#cf4038',m='#4a2440',y=b*1.2,far=-.32;
  /* chuỳ vác sau vai */
  if(bad){s.cap(88,74+y,96,18+y,2.2,3,'#5a4a5a',{});const g=s.cap(94,42+y,98,14+y,6,8.4,'#6a6478',{});for(const [u,v] of [[90,40],[101,38],[91,30],[104,28],[92,19],[106,17],[98,33],[98,23],[98,12]])s.ell(u,v+y,2.3,2.3,'#d2ccd8',{});}
  s.cap(74,42+y,86,58+y,7.5,6,c,{b:far});s.cap(86,58+y,88,72+y,6,5,c,{b:far});s.ell(89,75+y,6,5.6,c,{b:far});
  for(const [x,k] of [[74,far],[50,0]]){s.cap(x-1,76,x+(k?3:-3),92,8,5.6,c,{b:k});s.ell(x-(k?0:6),98,9,5,c,{b:k});claws(s,x-(k?7:13),99,-1.2,3,4,'#f0e2c0',2.6);}
  const bd=s.blob([[40,42+y],[50,33+y],[70,33+y],[82,42+y],[80,58+y],[78,74],[62,80],[46,75],[42,58+y]],c,{bev:12});
  s.fold(48,50+y,60,54+y,-2,bd,1.6);s.fold(62,54+y,76,49+y,-2,bd,1.6);s.fold(60,42+y,60,72,-1,bd);for(const q of [60,66])for(const d of [-1,1])s.fold(60+d*3,q,60+d*11,q-1,-1,bd,d*.8);s.dot(52,51+y,c,1);s.dot(70,51+y,c,1);
  /* khố da hổ */
  const lc=s.poly([[43,72],[79,71],[81,80],[72,90],[66,84],[60,93],[54,84],[47,89],[41,80]],'#e8a83e',{bev:6});for(const [a,d] of [[47,77],[54,75],[62,77],[70,75],[76,78],[58,84],[66,81],[49,83]]){s.fold(a,d,a+3,d+4,-3,lc,.8);s.fold(a+1,d,a+3,d+3,-3,lc,.8);}
  s.cap(43,72,79,71,2.2,2.2,'#7a4e36',{});
  /* bờm */
  const w=b*1.4;s.blob([[42,16+y],[52,6+y],[66,6+y],[78,14+y],[84,28+y,1],[80,28+y],[86+w,42+y,1],[78,39+y],[79+w,51+y,1],[70,42+y],[50,36+y]],m,{bev:8});
  for(const [x,d,k] of [[40,-1,0],[62,1,-.1]]){const g=s.blob([[x-4,13+y],[x-3+d,4+y],[x+d*6,2.6+y,1],[x+4+d,5+y],[x+4,13+y]],'#ecd09a',{bev:4,b:k});for(const q of [10,7,4])s.fold(x-4,q+y,x+4,q-1+y,-1,g);}
  s.poly([[70,24+y],[84,17+y],[75,31+y]],c,{bev:4,b:-.1});
  const hd=s.blob([[33,24+y],[36,15+y],[46,10+y],[60,11+y],[69,18+y],[71,29+y],[66,39+y],[54,44+y],[42,42+y],[35,35+y]],c,{bev:10});
  s.blob([[34,17+y],[40,9+y],[52,7+y],[66,11+y],[72,22+y],[66,18+y],[60,20+y,1],[56,14+y],[50,19+y,1],[45,14+y],[38,20+y,1]],m,{bev:5});
  eye(s,37,23+y,{w:9,h:6,sl:1,bad});eye(s,52,23+y,{w:10,h:6,sl:-1,bad});
  if(bad){s.poly([[34,17+y],[46,23+y],[46,26+y],[33,21+y]],m,{bev:2});s.poly([[66,17+y],[51,23+y],[51,26+y],[67,21+y]],m,{bev:2});}
  s.ell(47,31+y,4.6,3.2,c,{b:.1});s.dot(45,32+y,inkD);s.dot(49,32+y,inkD);
  s.blob([[37,36+y],[47,35+y],[60,35+y],[57,41+y],[47,42+y],[40,41+y]],'#4a1020',{bev:3});teeth(s,41,36+y,4,4,2.4);for(const x of [39,56])s.poly([[x-2,40+y],[x+2.4,40+y],[x-.4+(x<50?-1:1),31+y]],'#fff0cc',{bev:2.5});
  /* tay gần */
  const u=bad?0:6;s.cap(39,52+y,30,62+y,7.4,6.2,c,{});const fa=s.cap(30,62+y,26,73+y,6.2,5.2,c,{});s.fold(29,62+y,24,71+y,-1,fa);s.cap(23,69+y,32,71+y,2.2,2.2,'#e0ac48',{});s.ell(26,77+y,6.2,6,c,{});claws(s,25,81+y,-.1,4,4.4,'#f0e2c0',2.6);
}},
{id:'kappa',n:'Thuỷ quái mai rùa',lv:19,el:'Nước',drop:'Nước đĩa đầu',job:'Tưới cây không cần xô',draw(s,t,bad){
  const b=Math.sin(t*TAU),y=b*1.1,c='#5fa04e',be='#e8d696';
  const sh=s.ell(74,64+y,20,24,'#7a6a3a',{rot:.15});for(const [a,q] of [[70,48],[80,50],[88,60],[86,74],[76,82]])s.fold(74,64+y,a+(a-74)*.6,q+y+(q-64)*.4,-2,sh);s.ell(76,64+y,8,9,'#9a884a',{line:2});for(let a=-1.6;a<2;a+=.05)s.tone(74+Math.cos(a)*17.4,64+y+Math.sin(a)*21,-1,sh);
  s.cap(66,54+y,78,64+y,5,4,c,{b:-.35});
  for(const [x,k] of [[68,-.35],[50,0]]){s.cap(x,78,x-2,93,6.4,4.4,c,{b:k});s.poly([[x-4,95],[x+3,95],[x+5,102],[x-14,102],[x-10,98]],c,{bev:4,b:k+.05});for(const q of [-9,-5,-1])s.dot(x+q,101,c,1);}
  const g=s.blob([[44,50+y],[56,45+y],[68,50+y],[72,66+y],[68,82],[56,86],[44,81],[41,66+y]],c,{bev:9});const bl=s.blob([[43,54+y],[54,51+y],[62,56+y],[63,70+y],[58,82],[48,82],[42,72+y]],be,{bev:7});for(const q of [59,66,73])s.fold(42,q+y,63,q+1+y,-1,bl,.8);s.fold(52,52+y,51,82,-1,bl);
  const hy=32+y,hx=47;
  /* tóc quanh đĩa nước */
  const hr=s.blob([[hx-18,hy-5],[hx-12,hy-15],[hx+2,hy-18],[hx+16,hy-13],[hx+21,hy-2],[hx+24,hy+9,1],[hx+17,hy+6],[hx+16,hy+13,1],[hx+10,hy+5],[hx-6,hy-2]],'#2c3a44',{bev:7});
  s.blob([[hx-17,hy-1],[hx-13,hy-11],[hx,hy-15],[hx+12,hy-11],[hx+16,hy],[hx+13,hy+11],[hx+2,hy+16],[hx-10,hy+13],[hx-16,hy+7]],c,{bev:10});
  const fr=s.poly([[hx-17,hy-3],[hx-15,hy-11],[hx,hy-16],[hx+14,hy-12],[hx+18,hy],[hx+13,hy-3],[hx+10,hy+2],[hx+7,hy-5],[hx+3,hy-1],[hx,hy-6],[hx-4,hy-2],[hx-7,hy-7],[hx-11,hy-3],[hx-13,hy-6]],'#2c3a44',{bev:5});for(const q of [-12,-5,2,9])s.fold(hx+q*.7,hy-14,hx+q*1.1,hy-5,1,fr);
  s.ell(hx,hy-15,14,4.6,'#efe6cc',{});s.ell(hx,hy-15.6,11,3,'#58b4e0',{line:0});s.line(hx-7,hy-17,hx-2,hy-17,'#e6fbff');s.dot(hx+3,hy-15,'#bfeaff');s.dot(hx+4,hy-15,'#bfeaff');if(bad){const d=(t*2)%1;s.ell(hx-13,hy-14+d*12,1.4,2,'#8fd6f4',{});}
  eye(s,hx-13,hy-1,{w:8,h:7,sl:1,bad,iris:'#c84a2a'});eye(s,hx+2,hy-1,{w:9,h:7,sl:-1,bad,iris:'#c84a2a'});
  /* mỏ */
  const bk=s.blob([[hx-12,hy+8],[hx-5,hy+6],[hx+3,hy+8],[hx+2,hy+12],[hx-5,hy+13],[hx-14,hy+13,1]],'#d8a24a',{bev:5});s.fold(hx-14,hy+11,hx+4,hy+10,-3,bk,.6);s.dot(hx-7,hy+8,inkD);s.dot(hx-4,hy+8,inkD);if(bad)teeth(s,hx-11,hy+12,4,3,2.6);
  s.cap(45,54+y,34,64+y,5.4,4.4,c,{});s.cap(34,64+y,24,58+y-(bad?b*2:-8),4.4,3.8,c,{});s.ell(21,56+y-(bad?b*2:-8),4.8,4.4,c,{});claws(s,18,54+y-(bad?b*2:-8),-2.2,3,4,'#f4ecc8',2.6);
  for(const [a,q] of [[60,28],[33,38],[57,40]])s.dot(a,q+y,c,2);
}},
{id:'tuyet',n:'Nàng tuyết',lv:26,el:'Băng',drop:'Tinh thể sương',job:'Làm tủ lạnh ướp rau',draw(s,t,bad){
  const b=Math.sin(t*TAU),y=-3+b*2,w=b*2,k='#dfe8f8',hr='#34406e',hx=54,hy=30+y,sk='#e2ecfa';
  /* tóc dài bay */
  const hb=s.blob([[hx-6,hy-14],[hx+8,hy-13],[hx+17,hy-2],[hx+20+w,hy+16],[hx+27+w,hy+32],[hx+24+w*1.5,hy+48],[hx+33+w*2,hy+58,1],[hx+19+w,hy+52],[hx+17+w,hy+60,1],[hx+9+w*.6,hy+44],[hx+2,hy+22],[hx-10,hy+8]],hr,{bev:9,b:-.05});for(const q of [0,6,12])s.fold(hx+7+q*.5,hy,hx+10+q+w,hy+44+q,q===6?1:-1,hb,1.5);
  /* thân áo tan vào sương */
  const g=s.blob([[hx-8,hy+16],[hx+6,hy+16],[hx+13,hy+30],[hx+16,hy+46],[hx+22+w,hy+62],[hx+28+w,hy+72,1],[hx+17+w,hy+69],[hx+13,hy+75,1],[hx+5,hy+70],[hx-2,hy+76,1],[hx-8,hy+69],[hx-15,hy+72,1],[hx-14,hy+56],[hx-10,hy+42],[hx-12,hy+28]],k,{bev:9});
  for(const [a,q,e] of [[-3,44,-9],[3,44,3],[8,44,13],[12,50,20]])s.fold(hx+a,hy+q,hx+e,hy+70,-1,g,1);
  for(let yy=0;yy<112;yy++)for(let xx=0;xx<120;xx++){const i=yy*120+xx;if(s.g[i]===g&&s.v[i]&&yy>hy+58)s.c[i]=PX.ramp(yy>hy+66?'#7fb4ea':'#b2d2f4');}
  s.poly([[hx-11,hy+35],[hx+13,hy+33],[hx+14,hy+43],[hx-10,hy+45]],'#6a8fd8',{bev:4});s.line(hx-10,hy+40,hx+13,hy+38,'#f0d890');s.ell(hx-3,hy+40,2.2,2.2,'#f4f8ff',{});
  s.cap(hx-1,hy+10,hx-1,hy+17,3.2,3.6,sk,{b:-.2});s.line(hx-7,hy+17,hx+1,hy+27,'#6a8fd8');s.line(hx+6,hy+17,hx+1,hy+27,'#6a8fd8',2);s.line(hx-6,hy+17,hx+1,hy+25,'#ffffff');
  /* tay áo rộng */
  const u=bad?0:9;for(const [x,d,q] of [[hx+9,1,-.25],[hx-8,-1,0]]){const ex=x+d*13,ey=hy+30+(d<0?-6+u:4),sg=s.blob([[x-d*2,hy+17],[x+d*5,hy+18],[ex+d*3,ey-5],[ex+d*8,ey-6],[ex+d*9,ey+4],[ex+d*8+w*.5,ey+20,1],[ex-d*2,ey+17],[x-d*0,hy+32]],k,{bev:7,b:q});s.fold(x+d*2,hy+22,ex+d*4,ey+14,-1,sg,d);s.line(ex+d*8,ey-4,ex+d*8+w*.4,ey+18,'#6a8fd8',d>0?2:3);s.ell(ex+d*10,ey-2,3,2.8,sk,{b:q});if(bad)claws(s,ex+d*12,ey-3,d*2.2,3,4,'#9fd0ff',2);}
  /* mặt */
  s.blob([[hx-11,hy-3],[hx-8,hy-10],[hx,hy-12],[hx+8,hy-10],[hx+11,hy-2],[hx+8,hy+7],[hx+1,hy+13],[hx-3,hy+12.6],[hx-9,hy+6]],sk,{bev:7,min:3,max:4});
  const f=s.blob([[hx-12,hy+14,1],[hx-15,hy+2],[hx-13,hy-10],[hx-4,hy-17],[hx+7,hy-16],[hx+15,hy-8],[hx+16,hy+6],[hx+14,hy+18,1],[hx+10,hy+6],[hx+8,hy-3],[hx+1,hy-10],[hx-4,hy-4],[hx-9,hy-1],[hx-10,hy+6]],hr,{bev:6});
  for(const [a,q] of [[-9,-8],[-7,-9],[-5,-10],[-3,-11],[-1,-11],[2,-12],[4,-12],[6,-11],[9,-9],[11,-7]]){s.tone(hx+a,hy+q,2,f);}s.fold(hx,hy-15,hx-11,hy-3,-1,f,1);s.fold(hx+2,hy-15,hx+13,hy+2,-1,f,-1);
  if(bad){for(const x of [hx-8,hx+2]){s.map(x,hy-1,['.lll.','lbbbl','.bwb.','.bbb.'],{l:'#1c2448',b:'#5cc8ff',w:'#f0ffff'});}s.line(hx-9,hy-4,hx-5,hy-3,hr);s.line(hx+7,hy-4,hx+3,hy-3,hr);s.map(hx-3,hy+7,['mmmm','.mm.'],{m:'#4a5ac0'});}else{eye(s,hx-9,hy,{w:6,h:3,bad:0});eye(s,hx+2,hy,{w:6,h:3,bad:0});s.map(hx-2,hy+8,['.mm.','m..m'],{m:'#4a5ac0'});}
  s.dot(hx-8,hy+5,'#a8c0f4');s.dot(hx-7,hy+5,'#a8c0f4');s.dot(hx+6,hy+5,'#a8c0f4');
  s.map(hx+6,hy-15,['..w..','w.w.w','.www.','w.w.w','..w..'],{w:'#eafaff'});
  /* tinh thể băng xoay quanh */
  for(let i=0;i<7;i++){const a=i/7*TAU+t*TAU/7,X=57+Math.cos(a)*44,Y=62+Math.sin(a)*34,z=i%3;if(z===0){s.poly([[X,Y-5],[X+2.6,Y],[X,Y+5],[X-2.6,Y]],'#9ad4fa',{bev:2});}else s.map(X-1,Y-1,['.w.','www','.w.'],{w:z===1?'#cdefff':'#7fb8f0'});}
}},
{id:'nhen',n:'Nhện hổ mặt quỷ',lv:33,el:'Độc',drop:'Tơ nhện dai',job:'Dệt lưới, may bùa',draw(s,t,bad){
  const b=Math.sin(t*TAU),y=b*1.5,lg='#7a4632',leg=(x,yy,kx,ky,fx,fy,k)=>{const g=s.cap(x,yy+y,kx,ky+y,3.4,3,lg,{b:k});const h=s.cap(kx,ky+y,fx,fy,3,1.2,lg,{b:k});for(const q of [.3,.6]){s.fold(kx+(fx-kx)*q-3,ky+y+(fy-ky)*q,kx+(fx-kx)*q+3,ky+y+(fy-ky)*q+1,2,h);}s.ell(kx,ky+y,3.4,3.4,'#e08a32',{b:k});};
  leg(66,66,84,42,102,96,-.4);leg(62,66,72,36,88,99,-.4);leg(50,66,40,40,30,96,-.4);leg(46,66,26,44,14,94,-.4);
  const ab=s.ell(82,52+y,26,22,'#e8923a',{rot:-.3});
  for(let i=0;i<6;i++){const a=62+i*8;for(let v=-26;v<26;v++){const X=a+v*.32+Math.sin(v*.35)*1.5,Y=52+y+v;for(let q=0;q<3+(Math.abs(v)>12?1:0);q++){const X2=Math.floor(X+q),Y2=Math.floor(Y),j=Y2*120+X2;if(Y2>=0&&X2<120&&s.g[j]===ab&&s.v[j]){s.c[j]=PX.ramp('#4a2836');}}}}
  for(let i=0;i<26;i++){const a=-2.8+i*.13,X=82+Math.cos(a)*26,Y=52+y+Math.sin(a)*22;if(i%2)s.line(X,Y,X+Math.cos(a)*3,Y+Math.sin(a)*3,'#c8702c',2);}
  s.ell(50,64+y,18,14,'#8a4c34',{});
  leg(70,68,96,58,110,102,0);leg(62,70,78,56,90,104,0);leg(44,72,20,48,16,103,0);leg(38,72,10,58,5,100,0);
  const hd=s.blob([[22,64+y],[26,52+y],[38,47+y],[52,51+y],[57,64+y],[52,78+y],[38,84+y],[26,78+y]],'#a85c3a',{bev:9});
  eye(s,25,58+y,{w:9,h:7,sl:1,bad,white:'#ffe14a',iris:'#c8201e'});eye(s,41,58+y,{w:10,h:7,sl:-1,bad,white:'#ffe14a',iris:'#c8201e'});
  for(const [a,q,r] of [[33,51,1.8],[41,51,1.8],[27,54,1.3],[49,54,1.4]]){s.ell(a,q+y,r,r,'#d82a2a',{});s.dot(a-1,q-1+y,'#ffd0c0');}
  s.blob([[27,69+y],[38,68+y],[50,69+y],[47,79+y],[38,81+y],[30,78+y]],'#3a0c1c',{bev:3});teeth(s,31,69+y,4,4,3.4);
  const mv=bad?Math.max(0,b)*2:0;for(const [x,d] of [[31,-1],[46,1]])s.blob([[x-3,70+y],[x+3,70+y],[x+3-d*mv,79+y],[x-d*(1+mv),88+y,1],[x-2-d*mv,79+y]],'#f4e4c0',{bev:3});s.dot(30,90+y,'#8ade5a');s.dot(30,91+y+Math.round(t*4),'#8ade5a');
}},
{id:'chon',n:'Chồn béo lừa đảo',lv:40,el:'Ảo ảnh',drop:'Lá biến hình',job:'Rao hàng ngoài chợ',draw(s,t,bad){
  const b=Math.sin(t*TAU),y=b*1.1,c='#8a6246',dk='#43303a',cr='#ecd8b0';
  const tw=Math.sin(t*TAU+1)*2;const tl=s.blob([[78,84],[92,82],[104+tw,72],[108+tw,56],[100+tw,44],[92+tw,48],[92,60],[86,70],[76,74]],c,{bev:9});for(let yy=0;yy<112;yy++)for(let xx=70;xx<118;xx++){const i=yy*120+xx;if(s.g[i]===tl&&s.v[i]){const v=(yy+xx*.3);if((v>76&&v<83)||(v>91&&v<98)||(v>62&&v<69&&0))s.c[i]=PX.ramp(dk);}}
  s.cap(78,58+y,90,64+y,6,5,c,{b:-.35});s.ell(92,66+y,5,5,dk,{b:-.2});
  /* bầu rượu */
  s.ell(97,82+y,8,9,'#a87a3a',{});s.ell(96,70+y,5,5,'#a87a3a',{});s.cap(96,63+y,96,66+y,1.8,2.2,'#6a4028',{});s.cap(92,75+y,101,75+y,1.4,1.4,'#c23a44',{});s.poly([[92,79+y],[100,79+y],[100,88+y],[92,88+y]],'#f2e6c8',{bev:2});s.map(94,81+y,['.k.k','kkkk','.k.k','k..k'],{k:'#8a2430'});
  for(const [x,k] of [[74,-.2],[48,0]]){s.ell(x,96,11,7,dk,{b:k});claws(s,x-9,100,-1.2,3,3,cr,2.4);}
  s.ell(61,70+y,27,28,c,{});const bl=s.ell(56,73+y,20,22,cr,{});s.fold(46,60+y,66,60+y,-1,bl,-1);s.map(54,78+y,['.nn.','n..n','.nn.'],{n:'#a87a52'});s.fold(44,86+y,66,87+y,-1,bl,2);
  const hy=34+y,hx=50;
  for(const [x,k] of [[hx-13,0],[hx+15,-.15]]){s.ell(x,hy-12,6,6.4,c,{b:k});s.ell(x-.4,hy-11.4,3,3.4,dk,{line:0});}
  const hd=s.blob([[hx-21,hy+4],[hx-16,hy-8],[hx-6,hy-15],[hx+8,hy-15],[hx+18,hy-8],[hx+23,hy+5,1],[hx+17,hy+13],[hx+4,hy+18],[hx-8,hy+17],[hx-17,hy+12]],c,{bev:10});
  for(const [x,d] of [[hx-10,-1],[hx+9,1]])s.blob([[x-7,hy-4+(d<0?1:0)],[x,hy-6],[x+7,hy-4],[x+7,hy+4],[x+d*6,hy+9],[x-d*4,hy+6]],dk,{bev:5,b:.1});
  s.blob([[hx-11,hy+8],[hx-3,hy+2],[hx+6,hy+8],[hx+5,hy+15],[hx-3,hy+17],[hx-10,hy+14]],cr,{bev:5});s.ell(hx-4,hy+5,3.4,2.4,inkD,{max:3});s.dot(hx-6,hy+4,'#fff');
  eye(s,hx-14,hy-3,{w:8,h:6,sl:1,bad});eye(s,hx+4,hy-3,{w:9,h:6,sl:-1,bad});
  if(bad){s.blob([[hx-9,hy+10],[hx-3,hy+11],[hx+6,hy+8],[hx+3,hy+14],[hx-5,hy+15]],'#5a1626',{bev:3});teeth(s,hx-8,hy+11,2,3,3);s.poly([[hx+1,hy+10.4],[hx+4,hy+9.6],[hx+3,hy+13]],'#e8b84a',{bev:2});}else s.map(hx-6,hy+12,['.mmm.','m...m'],{m:inkD});
  /* lá trên đầu */
  const lf=s.blob([[hx-9,hy-17],[hx-4,hy-24],[hx+6,hy-26],[hx+15,hy-23,1],[hx+9,hy-17],[hx,hy-15]],'#6fae4a',{bev:5});s.fold(hx-8,hy-17,hx+13,hy-23,-2,lf);s.fold(hx-1,hy-19,hx+2,hy-24,-1,lf);
  s.cap(38,58+y,27,66+y,7,5.6,c,{});const h2=bad?-b*2:0;s.cap(27,66+y,22,56+y+h2,5.6,5,dk,{});s.ell(21,53+y+h2,5.4,5,dk,{});claws(s,20,49+y+h2,3.2,3,4,cr,2.8);
  if(bad){for(let i=0;i<3;i++){const a=t*TAU+i*2.1;s.ell(20+Math.cos(a)*8,40+y+Math.sin(a)*3-i,2.4,2.6,'#f0c040',{});s.dot(20+Math.cos(a)*8,40+y+Math.sin(a)*3-i,'#8a5a20');}}
}},
{id:'thien',n:'Quạ thần mũi dài',lv:52,el:'Bão',drop:'Lông quạ thần',job:'Quạt mát, đưa thư',draw(s,t,bad){
  const b=Math.sin(t*TAU),y=b*1.4,r='#c83c38',wg='#3a3a58';
  /* cánh */
  for(const [d,k] of [[1,-.12],[-1,0]]){const f=b*3*d*0+b*3,cx=62+d*10;const L=[[34,-30],[38,-16],[37,-2],[32,12],[25,24]];L.reverse().forEach(([a,q],i)=>{const g=s.blob([[cx,46+y],[cx+d*a*.5,44+q*.5-4+y-f*.5],[cx+d*a*1.12,54+q*1.15+y-f,1],[cx+d*a*.7,58+q*.8+y-f*.6],[cx,56+y]],wg,{bev:5,b:k+i*.02});s.fold(cx+d*6,50+y+q*.2,cx+d*a,54+q+y-f,-1,g);});s.blob([[cx-d*4,40+y],[cx+d*10,30+y-f*.5],[cx+d*24,24+y-f],[cx+d*26,34+y-f],[cx+d*12,48+y],[cx,54+y]],'#4e5078',{bev:6,b:k});}
  /* guốc một răng, quần */
  for(const [x,k] of [[70,-.3],[52,0]]){s.cap(x,82,x-1,93,3.4,2.8,r,{b:k});s.ell(x-3,96,6,2.8,'#efe8dc',{b:k});s.poly([[x-10,98],[x+4,98],[x+4,100],[x-10,100]],'#8a5a3a',{bev:2,b:k});s.poly([[x-5,100],[x-1,100],[x-1,104],[x-5,104]],'#6a4028',{bev:2,b:k});const g=s.poly([[x-6,66+y],[x+7,66+y],[x+9,84],[x+3,89],[x-5,89],[x-9,83]],'#5a6a62',{bev:6,b:k});s.fold(x-1,68+y,x-3,87,-1,g);s.fold(x+3,68+y,x+4,86,-1,g);}
  s.cap(74,46+y,84,58+y,6,5,'#e4dcc8',{b:-.3});s.ell(86,62+y,4.6,4.4,r,{b:-.3});
  const g=s.blob([[44,40+y],[54,35+y],[70,35+y],[79,42+y],[76,58+y],[75,72+y],[60,75+y],[47,72+y],[46,58+y]],'#e4dcc8',{bev:9});
  s.poly([[45,40+y],[52,36+y],[58,52+y],[56,74+y],[46,72+y]],'#46644e',{bev:5});s.poly([[70,36+y],[78,42+y],[76,72+y],[68,74+y],[64,52+y]],'#46644e',{bev:5,b:-.2});
  s.poly([[45,63+y],[77,62+y],[77,69+y],[46,70+y]],'#7a4a30',{bev:3});s.ell(60,66+y,3.4,3,'#e0ac48',{});for(const [a,q] of [[53,46],[55,55],[69,46],[68,55]])s.ell(a,q+y,2.8,2.8,'#e8923a',{});
  /* đầu */
  const hx=56,hy=26+y;const hr=s.blob([[hx-10,hy-10],[hx+2,hy-17],[hx+15,hy-11],[hx+20,hy+2],[hx+25,hy+13,1],[hx+18,hy+12],[hx+17,hy+20,1],[hx+8,hy+14],[hx,hy]],'#e2e0ea',{bev:7});s.fold(hx+10,hy-8,hx+20,hy+10,-1,hr,1);s.fold(hx+6,hy-4,hx+14,hy+14,-1,hr,1);
  s.blob([[hx-14,hy-2],[hx-10,hy-11],[hx,hy-14],[hx+10,hy-10],[hx+13,hy],[hx+10,hy+10],[hx,hy+14],[hx-10,hy+10]],r,{bev:8});
  s.blob([[hx-11,hy-8],[hx-4,hy-15],[hx+6,hy-16],[hx+14,hy-8],[hx+15,hy+4,1],[hx+9,hy-4],[hx+2,hy-9]],'#e2e0ea',{bev:5});
  eye(s,hx-12,hy-4,{w:8,h:5,sl:1,bad});eye(s,hx+2,hy-4,{w:9,h:5,sl:-1,bad});
  if(bad){s.poly([[hx-15,hy-9],[hx-3,hy-4],[hx-3,hy-1],[hx-16,hy-5]],'#f2f0f6',{bev:2});s.poly([[hx+14,hy-9],[hx+1,hy-4],[hx+1,hy-1],[hx+15,hy-4]],'#f2f0f6',{bev:2});}
  /* râu và mũi dài */
  const bd=s.blob([[hx-11,hy+6],[hx-4,hy+7],[hx+4,hy+7],[hx+12,hy+4],[hx+11,hy+16],[hx+4,hy+22],[hx-3+b,hy+32,1],[hx-8,hy+22],[hx-13,hy+15,1]],'#f2f0f6',{bev:6});for(const q of [-6,-1,4])s.fold(hx+q,hy+10,hx-3+q*.4+b,hy+26,-1,bd,.6);s.map(hx-5,hy+10,bad?['mmmmmm','.mmmm.']:['.mmm.','m...m'],{m:'#5a1626'});
  const ln=bad?0:9;const ns=s.cap(hx-2,hy+5,hx-26+ln,hy+3+ln*.7,3.6,2.4,r,{});s.fold(hx-6,hy+3,hx-24+ln,hy+2+ln*.7,1,ns);
  s.poly([[hx-6,hy-15],[hx+4,hy-16],[hx+2,hy-23],[hx-5,hy-22]],'#2e2a3c',{bev:3});
  /* tay cầm quạt lông */
  const q=bad?b*3:8;s.cap(46,46+y,34,54+y,6,5,'#e4dcc8',{});s.cap(34,54+y,28,48+y+q*.4,4.4,3.8,r,{});for(let i=0;i<5;i++){const a=-2.5+i*.42;const X=25+Math.cos(a)*20,Y=44+y+q*.5+Math.sin(a)*20;const fg=s.blob([[25,46+y+q*.5],[25+Math.cos(a-.2)*13,46+y+q*.5+Math.sin(a-.2)*13],[X,Y,1],[25+Math.cos(a+.2)*13,46+y+q*.5+Math.sin(a+.2)*13]],i%2?'#5a8a5a':'#74a868',{bev:3});s.fold(25,46+y+q*.5,X,Y,-1,fg);}s.ell(26,47+y+q*.5,4.6,4.4,r,{});
}},
{id:'xuong',n:'Đại cốt vương',lv:100,boss:1,el:'Trùm núi',drop:'Xương ngàn năm',job:'Làm giàn trồng bầu bí',W:200,H:176,draw(s,t,bad){
  const b=Math.sin(t*TAU),y=b*2,c='#dccfb4',d='#a89a92',hx=92,hy=54+y;
  /* sống lưng, sườn */
  for(let i=0;i<8;i++)s.ell(112+Math.sin(i*.5)*3,92+i*11+y*.6,8,6,d,{b:-.2});
  for(const k of [-1,1])for(let i=0;i<5;i++){const Y=104+i*13+y*.6,W=46-i*4,P=[];for(let u=0;u<=9;u++){const a=u/9*2.5;P.push([112+k*W*Math.sin(a),Y+7-14*Math.cos(a)]);}for(let j=0;j<9;j++)s.cap(...P[j],...P[j+1],3.8-j*.13,3.7-j*.13,c,{b:k>0?-.28:-.08,g:9e6+i*2+(k>0)});}
  s.cap(112,94+y,62,96+y,5,6,c,{});s.cap(112,94+y,164,96+y,5,6,c,{b:-.25});
  /* tay xa */
  const bone=(a,e,r,k)=>{s.cap(...a,...e,r,r*.8,c,{b:k});s.ell(a[0],a[1],r*1.5,r*1.4,c,{b:k});s.ell(e[0],e[1],r*1.35,r*1.3,c,{b:k});};
  const hand=(x,Y,k,m)=>{s.ell(x,Y,10,8,c,{b:k});for(let i=0;i<4;i++){const a=(i-1.5)*.32+m*.2,p=[x+(i-1.5)*5.4,Y+5],q=[p[0]+Math.sin(a)*11,p[1]+10-Math.abs(i-1.5)],z=[q[0]+Math.sin(a*.6)*8,q[1]+9];s.cap(...p,...q,2.8,2.3,c,{b:k});s.cap(...q,...z,2.6,1.2,c,{b:k});s.ell(q[0],q[1],2.9,2.7,c,{b:k});}const p=[x+m*10,Y],q=[x+m*18,Y+7];s.cap(...p,...q,2.8,2.4,c,{b:k});s.cap(...q,q[0]+m*1,q[1]+9,2.5,1.2,c,{b:k});};
  bone([164,97+y],[180,126],5,-.3);bone([180,126],[172,146],4.4,-.3);hand(170,152,-.25,-1);
  /* sọ */
  s.cap(100,84+y,110,94+y,8,8,d,{b:-.3});
  const jw=hy+31+(bad?Math.max(0,b)*4:0);s.blob([[hx-34,jw-6],[hx-28,jw+10],[hx-10,jw+15],[hx+12,jw+13],[hx+28,jw-2],[hx+30,jw-18],[hx+18,jw-8],[hx-30,jw-5]],c,{bev:7,b:-.12});
  for(let i=0;i<9;i++)s.poly([[hx-31+i*5.4,jw],[hx-26.4+i*5.4,jw],[hx-26.8+i*5.4,jw-8],[hx-30.6+i*5.4,jw-8]],'#efe2c4',{bev:2.4,b:-.05});
  const sk=s.blob([[hx-41,hy-2],[hx-38,hy-24],[hx-22,hy-40],[hx+2,hy-46],[hx+26,hy-38],[hx+42,hy-18],[hx+42,hy+4],[hx+34,hy+16],[hx+26,hy+21],[hx+10,hy+24],[hx-12,hy+26],[hx-32,hy+24],[hx-37,hy+12]],c,{bev:19});
  /* vết nứt */
  const cr=a=>{for(let i=0;i<a.length-1;i++){s.fold(...a[i],...a[i+1],-3,sk);s.fold(a[i][0]+1,a[i][1],a[i+1][0]+1,a[i+1][1],1,sk);}};cr([[hx+8,hy-45],[hx+4,hy-35],[hx+11,hy-29],[hx+7,hy-19]]);cr([[hx+11,hy-29],[hx+20,hy-25]]);cr([[hx+40,hy-12],[hx+31,hy-9],[hx+27,hy-1]]);cr([[hx-34,hy-26],[hx-26,hy-24]]);
  /* hốc mắt */
  for(const [x,r,q] of [[hx-21,11.5,0],[hx+12,13,-.1]]){s.ell(x,hy-2,r,r*.94,'#2a1626',{b:-.5});if(bad){const p=1+b*.12;s.ell(x-2,hy-1,5.6*p,5.6*p,PX.flat('#2f7fd0'),{line:0});s.ell(x-2,hy-1,3.8*p,3.8*p,PX.flat('#6fd0ff'),{line:0});s.ell(x-3,hy-2,1.8,1.8,PX.flat('#f2fdff'),{line:0});}else if(PANIC){s.ell(x-1,hy-2,3,3,PX.flat('#c8f0ff'),{line:0});}else{for(let j=0;j<18;j++){s.dot(x-2,hy+3+j,'#7fd0ff');s.dot(x-1,hy+3+j,'#c8f0ff');s.dot(x,hy+3+j,'#7fd0ff');}s.line(x-6,hy-1,x+4,hy-1,'#7fd0ff');}}
  if(bad){s.poly([[hx-36,hy-17],[hx-12,hy-9],[hx-11,hy-4],[hx-35,hy-10]],c,{bev:4});s.poly([[hx+30,hy-20],[hx+2,hy-10],[hx+1,hy-5],[hx+31,hy-12]],c,{bev:4});}
  if(bad)for(const [x,q] of [[hx-31,0],[hx+27,.4]])flame(s,x,hy-12,17,t+q,['#2f7fd0','#5cb8f4','#c8f0ff'],.3);
  s.poly([[hx-9,hy+4],[hx-13,hy+14],[hx-8,hy+12],[hx-5,hy+15],[hx-1,hy+14]],'#2a1626',{bev:3,b:-.5});
  for(let i=0;i<10;i++)s.poly([[hx-33+i*5.6,hy+21-i*.25],[hx-28+i*5.6,hy+21-i*.25],[hx-28.6+i*5.6,hy+31-i*.4],[hx-32.4+i*5.6,hy+31-i*.4]],'#f4e8cc',{bev:2.4});
  s.fold(hx+34,hy+4,hx+22,hy+18,-1,sk,2);
  /* tay gần chống đất */
  bone([60,98+y],[36,122],5.6,0);bone([36,122],[30,144],5,0);hand(28,151,0,1);
}}
];
/* bậc: đổi màu, thêm ma trơi rồi thêm vương miện sừng */
const TIER={1:null,4:{h:150,s:.95,l:.92},7:{h:262,s:1,l:.8},10:{h:335,s:1.25,l:.62}};
const CROWN={den:[60,30],dudu:[60,24],meo:[34,46],quy:[52,16],kappa:[47,18],tuyet:[56,18],nhen:[38,50],chon:[52,22],thien:[57,12],xuong:[94,14]};
/* mood: 1 hung hăng, 2 hoảng loạn, 0 đã ngoan, 3 ngủ gật */
function drawYokai(k,f=0,mood=1,tier=1){const bad=mood===1?1:0;PANIC=mood===2?1:0;NGU=mood===3?1:0;PX.setTint(TIER[tier]);const d=typeof k==='string'?YOKAI.find(q=>q.id===k):k,s=new PX.Spr(d.W||YK.W,d.H||YK.H);d.draw(s,f/8,bad);
  if(tier>=7)for(const [x,y,h] of [[14,84,17],[104,70,20],[24,46,13]])flame(s,x,y+Math.sin(f/8*TAU+x)*2,h,f/8+x*.1,tier>9?['#8a1626','#e8432e','#ffd27a']:undefined);
  if(tier>=10){const [x,y]=CROWN[d.id]||d.cr;for(const [a,l,h] of [[-15,-9,20],[-5,-2,15],[5,2,15],[15,9,20]])s.blob([[x+a-3.4,y+5],[x+a-2+l*.2,y-h*.5],[x+a+l,y-h,1],[x+a+2.6+l*.2,y-h*.45],[x+a+3.4,y+5]],PX.ramp('#e0ac48'),{bev:3});}
  NGU=0;PX.setTint(null);
  if(PANIC){PANIC=0;const [x,y]=CROWN[d.id]||d.cr;for(const [a,b,q] of [[-22,14,0],[24,10,.5],[-16,2,.8]]){const Y=y+b+((f/8+q)%1)*10;s.poly([[x+a,Y-5],[x+a+3,Y+1],[x+a,Y+4],[x+a-3,Y+1]],'#9fdcff',{bev:2,min:3});}return s;}
  if(!bad){const T={den:[74,28],dudu:[72,24],meo:[44,42],quy:[56,6],kappa:[58,14],tuyet:[47,11],nhen:[46,44],chon:[42,14],thien:[62,8],xuong:[112,12]}[d.id]||d.bu;beaten(s,T[0],T[1],d.boss?2:1);}
  return s;}
