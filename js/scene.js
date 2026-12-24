/* Hai cảnh: bếp nhìn ra cửa sổ, và sân vườn. Lớp nền vẽ sẵn, mỗi khung hình chỉ ghép ảnh. */
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const SKY=[ // giờ, đỉnh, giữa, chân trời, sắc phủ, đèn, sao
 [0,'#0a0e2c','#1a2056','#3a3a7c','#5b66ad',1,1],[4.4,'#0d1234','#262a66','#554a88','#6168ac',1,1],[5.4,'#2c2f70','#9a5a90','#f49a74','#b79ab8',.6,.25],
 [6.8,'#6aaee0','#aedcee','#fde6c0','#ffeede',.12,0],[11,'#4c9ade','#8accf0','#d4f0ee','#ffffff',0,0],[16,'#5a9edc','#9cd0ec','#f6ecc8','#fff6e2',0,0],
 [17.6,'#5a60b0','#ee9070','#ffd08c','#ffd2ac',.35,0],[18.8,'#272868','#80488c','#ee8068','#b48aa8',.8,.4],[19.8,'#101440','#2c2c6a','#64508e','#6c6cae',1,1],[24,'#0a0e2c','#1a2056','#3a3a7c','#5b66ad',1,1]];
function skyAt(h){h=(h%24+24)%24;let i=0;while(SKY[i+1][0]<h)i++;const a=SKY[i],b=SKY[i+1],t=(h-a[0])/(b[0]-a[0]);return{h,top:mix(a[1],b[1],t),mid:mix(a[2],b[2],t),bot:mix(a[3],b[3],t),amb:mix(a[4],b[4],t),lamp:a[5]+(b[5]-a[5])*t,star:a[6]+(b[6]-a[6])*t};}
const cel=(()=>{ // bầu trời sao quay quanh một cực
  const r=rng(77),st=[];for(let i=0;i<1000;i++)st.push({r:20+Math.sqrt(r())*560,a:r()*6.283,b:r(),p:r()*6.283,c:['#ffffff','#cfe0ff','#ffe6c0','#ffd0d8'][r()*r()*4|0]});
  const con=[['Bắc Đẩu',150,.5,[[0,0],[14,-5],[25,-3],[36,2],[40,14],[58,13],[60,-1]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],
   ['Tiên Hậu',165,2.6,[[0,0],[10,12],[20,3],[31,14],[41,2]],[[0,1],[1,2],[2,3],[3,4]]],
   ['Lạp Hộ',240,3.7,[[0,0],[22,3],[8,18],[12,17],[16,16],[2,34],[25,32]],[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]]],
   ['Thiên Nga',200,5.3,[[0,0],[12,8],[24,16],[36,25],[20,-2],[4,20]],[[0,1],[1,2],[2,3],[4,1],[1,5]]],
   ['Bọ Cạp',290,1.6,[[0,0],[3,9],[0,18],[12,12],[20,20],[24,32],[34,38],[43,33]],[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7]]]];
  return{st,con};})();
const moonPhase=()=>((Date.now()/864e5-10962.76)/29.530588)%1; // trăng thật ngoài đời
function makeMoon(){const c=mk(23,23),g=ctxOf(c),f=moonPhase();for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++){if(x*x+y*y>103)continue;const w=Math.sqrt(103-y*y),k=Math.cos(f*6.283)*w,lit=f<.5?x>k:x<-k;
  R(g,x+11,y+11,1,1,lit?((x+4)**2+(y+2)**2<9||(x-3)**2+(y-4)**2<6||(x-4)**2+(y+5)**2<3?'#e6d6a4':x-y>9?'#ecdcae':'#fff6d2'):'#2c3068');}return c;}
const moonC=makeMoon();
const clouds=[0,1,2,3].map(k=>{const c=mk(90,30),g=ctxOf(c),r=rng(k+5);for(const [col,dy] of [['#d8d0e8',3],['#fff8ee',0]]){const q=rng(k+5);for(let i=0;i<9;i++)disc(g,14+i*7,20+dy-Math.sin(i/8*3.14)*8*q(),5+q()*3,col);R(g,10,24,70,6,'#0000');}g.clearRect(0,24,90,6);return c;});

