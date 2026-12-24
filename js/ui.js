/* Giao diện: các tấm bảng gỗ mở lên trên cảnh */
const fmt=n=>Math.round(n).toLocaleString('vi-VN');
const time=s=>s<60?s+' giây':(s/60|0)+' phút'+(s%60?' '+s%60+' giây':'');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
PLANTS.forEach(p=>p.q=norm(p.vn+' '+p.en+' '+p.la));
/* chỗ giữ hình: data-p cây, data-k gói hạt, data-b bó khô, data-m thành phẩm, data-i biểu tượng */
const pic=(k,v,c='')=>`<i class="pic ${c}" data-${k}="${v}"></i>`, ic=(n)=>pic('i',n,'ic');
const packs=new Map(),prods=new Map();
let paintQ=[],painting=false;
function paint(root){paintQ.push(...root.querySelectorAll('i.pic:empty'));if(!painting)paintStep();}
function paintStep(){const t=performance.now();painting=true;while(paintQ.length&&performance.now()-t<12){const e=paintQ.shift();if(!e.firstChild&&e.isConnected)paintOne(e);}if(paintQ.length)requestAnimationFrame(paintStep);else painting=false;}
function paintOne(e){const d=e.dataset;let s;
  if(d.p)s=plantSprite(P[d.p],3);else if(d.k)s=packs.get(d.k)||packs.set(d.k,packetSprite(P[d.k])).get(d.k);else if(d.b)s=bundleSprite(P[d.b],true);
  else if(d.m){s=prods.get(d.m);if(!s){const [m,i]=d.m.split(':');s=productSprite(m,i.split('.'));if(prods.size>400)prods.clear();prods.set(d.m,s);}}else s=iconCanvas(d.i);
  const c=mk(s.width,s.height);c.getContext('2d').drawImage(s,0,0);e.append(c);}
const chips=(str,map,cls)=>[...str].map(c=>`<span class="chip ${cls}">${map[c]}</span>`).join('');
const rare=p=>`<span class="rare" style="background:${RARITY[p.r].c}">${RARITY[p.r].n}</span>`;
const coin=n=>`<b class="coin">${ic('coin')}${fmt(n)}</b>`;
const lockTxt=p=>p.lv?'Mở ở cấp '+p.lv:'Bán ở chợ';
function toast(m,id){const d=document.createElement('div');d.className='toast';if(id&&P[id])d.innerHTML=pic('p',id);const s=document.createElement('span');s.textContent=m;d.append(s);paint(d);const b=$('toasts');b.append(d);while(b.children.length>3)b.firstChild.remove();setTimeout(()=>d.remove(),2800);}
const gain=m=>toast(m);
function hud(){$('lv').textContent=S.lv;$('coins').textContent=fmt(S.coins);const n=need(S.lv);$('xpb').style.width=(S.lv>=MAX_LEVEL?100:Math.min(100,S.xp/n*100))+'%';$('xpt').textContent=S.lv>=MAX_LEVEL?'Cấp tối đa':fmt(S.xp)+' / '+fmt(n);
  const h=$('held');h.querySelector('i').outerHTML=pic('k',S.held);paint(h);$('heldn').textContent=P[S.held].vn+' ×'+(S.seeds[S.held]||0);h.dataset.n='×'+(S.seeds[S.held]||0);
  $('nav').querySelector('[data-o=gacha]').classList.toggle('dot',S.gDay!==today());$('viewb').querySelector('i').outerHTML=ic(view==='room'?'garden':'home');$('viewt').textContent=view==='room'?'Ra vườn':'Vào bếp';paint($('viewb'));}
