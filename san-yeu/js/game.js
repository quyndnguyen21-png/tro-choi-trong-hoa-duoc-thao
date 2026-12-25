/* Săn yêu trên núi: chap, nhà, trốn tìm và thu tiền bảo kê */
const GAME=(()=>{
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),stage=$('stage'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=Math.random,rr=(a,b)=>a+R()*(b-a),any=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---- lưu ---- */
const KEY='san-yeu-save',SV={ch:0,thang:{},mat:{},seen:{},xu:0,bua:0,dan:0,gear:[0,0,0,0,1],ten:6,trang:{},viec:{},ngu:{},rk:{},co:{},theo:'',tron:'',chuyen:0,lanTron:0,than:{},detu:{},chom:{},noi:{},qua:{},nghe:{},pha:0,tuong:0,denM:0};
let save={...SV};try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in SV)if(typeof o[k]===typeof SV[k])save[k]=o[k];}catch{}
const moi=save.gear.length<5;if(moi)save.gear[4]=1;
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save));}catch{}};
const LK='san-yeu-look';let look={...LOOK0};try{const o=JSON.parse(localStorage.getItem(LK)||'{}');for(const k in look)if(Number.isInteger(o[k])&&LOOK[k]&&o[k]>=0&&o[k]<LOOK[k].length)look[k]=o[k];}catch{}
if(look.weapon&&!save.gear[look.weapon])look.weapon=0;
const CO=k=>CHAP.find(c=>c.k===k),SO=()=>CHAP.filter(c=>save.thang[c.k]).length;
/* hạng khó: tính theo số đứa đã vào sổ lúc gặp, nên đi vùng nào trước cũng được */
const hang=k=>save.thang[k]?(save.rk[k]??Math.min(9,CHAP.indexOf(CO(k)))):SO(),mau=q=>q<9?[90,125,165,215,275,345,425,515,630][q]:630+(q-8)*90;
const level=()=>1+save.ch+Object.values(save.thang).reduce((a,b)=>a+Math.max(0,b-1),0)*.5;
/* ---- hình đã vẽ, giữ lại ---- */
let W=360,S=3,ex=0,oy=0,low=0,frames={},darkF={},yk={},bg={},props={},shots={},face=null;
const memo=(o,k,f)=>o[k]||(o[k]=f());
const hero=(a,f)=>memo(frames,a+f,()=>{const s=drawHero(look,a,f),c=s.canvas({rim:'#a98be0',rimK:.35});c.head=s.head;return c;});
/* bóng đen mắt đỏ: con quỷ thấy nhân vật như vầy */
const shade=(a,f)=>memo(darkF,a+f,()=>{const s=hero(a,f),c=mkc(s.width,s.height),h=c.getContext('2d');h.drawImage(s,0,0);h.globalCompositeOperation='source-atop';h.fillStyle='#120610e0';h.fillRect(0,0,c.width,c.height);h.globalCompositeOperation='source-over';const [x,y]=s.head;h.fillStyle='#8a1420';h.fillRect(x-2,y,5,3);h.fillRect(x+5,y,4,3);h.fillStyle='#ff4a30';h.fillRect(x-1,y,3,3);h.fillRect(x+5,y,3,3);h.fillStyle='#fff0b0';h.fillRect(x,y+1,1,1);h.fillRect(x+6,y+1,1,1);return c;});
const yo=(k,f,m,t)=>{const dt=save.detu[k]&&t===1;return memo(yk,k+f+m+'_'+t+(dt?'d':''),()=>{const s=drawYokai(k,f,m,t);if(dt)no3(s,k,f);return s.canvas({rim:'#a98be0',rimK:.3});});};
/* chỗ thắt nơ riêng cho đứa nào đầu không nằm giữa */
const NOV={rong:[88,20],quy:[45,10],thien:[48,4],tuyet:[60,12],nhen:[34,44],kappa:[45,13],mada:[44,12]};
function no3(s,k,f){const d=YOKAI.find(q=>q.id===k),[a,b]=NOV[k]||CROWN[k]||d.cr,x=a-(NOV[k]?0:7),y=b-(NOV[k]?0:4)+Math.sin(f/8*6.283)*1.2,w=Math.sin(f/8*6.283)*1.5,z=d.boss?1.5:1,c='#e8483a';for(const [p,q] of [[-6,6],[5,7]])s.blob([[x-1.4*z,y],[x+1.4*z,y],[x+(p+2.4)*z+w,y+q*z,1],[x+(p-1.6)*z+w,y+(q-1)*z,1]],c,{bev:2});s.blob([[x,y],[x-9*z,y-5.4*z,1],[x-9*z,y+4*z,1]],c,{bev:3});s.blob([[x,y],[x+9*z,y-5.4*z,1],[x+9*z,y+4*z,1]],c,{bev:3});s.ell(x,y-.4,2.4*z,2.4*z,'#ffd66a',{});}
/* bốc thoại ngẫu nhiên, hết lượt mới lặp lại */
const tui={},boc=(key,L)=>{let b=tui[key];if(!b||!b.length){b=tui[key]=L.map((t,i)=>[R(),t]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);if(b.length>1&&b[b.length-1]===tui['_'+key])b.reverse();}return tui['_'+key]=b.pop();},cau=(k,t)=>boc(k+t,TINH[k][t]);
/* độ thân */
const bac=k=>bacCua(save.than[k]||0),tenQ=k=>YOKAI.find(q=>q.id===k).n;
function themThan(k,n){const a=bac(k),net=TINH[k].net;if(n>0&&net==='ninh')n*=1.5;if(n<0&&net==='nhat')n*=2;const o=save.than[k]||0;save.than[k]=cl(o+n,save.detu[k]?75:0,100);return bac(k)>a?bac(k):0;}
const monI=k=>memo(shots,'mon'+k,()=>{const s=new PX.Spr(24,24);MONVE[TINH[k].mon[1]](s);return s.canvas();});
const white=c=>c.wh||(c.wh=(()=>{const q=mkc(c.width,c.height),h=q.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#fff';h.fillRect(0,0,q.width,q.height);return q;})());
const prop=k=>memo(props,k,()=>(k==='maple2'?PROPS.maple(4):k==='denTreo'?PROPS.denTreo(DENMAU[save.denM][1]):PROPS[k]()).canvas(TRONG.has(k)?{}:{rim:'#8a6cc0',rimK:.3}));
const propT=k=>L.th!=='mau'&&CH&&CH.th==='tuyet'||CH&&CH.th==='tuyet'?memo(props,'sn'+k,()=>{const a=prop(k),c=mkc(a.width,a.height);c.getContext('2d').drawImage(a,0,0);return snowcap(c);}):prop(k);
const theme=t=>memo(bg,t,()=>{const T=THEME[t];return{far:buildFar(512,T),mid:(T.co?palmRow:pineRow)(512,5,150,60,T.mid.slice(0,3),22,T.mid[3]),near:(T.co?palmRow:pineRow)(512,9,168,84,T.near.slice(0,3),13,T.near[3]),ground:buildGround(512,T),fog:buildFog(T.far[5])};});
const sky=t=>memo(bg,'sky'+t,()=>buildSky(W,ex,THEME[t]));
const FXI={no:()=>drawBoom(),hit:()=>[burst(13,.2,['#d8431e','#f8b03c','#fff6d0']),burst(20,.5,['#d8431e','#f8b03c','#fff6d0']),burst(15,.9,['#f8b03c','#fff6d0'])],big:()=>[0,.3,.6,.9].map((k,i)=>burst(30+i*10,k,['#a81e2e','#ee5a24','#ffc94a','#fffbe6'])),sl:()=>[crescent(36,-2.2,.2,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-1.6,1.1,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-.4,1.3,['#3f78c8','#8fd6f4'])],puff:()=>[burst(12,.4,['#8a7a98','#c8bcd0']),burst(16,.8,['#8a7a98','#c8bcd0']),burst(10,.1,['#8a7a98','#a89ab0'])]};
const fxi=k=>memo(props,'fx'+k,FXI[k]);
/* thứ quỷ ném ra */
const SHOT={lua:s=>flame(s,12,18,15,.2,['#d8431e','#f59a2c','#ffe690']),maxanh:s=>flame(s,12,18,15,.2),gio:s=>{s.blob([[3,12],[12,5],[20,11],[14,17],[8,14]],'#c8d8e8',{bev:4});},da:s=>s.ell(12,12,8,7,'#7a6a78',{}),nuoc:s=>s.ell(12,12,7,7,'#58b4e0',{}),bang:s=>s.poly([[12,2],[17,12],[12,22],[7,12]],'#9ad4fa',{bev:4}),to:s=>{const q=s.ell(12,12,7.5,7,'#f0ecf4',{});s.fold(6,10,18,9,-1,q,1);s.fold(6,14,18,13,-1,q,1);},xu:s=>MATDRAW.xu(s),long:s=>s.blob([[2,12,1],[10,7],[21,11,1],[10,15]],'#4e5078',{bev:3}),xuong:s=>MATDRAW.xuong(s),phan:s=>{for(const [x,y,q] of [[9,13,6],[15,10,5],[14,16,4]])s.ell(x,y,q,q*.8,'#f8dce0',{});},la:s=>{const q=s.blob([[2,13,1],[9,6],[21,9,1],[12,17]],'#5aa048',{bev:3});s.fold(3,13,20,9,-1,q);},vai:s=>{s.blob([[2,8],[8,12],[15,7],[22,10],[21,15],[15,12],[8,17],[2,13]],'#e6dcc4',{bev:3});},buavang:s=>{s.poly([[2,9],[21,7],[22,15],[3,17]],'#f4d85a',{bev:2});for(const x of [6,10,14,18])s.line(x,10,x+1,14,'#c4343c');},phao:s=>{for(const x of [7,12,17])s.cap(x,8,x-1,16,2.4,2.4,'#d83a34',{});s.line(12,6,15,2,'#e8d0a0');s.ell(16,2,2,2,'#ffd66a',{});},bi:s=>{for(const x of [8,16,12])s.ell(x,13,5,6.4,'#ec8028',{});s.cap(12,7,13,3,1.4,1.2,'#6a8a3a',{});s.dot(9,12,'#2a1020');s.dot(14,12,'#2a1020');s.line(9,15,15,15,'#2a1020');},doi:s=>{s.blob([[12,11],[7,7],[1,10,1],[5,13],[9,16,1],[12,15],[15,16,1],[19,13],[23,10,1],[17,7]],'#4a3a5c',{bev:3});s.dot(11,11,'#ff5a4a');s.dot(13,11,'#ff5a4a');},song:s=>s.blob([[1,22,1],[6,10],[12,3,1],[16,11],[23,22,1]],'#c8a8f0',{bev:4})};
const shotI=k=>memo(shots,k,()=>{const s=new PX.Spr(24,24);SHOT[k](s);return s.canvas();});
const glo=(k,r,c)=>memo(props,'gl'+k,()=>glow(r,c));
/* ---- trạng thái ---- */
const P={x:60,y:SC.G,vx:0,vy:0,d:1,act:'idle',t:0,dash:0,cool:0,air:0,hp:5,inv:0,pow:0,sup:0,done:0,lock:0,step:0,show:0},keys={l:0,r:0};
let mode='boot',L=null,M=null,E=[],ph='',CH=null,tier=1,thang=0,dark=0,darkT=0,time=0,cam=0,shake=0,stop=0,fx=[],parts=[],nums=[],pro=[],script=null,wait=0,spots=[],pov=null,xin=0,roc=[],mt=null,doan=null,runner=null,heartT=0,taken={},busy=0,F=null,duoi=0,area='nha',tin=null,vv=null,gan=null,chat=3,vq=null;
const say=t=>{const e=document.createElement('p');e.textContent=t;$('toast').replaceChildren(e);clearTimeout(say.t);say.t=setTimeout(()=>e.remove(),Math.max(2600,dai(t)*1000+600));};
const mSay=(t,p=2)=>noi('m',t,p),hSay=(t,p=2)=>noi('h',t,p),fSay=(t,p=2)=>{fS=dai(t);noi('f',t,p);},hTalkRun=t=>noi('r',t,2);
/* thoại: mỗi lúc một đứa nói, thời gian theo độ dài câu (cỡ 13 chữ cái một giây).
   p 2: lời chính, xếp hàng chờ; 1: phản ứng, chen được câu vu vơ; 0: vu vơ, đang có người nói thì thôi */
let tn=null,hangT=[],fS=0;const dai=t=>1.3+t.length/13,im=()=>{tn=null;hangT=[];};
function noi(w,t,p){if(tn&&tn.p<p&&tn.p===0)tn=null;const q={w,t,p,s:dai(t),d:0};if(!tn){tn=q;return;}if(p===0||p===1&&(hangT.length||tn.p===2))return;hangT.push(q);}
function thoai(dt){if(!tn)return;tn.d+=dt;if(tn.d>=tn.s){tn=hangT.shift()||null;}}
/* bấm đánh hoặc chạm màn hình để qua câu */
function quaCau(){if(pov){if(pov.t>4.9)pov.t=99;return;}if(tn&&tn.p===2&&tn.d>.35)tn=hangT.shift()||null;}
const run=gen=>{script=gen;wait=0;};
/* ---- kích thước ---- */
function size(){const r=stage.getBoundingClientRect(),dp=window.devicePixelRatio||1,pw=r.width*dp,phh=r.height*dp,small=r.width<=700;if(!pw||!phh)return;
  S=Math.max(1,Math.min(Math.floor(phh/(small?235:200)),Math.floor(pw/150)));const H=Math.ceil(phh/S);W=Math.ceil(pw/S);cv.width=W;cv.height=H;cv.style.width=W*S/dp+'px';cv.style.height=H*S/dp+'px';
  low=Math.max(0,Math.round((small?158:92)*dp/S)-(SC.H-SC.G));oy=H-SC.H-low;ex=Math.max(0,oy);for(const k in bg)if(k.startsWith('sky')||k.startsWith('room')||k.startsWith('pov'))delete bg[k];}
/* ---- chap ---- */
const FL=(x)=>{let f=SC.G;if(L.rock)for(const [a,h] of L.rock)if(x.x>a+4&&x.x<a+80&&x.y<=SC.G-h+3)f=Math.min(f,SC.G-h);return f;};
function reset(){Object.assign(P,{y:SC.G,vx:0,vy:0,act:'idle',t:0,dash:0,cool:0,air:0,hp:5,inv:0,pow:0,sup:0,lock:0,show:0});fx=[];roc=[];mt=null;doan=null;$('rtalk').hidden=true;parts=[];nums=[];pro=[];script=null;pov=null;spots=[];runner=null;vv=null;vq=null;gan=null;$('vv').hidden=$('vvl').hidden=true;im();$('toast').replaceChildren();keys.l=keys.r=0;$('talk').hidden=$('htalk').hidden=true;}
function goChap(i,san=0){if(busy)return;delete bg.pov;busy=1;closeP();CH=CHAP[i];duoi=san;const rg=REG[CH.v],LP=rg.lamp||'lamp',n0=SO();thang=save.thang[CH.k]||0;tier=[1,4,7,10][Math.min(3,thang)];const d=YOKAI.find(q=>q.id===CH.k);
  let intro=duoi?['Em nghỉ việc rồi nha.','Núi rộng vầy, sao mà kiếm ra em.','…Tiếng guốc ở đâu ra vậy?']:thang?['Tao là '+d.n+'.','Tao vừa kiếm được chút đỉnh, vừa mạnh lên một chút.','…Khoan. Hôm nay mùng mấy?']:CH.intro;
  const don=DON.filter(q=>q[0]<=n0);if(!thang&&don.length)intro=[intro[0],...(R()<.7?[any(don.slice(-2))[1]]:[]),...intro.slice(1)];
  curtain([duoi?'Truy nã':thang?'Tháng '+(thang+1):'Chap '+(n0+1),...intro],()=>{busy=0;reset();mode='chap';ph='toi';const T={trees:CH.th==='tuyet'?THEME.tuyet.trees:rg.trees||THEME[CH.th].trees};
   L={th:CH.th,len:1720,lo:24,hi:760,rock:CH.boss||d.boss?[[470,48],[690,48]]:[[430+R()*60,48]],orn:[[T.trees[0],-30],[rg.gate,60],[LP,250],[rg.mark,310],[T.trees[1],350],[T.trees[2],560],[LP,760],[T.trees[0],860],[rg.mark,1000],[T.trees[1],1060],[LP,1290],[T.trees[2],1330],[rg.gate,1540]]};
   {const n=CHAP.indexOf(CH),big=['maple','maple2','pine','chuoi','bamboo','dua','caykho'];let j=0;L.orn=L.orn.map(([k,x])=>big.includes(k)?[T.trees[(j++*2+n)%T.trees.length],x+(n*67+j*41)%130-65]:[k,x]).filter(([k,x])=>!(big.includes(k)&&(LAND[CH.k]||[]).some(([q,X])=>!['lamp','bia','kiem','ao','mieu','mo','longdo','cotden','rom'].includes(q)&&Math.abs(X-x-20)<95)));if(!CH.boss&&!d.boss)L.rock[0][0]+=(n*53)%120-50;}
   L.orn.push(...(LAND[CH.k]||[]));L.orn.push(['lily',215],['lily',520],['lily',960],['lily',1200],['lily',1480]);
   if(d.boss)L.rock=[[430,48],[720,48]];
   P.x=70;P.d=1;cam=0;dark=darkT=.22;const hp=Math.round(mau(hang(CH.k))*(d.boss?1.3:1)*(duoi?.45:1+thang*.7));
   M={k:CH.k,d,boss:d.boss,x:600,y:SC.G,vx:0,vy:0,hp,max:hp,mood:1,t:0,hit:0,dir:-1,st:'cho',a:0,gap:1.2,sink:0,vis:1};E=[M];
   if(!thang&&!duoi)runner={x:560,look:Object.fromEntries(Object.keys(LOOK).map(k=>[k,Math.floor(R()*LOOK[k].length)])),t:0,c:{}};if(runner){runner.look.weapon=0;}
   F=null;const fk=save.theo;if(fk&&fk!==CH.k&&save.thang[fk]&&save.tron!==fk){const fd=YOKAI.find(q=>q.id===fk);F={k:fk,d:fd,c:CO(fk),boss:fd.boss,x:20,y:SC.G,mood:0,t:0,hit:0,dir:1,sink:fd.boss?62:0,do:save.detu[fk]?3:2,cd:4,tw:0,ph:1};}
   const ev=api.ev||(duoi?'duoi':thang&&R()<.25?'nop':n0>=4&&!d.boss&&R()<.25?'chet':'');SND.dark(0);giaoViec(ev);ui();warm();run(ev==='duoi'?truyNa():ev==='nop'?nop():ev==='chet'?giaChet():moDau());});}
/* mốc cảnh riêng của từng con */
const LAND={den:[['lamp',440],['lamp',580],['mieu',1130]],dudu:[['leu',640],['bia',1180]],meo:[['mieu',520],['bamboo',650],['bamboo',820],['bamboo',1240]],quy:[['bia',330],['kiem',520],['leu',1090]],kappa:[['cau',590],['ao',400],['ao',760],['bamboo',860],['bamboo',1180]],tuyet:[['mieu',560],['leu',1100]],nhen:[['mang',470],['bamboo',640],['mang',1090],['bia',1240]],chon:[['quay',560],['lamp',700],['leu',1120]],thien:[['mieu',520],['torii',640],['bamboo',820],['torii',1110]],codai:[['mieu',540],['quay',700],['leu',1110]],ongke:[['rom',430],['nhasan',620],['rom',1160]],mada:[['ao',420],['cau',560],['ao',800],['rom',1140]],malai:[['rom',500],['leu',640],['ao',1120]],moc:[['mieu',470],['rom',640],['mieu',1120]],pocong:[['mo',480],['nhasan',620],['mo',1120]],tikba:[['nhasan',520],['ao',760],['nhasan',1110]],cuong:[['quantai',440],['longdo',580],['quantai',680],['mieu',1130]],nien:[['longdo',420],['quay',560],['longdo',720],['longdo',1140],['longdo',1220]],dokkae:[['tuongda',430],['chum',620],['tuongda',1110]],cao:[['tuongda',500],['mieu',690],['tuongda',1120]],bi:[['ruongbi',450],['leu',620],['ruongbi',1120],['mo',1230]],uop:[['mo',440],['quantai',560],['mo',690],['mo',1120],['mo',1220]],soi:[['mo',450],['laudai',580],['cotden',730],['mo',1130]],dracu:[['cotden',470],['laudai',560],['mo',720],['laudai',1120]],rong:[['laudai',300],['kiem',460],['laudai',600],['kiem',760],['laudai',1090],['kiem',1240],['laudai',1390]],xuong:[['kiem',300],['bia',420],['kiem',620],['bia',760],['kiem',1080],['bia',1200],['kiem',1400]]};
function* moDau(){yield .5;if(runner){const n=SO();hTalkRun(n<5?'Có maaaaa!':n<12?'Cô guốc tới! Quỷ ơi chạy đi!':'Tội nghiệp con quỷ quá!');mSay(n<5?'Ha ha ha! Chạy đi!':n<12?'Hả? Ai chạy? Tao á?':'Tội nghiệp ai? Ê! Nói rõ coi!');yield 2.4;}const b=bac(CH.k),dt=save.detu[CH.k];mSay(!thang?boc(CH.k+'vao0',[CH.khoe,...TINH[CH.k].vao]):dt?'Sư phụ! Xin chỉ giáo! Nhẹ tay thôi nha!':b>=2?any(['Chị ơi… thân vậy mà vẫn phải đấm hả?','Dạ em biết luật mà. Đấm đi chị, đừng vô mặt.']):any(['Ủa… lại là mày?!','Lại nữa hả?! Mới tháng trước mà!',cau(CH.k,'vao')]));if(F)fSay(cau(F.k,'di'));}
/* tiếng tăm đi trước: có đứa nộp tiền sẵn, có đứa giả chết, có đứa đang trốn nợ */
function* nop(){P.lock=1;M.st='dung';M.mood=2;yield .5;while(P.x<M.x-150){P.x+=150/60;P.act='run';P.d=1;yield 0;}P.act='idle';mSay('Khoan khoan! Em chuẩn bị sẵn rồi nè!');SND.cry();yield 2;run(thu());}
function* giaChet(){M.st='chet';M.lie=1;M.mood=2;M.poke=0;yield .6;hSay('Ủa?');yield 1;mSay('(xác chết đó, đừng để ý)');yield 2.4;say('Thử đấm coi sao');}
function* truyNa(){P.lock=1;P.x=M.x-130;cam=Math.max(0,P.x-W*.4);M.st='dung';M.mood=2;darkT=.74;L.th='mau';SND.dark(1);yield .7;hSay('Đi đâu đó?');yield 1.4;mSay('Á! Em đi mua muối!');SND.cry();yield .8;yield* tronDi(5);}
/* bật mí nỗi sợ: đèn tắt, quỷ bỏ chạy đi trốn */
function* so(){im();ph='so';P.lock=1;pro=[];M.st='dung';M.mood=1;P.pow=0;ui();xetViec('so');mSay(CH.nghi);yield 1.9;SND.creak();darkT=.86;SND.dark(1);yield .35;darkT=.3;yield .3;darkT=.74;L.th='mau';M.mood=2;SND.bell();yield 1.3;hSay(any(DAN.slice(0,1).concat(thang?DAN[5]:DAN[4])));yield 1.4;mSay('Á Á Á Á!');SND.cry();
  yield* tronDi(4);}
function* tronDi(n){M.dir=1;M.st='chay';while(M.x<P.x+W*.75){M.x+=230/60;if(R()<.3)dust(M.x-20,SC.G);yield 0;}
  const b=940,at=Math.floor(R()*n);spots=Array.from({length:n},(_,i)=>({x:b+i*(660/n)+rr(-20,20),here:i===at,t:0,open:0}));L.hi=1690;M.x=spots[at].x;M.y=SC.G;M.sink=M.boss?96:58;M.st='tron';ph='tim';P.lock=0;ui();hSay('Trốn hả?');yield 2.4;say('Nghe tiếng tim đập mà tìm. Đánh vào bụi cây.');
  if(F){const t=F.c.tro;if(t==='soi'){let k=(n>4?3:2)+(save.detu[F.k]?1:0);for(const s of spots)if(!s.here&&k-->0){s.open=1;s.bo=1;}fSay('Mấy bụi đánh dấu là trống nha chị!');}else if(t==='ngui'&&save.detu[F.k]){const s=spots.find(s=>!s.here);s.open=s.bo=1;fSay('Sư phụ, bụi đánh dấu không có mùi gì hết!');}}}
function* bat(){xetViec('bat');P.lock=1;ph='pov';im();pro=[];yield .25;{const l=any(DAN.slice(2,5));pov={t:0,line:l,end:4.35+dai(l)};}while(pov)yield 0;
  M.st='dung';M.sink=0;M.mood=2;L.lo=Math.max(24,M.x-330);L.hi=Math.min(1690,M.x+330);if(M.x+120>L.hi)L.lo-=60;P.x=M.x-62;P.d=1;M.vy=-190;M.dir=-1;spots=[];darkT=.5;mSay(CH.tron);yield 1.5;P.lock=0;ph='cuoi';M.st='cho';M.gap=.6;}
function* thu(){im();xetViec('thu');ph='thu';P.lock=1;pro=[];M.st='dung';M.mood=0;M.y=SC.G;darkT=.42;SND.dark(0);yield 1.1;SND.cry();yield .7;P.act='idle';P.d=M.x>P.x?1:-1;hSay(DOI[0]);yield 1.2;xin=0;P.lock=2;ui();say('Bấm đánh để lắc cho rơi tiền');}
function* xong(){P.lock=1;ph='xong';if(F)themThan(F.k,8);const qv=vv&&vv.L.filter(q=>q.ok).length;hSay('Tháng sau chị ghé.');yield 2.4;if(duoi){save.tron='';delete save.ngu[CH.k];taken={};lamViec();store();busy=1;curtain(['Nó hứa không trốn nữa.','Lần thứ mấy rồi thì không ai nhớ.'],()=>{busy=0;goHome();});while(true)yield 1;}
  const first=!save.thang[CH.k];if(first)save.rk[CH.k]=SO();save.thang[CH.k]=(save.thang[CH.k]||0)+1;if(first)save.ch=SO();taken={};lamViec();store();const end=first?[CH.het,M.d.n+' đã vào sổ.']:['Tháng này thu đủ.','Tháng sau lại tới.'];
  if(first&&CHAP.every(c=>c.v!==CH.v||save.thang[c.k]))end.push(save.ch===CHAP.length?'Khắp thế gian không còn con quỷ nào dám ngủ ngon.':'Cả vùng '+REG[CH.v].n+' giờ yên lắm. Không con quỷ nào dám ngủ ngon.');if(qv)end.push(qv===vv.L.length?'Quậy đủ '+qv+' việc. Cả núi đang bàn tán.':'Quậy thêm được '+qv+' việc.');busy=1;curtain(end,()=>{busy=0;goHome();});while(true)yield 1;}
function* thua(){im();P.lock=1;ph='thua';hSay('Bực rồi nha. Về uống trà đã.');mSay('Hả? Tao… tao thắng hả?');yield 2.5;lamViec();store();busy=1;curtain(['Đêm đó nó không dám ngủ.','Nó biết con nhóc sẽ quay lại.'],()=>{busy=0;goHome();});while(true)yield 1;}
/* ---- việc vặt để phá ---- */
function giaoViec(ev){vv=null;vq=null;L.hu=new Set();chat=3;if(ev==='nop')return;const o=ev==='duoi'?'n':'t',ks=Object.keys(VAT).filter(k=>VAT[k][1].includes(o)&&!(k==='tay'&&look.weapon===4)),A=[];if(o==='t'&&save.chom[CH.k]!==1){A.push({k:'chom',t:'Chôm '+TINH[CH.k].mon[0]+' của nó',n:1,c:0});vq=345+Math.round(R()*30);}
  while(A.length<3){const k=ks.splice(Math.floor(R()*ks.length),1)[0],q=A.map(a=>a.k);if(k==='bui1'&&q.includes('trong')||k==='trong'&&q.includes('bui1'))continue;A.push({k,t:VAT[k][0],n:VAT[k][2]||1,c:0});}
  vv={L:A,vk:0,dau:0,s:0};$('vv').hidden=false;$('vvl').hidden=false;clearTimeout(giaoViec.t);const me=vv;giaoViec.t=setTimeout(()=>{if(vv===me){$('vvl').hidden=true;}},9000);veViec();}
function veViec(){if(!vv)return;$('nvv').textContent=vv.L.filter(q=>q.ok).length+'/'+vv.L.length;$('vvl').replaceChildren(...vv.L.map(q=>{const e=document.createElement('li');e.className=q.ok?'ok':q.hu?'hu':'';e.textContent=q.t+(q.n>1&&!q.ok&&q.c>=1?' ('+Math.floor(q.c)+'/'+q.n+')':'');return e;}));}
function lam(k,n=1){const q=vv&&vv.L.find(q=>q.k===k);if(!q||q.ok||q.hu)return;const a=Math.floor(q.c);q.c+=n;if(q.c>=q.n-1e-6){q.ok=1;save.xu+=8;save.pha++;SND.bell();spray(P.x,P.y-60,14,['#ffd66a','#ff8a70','#8fd6f4','#b8e04a']);const het=vv.L.every(q=>q.ok);if(het){save.xu+=16;save.ten+=2;}say(het?'Phá đủ hết rồi! Thêm 24 xu với 2 quả rocket':q.t+': xong. Thêm 8 xu');store();ui();}else if(Math.floor(q.c)===a)return;veViec();}
const hu=k=>{const q=vv&&vv.L.find(q=>q.k===k);if(q&&!q.ok&&!q.hu){q.hu=1;veViec();}};
function xetViec(o){if(!vv)return;if(o==='bat'){const sai=spots.some(s=>!s.here&&s.da);sai?hu('bui1'):lam('bui1');spots.every(s=>s.here||s.open)?lam('trong'):hu('trong');hu('sat');}if(o==='thu'){vv.vk?hu('tay'):lam('tay');vv.dau?hu('lanh'):lam('lanh');for(const k of ['nhay','luot','ngo','chom'])hu(k);vq=null;}}
function dapDen(x,d,reach){if(mode!=='chap'||!L.hu)return;const lp=REG[CH.v].lamp||'lamp';for(const [k,X] of L.orn){if(k!==lp||L.hu.has(X))continue;const w=propT(k).width/2,dx=(X+w-x)*d;if(dx<-Math.max(14,w*.7)||dx>reach+Math.max(10,w*.7))continue;L.hu.add(X);SND.hit();SND.miss();spray(X+w,SC.G-50,14,['#ffc94a','#ee5a24','#8a7a98']);if(M&&M.st!=='chet'&&ph!=='tim')mSay(boc('den',DENLA),1);lam('den');}}
function quay(dt){if(!M||P.lock)return;const s=Math.sign(P.x-M.x)||1;if((ph==='toi'||ph==='cuoi')&&!M.lie){if(vv){if(vv.s&&s!==vv.s){if(P.dash>0)lam('luot');else if(P.y<SC.G-14)lam('nhay');}vv.s=s;if(ph==='cuoi'&&Math.abs(P.x-M.x)<110&&Math.abs(P.vx)<12&&P.act!=='hit')lam('ngo',dt);}
    if(ph==='toi'&&M.woke&&!tn){chat-=dt;if(chat<=0){chat=rr(3.5,6.5);if(F&&R()<.3)fSay(cau(F.k,'di'),0);else mSay(cau(CH.k,'danh'),0);}}}
  else if(vv)vv.s=0;if(ph==='tim'&&Math.abs(P.x-M.x)<44&&P.act!=='hit')lam('sat',dt);
  if(vq&&Math.abs(P.x-vq)<16&&P.y>SC.G-34){spray(vq,SC.G-18,10,['#ffd66a','#fff6d0']);vq=null;save.chom[CH.k]=1;SND.coin();hSay('Cái này chị giữ nha.',1);mSay(TINH[CH.k].mon[2]);lam('chom');store();}}
/* ---- ở nhà: trò chuyện, tặng quà, bái sư ---- */
function cauNha(e){const k=e.k,t=TINH[k],b=bac(k);if(e.mood===3)return any(NGUMO);if(save.theo===k&&R()<.5)return cau(k,'di');if(save.detu[k]&&R()<.4)return boc('dtu',DTU);if(b>=2&&R()<.5)return cau(k,'than');return boc(k+'nha0',[e.c.lam,...t.nha]);}
const timBay=(x,y,n,c)=>{for(let i=0;i<n;i++)parts.push({x:x+rr(-22,22),y:y+rr(-10,10),vx:rr(-10,10),vy:-18-R()*26,l:1+R()*.7,c:c||any(['#ff6a7a','#e8483a','#ffb0b8']),tim:1});};
const noiVoi=k=>{const e=E.find(e=>e.k===k);return e;};
/* trả về [câu nó nói, bậc mới nếu lên bậc] */
function troChuyen(k){if(save.ngu[k]){delete save.ngu[k];const e=noiVoi(k);if(e){e.mood=0;e.cT=99;}const u=themThan(k,2);store();return['Ưm… chị gọi em hả? Chị gọi nhẹ vậy em không quen.',u];}let u=0;if(!save.noi[k]){save.noi[k]=1;u=themThan(k,4);}store();const c=CO(k);return[cauNha({k,c,mood:0}),u];}
function tangQua(k,m){const t=TINH[k];if(save.qua[k])return null;if(m==='xu'){if(save.xu<10)return null;save.xu-=10;}else{if(!(save.mat[m]>0))return null;save.mat[m]--;}save.qua[k]=1;let n=6,c=any(['Cho em hả? Thiệt hả? Có độc không?','Dạ… em cảm ơn. Em cất kỹ nha.','Chị tặng em? Tự nhiên thấy lo quá.']);if(m===t.th){n=16;save.nghe[k]=1;c='Trời ơi! Đúng món em thích! Sao chị biết?!';}else if(m===k){n=1;c='Ủa… cái này của em mà. Chị lột của em hôm bữa đó.';}if(t.net==='kieu')n*=1.5;const u=themThan(k,n);store();ui();SND.coin();return[c,u];}
function traDo(k){if(save.chom[k]!==1)return null;save.chom[k]=2;const u=themThan(k,20);store();SND.bell();return[TINH[k].tra,u];}
function nhan(k){if(save.detu[k]||bac(k)<3)return;save.detu[k]=save.chuyen+1;delete save.ngu[k];store();toi(k);const e=noiVoi(k);if(e){e.mood=0;run(baiSu(e));}}
function* baiSu(e){P.lock=1;P.x=e.x+(e.x>L.hi-90?-62:62);P.d=e.x>P.x?1:-1;e.dir=-P.d;const noi1=(o,t)=>{o.say=t;o.sT=dai(t)+.2;return o.sT;};yield .6;const k0=e.sink;for(let i=0;i<14;i++){e.sink=k0+i*.7;yield 1/60;}SND.big();for(let i=0;i<8;i++)dust(e.x+rr(-24,24),SC.G);
  yield noi1(e,TINH[e.k].the);const h=boc('nhan',['Ừ. Mai dậy sớm chạy ba vòng núi.','Được. Từ nay ai đấm em, chị đấm lại.','Rồi, đứng dậy đi, dơ đầu gối.']);hSay(h,1);yield dai(h);for(let i=13;i>=0;i--){e.sink=k0+i*.7;yield 1/60;}e.sink=k0;e.vy=e.boss||k0?0:-150;SND.bell();SND.cry();timBay(e.x,SC.G-70,16);spray(e.x,SC.G-80,24,['#ffd66a','#ff8a70','#ffd0e0','#8fd6f4']);{const n=Object.keys(save.detu).length;say(tenQ(e.k)+' giờ là đệ tử '+(n===1?'đầu tiên':'thứ '+n)+' của m');};
  const o=E.filter(q=>q!==e&&!save.detu[q.k]&&q.mood!==3).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];yield 1.2;P.lock=0;if(o&&Math.abs(o.x-P.x)<W*.6)noi1(o,any(['Ủa, em cũng muốn!','Nó nịnh mới được đó!','Còn suất nào không chị?']));}
/* ---- nhà ---- */
/* tụi nó làm việc trong lúc mình đi: hái đồ, vẽ bùa hoặc kiếm xu. Đứa nào lười thì ngủ gật */
function lamViec(){save.chuyen++;save.noi={};save.qua={};save.ten=Math.max(save.ten,3);const ve=Object.keys(save.trang);save.trang={};const own=CHAP.filter(c=>save.thang[c.k]&&c.k!==save.theo&&c.k!==save.tron&&c.k!==CH.k&&!ve.includes(c.k)),o={ve,mat:{},xu:ve.length*12,bua:0,ngu:0,tron:'',mach:null,len:[]};
  for(const c of own){const k=c.k,net=TINH[k].net,dt=save.detu[k];if(save.ngu[k]&&!dt){o.ngu++;continue;}const v=save.viec[k]||'hai';if(v==='hai'){const n=dt||net==='cham'&&R()<.3?2:1;gain(k,n);o.mat[k]=n;}else if(v==='xu')o.xu+=(5+thang)*(dt?2:1)*(net==='tham'?2:1);else if(R()<(dt?.68:.34))o.bua++;
    if(themThan(k,1))o.len.push(k);if(!dt&&R()<(net==='luoi'?(bac(k)>1?.2:.4):net==='cham'?.05:.2)){save.ngu[k]=1;o.ngu++;}}
  save.xu+=o.xu;save.bua+=o.bua;
  if(own.length>=4&&!save.tron&&save.chuyen-save.lanTron>=4&&R()<.35){const ds=own.filter(c=>!save.detu[c.k]&&TINH[c.k].net!=='nhat').flatMap(c=>Array(TINH[c.k].net==='kieu'?6:bac(c.k)>1?1:2).fill(c)),c=ds.length&&any(ds),leo=c&&own.find(q=>q!==c&&TINH[q.k].net==='leo'&&!save.ngu[q.k]);if(c){save.lanTron=save.chuyen;if(leo&&R()<.7)o.mach=[leo.k,c.k];else{save.tron=c.k;delete save.ngu[c.k];o.tron=c.k;}}}
  tin=own.length||ve.length?o:null;}
function goHome(a='nha',px){const from=mode==='home'?area:'';reset();mode='home';ph='home';CH=null;M=null;F=null;duoi=0;area=a;const A=AREA[a];darkT=dark=.12;const own=CHAP.filter(c=>save.thang[c.k]&&A.at[c.k]&&save.tron!==c.k&&!save.trang[c.k]);
  const orn=A.orn.slice();if(a==='phong')for(const [k,,gia,x,y] of DO)if(!gia||save.co[k])orn.push([k,x,y]);if(save.tron&&A.at[save.tron])orn.push(['giay',A.at[save.tron]-22]);
  L={th:'tim',lo:24,hi:A.LEN-24,len:A.LEN,orn,rock:null};P.x=px||(a==='nha'?(from==='san'?1764:from==='phong'?432:88):a==='san'?110:80);P.d=px?-1:1;cam=cl(P.x-W*.4,0,Math.max(0,L.len-W));
  E=own.map((c,i)=>{const d=YOKAI.find(q=>q.id===c.k),x=A.at[c.k];return{k:c.k,d,c,boss:d.boss,x,hx:x,y:SC.G,vx:0,vy:0,mood:save.ngu[c.k]?3:0,t:i*.6,hit:0,dir:-1,sink:c.k==='xuong'?34:0,culi:1,left:3-(taken[c.k]||0)};});
  SND.dark(0);ui();near.n=null;const q=E.flatMap(e=>Array.from({length:8},(_,f)=>[e.k,f,e.mood,1]));idle(q,a=>yo(...a));if(!SO())say('Ra cửa để lên núi');else if(!save.co.rk){save.co.rk=1;store();say('Có rocket rồi đó, ô cuối ở thanh dưới');}
  if(tin&&a==='nha'){const o=tin;tin=null;if(o.ve.length||o.xu||o.bua||o.ngu||o.tron||o.mach||o.len.length||Object.keys(o.mat).length)setTimeout(()=>{if(mode==='home'&&!busy)api.open('bao',o);},700);}}
const near=()=>{if(mode!=='home'||P.lock)return null;const a=AREA[area].sta.find(s=>Math.abs(P.x-s[0])<(s[2]==='@nha'&&area==='san'?50:44)),e=E.reduce((b,q)=>!q.up&&Math.abs(q.x-P.x)<(b?Math.abs(b.x-P.x):q.boss?78:62)?q:b,null);return e&&(!a||Math.abs(e.x-P.x)<Math.abs(a[0]-P.x))?e.nut||(e.nut=[e.x,'Nói chuyện','#'+e.k]):a||null;};
function idle(q,f){const run=()=>{const t=performance.now();while(q.length&&performance.now()-t<6)f(q.shift());if(q.length)setTimeout(run,16);};setTimeout(run,60);}
function warm(){if(!CH)return;const k=CH.k,t=tier;idle([...[1,2,0].flatMap(m=>Array.from({length:8},(_,f)=>()=>yo(k,f,m,t))),...Object.entries(KEYS).flatMap(([a,n])=>Array.from({length:n},(_,i)=>()=>{hero(a,i);shade(a,i);})),()=>{face=face||drawScare(look);},()=>{const h=theme('mau');h&&sky('mau');}],f=>f());}
/* ---- hành động ---- */
const dust=(x,y,c)=>parts.push({x:x+rr(-5,5),y:y-1,vx:rr(-20,20),vy:-R()*30,l:.4,c:c||'#8a7494',s:2});
const spray=(x,y,n,cs)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-70,70),vy:-80-R()*90,l:.9,c:any(cs),s:2,g:1});};
function jump(){if(mt){boqua();return;}if(P.lock||mode==='boot')return;if(P.air<2){P.vy=P.air?-215:-250;P.air++;SND.jump();for(let i=0;i<5;i++)dust(P.x,P.y);}}
function dash(){if(mt){boqua();return;}if(!P.lock&&P.cool<=0){P.dash=.2;P.cool=.55;P.vy=0;P.inv=Math.max(P.inv,.28);SND.slash();}}
const DUR=[.34,.34,.52,.4,.72];
function hit(){if(mt){boqua();return;}if(P.lock===1){quaCau();return;}if(mode==='boot')return;if(P.act==='hit'&&P.t<DUR[look.weapon]*.75)return;
  P.act='hit';P.t=0;P.done=0;P.sup=ph==='cuoi'&&P.pow>=100?1:0;if(P.sup){P.pow=0;ui();}}
