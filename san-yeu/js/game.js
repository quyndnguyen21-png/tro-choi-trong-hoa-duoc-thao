/* Săn yêu trên núi: chap, nhà, trốn tìm và thu tiền bảo kê */
const GAME=(()=>{
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),stage=$('stage'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=Math.random,rr=(a,b)=>a+R()*(b-a),any=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---- lưu ---- */
const KEY='san-yeu-save',SV={ch:0,thang:{},mat:{},seen:{},xu:0,bua:0,dan:0,gear:[0,0,0,0]};
let save={...SV};try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in SV)if(typeof o[k]===typeof SV[k])save[k]=o[k];}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save));}catch{}};
const LK='san-yeu-look';let look={...LOOK0};try{const o=JSON.parse(localStorage.getItem(LK)||'{}');for(const k in look)if(Number.isInteger(o[k])&&LOOK[k]&&o[k]>=0&&o[k]<LOOK[k].length)look[k]=o[k];}catch{}
if(look.weapon&&!save.gear[look.weapon])look.weapon=0;
const level=()=>1+save.ch+Object.values(save.thang).reduce((a,b)=>a+Math.max(0,b-1),0)*.5;
/* ---- hình đã vẽ, giữ lại ---- */
let W=360,S=3,ex=0,oy=0,low=0,frames={},darkF={},yk={},bg={},props={},shots={},face=null;
const memo=(o,k,f)=>o[k]||(o[k]=f());
const hero=(a,f)=>memo(frames,a+f,()=>{const s=drawHero(look,a,f),c=s.canvas({rim:'#a98be0',rimK:.35});c.head=s.head;return c;});
/* bóng đen mắt đỏ: con quỷ thấy nhân vật như vầy */
const shade=(a,f)=>memo(darkF,a+f,()=>{const s=hero(a,f),c=mkc(s.width,s.height),h=c.getContext('2d');h.drawImage(s,0,0);h.globalCompositeOperation='source-atop';h.fillStyle='#120610e0';h.fillRect(0,0,c.width,c.height);h.globalCompositeOperation='source-over';const [x,y]=s.head;h.fillStyle='#8a1420';h.fillRect(x-2,y,5,3);h.fillRect(x+5,y,4,3);h.fillStyle='#ff4a30';h.fillRect(x-1,y,3,3);h.fillRect(x+5,y,3,3);h.fillStyle='#fff0b0';h.fillRect(x,y+1,1,1);h.fillRect(x+6,y+1,1,1);return c;});
const yo=(k,f,m,t)=>memo(yk,k+f+m+'_'+t,()=>drawYokai(k,f,m,t).canvas({rim:'#a98be0',rimK:.3}));
const white=c=>c.wh||(c.wh=(()=>{const q=mkc(c.width,c.height),h=q.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#fff';h.fillRect(0,0,q.width,q.height);return q;})());
const prop=k=>memo(props,k,()=>(k==='maple2'?PROPS.maple(4):PROPS[k]()).canvas(HOME.orn.some(q=>q[0]===k)&&!['pine','lily'].includes(k)||k==='gian'||k==='denTreo'||k==='maple2'||k==='maple'?{}:{rim:'#8a6cc0',rimK:.3}));
const propT=k=>L.th!=='mau'&&CH&&CH.th==='tuyet'||CH&&CH.th==='tuyet'?memo(props,'sn'+k,()=>{const a=prop(k),c=mkc(a.width,a.height);c.getContext('2d').drawImage(a,0,0);return snowcap(c);}):prop(k);
const theme=t=>memo(bg,t,()=>{const T=THEME[t];return{far:buildFar(512,T),mid:pineRow(512,5,150,60,T.mid.slice(0,3),22,T.mid[3]),near:pineRow(512,9,168,84,T.near.slice(0,3),13,T.near[3]),ground:buildGround(512,T),fog:buildFog(T.far[5])};});
const sky=t=>memo(bg,'sky'+t,()=>buildSky(W,ex,THEME[t]));
const FXI={hit:()=>[burst(13,.2,['#d8431e','#f8b03c','#fff6d0']),burst(20,.5,['#d8431e','#f8b03c','#fff6d0']),burst(15,.9,['#f8b03c','#fff6d0'])],big:()=>[0,.3,.6,.9].map((k,i)=>burst(30+i*10,k,['#a81e2e','#ee5a24','#ffc94a','#fffbe6'])),sl:()=>[crescent(36,-2.2,.2,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-1.6,1.1,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-.4,1.3,['#3f78c8','#8fd6f4'])],puff:()=>[burst(12,.4,['#8a7a98','#c8bcd0']),burst(16,.8,['#8a7a98','#c8bcd0']),burst(10,.1,['#8a7a98','#a89ab0'])]};
const fxi=k=>memo(props,'fx'+k,FXI[k]);
/* thứ quỷ ném ra */
const SHOT={lua:s=>flame(s,12,18,15,.2,['#d8431e','#f59a2c','#ffe690']),maxanh:s=>flame(s,12,18,15,.2),gio:s=>{s.blob([[3,12],[12,5],[20,11],[14,17],[8,14]],'#c8d8e8',{bev:4});},da:s=>s.ell(12,12,8,7,'#7a6a78',{}),nuoc:s=>s.ell(12,12,7,7,'#58b4e0',{}),bang:s=>s.poly([[12,2],[17,12],[12,22],[7,12]],'#9ad4fa',{bev:4}),to:s=>{const q=s.ell(12,12,7.5,7,'#f0ecf4',{});s.fold(6,10,18,9,-1,q,1);s.fold(6,14,18,13,-1,q,1);},xu:s=>MATDRAW.xu(s),long:s=>s.blob([[2,12,1],[10,7],[21,11,1],[10,15]],'#4e5078',{bev:3}),xuong:s=>MATDRAW.xuong(s),song:s=>s.blob([[1,22,1],[6,10],[12,3,1],[16,11],[23,22,1]],'#c8a8f0',{bev:4})};
const shotI=k=>memo(shots,k,()=>{const s=new PX.Spr(24,24);SHOT[k](s);return s.canvas();});
const glo=(k,r,c)=>memo(props,'gl'+k,()=>glow(r,c));
/* ---- trạng thái ---- */
const P={x:60,y:SC.G,vx:0,vy:0,d:1,act:'idle',t:0,dash:0,cool:0,air:0,hp:5,inv:0,pow:0,sup:0,done:0,lock:0,step:0,show:0},keys={l:0,r:0};
let mode='boot',L=null,M=null,E=[],ph='',CH=null,tier=1,thang=0,dark=0,darkT=0,time=0,cam=0,shake=0,stop=0,fx=[],parts=[],nums=[],pro=[],script=null,wait=0,spots=[],pov=null,xin=0,runner=null,heartT=0,taken={},busy=0;
const say=t=>{const e=document.createElement('p');e.textContent=t;$('toast').replaceChildren(e);clearTimeout(say.t);say.t=setTimeout(()=>e.remove(),2600);};
let mTalk='',mT=0,hTalk='',hT=0;const mSay=(t,s=2.4)=>{mTalk=t;mT=s;},hSay=(t,s=2)=>{hTalk=t;hT=s;};
const run=gen=>{script=gen;wait=0;};
/* ---- kích thước ---- */
function size(){const r=stage.getBoundingClientRect(),dp=window.devicePixelRatio||1,pw=r.width*dp,phh=r.height*dp,small=r.width<=700;if(!pw||!phh)return;
  S=Math.max(1,Math.min(Math.floor(phh/(small?235:200)),Math.floor(pw/150)));const H=Math.ceil(phh/S);W=Math.ceil(pw/S);cv.width=W;cv.height=H;cv.style.width=W*S/dp+'px';cv.style.height=H*S/dp+'px';
  low=Math.max(0,Math.round((small?158:92)*dp/S)-(SC.H-SC.G));oy=H-SC.H-low;ex=Math.max(0,oy);for(const k in bg)if(k.startsWith('sky')||k==='room'||k.startsWith('pov'))delete bg[k];}
/* ---- chap ---- */
const FL=(x)=>{let f=SC.G;if(L.rock)for(const [a,h] of L.rock)if(x.x>a+4&&x.x<a+80&&x.y<=SC.G-h+3)f=Math.min(f,SC.G-h);return f;};
function reset(){Object.assign(P,{y:SC.G,vx:0,vy:0,act:'idle',t:0,dash:0,cool:0,air:0,hp:5,inv:0,pow:0,sup:0,lock:0,show:0});fx=[];parts=[];nums=[];pro=[];script=null;pov=null;spots=[];runner=null;mT=hT=0;$('toast').replaceChildren();keys.l=keys.r=0;$('talk').hidden=$('htalk').hidden=true;}
function goChap(i){if(busy)return;busy=1;closeP();CH=CHAP[i];thang=save.thang[CH.k]||0;tier=[1,4,7,10][Math.min(3,thang)];const d=YOKAI.find(q=>q.id===CH.k);
  const intro=thang?['Tao là '+d.n+'.','Tao vừa kiếm được chút đỉnh, vừa mạnh lên một chút.','…Khoan. Hôm nay mùng mấy?']:CH.intro;
  curtain([thang?'Tháng '+(thang+1):'Chap '+(i+1),...intro],()=>{busy=0;reset();mode='chap';ph='toi';const T=THEME[CH.th];
   L={th:CH.th,len:1720,lo:24,hi:760,rock:CH.boss||d.boss?[[470,48],[690,48]]:[[430+R()*60,48]],orn:[[T.trees[0],-30],['torii',60],['lamp',250],['jizo',310],[T.trees[1],350],[T.trees[2],560],['lamp',760],[T.trees[0],860],['jizo',1000],[T.trees[1],1060],['lamp',1290],[T.trees[2],1330],['torii',1540]]};
   {const n=CHAP.indexOf(CH),big=['maple','maple2','pine'];let j=0;L.orn=L.orn.map(([k,x])=>big.includes(k)?[T.trees[(j++*2+n)%T.trees.length],x+(n*67+j*41)%130-65]:[k,x]).filter(([k,x])=>!(big.includes(k)&&(LAND[CH.k]||[]).some(([q,X])=>!['lamp','bia','kiem','ao','mieu'].includes(q)&&Math.abs(X-x-20)<95)));if(!CH.boss&&!d.boss)L.rock[0][0]+=(n*53)%120-50;}
   L.orn.push(...(LAND[CH.k]||[]));L.orn.push(['lily',215],['lily',520],['lily',960],['lily',1200],['lily',1480]);
   if(d.boss)L.rock=[[430,48],[720,48]];
   P.x=70;P.d=1;cam=0;dark=darkT=.22;const hp=Math.round(CH.hp*(1+thang*.7));
   M={k:CH.k,d,boss:d.boss,x:600,y:SC.G,vx:0,vy:0,hp,max:hp,mood:1,t:0,hit:0,dir:-1,st:'cho',a:0,gap:1.2,sink:0,vis:1};E=[M];
   if(!thang)runner={x:560,look:Object.fromEntries(Object.keys(LOOK).map(k=>[k,Math.floor(R()*LOOK[k].length)])),t:0,c:{}};if(runner){runner.look.weapon=0;}
   SND.dark(0);ui();warm();run(moDau());});}
/* mốc cảnh riêng của từng con */
const LAND={den:[['lamp',440],['lamp',580],['mieu',1130]],dudu:[['leu',640],['bia',1180]],meo:[['mieu',520],['bamboo',650],['bamboo',820],['bamboo',1240]],quy:[['bia',330],['kiem',520],['leu',1090]],kappa:[['cau',590],['ao',400],['ao',760],['bamboo',860],['bamboo',1180]],tuyet:[['mieu',560],['leu',1100]],nhen:[['mang',470],['bamboo',640],['mang',1090],['bia',1240]],chon:[['quay',560],['lamp',700],['leu',1120]],thien:[['mieu',520],['torii',640],['bamboo',820],['torii',1110]],xuong:[['kiem',300],['bia',420],['kiem',620],['bia',760],['kiem',1080],['bia',1200],['kiem',1400]]};
function* moDau(){yield .5;if(runner){hTalkRun('Có maaaaa!');mSay('Ha ha ha! Chạy đi!',2.6);yield 2.4;}mSay(thang?'Ủa… lại là mày?!':CH.khoe,2.6);}
let runT='',runS=0;const hTalkRun=t=>{runT=t;runS=2.4;};
/* bật mí nỗi sợ: đèn tắt, quỷ bỏ chạy đi trốn */
function* so(){ph='so';P.lock=1;pro=[];M.st='dung';M.mood=1;P.pow=0;ui();mSay(CH.nghi,2.4);yield 1.9;SND.creak();darkT=.86;SND.dark(1);yield .35;darkT=.3;yield .3;darkT=.74;L.th='mau';M.mood=2;SND.bell();yield 1.3;hSay(any(DAN.slice(0,1).concat(thang?DAN[5]:DAN[4])),1.8);yield 1.4;mSay('Á Á Á Á!',1.4);SND.cry();
  M.dir=1;M.st='chay';while(M.x<P.x+W*.75){M.x+=230/60;if(R()<.3)dust(M.x-20,SC.G);yield 0;}
  const b=940,n=4,at=Math.floor(R()*n);spots=Array.from({length:n},(_,i)=>({x:b+i*165+rr(-20,20),here:i===at,t:0,open:0}));L.hi=1690;M.x=spots[at].x;M.y=SC.G;M.sink=M.boss?96:58;M.st='tron';ph='tim';P.lock=0;ui();hSay('Trốn hả?',2);yield 2.4;say('Nghe tiếng tim đập mà tìm. Đánh vào bụi cây.');}
function* bat(){P.lock=1;ph='pov';mSay('',0);pro=[];yield .25;pov={t:0,line:any(DAN.slice(2,5))};while(pov)yield 0;
  M.st='dung';M.sink=0;M.mood=2;L.lo=Math.max(24,M.x-330);L.hi=Math.min(1690,M.x+330);if(M.x+120>L.hi)L.lo-=60;P.x=M.x-62;P.d=1;M.vy=-190;M.dir=-1;spots=[];darkT=.5;mSay(CH.tron,2.2);yield 1.5;P.lock=0;ph='cuoi';M.st='cho';M.gap=.6;}
function* thu(){ph='thu';P.lock=1;pro=[];M.st='dung';M.mood=0;M.y=SC.G;darkT=.42;SND.dark(0);yield 1.1;SND.cry();yield .7;P.act='idle';P.d=M.x>P.x?1:-1;hSay(DOI[0],2.2);yield 1.2;xin=0;P.lock=2;ui();say('Bấm đánh để lắc cho rơi tiền');}
function* xong(){P.lock=1;ph='xong';hSay('Tháng sau chị ghé.',2.4);yield 2.4;const first=!save.thang[CH.k];save.thang[CH.k]=(save.thang[CH.k]||0)+1;if(first)save.ch=Math.max(save.ch,CHAP.indexOf(CH)+1);taken={};store();const end=first?[CH.het,M.d.n+' đã vào sổ.']:['Tháng này thu đủ.','Tháng sau lại tới.'];
  if(first&&save.ch===CHAP.length)end.push('Ngọn núi này giờ yên lắm. Không con quỷ nào dám ngủ ngon.');busy=1;curtain(end,()=>{busy=0;goHome();});while(true)yield 1;}
function* thua(){P.lock=1;ph='thua';hSay('Bực rồi nha. Về uống trà đã.',2.4);mSay('Hả? Tao… tao thắng hả?',2.4);yield 2.5;busy=1;curtain(['Đêm đó nó không dám ngủ.','Nó biết con nhóc sẽ quay lại.'],()=>{busy=0;goHome();});while(true)yield 1;}
/* ---- nhà ---- */
function goHome(){reset();mode='home';ph='home';CH=null;M=null;darkT=dark=.12;const own=CHAP.filter(c=>save.thang[c.k]);
  L={th:'tim',lo:24,hi:HOME.LEN-24,len:HOME.LEN,orn:HOME.orn,rock:null};P.x=88;P.d=1;cam=0;
  E=own.map((c,i)=>{const d=YOKAI.find(q=>q.id===c.k),x=HOME.at[c.k];return{k:c.k,d,c,boss:d.boss,x,hx:x,y:SC.G,vx:0,vy:0,mood:0,t:i*.6,hit:0,dir:-1,sink:d.boss?34:0,culi:1,left:3-(taken[c.k]||0)};});
  SND.dark(0);ui();const q=E.flatMap(e=>Array.from({length:8},(_,f)=>[e.k,f,0,1]));idle(q,a=>yo(...a));if(!save.ch&&!Object.keys(save.thang).length)say('Ra cửa để lên núi');}
const STA=[[52,'Lên núi','map'],[184,'Chế đồ','craft'],[302,'Thay đồ','wear']];
const near=()=>mode==='home'?STA.find(s=>Math.abs(P.x-s[0])<44):null;
function idle(q,f){const run=()=>{const t=performance.now();while(q.length&&performance.now()-t<6)f(q.shift());if(q.length)setTimeout(run,16);};setTimeout(run,60);}
function warm(){if(!CH)return;const k=CH.k,t=tier;idle([...[1,2,0].flatMap(m=>Array.from({length:8},(_,f)=>()=>yo(k,f,m,t))),...Object.entries(KEYS).flatMap(([a,n])=>Array.from({length:n},(_,i)=>()=>{hero(a,i);shade(a,i);})),()=>{face=face||drawScare(look);},()=>{const h=theme('mau');h&&sky('mau');}],f=>f());}
/* ---- hành động ---- */
const dust=(x,y,c)=>parts.push({x:x+rr(-5,5),y:y-1,vx:rr(-20,20),vy:-R()*30,l:.4,c:c||'#8a7494',s:2});
const spray=(x,y,n,cs)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-70,70),vy:-80-R()*90,l:.9,c:any(cs),s:2,g:1});};
function jump(){if(P.lock||mode==='boot')return;if(P.air<2){P.vy=P.air?-215:-250;P.air++;SND.jump();for(let i=0;i<5;i++)dust(P.x,P.y);}}
function dash(){if(!P.lock&&P.cool<=0){P.dash=.2;P.cool=.55;P.vy=0;P.inv=Math.max(P.inv,.28);SND.slash();}}
const DUR=[.34,.34,.52,.4];
function hit(){if(P.lock===1||mode==='boot')return;if(P.act==='hit'&&P.t<DUR[look.weapon]*.75)return;
  P.act='hit';P.t=0;P.done=0;P.sup=ph==='cuoi'&&P.pow>=100?1:0;if(P.sup){P.pow=0;ui();}}