/* ---- bảng ---- */
const panel=$('panel'),body=$('pbody'),dlg=$('dlg'),dbody=$('dbody');let cur=null,tab=null,lim=36,F={q:'',f:'all',m:'all',ok:false,s:'val'},mix_={m:'tea',ids:[]},retFocus=null;
const TITLES={codex:'Bách thảo',store:'Kho thảo mộc',craft:'Góc pha chế',shop:'Chợ phiên',gacha:'Máy hạt giống',order:'Đơn hàng xóm nhỏ',opt:'Cài đặt',doll:'Hình nhân vải'};
const TABS={store:[['prod','Thành phẩm'],['dry','Khô'],['fresh','Tươi'],['seeds','Hạt giống']],craft:[['book','Sách công thức'],['mix','Tự phối'],['spell','Bùa chú'],['doll','Hình nhân']],shop:[['seed','Mua hạt'],['new','Loài mới'],['up','Nâng cấp']]};
function setUI(){uiOpen=!panel.hidden||!dlg.hidden;document.body.classList.toggle('open',uiOpen);}
function openPanel(n,t){audioOn();endStroke();if(!cur)retFocus=document.activeElement;cur=n;tab=t||(TABS[n]?TABS[n][0][0]:null);lim=36;F.q='';panel.hidden=false;$('ptitle').textContent=TITLES[n];draw(true);setUI();sfx('pop');$('pclose').focus({preventScroll:true});}
function closePanel(){doll.run=null;doll.say='';panel.hidden=true;cur=null;setUI();hud();hint();if(retFocus&&retFocus.focus)retFocus.focus({preventScroll:true});}
function openDlg(h,cls=''){endStroke();dbody.innerHTML=h;dlg.className=cls;dlg.hidden=false;paint(dbody);dbody.scrollTop=0;setUI();$('dclose').focus({preventScroll:true});}
let onDlg=null;function closeDlg(){dlg.hidden=true;dbody.textContent='';const f=onDlg;onDlg=null;stopWork();setUI();if(f)f();else if(cur)draw();hud();hint();}
const more=(n)=>n>lim?`<button class="wide" data-a="more">Xem thêm ${Math.min(36,n-lim)} / còn ${fmt(n-lim)}</button>`:'';
function draw(top){
  const T=TABS[cur];$('ptabs').innerHTML=T?T.map(([k,n])=>`<button data-a="tab" data-v="${k}" aria-pressed="${k===tab}">${n}</button>`).join(''):'';$('ptabs').hidden=!T;
  const y=body.scrollTop;body.innerHTML=VIEWS[cur]();paint(body);body.scrollTop=top?0:y;list();
}
function list(){const el=$('list');if(!el)return;el.innerHTML=(LISTS[cur+(tab||'')]||(()=>''))();paint(el);if($('dollc')&&!doll.raf)dollLoop();}
const card=(p,extra,cls='')=>`<button class="card ${cls}" data-a="plant" data-v="${p.id}">${pic('p',p.id)}<b>${p.vn}</b><small>${p.en}</small>${rare(p)}${extra||''}</button>`;
const tagOpts=()=>`<option value="all">Tất cả nhóm</option><optgroup label="Công dụng">${Object.entries(MED).map(([k,v])=>`<option value="m${k}">${v}</option>`).join('')}</optgroup><optgroup label="Ý nghĩa tâm linh">${Object.entries(SPI).map(([k,v])=>`<option value="s${k}">${v}</option>`).join('')}</optgroup>`;
const hasTag=(p,f)=>f==='all'||(f[0]==='m'?p.med:p.spi).includes(f[1]);
const VIEWS={
 codex:()=>`<p class="lead">Đã có hạt của <b>${knownSet.size}</b> trên ${PLANTS.length} loài. Chạm một loài để đọc ý nghĩa tâm linh, công dụng và lưu ý.</p><div class="filters"><input id="fq" type="search" placeholder="Tìm tên Việt, Anh hoặc Latin" aria-label="Tìm cây"><select id="ff" aria-label="Lọc theo nhóm">${tagOpts()}</select></div><div id="list" class="grid"></div>`,
 store:()=>tab==='prod'?`<div id="list" class="rows"></div>`:`<div id="list" class="rows"></div>`,
 craft:()=>tab==='book'?`<p class="lead">Sách có ${fmt(BOOK.length)} công thức, bạn đã làm <b>${fmt(madeSet.size)}</b>.</p><div class="filters"><input id="fq" type="search" placeholder="Tìm tên cây hoặc công thức" aria-label="Tìm công thức"><select id="fm" aria-label="Cách bào chế"><option value="all">Mọi cách bào chế</option><option value="classic">Bài cổ điển (${CLASSICS.length})</option>${METHODS.map(m=>`<option value="${m.id}">${m.n}${m.lv>S.lv?' (cấp '+m.lv+')':''}</option>`).join('')}</select><label class="chk"><input id="fok" type="checkbox"> Làm được ngay</label></div><div id="list" class="rows"></div>`:tab==='spell'?spellView():tab==='doll'?dollView():mixView(),
 shop:()=>tab==='up'?upView():`<p class="lead">${tab==='seed'?'Hạt của các loài bạn đã mở khoá.':'Mua một lần để mở loài mới, kèm 3 hạt.'} Bạn có ${coin(S.coins)}</p><div id="list" class="rows"></div>`,
 gacha:gachaView,order:orderView,opt:optView,doll:dollView
};
const LISTS={
 codex(){const q=norm(F.q),a=PLANTS.filter(p=>p.q.includes(q)&&hasTag(p,F.f)).sort((x,y)=>isKnown(y)-isKnown(x)||x.r-y.r||(x.lv||99)-(y.lv||99));return a.slice(0,lim).map(p=>card(p,isKnown(p)?`<em>${S.seeds[p.id]||0} hạt</em>`:`<em class="lk">${S.seeds[p.id]?S.seeds[p.id]+' hạt. ':''}${lockTxt(p)}</em>`,isKnown(p)||S.seeds[p.id]?'':'off')).join('')+more(a.length)||'<p class="empty">Không có loài nào khớp. Thử bớt chữ hoặc đổi nhóm.</p>';},
 storeseeds(){const a=Object.keys(S.seeds);return a.map(i=>row(pic('k',i),P[i].vn,'Mọc trong '+time(P[i].grow),S.seeds[i],`<button data-a="plant" data-v="${i}">Tìm hiểu</button><button class="go" data-a="hold" data-v="${i}">Cầm hạt</button>`)).join('')||'<p class="empty">Hết hạt rồi. Ghé chợ hoặc máy hạt giống nhé.</p>';},
 storefresh:()=>herbs('fresh'),storedry:()=>herbs('dry'),
 storeprod(){const a=Object.keys(S.prod).sort((x,y)=>val(y)-val(x)),tot=a.reduce((s,k)=>s+val(k)*S.prod[k],0);return a.length?`<div class="sum"><span>Tổng giá trị ${coin(tot)}</span><button data-a="sellall">Bán hết</button></div>`+a.slice(0,lim).map(k=>{const o=ko(k);return row(pic('m',k),recipeName(o),'Giá '+fmt(val(k))+' xu',S.prod[k],`<button data-a="sell" data-v="${k}">Bán 1</button>${S.prod[k]>1?`<button data-a="selln" data-v="${k}">Bán ${S.prod[k]}</button>`:''}`);}).join('')+more(a.length):'<p class="empty">Chưa có thành phẩm nào. Phơi vài bó oải hương rồi ra góc pha chế.</p>';},
 craftbook(){const q=norm(F.q).split(' ').filter(Boolean);let a=BOOK.filter(b=>(F.m==='all'||(F.m==='classic'?CLASSIC.has(b.k):b.m===F.m))&&(!q.length||(b.q=b.q||norm(recipeName(b)+' '+THEME[b.tag])+' '+b.ids.map(i=>P[i].q).join(' '),q.every(w=>b.q.includes(w)))));
   const st=b=>M[b.m].lv<=S.lv&&canMake(b.m,b.ids)>0?0:b.lvl<=S.lv&&b.ids.every(i=>knownSet.has(i))?1:2;a.forEach(b=>b.o=st(b));if(F.ok)a=a.filter(b=>b.o===0);a.sort((x,y)=>x.o-y.o||x.lvl-y.lvl);
   return (a.length?`<p class="cnt">${fmt(a.length)} công thức</p>`:'')+a.slice(0,lim).map(b=>`<button class="row rec ${b.o===2?'off':''}" data-a="recipe" data-v="${b.k}">${pic('m',b.k)}<span class="tx"><b>${recipeName(b)}</b><small>${THEME[b.tag]}. ${b.ids.map(i=>`${P[i].vn} ${have(i,'a')}/1`).join(', ')}</small></span><span class="end">${coin(valueOf(b.m,b.ids))}<small>${madeSet.has(b.k)?'đã làm':b.o===0?'làm được':b.o===2?(M[b.m].lv>S.lv?'cấp '+M[b.m].lv:'chưa mở loài'):'thiếu vị'}</small></span></button>`).join('')+more(a.length)||'<p class="empty">Chưa có công thức nào khớp. Trồng thêm, hoặc bỏ bớt bộ lọc.</p>';},
 shopseed(){const a=PLANTS.filter(isKnown).sort((x,y)=>x.r-y.r);return a.slice(0,lim).map(p=>row(pic('k',p.id),p.vn,time(p.grow)+', '+RARITY[p.r].n.toLowerCase(),S.seeds[p.id]||0,`<button data-a="plant" data-v="${p.id}">Tìm hiểu</button><button class="go" data-a="buy" data-v="${p.id}" ${S.coins<seedPrice(p)?'disabled':''}>${coin(seedPrice(p))}</button>`)).join('')+more(a.length);},
 doll:dollList,craftdoll:dollList,
 shopnew(){const a=PLANTS.filter(p=>p.price&&!isKnown(p)).sort((x,y)=>x.price-y.price);return a.slice(0,lim).map(p=>row(pic('p',p.id),p.vn,p.en+', '+RARITY[p.r].n.toLowerCase(),'',`<button data-a="plant" data-v="${p.id}">Tìm hiểu</button><button class="go" data-a="unlock" data-v="${p.id}" ${S.coins<p.price?'disabled':''}>${coin(p.price)}</button>`)).join('')+more(a.length)||'<p class="empty">Bạn đã sưu tầm hết loài ở chợ.</p>';}
};
const ko=k=>{const [m,i]=k.split(':');return{k,m,ids:i.split('.')};},val=k=>{const o=ko(k);return valueOf(o.m,o.ids);};
const row=(p,t,s,n,b)=>`<div class="row">${p}<span class="tx"><b>${t}</b><small>${s}</small></span>${n===''?'':`<span class="n">×${n}</span>`}<span class="act">${b}</span></div>`;
function herbs(k){const a=Object.keys(S[k]).sort((x,y)=>P[y].r-P[x].r);return a.map(i=>row(pic(k==='dry'?'b':'p',i),P[i].vn,(k==='dry'?'Khô':'Tươi')+', bán thô '+herbPrice(P[i])+' xu',S[k][i],`<button data-a="plant" data-v="${i}">Tìm hiểu</button><button data-a="raw" data-k="${k}" data-v="${i}">Bán hết</button>`)).join('')||`<p class="empty">${k==='dry'?'Chưa có bó khô nào. Treo hoa tươi lên dây, khoảng 10 giây là khô.':'Chưa có thảo mộc tươi. Ra chậu hái thôi.'}</p>`;}
function upView(){return `<p class="lead">Bạn có ${coin(S.coins)}</p>`+Object.entries(UPG).map(([k,u])=>{const n=S[k].length,c=u.c[n];return `<div class="row">${ic({pots:'dig',beds:'garden',hooks:'dry',yard:'dry'}[k])}<span class="tx"><b>${u.n}</b><small>Đang có ${n} / ${u.max}</small></span><span class="act">${n<u.max?`<button class="go" data-a="up" data-v="${k}" ${S.coins<c?'disabled':''}>${coin(c)}</button>`:'<small>Đủ rồi</small>'}</span></div>`;}).join('');}
/* ---- trang tìm hiểu cây ---- */
function openPlant(id){const p=P[id],k=isKnown(p),q=encodeURIComponent(p.la.replace(/ var\..*/,'')),star=/\*/.test(p.planet+p.elem);
  const use=METHODS.filter(m=>dangerOf(m.id,[p.id])<2),bad=METHODS.filter(m=>dangerOf(m.id,[p.id])>1);
  openDlg(`<article class="plant"><header><div class="frame" style="border-color:${RARITY[p.r].c}">${pic('p',id,'big')}</div><div><h2>${p.vn}</h2><p>${p.en}<br><i lang="la">${p.la}</i></p>${rare(p)} <span class="safe s${p.safe}">${SAFETY[p.safe].n}</span></div></header>
  <section class="spi"><h3>Ý nghĩa tâm linh</h3><p>${p.tS}</p>${chips(p.spi,SPI,'c2')}<p class="pe">${PLANETS[p.planet.slice(0,2)]}, nguyên tố ${ELEMENTS[p.elem[0]]}${star?' (game gợi ý, chưa có tương ứng cổ điển)':''}</p></section>
  <section class="med"><h3>Công dụng theo y học</h3><p>${p.tM}</p>${chips(p.med,MED,'c1')}</section>
  <section class="warn"><h3>Lưu ý an toàn</h3><p>${p.tW}</p><p>${SAFETY[p.safe].d}</p></section>
  <dl><dt>Bộ phận dùng</dt><dd>${p.part}</dd><dt>Họ thực vật</dt><dd>${p.fam}. ${FAMILY_NOTE[p.fam]||''}</dd><dt>Thời gian mọc</dt><dd>${time(p.grow)}${growTime(p)<p.grow?', đang nhanh còn '+time(growTime(p)):''}</dd><dt>Hợp để làm</dt><dd>${use.map(m=>m.n).join(', ')}</dd>${bad.length?`<dt>Làm sẽ bị dán nhãn độc</dt><dd>${bad.map(m=>m.n).join(', ')}</dd>`:''}<dt>Đọc thêm</dt><dd><a href="https://pubmed.ncbi.nlm.nih.gov/?term=${q}">PubMed</a> <a href="https://powo.science.kew.org/results?q=${q}">Kew</a> <a href="https://en.wikipedia.org/w/index.php?search=${q}">Wikipedia</a></dd></dl>
  <footer>${!k&&S.seeds[id]?`<span>Đang có ${S.seeds[id]} hạt</span><button class="go" data-a="hold" data-v="${id}">Cầm hạt này</button>`:k?`<span>Đang có ${S.seeds[id]||0} hạt</span><button data-a="buy" data-v="${id}" data-d="1" ${S.coins<seedPrice(p)?'disabled':''}>Mua hạt ${coin(seedPrice(p))}</button>${S.seeds[id]?`<button class="go" data-a="hold" data-v="${id}">Cầm hạt này</button>`:''}`:p.lv?`<span>${ic('lock')} Mở khoá khi đạt cấp ${p.lv}</span>`:`<span>${ic('lock')} Bán ở chợ</span><button class="go" data-a="unlock" data-v="${id}" data-d="1" ${S.coins<p.price?'disabled':''}>Mở loài ${coin(p.price)}</button>`}</footer></article>`);}
