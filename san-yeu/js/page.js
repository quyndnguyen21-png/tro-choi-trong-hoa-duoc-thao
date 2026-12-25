{
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e;};
const crop=(s,x,y,w,h)=>{const c=s.canvas(),q=mkc(w,h);q.getContext('2d').drawImage(c,-x,-y);return q;};
/* ---- biểu tượng ---- */
const IC={
 l(s){s.poly([[3,10],[12,2],[12,7],[17,7],[17,13],[12,13],[12,18]],'#f2e2b0',{bev:3});},r(s){s.poly([[17,10],[8,2],[8,7],[3,7],[3,13],[8,13],[8,18]],'#f2e2b0',{bev:3});},
 j(s){s.poly([[10,1],[17,9],[13,9],[13,13],[7,13],[7,9],[3,9]],'#8fd6f4',{bev:3});s.poly([[5,15],[15,15],[15,18],[5,18]],'#8fd6f4',{bev:2});},
 d(s){s.poly([[1,3],[9,10],[1,17],[4,10]],'#c8a8f0',{bev:3});s.poly([[9,3],[18,10],[9,17],[12,10]],'#c8a8f0',{bev:3});},
 h(s){s.poly([[2,12],[8,11],[8,18],[2,18]],'#d8452e',{bev:2});s.blob([[6,5],[12,3],[17,5],[18,11],[15,16],[8,16],[5,11]],'#f2bf98',{bev:4});for(const y of [6,9,12])s.line(12,y,17,y,'#a8604a');s.ell(9,11,3,1.8,'#f2bf98',{rot:-.4});},
 so(s){s.poly([[3,2],[16,2],[17,18],[4,18]],'#b8343c',{bev:3});s.poly([[6,2],[8,2],[8,18],[6,18]],'#7a1a28',{bev:1});s.poly([[10,5],[15,5],[15,10],[10,10]],'#f2e2b0',{bev:2});s.line(11,7,13,7,'#3a1c28');s.line(12,9,14,9,'#3a1c28');},
 na(s){s.cap(10,19,10,12,1.8,1.7,'#a8683c',{});s.cap(10,12,4,4,1.7,1.5,'#a8683c',{});s.cap(10,12,16,4,1.7,1.5,'#a8683c',{});s.line(4,4,8,8,'#c8322e');s.line(16,4,12,8,'#c8322e');s.ell(10,8,2.6,2.4,'#8a92a8',{});},
 tim(s){s.blob([[10,18,1],[2,10],[2.4,4.4],[6.4,3],[10,6.4,1],[13.6,3],[17.6,4.4],[18,10]],'#e8483a',{bev:5});s.dot(6,6,'#ffd0c8');s.dot(5,7,'#ffd0c8');},
 bag(s){s.cap(6,4,14,4,1.4,1.4,'#6a4030',{});s.blob([[3,8],[6,3.6],[14,3.6],[17,8],[17.4,17],[15,18.6],[5,18.6],[2.6,17]],'#a8683c',{bev:4});s.poly([[5,11],[15,11],[15,17],[5,17]],'#c8864a',{bev:3});s.poly([[3,7],[17,7],[16,10.6],[4,10.6]],'#8a5030',{bev:2});s.dot(10,10,'#ffd66a');s.dot(10,11,'#ffd66a');},
 home(s){s.poly([[4,9],[16,9],[16,18],[4,18]],'#e9d2a8',{bev:3});s.blob([[0.6,9,1],[5,6],[10,1.4],[15,6],[19.4,9,1],[16,10.4],[4,10.4]],'#c23a44',{bev:3});s.poly([[8,12],[12,12],[12,18],[8,18]],'#6a4030',{bev:2});},
 snd(s){s.poly([[2,7],[6,7],[11,3],[11,17],[6,13],[2,13]],'#f2e2b0',{bev:3});s.line(14,7,15,10,'#f2bf6a');s.line(15,10,14,13,'#f2bf6a');s.line(17,5,18,10,'#f2bf6a');s.line(18,10,17,15,'#f2bf6a');},
 mute(s){s.poly([[2,7],[6,7],[11,3],[11,17],[6,13],[2,13]],'#8a7a88',{bev:3});s.line(14,7,18,13,'#d8452e');s.line(18,7,14,13,'#d8452e');}
};
const ico=k=>{const s=new PX.Spr(20,20);(IC[k]||MATDRAW[k])(s);return s.canvas();};
const wIco=k=>{if(!k)return ico('h');const n=k===1?44:k===4?64:36,s=new PX.Spr(n,n),c={k:PX.ramp('#3a3448'),g:PX.ramp('#e0ac48'),st:PX.ramp('#a9b4c8'),l:PX.ramp('#7a4e36')};weapon(s,k,k===1?[9,34]:k===4?[27,34]:k===2?[10,26]:[6,20],k>=3?1.75:2.35,c);return s.canvas();};
/* bóng đen của thứ chưa biết */
const shadow=c=>{const g=c.getContext('2d');g.globalCompositeOperation='source-in';g.fillStyle='#3a2238';g.fillRect(0,0,c.width,c.height);return c;};
document.querySelectorAll('[data-i]').forEach(b=>b.prepend(ico(b.dataset.i)));
const snd=()=>{$('snd').replaceChildren(ico(SND.mute?'mute':'snd'));$('snd').setAttribute('aria-label',SND.mute?'Bật tiếng':'Tắt tiếng');};snd();$('snd').onclick=()=>{SND.toggle();snd();};
LOOK.weapon.forEach((n,i)=>{const b=el('button',{type:'button',title:n,onclick:()=>GAME.pick(i)},wIco(i),el('i',{textContent:i+1}));b.setAttribute('aria-label',n);$('slots').append(b);});
/* ---- bảng ---- */
const V=GAME.save;let cur='',back=null;
function open(k,arg){back=document.activeElement;cur=k;$('panel').hidden=false;$('pt').textContent={map:'Lên núi',craft:'Bàn chế đồ',wear:'Tủ đồ',bag:'Ba lô',so:'Sổ culi',bao:'Lúc m đi vắng',nha:'Trang trí nhà',culi:arg&&YOKAI.find(q=>q.id===arg)?.n}[k];$('pb').scrollTop=0;({map,craft,wear,bag,so,bao,nha,culi})[k](arg);$('pc').focus({preventScroll:true});}
GAME.open=open;const close=()=>{$('panel').hidden=true;back?.focus?.({preventScroll:true});};$('pc').onclick=close;$('panel').onclick=e=>{if(e.target===$('panel'))close();};
$('bso').onclick=()=>GAME.busy()||open('so');$('bbag').onclick=()=>GAME.busy()||open('bag');
const ten=k=>YOKAI.find(q=>q.id===k).n,hinh=(k,m=0)=>drawYokai(k,1,m).canvas();
const danh=()=>TIENG.filter(q=>q[0]<=GAME.SO()).pop()[1];
function map(){const b=$('pb'),A=[],own=CHAP.map((c,i)=>[c,i]).filter(([c])=>V.thang[c.k]);
  if(V.tron){const i=CHAP.findIndex(c=>c.k===V.tron);A.push(el('button',{type:'button',className:'next truy',onclick:()=>GAME.goChap(i,1)},el('span',{className:'sil'},hinh(V.tron,2)),el('span',{},el('b',{textContent:'Truy nã'}),el('em',{textContent:ten(V.tron)+' trốn nợ. Lên núi lôi cổ nó về.'}))));}
  if(own.length)A.push(el('p',{className:'danh'},'Tụi nó gọi m là ',el('b',{textContent:danh()})));
  A.push(el('div',{className:'vung'},...Object.entries(REG).map(([v,r])=>{const L=CHAP.filter(c=>c.v===v),c=L.find(c=>!V.thang[c.k]),q=el('button',{type:'button',className:'kh vg',disabled:!c,onclick:()=>GAME.goChap(CHAP.indexOf(c))},el('span',{className:'sil'},c?shadow(hinh(c.k,1)):PROPS[r.gate]().canvas()),el('b',{textContent:r.n}),el('em',{textContent:c?'Có con gì đó…':'Yên ắng lạ thường'}));return q;})));
  if(own.length){A.push(el('h3',{textContent:'Đi đòi tiền tháng'}));A.push(el('div',{className:'grid'},...own.filter(([c])=>c.k!==V.tron).map(([c,i])=>el('button',{type:'button',className:'kh',disabled:V.trang[c.k]&&own.some(([o])=>!V.trang[o.k]),onclick:()=>GAME.goChap(i)},hinh(c.k),el('b',{textContent:ten(c.k)}),el('em',{textContent:V.trang[c.k]?'Đang ở cung trăng':'Tháng '+(V.thang[c.k]+1)})))));}
  b.replaceChildren(...A);}