let W=0,H=0,L=null,portrait=false;
const layers={};
function layout(w,h,topV,navV){
  W=w;H=h;portrait=h>w*1.1;
  const tableH=Math.round(portrait?h*.155:h*.17), tableY=h-navV-tableH, sill=portrait?tableY-Math.round(h*.12):tableY-Math.max(16,Math.round(h*.07));
  const ww=portrait?w-22:Math.min(w-150,Math.max(286,Math.round(w*.6))), wx=Math.round((w-ww)/2), wy=portrait?Math.max(topV+24,Math.round(h*.13)):Math.max(topV-4,18);
  const sp=Math.min(portrait?48:54,(portrait?w-10:ww)/6);
  const L={topV,navV,tableY,tableH,sill,win:{x:wx,y:wy,w:ww,h:sill-wy},rope:wy+(portrait?18:14),pots:[],hooks:[],beds:[],yard:[]};
  for(let i=0;i<6;i++)L.pots.push({x:Math.round(w/2+(i-2.5)*sp),y:sill+4});
  for(let i=0;i<5;i++)L.hooks.push({x:Math.round(w/2+(i-2)*(ww-50)/4.6),y:L.rope});
  // sân vườn
  const cols=portrait?3:6, rows=12/cols, gy0=Math.round(h*(portrait?.43:.5)), gy1=h-navV-10, rh=(gy1-gy0)/rows, cw=(w-12)/cols;
  for(let i=0;i<12;i++){const c=i%cols,r=i/cols|0;L.beds.push({x:Math.round(6+cw*(c+.5)),y:Math.round(gy0+rh*(r+1)-6),w:Math.min(cw-6,74)});}
  L.hz=Math.round(h*(portrait?.3:.36));L.line=Math.max(topV+16,Math.round(L.hz*(portrait?.42:.38)));L.gy0=gy0;
  for(let i=0;i<8;i++)L.yard.push(portrait?{x:Math.round(w/2+(i%4-1.5)*(w-60)/3.4),y:L.line+(i>3?50:0)}:{x:Math.round(w/2+(i-3.5)*(w-120)/7.4),y:L.line});
  // đồ vật bấm được trên bàn
  const ty=tableY+Math.round(tableH*.46);
  L.obj={book:{x:Math.round(w*(portrait?.17:.2)),y:ty},craft:{x:Math.round(w*(portrait?.44:.4)),y:ty},cat:{x:Math.round(w*(portrait?.68:.61)),y:ty},gacha:{x:Math.round(w*(portrait?.88:.8)),y:ty},doll:{x:Math.round(w*(portrait?.3:.505)),y:ty+(portrait?22:2)},potion:{x:Math.round(w*(portrait?.56:.71)),y:ty+(portrait?22:0)}};
  return L;
}
/* ---- gỗ, gạch ---- */
function wood(g,x,y,w,h,c,rnd,vert){
  R(g,x,y,w,h,c);const n=w*h/46;for(let i=0;i<n;i++){const l=4+rnd()*(vert?h:w)*.22,a=x+rnd()*w,b=y+rnd()*h,col=sh(c,rnd()<.55?-.1-rnd()*.14:.05+rnd()*.12);vert?R(g,a,b,1,Math.min(l,y+h-b),col):R(g,a,b,Math.min(l,x+w-a),1,col);}
  if(rnd()<.6){const a=x+4+rnd()*(w-8),b=y+4+rnd()*(h-8);if(w>10&&h>6){R(g,a-1,b-1,vert?3:5,vert?5:3,sh(c,-.3));R(g,a,b,vert?1:3,vert?3:1,sh(c,-.12));}}
  R(g,x,y,w,1,sh(c,.22));R(g,x,y,1,h,sh(c,.12));R(g,x,y+h-1,w,1,sh(c,-.35));R(g,x+w-1,y,1,h,sh(c,-.3));
}
function jar(g,x,y,w,h,c,lid,rnd){R(g,x,y-h,w,h,'#c9d8cc');R(g,x+1,y-h*.72,w-2,h*.72-1,c);for(let i=0;i<w*h/9;i++)R(g,x+1+rnd()*(w-3),y-h*.7+rnd()*(h*.62),1,1,sh(c,rnd()<.5?.3:-.3));R(g,x+1,y-h+2,1,h-4,'#fff');R(g,x+w-2,y-h+2,1,h-3,'#8aa59c');R(g,x-1,y-h-3,w+2,3,lid);R(g,x-1,y-h-3,w+2,1,sh(lid,.4));R(g,x+2,y-h*.5,w-4,h*.28,'#f6ead0');}
function pan(g,x,y,r,c){R(g,x-1,y,2,r+5,sh(c,-.35));R(g,x-1,y,1,r+5,sh(c,.2));disc(g,x,y+r*2+3,r,sh(c,-.4));disc(g,x-.7,y+r*2+2.4,r-1,c);disc(g,x,y+r*2+3,r-3,sh(c,-.16));ln(g,x-r*.5,y+r*2-r*.4+2,x+r*.1,y+r*2-r*.7+3,sh(c,.6));}
function pot(g,x,y){ // chậu đất nung, y = đáy
  const c='#c9683f';R(g,x-15,y-24,30,7,c);R(g,x-15,y-24,30,1,sh(c,.45));R(g,x-15,y-18,30,1,sh(c,-.35));for(let j=0;j<17;j++){const w=26-j*.45;R(g,x-w/2,y-17+j,w,1,sh(c,-.06-j*.008));R(g,x-w/2,y-17+j,3,1,sh(c,.2));R(g,x+w/2-5,y-17+j,5,1,sh(c,-.3));}
  R(g,x-15,y-23,4,5,sh(c,.25));R(g,x+10,y-23,5,5,sh(c,-.22));for(let k=-8;k<=8;k+=4){R(g,x+k,y-11,2,1,'#f0c9a0');R(g,x+k+1,y-10,2,1,'#f0c9a0');}R(g,x-12,y-1,24,2,'#6d2f22');
}
/* ---- phong cảnh ngoài vườn: cùng kiểu với bếp, mảng màu phẳng, viền gọn (nền trong suốt phía trên) ---- */
const el=(g,x,y,rx,ry,c)=>{for(let j=-Math.floor(ry);j<=ry;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry+.01))));R(g,Math.round(x)-w,Math.round(y)+j,w*2+1,1,c);}};
/* tán lá xếp vảy: ba tông, sáng phía trên bên trái */
function puffs(g,list,c,k=1){for(const [x,y,r] of list)disc(g,x,y+1,r*k+1,sh(c,-.42));for(const [x,y,r] of list)disc(g,x,y,r*k,sh(c,-.17));for(const [x,y,r] of list)disc(g,x-r*.16*k,y-r*.2*k,r*.8*k,c);for(const [x,y,r] of list)if(r*k>4){disc(g,x-r*.32*k,y-r*.42*k,r*.38*k,sh(c,.42));}}
const tuft=(g,x,y,c)=>{R(g,x,y-2,1,3,c);R(g,x-2,y-1,1,2,c);R(g,x+2,y-1,1,2,c);R(g,x-1,y,3,1,sh(c,-.12));};
const daisy=(g,x,y,c,m='#ffd76a')=>{R(g,x,y+2,1,3,'#4b9150');R(g,x-1,y,3,1,c);R(g,x,y-1,1,3,c);R(g,x,y,1,1,m);};
function bush(g,x,y,k,c,fl){puffs(g,[[x-9*k,y-5*k,6],[x+9*k,y-5*k,6],[x,y-8*k,8],[x-4*k,y-3*k,6],[x+5*k,y-3*k,6]],c,k);if(fl)for(const [a,b] of [[-10,-7],[-3,-12],[6,-10],[11,-5],[-5,-4],[3,-5]]){const X=Math.round(x+a*k),Y=Math.round(y+b*k);R(g,X-1,Y-1,4,4,sh(fl,-.28));R(g,X-1,Y-1,3,3,fl);R(g,X-1,Y-1,1,1,'#ffffff');}}
function drawFar(g,w,h,hz,rnd,full){
  const ink='#5a4a62',m=Math.round(w*.63),fh=Math.round(hz*.46),hw=fh*1.5;
  // núi Phú Sĩ: hai mảng sáng tối, chóp tuyết răng cưa đều
  for(let j=0;j<=fh+4;j++){const t=j/fh,u=Math.round(hw*(.06+.94*Math.pow(t,1.35))),y=hz-fh+j;R(g,m-u,y,u*2,1,'#93a3dc');R(g,m+Math.round(u*.12),y,u*.88,1,'#7f8ecb');R(g,m-u,y,1,1,'#b9c4f0');}
  for(let i=-Math.round(hw*.4);i<=hw*.4;i++){const a=Math.abs(i),t0=Math.pow(Math.max(0,(a/hw-.06)/.94),1/1.35),y0=hz-fh+Math.round(t0*fh),y1=hz-fh+Math.round(fh*.27)+[0,2,4,5,4,2][(i+600)%6];if(y1>y0)R(g,m+i,y0,1,y1-y0,i<fh*.05?'#ffffff':'#dfe6fa');}
  // hai lớp đồi tròn, hàng tuyết tùng xếp vảy
  const hill=(c,a,b,f,k)=>{for(let x=0;x<w;x++){const y=Math.round(hz-hz*(a+Math.sin(x*f+k)*b));R(g,x,y,1,hz-y+6,c);R(g,x,y,1,1,sh(c,.3));}};hill('#8fc0c4',.13,.045,.026,1);hill('#74b29a',.075,.03,.04,4);
  for(let x=-4,i=0;x<w+6;x+=8,i++){const r=5+(i*5%4),y=hz-hz*.02-(i*7%5);disc(g,x,y,r+1,'#3f7a5c');disc(g,x,y,r,'#559a68');disc(g,x-1.5,y-1.8,r*.55,'#7cbc78');}
  // thảm cỏ bốn dải uốn lượn
  const G4=['#8fcb72','#9ad67a','#8ccb6c','#7fc063'];R(g,0,hz,w,h-hz,G4[0]);R(g,0,hz,w,1,'#5f9f58');for(let i=1;i<4;i++){const y=hz+(h-hz)*[0,.16,.44,.74][i];for(let x=0;x<w;x++){const q=Math.round(y+Math.sin(x*.045+i*2)*3);R(g,x,q,1,h-q,G4[i]);}}
  for(let y=hz+12,j=0;y<h;y+=17,j++)for(let x=(j%2)*15+6,i=0;x<w;x+=30,i++){const a=Math.round(x+rnd()*10-5),b=Math.round(y+rnd()*6);(i*3+j*5)%7===0?daisy(g,a,b,['#ffffff','#ffc2d4','#fff0a0','#cbb8f2'][(i+j)%4]):tuft(g,a,b,'#66ab54');}
  // cổng torii
  const tx=Math.round(w*.4),ty=hz+3,k=Math.max(.7,hz/110),bx=(x,y,a,b,c)=>{x=Math.round(x);y=Math.round(y);a=Math.max(2,Math.round(a));b=Math.max(2,Math.round(b));R(g,x-1,y-1,a+2,b+2,'#7c2a2c');R(g,x,y,a,b,c);R(g,x,y,a,1,sh(c,.4));};
  bx(tx-11*k,ty-24*k,3*k,26*k,'#e8604a');bx(tx+8*k,ty-24*k,3*k,26*k,'#d9523f');bx(tx-13*k,ty-18*k,26*k,2*k,'#e8604a');bx(tx-15*k,ty-25*k,30*k,2*k,'#e8604a');bx(tx-17*k,ty-29*k,34*k,3*k,'#5b4a62');
  // hàng rào tre buộc dây chàm
  const fy=hz+Math.max(6,Math.round(hz*.055)),gap=x=>Math.abs(x-tx)<18*k;for(const y of [fy-7,fy-1])for(let x=0;x<w;x++)if(!gap(x)){R(g,x,y,1,2,'#c9b45c');R(g,x,y,1,1,'#eadb8c');R(g,x,y+2,1,1,'#8a7a3e');}
  for(let x=3;x<w;x+=10){if(gap(x))continue;R(g,x-1,fy-12,5,17,'#7f7238');R(g,x,fy-11,3,15,'#dcc970');R(g,x,fy-11,1,15,'#f6ebac');R(g,x,fy-5,3,1,'#a8964a');R(g,x-1,fy-7,5,2,'#4a5f8f');}
  // lối đá tròn
  const pe=full?.98:.92;for(let i=0;i<10;i++){const t=i/10,y=hz+7+t*t*(h-hz)*pe,s=4+t*10,x=w*.4+Math.sin(i*1.1)*(5+t*12)+t*w*(full?.1:.12);el(g,x,y+1.6,s+1,s*.36+1,'#5f9455');el(g,x,y+1,s,s*.36,'#9aa3ae');el(g,x,y,s,s*.34,'#dfe3e2');el(g,x-s*.2,y-s*.08,s*.5,s*.13,'#f8faf6');}
  // bụi cẩm tú cầu và đỗ quyên
  const bk=Math.max(.75,Math.min(1.1,hz/130)),by=full?hz+18:hz+15;bush(g,w*.58,by,bk,'#5fa85a','#8fb0f4');if(w>280||!full)bush(g,w*.86,by+3,bk,'#6db35c','#ff9dbb');
  if(full)yardProps(g,w,h,hz,ink);
  // đèn đá
  const lx=Math.round(w*.72),ly=Math.round(hz+(h-hz)*(full?.09:.3));g.globalAlpha=.2;el(g,lx+1,ly,11,2.4,'#2f4a3a');g.globalAlpha=1;
  stamp(g,lx-9,ly-31,19,31,q=>{const a='#c2c8d0',b='#9aa2b0',c='#eceff2';R(q,3,28,13,3,b);R(q,3,28,13,1,c);R(q,7,18,5,10,a);R(q,7,18,2,10,c);R(q,4,16,11,2,b);R(q,4,16,11,1,c);R(q,5,9,9,7,a);R(q,7,10,5,5,'#ffe08a');R(q,9,10,1,5,b);R(q,2,6,15,3,a);R(q,0,7,19,2,b);R(q,2,5,15,1,c);R(q,5,3,9,2,a);R(q,8,0,3,3,c);},.7);
  L.lantern=L.lantern||{};L.lantern[full?'y':'w']={x:lx,y:ly-20};
  // anh đào tán xếp vảy
  const sx=w*(full?.08:.1),sy=hz+(full?16:18),q=hz/(full?120:105);for(let y=0;y<62*q;y++){const bw=Math.max(3,(8-y*.05/q)*q),X=sx+Math.sin(y*.06/q)*5*q-bw/2;R(g,X-1,sy-y,bw+2,1,'#5f3a38');R(g,X,sy-y,bw,1,'#9a6450');R(g,X,sy-y,Math.max(1,bw*.35),1,'#c98d6c');}
  ln(g,sx,sy-34*q,sx+22*q,sy-50*q,'#9a6450',Math.max(2,3*q));puffs(g,[[-34,-54,11],[-24,-64,12],[-20,-49,11],[-8,-74,13],[-4,-56,12],[10,-80,13],[14,-62,12],[26,-70,12],[34,-57,11],[24,-51,10],[44,-48,8]].map(([a,b,r])=>[sx+a*q,sy+b*q,r]),'#ffb3cb',q);
  for(let i=0;i<16;i++){const a=(i*53%80-38)*q,b=(-50-(i*37%30))*q;R(g,sx+a,sy+b,2,1,'#fff2f6');R(g,sx+a,sy+b+1,1,1,'#f27fa4');}
  for(let i=0;i<22;i++)R(g,sx-30*q+(i*41%84)*q,sy+3+(i*7%11),2,1,i%3?'#ffc9d9':'#fff0f4');
}
/* chòi dụng cụ, hồ cá, xô tưới */
function yardProps(g,w,h,hz){
  const top=L.gy0,room=top-hz,sw=portrait?50:78,x=Math.round(w-sw-(portrait?3:12)),y=Math.round(hz+Math.min(room*.5,26)),sh_=portrait?46:54;
  g.globalAlpha=.18;el(g,x+sw/2,y+1,sw*.56,3,'#2f4a3a');g.globalAlpha=1;
  stamp(g,x-6,y-sh_-14,sw+12,sh_+15,q=>{const W2=sw+12,t=14;R(q,6,t,sw,sh_,'#f8ecd3');for(const a of [6,sw+2])plank(q,a,t,4,sh_,'#c98d54',true);plank(q,6,t+sh_-12,sw,3,HONEY);for(let i=10;i<sw+2;i+=6){R(q,i,t+sh_-9,6,9,'#c98d54');R(q,i,t+sh_-9,1,9,'#efc084');}
    const dw=Math.round(sw*.46),dx=Math.round(W2/2-dw/2);R(q,dx-2,t+8,dw+4,sh_-8,'#8a5a48');R(q,dx,t+10,dw,sh_-10,'#5d4452');R(q,dx+2,t+sh_-14,7,9,'#e8816f');R(q,dx+2,t+sh_-14,7,2,'#ffb7a4');R(q,dx+dw-9,t+sh_-20,2,18,'#dda565');R(q,dx+dw-11,t+sh_-7,6,5,'#b9c4cc');
    const n=3,pw=dw/n;for(let i=0;i<n;i++){R(q,dx+i*pw,t+10,pw-1,13,'#4a6cae');R(q,dx+i*pw,t+10,pw-1,2,'#6d8fcc');}FL.star(q,Math.round(W2/2),t+17,'#fffaf0','#f6c95a',4);
    for(let j=0;j<16;j++){const a=Math.round(6-j*.38);R(q,a<0?0:a,j,W2-(a<0?0:a)*2,1,j%5===4?'#3c4f7c':j%5===0?'#8fa6d8':'#5f7ab4');for(let i=3+((j/5|0)%2)*4;i<W2-2;i+=8)R(q,i,j,1,1,'#3c4f7c');}R(q,4,0,W2-8,2,'#a9bce6');R(q,0,15,W2,2,'#3c4f7c');},.72);
  // hồ nhỏ có cá koi, đá kè quanh
  const px=Math.round(w*(portrait?.5:.3)),py=Math.round(hz+room*.62),rx=portrait?27:34,ry=portrait?7:8;if(room>26){for(let i=0;i<16;i++){const a=i/16*6.283,X=px+Math.cos(a)*(rx+2),Y=py+Math.sin(a)*(ry+1),r=3+(i*3%3);el(g,X,Y+1,r+1,r*.7+1,'#6b7886');el(g,X,Y,r,r*.7,'#c2c8d0');el(g,X-1,Y-1,r*.5,r*.3,'#eceff2');}el(g,px,py,rx,ry,'#4f9fc8');el(g,px,py+1,rx-2,ry-2,'#7cc6e4');for(const [a,b,l] of [[-12,-2,9],[6,3,8],[12,-3,6]])R(g,px+a,py+b,l,1,'#d3f0fa');
    for(const [a,b,c] of [[-8,2,'#ff8a5c'],[9,0,'#fffaf0']]){R(g,px+a,py+b,6,2,c);R(g,px+a+6,py+b-1,2,1,c);R(g,px+a+6,py+b+2,2,1,c);R(g,px+a+2,py+b,2,1,c==='#fffaf0'?'#ff6a4c':'#fff0e0');}for(const [a,b] of [[-19,-1],[18,3]]){el(g,px+a,py+b,4,1.7,'#4b9150');el(g,px+a-1,py+b-.6,2.4,.8,'#8fcf6a');}{const u=new Buf(14,14);HD.lot(u,7,7,4,'#ffb3cb','#f6c95a',{});g.drawImage(u.outline(.7).canvas(),px+11,py-7);}}
  // bình tưới và chậu đất
  const cx=Math.round(w*(portrait?.24:.52)),cy=Math.round(hz+room*.5);stamp(g,cx-9,cy-14,24,16,q=>{R(q,3,4,11,11,'#8fd0c2');R(q,3,4,3,11,'#c4ebe0');R(q,11,4,3,11,'#5fae9e');R(q,3,4,11,1,'#e4f8f0');ln(q,14,12,20,5,'#5fae9e',2);R(q,18,3,5,3,'#8fd0c2');R(q,5,0,7,1,'#5fae9e');R(q,4,1,1,3,'#5fae9e');R(q,12,1,1,3,'#5fae9e');});
}
/* ---- bếp Nhật: màu phẳng, viền gọn, vật nào cũng có đường nét riêng ---- */
const HONEY='#dda565';
function stamp(g,x,y,w,h,fn,k=.72){const c=mk(w+2,h+2),q=ctxOf(c,true);q.translate(1,1);fn(q);q.setTransform(1,0,0,1,0,0);outline(c,k);g.drawImage(c,Math.round(x)-1,Math.round(y)-1);}
/* gỗ phẳng: một nền, một sáng, một tối, vài vân dài */
function plank(g,x,y,w,h,c,vert){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);R(g,x,y,w,h,c);if(vert){R(g,x,y,1,h,sh(c,.42));R(g,x+w-2,y,2,h,sh(c,-.2));for(let j=y+9;j<y+h-14;j+=37)R(g,x+(w>>1),j,1,13,sh(c,-.12));}else{R(g,x,y,w,1,sh(c,.42));R(g,x,y+h-2,w,2,sh(c,-.2));if(h>5)for(let i=x+11;i<x+w-20;i+=53)R(g,i,y+(h>>1)-1,17,1,sh(c,-.12));}}
const SHELF={
 bowls:[16,(g)=>{for(const [y,c] of [[10,'#5f86c4'],[5,'#f7f3ea'],[0,'#e8816f']]){R(g,0,y,14,2,sh(c,.3));R(g,1,y+2,12,2,c);R(g,3,y+4,8,1,sh(c,-.25));}},15],
 rice:[26,(g)=>{R(g,1,5,23,13,'#f7f5ee');R(g,1,5,4,13,'#ffffff');R(g,20,5,4,13,'#d5d3d6');R(g,3,1,19,4,'#ece9e4');R(g,3,1,19,1,'#ffffff');R(g,9,0,7,2,'#a9a7b4');R(g,1,8,23,1,'#e8816f');R(g,8,10,9,6,'#5c6a7c');R(g,9,11,4,2,'#a8e0d0');R(g,14,13,2,2,'#ffb35c');},18],
 jar:[13,(g)=>{R(g,1,4,9,13,'#d9efe9');R(g,2,8,7,8,'#e9a94c');R(g,2,8,7,1,'#f8cf80');R(g,2,5,1,10,'#ffffff');R(g,0,1,11,3,'#e8816f');R(g,0,1,11,1,'#ffb7a4');},17],
 jar2:[13,(g)=>{R(g,1,4,9,13,'#d9efe9');R(g,2,7,7,9,'#a98fdb');for(let i=0;i<6;i++)R(g,3+i*2%6,8+i*3%7,1,1,'#ddd0f8');R(g,2,5,1,10,'#ffffff');R(g,0,1,11,3,'#5fae9e');R(g,0,1,11,1,'#a9dccf');},17],
 pot:[20,(g)=>{R(g,3,4,12,9,'#4a5f8f');R(g,3,4,3,8,'#7c93c4');R(g,12,5,3,8,'#33446e');R(g,5,2,8,2,'#5d74a8');R(g,8,0,2,2,'#e9c46a');R(g,0,5,3,2,'#4a5f8f');R(g,15,6,3,1,'#4a5f8f');R(g,17,7,1,4,'#4a5f8f');R(g,15,11,3,1,'#4a5f8f');for(let i=0;i<4;i++)R(g,5+i*2,9+(i&1),1,1,'#f7f3ea');},13],
 daruma:[15,(g)=>{disc(g,6,7,6,'#e0483e');disc(g,5,6,4,'#f0665a');R(g,3,4,7,6,'#ffe9d0');R(g,4,6,2,2,'#3a2a34');R(g,8,6,1,1,'#3a2a34');R(g,3,4,3,1,'#3a2a34');R(g,7,4,3,1,'#3a2a34');R(g,5,11,3,1,'#f6c95a');},13],
 neko:[15,(g)=>{R(g,2,9,9,8,'#fffaf0');R(g,9,9,2,8,'#e2dbd8');disc(g,6,5,4.4,'#fffaf0');R(g,2,0,2,3,'#fffaf0');R(g,8,0,2,3,'#fffaf0');R(g,3,1,1,1,'#f39a90');R(g,8,1,1,1,'#f39a90');R(g,11,2,2,7,'#fffaf0');R(g,3,4,2,1,'#3a2a34');R(g,7,4,2,1,'#3a2a34');R(g,5,6,2,1,'#f39a90');R(g,2,9,9,1,'#e0483e');R(g,5,10,2,2,'#f6c95a');R(g,4,13,4,3,'#f6c95a');},17],
 plant:[15,(g)=>{for(const [x,y,c] of [[3,4,'#5fa85a'],[9,4,'#4b9150'],[6,2,'#8fcf6a'],[2,7,'#4b9150'],[10,7,'#5fa85a']])disc(g,x,y,2.4,c);R(g,2,9,9,2,'#fffaf0');R(g,3,11,7,5,'#f2ece2');R(g,8,11,2,5,'#d3ccd0');R(g,4,13,3,1,'#7fa4d8');},16],
 shoyu:[9,(g)=>{R(g,1,5,5,10,'#5a2c24');R(g,1,5,1,10,'#9a5a44');R(g,2,2,3,3,'#5a2c24');R(g,1,0,5,2,'#e0483e');R(g,1,8,5,4,'#fff3d6');R(g,2,9,3,1,'#e0483e');},15],
 mug:[13,(g)=>{R(g,0,0,8,9,'#a9dccf');R(g,0,0,2,9,'#d8f3ea');R(g,6,0,2,9,'#7fbcae');R(g,8,2,2,1,'#a9dccf');R(g,10,3,1,3,'#a9dccf');R(g,8,6,2,1,'#a9dccf');FL.star(g,4,4,'#fffaf0','#f6c95a',2);},9],
 books:[16,(g)=>{[['#e8816f',14],['#f6c95a',12],['#5fae9e',15],['#7fa4d8',13]].forEach(([c,h],i)=>{R(g,i*3.5,15-h,3,h,c);R(g,i*3.5,15-h,1,h,sh(c,.4));R(g,i*3.5+1,17-h,1,3,'#fffaf0');});},15]
};
function shelfRow(g,x,y,w,list){plank(g,x,y,w,4,HONEY);R(g,x,y+4,w,1,'#a86f45');for(const q of [4,w-7]){R(g,x+q,y+5,3,4,'#c48a52');R(g,x+q,y+9,2,2,'#a86f45');}
  let use=0,n=0;for(const k of list){if(use+SHELF[k][0]>w-4)break;use+=SHELF[k][0];n++;}const gap=Math.min(7,(w-4-use)/Math.max(1,n));let X=x+3+gap/2;for(const k of list.slice(0,n)){const [sw,fn,h]=SHELF[k];stamp(g,X,y-h,sw,h,fn);X+=sw+gap;}}