const MULT=[1,1.3,2.15,1],GM=[1,1.3,1.65,2.1];
function strike(){
  if(P.lock===2){lac();return;}
  const w=look.weapon,sup=P.sup;let armed=1;
  if(w&&!sup&&mode==='chap'){if(save.dan<=0){if(save.bua>0){save.bua--;save.dan=25;say('Dán lá bùa mới');}else armed=0;}if(armed)save.dan--;ui();}
  if(w)fx.push({k:w===3?'hit':'sl',x:P.x+P.d*(w===3?46:26),y:P.y-32,t:0,d:P.d});if(w===3){SND.gun();if(armed)fx.push({k:'ban',x:P.x+P.d*44,y:P.y-33,t:0,d:P.d});}else if(w)SND.slash();else SND.miss();
  const reach=[50,76,68,270][w];let ok=0;
  if(ph==='tim'){for(const s of spots){const dx=(s.x-P.x)*P.d;if(dx<-20||dx>Math.min(reach,76)+16)continue;s.t=.5;SND.hit();spray(s.x,SC.G-30,8,['#3a6a56','#5a8a5a']);if(s.here)run(bat());else if(!s.open){s.open=1;hSay(any(['Không phải ở đây.','Ồ, trống.','Vậy là bụi kia.']),1.5);}return;}return;}
  for(const e of E){if(e.st==='chay'||e.vis===0)continue;const wd=e.boss?56:20,dx=(e.x-P.x)*P.d;if(dx<-wd||dx>reach+wd||Math.abs(e.y-P.y)>(e.boss?130:70))continue;ok=1;
    if(!armed){fx.push({k:'puff',x:e.x-P.d*10,y:P.y-34,t:0});say('Hết bùa rồi, chém xuyên qua luôn. Đổi sang tay không đi!');break;}
    deal(e,sup);break;}
  if(ok&&armed)SND.hit();}