/* thẻ của một đứa: tính nết, độ thân, tặng quà, chuyện riêng, bái sư */
const timR=k=>{const n=V.than[k]||0;return el('div',{className:'tim',role:'img',ariaLabel:'Độ thân '+Math.round(n)+' trên 100'},...[0,1,2,3,4].map(i=>{const c=ico('tim');if(n<i*20+12)c.className='den';return c;}),el('span',{textContent:V.detu[k]?'Đệ tử của m':BAC[GAME.bac(k)][1]}));};
let csK='',csM=0;
function culi(k,noi){const t=TINH[k],c=CHAP.find(c=>c.k===k),b=GAME.bac(k),dt=V.detu[k],ng=V.ngu[k],y=$('pb').scrollTop,moi=csK!==k||!noi;csK=k;csM=ng?3:0;
  const sau=(r)=>{if(!r)return;SND.tick();culi(k,r);},cv=el('canvas',{id:'cs',width:10,height:10}),nut=(t,f,o={})=>el('button',{type:'button',textContent:t,onclick:f,...o});
  const loi=noi?noi[0]+'':ng?'Khò… khò…':GAME.boc(k+'chao',dt?['Dạ sư phụ gọi em?','Em đây sư phụ!']:[['Dạ… chị đừng đấm em nha.','Em có làm gì đâu chị!','Dạ em đang làm, đang làm nè!'],['Dạ chị gọi em hả?','Chị cần gì hả chị?'],['Chị! Ngồi chơi chút đi!','Em đang tính đi kiếm chị nè.'],['Chị ơi, em có chuyện muốn xin…','Em nghĩ kỹ rồi chị. Cho em theo chị luôn nha?']][b]);
  const A=[el('div',{className:'nt'},t.nt,el('em',{textContent:NETT[t.net][0]+'. '+NETT[t.net][1]})),timR(k)];
  if(noi&&noi[1])A.push(el('p',{className:'danh',textContent:noi[1]===3?'Thân tới mức nhận làm đệ tử được rồi đó!':'Lên bậc: '+BAC[noi[1]][1]}));
  if(!dt&&b===3)A.push(nut('Nhận làm đệ tử',()=>{close();GAME.nhan(k);},{className:'dtn'}));
  A.push(el('div',{className:'row'},nut(ng?'Gọi dậy nhẹ nhàng':'Trò chuyện',()=>sau(GAME.troChuyen(k))),...(V.chom[k]===1?[el('button',{type:'button',className:'tra',onclick:()=>sau(GAME.traDo(k))},GAME.monI(k),'Trả lại '+t.mon[0])]:[]),press(nut(V.theo===k?'Cho ở nhà':'Dắt theo',()=>{V.theo=V.theo===k?'':k;GAME.store();culi(k,[V.theo===k?GAME.boc(k+'di',t.di):'Dạ, em ở nhà coi nhà.']);}),V.theo===k)));
  A.push(el('p',{className:'nho',textContent:dt?'Đệ tử thì làm việc gấp đôi, không ngủ gật, không trốn, đi theo cũng đánh hay hơn.':V.noi[k]?'Nay nói chuyện rồi, đi núi một chuyến về nói tiếp mới thân thêm. Đấm nó thì bớt thân.':'Mỗi chuyến về nhà nhớ hỏi thăm nó một lần. Đấm nó thì bớt thân.'}));
  const co=Object.keys(MAT).filter(m=>V.mat[m]>0);A.push(el('h3',{textContent:'Tặng quà'}));
  A.push(el('p',{className:'nho',textContent:V.nghe[k]||b?'Nghe nói nó mê '+(t.th==='xu'?'xu':MAT[t.th].toLowerCase())+'.':'Quen hơn chút nữa mới biết nó thích gì.'}));
  A.push(V.qua[k]?el('p',{className:'nho',textContent:'Tặng rồi, chuyến sau tặng tiếp.'}):el('div',{className:'qua'},...['xu',...co].map(m=>{const e=el('button',{type:'button',title:m==='xu'?'10 xu':MAT[m],disabled:m==='xu'&&V.xu<10,onclick:()=>sau(GAME.tangQua(k,m))},ico(m),m==='xu'?'10 xu':'×'+V.mat[m]);e.setAttribute('aria-label','Tặng '+(m==='xu'?'10 xu':MAT[m]));return e;})));
  A.push(el('h3',{textContent:'Chuyện nó kể'}),...t.ch.map((q,i)=>el('p',{className:'ch'+(b>i?'':' kin'),textContent:b>i?q:'Tới bậc “'+BAC[i+1][1]+'” nó mới chịu kể.'})));
  $('pb').replaceChildren(el('div',{className:'the'},el('div',{className:'cs'},el('p',{textContent:loi,ariaLive:'polite'}),cv),el('div',{className:'tt'},...A)));$('pb').scrollTop=moi?0:y;}
