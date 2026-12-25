/* Màn chơi thử của bản thảo */
const DEMO=(()=>{
const cv=document.getElementById('cv'),g=cv.getContext('2d'),stage=document.getElementById('stage'),$=i=>document.getElementById(i);
let W=360,S=3,look={...LOOK0},sky,far,mid,near,ground,props={},frames={},yk={},ready=false,shake=0,stop=0,cam=0,time=0,fx=[],parts=[],nums=[];
const keys={l:0,r:0},bag={},caught={};
const P={x:110,y:SC.G,vx:0,vy:0,d:1,act:'idle',t:0,dash:0,cool:0,air:0,hp:5,inv:0,pow:0,sup:0,done:0};
const TALK={den:['Hù! Sợ chưa nhóc?','Dạ em đi soi đèn liền ạ…'],dudu:['Lè lè lè, chạy đi!','Dạ để em che nắng…'],meo:['Méo! Núi này của tao!','Meo… em bắt chuột ạ…'],quy:['Người à? Đủ nhét kẽ răng!','Dạ củi bổ xong rồi sếp…'],kappa:['Xuống ao chơi với anh~','Dạ em tưới cây đây ạ…'],tuyet:['Lạnh không cưng?','Dạ rau em ướp rồi…'],chon:['Có tiền không? Đưa đây!','Dạ em bán hàng trả nợ…'],nhen:['Vào lưới rồi nhé!','Dạ em ngồi dệt đây…'],thien:['Kẻ phàm dám lên đây?','Dạ quạt vậy mát chưa ạ…']};
const E=[['den',330],['dudu',540],['meo',770],['kappa',1010],['quy',1260],['tuyet',1490],['chon',1720],['nhen',1960],['thien',2170]].map(([k,x],i)=>({k,x,hx:x,y:SC.G,hp:100,bad:1,t:i*.7,hit:0,vx:0,atk:0,d:-1,lv:YOKAI.find(q=>q.id===k).lv}));
const ROCK=[[425,48],[640,52],[900,46],[1140,54],[1610,50],[1850,56]];
const ORN=[['pine',-20],['torii',50],['jizo',222],['lamp',262],['maple',360],['lamp',620],['pine',690],['jizo',870],['maple2',930],['lamp',1160],['torii',1180],['pine',1380],['maple',1540],['jizo',1660],['lamp',1800],['maple2',1870],['pine',2060],['torii',2110]];
const hero=(a,f)=>{const k=a+f;if(!frames[k]){const s=drawHero(look,a,f);frames[k]=s.canvas({rim:'#a98be0',rimK:.35});}return frames[k];};
const yo=(k,f,b)=>{const q=k+f+b;return yk[q]||(yk[q]=drawYokai(k,f,b).canvas({rim:'#a98be0',rimK:.3}));};
const white={};const flash=(c,k)=>white[k]||(white[k]=(()=>{const q=mkc(c.width,c.height),h=q.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#fff';h.fillRect(0,0,q.width,q.height);return q;})());
const D35=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001010010','111101111101111','111101111001111'];
function num(n,x,y,c){[...String(n)].forEach((q,i)=>{const b=D35[+q];for(let k=0;k<15;k++)if(b[k]==='1'){g.fillStyle='#22121f';g.fillRect(x+i*8+(k%3)*2-1,y+(k/3|0)*2-1,4,4);}for(let k=0;k<15;k++)if(b[k]==='1'){g.fillStyle=c;g.fillRect(x+i*8+(k%3)*2,y+(k/3|0)*2,2,2);}});}
function size(){const r=stage.getBoundingClientRect(),dp=window.devicePixelRatio||1,ph=Math.round(r.height*dp);const low=r.width<=700?26:0;S=Math.max(1,Math.floor(ph/(195+low)));const H=Math.ceil(ph/S);W=Math.ceil(r.width*dp/S);cv.width=W;cv.height=H;cv.style.width=W*S/dp+'px';cv.style.height=H*S/dp+'px';cv.oy=H-SC.H-low;cv.ex=Math.max(0,cv.oy);sky=buildSky(W,cv.ex);}
function build(){far=buildFar(512);mid=pineRow(512,5,150,60,['#352a5c','#423470','#544284'],22,'#6a4f8a');near=pineRow(512,9,168,84,['#1f1c40','#2a2752','#383468'],13,'#4a3a6c');ground=buildGround(512);
  for(const k of ['torii','lamp','jizo','pine','rock'])props[k]=PROPS[k]().canvas({rim:'#8a6cc0',rimK:.3});props.maple=PROPS.maple(1).canvas();props.maple2=PROPS.maple(4).canvas();
  props.boss=[0,1].map(b=>Array.from({length:8},(_,f)=>{const c=drawYokai('xuong',f,b?0:1).canvas({edge:'#2a1d4c'}),h=c.getContext('2d'),im=h.getImageData(0,0,c.width,c.height),d=im.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const blue=d[i+2]>d[i]+50&&d[i+1]>90;if(!blue){d[i]=d[i]*.42+58;d[i+1]=d[i+1]*.36+36;d[i+2]=d[i+2]*.42+82;}}h.putImageData(im,0,0);return c;}));
  props.gl=glow(46,'#ff9d3c');props.gb=glow(40,'#4fa3ec');props.hit=[burst(13,.2,['#d8431e','#f8b03c','#fff6d0']),burst(20,.5,['#d8431e','#f8b03c','#fff6d0']),burst(15,.9,['#f8b03c','#fff6d0'])];
  props.big=[0,.3,.6,.9].map((k,i)=>burst(30+i*10,k,['#a81e2e','#ee5a24','#ffc94a','#fffbe6']));props.sl=[crescent(36,-2.2,.2,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-1.6,1.1,['#5cb8f4','#c8f0ff','#ffffff']),crescent(38,-.4,1.3,['#3f78c8','#8fd6f4'])];ready=true;}
const say=t=>{const e=document.createElement('p');e.textContent=t;$('toast').replaceChildren(e);clearTimeout(say.t);say.t=setTimeout(()=>e.remove(),2600);};
function floorAt(x,y){let f=SC.G;for(const [rx,h] of ROCK)if(x>rx+4&&x<rx+80&&y<=SC.G-h+3)f=Math.min(f,SC.G-h);return f;}
function jump(){if(P.air<2){P.vy=P.air?-205:-245;P.air++;P.act='jump';for(let i=0;i<5;i++)dust(P.x,P.y);}}
function dash(){if(P.cool<=0){P.dash=.2;P.cool=.55;P.vy=0;P.inv=Math.max(P.inv,.25);}}
function hit(){if(P.act==='hit'&&P.t<.26)return;P.act='hit';P.t=0;P.done=0;P.sup=P.pow>=100?1:0;if(P.sup){P.pow=0;hud();}}
const dust=(x,y,c)=>parts.push({x:x+(Math.random()-.5)*10,y:y-1,vx:(Math.random()-.5)*40,vy:-Math.random()*30,l:.4,c:c||'#8a7494',s:2});
function drop(e,n=1){const d=YOKAI.find(q=>q.id===e.k);bag[d.drop]=(bag[d.drop]||0)+n;bagUI();for(let i=0;i<6;i++)parts.push({x:e.x,y:e.y-40,vx:(Math.random()-.5)*120,vy:-80-Math.random()*90,l:.9,c:['#ffd66a','#f2e2b0','#e8923a'][i%3],s:2,g:1});}
function strike(reach,dmg,x0){let any=0;for(const e of E){const dx=(e.x-(x0??P.x))*P.d;if(dx<-14||dx>reach+20||Math.abs(e.y-P.y)>66)continue;any=1;hurt(e,dmg);if(look.weapon===3)break;}return any;}
function hurt(e,dmg){const d=YOKAI.find(q=>q.id===e.k),sup=P.sup;e.hit=.16;e.vx=P.d*(sup?210:75);e.atk=-.5;stop=sup?.13:.05;shake=sup?7:2.5;
  fx.push({k:sup?'big':'hit',x:e.x-P.d*16,y:P.y-34,t:0});
  if(!e.bad){drop(e);nums.push({n:1,x:e.x,y:e.y-90,t:0,c:'#ffd66a'});say('Bóc lột thêm: '+d.drop+' +1');return;}
  if(sup)dmg=100;nums.push({n:dmg*(3+(d.lv>>3)),x:e.x-8,y:e.y-88,t:0,c:sup?'#ffc94a':'#fff6e0'});e.hp=Math.max(sup?0:8,e.hp-dmg);
  if(e.hp<=0){e.bad=0;caught[e.k]=1;drop(e,2);say('Đã ghi '+d.n+' vào sổ yêu quái');$('nbook').textContent=Object.keys(caught).length+'/9';}
  else if(!sup){P.pow=Math.min(100,P.pow+22);if(e.hp<=8&&P.pow<100)P.pow=100;hud();}}
function hud(){$('pow').style.width=P.pow+'%';$('hp').style.width=P.hp*20+'%';$('bh').classList.toggle('full',P.pow>=100);$('powt').textContent=P.pow>=100?'Tuyệt chiêu sẵn sàng!':'Tuyệt chiêu';}
function bagUI(){const n=Object.values(bag).reduce((a,b)=>a+b,0);$('nbag').textContent=n;const l=$('bagl');l.replaceChildren(...(n?Object.entries(bag).map(([k,v])=>{const e=document.createElement('li');e.textContent=k+' ×'+v;return e;}):[Object.assign(document.createElement('li'),{textContent:'Trống trơn. Đấm một con quái để lấy nguyên liệu.'})]));}
function step(dt){
  time+=dt;if(stop>0){stop-=dt;return;}
  P.t+=dt;P.cool-=dt;P.inv-=dt;P.dash-=dt;
  const ax=keys.r-keys.l;if(P.dash>0){P.vx=P.d*330;P.act='dash';if(Math.random()<.5)dust(P.x,P.y-20,'#c8a8f0');}
  else{const atk=P.act==='hit'&&P.t<.36;const tv=ax*(atk&&!P.air?35:128);P.vx+=(tv-P.vx)*Math.min(1,dt*14);if(ax&&!atk)P.d=ax;P.vy+=640*dt;
    if(!atk){const a=P.air?'jump':ax?'run':'idle';if(a!==P.act){P.act=a;P.t=0;}}}
  P.x=Math.max(24,Math.min(SC.LEN-30,P.x+P.vx*dt));const oy=P.y;if(P.dash<=0)P.y+=P.vy*dt;const f=floorAt(P.x,oy);if(P.vy>=0&&P.y>=f){if(P.air&&P.vy>120)for(let i=0;i<4;i++)dust(P.x,f);P.y=f;P.vy=0;P.air=0;}else if(P.y<f-2&&!P.air)P.air=1;
  if(P.act==='hit'&&!P.done&&P.t>.1){P.done=1;const w=look.weapon,r=[46,72,64,250][w];
    if(w)fx.push({k:w===3?'gun':'sl',x:P.x+P.d*(w===3?46:26),y:P.y-32,t:0,d:P.d});if(w===3)fx.push({k:'shot',x:P.x+P.d*44,y:P.y-33,t:0,d:P.d});
    if(P.sup&&w!==3)fx.push({k:'big',x:P.x+P.d*44,y:P.y-34,t:0});strike(r,[14,20,28,16][w]);}
  for(const e of E){const d=P.x-e.x,near=Math.abs(d);e.t+=dt;e.hit-=dt;e.vx*=Math.pow(.002,dt);e.x+=e.vx*dt;
    if(!e.bad){e.x+=(e.hx-e.x)*dt*.8;continue;}
    if(near<200&&e.vx**2<400)e.d=d>0?1:-1;if(near<150&&Math.abs(d)>44&&e.atk<=0&&Math.abs(e.x-e.hx)<110)e.x+=e.d*24*dt;
    if(near<62){e.atk+=dt;if(e.atk>1.5){e.atk=-1.1;e.vx=e.d*150;}}else if(e.atk>0)e.atk=0;else e.atk=Math.min(0,e.atk+dt);
    if(e.atk<-.75&&near<34&&P.y>e.y-60&&P.inv<=0){P.inv=1.1;P.hp--;P.vx=e.d*260;P.vy=-120;P.air=1;shake=4;if(P.hp<=0){P.hp=5;say('Sợ xỉu… uống ngụm trà rồi đánh tiếp!');}hud();}}
  fx.forEach(q=>q.t+=dt);fx=fx.filter(q=>q.t<(q.k==='big'?.26:q.k==='shot'?.3:.17));nums.forEach(q=>q.t+=dt);nums=nums.filter(q=>q.t<.8);
  for(const q of parts){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g){q.vy+=320*dt;}}parts=parts.filter(q=>q.l>0);
  if(parts.length<60&&Math.random()<dt*5)parts.push({x:cam+Math.random()*(W+80),y:10+Math.random()*60,vx:-18-Math.random()*16,vy:12+Math.random()*10,l:9,c:['#d8602e','#c8402e','#e8a83e'][Math.random()*3|0],s:2});
  const tx=Math.max(0,Math.min(SC.LEN-W,P.x-W*.4+P.d*18));cam+=(tx-cam)*Math.min(1,dt*6);shake*=Math.pow(.0005,dt);
}
const tile=(c,k,y)=>{let x=-Math.floor(cam*k)%512;if(x>0)x-=512;for(;x<W;x+=512)g.drawImage(c,x,y);};
function draw(){
  const oy=cv.oy,sx=Math.round((Math.random()-.5)*shake),sy=Math.round((Math.random()-.5)*shake);g.setTransform(1,0,0,1,0,0);g.fillStyle='#160f2e';g.fillRect(0,0,W,cv.height);g.setTransform(1,0,0,1,sx,oy+sy);
  g.drawImage(sky,0,-cv.ex);tile(far,.08,0);const C=Math.round(cam),bf=Math.floor(time*3)%8;
  g.drawImage(props.boss[0][bf],Math.round(W*.52-cam*.16+90),22+Math.round(Math.sin(time*.6)*3));
  tile(mid,.25,0);tile(near,.5,0);
  for(const [k,x] of ORN){const c=props[k],X=x-C;if(X>W||X+c.width<0)continue;g.drawImage(c,X,SC.G-c.height+4);}
  for(const [x,h] of ROCK)if(x-C<W&&x-C>-90)g.drawImage(props.rock,x-C,SC.G-h-6);
  tile(ground,1,SC.G-8);
  g.globalCompositeOperation='lighter';for(const [k,x] of ORN)if(k==='lamp'&&x-C<W+40&&x-C>-90){g.globalAlpha=.8+Math.sin(time*7+x)*.12;g.drawImage(props.gl,x-C-24,SC.G-80);}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const sh=(x,w)=>{g.fillStyle='#150d1c66';g.fillRect(Math.round(x-w),SC.G+1,w*2,2);g.fillRect(Math.round(x-w*.7),SC.G+3,Math.round(w*1.4),1);};
  let talk=null;
  for(const e of E){const X=Math.round(e.x-C);if(X<-80||X>W+80)continue;const f=Math.floor(e.t*(e.bad?8:5))%8;let c=yo(e.k,f,e.bad);if(e.hit>.08)c=flash(c,e.k+f+e.bad);sh(e.x-C,24);
    const w=e.atk>1?Math.round(Math.sin(time*70)*1.5):0;g.save();g.translate(X+w,Math.round(e.y)-YK.Y);if(e.d>0)g.scale(-1,1);g.drawImage(c,-YK.X,0);g.restore();
    if(e.bad&&(e.hp<100||Math.abs(P.x-e.x)<120)){g.fillStyle='#22121f';g.fillRect(X-19,SC.G+7,38,5);g.fillStyle='#5a2434';g.fillRect(X-18,SC.G+8,36,3);g.fillStyle=e.hp<=8?'#ffc94a':'#e8483a';g.fillRect(X-18,SC.G+8,Math.ceil(e.hp*.36),3);}
    if(Math.abs(P.x-e.x)<130&&(!talk||Math.abs(P.x-e.x)<Math.abs(P.x-talk.x)))talk=e;}
  const F={idle:[8,7],run:[10,17],jump:[2,1],dash:[2,12],hit:[6,17]}[P.act];let f=Math.floor(P.t*F[1]);f=P.act==='jump'?(P.vy<0?0:1):P.act==='hit'?Math.min(5,f):f%F[0];
  sh(P.x-C,13);if(P.inv<=0||P.dash>0||Math.floor(time*16)%2){const H=hero(P.act,f);if(P.dash>0){g.globalAlpha=.35;for(const q of [14,28]){g.save();g.translate(Math.round(P.x-C)-P.d*q,Math.round(P.y)-HERO.Y);if(P.d<0)g.scale(-1,1);g.drawImage(H,-HERO.X,0);g.restore();}g.globalAlpha=1;}
    g.save();g.translate(Math.round(P.x-C),Math.round(P.y)-HERO.Y);if(P.d<0)g.scale(-1,1);g.drawImage(H,-HERO.X,0);g.restore();}
  const at=(c,x,y,d=1)=>{g.save();g.translate(Math.round(x-C),Math.round(y));if(d<0)g.scale(-1,1);g.drawImage(c,-(c.width>>1),-(c.height>>1));g.restore();};
  for(const q of fx){if(q.k==='hit'||q.k==='gun')at(props.hit[Math.min(2,q.t/.055|0)],q.x,q.y);if(q.k==='sl')at(props.sl[Math.min(2,q.t/.055|0)],q.x,q.y,q.d);if(q.k==='big')at(props.big[Math.min(3,q.t/.065|0)],q.x,q.y);
    if(q.k==='shot'){const x=q.x-C+q.d*q.t*760;g.fillStyle='#ffc94a';g.fillRect(Math.round(x)-(q.d>0?14:0),Math.round(q.y)-1,14,3);g.fillStyle='#fffbe6';g.fillRect(Math.round(x),Math.round(q.y)-2,5,5);}}
  if(P.pow>=100&&P.act!=='hit'){const a=time*5;for(let i=0;i<4;i++){g.fillStyle=i%2?'#ffc94a':'#ee5a24';g.fillRect(Math.round(P.x-C+Math.cos(a+i*1.57)*19),Math.round(P.y-28+Math.sin(a+i*1.57)*24),2,3);}}
  for(const q of parts){g.fillStyle=q.c;g.fillRect(Math.round(q.x-C),Math.round(q.y),q.s,q.s-(q.l>1&&Math.sin(q.l*9)>0?1:0));}
  for(const q of nums)num(q.n,Math.round(q.x-C),Math.round(q.y-q.t*26),q.c);
  /* lời thoại */
  const b=$('talk');if(talk){const dp=window.devicePixelRatio||1,k=S/dp;b.hidden=false;const t=TALK[talk.k][talk.bad?0:1];if(b.textContent!==t)b.textContent=t;const hw=b.offsetWidth/2+6;b.style.transform=`translate(${Math.round(Math.max(hw,Math.min(stage.clientWidth-hw,(talk.x-C)*k)))}px,${Math.round((oy+SC.G-(talk.k==='nhen'?84:106))*k)}px) translate(-50%,-100%)`;}else b.hidden=true;
}
let last=0,vis=true;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.033,(t-last)/1000||0);last=t;if(!ready||!vis||document.hidden)return;step(dt);draw();}
const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;api.on=e[0].intersectionRatio>.45;},{threshold:[0,.45,1]});io.observe(stage);
const ro=new ResizeObserver(()=>size());ro.observe(stage);
/* nút bấm: chạm nhiều ngón cùng lúc được */
const hold=(id,k)=>{const b=$(id),off=()=>{keys[k]=0;};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[k]=1;});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,off);};
hold('bl','l');hold('br','r');for(const [i,f] of [['bj',jump],['bd',dash],['bh',hit]]){$(i).addEventListener('pointerdown',e=>{e.preventDefault();f();});$(i).addEventListener('click',e=>{if(e.detail===0)f();});}
stage.addEventListener('contextmenu',e=>e.preventDefault());
const K={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};addEventListener('keydown',e=>{if(!api.on||e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('#maker,#book')))return;if(K[e.code]){keys[K[e.code]]=1;e.preventDefault();return;}
  if(e.repeat)return;const f={Space:jump,ArrowUp:jump,KeyW:jump,ShiftLeft:dash,KeyK:dash,KeyJ:hit,KeyX:hit}[e.code];if(f){if(e.code==='Space'&&e.target.tagName==='BUTTON')return;f();e.preventDefault();}if(/^Digit[1-4]$/.test(e.code))api.pick(+e.code[5]-1);});
addEventListener('keyup',e=>{if(K[e.code])keys[K[e.code]]=0;});addEventListener('blur',()=>{keys.l=keys.r=0;});
$('bbag').addEventListener('click',()=>{const o=$('bag').hidden;$('bag').hidden=!o;$('bbag').setAttribute('aria-expanded',o);});
const api={on:true,pick(){},look(l){look={...l};frames={};const jobs=Object.entries(KEYS).flatMap(([a,n])=>Array.from({length:n},(_,i)=>[a,i]));const me=api.job=(api.job||0)+1;const run=()=>{if(api.job!==me)return;const t=performance.now();while(jobs.length&&performance.now()-t<6)hero(...jobs.shift());if(jobs.length)setTimeout(run,16);};setTimeout(run,120);},P,E,fx:()=>({parts,cam,W,S})};
size();build();hud();bagUI();requestAnimationFrame(loop);
/* nạp trước khung hình quái để không khựng lúc gặp */
{const q=E.flatMap(e=>[1,0].flatMap(b=>Array.from({length:8},(_,f)=>[e.k,f,b])));const run=()=>{const t=performance.now();while(q.length&&performance.now()-t<6)yo(...q.shift());if(q.length)setTimeout(run,20);};setTimeout(run,300);}
return api;})();