function deal(e,sup){const w=look.weapon;e.hit=.15;stop=sup?.16:w===2?.08:.05;shake=calm?0:sup?9:w===2?5:3;fx.push({k:sup?'big':'hit',x:e.x-P.d*(e.boss?44:16),y:P.y-34,t:0});
  if(e.culi){e.vx=P.d*70;if(e.left>0){e.left--;taken[e.k]=(taken[e.k]||0)+1;gain(e.k,1);save.xu+=2;store();ui();spray(e.x,SC.G-40,6,['#ffd66a','#f2e2b0']);SND.coin();e.say=any(e.c.xin);}else e.say='Dạ hết sạch rồi. Chị lên núi đi, em mọc lại…';e.sT=2.4;return;}
  if(ph!=='toi'&&ph!=='cuoi')return;
  const n=Math.round((8+level()*2.1)*MULT[w]*GM[save.gear[w]]*rr(.9,1.1));if(!e.boss)e.vx=P.d*(sup?230:w===2?110:55);if(w===2&&e.st==='bao'&&R()<.45){e.st='cho';e.gap=.7;}
  if(sup){SND.big();e.hp=0;e.vx=P.d*(e.boss?0:120);e.vy=e.boss?0:-160;spray(e.x,SC.G-60,16,['#ffd66a','#ee5a24','#fff6d0']);run(thu());return;}
  e.hp=Math.max(1,e.hp-n);if(R()<.3)spray(e.x,e.y-50,3,['#9fdcff']);
  if(ph==='toi'&&e.hp<=e.max*.55){run(so());return;}
  if(ph==='cuoi'){P.pow=Math.min(100,P.pow+Math.max(7,130*n/(e.max*.55)));if(e.hp<=1)P.pow=100;if(P.pow>=100&&!e.told){e.told=1;hSay('Đấm một cái nữa thôi nha.',2);SND.bell();}ui();if(R()<.25)mSay(any(['Đau! Đau!','Tao đầu hàng mà!','Cứu với!','Có ai không?!']),1.4);}}