/* sổ culi: giao việc, dắt theo, đi tới chỗ nó */
const VIEC=[['hai','Nộp đồ'],['bua','Vẽ bùa'],['xu','Kiếm xu']];
function so(){const own=CHAP.filter(c=>V.thang[c.k]);$('pb').replaceChildren(el('p',{className:'nho dau',textContent:'M lên núi thì ở nhà tụi nó làm việc. Đứa nào ngủ gật thì tới đấm cho dậy, hoặc ở nhà bắn một phát rocket là cả đám ngủ bay lên cung trăng.'}),...own.map(c=>{const k=c.k,tg=V.trang[k],tr=V.tron===k||tg,th=V.theo===k,ng=V.ngu[k];
  const v=el('div',{className:'row'},...VIEC.map(([q,n])=>press(el('button',{type:'button',textContent:n,disabled:tr||th,onclick(){V.viec[k]=q;GAME.store();v.querySelectorAll('button').forEach((b,i)=>press(b,VIEC[i][0]===q));}}),(V.viec[k]||'hai')===q&&!th)));
  return el('div',{className:'rowc culi'},el('span',{className:'ci'},V.tron===k?PROPS.giay().canvas():tg?hinh(k):(()=>{const q=el('button',{type:'button',className:'nutci',onclick:()=>open('culi',k)},GAME.hinh(k,1,ng?3:0));q.setAttribute('aria-label','Nói chuyện với '+ten(k));return q;})()),el('span',{className:'rt'},el('b',{textContent:ten(k)}),el('em',{textContent:TINH[k].nt+'.'}),el('em',{textContent:tg?'Đang ở cung trăng. M đi một chuyến nữa nó mới rớt về.':tr?'Trốn mất rồi. Mở “Lên núi” để truy nã.':ng?'Đang ngủ gật':th?'Đi theo m: '+TRO[c.tro].toLowerCase():'Tài phụ: '+TRO[c.tro].toLowerCase()}),timR(k),v),
   el('span',{className:'cb'},press(el('button',{type:'button',textContent:th?'Cho ở nhà':'Dắt theo',disabled:tr,onclick(){V.theo=th?'':k;GAME.store();const y=$('pb').scrollTop;so();$('pb').scrollTop=y;}}),th),el('button',{type:'button',textContent:'Nói chuyện',disabled:tr,onclick:()=>open('culi',k)}),el('button',{type:'button',textContent:'Tới chỗ nó',disabled:tg,onclick:()=>GAME.toi(k)})));}));}
