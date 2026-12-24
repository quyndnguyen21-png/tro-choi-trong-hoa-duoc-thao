/* Trạng thái, kinh tế, cấp độ, lưu */
const SAVE_KEY='vuon-ben-cua-so-v1', now=()=>Date.now();
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const newPot=()=>({s:0,u:0});
const fresh0=()=>({v:1,t:0,born:now(),lv:1,xp:0,coins:40,seeds:{lavender:8},fresh:{},dry:{},prod:{},known:['lavender','chamomile'],made:[],
  pots:[newPot(),newPot(),newPot()],beds:[newPot()],hooks:[null,null,null],yard:[null,null,null,null],
  held:'lavender',orders:[],orderT:0,spells:{},boost:0,gifts:[],doll:{n:0,faint:0,dead:0,hurt:'',kinds:[],log:[]},gDay:'',streak:0,pity:0,starter:false,opt:{snd:1,mus:1,sky:'fast'},st:{h:0,c:0,sold:0,g:0,o:0}});
let S=fresh0(), hadSave=false, dirty=false;
let knownSet=new Set(S.known), madeSet=new Set();
/* bỏ những gì không còn trong dữ liệu để bản lưu cũ luôn mở được */
function clean(o){
  const d=fresh0(), s=Object.assign(d,o&&typeof o==='object'?o:{});
  s.opt=Object.assign(fresh0().opt,s.opt);s.st=Object.assign(fresh0().st,s.st);
  for(const k of ['seeds','fresh','dry']){const q={};for(const i in s[k])if(P[i]&&s[k][i]>0)q[i]=Math.floor(+s[k][i])||0;s[k]=q;}
  const okKey=k=>{const [m,i]=String(k).split(':');return M[m]&&i&&i.split('.').every(x=>P[x]);};
  const q={};for(const k in s.prod)if(okKey(k)&&s.prod[k]>0)q[k]=Math.floor(+s.prod[k])||0;s.prod=q;
  s.known=[...new Set(s.known.filter(i=>P[i]))];s.made=[...new Set(s.made.filter(okKey))];
  s.pots=s.pots.map(x=>x&&(x.s<2||P[x.id])?x:newPot());s.beds=s.beds.map(x=>x&&(x.s<2||P[x.id])?x:newPot());
  s.hooks=s.hooks.map(x=>x&&P[x.id]?x:null);s.yard=s.yard.map(x=>x&&P[x.id]?x:null);s.orders=s.orders.filter(x=>M[x.m]);
  {const z={};for(const k in s.spells)if(SPELLS[k]&&s.spells[k]>0)z[k]=Math.floor(+s.spells[k])||0;s.spells=z;s.boost=+s.boost||0;if(!Array.isArray(s.gifts))s.gifts=[];}
  {const d=fresh0().doll,q=Object.assign(d,s.doll&&typeof s.doll==='object'?s.doll:{});for(const k of ['n','faint','dead'])q[k]=Math.max(0,Math.floor(+q[k])||0);q.hurt=DEATH[q.hurt]||q.hurt==='liet'?q.hurt:'';q.kinds=[...new Set((Array.isArray(q.kinds)?q.kinds:[]).filter(x=>DEATH[x]))];q.log=(Array.isArray(q.log)?q.log:[]).slice(0,20).map(String);s.doll=q;}
  if(!P[s.held])s.held='lavender';s.lv=Math.max(1,Math.min(MAX_LEVEL,s.lv|0));s.coins=Math.max(0,Math.floor(+s.coins)||0);
  for(const p of PLANTS)if(p.lv&&p.lv<=s.lv&&!s.known.includes(p.id))s.known.push(p.id);
  return s;
}
function adopt(o){S=clean(o);knownSet=new Set(S.known);madeSet=new Set(S.made);}
function loadLocal(){try{const t=localStorage.getItem(SAVE_KEY);if(t){adopt(JSON.parse(t));hadSave=true;}}catch(e){}}
function saveLocal(){S.t=now();S.made=[...madeSet];S.known=[...knownSet];try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));return true;}catch(e){return false;}}
const touch=()=>{dirty=true;};
/* đồng bộ theo tài khoản khi trang chạy trên Claude */
let cloud=null,cloudState='Đang lưu trên máy này',cloudBusy=false,cloudDirty=false,wiped=false;
async function initCloud(onRemote){
  try{
    if(!window.claude||!window.claude.use)return;
    const bootT=hadSave?S.t:0;
    const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db||!user)return;
    const uid=await user.id();if(!uid)return;
    const doc=db.doc('data/users/'+uid+'/save'),snap0=await doc.get(),snap=snap0.metadata&&snap0.metadata.fromCache?await new Promise(r=>setTimeout(r,4000)).then(()=>doc.get()):snap0;if(snap.metadata&&snap.metadata.fromCache)return;
    if(snap.exists){const d=snap.data();if(d&&d.json&&!wiped&&(d.t||0)>bootT+1500){adopt(JSON.parse(d.json));hadSave=true;saveLocal();onRemote();}}
    cloud=doc;cloudState='Đã nối với tài khoản, mở máy khác vẫn chơi tiếp được';cloudDirty=true;
  }catch(e){cloudState='Chỉ lưu trên máy này';}
}
async function pushCloud(){if(!cloud||cloudBusy||!cloudDirty)return;cloudBusy=true;cloudDirty=false;try{await cloud.set({t:S.t,json:JSON.stringify(S)});cloudState='Đã lưu vào tài khoản';}catch(e){cloudDirty=true;cloudState='Chưa gửi được lên tài khoản, vẫn lưu trên máy';}cloudBusy=false;}
/* kho */
const inc=(o,k,n)=>{o[k]=(o[k]||0)+n;if(o[k]<=0)delete o[k];touch();};
const have=(id,st)=>(st==='k'?S.dry[id]||0:st==='t'?S.fresh[id]||0:(S.dry[id]||0)+(S.fresh[id]||0));
const useHerb=(id,st,n)=>{for(const b of st==='t'?['fresh','dry']:['dry','fresh']){const d=Math.min(n,S[b][id]||0);if(d)inc(S[b],id,-d);n-=d;}};
const rightState=(m,ids,n)=>M[m].st!=='a'&&ids.every(i=>have(i,M[m].st)>=n);
const canMake=(m,ids)=>Math.min(...ids.map(i=>have(i,'a')));
const seedPrice=p=>[0,4,14,40,110,260,560][p.r];
const herbPrice=p=>Math.max(1,Math.round(BASE[p.r]*.32));
const isKnown=p=>knownSet.has(p.id);
/* cấp độ: càng cao càng cần nhiều điểm */
const need=lv=>lv>=MAX_LEVEL?Infinity:Math.round(24*Math.pow(lv,1.75)*Math.pow(1.025,lv));
const HARV_XP=[0,6,18,44,95,180,320];
function addXP(n){
  if(S.lv>=MAX_LEVEL)return[];S.xp+=Math.round(n);const ups=[];
  while(S.lv<MAX_LEVEL&&S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;const pl=PLANTS.filter(p=>p.lv===S.lv),me=METHODS.filter(m=>m.lv===S.lv),c=20+S.lv*12;S.coins+=c;pl.forEach(p=>{if(!knownSet.has(p.id)){knownSet.add(p.id);}inc(S.seeds,p.id,2);});ups.push({lv:S.lv,pl,me,c});}
  if(S.lv>=MAX_LEVEL)S.xp=0;touch();return ups;
}
/* chậu */
const STEP=['dig','seed','cover','pat','water'], NEED={dig:3,seed:.1,cover:2,pat:2,water:2.4,cut:1.4};
const DRY_MS=10000;
const grown=o=>o.s<5?0:Math.min(1,(now()-o.t0)/(o.dur*1000));
function nextTool(o){if(o.s<5)return STEP[o.s];const g=grown(o);if(g>=1)return'cut';if(g>=.35&&!o.w2)return'water';if(g>=.65&&!o.p2)return'pat';return null;}
const stageOf=o=>{const g=grown(o);return g>=1?3:g>.6?2:g>.22?1:0;};
const UPG={
 pots:{n:'Thêm chậu trên bệ cửa',max:6,c:[0,0,0,120,500,1800]},
 beds:{n:'Mở thêm luống ngoài vườn (thu gấp đôi)',max:12,c:[0,180,360,700,1300,2300,3800,6000,9000,13000,19000,28000]},
 hooks:{n:'Thêm móc phơi trên cửa sổ',max:5,c:[0,0,0,150,600]},
 yard:{n:'Thêm chỗ phơi ngoài sân',max:8,c:[0,0,0,0,220,500,1100,2400]}
};
/* bùa tốc độ: cây trên 30 giây chỉ còn 40 giây, cây đang mọc giữ nguyên phần trăm đã lớn */
const boosted=()=>now()<S.boost;
const quick=o=>{const g=grown(o);if(o.s<5||g>=1||o.dur<=SPELLS.speed.cap)return;o.dur=SPELLS.speed.cap;o.t0=now()-g*o.dur*1000;};
const growTime=p=>boosted()&&p.grow>30?Math.min(p.grow,SPELLS.speed.cap):p.grow;
function castSpeed(){if(!S.spells.speed)return false;inc(S.spells,'speed',-1);S.boost=Math.max(now(),S.boost)+SPELLS.speed.min*60000;[...S.pots,...S.beds].forEach(quick);touch();return true;}
/* quà của chủ vườn, mỗi mã chỉ nhận một lần */
async function ownerGift(){try{const u=window.claude&&window.claude.use&&await window.claude.use('user');if(!u||!await u.isOwner()||S.gifts.includes('admin-1'))return false;}catch(e){return false;}
  return giveAdmin();}