const MULT=[1,1.3,2.15,1,3.6],GM=[1,1.3,1.65,2.1,2.7,3.4];
function strike(){
  if(P.lock===2){lac();return;}
  if(look.weapon===4){phongRk();return;}
  const w=look.weapon,sup=P.sup;let armed=1;
  if(w&&!sup&&mode==='chap'){if(save.dan<=0){if(save.bua>0){save.bua--;save.dan=25;say('Dán lá bùa mới');}else armed=0;}if(armed)save.dan--;ui();}
  if(w)fx.push({k:w===3?'hit':'sl',x:P.x+P.d*(w===3?46:26),y:P.y-32,t:0,d:P.d});if(w===3){SND.gun();if(armed)fx.push({k:'ban',x:P.x+P.d*44,y:P.y-33,t:0,d:P.d});}else if(w)SND.slash();else SND.miss();
  const reach=[50,76,68,270][w];let ok=0;dapDen(P.x,P.d,Math.min(reach,80));
  if(ph==='tim'){for(const s of spots){const dx=(s.x-P.x)*P.d;if(dx<-20||dx>Math.min(reach,76)+16)continue;s.t=.5;s.da=1;SND.hit();spray(s.x,SC.G-30,8,['#3a6a56','#5a8a5a']);if(s.here)run(bat());else if(!s.open){s.open=1;hSay(any(['Không phải ở đây.','Ồ, trống.','Vậy là bụi kia.']),1);}return;}return;}
  for(const e of E){if(e.st==='chay'||e.vis===0)continue;const wd=e.boss?56:20,dx=(e.x-P.x)*P.d;if(dx<-wd||dx>reach+wd||Math.abs(e.y-P.y)>(e.boss?130:70))continue;ok=1;
    if(!armed){fx.push({k:'puff',x:e.x-P.d*10,y:P.y-34,t:0});say('Hết bùa rồi, chém xuyên qua luôn. Đổi sang tay không đi!');break;}
    deal(e,sup);break;}
  if(ok&&armed)SND.hit();}
