/* Rocket: ống phóng, quả đạn, vụ nổ, và cung trăng nơi mấy đứa ngủ gật hạ cánh */
LOOK.weapon.push('Rocket dán bùa');
/* q(u,v): u dọc nòng, v lên trên */
function bazooka(s,q,c){
  s.poly([q(-19,3),q(-24,-1),q(-24,12),q(-19,9)],'#3f5a48',{bev:3,b:-.2});
  const t=s.cap(...q(-19,6),...q(17,6),4.6,4.6,'#5c8060',{});for(const u of [-13,-4,6,13])s.cap(...q(u,1.8),...q(u,10),1,1,c.g,{});
  s.stroke(...q(-17,8.4),...q(15,8.4),(x,y)=>s.tone(x,y,1,t));
  s.cap(...q(0,1),...q(-1,-4),1.5,1.4,c.l,{});s.cap(...q(9,1),...q(8.6,-3),1.4,1.3,c.l,{});
  s.poly([q(-1,10),q(5,10),q(5,13),q(-1,13)],c.k,{bev:2});s.dot(...q(4,11.6),'#ff5a4a');
  s.blob([q(17,1.4),q(23,1.8),q(30,6).concat(1),q(23,10.4),q(17,10.8)],'#d83a34',{bev:4});const z=q(-9,9);talisman(s,z[0],z[1],0,7);
}
/* quả rocket mặt cá mập, mũi quay sang phải */
function drawRocket(){const s=new PX.Spr(52,30);
  s.poly([[13,9],[5,1],[2,2],[5,13]],'#e0ac48',{bev:3});s.poly([[13,21],[5,29],[2,28],[5,17]],'#e0ac48',{bev:3,b:-.25});
  s.poly([[3,11],[9,10],[9,20],[3,19]],'#4a4458',{bev:2});const b=s.blob([[8,8,1],[24,6.4],[38,8],[38,22],[24,23.6],[8,22,1]],'#ece4d4',{bev:7});
  s.blob([[36,7.6],[43,9.6],[50,15,1],[43,20.4],[36,22.4]],'#d83a34',{bev:6});s.cap(12,8,12,22,1.3,1.3,'#d83a34',{});
  s.poly([[4,14],[13,13.4],[14,15],[13,16.6],[4,16]],'#e0ac48',{bev:2});
  s.ell(32,12,3,2.6,'#fffdf4',{});s.dot(33,12,'#2a1020');s.dot(33,11,'#2a1020');s.line(28,8,34,10,'#4a2030');
  s.poly([[24,17],[36,16],[35,20],[26,20.6]],'#6a1424',{bev:2});for(const x of [26,29,32])s.poly([[x-1.4,16.6],[x+1.6,16.4],[x,19.4]],'#fff',{bev:1,min:4,line:0});
  s.poly([[16,9],[22,9],[22,20],[16,20]],'#f4d85a',{bev:2,b:.1});for(const y of [11,13,15,17])s.line(17,y,20,y+(y%4?0:1),'#c4343c');return s;}
/* lửa đuôi, 3 khung */
function drawFlame(f){const s=new PX.Spr(34,20),L=[24,30,20][f];for(const [k,h,c] of [[1,7,'#d8431e'],[.7,5,'#f59a2c'],[.42,3,'#ffe690']])s.blob([[33,10-h],[33-L*k*.55,10-h*.8],[33-L*k,10+(f-1),1],[33-L*k*.55,10+h*.8],[33,10+h]],PX.flat(c),{line:0});return s;}
/* vụ nổ: loé, cầu lửa, rồi khói tan */
function drawBoom(){const r=rnd(41),B=Array.from({length:11},(_,i)=>({a:i/11*6.28+r()*.4,d:.55+r()*.5,q:.7+r()*.6}));
  return [0,1,2,3,4,5].map(f=>{const s=new PX.Spr(140,140),X=70,Y=70;
    if(f===0){const p=[];for(let i=0;i<20;i++){const a=i/20*6.28,q=i%2?22:44;p.push([X+Math.cos(a)*q,Y+Math.sin(a)*q,1]);}s.poly(p,PX.flat('#ffc94a'),{line:0});s.ell(X,Y,20,20,PX.flat('#fffbe6'),{line:0});return s.canvas();}
    const R=[0,28,40,48,54,58][f],z=[0,17,18,15,11,6][f],cols=f<3?['#7a2a24','#e8582a','#ffb83c','#fff2b8']:f===3?['#5a4454','#a8482e','#f08a34']:['#6a5a70','#93829a'];
    cols.forEach((c,k)=>{for(const b of B){const d=R*b.d*(1-k*.2),q=z*b.q*(1-k*.24);if(q>1.5)s.ell(X+Math.cos(b.a)*d,Y+Math.sin(b.a)*d-f*2,q,q,c,{b:.15});}if(f<4&&k)s.ell(X,Y-f,R*(1-k*.22)*.72,R*(1-k*.22)*.72,c,{b:.2,line:f<3?0:1});});
    for(const b of B)if(f>1){const d=R*1.18*b.d+12;s.ell(X+Math.cos(b.a+.3)*d,Y+Math.sin(b.a+.3)*d,1.8,1.8,PX.flat(f<4?'#ffc94a':'#a8482e'),{line:0});}return s.canvas();});}