/* lắc cho rơi tiền */
function lac(){SND.coin();M.hit=.1;M.vx=P.d*30;shake=calm?0:3;const pay=xin%2===0,n=1;if(pay)gain(CH.k,n);save.xu+=3+CHAP.indexOf(CH)+thang*3;store();ui();spray(M.x,SC.G-46,9,['#ffd66a','#f0c040','#f2e2b0']);
  if(xin%2===0)mSay(CH.xin[Math.min(2,xin/2)],2.2);else hSay(DOI[Math.min(3,1+(xin>>1))],1.8);xin++;if(xin>=6)run(xong());}
function gain(k,n){save.mat[k]=(save.mat[k]||0)+n;save.seen[k]=1;}
function hurtP(dx){if(P.inv>0||P.lock)return;P.inv=1.1;P.hp--;P.show=2.4;P.pow=Math.max(0,P.pow-25);P.vx=dx*230;P.vy=-120;P.air=1;shake=calm?0:4;SND.hurt();ui();if(P.hp<=0)run(thua());}
/* ---- đòn của quỷ ---- */
const DMGR=m=>m.boss?52:24;
const ATK={
 *lao(m,f){m.dir=P.x>m.x?1:-1;yield* bao(m,f?.4:.6);m.st='lao';for(let t=0;t<.38;t+=1/60){m.vx=m.dir*(f?330:280);if(R()<.5)dust(m.x,SC.G);if(Math.abs(P.x-m.x)<DMGR(m)&&P.y>m.y-58)hurtP(m.dir);yield 0;}m.vx=0;},
 *nhay(m,f){yield* bao(m,f?.35:.55);m.st='nhay';const T=.82,tx=cl(P.x,L.lo+30,L.hi-30);m.vy=-640*T/2;m.vx=0;m.fly=(tx-m.x)/T;yield T*.6;while(m.y<SC.G||m.vy<0)yield 0;m.fly=0;shake=calm?0:5;SND.big();for(let i=0;i<8;i++)dust(m.x+rr(-20,20),SC.G);if(Math.abs(P.x-m.x)<30&&P.y>SC.G-50)hurtP(P.x>m.x?1:-1);for(const d of [-1,1])pro.push({k:'song',x:m.x+d*20,y:SC.G-8,vx:d*150,vy:0,l:1.3,d});yield .25;},
 *ban(m,f){m.dir=P.x>m.x?1:-1;yield* bao(m,f?.35:.55);m.st='ban';for(let i=0;i<(f?4:3);i++){const hi=i%2;pro.push({k:CH.ps,x:m.x+m.dir*(m.boss?60:26),y:SC.G-(hi?62:24),vx:m.dir*(f?185:155),vy:0,l:3,d:m.dir,w:hi});SND.miss();yield f?.32:.42;}},
 *mua(m,f){yield* bao(m,f?.4:.6);m.st='ban';for(let i=0;i<(f?7:5);i++){pro.push({k:CH.ps,x:cl(P.x+(i?rr(-80,80):0),L.lo,L.hi),y:-10-ex*.3,vx:0,vy:0,ay:300,l:3,d:1,mark:1});yield f?.18:.26;}yield .5;},
 *song(m,f){yield* bao(m,.6);m.st='ban';shake=calm?0:7;SND.big();const d=P.x>m.x?1:-1;for(let i=0;i<(f?3:2);i++){pro.push({k:'song',x:m.x+d*50,y:SC.G-8,vx:d*170,vy:0,l:3,d});yield .55;}}
};
function* bao(m,t){m.st='bao';SND.creak();yield t;}
let act=null,aw=0;
function brain(m,dt){const f=ph==='cuoi';
  if(m.st==='cho'){act=null;const dx=P.x-m.x,a=Math.abs(dx);m.dir=dx>0?1:-1;if(ph==='toi'&&a>230&&!m.woke)return;m.woke=1;if(!m.boss&&a>70)m.x+=m.dir*(f?46:30)*dt*(f&&Math.sin(m.t*2)<0?-.6:1);m.gap-=dt;if(m.gap<=0&&!P.lock&&a<330){act=ATK[any(CH.atk)](m,f);aw=0;m.st='bao';}return;}
  if(act){aw-=dt;let n=0;while(aw<=0&&act&&n++<4){const r=act.next();if(r.done){act=null;m.st='cho';m.gap=(f?.55:1.15)*Math.max(.6,1-CHAP.indexOf(CH)*.03-thang*.08);}else{aw+=r.value||0;if(!r.value)break;}}if(aw<0)aw=0;}}