let pickPot=null;
function openSeedPicker(q){pickPot=q?{v:view,i:q.i}:null;const a=Object.keys(S.seeds);openDlg(`<h2>Chọn hạt để gieo</h2><div class="grid">${a.map(i=>`<div class="cell"><button class="card" data-a="sow" data-v="${i}">${pic('k',i)}<b>${P[i].vn}</b><small>${time(P[i].grow)}</small><em>${S.seeds[i]} hạt</em></button><button class="mini" data-a="plant" data-v="${i}">Tìm hiểu</button></div>`).join('')}</div>${a.length?'':'<p class="empty">Bạn hết hạt giống.</p>'}<footer><button data-a="go" data-v="shop">Ra chợ mua hạt</button><button data-a="go" data-v="gacha">Máy hạt giống</button></footer>`);}
let dryI=0;function openDryPicker(i){dryI=i;const a=Object.keys(S.fresh);openDlg(`<h2>Treo gì lên dây?</h2><p>Mỗi móc treo tối đa 5 nhánh, khô sau khoảng 10 giây.</p><div class="grid">${a.map(x=>`<button class="card" data-a="hang" data-v="${x}">${pic('p',x)}<b>${P[x].vn}</b><em>${S.fresh[x]} tươi</em></button>`).join('')}</div><footer><button class="go" data-a="hangall">Treo kín các móc</button></footer>`);}
/* ---- pha chế ---- */
const dangerBox=o=>{const d=dangerText(o.m,o.ids);return d?`<div class="danger d${dangerOf(o.m,o.ids)}"><b>${d[0]}</b><p>${d[1]}</p></div>`:'';};
function openRecipe(k){const o=ko(k),m=M[o.m],n=canMake(o.m,o.ids),lv=m.lv<=S.lv,sh_=shared(o.m,o.ids),b=BOOKMAP.get(k);
  openDlg(`<article class="recipe"><header><div class="frame">${pic('m',k,'big')}</div><div><h2>${CLASSIC.has(k)?CLASSIC.get(k).n:m.n}</h2><p>${CLASSIC.has(k)?CLASSIC.get(k).d:b?THEME[b.tag]:'Công thức tự phối'}</p>${coin(valueOf(o.m,o.ids))}</div></header>${dangerBox(o)}
  <div class="rows">${o.ids.map(i=>`<div class="row">${pic(m.st==='k'?'b':'p',i)}<span class="tx"><b>${P[i].vn}</b><small>${m.g==='m'?[...P[i].med].map(c=>MED[c]).join(', '):[...P[i].spi].map(c=>SPI[c]).join(', ')}</small></span><span class="n ${have(i,'a')?'':'no'}">${have(i,'a')}/1</span></div>`).join('')}</div>
  <dl><dt>Dùng cây</dt><dd>${{k:'Khô hay tươi đều làm được, dùng cây khô thì thêm 50% điểm',t:'Tươi hay khô đều làm được, dùng cây tươi thì thêm 50% điểm',a:'Tươi hoặc khô'}[m.st]}</dd><dt>Nguyên liệu nền</dt><dd>${m.base}</dd><dt>Ngoài đời làm thế nào</dt><dd>${m.how}</dd><dt>Độ hoà hợp</dt><dd>${o.ids.length<2?'Một vị, không phối':sh_.length?'Cùng hướng về '+sh_.map(c=>(m.g==='m'?MED:SPI)[c].toLowerCase()).join(', '):'Các vị chưa chung công dụng, giá thấp hơn'}</dd></dl>
  <footer>${!lv?`<span>${ic('lock')} Học cách làm này ở cấp ${m.lv}</span>`:n<1?'<span>Còn thiếu vị thuốc</span>':[1,3,10].filter(x=>x===1||n>=x).map(x=>`<button class="go" data-a="make" data-v="${k}" data-n="${x}">Làm ${x}</button>`).join('')}</footer></article>`);}