function bao(o){if(!o)return;const one=(c,t)=>el('div',{className:'mt'},c,el('b',{textContent:t})),A=[];const M=Object.entries(o.mat);if(M.length||o.xu||o.bua)A.push(el('div',{className:'grid nhat'},...(o.xu?[one(ico('xu'),'+'+o.xu)]:[]),...(o.bua?[one(ico('bua'),'+'+o.bua)]:[]),...M.map(([k,n])=>one(ico(k),'+'+n))));
  if(o.ve?.length)A.push(el('p',{className:'nho',textContent:o.ve.map(ten).join(', ')+' vừa rớt từ cung trăng về, xách theo bánh trung thu bán được '+o.ve.length*12+' xu.'}));
  if(o.mach)A.push(el('p',{className:'nho',textContent:ten(o.mach[1])+' định trốn, mà '+ten(o.mach[0])+' mách lẻo nên bị bắt lại ngay cửa.'}));if(o.len?.length)A.push(el('p',{className:'nho',textContent:o.len.map(ten).join(', ')+' thân với m hơn rồi đó.'}));
  if(o.ngu)A.push(el('p',{className:'nho',textContent:o.ngu+' đứa đang ngủ gật, không làm gì hết.'}));if(o.tron)A.push(el('div',{className:'next truy tinh'},el('span',{className:'sil'},hinh(o.tron,2)),el('span',{},el('b',{textContent:'Trốn rồi!'}),el('em',{textContent:ten(o.tron)+' để lại tờ giấy rồi chuồn mất.'}))));
  A.push(el('div',{className:'row cuoi'},el('button',{type:'button',textContent:'Biết rồi',onclick:close}),el('button',{type:'button',textContent:'Mở sổ culi',onclick:()=>open('so')})));$('pb').replaceChildren(...A);}