/* ---- bước thời gian ---- */
function step(dt){
  time+=dt;if(stop>0){stop-=dt;return;}
  if(script){wait-=dt;let n=0;while(script&&wait<=0&&n++<3){const s=script,r=s.next();if(script!==s){wait=0;break;}if(r.done){script=null;break;}wait=r.value||0;if(!r.value)break;}}
  if(pov){pov.t+=dt;povSound();if(pov.t>5.3)pov=null;return;}
  P.t+=dt;P.cool-=dt;P.inv-=dt;P.dash-=dt;P.show-=dt;mT-=dt;hT-=dt;runS-=dt;dark+=(darkT-dark)*Math.min(1,dt*7);
  const ax=P.lock?0:keys.r-keys.l,dur=DUR[look.weapon];
  if(P.dash>0){P.vx=P.d*330;P.act='dash';if(R()<.5)dust(P.x,P.y-20,'#c8a8f0');}
  else{const atk=P.act==='hit'&&P.t<dur;P.vx+=(ax*(atk&&!P.air?35:mode==='home'?172:128)-P.vx)*Math.min(1,dt*(P.inv>.8?4:14));if(ax&&!atk)P.d=ax;P.vy+=640*dt;if(!atk){const a=P.air?'jump':ax?'run':'idle';if(a!==P.act){P.act=a;P.t=0;}}
    if(P.act==='run'){P.step-=dt;if(P.step<=0){P.step=.3;SND.geta(ph==='tim'?.2:.09);}}}
  P.x=cl(P.x+P.vx*dt,L.lo,L.hi);const o={x:P.x,y:P.y};if(P.dash<=0)P.y+=P.vy*dt;const f=FL(o);if(P.vy>=0&&P.y>=f){if(P.air&&P.vy>120)SND.geta(.12);P.y=f;P.vy=0;P.air=0;}else if(P.y<f-2&&!P.air)P.air=1;
  if(P.act==='hit'&&!P.done&&P.t>dur*.28){P.done=1;strike();}
  for(const e of E){e.t+=dt;e.hit-=dt;e.sT=(e.sT||0)-dt;e.vx*=Math.pow(.002,dt);if(e.st!=='chay')e.x+=(e.vx+(e.fly||0))*dt;if(e.vy||e.y<SC.G){e.vy+=640*dt;e.y+=e.vy*dt;if(e.y>=SC.G){e.y=SC.G;e.vy=0;}}
    if(e.culi)e.x+=(e.hx-e.x)*dt*2;else if(e.st!=='tron'&&e.st!=='chay')e.x=cl(e.x,L.lo+(e.boss?70:20),L.hi-(e.boss?70:20));}
  if(M&&mode==='chap'&&(ph==='toi'||ph==='cuoi'))brain(M,dt);
  if(ph==='tim'){const q=Math.abs(P.x-M.x);heartT-=dt;if(heartT<=0){heartT=cl(q/420,.42,1.3);SND.heart(cl(1-q/620,.06,.75));const s=spots.find(s=>s.here);if(s&&q<240)s.t=.22;if(q<130&&R()<.5)mSay(any(['…','(nín thở)','đừng thấy tao đừng thấy tao']),1);}}
  if(runner){runner.t+=dt;if(time&&runner.t>.8)runner.x-=170*dt;if(runner.x<-60)runner=null;}
  for(const q of pro){q.l-=dt;if(q.ay)q.vy+=q.ay*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const by=q.w?Math.sin(q.l*6)*3:0;if(!P.lock&&Math.abs(q.x-P.x)<13&&q.y+by>P.y-(q.k==='song'?6:54)&&q.y<P.y+4&&P.inv<=0){hurtP(q.vx?Math.sign(q.vx):P.d*-1);q.l=0;}if(q.ay&&q.y>SC.G-6){q.l=0;for(let i=0;i<4;i++)dust(q.x,SC.G);}}pro=pro.filter(q=>q.l>0);
  fx.forEach(q=>q.t+=dt);fx=fx.filter(q=>q.t<(q.k==='big'?.26:q.k==='ban'?.32:.17));for(const q of parts){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=320*dt;}parts=parts.filter(q=>q.l>0);
  if(mode==='chap'&&parts.length<70&&R()<dt*(L.th==='tuyet'?26:5))parts.push({x:cam+R()*(W+80),y:-ex+R()*(ex+60),vx:-18-R()*16,vy:L.th==='tuyet'?24+R()*16:12+R()*10,l:9,c:L.th==='tuyet'?any(['#fff','#c4d6ea']):L.th==='mau'?any(['#7a1a24','#4a1020']):any(['#d8602e','#c8402e','#e8a83e']),s:2});
  const lead=ph==='thu'||ph==='xong'?(M.x+P.x)/2-W*.5:P.x-W*(W<240?.36:.4)+P.d*14,tx=cl(lead,0,Math.max(0,L.len-W));cam+=(tx-cam)*Math.min(1,dt*6);shake*=Math.pow(.0005,dt);
  const n=near();if(n!==step.n){step.n=n;$('use').hidden=!n;if(n)$('use').textContent=n[1];}
}
/* ---- nhìn bằng mắt con quỷ ---- */
/* con đường đền nhìn từ bụi cây */
function povBg(W,H){const c=mkc(W,H),q=c.getContext('2d'),hz=Math.round(H*.6),T=theme('mau'),R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.round(h));};const sk=sky('mau');q.drawImage(sk,0,Math.min(0,hz-SC.G-ex+20));q.drawImage(T.far,-40,hz-SC.G+16);q.drawImage(T.near,-90,hz-SC.G+4);if(W>400)q.drawImage(T.near,422,hz-SC.G+4);
  for(let y=hz;y<H;y++){const k=(y-hz)/(H-hz);R(0,y,W,1,k<.12?'#2a1024':k<.4?'#200c1c':'#180914');for(let x=0;x<W;x+=1)if(bay(x,y)<.13&&((x*7+y*13)%11)<4)R(x,y,2,1,'#3a1830');const w=10+k*W*.5,s=Math.floor(Math.pow(k,.45)*9);R(W/2-w,y,w*2,1,s%2?'#4a2a3c':'#553246');R(W/2-w,y,2+k*4,1,'#7a4454');R(W/2+w-2-k*4,y,2+k*4,1,'#2a1424');if(Math.floor(Math.pow((y+1-hz)/(H-hz),.45)*9)!==s)R(W/2-w,y,w*2,1,'#2a1424');}
  const put=(k,x,y,z)=>{const a=prop(k);q.drawImage(a,Math.round(x-a.width*z/2),Math.round(y-a.height*z),a.width*z,a.height*z);},gl=(x,y,z)=>{q.globalCompositeOperation='lighter';q.drawImage(glo('l',46,'#ff9d3c'),x-46*z,y-46*z,92*z,92*z);q.globalCompositeOperation='source-over';};
  put('torii',W/2,hz+7,1);for(const [d,z,y] of [[34,.5,.04],[Math.min(74,W*.3),1,.17],[Math.min(150,W*.47),2,.46]])for(const s of [-1,1]){const Y=hz+(H-hz)*y;put('lamp',W/2+s*d,Y,z);gl(W/2+s*d,Y-39*z,z);}
  q.fillStyle='#50081855';q.fillRect(0,0,W,H);return c;}