function spellView(){return Object.entries(SPELLS).map(([id,s])=>{const k=spellKey(id),n=canMake('spell',s.ids),h=S.spells[id]||0,b=boosted()?Math.ceil((S.boost-now())/1000):0;return `<article class="recipe"><header><div class="frame">${pic('m',k,'big')}</div><div><h2>${s.n}</h2><p>${s.d}</p><b>Đang có ${h} lọ</b></div></header>
  <div class="rows">${s.ids.map(i=>`<button class="row" data-a="plant" data-v="${i}">${pic('p',i)}<span class="tx"><b>${P[i].vn}</b><small>Tươi hoặc khô${isKnown(P[i])||S.seeds[i]?'':'. '+lockTxt(P[i])}</small></span><span class="n ${have(i,'a')?'':'no'}">${have(i,'a')}/1</span></button>`).join('')}</div>
  <p class="lead" id="bst">${b?'Đang có hiệu lực, còn '+time(b)+'. Dùng thêm lọ sẽ cộng 5 phút.':''}</p><footer>${n<1?'<span>Cần đủ ba vị để pha thêm</span>':[1,3,10].filter(x=>x===1||n>=x).map(x=>`<button data-a="make" data-v="${k}" data-n="${x}">Pha ${x} lọ</button>`).join('')}<button class="go" data-a="cast" ${h?'':'disabled'}>Dùng 1 lọ</button></footer></article>`;}).join('');}
function mixView(){const m=M[mix_.m],av=PLANTS.filter(p=>have(p.id,'a'));mix_.ids=mix_.ids.filter(i=>av.some(p=>p.id===i));const ok=mix_.ids.length;
  return `<p class="lead">Bỏ từ 1 đến ${MIXMAX} vị vào cối, cây gì cũng được. Có khoảng ${fmt(COMBOS/1e9)} tỉ cách phối. Món nào độc sẽ bị dán nhãn.</p><div class="filters"><select id="mm" aria-label="Cách bào chế">${METHODS.map(x=>`<option value="${x.id}" ${x.id===m.id?'selected':''} ${x.lv>S.lv?'disabled':''}>${x.n}${x.lv>S.lv?' (cấp '+x.lv+')':''}</option>`).join('')}</select></div>
  <div class="mixbar">${ok?pic('m',keyOf(m.id,mix_.ids)):ic('craft')}<span class="tx"><b>${ok?mix_.ids.map(i=>P[i].vn).join(', '):'Cối đang trống'}</b><small>${ok?(BOOKMAP.has(keyOf(m.id,mix_.ids))?'Có trong sách công thức':'Công thức của riêng bạn')+', giá '+fmt(valueOf(m.id,mix_.ids))+' xu':'Hợp nhất với cây '+{k:'khô',t:'tươi',a:'tươi hoặc khô'}[m.st]}</small></span><button class="go" data-a="mixgo" ${ok?'':'disabled'}>Xem và làm</button></div>${ok?dangerBox({m:m.id,ids:mix_.ids}):''}
  <div class="grid">${av.map(p=>`<button class="card" data-a="mixadd" data-v="${p.id}" aria-pressed="${mix_.ids.includes(p.id)}">${pic(m.st==='k'?'b':'p',p.id)}<b>${p.vn}</b><em>${have(p.id,'a')}</em>${p.safe==='T'?'<em class="lk">Độc</em>':''}</button>`).join('')||`<p class="empty">Chưa có cây nào trong kho. Hái vài nhánh rồi quay lại nhé.</p>`}</div>`;}
/* thao tác trong bếp: khuấy, giã, buộc */
let job=null,jobR=0;
const ACT={stir:['Khuấy vòng tròn trong nồi','Khuấy'],pound:['Nhấn nhịp hoặc miết lên xuống để giã','Giã'],tie:['Kéo qua lại để quấn dây','Quấn']};
function startWork(k,n){const o=ko(k),m=M[o.m];n=Math.min(n,canMake(o.m,o.ids));if(n<1||m.lv>S.lv)return;job={k,o,m,n,p:0,need:effortOf(o.m,o.ids)*55+Math.log2(n+1)*40,x:80,y:50,a:0,hit:0,ph:0};
  openDlg(`<div class="work"><h2>${m.n}</h2><p>${DO[o.m]||ACT[m.act][0]}</p><canvas id="wc" width="160" height="110" aria-label="Bàn pha chế"></canvas><div class="bar"><i id="wb"></i></div><button id="wbtn" data-a="stroke">${ACT[m.act][1]}</button></div>`,'work');
  const c=$('wc'),g=ctxOf(c),ps=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*160,(e.clientY-r.top)/r.height*110,160/r.width];};let dn=false;
  c.addEventListener('pointerdown',e=>{dn=true;try{c.setPointerCapture(e.pointerId);}catch(_){}[job.x,job.y]=ps(e);if(job)push(26);});
  c.addEventListener('pointermove',e=>{if(!dn||!job)return;const [x,y]=ps(e),d=Math.hypot(x-job.x,y-job.y);job.x=x;job.y=y;push(Math.min(30,d));});
  for(const v of ['pointerup','pointercancel'])c.addEventListener(v,()=>dn=false);
  let lt=0;const loop=t=>{if(!job)return;jobR=requestAnimationFrame(loop);if(t-lt<31)return;lt=t;drawWork(g,t);};jobR=requestAnimationFrame(loop);}