/* ---- cung trăng ---- */
function drawCayDa(){const s=new PX.Spr(150,150),k='#7a5a4c',r=rnd(9);
  for(const [x,e] of [[60,38],[92,112],[70,58],[84,94]])s.cap(75,118,x+(e-x)*.5,146,8,3.4,k,{b:x>75?-.2:0});
  const t=s.blob([[62,146],[65,110],[58,76],[70,70],[76,82],[86,66],[96,74],[88,106],[92,146]],k,{bev:12});for(const [a,b,c,d] of [[68,142,70,84],[75,144,76,92],[83,142,83,82]])s.fold(a,b,c,d,-1,t,2);s.ell(75,112,4,6,'#3a2430',{});
  const lv='#5f9a6c',C=[[36,58,26,18,-.2],[114,56,27,19,-.25],[75,62,32,18,-.25],[52,38,28,20,0],[100,36,28,20,-.1],[76,24,30,19,.1]];
  for(const [x,y,a,b,q] of C){const p=[];for(let i=0;i<14;i++){const w=i/14*6.28,z=i%2?1:.86;p.push([x+Math.cos(w)*a*z,y+Math.sin(w)*b*z]);}const g=s.blob(p,lv,{bev:13,b:q});for(let i=0;i<46;i++){const X=x+(r()-.5)*a*1.8,Y=y+(r()-.5)*b*1.8,d=Y<y?1:-1;s.tone(X,Y,d,g);s.tone(X+1,Y,d,g);s.tone(X+2,Y+1,d,g);}}
  for(const [x,y,l] of [[26,72,26],[42,74,34],[104,74,38],[118,72,24],[130,66,18]]){s.line(x,y,x,y+l,PX.ramp(k),2);s.line(x+1,y,x+1,y+l-3,PX.ramp(k),3);}return s;}
function drawCuoi(){const s=new PX.Spr(50,56),da='#e0a878',ao='#7a5240';
  s.cap(20,44,34,47,5,4,'#3a3448',{b:-.2});s.cap(34,47,39,52,3.4,2.6,da,{b:-.1});s.cap(18,46,31,51,5,4,'#4a4458',{});s.ell(34,52,4.6,2.6,da,{});
  const b=s.blob([[11,49],[12,34],[17,28],[26,29],[29,38],[27,49]],ao,{bev:7});s.fold(21,30,22,48,-1,b);for(const y of [34,39,44])s.dot(23,y,'#e0c890');
  s.cap(25,33,32,40,3.2,2.8,ao,{});s.cap(32,40,36,35,2.6,2.2,da,{});s.ell(36,33,2.8,2.6,da,{});
  const h=s.ell(22,18,9,9.4,da,{});s.blob([[12,20],[12,10],[19,6],[28,7],[32,13],[25,12],[17,14],[15,21]],'#2a2030',{bev:4});s.ell(20,6,3.6,3,'#2a2030',{});
  s.cap(13,12,31,11,1.7,1.7,'#e9e2d2',{});for(const x of [15,19,23,27])s.dot(x,11.4,'#4a4458');s.dot(25,18,'#2a1020');s.dot(25,19,'#2a1020');s.dot(29,18,'#2a1020');s.dot(29,19,'#2a1020');s.line(24,16,26,15,'#2a2030');s.line(28,15,30,16,'#2a2030');s.tone(28,21,-1,h);s.line(25,24,28,24,'#8a3a34');s.dot(23,22,'#f0a088');
  s.blob([[14,28],[22,31],[28,28],[27,33],[20,35],[14,33]],'#e9e2d2',{bev:3});for(let i=15;i<28;i+=3)s.dot(i,31+(i%2),'#4a4458');return s;}