/* trang trí */
function nha(){const A=[],mua=(gia,fn)=>()=>{if(V.xu<gia)return;V.xu-=gia;fn();SND.coin();GAME.sua();GAME.ui();nha();},gia=n=>el('span',{className:'cost'},el('span',{className:V.xu>=n?'ok':''},ico('xu'),String(n)));
  if(!V.co.phong)return void $('pb').replaceChildren(el('div',{className:'rowc'},el('span',{className:'ri'},PROPS.cuaPhong().canvas()),el('span',{className:'rt'},el('b',{textContent:'Xây phòng riêng'}),el('em',{textContent:'Chỗ riêng của m, culi miễn vào. Mua đồ về bày trong này.'}),gia(40)),el('button',{type:'button',textContent:'Xây',disabled:V.xu<40,onclick:mua(40,()=>{V.co.phong=1;setTimeout(()=>{close();GAME.goHome('phong');},0);})})));
  const mauRow=(t,L,key,pre)=>{A.push(el('h3',{textContent:t}));A.push(el('div',{className:'row'},...L.map((q,i)=>{const own=!i||V.co[pre+i],b=press(el('button',{type:'button',className:'mau',disabled:!own&&V.xu<15,onclick:own?()=>{V[key]=i;GAME.sua();nha();}:mua(15,()=>{V.co[pre+i]=1;V[key]=i;})},el('i'),q[0],...(own?[]:[gia(15)])),V[key]===i);b.firstChild.style.background=q[1];return b;})));};
  mauRow('Màu tường',TUONG,'tuong','t');mauRow('Lồng đèn',DENMAU,'denM','d');A.push(el('h3',{textContent:'Đồ bày trong phòng'}));
  A.push(el('div',{className:'grid'},...DO.filter(q=>q[2]).map(([k,n,g])=>{const own=V.co[k];return el('button',{type:'button',className:'kh',disabled:!own&&V.xu<g,onclick:own?()=>{delete V.co[k];V.co['cat_'+k]=1;GAME.sua();nha();}:mua(V.co['cat_'+k]?0:g,()=>{V.co[k]=1;})},PROPS[k]().canvas(),el('b',{textContent:n}),own?el('em',{textContent:'Đang bày'}):V.co['cat_'+k]?el('em',{textContent:'Trong kho'}):gia(g));})));$('pb').replaceChildren(...A);}