let povK=-1;function povSound(){const k=Math.floor(pov.t/.42);if(k!==povK){povK=k;if(pov.t<3.6)k%2?SND.geta(.1+pov.t*.09):SND.heart(.2+pov.t*.13);}if(!pov.boo&&pov.t>4){pov.boo=1;SND.sting();}}
function drawPov(){const H=cv.height,t=pov.t;g.setTransform(1,0,0,1,0,0);g.fillStyle='#060208';g.fillRect(0,0,W,H);
  if(t<3.45){const k=Math.floor(t/.86),u=(t%.86)/.86;if(u>.2&&u<.86){const sc=[1,2,3,5][k],c=shade('idle',0);g.drawImage(memo(bg,'pov',()=>povBg(W,H)),0,0);
      const fy=[.655,.72,.86,1.3][k]*H;g.fillStyle='#07030acc';g.fillRect(Math.round(W/2-15*sc),Math.round(fy-2*sc),30*sc,3*sc);g.drawImage(c,Math.round(W/2-58*sc),Math.round(fy-98*sc),c.width*sc,c.height*sc);}
    const j=calm?0:Math.round(Math.sin(time*34));g.drawImage(memo(bg,'povL',()=>buildLeaves(W+8,H+8)),j-4,-4);}
  else if(t>4){const f=face||(face=drawScare(look)),z=Math.max(W/370,H*.6/178,Math.min(W/215,H/215)),j=calm?0:Math.max(0,1-(t-4)*1.6)*8,s=z*(1+Math.min(.12,(t-4)*.1));g.fillStyle='#2a0410';g.fillRect(0,0,W,H);for(let i=0;i<26;i++){const a=i/26*6.283+(calm?0:Math.floor(t*12)*.1),r=Math.max(W,H);g.fillStyle='#4a0a18';g.beginPath();g.moveTo(W/2,H/2);g.lineTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);g.lineTo(W/2+Math.cos(a+.1)*r,H/2+Math.sin(a+.1)*r);g.fill();}
    g.imageSmoothingEnabled=false;g.drawImage(f,Math.round(W/2-186*s+rr(-j,j)),Math.round(H*.43-126*s+rr(-j,j)),Math.round(340*s),Math.round(300*s));}
  const h=$('htalk');h.hidden=t<4.35;if(t>4.35){if(h.textContent!==pov.line)h.textContent=pov.line;h.style.transform=`translate(${stage.clientWidth*(W>H?.83:.5)}px,${stage.clientHeight*.97}px) translate(-50%,-100%)`;h.classList.add('to');}}