/* rocket: bay thẳng, chạm là nổ. Trên núi tốn đạn, ở nhà bắn thả ga */
function phongRk(){const sup=P.sup;if(mode==='chap'&&!sup){if(save.ten<=0){SND.miss();hSay('Hết rocket rồi.',1);say('Hết rocket. Đổi vũ khí khác đi');return;}save.ten--;ui();}
  const ngu=nha&&E.find(e=>save.ngu[e.k]&&(e.x-P.x)*P.d>-10&&(e.x-P.x)*P.d<340);roc.push({ngu,x0:P.x,x:P.x+P.d*20,px:P.x,y:P.y-39,d:P.d,v:130,l:1.1,t:0,sup});P.vx=-P.d*110;SND.phut();for(let i=0;i<8;i++)parts.push({x:P.x-P.d*22,y:P.y-38+rr(-3,3),vx:-P.d*rr(30,110),vy:rr(-24,14),l:.5,c:any(['#c8bcd0','#93829a','#ffc94a']),s:3});}
function bayRk(q,dt){q.t+=dt;q.l-=dt;q.v=Math.min(560,q.v+1500*dt);q.px=q.t<.05?P.x:q.x;q.x+=q.d*q.v*dt;if(R()<.8)parts.push({x:q.x-q.d*26,y:q.y+rr(-3,3),vx:-q.d*30,vy:rr(-14,6),l:.45,c:any(['#c8bcd0','#93829a','#6a5a70']),s:3});
  const a=Math.min(q.px,q.x),b=Math.max(q.px,q.x)+0;if(ph==='tim'){const s=spots.find(s=>s.x>a-12&&s.x<b+12&&!s.open);if(s){no(q);s.t=.5;s.da=1;spray(s.x,SC.G-30,18,['#3a6a56','#5a8a5a','#8ab878']);if(s.here)run(bat());else{s.open=1;hSay(any(['Không phải ở đây.','Ồ, trống.','Bụi này oan ghê.']),1);}}else if(q.l<=0||q.x<L.lo||q.x>L.hi)no(q);return;}
  const e=E.find(e=>{if(e.st==='chay'||e.vis===0||e.up||q.ngu&&!q.ngu.up&&e!==q.ngu||(e.x-q.x0)*q.d<(e.boss?-46:-14))return 0;const w=e.boss?46:16;return e.x>a-w&&e.x<b+w&&Math.abs(e.y-q.y-39)<(e.boss?130:70);});if(e){q.x=e.x-q.d*(e.boss?36:10);no(q);deal(e,q.sup);}else if(q.l<=0||q.x<L.lo||q.x>L.hi)no(q);}
