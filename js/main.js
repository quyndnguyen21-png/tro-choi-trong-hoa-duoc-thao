/* Vòng lặp vẽ và thao tác trực tiếp trên cảnh */
const $=id=>document.getElementById(id), cv=$('cv'), G=cv.getContext('2d',{alpha:false});
let scale=3,dpr=1,view='room',vf=0,purrT=0,uiOpen=false,ptr={x:-99,y:-99,on:false,seen:0,touch:false},stroke=null,lightH=-99,lightQ=[],glow=null;
const still=matchMedia('(prefers-reduced-motion: reduce)');
const parts=[];const puff=(x,y,vx,vy,l,c,gr=.12,s=1)=>{if(parts.length<130)parts.push({x,y,vx,vy,l,L:l,c,gr,s});};
const floats=[];
const POTS=['#f39a7c','#8fd0c2','#fff3dc','#7f9fd8','#ffd06a','#f2a9bd'].map((c,i)=>{const k=mk(36,30),g=ctxOf(k,true),d=c==='#fff3dc'?'#7f9fd8':'#fffaf0';
  R(g,3,3,30,6,c);R(g,3,3,30,1,sh(c,.6));R(g,3,8,30,1,sh(c,-.22));for(let j=0;j<16;j++){const w=26-(j>11?(j-11)*2:j*.25);R(g,18-w/2,9+j,w,1,c);R(g,18-w/2+1,9+j,3,1,sh(c,.45));R(g,18+w/2-4,9+j,4,1,sh(c,-.18));}
  if(i%3===0)for(let x=8;x<29;x+=5){R(g,x,14,2,2,d);}else if(i%3===1)for(let x=7;x<28;x+=6){R(g,x,16,3,1,d);R(g,x+3,14,3,1,d);R(g,x+3,15,1,1,d);}else FL.star(g,18,16,d,'#ffd06a',4);
  R(g,9,25,18,2,sh(c,-.3));return outline(k,.72);});
function hourNow(){
  const m=S.opt.sky;if(m==='night')return 21+((now()/60000)%7);if(m==='real'){const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;}
  // một ngày = 24 phút, đêm chiếm 60%; ván mới bắt đầu lúc hoàng hôn
  let f=((now()-S.born)/1440000+.375)%1;if(f<0)f+=1;return f<.4?5.4+f/.4*13.6:(19+(f-.4)/.6*10.4)%24;
}
function resize(){
  dpr=Math.min(4,window.devicePixelRatio||1);const cw=innerWidth,ch=innerHeight,dw=cw*dpr,dh=ch*dpr,pt=ch>cw*1.1;
  scale=Math.max(1,Math.floor((pt?Math.min(dw/252,dh/380):Math.min(dw/430,dh/262))+.3));
  const w=Math.ceil(dw/scale),h=Math.ceil(dh/scale);if(w===W&&h===H&&L)return;
  cv.width=w;cv.height=h;cv.style.width=w*scale/dpr+'px';cv.style.height=h*scale/dpr+'px';G.imageSmoothingEnabled=false;
  const v=dpr/scale, nav=(pt?$('foot'):$('nav')).getBoundingClientRect(), hud=$('hud').getBoundingClientRect();
  L=layout(w,h,Math.round(hud.bottom*v),Math.round((ch-nav.top)*v)+(pt?2:0));
  layers.room=buildRoom();layers.view=buildView();layers.yard=buildYard();layers.sky=null;lightH=-99;lightQ=[];layers.first=true;
}
function lighting(s){
  if(layers.first||Math.abs(s.h-lightH)>.22){lightH=s.h;layers.first?(relight(s),layers.first=false):lightQ.length||(lightQ=[()=>relight(s)]);}
  else if(lightQ.length)lightQ.shift()();
}
/* chậu và luống */
function drawSoil(o,x,y,w){
  const wet=o.s>=5&&(o.w2||grown(o)<.35), c=wet?'#3c211c':'#6b412e';R(G,x-w,y-3,w*2,4,c);R(G,x-w+2,y-4,w*2-4,1,sh(c,.12));for(let i=-w+2;i<w-1;i+=5)R(G,x+i,y-2+(i&1),2,1,sh(c,.2));
  if(o.s===0&&o.u>0)R(G,x-3*o.u,y-3,6*o.u,2,'#24100f');
  if(o.s===1||o.s===2){disc(G,x,y-1,5,'#24100f');R(G,x-8,y-4,4,2,'#8a5a3c');R(G,x+5,y-4,4,2,'#8a5a3c');if(o.s===2){R(G,x-2,y-2,2,2,'#e2b46a');R(G,x+2,y-1,2,2,'#c98f4a');if(o.u>0){G.globalAlpha=Math.min(1,o.u/2);disc(G,x,y-1,4,'#6b412e');G.globalAlpha=1;}}}
  if(o.s===3||o.s===4){const k=o.s===4?5:7-o.u;for(let j=0;j<k;j++)R(G,x-9+j*(o.s===4?1.6:1.2),y-3-j,18-j*(o.s===4?3.2:2.4),1,j>k-2?'#a06c48':'#835239');if(o.s===3)for(const [a,b] of [[-7,-6],[4,-9],[8,-5]])R(G,x+a,y+b,2,2,'#a06c48');}
}
const potionC=(()=>{const c=mk(26,32);potion(ctxOf(c,true),1,1);return outline(c,.75);})();
function drawPotion(g,t){const n=S.spells.speed||0,b=boosted();if(!n&&!b)return;const {x,y}=L.obj.potion;g.globalAlpha=.2;R(g,x-10,y+11,22,3,'#6b3a3a');g.globalAlpha=1;g.drawImage(potionC,x-13,y-18);
  if(b){const s=Math.ceil((S.boost-now())/1000);digits(g,(s/60|0)+':'+String(s%60).padStart(2,'0'),x,y-26,'#ffe08a');if(((t/33)|0)%5===0)puff(x+Math.random()*16-8,y-6,0,-.5,22,'#ffd34c',0,2);}else digits(g,String(n),x+11,y+7,'#ffe08a');}