function push(d){if(!job||job.fin)return;job.p+=d;job.ph+=d*.05;job.hit+=d;if(job.hit>30){job.hit=0;sfx(job.m.act==='stir'?'water':job.m.act==='pound'?'pat':'seed');}const b=$('wb');if(b)b.style.width=Math.min(100,job.p/job.need*100)+'%';if(job.p>=job.need){job.fin=1;setTimeout(finish,still.matches?0:180);}}
function stopWork(){cancelAnimationFrame(jobR);job=null;}
const DO={tea:'Kéo vòng tròn để rót nước và khuấy trà',bouquet:'Kéo qua lại để xếp hoa rồi gói',sachet:'Kéo qua lại để nhồi hoa và thắt nơ',broom:'Kéo qua lại để quấn cành vào cán',jam:'Khuấy đều tay cho mứt khỏi cháy',honey:'Khuấy chậm cho hoa chìm vào mật',soup:'Khuấy nồi súp',wreath:'Kéo qua lại để quấn dây quanh khung',infoil:'Kéo vòng tròn để rót dầu ngập lá',decoct:'Quạt lửa, khuấy ấm sắc',vinegar:'Nhấn nhịp cho lá dậy hương rồi rót giấm',syrup:'Khuấy cho đường tan',bath:'Nhấn nhịp để giã muối với hoa',tincture:'Nhấn nhịp để nhỏ từng giọt',salve:'Khuấy sáp ong tan vào dầu',candle:'Khuấy sáp rồi thả hoa',incense:'Kéo qua lại để quấn chỉ',glycerite:'Nhấn nhịp để nhỏ từng giọt',soap:'Khuấy hỗn hợp cho sánh',pillow:'Kéo qua lại để khâu gối',hydrosol:'Kéo vòng tròn canh lửa nồi chưng',ink:'Nhấn nhịp để nghiền màu',extract:'Nhấn nhịp để ép lấy tinh chất',perfume:'Nhấn nhịp để nhỏ từng tầng hương',press:'Nhấn nhịp để ép hoa cho phẳng',steam:'Khuấy nồi lá cho dậy hương',salt:'Nhấn nhịp để giã muối',cookie:'Nhấn nhịp để cán và ấn hoa lên bánh',omamori:'Kéo qua lại để luồn dây kết',candy:'Khuấy đường cho tan',mochi:'Nhấn nhịp để giã bột nếp',wine:'Kéo vòng tròn để rót rượu'};
const TOOLOF={tea:'kettle',infoil:'jug',wine:'jug',vinegar:'jug',tincture:'drop',glycerite:'drop',perfume:'drop',extract:'drop',hydrosol:'fan',decoct:'fan',mochi:'mallet',cookie:'pin',press:'book',ink:'pestle',bath:'pestle',salt:'pestle',pillow:'needle',omamori:'needle',sachet:'ribbon',bouquet:'ribbon',wreath:'ribbon',broom:'ribbon',incense:'ribbon',soup:'ladle',steam:'ladle'};
const wtools={};
function workTool(n,c){const key=n+c;if(wtools[key])return wtools[key];const g=new Buf(46,46),w='#c98a4a',hand=(x,y)=>{disc(g,x,y,5,'#f2b98c');R(g,x-5,y-2,7,2,'#ffd9b0');R(g,x-5,y+1,7,1,'#cf8560');for(let i=0;i<12;i++)R(g,x+1+i*.8,y+4+i,10,1,i<3?'#fff6df':'#5fae9e');};
  if(n==='kettle'){shp(g,26,14,rowsOf(18,t=>10+Math.sin(t*PI)*4),vol('#f8c544',.55));ln(g,14,20,4,12,'#f8c544',4);R(g,22,11,9,3,'#d99a2c');for(let a=0;a<20;a++)R(g,26+Math.cos(PI+a/19*PI)*11,13+Math.sin(PI+a/19*PI)*10,2,2,'#4c5262');}
  else if(n==='jug'){shp(g,26,12,rowsOf(22,t=>7+t*5),gls(c,.3));blade(g,19,13,PI+.3,8,3,'#e4f3f0',{f:'tri',v:false});ln(g,35,16,41,20,'#d8ecea',2);ln(g,41,20,37,30,'#d8ecea',2);}
  else if(n==='drop'){for(let i=0;i<16;i++)R(g,6+i,28-i,5,2,i<3?'#e4f3f0':i<10?c:'#e4f3f0');disc(g,26,9,6,'#d9484f');disc(g,24,7,2,'#ff9c90');hand(34,14);}
  else if(n==='fan'){petals(g,20,18,1,1,1,'#fff');for(let i=0;i<=20;i++){const t=PI*.9+i/20*PI*1.1;ln(g,24,24,24+Math.cos(t)*17,24+Math.sin(t)*15,i%4<2?'#fffaf0':c,2);}ln(g,24,24,30,40,w,3);hand(31,36);}
  else if(n==='mallet'){ln(g,18,14,40,34,w,4);blade(g,8,24,-.75,24,8,'#e2b06a',{f:'lin',v:false});hand(36,30);}
  else if(n==='pin'){blade(g,4,24,-.2,38,6,'#e2b06a',{f:'lin',v:false});disc(g,4,25,3,w);disc(g,42,17,3,w);}
  else if(n==='book'){R(g,4,14,36,16,'#5fae9e');R(g,4,14,36,2,'#a9dccf');R(g,6,26,34,3,'#fffaf0');HD.st5(g,22,20,5,'#ffd86a','#fff',{});hand(38,18);}
  else if(n==='pestle'){ln(g,8,34,28,10,w,7);ln(g,9,33,28,10,'#f6d3a0',2);disc(g,11,34,5,w);hand(30,12);}
  else if(n==='needle'){ln(g,4,30,20,16,'#dfe8ea',2);for(let a=0;a<30;a++)g.px(18+a*.5,18+Math.sin(a*.4)*4+a*.4,c);hand(25,14);}
  else if(n==='ribbon'){for(let a=0;a<34;a++)R(g,2+a*.7,30+Math.sin(a*.34)*4-a*.5,2,3,a%8<4?c:sh(c,.35));hand(28,14);}
  else if(n==='ladle'){ln(g,14,28,34,4,'#b9c4cc',2);disc(g,11,31,7,'#8d99a6');disc(g,11,30,6,'#dfe5e8');hand(34,8);}
  else{ln(g,12,30,34,4,w,3);ln(g,12,30,34,4,'#f6d3a0');blade(g,14,26,2.2,13,4,w,{v:false});hand(34,8);}
  return wtools[key]=g.outline(.66).canvas();}
function workBg(m,ids){const b=new Buf(160,110),r=rng(strHash(m)),c=CLOTH[r()*CLOTH.length|0],pt=PATN[r()*PATN.length|0],ac=CLOTH[(r()*CLOTH.length|0)][0];
  for(let y=0;y<58;y+=8)for(let x=0;x<160;x+=8){R(b,x,y,8,8,'#c5d8d2');R(b,x,y,7,7,(x*3+y*5)/8%9===4?mix(ac,'#fffdf4',.45):(x+y)/8%2?'#fdfbf4':'#eef7f2');R(b,x+1,y+1,3,1,'#ffffff');}
  R(b,0,56,160,5,'#efc084');R(b,0,56,160,1,'#fbe3b8');R(b,0,60,160,2,'#a86f45');const lo=mix(c[0],c[1],.7),hi=mix(c[0],c[1],.88);for(let y=62;y<110;y++)for(let x=0;x<160;x++){const q=pt(x+20,y+20);b.px(x,y,q>=1?lo:hi);}R(b,0,62,160,2,'#fffdf4');
  shp(b,80,95,[34,42,46,47,46,42,34],'#fffdf4');shp(b,80,95,[30,38,42,43,42,38,30],(X,Y)=>((X>>1)+Y)%2?sh(ac,.25):ac);const at=[[17,92],[143,92],[17,54],[143,54],[17,20]];ids.forEach((id,i)=>{const [x,y]=at[i];if(y<60)R(b,x-15,y+8,30,3,'#dda565');shp(b,x,y,[15,14,12,9],vol(i%2?'#8fd0c2':'#f3a08d'));shp(b,x,y-2,[12,14,15],'#fffaf0');for(const q of [-7,7,0])bloomAt(b,P[id],x+q,y-5-(q?0:3),4.6,i);});return b.canvas();}