function no(q){q.l=0;if(mode==='home')setTimeout(()=>{if(mode==='home')tenLua();},60);fx.push({k:'no',x:q.x,y:q.y,t:0});dapDen(q.x-50,1,100);SND.no();shake=calm?0:10;spray(q.x,q.y,14,['#ffd66a','#ee5a24','#5a4454','#fff6d0']);}
/* một phát ở nhà là cả đám đang ngủ (tối đa chục đứa, nhà lẫn sân) bay thẳng lên cung trăng */
function tenLua(e){const ks=Object.keys(save.ngu).filter(k=>save.thang[k]&&k!==save.tron&&!save.detu[k]).sort((a,b)=>(b===e?.k)-(a===e?.k)).slice(0,10),n=ks.length;if(!n||doan)return;
  ks.forEach((k,i)=>{themThan(k,-3);delete save.ngu[k];save.trang[k]=1;if(save.theo===k)save.theo='';const q=E.find(q=>q.k===k);if(q){q.up=i?-i*.13:.001;q.mood=2;q.hit=0;q.say='Á Á Á Á Á!';q.sT=9;}});store();ui();SND.vut();idle([()=>VTRANG(),...Object.keys(TRG).map(k=>()=>vat(k)),()=>fxi('no')],f=>f());
  hSay(any(n>1?['Đi hết một lượt cho lẹ.','Cả đám lên đó mà ngủ.','Mua vé đoàn nha mấy cưng.']:['Ngủ nữa đi cưng.','Đi mạnh giỏi nha.','Buồn ngủ hả? Lên đó ngủ.','Gửi lời thăm chị Hằng.']));
  for(const o of E)if(!o.up){o.say=any(['Em thức! Em thức nè!','Em đang làm! Đang làm!','Em có ngáp đâu!']);o.sT=4.5;if(!o.boss&&!o.sink)o.vy=-90;}
  const nh=n>1;im();doan={t:0,mt:hen({ks,t:0,D:(n-1)*.14,o:nh?[]:Object.keys(save.trang).filter(k=>!ks.includes(k)).slice(-3),a:any(nh?['Ủa? Sao đủ mặt vậy?!','Đứa nào đạp chân tao đó?!','Đây là đâu?! Ai ngáy nãy giờ?!']:['Ủa? Đây là đâu?!','Sao đất màu vàng vậy?!','Em… em đang mơ hả?!']),b:any(nh?['Trời đất, hôm nay chở nguyên xe hả?',n+' đứa một lượt. Hết chỗ ngồi rồi nha.','Lấy số đi, xếp hàng đi mấy em.']:['Cung trăng. Lại một đứa ngủ gật nữa hả?','Đứa thứ mấy rồi không biết.','Chào em. Anh là Cuội. Ngồi đi, còn lâu.']),c:any(nh?['Cho tụi em về làm việc đi mà…','Tụi em hứa không ngủ nữa…']:['Cho em về làm việc đi mà…','Em hứa không ngủ nữa…','Dưới đó còn cái sân em chưa quét…'])})};}
/* hẹn giờ ba câu nối đuôi, câu trước dứt thì câu sau mới hiện */
function hen(m){let u=1.35+m.D+.7;m.G=['a','b','c'].map(k=>{const q=[u,u+dai(m[k])];u=q[1]+.25;return q;});m.end=u+.5;return m;}
function bayLen(e,dt){if(e.up<0){e.up=Math.min(.001,e.up+dt)||.001;return;}e.up+=dt;e.y-=(30+e.up*e.up*640)*dt;for(let i=0;i<2;i++)parts.push({x:e.x+rr(-7,7),y:e.y+rr(6,18),vx:rr(-22,22),vy:rr(30,90),l:.7,c:any(['#c8bcd0','#93829a','#ffc94a','#ee5a24']),s:3});
  if(area==='nha'&&!e.mai&&e.y<SC.G-70){e.mai=1;SND.no();shake=calm?0:9;spray(e.x,SC.G-160,22,['#7a4e36','#a8744a','#4a3040','#e0c890']);}}