const sway=(x,t)=>still.matches?0:Math.sin(t*.0011+x*.05)*.8;
function plantAt(o,x,y,t,bed){
  if(o.s<5)return;const p=P[o.id],c=plantSprite(p,stageOf(o)),sw=Math.round(sway(x,t));
  if(bed){for(const dx of bed>62?[-15,15,0]:[-13,13]){G.drawImage(c,0,0,SW,SH-24,x+dx-SW/2+sw,y-SH+(dx?0:2),SW,SH-24);G.drawImage(c,0,SH-24,SW,24,x+dx-SW/2,y-24+(dx?0:2),SW,24);}}
  else{G.drawImage(c,0,0,SW,SH-24,x-SW/2+sw,y-SH,SW,SH-24);G.drawImage(c,0,SH-24,SW,24,x-SW/2,y-24,SW,24);}
  if(grown(o)>=1&&((t/260+x)|0)%6===0)puff(x+Math.random()*26-13,y-12-Math.random()*p.h*.8,0,-.12,16,'#fff3b0',0);
}
function badge(o,x,y,t,q0){
  const n=nextTool(o);
  if(o.s>=5&&grown(o)<1){const left=Math.ceil(o.dur*(1-grown(o)));digits(G,(left/60|0)+':'+String(left%60).padStart(2,'0'),x,y+3,'#ffe9b8');}
  if(!n)return;const by=y-(o.s>=5?Math.max(26,P[o.id].h*[.25,.55,.9,1][stageOf(o)]+(q0?12:22)):27)+(still.matches?0:Math.round(Math.sin(t*.004+x)*1.2));
  R(G,x-10,by-9,20,18,'#2a1620');R(G,x-9,by-10,18,20,'#2a1620');R(G,x-9,by-9,18,18,n==='cut'?'#ffe08a':'#fbf0d6');R(G,x-2,by+10,4,2,'#2a1620');G.drawImage(iconCanvas(n),x-8,by-8);
  if(o.u>0){R(G,x-9,by+7,18,2,'#d8bf92');R(G,x-9,by+7,18*Math.min(1,o.u/NEED[n]),2,'#c94b45');}
}
function drawHook(h,x,y,t,own){
  if(!own)return;R(G,x-1,y+1,2,5,'#d8dfe0');R(G,x-1,y+5,4,1,'#8f9aa0');
  if(!h){if(((t/700)|0)%3===0||Object.keys(S.fresh).length===0){}else{G.globalAlpha=.8;R(G,x-5,y+9,11,1,'#fff3cf');R(G,x,y+4,1,11,'#fff3cf');G.globalAlpha=1;}return;}
  const k=Math.min(1,(now()-h.t)/DRY_MS),p=P[h.id],sw=Math.round(sway(x+9,t)*1.2);
  G.drawImage(bundleSprite(p,false),x-15+sw,y+3);if(k>0){G.globalAlpha=k;G.drawImage(bundleSprite(p,true),x-15+sw,y+3);G.globalAlpha=1;}
  if(k>=1){R(G,x-5,y+34,11,9,'#2a1620');R(G,x-4,y+35,9,7,'#ffe08a');ln(G,x-2,y+38,x,y+40,'#5a7a3a');ln(G,x,y+40,x+3,y+36,'#5a7a3a');}
  else{R(G,x-9,y+38,18,4,'#2a1620');R(G,x-8,y+39,16*k,2,'#f2b84a');}
}
function potSpots(){ // canh giữa số chậu đang có
  if(view!=='room')return S.beds.map((o,i)=>({o,x:L.beds[i].x,y:L.beds[i].y-9,base:L.beds[i].y,w:L.beds[i].w,i}));
  const n=S.pots.length,sp=L.pots[1].x-L.pots[0].x;return S.pots.map((o,i)=>({o,x:Math.round(W/2+(i-(n-1)/2)*sp),y:L.pots[0].y-20,base:L.pots[0].y,w:0,i}));
}
function hookSpots(){const a=view==='room'?S.hooks:S.yard,b=view==='room'?L.hooks:L.yard,n=a.length;if(view==='room'){const sp=L.hooks[1].x-L.hooks[0].x;return a.map((h,i)=>({h,x:Math.round(W/2+(i-(n-1)/2)*sp),y:b[0].y+2,i}));}return a.map((h,i)=>({h,x:b[i].x,y:b[i].y,i}));}
function render(t,dt){
  const s=skyAt(hourNow());lighting(s);
  if(view==='room'){
    const w=L.win;G.save();G.beginPath();G.rect(w.x,w.y,w.w,w.h);G.clip();drawSky(G,w.x,w.y,w.w,w.h*.7,s,t);G.drawImage(layers.viewL,w.x,w.y);ambient(t,s,w.x,w.y+w.h*.45,w.w,w.h*.5);G.restore();
    G.drawImage(layers.roomL,0,0);
    if(s.lamp<.7&&s.h>6&&s.h<18.6){G.globalAlpha=.09*(1-s.lamp);G.fillStyle='#fff0b0';for(let k=0;k<2;k++){const a=w.x+w.w*(.12+k*.45);G.beginPath();G.moveTo(a,L.tableY);G.lineTo(a+w.w*.3,L.tableY);G.lineTo(a+w.w*.46,H);G.lineTo(a+w.w*.1,H);G.fill();}G.globalAlpha=1;}
    if(L.clock){const c=L.clock,m=(s.h%1)*6.283-1.57,h=s.h/12*6.283-1.57;ln(G,c.x,c.y,c.x+Math.cos(h)*c.r*.55,c.y+Math.sin(h)*c.r*.55,'#3a2018');ln(G,c.x,c.y,c.x+Math.cos(m)*c.r,c.y+Math.sin(m)*c.r,'#e8585a');}
    drawCat(G,L.obj.cat.x,L.obj.cat.y,t,purrT>t);
    drawKitchen(G,t,s,still.matches);
    drawPotion(G,t);
    if(S.gDay!==today()&&((t/500)|0)%2)digitsBang(L.obj.gacha.x,L.obj.gacha.y-44);
  }else{
    drawSky(G,0,0,W,Math.round(L.hz*1.15),s,t);R(G,0,Math.round(L.hz*1.15),W,2,'#4a7d62');G.drawImage(layers.yardL,0,0);ambient(t,s,0,L.hz,W,H-L.hz);
  }
  hookSpots().forEach(k=>drawHook(k.h,k.x,k.y,t,true));
  const ps=potSpots();
  for(const q of ps){if(q.w){drawSoil(q.o,q.x,q.y-2,Math.min(28,q.w/2-5));plantAt(q.o,q.x,q.y-1,t,q.w);}else{G.globalAlpha=.3;R(G,q.x-15,q.base-1,32,3,'#2a1020');G.globalAlpha=1;G.drawImage(POTS[q.i%6],q.x-18,q.base-27);drawSoil(q.o,q.x,q.base-22,13);plantAt(q.o,q.x,q.base-22,t,0);}}
  for(const q of ps)badge(q.o,q.x,q.base-10,t,q.w);
  if(view==='yard')for(let i=S.beds.length;i<12;i++){const b=L.beds[i];if(i===S.beds.length){G.drawImage(iconCanvas('lock'),b.x-8,b.y-19);}for(let k=0;k<4;k++)R(G,b.x-b.w/2+7+k*b.w/4.6,b.y-13+(k%2),3,2,'#7aa04e');}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.gr;if(--p.l<=0){parts.splice(i,1);continue;}G.globalAlpha=Math.min(1,p.l/p.L*2);R(G,p.x,p.y,p.s,p.s,p.c);}G.globalAlpha=1;
  hand(t);
}
function digitsBang(x,y){R(G,x-4,y-2,9,11,'#2a1620');R(G,x-3,y-1,7,9,'#ffe08a');R(G,x,y,1,4,'#c94b45');R(G,x,y+6,1,1,'#c94b45');}
function ambient(t,s,x,y,w,h){
  if(still.matches)return;const n=portrait?9:14;
  for(let i=0;i<n;i++){if(s.star>.4){const a=t*.0004+i*2.1,X=x+((i*67+Math.sin(a)*26)%w+w)%w,Y=y+h*.2+((i*41)%(h*.7))+Math.cos(a*1.4)*8,b=Math.sin(t*.003+i*1.7);if(b>0){G.globalAlpha=b*.3;R(G,X-1,Y-1,3,3,'#d9f07a');G.globalAlpha=b;R(G,X,Y,1,1,'#fbffc0');}}
    else{const k=(t*.012*(1+i%3*.3)+i*53)%(h*1.4),X=x+((i*83+k*.7+Math.sin(k*.08+i)*9)%w+w)%w;G.globalAlpha=.9;R(G,X,y-h*.3+k,2,1,i%2?'#ffd3e0':'#f79bbb');}}G.globalAlpha=1;
}
function hand(t){
  if(uiOpen)return;let tool=stroke&&stroke.tool;const q=!tool&&!ptr.touch&&potUnder(ptr.x,ptr.y);if(q)tool=nextTool(q.o);if(!tool||ptr.touch&&!ptr.on)return;
  const on=!!stroke, a=on&&!still.matches?t*.02:0, dx=tool==='pat'?0:Math.sin(a)*2, dy=tool==='pat'||tool==='dig'?Math.abs(Math.sin(a))*4:Math.cos(a)*1.4;
  G.drawImage(toolSprite(tool),Math.round(ptr.x-6+dx),Math.round(ptr.y-(tool==='water'?22:8)-dy));
}
/* ---- thao tác ---- */
const potUnder=(x,y)=>potSpots().reverse().find(q=>q.w?Math.abs(x-q.x)<q.w/2+2&&y>q.base-Math.max(34,(q.o.s>=5?P[q.o.id].h*.7:0)+12)&&y<q.base+7:Math.abs(x-q.x)<21&&y>q.base-Math.max(48,(q.o.s>=5?P[q.o.id].h*.8:0)+26)&&y<q.base+9);
const hookUnder=(x,y)=>{const a=hookSpots().filter(k=>y>k.y-14&&y<k.y+44&&Math.abs(x-k.x)<28).sort((p,q)=>Math.abs(p.x-x)-Math.abs(q.x-x));return a[0];};
function setPtr(e){const r=cv.getBoundingClientRect();ptr.x=(e.clientX-r.left)*dpr/scale;ptr.y=(e.clientY-r.top)*dpr/scale;ptr.touch=e.pointerType==='touch';}
function fx(tool,x,y,id){const r=Math.random;
  if(tool==='dig'){for(let i=0;i<4;i++)puff(x+r()*12-6,y-2,r()*2-1,-1.4-r(),16,r()<.5?'#8a5a3c':'#5a3424',.16,2);sfx('dig');}
  else if(tool==='cover'){for(let i=0;i<4;i++)puff(x+r()*10-5,y-16,r()*.6-.3,.6,11,'#8a5a3c',.12,2);sfx('dig');}
  else if(tool==='pat'){for(let i=0;i<3;i++)puff(x+r()*20-10,y-3,r()*1.4-.7,-.4,9,'#c79a70',.04);sfx('pat');}
  else if(tool==='water'){for(let i=0;i<3;i++)puff(x+r()*14-7,y-18,r()*.4-.2,.8,13,r()<.4?'#dff2ff':'#6db4ea',.14);sfx('water');}
  else if(tool==='cut'){for(let i=0;i<5;i++)puff(x+r()*20-10,y-14-r()*16,r()*2-1,-.8-r(),20,[P[id].c1,P[id].c2,'#8fbb4a'][r()*3|0],.08,2);sfx('cut');}
}
function work(q,tool,amt){
  const o=q.o;if(nextTool(o)!==tool)return;
  if(tool==='seed'){const id=S.seeds[S.held]?S.held:null;if(!id){endStroke();openSeedPicker(q);return;}sow(q,id);return;}
  o.u+=amt;if(!stroke||now()-stroke.fx>85){fx(tool,q.x,q.y,o.id);if(stroke)stroke.fx=now();}
  if(o.u<NEED[tool])return;o.u=0;
  if(tool==='cut'){harvest(q);return;}
  if(o.s===4){o.s=5;o.t0=now();o.dur=growTime(P[o.id]);sfx('pop');}
  else if(o.s<4)o.s++;
  else if(tool==='water'){o.w2=1;o.t0-=o.dur*1000*.08;gain('Tưới đúng lúc: mọc nhanh hơn, thu thêm 1');}
  else if(tool==='pat'){o.p2=1;gain('Vun gốc: thu thêm 1');}
  if(stroke)stroke.done=true;touch();hint();
}
function sow(q,id){const o=q.o;if(o.s!==1||!S.seeds[id])return;inc(S.seeds,id,-1);o.id=id;o.s=2;o.u=0;for(let i=0;i<4;i++)puff(q.x+i*2-3,q.y-14,0,.5,10,'#e2b46a',.12,2);sfx('seed');touch();hint();hud();}
function harvest(q){
  const o=q.o,p=P[o.id],n=(3+(o.w2?1:0)+(o.p2?1:0))*(view==='yard'?2:1),sd=1+(Math.random()<.4?1:0);
  inc(S.fresh,p.id,n);inc(S.seeds,p.id,sd);S.st.h++;Object.assign(o,{s:0,u:0,w2:0,p2:0,t0:0});delete o.id;
  toast('+'+n+' '+p.vn+' tươi, +'+sd+' hạt',p.id);levelUps(addXP(HARV_XP[p.r]*(n/4)));touch();hint();hud();
}
function endStroke(){stroke=null;ptr.on=false;}
cv.addEventListener('pointerdown',e=>{if(e.button)return;audioOn();setPtr(e);ptr.on=true;if(uiOpen)return;const {x,y}=ptr;
  const k=hookUnder(x,y);if(k){tapHook(k);ptr.on=false;return;}
  const q=potUnder(x,y);if(q){const tool=nextTool(q.o);if(tool){try{cv.setPointerCapture(e.pointerId);}catch(_){}stroke={tool,x,y,fx:0};work(q,tool,tool==='water'?.5:1);}else info(q);return;}
  tapScene(x,y);ptr.on=false;});