/* ---- vẽ ---- */
const tile=(c,k,y)=>{let x=-Math.floor(cam*k)%512;if(x>0)x-=512;for(;x<W;x+=512)g.drawImage(c,x,y);};
function bubble(el,t,on,x,y){if(!on||!t){el.hidden=true;return;}el.hidden=false;if(el.textContent!==t)el.textContent=t;const k=S/(window.devicePixelRatio||1),hw=el.offsetWidth/2+6;el.style.transform=`translate(${Math.round(cl((x-cam)*k,hw,Math.max(hw,stage.clientWidth-hw)))}px,${Math.round(Math.max(96,(oy+y)*k))}px) translate(-50%,-100%)`;}
const TREO={ke:-32,tranh:-32,cuaso:-32};
function draw(){
  if(!L)return;$('play').classList.toggle('pov',!!pov);if(pov){$('talk').hidden=true;$('rtalk').hidden=true;drawPov();return;}$('htalk').classList.remove('to');
  const H=cv.height,sx=Math.round((R()-.5)*shake),sy=Math.round((R()-.5)*shake),C=Math.round(cam);g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0c0814';g.fillRect(0,0,W,H);g.setTransform(1,0,0,1,sx,oy+sy);
  {g.drawImage(sky(L.th),0,-ex);const T=theme(L.th);tile(T.far,.08,0);tile(T.mid,.25,0);tile(T.near,.5,0);const wd=Math.floor(time*7);if(mode==='chap'){g.drawImage(T.fog,-(wd+C*.6|0)%512,SC.G-74);g.drawImage(T.fog,512-(wd+C*.6|0)%512,SC.G-74);}}
  if(mode==='home')g.drawImage(memo(bg,'room',()=>buildHome(SC.H+low+4,ex,theme('tim').ground)),-C,-ex);
  for(const [k,x] of L.orn){const c=propT(k),X=x-C;if(X>W||X+c.width<0)continue;g.drawImage(c,X,SC.G-c.height+(mode==='home'?(x>HOME.END?4:TREO[k]?TREO[k]:0):4));}
  if(L.rock)for(const [x,h] of L.rock)g.drawImage(propT('ledge'),Math.round(x)-C-2,SC.G-h-8);
  if(mode==='home')for(const [x,y] of HOME.lamp)g.drawImage(prop('denTreo'),x-C-12,y);
  const f8=Math.floor;
  const mon=e=>{const X=Math.round(e.x-C);if(X<-130||X>W+130)return;const f=f8(e.t*(e.mood===2?14:e.mood?8:5))%8;let c=yo(e.k,f,e.mood,e.culi?1:tier);if(e.hit>.06)c=white(c);const w=e.st==='bao'?Math.round(Math.sin(time*70)*2):e.mood===2?Math.round(Math.sin(time*46)):0,ax=e.boss?100:YK.X,ay=e.boss?168:YK.Y;
    g.save();g.translate(X+w,Math.round(e.y+e.sink));if(e.dir>0)g.scale(-1,1);g.drawImage(c,-ax,-ay);g.restore();};
  for(const e of E)if(e.boss||e.sink)mon(e);
  if(mode==='home')for(const [k,x] of HOME.front)g.drawImage(prop(k),x-C,SC.G-prop(k).height+4);
  for(const s of spots){s.t-=1/60;const j=s.t>0?Math.round(Math.sin(time*60)*2):0;g.drawImage(propT('bush'),Math.round(s.x)-C-38+j,SC.G-42);}
  if(mode==='chap')tile(theme(L.th).ground,1,SC.G-8);else if(E.some(e=>e.boss)){const r=memo(bg,'room',()=>0);g.drawImage(r,0,SC.G+ex+3,L.len,SC.H-SC.G+low+1,-C,SC.G+3,L.len,SC.H-SC.G+low+1);}
  if(mode==='chap'&&low>40){g.fillStyle='#1b1230';g.fillRect(-8,SC.G+86,W+16,low);}
  g.globalCompositeOperation='lighter';for(const [k,x] of L.orn)if(k==='lamp'&&dark<.6&&mode==='chap'){g.globalAlpha=.8+Math.sin(time*7+x)*.12;g.drawImage(glo('l',46,'#ff9d3c'),x-C-24,SC.G-80);}if(mode==='home')for(const [x,y] of [...HOME.lamp,[471,SC.G-60]]){g.globalAlpha=.62+Math.sin(time*5+x)*.06;g.drawImage(glo('h',74,'#c8763a'),x-C-74,y-48);}if(ph==='thu'||ph==='xong'){const x=Math.round((M.x+P.x)/2-C);g.globalAlpha=.5;g.drawImage(memo(props,'soi',()=>paint(190,300,(a,b)=>{const w=34+b*.2,k=1-Math.abs(a-95)/w;return k>0&&k*1.6>bay(a,b)?[150,70,60,b>296?0:54]:null;})),x-95,SC.G-292);}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const sh=(x,w)=>{g.fillStyle='#150d1c66';g.fillRect(Math.round(x-w),SC.G+1,w*2,2);g.fillRect(Math.round(x-w*.7),SC.G+3,Math.round(w*1.4),1);};
  for(const e of E)if(!e.boss&&!e.sink){sh(e.x-C,24);mon(e);}
  if(runner){const q=runner,k=f8(q.t*17)%10,c=q.t<.8?memo(q.c,'i',()=>drawHero(q.look,'idle',0).canvas()):memo(q.c,'r'+k,()=>drawHero(q.look,'run',k).canvas());sh(q.x-C,13);g.save();g.translate(Math.round(q.x-C),SC.G-HERO.Y);g.scale(-1,1);g.drawImage(c,-HERO.X,0);g.restore();}
  if(mode==='chap'){const f=theme(L.th).fog,q=((Math.floor(time*13)+C)%512+512)%512;g.drawImage(f,-q,SC.G-32);g.drawImage(f,512-q,SC.G-32);}
  /* bóng tối: chỉ chừa quanh con quỷ đang hoảng */
  if(dark>.03){g.fillStyle=`rgba(10,3,14,${dark*.82})`;g.fillRect(-10,-oy-10,W+20,H+20);}
  if(ph==='tim'||ph==='so'&&dark>.5){const m=E[0];for(const e of [m]){const X=Math.round(e.x-C);if(ph==='tim'&&Math.abs(P.x-e.x)<150){g.globalAlpha=.55;const y=SC.G-78;g.fillStyle='#fff8ea';const bl=f8(time*1.3)%4===0?1:3;g.fillRect(X-9,y+40,5,bl);g.fillRect(X+4,y+40,5,bl);g.globalAlpha=1;}}}
  const F={idle:[8,7],run:[10,17],jump:[2,1],dash:[2,12],hit:[6,6/DUR[look.weapon]]}[P.act];let f=f8(P.t*F[1]);f=P.act==='jump'?(P.vy<0?0:1):P.act==='hit'?Math.min(5,f):f%F[0];
  const spook=mode==='chap'&&dark>.45&&ph!=='thu'&&ph!=='xong',Hc=spook?shade(P.act,f):hero(P.act,f),me=(c,x)=>{g.save();g.translate(Math.round(x),Math.round(P.y)-HERO.Y);if(P.d<0)g.scale(-1,1);g.drawImage(c,-HERO.X,0);g.restore();};
  sh(P.x-C,13);if(spook){g.globalCompositeOperation='lighter';g.drawImage(glo('r',40,'#a01c28'),Math.round(P.x-C)-40,Math.round(P.y)-80);g.globalCompositeOperation='source-over';}
  if(P.inv<=0||P.dash>0||P.lock||f8(time*16)%2){if(P.dash>0){g.globalAlpha=.35;me(Hc,P.x-C-P.d*14);me(Hc,P.x-C-P.d*28);g.globalAlpha=1;}me(Hc,P.x-C);
    if(spook&&Math.abs(P.vx)>40){const [hx,hy]=hero(P.act,f).head;g.fillStyle='#ff4a3099';g.fillRect(Math.round(P.x-C+P.d*(hx-HERO.X))-(P.d>0?16:0),Math.round(P.y)-HERO.Y+hy+1,16,1);}}
  for(const q of pro){const c=shotI(q.k),y=q.y+(q.w?Math.sin(q.l*6)*3:0);if(q.mark){g.fillStyle='#ff4a3088';const r=5+f8(time*10)%3;g.fillRect(Math.round(q.x-C-r),SC.G+1,r*2,2);}g.save();g.translate(Math.round(q.x-C),Math.round(y));if(q.d<0)g.scale(-1,1);g.drawImage(c,-12,-12);g.restore();}
  const at=(c,x,y,d=1)=>{g.save();g.translate(Math.round(x-C),Math.round(y));if(d<0)g.scale(-1,1);g.drawImage(c,-(c.width>>1),-(c.height>>1));g.restore();};
  for(const q of fx){if(q.k==='ban'){const x=q.x-C+q.d*q.t*760;g.fillStyle='#ffc94a';g.fillRect(Math.round(x)-(q.d>0?14:0),Math.round(q.y)-1,14,3);g.fillStyle='#fffbe6';g.fillRect(Math.round(x),Math.round(q.y)-2,5,5);}else{const a=fxi(q.k);at(a[Math.min(a.length-1,q.t/.06|0)],q.x,q.y,q.d);}}
  if(ph==='cuoi'&&P.pow>=100){const a=time*5;for(let i=0;i<4;i++){g.fillStyle=i%2?'#ffc94a':'#ee5a24';g.fillRect(Math.round(P.x-C+Math.cos(a+i*1.57)*19),Math.round(P.y-28+Math.sin(a+i*1.57)*24),2,3);}}
  for(const q of parts){g.fillStyle=q.c;g.fillRect(Math.round(q.x-C),Math.round(q.y),q.s,q.s);}
  if(P.show>0&&mode==='chap'){const x0=Math.round(P.x-C)-17,y0=Math.round(P.y)-78;for(let i=0;i<5;i++){g.fillStyle='#150d1c';g.fillRect(x0+i*7-1,y0-1,7,7);g.fillStyle=i<P.hp?'#e8483a':'#4a2a38';g.fillRect(x0+i*7,y0,5,5);}}
  let e=M,t=mTalk,on=mT>0;if(mode==='home'){e=E.filter(q=>Math.abs(q.x-P.x)<70).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];on=!!e;t=e?(e.sT>0?e.say:e.c.lam):'';}
  bubble($('talk'),t,on&&e,e?e.x:0,e?SC.G-(e.boss?(e.sink?(e.culi?150:86):178):e.sink?66:e.k==='nhen'?88:114):0);bubble($('htalk'),hTalk,hT>0,P.x,P.y-74);bubble($('rtalk'),runT,runS>0&&runner,runner?runner.x:0,SC.G-70);
}
/* ---- màn mở đầu: cả đám quỷ chạy trối chết, khuôn mặt nhô lên sau núi ---- */
const CHAY=['den','kappa','chon','meo','quy','dudu','thien'];
function drawTitle(){const H=cv.height,T=theme('mau'),wide=W>H,low=wide?22:Math.round(H*.2),oy=H-low-SC.G,ex=Math.max(0,oy),t=calm?0:time;g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);{const k=sky('mau');g.fillStyle='#0a0412';g.fillRect(0,0,W,H);g.drawImage(k,0,Math.max(0,H-low+6-k.height));}g.setTransform(1,0,0,1,0,oy);cam=t*26;tile(T.far,.08,0);
  const f=face||(face=drawScare(look)),z=wide?H/240:Math.min(1,W/190),x=wide?W*.72:W*.47,y=(wide?H*.27:Math.min(H*.41,H-low-138))-50*z-oy+Math.round(Math.sin(t*.8)*3);g.drawImage(f,Math.round(x-186*z),Math.round(y-120*z),Math.round(340*z),Math.round(300*z));
  g.globalCompositeOperation='lighter';g.drawImage(memo(props,'gT',()=>glow(120,'#7a1420')),Math.round(x-120),Math.round(y-100));g.globalCompositeOperation='source-over';
  tile(T.mid,.25,18);tile(T.near,.5,14);{const q=Math.floor(t*30)%512;g.drawImage(T.fog,-q,SC.G-50);g.drawImage(T.fog,512-q,SC.G-50);}
  tile(T.ground,1,SC.G-8);
  const sp=78,n=CHAY.length,tot=Math.max(W+130,sp*n);CHAY.forEach((k,i)=>{const X=Math.round(((i*sp+t*64)%tot)-60),b=Math.abs(Math.sin(t*9+i*1.3))*7;g.fillStyle='#07030a88';g.fillRect(X-20,SC.G+1,40,2);g.save();g.translate(X,Math.round(SC.G-b));g.scale(-1,1);g.drawImage(yo(k,Math.floor(t*14+i)%8,2,1),-YK.X,-YK.Y);g.restore();});}