const need=(o)=>Object.entries(o).every(([k,n])=>k==='xu'?V.xu>=n:(V.mat[k]||0)>=n),pay=o=>{for(const [k,n] of Object.entries(o))if(k==='xu')V.xu-=n;else V.mat[k]-=n;};
const cost=o=>el('span',{className:'cost'},...Object.entries(o).map(([k,n])=>{const kn=k==='xu'||V.seen[k],h=k==='xu'?V.xu:V.mat[k]||0,c=ico(k);const e=el('span',{className:h>=n?'ok':''},kn?c:shadow(c),kn?`${h}/${n}`:'?');e.title=kn?(k==='xu'?'Xu bảo kê':MAT[k]):'Chưa biết';return e;}));
const BUA={xu:6};function buaCost(){const k=Object.keys(MAT).filter(k=>V.mat[k]>0).sort((a,b)=>V.mat[b]-V.mat[a])[0]||Object.keys(V.seen)[0]||'den';return{[k]:1,...BUA};}
function craft(){const A=[],row=(ic,n,d,o,lab,fn)=>{const b=el('button',{type:'button',textContent:lab,disabled:!need(o),onclick(){if(!need(o))return;pay(o);fn();SND.bell();SND.hit();GAME.store();GAME.ui();craft();}});return el('div',{className:'rowc'},el('span',{className:'ri'},ic),el('span',{className:'rt'},el('b',{textContent:n}),el('em',{textContent:d}),cost(o)),b);};
  const bc=buaCost();A.push(row(ico('bua'),'Lá bùa'+(V.bua?' ×'+V.bua:''),'Dán lên vũ khí thì mới chạm được vào quỷ. Mỗi lá 25 đòn.',bc,'Vẽ bùa',()=>{V.bua++;}));
  {const k=Object.keys(buaCost())[0];A.push(row(drawRocket().canvas(),'Rocket ×'+V.ten,'Mỗi lần làm được 3 quả. Trên núi mới tốn, ở nhà bắn thả ga.',{[k]:1,xu:10},'Nhồi thuốc',()=>{V.ten+=3;}));}
  for(const q of GEAR){const l=V.gear[q.w],o=q.lv[l],known=l>0||q.w===0||Object.keys(o||{}).some(k=>k!=='xu'&&V.seen[k]);if(!known)continue;const nm=q.n+(l?' +'+l:'');if(!o){A.push(el('div',{className:'rowc'},el('span',{className:'ri'},wIco(q.w)),el('span',{className:'rt'},el('b',{textContent:nm}),el('em',{textContent:'Hết cỡ rồi.'}))));continue;}
    A.push(row(wIco(q.w),nm,q.d,o,l||!q.w?'Nâng cấp':'Rèn',()=>{V.gear[q.w]++;if(!l&&q.w){V.bua++;GAME.say(q.n+' đã xong, tặng kèm một lá bùa');}}));}
  /* đổi hai món dư nhất lấy một món đang thiếu để rèn */
  const thieu=GEAR.flatMap(q=>q.lv[V.gear[q.w]]?Object.entries(q.lv[V.gear[q.w]]):[]).find(([k,n])=>k!=='xu'&&(V.mat[k]||0)<n),du=Object.keys(MAT).filter(k=>(V.mat[k]||0)>=2&&k!==thieu?.[0]).sort((a,b)=>V.mat[b]-V.mat[a])[0];
  if(thieu&&du)A.push(row(ico(thieu[0]),'Đổi lấy '+MAT[thieu[0]].toLowerCase(),'Bắt culi chạy ra chợ đổi. Hai món dư lấy một món thiếu.',{[du]:2},'Đổi',()=>{V.mat[thieu[0]]=(V.mat[thieu[0]]||0)+1;V.seen[thieu[0]]=1;}));
  $('pb').replaceChildren(...A,el('p',{className:'nho',textContent:'Thiếu đồ thì đấm mấy đứa culi ngoài kia, hoặc lên núi đòi tiếp.'}));}