function boqua(){if(mt.t<.7)return;const q=mt.G.find(q=>q[0]>mt.t);if(q&&mt.t<q[0]-.2)mt.t=q[0];else if(!q)mt.t=99;}
const VTRANG=()=>memo(bg,'trang'+W+'x'+cv.height,()=>buildTrang(W,cv.height)),TRG={da:()=>drawCayDa().canvas({rim:'#b8a0f0',rimK:.35}),cung:()=>drawCung().canvas({rim:'#b8a0f0',rimK:.25}),may:()=>drawMay(170,3).canvas({edge:'#9a86c0'}),may2:()=>drawMay(110,8).canvas({edge:'#9a86c0'}),v0:()=>drawDa(0).canvas(),v1:()=>drawDa(1).canvas(),v2:()=>drawDa(2).canvas(),...Object.fromEntries(Array.from({length:8},(_,f)=>[['hang'+f,()=>drawHang(f).canvas({rim:'#ffd8f0',rimK:.2})],['cu'+f,()=>drawCuoi(f).canvas()]]).flat()),tho0:()=>drawTho(0).canvas(),tho1:()=>drawTho(1).canvas(),rk:()=>drawRocket().canvas({rim:'#a98be0',rimK:.3}),fl0:()=>drawFlame(0).canvas({edge:'#7a2a24'}),fl1:()=>drawFlame(1).canvas({edge:'#7a2a24'}),fl2:()=>drawFlame(2).canvas({edge:'#7a2a24'})},vat=k=>memo(props,'_'+k,TRG[k]);
/* rocket có lửa, xoay theo góc a */
function veRk(x,y,a,z=1){g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);g.scale(z,z);g.drawImage(vat('fl'+Math.floor(time*18)%3),-54,-10);g.drawImage(vat('rk'),-26,-15);g.restore();}
function drawTrang(){const H=cv.height,{c,day,Ex,Ey}=VTRANG(),m=mt,t=m.t,put=(a,x,dy=3)=>g.drawImage(a,Math.round(x-a.width/2),day(x)-a.height+dy);g.imageSmoothingEnabled=false;const sh=m.sk>0&&!calm?Math.round(rr(-4,4)*m.sk*2):0;g.setTransform(1,0,0,1,0,sh);g.fillStyle='#0a0a20';g.fillRect(0,0,W,H);g.drawImage(c,0,0);
  const wide=W>300,n=m.ks.length,Lx=wide?W*.73:W*.7,Ly=day(Lx)+(wide?30:H*.27),bo=k=>YOKAI.find(q=>q.id===k).boss,con=(k,x,y,md,z=1,rot=0)=>{const d=YOKAI.find(q=>q.id===k),b=d.boss,im=yo(k,Math.floor(time*(md===2?14:5))%8,md,1);g.save();g.translate(Math.round(x),Math.round(y));if(rot)g.rotate(rot);z*=b?.72:1;g.scale(z,z);g.drawImage(im,b?-100:-YK.X,b?-168:-YK.Y);g.restore();};
  /* sao nhấp nháy, rồi từ xa tới gần: cung điện, mây, chị Hằng, cây đa, Cuội, thỏ */
  const f=calm?0:Math.floor(t*7)%8,tr=calm?0:t;for(let i=0;i<16;i++){const x=(i*97+31)%W,y=(i*53+17)%Math.round(H*.42),q=Math.sin(tr*3+i*2.1);if(q>.2&&Math.hypot(x-Ex,y-Ey)>30){g.fillStyle=q>.75?'#ffffff':'#b8a8f0';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);}}
  const cgx=wide?W*.72:W*.6,cgy=day(cgx)+(wide?15:12),cg=vat('cung');g.drawImage(cg,Math.round(cgx-cg.width/2),cgy-cg.height+6);g.globalCompositeOperation='lighter';g.globalAlpha=.3+Math.sin(tr*2.4)*.04;g.drawImage(glo('cg',72,'#c87a38'),Math.round(cgx-72),cgy-112);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const mb=vat('may'),mn=vat('may2');g.globalAlpha=.92;g.drawImage(mb,Math.round(cgx-150+Math.sin(tr*.35)*7),cgy-16);g.drawImage(mn,Math.round(cgx+34-Math.sin(tr*.3)*8),cgy-14);g.globalAlpha=1;
  const hx=wide?W*.42:W*.72,hy=(wide?day(hx)+2:H*.3)+Math.round(Math.sin(tr*1.6)*3),ha=vat('hang'+f);g.drawImage(ha,Math.round(hx-75),Math.round(hy-136));
  const dx0=wide?W*.13:W*.04,dy0=wide?day(dx0)+20:day(W/2)+44;g.fillStyle='#5c467255';g.fillRect(Math.round(dx0-64),dy0-1,150,4);g.drawImage(vat('da'),Math.round(dx0-100),dy0-184);
  const cux=wide?W*.3:W*.36,cuy=wide?day(cux)+30:day(W/2)+46,bong=(x,y,w)=>{g.fillStyle='#5c467266';g.fillRect(Math.round(x-w),y-1,w*2,3);g.fillRect(Math.round(x-w*.7),y+2,Math.round(w*1.4),1);};bong(cux,cuy,14);g.drawImage(vat('cu'+f),Math.round(cux-56),cuy-98);
  const tx=wide?W*.44:W*.66,ty=wide?day(tx)+42:day(W/2)+58;bong(tx,ty,28);g.drawImage(vat('tho'+(Math.floor(t*3)%2)),Math.round(tx-32),ty-58);
  for(const [k,x,y] of wide?[[0,.02,.93],[2,.2,.96],[1,.53,.98],[2,.97,.9],[0,.93,1]]:[[2,.12,.8],[1,.95,.76],[0,.06,.95],[2,.9,.98]])g.drawImage(vat('v'+k),Math.round(W*x-22),Math.round(H*y-32));
  for(let i=0;i<14;i++){const u=(tr*.07+i*.137)%1,x=((i*61+tr*9+Math.sin(tr+i)*7)%(W+20))-10,y=u*H;g.fillStyle=i%3?'#ffd0e0':'#fff0c0';g.fillRect(Math.round(x),Math.round(y),2,i%2?2:1);}
  m.o.forEach((k,i)=>{const x=wide?W*(.6+i*.17):W*(.3+i*.28);con(k,x,wide?day(x)+22:day(x)+H*.15,0,wide?.62:.5);});
  /* chỗ đáp: một đứa thì giữa sân, cả đám thì chia ba hàng, con trùm đứng sau */
  const hang3=n>6?3:2,cot=Math.ceil(n/hang3),z0=n===1?1:wide?(n>4?.62:.78):(n>4?.5:.62),thu=m.ks.slice().sort((a,b)=>(bo(b)|0)-(bo(a)|0)),ds=thu.map((k,i)=>{if(n===1)return{k,i,lx:Lx,ly:Ly,z:1};const h=Math.floor(i/cot),c=i%cot,a=wide?W*.56:W*.17,b=wide?W*.94:W*.86,x=a+(b-a)*(cot<2?.6:(c+(h%2?.5:.12))/(cot-.35));return{k,i,lx:Math.min(x,b),ly:wide?day(W*.7)+20+h*(H-day(W*.7)-20)*.36:day(W/2)+H*(.2+h*.085),z:z0};});
  for(const {k,i,lx,ly,z:zz} of ds){const u=(t-i*.14)/1.35;if(u<0)continue;
    if(u<1){const x0=Ex,y0=Ey,x1=W*.55,y1=-H*.12,q=(a,b,c)=>(1-u)*(1-u)*a+2*u*(1-u)*b+u*u*c,x=q(x0,x1,lx),y=q(y0,y1,ly-40),dx=2*(1-u)*(x1-x0)+2*u*(lx-x1),dy=2*(1-u)*(y1-y0)+2*u*(ly-40-y1),z=(.12+u*.88)*zz;
      for(let i=1;i<9;i++){const w=Math.max(0,u-i*.035),X=(1-w)*(1-w)*x0+2*w*(1-w)*x1+w*w*lx,Y=(1-w)*(1-w)*y0+2*w*(1-w)*y1+w*w*(ly-40),s=Math.max(1,Math.round((.2+w)*(9-i)*.9*zz));g.fillStyle=i<3?'#ffc94a':i<5?'#c8bcd0':'#6a5a90';g.fillRect(Math.round(X-s/2),Math.round(Y-s/2),s,s);}
      veRk(x,y,Math.atan2(dy,dx),z);con(k,x,y+34*z,2,z,Math.sin(t*9+i)*.25);}
    else{const w=(u-1)*1.35,sq=Math.max(0,1-w*3);g.fillStyle='#5c467266';g.fillRect(Math.round(lx-30*zz),Math.round(ly),Math.round(60*zz),3);con(k,lx,ly-Math.abs(Math.sin(Math.min(1,w*1.6)*6.28))*16*sq,t<m.G[2][0]?2:0,zz);}}
  for(const {i,lx,ly,z} of ds){const f=Math.floor((t-i*.14-1.35)/.09);if(f>=0&&f<6){const a=fxi('no')[f],q=140*z;g.drawImage(a,Math.round(lx-q/2),Math.round(ly-90*z),q,q);}}
  const k=S/(window.devicePixelRatio||1),noiT=(el,s,on,x,y)=>{el.hidden=!on;if(!on)return;if(el.textContent!==s)el.textContent=s;const h=el.offsetWidth/2+6;el.style.transform=`translate(${Math.round(cl(x*k,h,Math.max(h,stage.clientWidth-h)))}px,${Math.round(Math.max(70,y*k))}px) translate(-50%,-100%)`;};
  const nay=m.G.findIndex(q=>t>=q[0]&&t<q[1]),cx=cux,dau=ds.reduce((a,b)=>b.ly<a.ly||b.ly===a.ly&&!bo(b.k)&&bo(a.k)?b:a),lx=dau.lx,ly=dau.ly,mh=n===1?(bo(dau.k)?128:112):(bo(dau.k)?130:104)*z0;noiT($('talk'),nay===2?m.c:m.a,nay===0||nay===2,lx,ly-mh);noiT($('rtalk'),m.b,nay===1,cx,cuy-70);$('htalk').hidden=true;}
function deal(e,sup){const w=look.weapon;e.hit=.15;stop=sup?.16:w===2?.08:.05;shake=calm?0:sup?9:w===2?5:3;fx.push({k:sup?'big':'hit',x:e.x-P.d*(e.boss?44:16),y:P.y-34,t:0});
  if(e.culi){e.vx=P.d*70;if(w===4){if(save.ngu[e.k]){tenLua(e);return;}if(e.up)return;if(!e.boss&&!e.sink)e.vy=-240;}if(!save.detu[e.k])themThan(e.k,-2);if(save.ngu[e.k]){delete save.ngu[e.k];e.mood=0;e.say=any(['Dạ em dậy rồi! Em có ngủ đâu!','Em nhắm mắt suy nghĩ thôi!','Á! Em làm, em làm liền!']);e.sT=dai(e.say);gain(e.k,1);store();ui();SND.cry();spray(e.x,SC.G-40,6,['#9fdcff','#f2e2b0']);return;}if(e.left>0){e.left--;taken[e.k]=(taken[e.k]||0)+1;gain(e.k,1);save.xu+=2;store();ui();spray(e.x,SC.G-40,6,['#ffd66a','#f2e2b0']);SND.coin();e.say=save.detu[e.k]?any(['Dạ sư phụ dạy phải!','Đỡ được rồi! …À chưa.','Chiêu này hay! Em ghi lại!']):any([...e.c.xin,...TINH[e.k].dau]);}else e.say='Dạ hết sạch rồi. Chị lên núi đi, em mọc lại…';e.sT=dai(e.say);return;}
  if(ph!=='toi'&&ph!=='cuoi')return;
  if(e.lie){e.poke+=w===4?3:1;if(e.poke<3){mSay(['(xác chết không biết đau)','(…đau…)'][e.poke-1],1);if(e.poke===2)hSay('Ấm ghê ta.',1);return;}e.lie=0;e.st='cho';e.woke=1;e.gap=1;e.mood=1;e.vy=-210;e.hp=Math.round(e.max*.8);mSay('Thôi! Thôi! Tao dậy!');SND.cry();return;}
  const n=Math.round((8+level()*2.1)*MULT[w]*GM[save.gear[w]]*rr(.9,1.1));if(!e.boss)e.vx=P.d*(sup?230:w===4?170:w===2?110:55);if((w===2||w===4)&&e.st==='bao'&&R()<.45){e.st='cho';e.gap=.7;}
  if(sup){SND.big();e.hp=0;e.vx=P.d*(e.boss?0:120);e.vy=e.boss?0:-160;spray(e.x,SC.G-60,16,['#ffd66a','#ee5a24','#fff6d0']);run(thu());return;}
  e.hp=Math.max(1,e.hp-n);if(R()<.3)spray(e.x,e.y-50,3,['#9fdcff']);
  if(ph==='toi'&&e.hp<=e.max*.55){if(vv)vv.vk|=w;run(so());return;}
  if(ph==='cuoi'){if(vv)vv.vk|=w;P.pow=Math.min(100,P.pow+Math.max(7,130*n/(e.max*.55)));if(e.hp<=1)P.pow=100;if(P.pow>=100&&!e.told){e.told=1;hSay('Đấm một cái nữa thôi nha.');SND.bell();}ui();if(R()<.3)mSay(cau(CH.k,'dau'),0);return;}
  if(vv)vv.vk|=w;if(R()<.28)mSay(cau(CH.k,'dau'),0);}