cv.addEventListener('pointermove',e=>{const ox=ptr.x,oy=ptr.y;setPtr(e);if(!stroke){cv.style.cursor=!uiOpen&&(potUnder(ptr.x,ptr.y)||hookUnder(ptr.x,ptr.y)||objUnder(ptr.x,ptr.y))?'pointer':'default';return;}
  const d=Math.min(24,Math.hypot(ptr.x-ox,ptr.y-oy)),q=potUnder(ptr.x,ptr.y);if(q&&stroke.tool!=='water'&&(d>.4))work(q,stroke.tool,stroke.tool==='seed'?1:d/20);});
for(const n of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,endStroke);
cv.addEventListener('pointerleave',()=>{if(!stroke)ptr.x=-99;});cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(uiOpen||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName))return;const n=+e.key;if(n>0){const q=potSpots()[n-1];if(q){audioOn();ptr.x=q.x;ptr.y=q.y;const t=nextTool(q.o);t?work(q,t,1):info(q);}}});
const info=q=>{const o=q.o;if(o.id)openPlant(o.id);};
function objUnder(x,y){if(view!=='room')return null;for(const k in L.obj){const o=L.obj[k];if(k==='potion'&&!S.spells.speed&&!boosted())continue;if(Math.abs(x-o.x)<(k==='book'?25:k==='cat'?22:k==='doll'?14:18)&&y>o.y-(k==='gacha'?36:20)&&y<o.y+16)return k;}return null;}
function tapScene(x,y){
  const k=objUnder(x,y);if(k==='cat'){purrT=performance.now()+1800;sfx('purr');for(let i=0;i<5;i++)puff(x+Math.random()*16-8,y-10,0,-.35,26,'#ee6f7f',0,2);toast(CATSAY[Math.random()*CATSAY.length|0]);return;}
  if(k==='potion')return openPanel('craft','spell');
  if(k==='doll')return openPanel('doll');
  if(k)return openPanel({book:'codex',craft:'craft',gacha:'gacha'}[k]);
  if(view==='yard'&&S.beds.length<12){const b=L.beds[S.beds.length];if(Math.abs(x-b.x)<b.w/2&&Math.abs(y-b.y+8)<14)return openPanel('shop','up');}
}
const CATSAY=['Grrr... mèo thích bạc hà mèo.','Mèo nhắc: cây khô kỹ mới ngâm dầu, kẻo mốc.','Mèo nhắc: cây có nhãn đỏ là cây độc, chỉ để ngắm.','Mèo nhắc: chạm hạt giống để đọc ý nghĩa và công dụng.','Mèo nhắc: rễ và vỏ thì sắc, hoa và lá thì hãm.','Mèo muốn nằm phơi trăng thêm chút nữa.'];
function tapHook(k){const a=view==='room'?S.hooks:S.yard;
  if(!k.h){if(!Object.keys(S.fresh).length){toast('Chưa có thảo mộc tươi. Thu hoạch rồi treo lên đây nhé');return;}openDryPicker(k.i);return;}
  const left=DRY_MS-(now()-k.h.t);if(left>0){toast(P[k.h.id].vn+' còn '+Math.ceil(left/1000)+' giây nữa là khô');return;}
  collect(a,k.i);sfx('pop');}