function drawWork(g,t){const {m,o}=job,f=Math.min(1,job.p/job.need),q=Math.min(1,Math.round(f*21)/20);
  if(!job.bg){job.bg=workBg(o.m,o.ids);job.bl=o.ids.map((id,i)=>{const b=new Buf(17,17);bloomAt(b,P[id],8,8,5,i);return b.outline(.6).canvas();});}
  if(job.q!==q){job.q=q;job.sp=goodsBuf(o.m,o.ids,q).outline(.66).canvas();}
  g.drawImage(job.bg,0,0);g.globalAlpha=.16;for(let j=0;j<7;j++)R(g,34+j*1.5,96+j,92-j*3,1,'#5b3a4a');g.globalAlpha=1;
  const bob=m.act==='pound'&&!still.matches?Math.round(Math.max(0,Math.sin(job.ph*2))*1.5):0;g.drawImage(job.sp,32,4+bob,96,96-bob);
  const at=[[17,86],[143,86],[17,48],[143,48],[17,14]];if(f<.72&&!still.matches)job.bl.forEach((b,i)=>{for(let e=0;e<2;e++){const u=(job.ph*.16+i*.37+e*.5)%1,[x,y]=at[i];g.drawImage(b,Math.round(x+(80-x)*u-8),Math.round(y+(44-y)*u-Math.sin(u*3.14)*30-8));}});
  const n=TOOLOF[o.m]||'spoon',col=n==='jug'||n==='drop'?mix(P[o.ids[0]].c1,'#e8a04a',.4):['#d9484f','#4a6cae','#f0b83c','#a98ad8','#5fae9e'][strHash(o.m)%5],s=workTool(n,col),ph=job.ph;let x=88,y=6;
  if(m.act==='stir'){x+=Math.cos(ph)*16;y+=Math.sin(ph)*5;}else if(m.act==='pound'){y-=Math.abs(Math.sin(ph*2))*13-8;x-=6;}else{x+=Math.sin(ph)*30-8;y+=26+Math.cos(ph)*4;}
  g.drawImage(s,Math.round(x),Math.round(y));
  if((n==='kettle'||n==='jug')&&f<.9)for(let j=0;j<20;j++){const w=(j+(t*.03|0))%4<3?2:1;R(g,x+(n==='kettle'?3:11)-j*.12,y+(n==='kettle'?13:14)+j,w,1,n==='kettle'?'#cfeaf4':col);}
  if(n==='drop'){const u=(ph*1.4)%1;disc(g,x+6,y+30+u*18,1.4,col);}
  if(f>.75){for(let i=0;i<7;i++){const a=i*.9+t*.002,d=50+Math.sin(t*.004+i)*4,X=80+Math.cos(a)*d,Y=52+Math.sin(a)*d*.72;R(g,X-1,Y,3,1,'#fff3b0');R(g,X,Y-1,1,3,'#fff3b0');}}
}
function finish(){if(!job)return;const {k,o,m,n}=job;stopWork();if(canMake(o.m,o.ids)<n){closeDlg();return;}const best=rightState(o.m,o.ids,n);
  if(o.m==='spell'){const id=spellOf(k);o.ids.forEach(i=>useHerb(i,m.st,n));inc(S.spells,id,n);S.st.c+=n;const xp=20+n*10,ups=addXP(xp);sfx('up');
    openDlg(`<div class="done"><div class="frame">${pic('m',k,'big')}</div><h2>${SPELLS[id].n}</h2><p>Pha được ${n} lọ, +${xp} điểm</p><footer><button class="go" data-a="close">Đặt lên bàn</button></footer></div>`);hud();onDlg=()=>{levelUps(ups);if(cur&&!uiOpenDlg())draw();};return;}
  o.ids.forEach(i=>useHerb(i,m.st,n));inc(S.prod,k,n);S.st.c+=n;const isNew=!madeSet.has(k);if(isNew)madeSet.add(k);const v=valueOf(o.m,o.ids),xp=Math.round(((v*.16+effortOf(o.m,o.ids))*(1+(n-1)*.8)+(isNew?v*.2+4:0))*(best||m.st==='a'?1:.67));sfx('up');const ups=addXP(xp);touch();
  openDlg(`<div class="done"><div class="frame">${pic('m',k,'big')}</div><h2>${recipeName(o)}</h2><p>${n>1?n+' phần. ':''}${isNew?'Ghi thêm một công thức mới vào sổ tay. ':''}+${fmt(xp)} điểm</p>${dangerBox(o)}<p>Giá bán ${coin(v)}</p><footer><button data-a="sell" data-v="${k}" data-d="1">Bán 1</button><button class="go" data-a="close">Cất vào kho</button></footer></div>`);hud();onDlg=()=>{levelUps(ups);if(cur&&!uiOpenDlg())draw();};}
const uiOpenDlg=()=>!dlg.hidden;
function levelUps(ups){if(!ups||!ups.length)return;hud();sfx('up');const pl=ups.flatMap(u=>u.pl),me=ups.flatMap(u=>u.me),c=ups.reduce((s,u)=>s+u.c,0);
  openDlg(`<div class="done lvup"><h2>Lên cấp ${ups[ups.length-1].lv}</h2><p>Quà ${coin(c)}</p>${pl.length?`<h3>Loài mới, tặng 2 hạt mỗi loài</h3><div class="grid">${pl.map(p=>card(p)).join('')}</div>`:''}${me.length?`<h3>Cách bào chế mới</h3>${me.map(m=>`<div class="row">${pic('m',m.id+':lavender')}<span class="tx"><b>${m.n}</b><small>${m.how}</small></span></div>`).join('')}`:''}<footer><button class="go" data-a="close">Tiếp tục</button></footer></div>`);}
/* ---- gacha ---- */
let rolling=false,gres=null;const G_COST=90,G5=400;
function gachaView(){const free=S.gDay!==today();return `<div class="gacha"><canvas id="gc" width="120" height="130" aria-label="Máy hạt giống"></canvas><div id="gres" class="grid">${gres||''}</div><div class="gbtn">${free?`<button class="go" data-a="roll" data-v="free" ${rolling?'disabled':''}>Quay miễn phí hôm nay (5 nang)</button>`:'<p>Lượt miễn phí quay lại vào ngày mai.</p>'}<button data-a="roll" data-v="1" ${rolling||S.coins<G_COST?'disabled':''}>1 nang ${coin(G_COST)}</button><button data-a="roll" data-v="5" ${rolling||S.coins<G5?'disabled':''}>5 nang ${coin(G5)}</button></div>
  <p>Chuỗi ngày ghé thăm: <b>${S.streak}</b>. Tỉ lệ gốc: ${G_RATE.slice(1).map((r,i)=>RARITY[i+1].n+' '+String(r).replace('.',',')+'%').join(', ')}. Cứ 30 nang chắc chắn có một hạt Quý trở lên khi bạn đạt cấp 8. Cấp dưới 8 ra tối đa Hiếm, dưới 20 tối đa Quý, dưới 36 tối đa Cực quý. Chỉ dùng xu trong game.</p></div>`;}
function drawGacha(t,shake){const c=$('gc');if(!c)return;const g=ctxOf(c),r=rng(6);g.clearRect(0,0,120,130);const x=60+(shake?Math.round(Math.sin(t*.06)*2):0);R(g,x-34,62,68,56,'#c94b45');R(g,x-34,62,10,56,'#e8796a');R(g,x+24,62,10,56,'#97332f');R(g,x-40,116,80,8,'#7a2c2a');R(g,x-24,70,48,18,'#ffe3a0');R(g,x-14,96,28,16,'#4a1c20');disc(g,x,79,8,'#d8a657');disc(g,x,79,6,'#f3cd7c');const a=shake?t*.012:.4;ln(g,x-Math.cos(a)*7,79-Math.sin(a)*7,x+Math.cos(a)*7,79+Math.sin(a)*7,'#8a5a30',3);disc(g,x,34,33,'#7fa6b0');disc(g,x,34,31,'#dcecea');const cs=['#e0607a','#f2c23c','#6f9ae0','#7ab05a','#b58ae0','#f2934c'];for(let i=0;i<22;i++){const q=Math.sqrt(r())*25,b=r()*3.14;ball(g,x+Math.cos(b)*q,38+Math.sin(b)*q*.75-(shake?Math.abs(Math.sin(t*.02+i))*9:0),5,cs[i%6]);}ln(g,x-22,18,x-10,8,'#ffffff',3);R(g,x-26,0,52,6,'#c94b45');R(g,x-26,0,52,1,'#ee927c');FL.star(g,x-30,111,'#ffe3a0','#c9862a',3);}
function roll(k){if(rolling)return;const free=k==='free',n=free?5:+k,c=free?0:n===5?G5:G_COST;if(free&&S.gDay===today()||S.coins<c)return;
  if(free){const y=new Date(Date.now()-864e5),ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();S.streak=S.gDay===ys?S.streak+1:1;S.gDay=today();}
  S.coins-=c;S.st.g+=n;const out=[];for(let i=0;i<n;i++)out.push(gachaOne());if(free&&S.streak>1){S.coins+=Math.min(100,S.streak*10);}saveLocal();dirty=true;cloudDirty=true;
  rolling=true;gres='';draw();sfx('gacha');const t0=performance.now(),D=still.matches?0:1100;const an=t=>{if(t-t0<D){drawGacha(t,true);requestAnimationFrame(an);return;}rolling=false;sfx('up');
    gres=out.map(o=>`<button class="card pop" style="border-color:${RARITY[o.p.r].c}" data-a="plant" data-v="${o.p.id}">${pic('k',o.p.id)}<b>${o.p.vn}</b>${rare(o.p)}<em>${o.isNew?'Loài mới, ':''}+${o.n} hạt</em></button>`).join('');if(cur==='gacha')draw();hud();hint();};requestAnimationFrame(an);hud();}