/* lắc cho rơi tiền */
function lac(){if(tn)lam('lac');SND.coin();M.hit=.1;M.vx=P.d*30;shake=calm?0:3;if(tn){spray(M.x,SC.G-46,3,['#ffd66a','#f2e2b0']);if(xin>=6||tn.d<tn.s*.7)return;quaCau();if(tn)return;}if(xin>=6)return;const pay=xin%2===0,n=1;if(pay)gain(CH.k,n);save.xu+=3+Math.min(12,hang(CH.k))+thang*3+(duoi?4:0);store();ui();spray(M.x,SC.G-46,9,['#ffd66a','#f0c040','#f2e2b0']);
  if(xin%2===0)mSay(CH.xin[Math.min(2,xin/2)]);else hSay(DOI[Math.min(3,1+(xin>>1))]);xin++;if(xin>=6)run(xong());}
function gain(k,n){save.mat[k]=(save.mat[k]||0)+n;save.seen[k]=1;}
function hurtP(dx){if(P.inv>0||P.lock)return;if(F&&F.c.tro==='do'&&F.do>0){F.do--;P.inv=1;F.tw=.5;F.gx=P.x+dx*-22;fSay(any(['Để em! Ui da!','Dạ em đỡ rồi chị!','Đau quá… mà không sao!']),1);SND.hit();shake=calm?0:3;fx.push({k:'puff',x:P.x-dx*16,y:P.y-34,t:0});return;}if(vv)vv.dau=1;P.inv=1.1;P.hp--;P.show=2.4;P.pow=Math.max(0,P.pow-25);P.vx=dx*230;P.vy=-120;P.air=1;shake=calm?0:4;SND.hurt();ui();if(P.hp<=0){P.lock=1;ph='thua';run(thua());}}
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

function theo(f,dt){f.t+=dt;f.tw-=dt;f.hit-=dt;const go=f.tw>0?f.gx:P.x-P.d*(f.boss?95:62);f.x+=(go-f.x)*Math.min(1,dt*(f.tw>0?11:3.2));f.dir=f.tw>0?(M.x>f.x?1:-1):P.d;const t=f.c.tro;
  if(t==='dap'&&(ph==='toi'||ph==='cuoi')&&!P.lock&&!M.lie&&M.woke){f.cd-=dt;if(f.cd<=0&&Math.abs(M.x-P.x)<230){f.cd=save.detu[f.k]?3.8:5.5;f.tw=.55;f.gx=M.x-(M.x>f.x?1:-1)*(f.boss?66:40);f.dam=.28;}}
  if(f.dam>0){f.dam-=dt;if(f.dam<=0&&(ph==='toi'||ph==='cuoi')){const n=Math.round((8+level()*2.1)*(TINH[f.k].net==='quau'?2.25:1.5));M.hit=.15;M.hp=Math.max(1,M.hp-n);shake=calm?0:3;SND.hit();fx.push({k:'hit',x:(f.x+M.x)/2,y:SC.G-38,t:0});if(R()<.6)fSay(any(['Xin lỗi nha đồng nghiệp!','Tao bị ép!','Quỳ đi, nhanh hơn!',...TINH[f.k].danh]),0);if(ph==='toi'&&M.hp<=M.max*.55)run(so());else if(ph==='cuoi'){P.pow=Math.min(100,P.pow+12);if(M.hp<=1)P.pow=100;ui();}}}
  if(t==='ngui'&&ph==='tim'&&fS<-1.2){const d=M.x-P.x;fSay(Math.abs(d)<50?'Mùi ngay đây nè chị!':d>0?'Khịt khịt… bên phải!':'Khịt khịt… bên trái!',1);}
  if(ph==='thu'&&!f.xong){f.xong=1;fSay(any(['Rồi mày cũng quen thôi.','Mới vô hả? Lương không có đâu.','Đưa đi, đừng cãi.']));}}
let act=null,aw=0;
function brain(m,dt){const f=ph==='cuoi';if(m.st==='chet')return;
  if(m.st==='cho'){act=null;const dx=P.x-m.x,a=Math.abs(dx);m.dir=dx>0?1:-1;if(ph==='toi'&&a>230&&!m.woke)return;m.woke=1;if(!m.boss&&a>70)m.x+=m.dir*(f?46:30)*dt*(f&&Math.sin(m.t*2)<0?-.6:1);m.gap-=dt;if(m.gap<=0&&!P.lock&&a<330){act=ATK[any(CH.atk)](m,f);aw=0;m.st='bao';}return;}
  if(act){aw-=dt;let n=0;while(aw<=0&&act&&n++<4){const r=act.next();if(r.done){act=null;m.st='cho';m.gap=(f?.55:1.15)*Math.max(.55,1-Math.min(14,hang(CH.k))*.03-thang*.08);}else{aw+=r.value||0;if(!r.value)break;}}if(aw<0)aw=0;}}
/* ---- bước thời gian ---- */
function step(dt){
  time+=dt;if(mt){const a=mt.t;mt.t+=dt;mt.sk=Math.max(0,(mt.sk||0)-dt);if(mt.t<50){const D=mt.D;mt.ks.forEach((_,i)=>{const h=1.35+i*.14;if(a<h&&mt.t>=h){mt.sk=.45;if(i%2===0)SND.no();}});if(a<2.1+D&&mt.t>=2.1+D)SND.cry();}if(mt.t>mt.end){const n=mt.ks.length;mt=null;$('talk').hidden=$('rtalk').hidden=true;say(n>1?'Đi một chuyến nữa thì '+n+' đứa mới rớt về':'Đi một chuyến nữa thì nó mới rớt về');}return;}if(stop>0){stop-=dt;return;}
  if(script){wait-=dt;let n=0;if(wait<=0&&tn&&tn.p===2)wait=.001;while(script&&wait<=0&&n++<3){const s=script,r=s.next();if(script!==s){wait=0;break;}if(r.done){script=null;break;}wait=r.value||0;if(!r.value)break;}}
  if(pov){pov.t+=dt;povSound();if(pov.t>pov.end)pov=null;return;}
  P.t+=dt;P.cool-=dt;P.inv-=dt;P.dash-=dt;P.show-=dt;thoai(dt);fS-=dt;dark+=(darkT-dark)*Math.min(1,dt*7);
  const ax=P.lock?0:keys.r-keys.l,dur=DUR[look.weapon];
  if(P.dash>0){P.vx=P.d*330;P.act='dash';if(R()<.5)dust(P.x,P.y-20,'#c8a8f0');}
  else{const atk=P.act==='hit'&&P.t<dur;P.vx+=(ax*(atk&&!P.air?35:mode==='home'?172:128)-P.vx)*Math.min(1,dt*(P.inv>.8?4:14));if(ax&&!atk)P.d=ax;P.vy+=640*dt;if(!atk){const a=P.air?'jump':ax?'run':'idle';if(a!==P.act){P.act=a;P.t=0;}}
    if(P.act==='run'){P.step-=dt;if(P.step<=0){P.step=.3;SND.geta(ph==='tim'?.2:.09);}}}
  P.x=cl(P.x+P.vx*dt,L.lo,L.hi);const o={x:P.x,y:P.y};if(P.dash<=0)P.y+=P.vy*dt;const f=FL(o);if(P.vy>=0&&P.y>=f){if(P.air&&P.vy>120)SND.geta(.12);P.y=f;P.vy=0;P.air=0;}else if(P.y<f-2&&!P.air)P.air=1;
  if(P.act==='hit'&&!P.done&&P.t>dur*.28){P.done=1;strike();}
  for(const q of roc)bayRk(q,dt);roc=roc.filter(q=>q.l>0);
  if(doan){doan.t+=dt;E=E.filter(e=>!(e.up>1.5));if(doan.t>1.5+doan.mt.D){mt=doan.mt;doan=null;keys.l=keys.r=0;E=E.filter(e=>!e.up);return;}}
  for(const e of E){e.t+=dt;e.hit-=dt;if(e.up){bayLen(e,dt);continue;}e.sT=(e.sT||0)-dt;e.vx*=Math.pow(.002,dt);if(e.st!=='chay'&&!e.lie)e.x+=(e.vx+(e.fly||0))*dt;if(e.vy||e.y<SC.G){e.vy+=640*dt;e.y+=e.vy*dt;if(e.y>=SC.G){e.y=SC.G;e.vy=0;}}
    if(e.culi)e.x+=(e.hx-e.x)*dt*2;else if(e.st!=='tron'&&e.st!=='chay')e.x=cl(e.x,L.lo+(e.boss?70:20),L.hi-(e.boss?70:20));}
  if(F&&M)theo(F,dt);
  if(M&&mode==='chap'&&(ph==='toi'||ph==='cuoi'))brain(M,dt);
  if(ph==='tim'){const q=Math.abs(P.x-M.x);heartT-=dt;if(heartT<=0){heartT=cl(q/420,.42,1.3);SND.heart(cl(1-q/620,.06,.75));const s=spots.find(s=>s.here);if(s&&q<240)s.t=.22;if(q<130&&R()<.5)mSay(cau(CH.k,'nup'),0);}}
  if(runner){runner.t+=dt;if(time&&runner.t>.8)runner.x-=170*dt;if(runner.x<-60)runner=null;}
  for(const q of pro){q.l-=dt;if(q.ay)q.vy+=q.ay*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const by=q.w?Math.sin(q.l*6)*3:0;if(!P.lock&&Math.abs(q.x-P.x)<13&&q.y+by>P.y-(q.k==='song'?6:54)&&q.y<P.y+4&&P.inv<=0){hurtP(q.vx?Math.sign(q.vx):P.d*-1);q.l=0;}if(q.ay&&q.y>SC.G-6){q.l=0;for(let i=0;i<4;i++)dust(q.x,SC.G);}}pro=pro.filter(q=>q.l>0);
  fx.forEach(q=>q.t+=dt);fx=fx.filter(q=>q.t<(q.k==='no'?.48:q.k==='big'?.26:q.k==='ban'?.32:.17));for(const q of parts){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=320*dt;}parts=parts.filter(q=>q.l>0);
  if(mode==='chap'&&parts.length<70&&R()<dt*(L.th==='tuyet'?26:5))parts.push({x:cam+R()*(W+80),y:-ex+R()*(ex+60),vx:-18-R()*16,vy:L.th==='tuyet'?24+R()*16:12+R()*10,l:9,c:L.th==='tuyet'?any(['#fff','#c4d6ea']):L.th==='mau'?any(['#7a1a24','#4a1020']):any(['#d8602e','#c8402e','#e8a83e']),s:2});
  const lead=ph==='thu'||ph==='xong'?(M.x+P.x)/2-W*.5:P.x-W*(W<240?.36:.4)+P.d*14,tx=cl(lead,0,Math.max(0,L.len-W));cam+=(tx-cam)*Math.min(1,dt*6);shake*=Math.pow(.0005,dt);
  if(mode==='home'){const q=E.filter(q=>!q.up&&Math.abs(q.x-P.x)<70).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0]||null;if(q!==gan){gan=q;if(q){q.cau=cauNha(q);q.cT=0;}}else if(q){q.cT+=dt;if(q.cT>dai(q.cau)+3){q.cau=cauNha(q);q.cT=0;}}}
  if(mode==='chap')quay(dt);
  const n=near();if(n!==step.n){step.n=n;$('use').hidden=!n;if(n)$('use').textContent=n[1];}
}
/* ---- nhìn bằng mắt con quỷ ---- */
/* con đường đền nhìn từ bụi cây */
function povBg(W,H){const c=mkc(W,H),q=c.getContext('2d'),hz=Math.round(H*.6),T=theme('mau'),R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.round(h));};const sk=sky('mau');q.drawImage(sk,0,Math.min(0,hz-SC.G-ex+20));q.drawImage(T.far,-40,hz-SC.G+16);q.drawImage(T.near,-90,hz-SC.G+4);if(W>400)q.drawImage(T.near,422,hz-SC.G+4);
  for(let y=hz;y<H;y++){const k=(y-hz)/(H-hz);R(0,y,W,1,k<.12?'#2a1024':k<.4?'#200c1c':'#180914');for(let x=0;x<W;x+=1)if(bay(x,y)<.13&&((x*7+y*13)%11)<4)R(x,y,2,1,'#3a1830');const w=10+k*W*.5,s=Math.floor(Math.pow(k,.45)*9);R(W/2-w,y,w*2,1,s%2?'#4a2a3c':'#553246');R(W/2-w,y,2+k*4,1,'#7a4454');R(W/2+w-2-k*4,y,2+k*4,1,'#2a1424');if(Math.floor(Math.pow((y+1-hz)/(H-hz),.45)*9)!==s)R(W/2-w,y,w*2,1,'#2a1424');}
  const put=(k,x,y,z)=>{const a=prop(k);q.drawImage(a,Math.round(x-a.width*z/2),Math.round(y-a.height*z),a.width*z,a.height*z);},gl=(x,y,z)=>{q.globalCompositeOperation='lighter';q.drawImage(glo('l',46,'#ff9d3c'),x-46*z,y-46*z,92*z,92*z);q.globalCompositeOperation='source-over';};
  put(CH?REG[CH.v].gate:'torii',W/2,hz+7,1);for(const [d,z,y] of [[34,.5,.04],[Math.min(74,W*.3),1,.17],[Math.min(150,W*.47),2,.46]])for(const s of [-1,1]){const Y=hz+(H-hz)*y;put('lamp',W/2+s*d,Y,z);gl(W/2+s*d,Y-39*z,z);}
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
let BX=[],KH=[];const doKhung=()=>{const o=stage.getBoundingClientRect();KH=[$('toast').firstChild,$('vvl').hidden?null:$('vvl')].filter(Boolean).map(e=>{const r=e.getBoundingClientRect();return{x:(r.left+r.right)/2-o.left,y:r.bottom-o.top+4,w:r.width/2+2,h:r.height+4};}).filter(q=>q.w>4);};
function bubble(el,t,on,x,y){if(!on||!t){if(!el.hidden)el.hidden=true;return;}el.hidden=false;if(el.textContent!==t||el.vw!==stage.clientWidth){el.textContent=t;el.vw=stage.clientWidth;el.bw=el.offsetWidth;el.bh=el.offsetHeight;}
  const k=S/(window.devicePixelRatio||1),hw=el.bw/2+6,X=cl((x-cam)*k,hw,Math.max(hw,stage.clientWidth-hw)),top=64,H=el.bh+8;let Y=Math.max(top+H,(oy+y)*k);
  for(const b of BX)if(Math.abs(b.x-X)<b.w+hw&&Y>b.y-b.h&&Y-H<b.y)Y=b.y-b.h;if(Y-H<top-1){Y=top+H;for(const b of BX.slice().sort((a,b)=>a.y-b.y))if(Math.abs(b.x-X)<b.w+hw&&Y>b.y-b.h&&Y-H<b.y)Y=b.y+H;}
  BX.push({x:X,y:Y,w:hw,h:H});el.style.transform=`translate(${Math.round(X)}px,${Math.round(Y)}px) translate(-50%,-100%)`;}
