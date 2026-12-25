{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e;};
const crop=(s,x,y,w,h,o)=>{const c=s.canvas(o),q=mkc(w,h);q.getContext('2d').drawImage(c,-x,-y);return q;};
/* ---- biểu tượng ---- */
const IC={
 l(s){s.poly([[3,10],[12,2],[12,7],[17,7],[17,13],[12,13],[12,18]],'#f2e2b0',{bev:3});},
 r(s){s.poly([[17,10],[8,2],[8,7],[3,7],[3,13],[8,13],[8,18]],'#f2e2b0',{bev:3});},
 j(s){s.poly([[10,1],[17,9],[13,9],[13,13],[7,13],[7,9],[3,9]],'#8fd6f4',{bev:3});s.poly([[5,15],[15,15],[15,18],[5,18]],'#8fd6f4',{bev:2});},
 d(s){s.poly([[1,3],[9,10],[1,17],[4,10]],'#c8a8f0',{bev:3});s.poly([[9,3],[18,10],[9,17],[12,10]],'#c8a8f0',{bev:3});},
 h(s){s.poly([[2,12],[8,11],[8,18],[2,18]],'#d8452e',{bev:2});s.blob([[6,5],[12,3],[17,5],[18,11],[15,16],[8,16],[5,11]],'#f2bf98',{bev:4});for(const y of [6,9,12])s.line(12,y,17,y,'#a8604a');s.ell(9,11,3,1.8,'#f2bf98',{rot:-.4});},
 bag(s){s.cap(6,4,14,4,1.4,1.4,'#6a4030',{});s.blob([[3,8],[6,3.6],[14,3.6],[17,8],[17.4,17],[15,18.6],[5,18.6],[2.6,17]],'#a8683c',{bev:4});s.poly([[5,11],[15,11],[15,17],[5,17]],'#c8864a',{bev:3});s.poly([[3,7],[17,7],[16,10.6],[4,10.6]],'#8a5030',{bev:2});s.dot(10,10,'#ffd66a');s.dot(10,11,'#ffd66a');},
 book(s){s.poly([[3,2],[16,2],[16,18],[3,18]],'#8a2a3a',{bev:3});s.poly([[14,3],[17,3],[17,17],[14,17]],'#f2e2b0',{bev:1.5});s.poly([[6,4],[11,4],[11,13],[6,13]],'#f2e2b0',{bev:2});s.map(7,6,['r.r','.r.','rrr','.r.','r.r'],{r:'#c4343c'});}
};
const ico=k=>{const s=new PX.Spr(20,20);IC[k](s);return s.canvas();};
const wIco=k=>{if(!k)return ico('h');const s=new PX.Spr(k===1?44:36,k===1?44:36),c={k:PX.ramp('#3a3448'),g:PX.ramp('#e0ac48'),st:PX.ramp('#a9b4c8'),l:PX.ramp('#7a4e36')};weapon(s,k,k===1?[9,34]:k===2?[10,26]:[6,20],k===3?1.75:2.35,c);const q=mkc(k===1?44:36,k===1?44:36);q.getContext('2d').drawImage(s.canvas(),0,0);return q;};
document.querySelectorAll('[data-i]').forEach(b=>b.prepend(ico(b.dataset.i)));
/* ---- nhân vật ---- */
const KEY='san-yeu-look';let look={...LOOK0};try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in look)if(Number.isInteger(o[k])&&o[k]>=0&&LOOK[k]&&o[k]<LOOK[k].length)look[k]=o[k];}catch{}
const CROP={hair:[24,26,64,64],head:[24,22,64,64],face:[36,40,40,40],outfit:[30,50,56,54],back:[18,26,76,76]};
const TABS=[['hair','Tóc',['hairC']],['outfit','Đồ mặc',['main','sub']],['head','Trên đầu',[]],['face','Mặt',['skin','eye']],['back','Sau lưng',['sub']]];
const CN={hairC:'Màu tóc',main:'Màu áo chính',sub:'Màu phối',skin:'Da',eye:'Màu mắt'};
let tab=0,act='idle',seq=0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(look));}catch{}DEMO.look(look);slots();pcache={};}
function set(k,v){look[k]=v;save();opts();}
function tabs(){$('tabs').replaceChildren(...TABS.map(([k,n],i)=>{const b=el('button',{textContent:n,type:'button',onclick(){tab=i;tabs();opts();$('tabs').children[i].focus({preventScroll:true});}});b.setAttribute('aria-pressed',i===tab);return b;}));}
function opts(){const [k,,cs]=TABS[tab],me=++seq,box=$('opts'),act0=document.activeElement?.dataset?.o;
  const bs=LOOK[k].map((n,i)=>{const b=el('button',{type:'button',className:'op',onclick:()=>set(k,i)},el('span',{textContent:n}));b.dataset.o=k+i;b.setAttribute('aria-pressed',look[k]===i);return b;});
  const old=[...box.children];if(old.length===bs.length&&box.dataset.k===k)bs.forEach((b,i)=>{const c=old[i].querySelector('canvas');if(c)b.prepend(c);});
  box.dataset.k=k;box.replaceChildren(...bs);
  $('cols').replaceChildren(...cs.map(c=>{const r=el('div',{className:'sw'});r.append(...LOOK[c].map((h,i)=>{const b=el('button',{type:'button',onclick:()=>set(c,i)});b.dataset.o=c+i;b.style.background=h;b.setAttribute('aria-label',CN[c]+' '+(i+1));b.setAttribute('aria-pressed',look[c]===i);return b;}));return el('div',{},el('h3',{textContent:CN[c]}),r);}));
  if(act0)document.querySelector(`#maker [data-o="${act0}"]`)?.focus({preventScroll:true});
  let i=0;const run=()=>{if(me!==seq)return;const t=performance.now();while(i<bs.length&&performance.now()-t<8){const c=crop(drawHero({...look,weapon:0,[k]:i}),...CROP[k]);bs[i].querySelector('canvas')?.remove();bs[i].prepend(c);i++;}if(i<bs.length)requestAnimationFrame(run);};run();}