function wallClock(g,x,y,r){stamp(g,x-r-1,y-r-1,r*2+2,r*2+2,q=>{const c=r+1;disc(q,c,c,r,'#5fae9e');disc(q,c-.6,c-.6,r-1,'#8fd0c2');disc(q,c,c,r-3,'#fffdf4');for(let k=0;k<4;k++)R(q,c+Math.cos(k*1.571)*(r-4),c+Math.sin(k*1.571)*(r-4),1,1,'#5b4a5a');});L.clock={x,y,r:r-5};}
function buildRoom(){
  const c=mk(W,H),g=ctxOf(c),w=L.win,plaster='#f8ecd3',ink='#8a5a48';
  // tường vữa phẳng, chân tường ốp gạch men vuông
  R(g,0,0,W,L.tableY,plaster);for(let y=3;y<L.tableY;y+=11)for(let x=(y*7)%23;x<W;x+=23)R(g,x,y,2,1,'#f1dfbf');
  const ty0=portrait?L.sill-2:Math.round(L.sill*.6),T=8,tc=['#fdfbf4','#f3faf5','#e4f4ee'];
  for(let y=ty0,j=0;y<L.tableY+4;y+=T,j++)for(let x=-2,i=0;x<W;x+=T,i++){const k=(i*7+j*5)%9,cc=k===4?'#a9dccf':tc[(i*3+j*2)%3];R(g,x,y,T,T,'#c5d8d2');R(g,x,y,T-1,T-1,cc);R(g,x,y,T-1,1,'#ffffff');R(g,x+T-2,y+1,1,T-2,sh(cc,-.1));if((i+j*4)%13===0){R(g,x+3,y+1,1,5,'#f0907c');R(g,x+1,y+3,5,1,'#f0907c');R(g,x+2,y+2,3,3,'#f7b3a2');R(g,x+3,y+3,1,1,'#f6c95a');}else R(g,x+1,y+1,2,1,'#ffffff');}
  plank(g,0,ty0-5,W,5,HONEY);R(g,0,ty0,W,1,'#b9a890');
  // xà ngang và cột gỗ sáng
  plank(g,0,0,W,9,'#c98d54');R(g,0,9,W,1,ink);plank(g,0,Math.max(12,w.y-14),W,5,HONEY);R(g,0,Math.max(12,w.y-14)+5,W,1,'#d9c19a');
  if(!portrait)for(const x of [w.x-19,w.x+w.w+11])plank(g,x,10,8,L.sill-10,HONEY,true);
  // cửa sổ lùa khung gỗ
  const f=7;R(g,w.x-f-1,w.y-f-1,w.w+f*2+2,w.h+f+2,ink);plank(g,w.x-f,w.y-f,w.w+f*2,f,HONEY);plank(g,w.x-f,w.y,f,w.h,HONEY,true);plank(g,w.x+w.w,w.y,f,w.h,HONEY,true);g.clearRect(w.x,w.y,w.w,w.h);
  const n=portrait?2:4;for(let i=1;i<n;i++){const x=w.x+Math.round(w.w*i/n)-2,m=i===n/2?6:3;R(g,x-1,w.y,m+2,w.h,ink);plank(g,x,w.y,m,w.h,HONEY,true);}
  {const y=w.y+Math.round(w.h*.36);R(g,w.x,y-1,w.w,5,ink);R(g,w.x,y,w.w,3,HONEY);R(g,w.x,y,w.w,1,sh(HONEY,.42));}
  R(g,w.x,w.y,1,w.h,ink);R(g,w.x+w.w-1,w.y,1,w.h,ink);
  g.globalAlpha=.09;for(const q of [.1,.62])for(let i=0;i<26;i++)R(g,w.x+w.w*q+i,w.y+w.h*.62-i*1.6,6,2,'#ffffff');g.globalAlpha=1;
  // rèm voan trắng buộc nơ
  for(const s of [0,1]){const cw=Math.round(w.w*(portrait?.085:.075)),ch=Math.round(w.h*.72);for(let y=0;y<ch;y++){const t=y/ch,wd=Math.round(cw*(1-.5*Math.exp(-((t-.66)**2)*46)));for(let x=0;x<=wd;x++){const X=s?w.x+w.w-1-x:w.x+x;R(g,X,w.y+y,1,1,x===wd?ink:y>ch-3?'#f0907c':x%4===0?'#d9e3ea':x%4===1?'#ffffff':'#f6f7f4');}}const y=w.y+Math.round(ch*.66),x=s?w.x+w.w-Math.round(cw*.55):w.x;R(g,x,y,cw*.55,3,'#f0907c');R(g,x,y,cw*.55,1,'#ffc3b4');}
  // noren chàm
  {const x0=w.x-4,ww=w.w+8,pn=portrait?4:6,pw=ww/pn,h=15,y0=w.y-2;R(g,x0-5,y0-3,ww+10,3,'#a86f45');R(g,x0-5,y0-3,ww+10,1,'#dda565');for(let i=0;i<pn;i++){const a=Math.round(x0+i*pw)+1,b=Math.round(x0+(i+1)*pw)-1,m=(a+b)>>1;R(g,a-1,y0,b-a+2,h+1,'#26375f');R(g,a,y0,b-a,h,'#4a6cae');R(g,a,y0,b-a,2,'#6d8fcc');R(g,a,y0+h-2,b-a,2,'#38538c');R(g,a+4,y0+2,1,h-4,'#3f5e9c');R(g,b-6,y0+2,1,h-4,'#3f5e9c');
      if(i%2)for(const q of [-7,0,7]){for(let k=-3;k<=3;k++)R(g,m+q+k,y0+10-Math.round(Math.sqrt(9.6-k*k)),1,1,'#fffaf0');R(g,m+q-1,y0+9,2,1,'#fffaf0');}else FL.star(g,m,y0+7,'#fffaf0','#f6c95a',4.4);}}
  // bệ cửa
  const sx=portrait?0:w.x-22,sw=portrait?W:w.w+44;R(g,sx-1,L.sill-4,sw+2,13,ink);plank(g,sx,L.sill-3,sw,6,'#efc084');plank(g,sx,L.sill+3,sw,5,'#c98d54');g.globalAlpha=.18;R(g,sx,L.sill+9,sw,3,'#5b3a4a');g.globalAlpha=1;
  L.kettle=null;
  if(!portrait){
    const lw=w.x-22,fw=Math.min(58,lw-6),fx=Math.round((lw-fw)/2),fh=Math.round(Math.min(136,L.tableY*.6)),fy=L.tableY-fh,top=L.topV;
    // tủ lạnh hai cửa màu mint
    g.globalAlpha=.16;R(g,fx+fw,fy+6,4,fh,'#5b3a4a');g.globalAlpha=1;
    stamp(g,fx,fy,fw,fh+2,q=>{const m='#8fd0c2',d=Math.round(fh*.34);R(q,1,0,fw-2,fh+2,m);R(q,0,2,fw,fh,m);R(q,1,0,4,fh,'#c4ebe0');R(q,fw-6,1,6,fh,'#6bb3a5');R(q,0,d,fw,2,'#3f7c74');R(q,0,d+2,fw,1,'#c4ebe0');for(const [a,b] of [[d-15,11],[d+7,18]]){R(q,fw-12,a,3,b,'#f8f8f4');R(q,fw-10,a,1,b,'#a9b8bc');}
      R(q,8,6,13,3,'#f8f8f4');R(q,9,7,9,1,'#e0483e');R(q,9,d+9,17,21,'#fffdf4');R(q,9,d+9,17,5,'#e0483e');for(let i=0;i<12;i++)R(q,11+i%4*4,d+17+(i/4|0)*4,2,2,i===6?'#e0483e':'#8b8fa8');R(q,9,d+36,13,11,'#ffe9a0');R(q,11,d+39,8,1,'#a88a4a');R(q,11,d+42,6,1,'#a88a4a');disc(q,15,d+36,1.4,'#e8816f');FL.star(q,30,14,'#ffd2dc','#f6c95a',3);FL.star(q,14,d-7,'#fff','#f6c95a',2.6);},.78);
    stamp(g,fx+7,fy-13,fw-16,13,q=>{const u=fw-16;for(let i=0;i<u/8-1;i++)disc(q,5+i*8,4,3.6,i%2?'#ffb04c':'#f7963a');R(q,0,5,u,8,'#e2b67a');R(q,0,5,u,1,'#f8dcae');R(q,0,11,u,2,'#bd8c55');R(q,u/2-6,7,12,3,'#f7963a');});
    const roomTop=fy-13-top;if(roomTop>26)wallClock(g,fx+(fw>>1),top+4+Math.round((roomTop-4)/2),Math.min(12,(roomTop>>1)-3));else wallClock(g,Math.round(W-lw/2),top+15,10);
    // bếp ga, ấm vàng, tủ dưới
    const rx=W-lw+Math.round((lw-fw)/2),cy=L.tableY-Math.round(Math.min(48,L.tableY*.23)),ch=L.tableY-cy;
    stamp(g,rx-1,cy,fw+2,ch+2,q=>{const u=fw+2;R(q,0,0,u,ch+2,'#fbf1dc');R(q,0,0,u,4,'#cfd8dc');R(q,0,0,u,1,'#ffffff');R(q,0,4,u,1,'#8d99a6');const dw=(u-6)/2;for(const a of [2,4+dw]){R(q,a,7,dw,ch-6,'#f3a08d');R(q,a,7,dw,1,'#ffd0c2');R(q,a,7,1,ch-6,'#ffd0c2');R(q,a+dw-1,7,1,ch-6,'#cf7565');R(q,a+dw/2-4,11,8,2,'#fffaf0');}});
    stamp(g,rx+3,cy-8,fw-6,8,q=>{const u=fw-6;R(q,0,2,u,6,'#e9edee');R(q,0,2,u,1,'#ffffff');R(q,0,7,u,1,'#a9b4bc');for(const a of [u*.28,u*.74]){R(q,a-8,0,16,2,'#4c5262');R(q,a-1,4,3,3,'#4c5262');R(q,a,4,1,2,'#e0483e');}});
    const kx=rx+3+Math.round((fw-6)*.28);stamp(g,kx-11,cy-27,24,19,q=>{R(q,5,0,12,2,'#4c5262');R(q,4,1,2,6,'#4c5262');R(q,16,1,2,6,'#4c5262');R(q,9,4,4,2,'#4c5262');R(q,6,6,10,2,'#ffe08a');R(q,4,8,14,3,'#f8c544');R(q,3,11,16,8,'#f8c544');R(q,4,9,3,9,'#ffe9a8');R(q,16,11,3,8,'#d99a2c');R(q,19,9,2,4,'#f8c544');R(q,20,7,3,3,'#f8c544');});L.kettle={x:kx+12,y:cy-21};
    if(fw>46)stamp(g,rx+3+(fw-6)*.74-9,cy-18,20,10,q=>{R(q,1,2,15,8,'#dfe5e8');R(q,1,2,3,8,'#ffffff');R(q,13,2,3,8,'#a4b0ba');R(q,0,1,17,2,'#eff3f4');R(q,3,0,11,1,'#e9a94c');});
    const s2=cy-Math.round(L.tableY*.27),s1=s2-Math.round(L.tableY*.21);
    // muôi, xẻng treo
    {plank(g,rx+2,s2+13,fw-4,2,'#c98d54');for(let i=0;i<Math.min(4,fw/12|0);i++)stamp(g,rx+6+i*12,s2+15,8,16,q=>{R(q,3,0,1,10,'#b9c4cc');if(i===0)disc(q,3,11,3,'#dfe5e8');else if(i===1){R(q,1,9,5,6,'#c98d54');R(q,2,9,1,6,'#efc084');}else if(i===2){R(q,0,9,7,5,'#dfe5e8');R(q,2,10,1,3,'#8d99a6');R(q,4,10,1,3,'#8d99a6');}else disc(q,3,11,3,'#4c5262');});}
    shelfRow(g,rx-1,s2,fw+2,['bowls','pot','neko','jar']);if(s1-20>top)shelfRow(g,rx-1,s1,fw+2,['jar2','daruma','plant','books']);
  }else{
    const y=Math.round((L.sill+L.tableY)/2)+19,a=['rice','jar','bowls','neko','jar2'],b=['pot','daruma','shoyu','mug','plant','books'];shelfRow(g,5,y,W*.42,a);shelfRow(g,W*.565,y,W*.42,b);wallClock(g,Math.round(W*.493),y-11,11);
  }
  // dây phơi
  for(let x=0;x<w.w+8;x++)R(g,w.x-4+x,L.rope+Math.sin(x/(w.w+8)*3.14)*4,1,1,x%3?'#fff0cf':'#c98d54');
  // bàn gỗ sáng, khăn ca-rô vàng bơ
  const t=L.tableY;R(g,0,t-4,W,H-t+4,ink);plank(g,0,t-3,W,5,'#efc084');R(g,0,t+2,W,H-t,'#d79c5c');for(let y=t+13;y<H;y+=14){R(g,0,y,W,1,'#b97f49');R(g,0,y+1,W,1,'#e9b577');}
  const m=portrait?6:Math.round(W*.06),q=6,cw=W-m*2;R(g,m-1,t+4,cw+2,H,ink);R(g,m,t+4,cw,H,'#fffdf2');
  for(let y=t+4;y<H;y++)for(let x=0;x<cw;x++){const a=(x/q|0)%2,b=((y-t-4)/q|0)%2;if(a||b)R(g,m+x,y,1,1,a&&b?'#ffd576':'#ffecb8');}
  R(g,m,t+4,cw,3,'#fffdf2');for(let x=0;x<cw;x+=6){R(g,m+x+1,t+7,4,1,'#fffdf2');R(g,m+x+2,t+5,1,1,'#f0907c');}for(const x of [m,W-m-3])R(g,x,t+4,3,H,'#fffdf2');
  const o=L.obj,shd=(x,y,a)=>{g.globalAlpha=.2;for(let j=0;j<4;j++)R(g,x-a+j,y+j-1,a*2-j*2+4,1,'#6b3a3a');g.globalAlpha=1;};
  // sổ thảo mộc
  {const {x,y}=o.book;shd(x,y+10,24);stamp(g,x-23,y-11,46,22,q=>{R(q,0,3,46,18,'#5fae9e');R(q,0,3,46,1,'#a9dccf');R(q,2,0,20,19,'#fffdf4');R(q,24,0,20,19,'#fffdf4');R(q,20,0,6,19,'#e6dcc8');R(q,22,0,2,19,'#c5b49c');for(let i=0;i<5;i++)R(q,28,4+i*3,13-(i*5%7),1,'#9aa3b8');R(q,28,1,8,2,'#f0907c');q.drawImage(plantSprite(P.lavender,3),15,20,28,46,3,1,17,17);R(q,38,0,3,22,'#f0907c');R(q,38,0,1,22,'#ffc3b4');});}
  // cối suribachi và chày gỗ
  {const {x,y}=o.craft;shd(x,y+11,16);stamp(g,x-17,y-23,36,37,q=>{ln(q,20,17,30,2,'#c98d54',4);ln(q,20,17,30,2,'#f6d3a0',1);disc(q,31,3,2,'#dda565');R(q,1,17,31,3,'#a9583c');R(q,1,17,31,1,'#d98a66');R(q,4,18,25,2,'#f2dcb8');for(let i=0;i<9;i++)R(q,5+i*2.6,17-(i%2),2,2,['#a98fdb','#7cc06a','#ffc94c'][i%3]);for(let j=0;j<14;j++){const u=15-j*j*.045;R(q,16.5-u,20+j,u*2,1,j<4?'#a9583c':'#f2dcb8');R(q,16.5-u,20+j,3,1,j<4?'#d98a66':'#fffaf0');R(q,13.5+u,20+j,3,1,j<4?'#7f3d2c':'#d3b48c');}R(q,9,34,15,2,'#d3b48c');});}
  // hình nhân vải ngồi bên mép bàn
  {const {x,y}=o.doll;shd(x,y+8,12);stamp(g,x-13,y-26,26,34,q=>{const v='#f3ddb8',d='#e8816f';R(q,8,26,4,6,v);R(q,14,26,4,6,v);R(q,7,30,6,3,'#8a5a48');R(q,13,30,6,3,'#8a5a48');for(let j=0;j<12;j++){const w=4+j*.42;R(q,13-w,14+j,w*2,1,j%7===5?'#c9574c':d);}R(q,3,18,5,4,'#f6c95a');ln(q,5,16,1,24,'#c9574c',3);ln(q,21,16,25,24,'#c9574c',3);disc(q,2,25,2,v);disc(q,24,25,2,v);disc(q,13,8,8,'#dcc39c');disc(q,12.4,7.2,7.2,v);for(let i=0;i<5;i++)q.fillRect(7+i*3,1+Math.abs(i-2),1,1);R(q,6,2,14,3,'#b5763c');R(q,5,4,3,6,'#b5763c');R(q,18,4,3,6,'#b5763c');R(q,10,0,6,3,'#e8816f');R(q,9,7,3,3,'#3a2a34');R(q,15,7,3,3,'#3a2a34');R(q,10,7,1,1,'#fffaf0');R(q,16,7,1,1,'#fffaf0');R(q,10,12,6,1,'#8a5a52');R(q,10,11,1,1,'#8a5a52');R(q,13,11,1,1,'#8a5a52');R(q,16,11,1,1,'#8a5a52');R(q,7,11,2,2,'#f2918c');R(q,18,11,2,2,'#f2918c');});}
  // gachapon
  {const {x,y}=o.gacha;shd(x,y+12,14);stamp(g,x-14,y-35,28,49,q=>{R(q,2,24,24,22,'#fffaf0');R(q,2,24,3,22,'#ffffff');R(q,22,24,4,22,'#d9d3da');R(q,2,24,24,3,'#e8585a');R(q,1,45,26,3,'#e8585a');R(q,1,45,26,1,'#ff9c90');R(q,7,29,14,8,'#ffd576');disc(q,14,33,2.6,'#fffaf0');R(q,13,31,2,5,'#e8585a');R(q,8,39,12,5,'#5b4a5a');R(q,3,4,22,20,'#c9ecf0');R(q,2,6,24,17,'#c9ecf0');R(q,4,5,2,16,'#ffffff');[[8,20,'#ff8fa3'],[14,21,'#ffd34c'],[20,20,'#7fb0f0'],[11,15,'#8fd37a'],[17,15,'#b99cf0'],[23,16,'#ffab5c'],[7,14,'#ffab5c']].forEach(([a,b,k])=>{disc(q,a,b,2.6,k);R(q,a-2,b,5,1,'#fffaf0');R(q,a-1,b-2,1,1,'#ffffff');});R(q,3,1,22,4,'#e8585a');R(q,3,1,22,1,'#ff9c90');R(q,10,0,8,2,'#ffd576');});}
  return c;
}
/* chuông gió thuỷ tinh, hơi nước ấm, đèn giấy: phần động của bếp */
const furinC=(()=>{const c=mk(15,14),g=ctxOf(c,true);disc(g,7,7,5,'#cfeef4');R(g,2,10,11,3,'#0000');g.clearRect(0,11,15,3);R(g,3,4,2,3,'#ffffff');R(g,6,7,4,2,'#ff7a6a');R(g,10,6,1,1,'#ff7a6a');R(g,10,9,1,1,'#ff7a6a');R(g,2,10,11,1,'#8fcbd8');return outline(c,.6);})();
function drawKitchen(g,t,s,calm){
  const w=L.win,a=calm?0:Math.sin(t*.0013)*.7+Math.sin(t*.0031)*.3,x=Math.round(w.x+w.w-(portrait?18:22)),y=w.y+15;
  R(g,x,y-2,1,5,'#fff0cf');g.drawImage(furinC,x-7,y+1);ln(g,x,y+11,x+a*2,y+19,'#fff0cf');for(let j=0;j<13;j++){const q=x+a*(2+j*.35);R(g,q-3,y+19+j,6,1,j<2||j>10?'#f0907c':'#fffdf4');if(j===4||j===6||j===8)R(g,q-1,y+19+j,2,1,'#4a6cae');}
  if(L.kettle&&!calm){const k=L.kettle;for(let i=0;i<3;i++){const u=(t*.012+i*9)%27;g.globalAlpha=.55*(1-u/27);disc(g,k.x+Math.sin(u*.3+i)*2,k.y-u,1.4+u*.07,'#ffffff');}g.globalAlpha=1;}
  // đèn giấy nhỏ trên bàn
  const lx=Math.round((L.obj.book.x+L.obj.craft.x)/2+(portrait?1:6)),ly=L.obj.book.y,on=s.lamp>.1;if(on){g.globalAlpha=.1*s.lamp;disc(g,lx,ly-3,19,'#ffe08a');disc(g,lx,ly-3,13,'#ffe9b0');g.globalAlpha=1;}
  R(g,lx-6,ly-11,13,21,'#8a5a48');R(g,lx-5,ly-9,11,16,on?'#fff0b4':'#fbf5e6');if(on)R(g,lx-3,ly-5,7,9,'#fffbe0');R(g,lx-5,ly-10,11,1,'#dda565');R(g,lx-5,ly+7,11,2,'#dda565');R(g,lx-2,ly-9,1,16,'#d9b98a');R(g,lx+2,ly-9,1,16,'#d9b98a');R(g,lx-5,ly-2,11,1,'#d9b98a');
}
function buildYard(){
  const c=mk(W,H),g=ctxOf(c),r=rng(9),ink='#8a5a48';drawFar(g,W,H,L.hz,r,true);
  // luống gỗ sáng, cọc góc, bảng tên màu
  L.beds.forEach((b,i)=>{const w=Math.round(b.w),x=Math.round(b.x-w/2),y=b.y,k=['#f0907c','#5fae9e','#f6c95a','#7fa4d8','#b99cf0','#ff9dbb'][i%6];g.globalAlpha=.22;R(g,x-2,y+2,w+6,3,'#2f5a3a');g.globalAlpha=1;
    R(g,x-1,y-17,w+2,20,ink);R(g,x,y-16,w,3,'#efc084');R(g,x,y-16,w,1,'#fbe3b8');R(g,x+3,y-13,w-6,7,'#6b412e');R(g,x+3,y-13,w-6,1,'#4c2c22');for(let q=x+6;q<x+w-6;q+=6)R(g,q,y-11+(q%2),2,1,'#8f5c40');
    plank(g,x,y-6,w,8,HONEY);R(g,x,y-2,w,1,'#c48a52');for(const q of [x-1,x+w-4]){R(g,q-1,y-19,7,23,ink);plank(g,q,y-18,5,21,'#c98d54',true);R(g,q,y-18,5,2,'#fbe3b8');}
    R(g,b.x-6,y-5,13,6,ink);R(g,b.x-5,y-4,11,4,'#fffaf0');R(g,b.x-5,y-4,2,4,k);R(g,b.x-1,y-3,5,1,k);R(g,b.x-1,y-1,4,1,'#c9b8a4');
    if(i%2)daisy(g,x+w+1,y-1,'#ffffff');else tuft(g,x-3,y+3,'#5a9f4c');});
  // sào phơi tre
  for(const y of [...new Set(L.yard.map(h=>h.y))]){const x0=portrait?6:22,x1=W-x0,ph=L.hz-y+18+(portrait?10:0);for(const x of [x0,x1]){R(g,x-3,y-10,7,ph+2,'#7f7238');R(g,x-2,y-9,5,ph,'#dcc970');R(g,x-2,y-9,1,ph,'#f6ebac');R(g,x+2,y-9,1,ph,'#b09c50');for(let q=y+4;q<y+ph-8;q+=16)R(g,x-2,q,5,1,'#a8964a');R(g,x-3,y-5,7,3,'#4a6cae');R(g,x-3,y-5,7,1,'#8fb0ea');}for(let x=x0;x<x1;x++){const q=y-3+Math.sin((x-x0)/(x1-x0)*3.14)*5;R(g,x,q+1,1,1,'#a67a48');R(g,x,q,1,1,x%4?'#fff3d6':'#f0907c');}}
  return c;
}
function buildView(){const w=L.win,c=mk(w.w,w.h),g=ctxOf(c);drawFar(g,w.w,w.h,Math.round(w.h*.66),rng(9),false);return c;}
function tint(src,amb,lamp,glows){
  const c=mk(src.width,src.height),g=ctxOf(c);g.drawImage(src,0,0);g.globalCompositeOperation='multiply';R(g,0,0,c.width,c.height,amb);g.globalCompositeOperation='destination-in';g.drawImage(src,0,0);
  if(lamp>.02){g.globalCompositeOperation='source-atop';for(const [x,y,rad,k] of glows){for(let i=12;i>0;i--){g.globalAlpha=lamp*.026*k;disc(g,x,y,rad*i/12,'#ffb45c');}}g.globalAlpha=1;}
  return c;
}
function relight(s){
  // trong bếp có đèn nên không tối bằng ngoài vườn
  const amb=mix(s.amb,'#ffdcb0',.74*Math.min(1,s.lamp*1.1));
  const o=L.obj;layers.roomL=tint(layers.room,amb,s.lamp,[[o.craft.x+(portrait?-30:34),L.tableY,Math.min(W,H)*.55,1.1],[W*.5,L.win.y,W*.32,.7]]);
  layers.viewL=tint(layers.view,s.amb,s.lamp,[[L.lantern.w.x,L.lantern.w.y,30,1.6]]);
  layers.yardL=tint(layers.yard,mix(s.amb,'#a99ac4',.3*s.lamp),s.lamp,[[L.lantern.y.x,L.lantern.y.y,60,1.4],[W*.5,H*.8,W*.5,.5]]);
}
function skyLayer(w,h,s){
  const c=mk(w,h),g=ctxOf(c),st=mk(4,h),sg=ctxOf(st),im=sg.createImageData(4,h),A=h2r(s.top),B=h2r(s.mid),C=h2r(s.bot),N=20;
  for(let y=0;y<h;y++)for(let x=0;x<4;x++){let t=Math.min(1,y/(h*.72));t=Math.max(0,Math.min(1,Math.round(t*N+BAYER[(y%4)*4+x])/N));const a=t<.55?A:B,b=t<.55?B:C,q=t<.55?t/.55:(t-.55)/.45,i=(y*4+x)*4;for(let k=0;k<3;k++)im.data[i+k]=a[k]+(b[k]-a[k])*q;im.data[i+3]=255;}
  sg.putImageData(im,0,0);g.fillStyle=g.createPattern(st,'repeat');g.fillRect(0,0,w,h);
  if(s.star>.05){const r=rng(3);for(let i=0;i<w*h*.05;i++){const x=r()*w,d=(r()+r()+r()-1.5)*h*.24,y=h*.62-x*.42*h/w*1.1+d;g.globalAlpha=s.star*(.05+.16*(1-Math.min(1,Math.abs(d)/(h*.2))));R(g,x,y,r()<.4?2:1,1,r()<.5?'#8a86d8':'#c79ad6');}g.globalAlpha=1;}
  return c;
}
function drawSky(g,x0,y0,w,h,s,time){
  const k=w+'x'+h;if(!layers.sky||layers.skyK!==k||Math.abs(layers.skyH-s.h)>.06){layers.sky=skyLayer(w,h,s);layers.skyK=k;layers.skyH=s.h;}
  g.drawImage(layers.sky,x0,y0);
  const px=x0+w*.42,py=y0-h*.18,rot=s.h*.2618;
  if(s.star>.04){for(const t of cel.st){const a=t.a+rot,x=px+Math.cos(a)*t.r,y=py+Math.sin(a)*t.r;if(x<x0||y<y0||x>x0+w||y>y0+h*.72)continue;const tw=.62+.38*Math.sin(time*.0016*(1+t.b)+t.p);g.globalAlpha=s.star*tw*(.45+t.b*.55);g.fillStyle=t.c;g.fillRect(x|0,y|0,1,1);if(t.b>.95){g.fillRect((x|0)-1,y|0,3,1);g.fillRect(x|0,(y|0)-1,1,3);}}
    for(const [,r,a0,pts] of cel.con){const a=a0+rot,cx=px+Math.cos(a)*r,cy=py+Math.sin(a)*r;if(cx<x0-60||cx>x0+w+60||cy>y0+h||cy<y0-60)continue;const co=Math.cos(rot*.25+a0),si=Math.sin(rot*.25+a0),q=pts.map(([u,v])=>[cx+u*co-v*si,cy+u*si+v*co]);g.globalAlpha=s.star;for(const [x,y] of q){R(g,x,y,2,2,'#fffbe6');}}
    const sf=(time/9000|0),q=rng(sf),ph=(time%9000)/700;if(ph<1&&q()<.6){const x=x0+w*(.2+q()*.6)+ph*50,y=y0+h*.08+q()*h*.2+ph*20;for(let i=0;i<14;i++){g.globalAlpha=s.star*(1-i/14)*(1-ph);R(g,x-i,y-i*.4,1,1,'#fffbe6');}}
    g.globalAlpha=1;}
  const arc=(t)=>[x0+w*(.08+t*.84),y0+h*(.5-Math.sin(t*3.14)*.4)];
  if(s.h>5.3&&s.h<19){const [x,y]=arc((s.h-5.3)/13.7);g.globalAlpha=.25;disc(g,x,y,13,'#fff0b0');g.globalAlpha=1;disc(g,x,y,9,'#ffe98f');disc(g,x-1,y-1,7,'#fffbd8');}
  const mh=(s.h+24-18.4)%24;if(mh<11.6){const [x,y]=arc(mh/11.6);g.globalAlpha=.1*s.star;disc(g,x,y,20,'#cfdcff');disc(g,x,y,15,'#cfdcff');g.globalAlpha=Math.min(1,.3+s.star);g.drawImage(moonC,Math.round(x-11),Math.round(y-11));g.globalAlpha=1;}
  g.globalAlpha=.85-.62*s.star;for(let i=0;i<4;i++){const x=((time*.0022*(1+i*.3)+i*w*.37)%(w+110))-100;g.drawImage(clouds[i],Math.round(x0+x),Math.round(y0+h*(.08+i*.1)));}g.globalAlpha=1;
}
function drawCat(g,x,y,time,purr){
  const b=Math.sin(time*.0022)>0?1:0,c='#f7a94e',d='#c9783a',w='#fffaf0';
  g.globalAlpha=.28;R(g,x-17,y+9,36,3,'#3a1a24');g.globalAlpha=1;
  const tl=Math.sin(time*.0015)*3;ln(g,x+15,y+7,x+21,y+3+tl*.4,d,4);ln(g,x+21,y+3+tl*.4,x+20+tl,y-4,c,3);
  disc(g,x+4,y+1-b,11,'#6b3a22');disc(g,x+4,y+1-b,10,c);R(g,x-6,y+6,22,5,c);R(g,x-6,y+10,22,1,d);disc(g,x+6,y-4-b,4,'#4c4150');disc(g,x+12,y+2-b,3,w);disc(g,x-1,y+1-b,4,w);disc(g,x+2,y+6,4,w);
  disc(g,x-9,y-4,8,'#6b3a22');disc(g,x-9,y-4,7,c);for(const q of [-15,-6]){ln(g,x+q,y-9,x+q+1,y-13,c,3);R(g,x+q+1,y-11,1,2,'#f7a9a0');}
  disc(g,x-5,y-8,2.6,'#4c4150');R(g,x-10,y-10,2,5,w);R(g,x-15,y-2,3,2,'#ffb9ac');R(g,x-5,y-2,2,2,'#ffb9ac');disc(g,x-9,y-1,3,w);R(g,x-10,y-3,2,1,'#d9605a');
  if(purr){R(g,x-14,y-5,3,1,'#3a2018');R(g,x-13,y-6,1,1,'#3a2018');R(g,x-7,y-5,3,1,'#3a2018');R(g,x-6,y-6,1,1,'#3a2018');}else{R(g,x-14,y-5,3,1,'#3a2018');R(g,x-7,y-5,3,1,'#3a2018');}
  R(g,x-10,y,1,1,'#a5604a');R(g,x-16,y+1,3,1,w);R(g,x-4,y+1,3,1,w);R(g,x-5,y+8,7,3,w);
}