function bag(){const k=Object.keys(MAT).filter(k=>V.seen[k]);const one=(c,n,t)=>el('div',{className:'mt'},c,el('b',{textContent:n}),el('em',{textContent:t}));$('pb').replaceChildren(el('div',{className:'grid'},one(ico('xu'),'×'+V.xu,'Xu bảo kê'),...(V.bua?[one(ico('bua'),'×'+V.bua,'Lá bùa')]:[]),...k.map(q=>one(ico(q),'×'+(V.mat[q]||0),MAT[q]))),...(k.length?[]:[el('p',{className:'nho',textContent:'Chưa có gì. Trên núi có mấy đứa đang giữ giùm.'})]));}
/* ---- tủ đồ ---- */
const CROP={hair:[24,26,64,64],head:[24,22,64,64],face:[36,40,40,40],outfit:[30,50,56,54],back:[18,26,76,76]};
const TABS=[['hair','Tóc',['hairC']],['outfit','Đồ mặc',['main','sub']],['head','Trên đầu',[]],['face','Mặt',['skin','eye']],['back','Sau lưng',['sub']]],CN={hairC:'Màu tóc',main:'Màu áo chính',sub:'Màu phối',skin:'Da',eye:'Màu mắt'},ACT=[['idle','Đứng'],['run','Chạy'],['jump','Nhảy'],['dash','Lướt'],['hit','Đánh']];
let tab=0,act='idle',seq=0,pc={};
const press=(b,v)=>{b.setAttribute('aria-pressed',v);return b;};
function set(o){GAME.setLook({...GAME.look(),...o});pc={};opts();}
function wear(){const f=(id,c)=>el('div',{id,className:c});$('pb').replaceChildren(el('div',{className:'mk'},el('div',{className:'look'},el('canvas',{id:'pv',width:128,height:100}),f('acts','row'),el('div',{className:'row'},el('button',{type:'button',textContent:'Ngẫu nhiên',onclick(){const o={};for(const k in LOOK0)if(k!=='weapon')o[k]=Math.floor(Math.random()*LOOK[k].length);set(o);}}),el('button',{type:'button',textContent:'Về mẫu gốc',onclick(){const {weapon:_,...o}=LOOK0;set(o);}}))),el('div',{className:'pick'},f('tabs','row'),f('opts',''),f('cols',''))));tabs();acts();opts();}
function tabs(){$('tabs').replaceChildren(...TABS.map(([k,n],i)=>press(el('button',{textContent:n,type:'button',onclick(){tab=i;tabs();opts();$('tabs').children[i].focus({preventScroll:true});}}),i===tab)));}
function acts(){$('acts').replaceChildren(...ACT.map(([k,n])=>press(el('button',{type:'button',textContent:n,onclick(){act=k;acts();}}),k===act)));}
function opts(){const look=GAME.look(),[k,,cs]=TABS[tab],me=++seq,box=$('opts'),foc=document.activeElement?.dataset?.o;
  const bs=LOOK[k].map((n,i)=>{const b=press(el('button',{type:'button',className:'op',onclick:()=>set({[k]:i})},el('span',{textContent:n})),look[k]===i);b.dataset.o=k+i;return b;}),old=[...box.children];if(old.length===bs.length&&box.dataset.k===k)bs.forEach((b,i)=>{const c=old[i].querySelector('canvas');if(c)b.prepend(c);});
  box.dataset.k=k;box.replaceChildren(...bs);$('cols').replaceChildren(...cs.map(c=>el('div',{},el('h3',{textContent:CN[c]}),el('div',{className:'sw'},...LOOK[c].map((h,i)=>{const b=press(el('button',{type:'button',onclick:()=>set({[c]:i})}),look[c]===i);b.dataset.o=c+i;b.style.background=h;b.setAttribute('aria-label',CN[c]+' '+(i+1));return b;})))));
  if(foc)document.querySelector(`#pb [data-o="${foc}"]`)?.focus({preventScroll:true});
  let i=0;const run=()=>{if(me!==seq||cur!=='wear')return;const t=performance.now();while(i<bs.length&&performance.now()-t<8){const c=crop(drawHero({...look,weapon:0,[k]:i}),...CROP[k]);bs[i].querySelector('canvas')?.remove();bs[i].prepend(c);i++;}if(i<bs.length)requestAnimationFrame(run);};run();}
const plinth=(()=>{const s=new PX.Spr(128,20);s.ell(60,9,42,7,'#6d5a72',{});s.ell(60,7,40,5.4,'#a8744e',{});return s.canvas();})(),SP={idle:7,run:15,jump:2.2,dash:9,hit:11};
let pt=0;const tick=t=>{requestAnimationFrame(tick);const cs=$('cs');if(cs&&!$('panel').hidden&&t-(cs.t||0)>130){cs.t=t;const a=GAME.hinh(csK,Math.floor(t/150)%8,csM);if(cs.width!==a.width){cs.width=a.width;cs.height=a.height;}const g=cs.getContext('2d');g.clearRect(0,0,cs.width,cs.height);g.drawImage(a,0,0);}const pv=$('pv');if(!pv||$('panel').hidden||t-pt<60)return;pt=t;const n=KEYS[act];let f=Math.floor(t/1000*SP[act])%(act==='hit'?n+4:n);if(f>=n)f=n-1;const h=pc[act+f]||(pc[act+f]=drawHero(GAME.look(),act,f).canvas()),g=pv.getContext('2d');g.clearRect(0,0,128,100);g.drawImage(plinth,4,79);g.drawImage(h,8,act==='jump'?-21:-13);};requestAnimationFrame(tick);
/* ---- mở đầu ---- */
$('go').onclick=()=>{SND.start();SND.bell();$('title').hidden=true;$('play').hidden=false;GAME.goHome();$('stage').focus({preventScroll:true});};
}