const ACT=[['idle','Đứng'],['run','Chạy'],['jump','Nhảy'],['dash','Lướt'],['hit','Đánh']];
function acts(){$('acts').replaceChildren(...ACT.map(([k,n])=>{const b=el('button',{type:'button',textContent:n,onclick(){act=k;acts();}});b.setAttribute('aria-pressed',k===act);return b;}));}
$('rand').onclick=()=>{for(const k in look)if(k!=='weapon')look[k]=Math.floor(Math.random()*LOOK[k].length);save();opts();};
$('reset').onclick=()=>{look={...LOOK0,weapon:look.weapon};save();opts();};
/* thanh phòng thân */
function slots(){[...$('slots').children].forEach((b,i)=>b.setAttribute('aria-pressed',look.weapon===i));}
LOOK.weapon.forEach((n,i)=>{const b=el('button',{type:'button',title:n,onclick:()=>DEMO.pick(i)},wIco(i),el('i',{textContent:i+1}));b.setAttribute('aria-label',n);$('slots').append(b);});
DEMO.pick=i=>{look.weapon=i;save();};
/* xem trước to */
let pcache={};const pv=$('pv'),pg=pv.getContext('2d'),plinth=(()=>{const s=new PX.Spr(128,20);s.ell(60,9,42,7,'#6d5a72',{});s.ell(60,7,40,5.4,'#3f7a5c',{});return s.canvas();})();
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SP={idle:7,run:15,jump:2.2,dash:9,hit:11};
/* ---- sổ quái ---- */
const cards=YOKAI.map(d=>{const c=mkc((d.W||YK.W),(d.H||YK.H)),st={d,c,bad:1,cache:{}},t=el('b',{textContent:d.n}),q=el('small');const b=el('button',{type:'button',className:'yk'+(d.boss?' boss':''),onclick(){st.bad^=1;up();}},el('span',{className:'pic'},c),t,q);
  const up=()=>{q.textContent=st.bad?`${d.boss?'Trùm núi, cấp 100':`Cấp ${d.lv}, hệ ${d.el.toLowerCase()}`}. Rơi: ${d.drop}`:`Đã ngoan. Việc mới: ${d.job.charAt(0).toLowerCase()+d.job.slice(1)}`;b.setAttribute('aria-pressed',!st.bad);b.setAttribute('aria-label',d.n+(st.bad?', bấm để đấm':', đã ngoan, bấm để thả'));};up();$('ylist').append(b);return st;});
const tiers=[1,4,7,10].map(k=>{const c=mkc(120,112);$('tiers').append(el('figure',{},c,el('figcaption',{textContent:'Bậc '+k})));return{k,c,cache:{}};});
const seen=new Set(),obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)),{rootMargin:'80px'});for(const s of [...cards,...tiers])obs.observe(s.c);obs.observe(pv);
let pt=0;function tick(t){requestAnimationFrame(tick);if(t-pt<60)return;pt=t;const s=calm?0:t/1000;
  if(seen.has(pv)){const n=KEYS[act];let f=calm&&act!=='idle'?Math.min(2,n-1):Math.floor(s*SP[act])%(act==='hit'?n+4:n);if(f>=n)f=n-1;const k=act+f,h=pcache[k]||(pcache[k]=drawHero(look,act,f).canvas());pg.clearRect(0,0,128,100);pg.drawImage(plinth,4,79);pg.drawImage(h,8,act==='jump'?-21:-13);}
  let budget=2;for(const q of [...cards,...tiers]){if(!seen.has(q.c))continue;const f=Math.floor(s*7)%8,k=f+'-'+(q.bad??1);let h=q.cache[k];if(!h){if(budget--<=0)continue;h=q.cache[k]=q.d?drawYokai(q.d,f,q.bad).canvas():drawYokai('den',f,1,q.k).canvas();}const g=q.c.getContext('2d');g.clearRect(0,0,q.c.width,q.c.height);g.drawImage(h,0,0);}}
tabs();opts();acts();slots();DEMO.look(look);requestAnimationFrame(tick);
}