/* ---- đơn hàng ---- */
function ensureOrders(){while(S.orders.length<3)S.orders.push(newOrder());}
function orderView(){ensureOrders();return `<p class="lead">Hàng xóm trả cao hơn giá chợ. Nhìn công dụng họ cần rồi chọn món phù hợp.</p>`+S.orders.map((o,i)=>{const f=Object.keys(S.prod).filter(k=>fits(o,k)).sort((a,b)=>val(b)-val(a)).slice(0,4);return `<div class="order"><b>${o.who}</b><p>"${ASK[o.tag][0].toUpperCase()+ASK[o.tag].slice(1)}."</p><p><span class="chip ${o.g==='m'?'c1':'c2'}">${(o.g==='m'?MED:SPI)[o.tag]}</span> ${o.any?(o.g==='m'?'Món ăn uống hoặc dược phẩm nào cũng được':'Đồ trang trí, làm hương nào cũng được'):'Cần: '+M[o.m].n}</p><div class="fit">${f.map(k=>`<button class="go" data-a="give" data-i="${i}" data-v="${k}">${pic('m',k)}<span>${recipeName(ko(k))}</span>${coin(orderPay(k))}</button>`).join('')||'<small>Kho chưa có món hợp.</small>'}</div><button data-a="seek" data-i="${i}">Tìm công thức</button> <button data-a="skip" data-i="${i}">Đổi đơn khác</button></div>`;}).join('');}
/* ---- cài đặt ---- */
let wipeAsk=false;
function optView(){const o=S.opt;return `<div class="opts"><div class="row"><span class="tx"><b>Tiếng thao tác</b></span><button data-a="opt" data-v="snd" aria-pressed="${!!o.snd}">${o.snd?'Đang bật':'Đang tắt'}</button></div><div class="row"><span class="tx"><b>Nhạc hộp nền</b></span><button data-a="opt" data-v="mus" aria-pressed="${!!o.mus}">${o.mus?'Đang bật':'Đang tắt'}</button></div>
 <div class="row"><span class="tx"><b>Bầu trời</b><small>Pha trăng luôn theo ngày thật</small></span><select id="osky" aria-label="Bầu trời">${[['fast','Một ngày 24 phút'],['real','Theo giờ của bạn'],['night','Luôn là đêm']].map(([k,n])=>`<option value="${k}" ${o.sky===k?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="row"><span class="tx"><b>Lưu tiến trình</b><small>${cloudState}</small></span><claude-share></claude-share></div></div>
 <h3>Sổ tay của bạn</h3><p>Đã hái ${fmt(S.st.h)} lần, làm ${fmt(S.st.c)} thành phẩm, giao ${fmt(S.st.o)} đơn, bán được ${fmt(S.st.sold)} xu.</p>
 <h3>Về phần kiến thức</h3><p>Nội dung là bản tóm tắt để học làm quen, viết theo truyền thống thảo dược và green witch, không phải lời khuyên y tế. Hỏi bác sĩ hoặc dược sĩ trước khi dùng, nhất là khi mang thai, cho trẻ nhỏ hoặc đang uống thuốc.</p><p>Ý nghĩa tâm linh, hành tinh và nguyên tố thuộc tín ngưỡng dân gian, mỗi nguồn ghi một khác. Nên đọc thêm:</p>
 <ul><li><a href="https://www.nccih.nih.gov/health/herbsataglance">NCCIH, Herbs at a Glance</a></li><li><a href="https://www.ema.europa.eu/en/human-regulatory-overview/herbal-medicinal-products/european-union-monographs-list-entries">EMA, chuyên luận dược liệu châu Âu</a></li><li><a href="https://botanical.com/botanical/mgmh/comindx.html">M. Grieve, A Modern Herbal (1931)</a></li><li><a href="https://mpns.science.kew.org/">Kew, tên cây thuốc</a></li><li>Đỗ Tất Lợi, Những cây thuốc và vị thuốc Việt Nam</li><li>Scott Cunningham, Encyclopedia of Magical Herbs</li></ul>
 <h3>Chơi lại từ đầu</h3>${wipeAsk?'<p>Xoá toàn bộ vườn, kho và cấp độ? Việc này không hoàn tác được.</p><button data-a="wipe">Xoá hết</button> <button class="go" data-a="nowipe">Giữ lại</button>':'<button data-a="askwipe">Xoá tiến trình</button>'}`;}
/* ---- xử lý nút ---- */
const re=()=>{if(cur)draw();hud();touch();};
const ACTS={
 tab(v){tab=v;lim=36;F.q='';draw(true);},more(){lim+=36;list();},close(){closeDlg();},plant:v=>openPlant(v),recipe:v=>openRecipe(v),
 go(v){closeDlg();openPanel(v);},
 hold(v){S.held=v;touch();if(!dlg.hidden)closeDlg();if(cur)closePanel();hud();hint();toast('Đang cầm hạt '+P[v].vn,v);},
 sow(v){S.held=v;closeDlg();if(pickPot&&pickPot.v===view){const q=potSpots()[pickPot.i];if(q)sow(q,v);}pickPot=null;hud();hint();},
 buy(v,d){const p=P[v],c=seedPrice(p);if(!isKnown(p)||S.coins<c)return;S.coins-=c;inc(S.seeds,v,1);sfx('coin');if(d.d)openPlant(v);re();},
 unlock(v,d){const p=P[v];if(isKnown(p)||!p.price||S.coins<p.price)return;S.coins-=p.price;knownSet.add(v);inc(S.seeds,v,3);sfx('up');toast('Đã mở loài '+p.vn+', tặng 3 hạt',v);if(d.d)openPlant(v);re();},
 up(v){const u=UPG[v],n=S[v].length,c=u.c[n];if(n>=u.max||S.coins<c)return;S.coins-=c;S[v].push(v==='pots'||v==='beds'?newPot():null);sfx('up');re();},
 sell(v,d){if(!S.prod[v])return;sellP(v,1);if(d.d)closeDlg();else re();},selln(v){sellP(v,S.prod[v]||0);re();},sellall(){Object.keys(S.prod).forEach(k=>sellP(k,S.prod[k]));re();},
 raw(v,d){const n=S[d.k][v]||0,c=n*herbPrice(P[v]);if(!n)return;inc(S[d.k],v,-n);S.coins+=c;S.st.sold+=c;sfx('coin');toast('+'+fmt(c)+' xu');re();},
 hang(v){const a=view==='room'?S.hooks:S.yard;hang(a,dryI,v);closeDlg();sfx('seed');},
 hangall(){const a=view==='room'?S.hooks:S.yard;for(let i=0;i<a.length;i++)if(!a[i]){const f=Object.keys(S.fresh).sort((x,y)=>S.fresh[y]-S.fresh[x])[0];if(!f)break;hang(a,i,f);}closeDlg();sfx('seed');},
 make(v,d){startWork(v,+d.n);},stroke(){push(34);},mixadd(v){const i=mix_.ids.indexOf(v);if(i>=0)mix_.ids.splice(i,1);else if(mix_.ids.length<MIXMAX)mix_.ids.push(v);else toast('Cách này phối tối đa '+M[mix_.m].max+' vị');draw();},mixgo(){if(mix_.ids.length)openRecipe(keyOf(mix_.m,mix_.ids));},
 dolltry:v=>dollTry(v),dollfix(){dollFix();},
 roll:v=>roll(v),cast(){if(castSpeed()){sfx('up');toast('Tốc Độ! Cây nở trong 40 giây, hiệu lực còn '+time(Math.ceil((S.boost-now())/1000)));closePanel();}},
 give(v,d){const o=S.orders[+d.i];if(!o||!S.prod[v]||!fits(o,v))return;const c=orderPay(v);inc(S.prod,v,-1);S.coins+=c;S.st.sold+=c;S.st.o++;S.orders[+d.i]=newOrder();sfx('coin');toast(o.who+' trả '+fmt(c)+' xu');const u=addXP(c*.12+6);re();levelUps(u);},
 skip(v,d){S.orders[+d.i]=newOrder();re();},seek(v,d){const o=S.orders[+d.i],pre=o.g==='m';openPanel('craft','book');F.m=o.any?'all':o.m;F.q=THEME[o.tag];$('fq').value=F.q;$('fm').value=F.m;list();},
 opt(v){S.opt[v]=S.opt[v]?0:1;re();},askwipe(){wipeAsk=true;draw();},nowipe(){wipeAsk=false;draw();},
 wipe(){wipeAsk=false;adopt(fresh0());wiped=true;cloudDirty=true;gres=null;mix_.ids=[];view='room';closePanel();saveLocal();hud();starter();}
};
function sellP(k,n){const c=val(k)*n;if(!n)return;inc(S.prod,k,-n);S.coins+=c;S.st.sold+=c;sfx('coin');toast('+'+fmt(c)+' xu');const u=addXP(c*.03);if(u.length)setTimeout(()=>levelUps(u),50);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;audioOn();ACTS[b.dataset.a](b.dataset.v,b.dataset);});
body.addEventListener('input',e=>{const t=e.target;lim=36;if(t.id==='fq'){F.q=t.value;clearTimeout(F.t);F.t=setTimeout(list,140);}});
body.addEventListener('change',e=>{const t=e.target;lim=36;if(t.id==='ff'){F.f=t.value;list();}else if(t.id==='fm'){F.m=t.value;list();}else if(t.id==='fok'){F.ok=t.checked;list();}else if(t.id==='mm'){mix_.m=t.value;mix_.ids=[];draw();}else if(t.id==='osky'){S.opt.sky=t.value;layers.first=true;re();}});
$('nav').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b){F.m=F.f='all';F.ok=false;openPanel(b.dataset.o);}});
$('pclose').onclick=closePanel;$('dclose').onclick=()=>{if(job){closeDlg();return;}closeDlg();};$('optb').onclick=()=>openPanel('opt');$('held').onclick=()=>openSeedPicker(null);
panel.addEventListener('pointerdown',e=>{if(e.target===panel)closePanel();});dlg.addEventListener('pointerdown',e=>{if(e.target===dlg&&!job&&S.starter)closeDlg();});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!dlg.hidden)closeDlg();else if(cur)closePanel();}
  if(e.key==='Tab'&&uiOpen){const r=dlg.hidden?panel:dlg,a=[...r.querySelectorAll('button:not(:disabled),input,select,a[href]')].filter(x=>x.offsetParent);if(!a.length)return;const i=a.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();a[a.length-1].focus();}else if(!e.shiftKey&&(i<0||i===a.length-1)){e.preventDefault();a[0].focus();}}});
$('viewb').onclick=()=>{audioOn();endStroke();view=view==='room'?'yard':'room';parts.length=0;sfx('pop');hud();hint();};
/* ---- khởi động ---- */
function starter(){if(S.starter)return;openDlg(`<div class="done start"><div class="frame">${pic('k','lavender','big')}</div><h2>Gói quà khởi đầu</h2><p>Bà để lại cho bạn căn bếp nhỏ, ba chậu đất nung và 8 hạt oải hương. Đào đất, gieo, lấp, vun, tưới. Ba mươi giây sau hoa sẽ nở.</p><p>Hái xong có thể bó tươi, hoặc treo lên dây trước cửa sổ khoảng 10 giây cho khô rồi làm trà, túi thơm, chổi phù thuỷ.</p><footer><button data-a="plant" data-v="lavender">Oải hương là gì?</button><button class="go" data-a="close">Bắt đầu trồng</button></footer></div>`);onDlg=()=>{S.starter=true;touch();hint();hud();};}
{
  loadLocal();if(!knownSet.has('lavender'))knownSet.add('lavender');
  paint(document);hud();resize();hint();
  addEventListener('resize',()=>{clearTimeout(resize.t);resize.t=setTimeout(resize,120);});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(()=>{if(L){W=0;resize();}},60));
  starter();requestAnimationFrame(frame);
  setInterval(()=>{hint();if(cur==='gacha'&&!rolling)drawGacha(0,false);
    if(!Object.keys(S.seeds).length&&S.coins<seedPrice(P.lavender)&&!Object.keys(S.prod).length&&!Object.keys(S.fresh).length&&!Object.keys(S.dry).length&&![...S.pots,...S.beds].some(o=>o.s>1)&&![...S.hooks,...S.yard].some(Boolean)){inc(S.seeds,'lavender',3);S.held='lavender';toast('Bà hàng xóm cho bạn 3 hạt oải hương','lavender');hud();}
    if(dirty){dirty=false;saveLocal();cloudDirty=true;}},1000);
  setInterval(pushCloud,20000);
  const flush=()=>{saveLocal();pushCloud();};document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});addEventListener('pagehide',saveLocal);
  try{window.claude&&window.claude.hot&&window.claude.hot.snapshot(()=>{saveLocal();return{};});}catch(e){}
  initCloud(()=>{dlg.hidden=true;onDlg=null;if(cur)draw();setUI();hud();hint();toast('Đã mở lại vườn từ tài khoản của bạn');}).then(ownerGift).then(ok=>{if(!ok)return;const show=()=>openDlg(`<div class="done"><div class="frame">${pic('m',spellKey('speed'),'big')}</div><h2>Quà của chủ vườn</h2><p>3 hạt cho mỗi loài trong ${PLANTS.length} loài, và 10 Lọ Tốc Độ đang đợi trên bàn.</p><footer><button class="go" data-a="close">Nhận hết</button></footer></div>`);
    hud();hint();if(dlg.hidden)show();else{const f=onDlg;onDlg=()=>{if(f)f();if(dlg.hidden)show();};}});
}