function giveAdmin(){S.gifts.push('admin-1');PLANTS.forEach(p=>inc(S.seeds,p.id,3));inc(S.spells,'speed',10);saveLocal();cloudDirty=true;return true;}
/* gacha: chỉ ra loài đã mở hoặc loài bán ở chợ có độ hiếm vừa tầm */
const G_RATE=[0,46,29,15,7,2.4,.6];
function gachaOne(){
  let r=1,x=Math.random()*100;for(let i=1;i<=6;i++){if(x<G_RATE[i]){r=i;break;}x-=G_RATE[i];}
  if(S.pity>=29&&r<4)r=4;
  const cap=S.lv<8?3:S.lv<20?4:S.lv<36?5:6;r=Math.min(r,cap);
  let pool=[];for(let q=r;q>0&&!pool.length;q--)pool=PLANTS.filter(p=>p.r===q&&(isKnown(p)||p.price));
  const p=pool[Math.random()*pool.length|0], isNew=!isKnown(p), n=p.r<3?2:1;
  S.pity=p.r>=4?0:S.pity+1;if(isNew)knownSet.add(p.id);inc(S.seeds,p.id,n);return{p,n,isNew};
}
/* đơn hàng của hàng xóm */
const FOLK=['Bà Hoa đầu ngõ','Cô Mai tiệm sách','Chú Tư đưa thư','Bé Na','Ông giữ đền','Chị Lan tiệm trà','Anh Khôi leo núi','Bác thợ gốm','Cô giáo Thu','Hai bà cháu nhà bên','Người khách lạ','Cô phù thuỷ xóm trên'];
const ASK={s:'dạo này khó ngủ, muốn một thứ êm dịu',t:'ăn xong hay đầy bụng',h:'trời trở gió, họng hơi rát',d:'da tay khô và ráp',x:'leo dốc về mỏi chân',p:'muốn chăm mình những ngày tháng khó chịu',c:'muốn một thói quen nhẹ nhàng cho tuần hoàn',i:'muốn khoẻ hơn trước mùa lạnh',u:'muốn một vị thanh mát',m:'cần tỉnh táo và vui hơn',e:'thấy uể oải cả tuần',
 L:'sắp tỏ tình',B:'mới dọn nhà, muốn được che chở',T:'muốn làm sạch không khí trong nhà',P:'vừa mở quán, mong đông khách',M:'muốn mơ đẹp',V:'tối nay trải bài, cần trực giác',C:'sắp đi thi, cần can đảm',A:'muốn một góc bình yên',K:'sắp đi xa, xin chút may',H:'gửi cho người bạn đang hồi phục'};
function newOrder(){
  const ok=[];for(let i=0;i<400&&ok.length<1;i++){const b=BOOK[Math.random()*BOOK.length|0];if(M[b.m].lv<=S.lv&&b.ids.every(x=>knownSet.has(x)))ok.push(b);}
  const b=ok[0]||BOOKMAP.get('tea:lavender');return{m:b.m,tag:b.tag,g:M[b.m].g,who:FOLK[Math.random()*FOLK.length|0],any:Math.random()<.45,id:Math.random().toString(36).slice(2,8)};
}
const fits=(o,k)=>{const [m,i]=k.split(':'),ids=i.split('.');if(dangerOf(m,ids)>1)return false;if(o.any?M[m].g!==o.g:m!==o.m)return false;return ids.filter(x=>tagsOf(P[x],o.g).includes(o.tag)).length*2>=ids.length;};
const orderPay=k=>{const [m,i]=k.split(':');return Math.round(valueOf(m,i.split('.'))*1.7+8);};