const TREO={ke:-32,tranh:-32,cuaso:-32};
function draw(){
  if(!L)return;$('play').classList.toggle('pov',!!(pov||mt));if(mt){drawTrang();return;}if(pov){$('talk').hidden=true;$('rtalk').hidden=true;drawPov();return;}$('htalk').classList.remove('to');
  const H=cv.height,sx=Math.round((R()-.5)*shake),sy=Math.round((R()-.5)*shake),C=Math.round(cam);g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0c0814';g.fillRect(0,0,W,H);g.setTransform(1,0,0,1,sx,oy+sy);
  {g.drawImage(sky(L.th),0,-ex);const nt=Object.keys(save.trang).length;if(nt&&L.th!=='mau'){const mx=Math.round(W*.66),my=52+Math.round(ex*.55)-ex;for(let i=0;i<Math.min(5,nt);i++){const a=-1.57+(i%2?1:-1)*Math.ceil(i/2)*.3,x=Math.round(mx+Math.cos(a)*31),y=Math.round(my+Math.sin(a)*31),u=Math.floor(time*4+i)%2;g.fillStyle='#fff3cf';g.fillRect(x-1,y-5,3,5);g.fillRect(x-1,y-8,3,2);g.fillRect(x-3,y-(u?7:4),1,2);g.fillRect(x+3,y-(u?4:7),1,2);}}const T=theme(L.th);tile(T.far,.08,0);tile(T.mid,.25,0);tile(T.near,.5,0);const wd=Math.floor(time*7);if(mode==='chap'){g.drawImage(T.fog,-(wd+C*.6|0)%512,SC.G-74);g.drawImage(T.fog,512-(wd+C*.6|0)%512,SC.G-74);}}
  if(mode==='home')g.drawImage(memo(bg,'room'+area,()=>buildHome(SC.H+low+4,ex,theme('tim').ground,AREA[area],TUONG[save.tuong])),-C,-ex);
  for(const [k,x,dy=0] of L.orn){const c=propT(k),X=x-C;if(X>W||X+c.width<0)continue;if(L.hu&&L.hu.has(x)){g.save();g.translate(Math.round(X+c.width/2),SC.G+4);g.rotate(.42);g.drawImage(c,-(c.width>>1),-c.height);g.restore();continue;}g.drawImage(c,X,SC.G-c.height+(mode==='home'?(x>AREA[area].END?4:TREO[k]?TREO[k]:dy):4));}
  if(L.rock)for(const [x,h] of L.rock)g.drawImage(propT('ledge'),Math.round(x)-C-2,SC.G-h-8);
  const A=AREA[area],roomC=()=>memo(bg,'room'+area,()=>buildHome(SC.H+low+4,ex,theme('tim').ground,A,TUONG[save.tuong]));if(mode==='home')for(const [x,y] of A.lamp)g.drawImage(prop('denTreo'),x-C-12,y);
  const f8=Math.floor;
  const mon=e=>{const X=Math.round(e.x-C);if(X<-130||X>W+130)return;if(e.up>0)veRk(X,e.y+e.sink-34+Math.min(e.boss?58:50,e.up*110),-1.571,e.boss?1.5:1);const f=f8(e.t*(e.mood===2?14:e.mood?8:5))%8;let c=yo(e.k,f,e.mood,e.culi||e.ph?1:tier);if(e.hit>.06)c=white(c);const w=e.st==='bao'?Math.round(Math.sin(time*70)*2):e.mood===2?Math.round(Math.sin(time*46)):0,ax=e.boss?100:YK.X,ay=e.boss?168:YK.Y;
    g.save();g.translate(X+w,Math.round(e.y+e.sink));if(e.lie){g.translate(0,-38);g.rotate(1.571);g.drawImage(c,-ax,-60);g.restore();return;}if(e.dir>0)g.scale(-1,1);g.drawImage(c,-ax,-ay);g.restore();if(e.mood===3){const q=(e.t*.5)%1;g.fillStyle='#e8f4ff';for(let i=0;i<3;i++){const u=(q+i*.33)%1,x=X+(e.boss?10:18)+u*14,y=SC.G-(e.boss?120:92)-u*20,w=u>.5?6:4;g.fillRect(x|0,y|0,w,1);g.fillRect((x|0)+(w>>1),(y|0)+(w>>1),1,1);g.fillRect((x|0)+(w>>1)-1,(y|0)+(w>>1)+1,1,1);if(w>4)g.fillRect((x|0)+4,(y|0)+2,1,1);g.fillRect(x|0,(y|0)+w-1,w,1);}}};
  if(F&&F.boss)mon(F);for(const e of E)if(e.boss||e.sink)mon(e);
  if(F&&!F.boss){g.fillStyle='#150d1c66';g.fillRect(Math.round(F.x-C-22),SC.G+1,44,2);mon(F);}
  if(mode==='home')for(const [k,x] of A.front)g.drawImage(prop(k),x-C,SC.G-prop(k).height+4);
  for(const s of spots){s.t-=1/60;const j=s.t>0?Math.round(Math.sin(time*60)*2):0;g.drawImage(propT('bush'),Math.round(s.x)-C-38+j,SC.G-42);if(s.bo){const x=Math.round(s.x)-C,y=SC.G-60;g.fillStyle='#150d1c';g.fillRect(x-7,y-7,14,14);for(let i=-4;i<4;i++){g.fillStyle='#ffd66a';g.fillRect(x+i,y+i,2,2);g.fillRect(x+i,y-i-1,2,2);}}}
  if(mode==='chap')tile(theme(L.th).ground,1,SC.G-8);else if(E.some(e=>e.boss)){const r=roomC();g.drawImage(r,0,SC.G+ex+3,L.len,SC.H-SC.G+low+1,-C,SC.G+3,L.len,SC.H-SC.G+low+1);}
  if(mode==='chap'&&low>40){g.fillStyle='#1b1230';g.fillRect(-8,SC.G+86,W+16,low);}
  g.globalCompositeOperation='lighter';for(const [k,x] of L.orn)if((k==='lamp'||k==='cotden')&&!(L.hu&&L.hu.has(x))&&dark<.6&&mode==='chap'){g.globalAlpha=.8+Math.sin(time*7+x)*.12;g.drawImage(glo('l',46,'#ff9d3c'),x-C-(k==='lamp'?24:29),SC.G-(k==='lamp'?80:122));}if(mode==='home')for(const [x,y] of A.lamp){g.globalAlpha=.62+Math.sin(time*5+x)*.06;g.drawImage(glo('h'+save.denM,74,DENMAU[save.denM][2]),x-C-74,y-48);}if(ph==='thu'||ph==='xong'){const x=Math.round((M.x+P.x)/2-C);g.globalAlpha=.5;g.drawImage(memo(props,'soi',()=>paint(190,300,(a,b)=>{const w=34+b*.2,k=1-Math.abs(a-95)/w;return k>0&&k*1.6>bay(a,b)?[150,70,60,b>296?0:54]:null;})),x-95,SC.G-292);}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const sh=(x,w)=>{g.fillStyle='#150d1c66';g.fillRect(Math.round(x-w),SC.G+1,w*2,2);g.fillRect(Math.round(x-w*.7),SC.G+3,Math.round(w*1.4),1);};
  for(const e of E)if(!e.boss&&!e.sink){sh(e.x-C,24);mon(e);}
  if(vq){const y=SC.G-15+Math.round(Math.sin(time*3)*2),X=Math.round(vq-C);sh(X,8);g.drawImage(monI(CH.k),X-12,y-12);const u=f8(time*5)%4;g.fillStyle='#fff6d0';for(const [a,b,i] of [[-12,-9,0],[11,-12,1],[13,4,2],[-9,7,3]])if(u===i){g.fillRect(X+a-1,y+b,3,1);g.fillRect(X+a,y+b-1,1,3);}}
  if(runner){const q=runner,k=f8(q.t*17)%10,c=q.t<.8?memo(q.c,'i',()=>drawHero(q.look,'idle',0).canvas()):memo(q.c,'r'+k,()=>drawHero(q.look,'run',k).canvas());sh(q.x-C,13);g.save();g.translate(Math.round(q.x-C),SC.G-HERO.Y);g.scale(-1,1);g.drawImage(c,-HERO.X,0);g.restore();}
  if(mode==='chap'){const f=theme(L.th).fog,q=((Math.floor(time*13)+C)%512+512)%512;g.drawImage(f,-q,SC.G-32);g.drawImage(f,512-q,SC.G-32);}
  /* bóng tối: chỉ chừa quanh con quỷ đang hoảng */
  if(dark>.03){g.fillStyle=`rgba(10,3,14,${dark*.82})`;g.fillRect(-10,-oy-10,W+20,H+20);}
  if(ph==='tim'||(ph==='so'||duoi&&ph==='toi')&&dark>.5){const m=E[0];for(const e of [m]){const X=Math.round(e.x-C);if(ph==='tim'&&Math.abs(P.x-e.x)<150){g.globalAlpha=.55;const y=SC.G-78;g.fillStyle='#fff8ea';const bl=f8(time*1.3)%4===0?1:3;g.fillRect(X-9,y+40,5,bl);g.fillRect(X+4,y+40,5,bl);g.globalAlpha=1;}}}
  const FR={idle:[8,7],run:[10,17],jump:[2,1],dash:[2,12],hit:[6,6/DUR[look.weapon]]}[P.act];let f=f8(P.t*FR[1]);f=P.act==='jump'?(P.vy<0?0:1):P.act==='hit'?Math.min(5,f):f%FR[0];
  const spook=mode==='chap'&&dark>.45&&ph!=='thu'&&ph!=='xong',Hc=spook?shade(P.act,f):hero(P.act,f),me=(c,x)=>{g.save();g.translate(Math.round(x),Math.round(P.y)-HERO.Y);if(P.d<0)g.scale(-1,1);g.drawImage(c,-HERO.X,0);g.restore();};
  sh(P.x-C,13);if(spook){g.globalCompositeOperation='lighter';g.drawImage(glo('r',40,'#a01c28'),Math.round(P.x-C)-40,Math.round(P.y)-80);g.globalCompositeOperation='source-over';}
  if(P.inv<=0||P.dash>0||P.lock||f8(time*16)%2){if(P.dash>0){g.globalAlpha=.35;me(Hc,P.x-C-P.d*14);me(Hc,P.x-C-P.d*28);g.globalAlpha=1;}me(Hc,P.x-C);
    if(spook&&Math.abs(P.vx)>40){const [hx,hy]=hero(P.act,f).head;g.fillStyle='#ff4a3099';g.fillRect(Math.round(P.x-C+P.d*(hx-HERO.X))-(P.d>0?16:0),Math.round(P.y)-HERO.Y+hy+1,16,1);}}
  for(const q of pro){const c=shotI(q.k),y=q.y+(q.w?Math.sin(q.l*6)*3:0);if(q.mark){g.fillStyle='#ff4a3088';const r=5+f8(time*10)%3;g.fillRect(Math.round(q.x-C-r),SC.G+1,r*2,2);}g.save();g.translate(Math.round(q.x-C),Math.round(y));if(q.d<0)g.scale(-1,1);g.drawImage(c,-12,-12);g.restore();}
  const at=(c,x,y,d=1)=>{g.save();g.translate(Math.round(x-C),Math.round(y));if(d<0)g.scale(-1,1);g.drawImage(c,-(c.width>>1),-(c.height>>1));g.restore();};
  for(const q of roc)veRk(q.x-C,q.y,q.d>0?0:Math.PI);
  for(const q of fx){if(q.k==='ban'){const x=q.x-C+q.d*q.t*760;g.fillStyle='#ffc94a';g.fillRect(Math.round(x)-(q.d>0?14:0),Math.round(q.y)-1,14,3);g.fillStyle='#fffbe6';g.fillRect(Math.round(x),Math.round(q.y)-2,5,5);}else{const a=fxi(q.k);at(a[Math.min(a.length-1,q.t/(q.k==='no'?.08:.06)|0)],q.x,q.y,q.d);}}
  if(ph==='cuoi'&&P.pow>=100){const a=time*5;for(let i=0;i<4;i++){g.fillStyle=i%2?'#ffc94a':'#ee5a24';g.fillRect(Math.round(P.x-C+Math.cos(a+i*1.57)*19),Math.round(P.y-28+Math.sin(a+i*1.57)*24),2,3);}}
  for(const q of parts){if(q.tim){g.globalAlpha=Math.min(1,q.l*2);g.fillStyle=q.c;const x=Math.round(q.x-C),y=Math.round(q.y);g.fillRect(x-3,y-2,3,3);g.fillRect(x+1,y-2,3,3);g.fillRect(x-2,y,5,2);g.fillRect(x-1,y+2,3,1);g.fillRect(x,y+3,1,1);g.globalAlpha=1;continue;}g.fillStyle=q.c;g.fillRect(Math.round(q.x-C),Math.round(q.y),q.s,q.s);}
  if(P.show>0&&mode==='chap'){const x0=Math.round(P.x-C)-17,y0=Math.round(P.y)-78;for(let i=0;i<5;i++){g.fillStyle='#150d1c';g.fillRect(x0+i*7-1,y0-1,7,7);g.fillStyle=i<P.hp?'#e8483a':'#4a2a38';g.fillRect(x0+i*7,y0,5,5);}}
  BX=KH.slice();const nw=tn&&tn.w,cho=mode==='home'&&(P.lock||(near()||[])[2]?.[0]==='@'||near()&&near()[2][0]!=='#');let e=M,t=tn?tn.t:'',on=nw==='m';if(mode==='home'){on=0;e=E.filter(q=>Math.abs(q.x-P.x)<70).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];on=!!e&&(e.sT>0||nw!=='h'&&!cho);t=e?(e.sT>0?e.say:e===gan&&e.cT<dai(e.cau)+.4?e.cau:''):'';if(!e&&save.tron&&Math.abs((AREA[area].at[save.tron]||-999)-P.x)<60){e={x:AREA[area].at[save.tron],k:'giay',sink:1};on=1;t='“Em về quê. Đừng tìm em. Em nói thiệt đó.”';}}
  bubble($('talk'),t,on&&e,e?e.x:0,e?(e.up?e.y:SC.G)-(e.boss?(e.sink?(e.k==='xuong'?150:86):178):e.sink?66:e.k==='nhen'?88:114):0);bubble($('htalk'),tn?tn.t:'',nw==='h',P.x,P.y-74);bubble($('rtalk'),tn?tn.t:'',!pov&&(nw==='r'||nw==='f'&&F),nw==='r'?runner?runner.x:cam:F?F.x:0,SC.G-(nw==='r'?70:F&&F.boss?104:122));
}
/* ---- màn mở đầu: cả đám quỷ chạy trối chết, khuôn mặt nhô lên sau núi ---- */
const CHAY=['den','cuong','quy','bi','kappa','nien','pocong','soi','meo','dracu','ongke'];
function drawTitle(){const H=cv.height,T=theme('mau'),wide=W>H,low=wide?22:Math.round(H*.2),oy=H-low-SC.G,ex=Math.max(0,oy),t=calm?0:time;g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);{const k=sky('mau');g.fillStyle='#0a0412';g.fillRect(0,0,W,H);g.drawImage(k,0,Math.max(0,H-low+6-k.height));}g.setTransform(1,0,0,1,0,oy);cam=t*26;tile(T.far,.08,0);
  const f=face||(face=drawScare(look)),z=wide?H/240:Math.min(1,W/190),x=wide?W*.72:W*.47,y=(wide?H*.27:Math.min(H*.41,H-low-138))-50*z-oy+Math.round(Math.sin(t*.8)*3);g.drawImage(f,Math.round(x-186*z),Math.round(y-120*z),Math.round(340*z),Math.round(300*z));
  g.globalCompositeOperation='lighter';g.drawImage(memo(props,'gT',()=>glow(120,'#7a1420')),Math.round(x-120),Math.round(y-100));g.globalCompositeOperation='source-over';
  tile(T.mid,.25,18);tile(T.near,.5,14);{const q=Math.floor(t*30)%512;g.drawImage(T.fog,-q,SC.G-50);g.drawImage(T.fog,512-q,SC.G-50);}
  tile(T.ground,1,SC.G-8);
  const sp=78,n=CHAY.length,tot=Math.max(W+130,sp*n);CHAY.forEach((k,i)=>{const X=Math.round(((i*sp+t*64)%tot)-60),b=Math.abs(Math.sin(t*9+i*1.3))*7;g.fillStyle='#07030a88';g.fillRect(X-20,SC.G+1,40,2);g.save();g.translate(X,Math.round(SC.G-b));g.scale(-1,1);g.drawImage(yo(k,Math.floor(t*14+i)%8,2,1),-YK.X,-YK.Y);g.restore();});}