function collect(a,i){const h=a[i];inc(S.dry,h.id,h.n);a[i]=null;toast('+'+h.n+' '+P[h.id].vn+' khô',h.id);levelUps(addXP(P[h.id].r*2));touch();hint();}
function hang(a,i,id){const n=Math.min(5,S.fresh[id]||0);if(!n)return false;inc(S.fresh,id,-n);a[i]={id,n,t:now()};touch();return true;}
/* ---- vòng lặp ---- */
let last=0,cost=0,ft=33;
function frame(t){
  requestAnimationFrame(frame);const gap=uiOpen?110:ft;if(t-last<gap-2)return;const dt=Math.min(200,t-last);last=t;
  if(stroke&&stroke.tool==='water'){const q=potUnder(ptr.x,ptr.y);if(q)work(q,'water',dt/1000*1.9);}
  const a=performance.now();render(t,dt);cost=cost*.95+(performance.now()-a)*.05;ft=cost>22?66:cost>12?48:33; // máy yếu tự giảm nhịp
}
let hintTxt='';
function hint(){
  const ps=potSpots(),tools=ps.map(q=>nextTool(q.o)),hk=view==='room'?S.hooks:S.yard;let m;
  if(!S.starter)m='';
  else if(tools.includes('cut'))m='Cây đã nở. Miết kéo lên chậu để hái';
  else if(tools.includes('water')&&ps.some(q=>q.o.s===4))m='Giữ bình tưới trên chậu tới khi đất sẫm màu';
  else if(tools.includes('pat')&&ps.some(q=>q.o.s===3))m='Vỗ nhẹ để vun đất cho chặt';
  else if(tools.includes('cover'))m='Miết qua lại để lấp hạt';
  else if(ps.some(q=>q.o.s===1))m='Chạm vào hố để thả hạt '+(S.seeds[S.held]?P[S.held].vn:'giống');
  else if(tools.includes('water'))m='Cây đang khát, tưới thêm để thu nhiều hơn';
  else if(tools.includes('pat'))m='Vun gốc lần nữa để thu nhiều hơn';
  else if(hk.some(h=>h&&now()-h.t>=DRY_MS))m='Bó hoa đã khô, chạm để gỡ xuống';
  else if(Object.keys(S.dry).length&&S.st.c<3)m='Có thảo mộc khô rồi: chạm cối đá để pha chế';
  else if(Object.keys(S.fresh).length&&hk.some(h=>!h))m='Chạm móc trống trên dây để phơi, hoặc dùng tươi để bó hoa';
  else if(tools.includes('dig'))m='Miết xẻng lên chậu trống để đào đất';
  else m=S.gDay!==today()?'Máy hạt giống đang có lượt miễn phí hôm nay':'Cây đang lớn, ngồi ngắm trời một lát nhé';
  if(m&&boosted()){const s=Math.ceil((S.boost-now())/1000);m='Tốc Độ '+(s/60|0)+':'+String(s%60).padStart(2,'0')+'. '+m;}
  if(m!==hintTxt){hintTxt=m;$('hint').textContent=m;$('hint').hidden=!m;}
}
