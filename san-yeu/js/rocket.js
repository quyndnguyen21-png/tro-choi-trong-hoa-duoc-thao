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
GEAR.push({n:'Ống phóng rocket',w:4,lv:[{xu:1},{dudu:2,kappa:1,xu:60},{nien:1,dokkae:1,xu:110},{dracu:1,tikba:2,xu:170},{rong:1,bi:2,xu:240}],d:'Nổ banh xác, tốn đạn. Ở nhà bắn thả ga.'});