/* ---- màn đen kể chuyện ---- */
let skip=null;
function curtain(lines,done){const c=$('cap'),b=$('capt');c.hidden=false;c.classList.remove('off');b.replaceChildren();let i=0,j=0,tm,p=null,dead=0;const type=()=>{if(i>=lines.length){tm=setTimeout(fin,2300);return;}if(!p){p=document.createElement(i?'p':'h2');b.append(p);j=0;}
    if(j<lines[i].length){p.textContent=lines[i].slice(0,++j);if(j%2)SND.tick();tm=setTimeout(type,calm?4:34);}else{p=null;i++;tm=setTimeout(type,650);}};
  const fin=()=>{if(dead)return;dead=1;clearTimeout(tm);skip=null;done();c.classList.add('off');setTimeout(()=>{if(!skip)c.hidden=true;},420);};
  skip=()=>{if(i<lines.length){clearTimeout(tm);b.replaceChildren(...lines.map((l,k)=>Object.assign(document.createElement(k?'p':'h2'),{textContent:l})));i=lines.length;p=null;tm=setTimeout(fin,3200);}else fin();};type();}
/* ---- nút ---- */
function ui(){const c=mode==='chap';$('bso').hidden=c||!SO();$('home').hidden=!c||ph==='xong'||ph==='thua';$('bh').classList.toggle('full',ph==='cuoi'&&P.pow>=100||P.lock===2);$('nbag').textContent=save.xu;const o=save.gear.map((v,i)=>i===0||v>0);[...$('slots').children].forEach((b,i)=>{b.hidden=!o[i];b.setAttribute('aria-pressed',look.weapon===i);});$('slots').hidden=o.filter(Boolean).length<2;$('ndan').hidden=!look.weapon;$('ndan').textContent=look.weapon===4?mode==='home'?'Bắn thả ga':'Rocket: '+save.ten:look.weapon?'Bùa: '+save.dan+(save.bua?' (+'+save.bua+' lá)':''):'';}
/* cửa sang khu khác, hoặc mở bảng */
function vao(k){if(busy)return;if(k[0]==='#'){api.open('culi',k.slice(1));return;}if(k[0]!=='@'){api.open(k);return;}if(k==='@phong'&&!save.co.phong){api.open('nha');return;}SND.creak();goHome(k.slice(1));}
const toi=k=>{closeP();const a=Object.keys(AREA).find(a=>AREA[a].at[k]);if(a)goHome(a,AREA[a].at[k]+58);};
function sua(){delete props.denTreo;for(const k in bg)if(k.startsWith('room'))delete bg[k];store();if(area==='phong'){const x=P.x;goHome('phong',x);}}
function closeP(){$('panel').hidden=true;}
const api={dens:()=>({o:L.orn.filter(q=>q[0]===(REG[CH.v].lamp||"lamp")).map(q=>q[1]),h:L.hu}),chuyen:()=>{CH=CHAP[0];lamViec();const o=tin;tin=null;return o;},troChuyen,tangQua,traDo,nhan,bac,monI,dai,hinh:(k,f,m)=>yo(k,f,m,1),vv:()=>vv,vq:()=>vq,boc,toi,sua,SO,area:()=>area,P,look:()=>look,setLook(l){look={...l};frames={};darkF={};face=null;try{localStorage.setItem(LK,JSON.stringify(look));}catch{}ui();if(mode==='home')idle(Object.entries(KEYS).flatMap(([a,n])=>Array.from({length:n},(_,i)=>[a,i])),a=>hero(...a));},
 save,store,ui,goChap,goHome,level,near,say,pick(i){if(i&&!save.gear[i])return;const l={...look,weapon:i};api.setLook(l);if(mode==='chap')warm();},step,draw,st:()=>({mode,ph,M,E,spots,pov,mt,roc,script:!!script,pro,L,xin,cam,W,S,dark,F,duoi,area}),keys,jump,dash,hit,open(){},busy:()=>busy};
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.033,(t-last)/1000||0);last=t;if(document.hidden||api.hold)return;if(!L){time+=dt;drawTitle();return;}if($('panel').hidden&&$('cap').hidden||pov)step(dt);else if(!$('panel').hidden)time+=dt;draw();}
const rk=new ResizeObserver(doKhung);rk.observe($('toast'));rk.observe($('vvl'));const ro=new ResizeObserver(()=>{size();L?draw():drawTitle();});ro.observe(stage);
const hold=(id,k)=>{const b=$(id),off=()=>{keys[k]=0;};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[k]=1;});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,off);};
hold('bl','l');hold('br','r');for(const [i,f] of [['bj',jump],['bd',dash],['bh',hit]]){$(i).addEventListener('pointerdown',e=>{e.preventDefault();f();});$(i).addEventListener('click',e=>{if(e.detail===0)f();});}
$('vv').addEventListener('click',()=>{$('vvl').hidden=!$('vvl').hidden;});$('use').addEventListener('click',()=>{const n=near();if(n)vao(n[2]);});$('home').addEventListener('click',()=>{if(!busy&&mode==='chap'){pov=null;goHome();}});
$('cap').addEventListener('click',()=>{SND.start();skip&&skip();});addEventListener('pointerdown',()=>SND.start(),{capture:true});stage.addEventListener('pointerdown',e=>{if(mt)boqua();else if(P.lock===1&&!e.target.closest('button'))quaCau();});
stage.addEventListener('contextmenu',e=>e.preventDefault());
const K={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{SND.start();if(!$('cap').hidden){if(['Space','Enter','KeyJ','Escape'].includes(e.code)&&!e.repeat){e.preventDefault();skip&&skip();}return;}if(e.code==='Escape'){closeP();return;}if(!$('panel').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(K[e.code]){keys[K[e.code]]=1;e.preventDefault();return;}if(e.repeat)return;if((e.code==='Enter'||e.code==='KeyE')&&e.target.tagName!=='BUTTON'){const n=near();if(n){e.preventDefault();vao(n[2]);}return;}
  const f={Space:jump,ArrowUp:jump,KeyW:jump,ShiftLeft:dash,KeyK:dash,KeyJ:hit,KeyX:hit}[e.code];if(f){if(e.code==='Space'&&e.target.tagName==='BUTTON')e.target.blur();f();e.preventDefault();}if(/^Digit[1-5]$/.test(e.code))api.pick(+e.code[5]-1);});
addEventListener('keyup',e=>{if(K[e.code])keys[K[e.code]]=0;});addEventListener('blur',()=>{keys.l=keys.r=0;});
size();requestAnimationFrame(loop);return api;})();