function drawTho(up){const s=new PX.Spr(52,50),w='#f6f0f4',y=up?-6:4;
  s.ell(6,40,3.4,3.2,w,{});s.blob([[7,46],[7,34],[13,28],[21,30],[23,38],[22,46]],w,{bev:7});s.ell(18,46,6,2.6,w,{});
  s.blob([[13,14],[9,4],[12,0],[16,5],[17,14]],w,{bev:3,b:-.2});s.blob([[18,14],[18,3],[22,0],[24,6],[22,15]],w,{bev:3});s.line(20,4,20.4,12,'#f0a8b4');s.line(21,4,21.4,12,'#f0a8b4');
  s.ell(18,20,8,7.4,w,{});s.dot(21,19,'#c8324a');s.dot(21,20,'#c8324a');s.dot(25,22,'#e8808c');s.dot(18,23,'#f4b8c0');s.dot(17,23,'#f4b8c0');
  s.poly([[30,33],[48,33],[45,42],[47,48],[31,48],[33,42]],'#a8744a',{bev:5});s.ell(39,33,8.6,2.6,'#6a4430',{});s.ell(39,32.6,5.6,1.6,'#c8e0b0',{line:0});
  s.cap(38,14+y,39,29+y,1.4,1.4,'#c89a62',{});s.cap(38.8,24+y,39,29+y,3,3,'#c89a62',{});s.cap(19,33,36,20+y,2.4,2.2,w,{});return s;}
/* nền trời sao, trái đất bé xíu và mặt trăng cong dưới chân */
function buildTrang(W,H){const hz=Math.round(H*.6),R=Math.max(W*1.15,300),cx=W*.5,cy=hz+R,C=HX(['#0a0a20','#10112e','#181840','#232252','#332c64']),M=HX(['#fff8dc','#f7e2b4','#e6c494','#c89c84','#96708a','#5c4672']),r=rnd(23);
  const cr=Array.from({length:Math.round(W/20)+6},()=>{const y=hz+14+Math.pow(r(),.8)*(H-hz),k=.35+(y-hz)/(H-hz)*1.1;return[r()*W,y,(8+r()*15)*k];});
  const c=paint(W,H,(x,y)=>{const d=R-Math.hypot(x-cx,y-cy);if(d<0){let k=Math.max(0,4-(-d)/(H*.13));const i=Math.floor(k);return C[k-i>bay(x,y)&&i<4?i+1:i];}
    if(d<1.3)return M[0];let k=d/(H-hz)*3.1+(x/W-.5)*.9+Math.sin(x*.05+y*.11)*.18;for(const [a,b,q] of cr){const e=Math.hypot((x-a)/q,(y-b)/(q*.36));if(e<1){k+=y<b-q*.1?1.7:.7;break;}if(e<1.22){k+=y>b?-.9:.3;break;}}
    k=Math.max(0,Math.min(5,k));const i=Math.floor(k);return M[k-i>bay(x,y)&&i<5?i+1:i];}),g=c.getContext('2d');
  for(let i=0;i<W*H/900;i++){const x=r()*W|0,y=r()*hz*.95|0,q=r();g.fillStyle=q>.7?'#fff8dc':q>.35?'#a8a0d8':'#5c5894';g.fillRect(x,y,1,1);if(q>.94){g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5);}}
  const E=new PX.Spr(44,44),e=E.ell(22,22,19,19,'#3f86c8',{});for(const p of [[[9,14],[16,8],[23,11],[20,18],[14,22],[11,20]],[[24,20],[33,17],[37,24],[30,33],[25,28]],[[14,28],[20,27],[21,34],[16,36]]])E.blob(p,'#5fae62',{bev:4,clip:e.g||e,line:0});E.cap(8,24,19,25,1.3,1.3,'#f4f8ff',{line:0});E.cap(24,13,34,14,1.3,1.3,'#f4f8ff',{line:0});g.drawImage(E.canvas(),Math.round(W*.1),Math.round(H*.1));
  return{c,day:x=>Math.round(cy-Math.sqrt(R*R-(x-cx)*(x-cx)))};}
GEAR.push({n:'Ống phóng rocket',w:4,lv:[{xu:1},{dudu:2,kappa:1,xu:60},{nien:1,dokkae:1,xu:110},{dracu:1,tikba:2,xu:170},{rong:1,bi:2,xu:240}],d:'Nổ banh xác, tốn đạn. Ở nhà bắn thả ga.'});