/* ---- màn đen kể chuyện ---- */
let skip=null;
function curtain(lines,done){const c=$('cap'),b=$('capt');c.hidden=false;c.classList.remove('off');b.replaceChildren();let i=0,j=0,tm,p=null,dead=0;const type=()=>{if(i>=lines.length){tm=setTimeout(fin,1500);return;}if(!p){p=document.createElement(i?'p':'h2');b.append(p);j=0;}
    if(j<lines[i].length){p.textContent=lines[i].slice(0,++j);if(j%2)SND.tick();tm=setTimeout(type,calm?4:34);}else{p=null;i++;tm=setTimeout(type,650);}};
  const fin=()=>{if(dead)return;dead=1;clearTimeout(tm);skip=null;done();c.classList.add('off');setTimeout(()=>{if(!skip)c.hidden=true;},420);};
  skip=()=>{if(i<lines.length){clearTimeout(tm);b.replaceChildren(...lines.map((l,k)=>Object.assign(document.createElement(k?'p':'h2'),{textContent:l})));i=lines.length;p=null;tm=setTimeout(fin,1300);}else fin();};type();}
/* ---- nút ---- */
function ui(){const c=mode==='chap';$('home').hidden=!c||ph==='xong'||ph==='thua';$('bh').classList.toggle('full',ph==='cuoi'&&P.pow>=100||P.lock===2);$('nbag').textContent=save.xu;const o=save.gear.map((v,i)=>i===0||v>0);[...$('slots').children].forEach((b,i)=>{b.hidden=!o[i];b.setAttribute('aria-pressed',look.weapon===i);});$('slots').hidden=o.filter(Boolean).length<2;$('ndan').hidden=!look.weapon;$('ndan').textContent=look.weapon?'Bùa: '+save.dan+(save.bua?' (+'+save.bua+' lá)':''):'';}
function closeP(){$('panel').hidden=true;}
const api={P,look:()=>look,setLook(l){look={...l};frames={};darkF={};face=null;try{localStorage.setItem(LK,JSON.stringify(look));}catch{}ui();if(mode==='home')idle(Object.entries(KEYS).flatMap(([a,n])=>Array.from({length:n},(_,i)=>[a,i])),a=>hero(...a));},
 save,store,ui,goChap,goHome,level,near,say,pick(i){if(i&&!save.gear[i])return;const l={...look,weapon:i};api.setLook(l);if(mode==='chap')warm();},step,draw,st:()=>({mode,ph,M,E,spots,pov,script:!!script,pro,L,xin,cam,W,S,dark}),keys,jump,dash,hit,open(){},busy:()=>busy};
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.033,(t-last)/1000||0);last=t;if(document.hidden||api.hold)return;if(!L){time+=dt;drawTitle();return;}if($('panel').hidden&&$('cap').hidden||pov)step(dt);else if(!$('panel').hidden)time+=dt;draw();}
const ro=new ResizeObserver(()=>{size();L?draw():drawTitle();});ro.observe(stage);
const hold=(id,k)=>{const b=$(id),off=()=>{keys[k]=0;};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[k]=1;});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,off);};
hold('bl','l');hold('br','r');for(const [i,f] of [['bj',jump],['bd',dash],['bh',hit]]){$(i).addEventListener('pointerdown',e=>{e.preventDefault();f();});$(i).addEventListener('click',e=>{if(e.detail===0)f();});}
$('use').addEventListener('click',()=>{const n=near();if(n)api.open(n[2]);});$('home').addEventListener('click',()=>{if(!busy&&mode==='chap'){pov=null;goHome();}});
$('cap').addEventListener('click',()=>{SND.start();skip&&skip();});addEventListener('pointerdown',()=>SND.start(),{capture:true});
stage.addEventListener('contextmenu',e=>e.preventDefault());
const K={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{SND.start();if(!$('cap').hidden){if(['Space','Enter','KeyJ','Escape'].includes(e.code)&&!e.repeat){e.preventDefault();skip&&skip();}return;}if(e.code==='Escape'){closeP();return;}if(!$('panel').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(K[e.code]){keys[K[e.code]]=1;e.preventDefault();return;}if(e.repeat)return;if((e.code==='Enter'||e.code==='KeyE')&&e.target.tagName!=='BUTTON'){const n=near();if(n){e.preventDefault();api.open(n[2]);}return;}
  const f={Space:jump,ArrowUp:jump,KeyW:jump,ShiftLeft:dash,KeyK:dash,KeyJ:hit,KeyX:hit}[e.code];if(f){if(e.code==='Space'&&e.target.tagName==='BUTTON')e.target.blur();f();e.preventDefault();}if(/^Digit[1-4]$/.test(e.code))api.pick(+e.code[5]-1);});
addEventListener('keyup',e=>{if(K[e.code])keys[K[e.code]]=0;});addEventListener('blur',()=>{keys.l=keys.r=0;});
size();requestAnimationFrame(loop);return api;})();
