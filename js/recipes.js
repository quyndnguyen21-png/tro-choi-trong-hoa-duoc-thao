/* Cách bào chế và sách công thức.
   st: k = phải khô, t = phải tươi, a = tươi hoặc khô. safe: mức an toàn được phép.
   g: nhóm chọn vị (m = theo công dụng y học, s = theo ý nghĩa tâm linh). act: thao tác trong bếp. */
const METHODS=[
 {id:'tea',n:'Trà',v:'cup',lv:1,st:'k',safe:'FM',g:'m',x:1.3,ef:3,max:4,act:'stir',q:270,base:'Nước vừa sôi',how:'1-2 thìa thảo mộc khô cho một tách, đậy nắp hãm 5-10 phút rồi lọc.'},
 {id:'bouquet',n:'Bó hoa tươi',v:'bunch',lv:1,st:'t',safe:'FMX',g:'s',x:1.15,ef:2,max:4,act:'tie',q:220,base:'Dây gai',how:'Tỉa lá ngập nước, xếp thân chéo xoắn ốc rồi buộc chặt.'},
 {id:'sachet',n:'Túi thơm',v:'bag',lv:1,st:'k',safe:'FMX',g:'s',x:1.4,ef:3,max:4,act:'tie',q:300,base:'Vải lanh, ruy băng',how:'Nhồi hoa khô giòn vào túi vải, đặt tủ áo; bóp nhẹ khi hương nhạt.'},
 {id:'broom',n:'Chổi phù thuỷ',v:'broom',lv:2,st:'k',safe:'FMX',g:'s',x:1.65,ef:5,max:4,act:'tie',q:240,base:'Cành bạch dương, dây gai',how:'Buộc cành quanh cán, cài hoa khô. Chổi treo cửa để quét năng lượng cũ, không dùng quét bụi.'},
 {id:'jam',n:'Mứt',v:'jar',lv:3,st:'t',safe:'F',g:'m',x:1.6,ef:5,max:3,act:'stir',q:240,base:'Đường, chanh, pectin',how:'Nấu nhỏ lửa tới khi giọt mứt đông trên đĩa lạnh, rót vào hũ đã tiệt trùng.'},
 {id:'soup',n:'Súp',v:'bowl',lv:4,st:'t',safe:'F',g:'m',x:1.45,ef:4,max:4,act:'stir',q:270,base:'Nước dùng, rau củ',how:'Thảo mộc cứng cho sớm, lá mềm cho sau cùng để giữ hương.'},
 {id:'honey',n:'Mật ong ngâm',v:'jar',lv:5,st:'k',safe:'FM',g:'m',x:1.6,ef:4,max:3,act:'stir',q:220,base:'Mật ong',how:'Phủ mật ong lên thảo mộc khô, ngâm 1-2 tuần, lật hũ mỗi ngày. Không dùng cho trẻ dưới 1 tuổi.'},
 {id:'wreath',n:'Vòng hoa cửa',v:'wreath',lv:6,st:'a',safe:'FMXT',g:'s',x:1.6,ef:5,max:4,act:'tie',q:300,base:'Khung liễu, dây kẽm',how:'Buộc từng bó nhỏ gối lên nhau theo một chiều. Cây độc phải đeo găng và treo xa trẻ nhỏ, thú nuôi.'},
 {id:'infoil',n:'Dầu ngâm',v:'bottle',lv:7,st:'k',safe:'FMX',g:'m',x:1.75,ef:5,max:3,act:'stir',q:250,base:'Dầu ô liu',how:'Thảo mộc phải khô hẳn để tránh mốc. Ngâm nơi ấm 2-6 tuần rồi lọc, dùng trong khoảng một năm.'},
 {id:'decoct',n:'Thuốc sắc',v:'pot',lv:8,st:'k',safe:'FM',g:'m',x:1.7,ef:5,max:4,act:'stir',q:260,base:'Nước lạnh',how:'Rễ, vỏ, hạt cho vào nước lạnh, đun sôi rồi liu riu 20-30 phút.'},
 {id:'vinegar',n:'Giấm thảo mộc',v:'bottle',lv:9,st:'t',safe:'F',g:'m',x:1.65,ef:4,max:3,act:'pound',q:200,base:'Giấm táo',how:'Ngâm 2-4 tuần, lót giấy nến dưới nắp kim loại vì giấm ăn mòn.'},
 {id:'syrup',n:'Siro',v:'bottle',lv:10,st:'a',safe:'FM',g:'m',x:1.85,ef:6,max:4,act:'stir',q:260,base:'Đường hoặc mật ong',how:'Hãm đậm, lọc, thêm lượng đường bằng lượng nước. Giữ lạnh khoảng một tháng.'},
 {id:'bath',n:'Muối tắm',v:'jar',lv:12,st:'k',safe:'FMX',g:'s',x:1.75,ef:4,max:4,act:'pound',q:240,base:'Muối biển, muối Epsom',how:'Trộn muối với hoa khô nghiền, cho vào túi vải trước khi thả bồn.'},
 {id:'tincture',n:'Cồn thuốc (tincture)',v:'dropper',lv:14,st:'a',safe:'FM',g:'m',x:2.2,ef:7,max:3,act:'pound',q:280,base:'Rượu 40-50 độ',how:'Tỉ lệ thường gặp 1:5 với cây khô, 1:2 với cây tươi. Ngâm tối 4-6 tuần, lắc mỗi ngày.'},
 {id:'salve',n:'Cao bôi',v:'tin',lv:16,st:'k',safe:'FMX',g:'m',x:2.1,ef:7,max:3,act:'stir',q:250,base:'Dầu ngâm, sáp ong',how:'Khoảng 1 phần sáp ong với 4 phần dầu theo thể tích, đun cách thuỷ rồi rót hộp.'},
 {id:'candle',n:'Nến thơm',v:'candle',lv:18,st:'k',safe:'FMX',g:'s',x:2.0,ef:6,max:3,act:'stir',q:230,base:'Sáp ong, bấc',how:'Chỉ rắc ít hoa khô quanh mép, hoa gần bấc có thể bắt lửa.'},
 {id:'incense',n:'Bó xông',v:'smudge',lv:20,st:'k',safe:'FMX',g:'s',x:2.05,ef:5,max:4,act:'tie',q:240,base:'Chỉ cotton',how:'Quấn chỉ từ gốc lên ngọn khi còn dẻo, phơi thêm. Đốt nơi thoáng khí.'},
 {id:'glycerite',n:'Glycerite không cồn',v:'dropper',lv:22,st:'a',safe:'FM',g:'m',x:2.2,ef:7,max:3,act:'pound',q:190,base:'Glycerin thực vật',how:'Glycerin 60-75% ngâm 4-6 tuần, vị ngọt, hợp người tránh rượu.'},
 {id:'soap',n:'Xà phòng',v:'soap',lv:25,st:'k',safe:'FMX',g:'s',x:2.25,ef:7,max:3,act:'stir',q:220,base:'Dầu, kiềm NaOH',how:'Kiềm ăn da: đeo găng, kính. Ủ 4-6 tuần cho bánh cứng và dịu.'},
 {id:'pillow',n:'Gối mơ',v:'pillow',lv:28,st:'k',safe:'FMX',g:'s',x:2.3,ef:6,max:4,act:'tie',q:230,base:'Vải cotton, vỏ kiều mạch',how:'Nhồi hoa khô êm, tránh cành cứng. Đặt cạnh gối ngủ.'},
 {id:'hydrosol',n:'Nước cất hoa',v:'perfume',lv:31,st:'t',safe:'FMX',g:'s',x:2.5,ef:8,max:3,act:'stir',q:230,base:'Nước cất, nồi chưng',how:'Đun hoa với nước, hứng hơi ngưng tụ. Giữ lạnh, dùng nhanh vì dễ hỏng.'},
 {id:'ink',n:'Mực và màu thực vật',v:'ink',lv:34,st:'a',safe:'FMX',g:'s',x:2.35,ef:6,max:3,act:'pound',q:200,base:'Phèn chua, gôm Ả Rập',how:'Đun cạn nước màu, thêm phèn để giữ màu và gôm để mực bám giấy.'},
 {id:'extract',n:'Chiết xuất đậm (extract)',v:'dropper',lv:38,st:'k',safe:'FM',g:'m',x:2.7,ef:9,max:4,act:'pound',q:260,base:'Cồn thực phẩm, nước',how:'Chiết nhiều lần rồi cô thấp nhiệt. Hoạt chất đậm nên liều phải rất nhỏ.'},
 {id:'perfume',n:'Nước hoa',v:'perfume',lv:42,st:'t',safe:'FMX',g:'s',x:3.0,ef:10,max:4,act:'pound',q:260,base:'Cồn nước hoa',how:'Phối hương đầu, giữa, cuối rồi ủ tối ít nhất 4 tuần.'}
];
/* thêm sau: không trộn vào vòng sinh công thức cũ để sổ của người chơi giữ nguyên */
const METHODS2=[
 {id:'press',n:'Hoa ép',v:'press',lv:1,st:'k',safe:'FMX',g:'s',x:1.35,ef:3,max:4,act:'pound',q:420,base:'Giấy bản, khung gỗ',how:'Kẹp hoa giữa hai lớp giấy thấm, đè sách nặng 2-3 tuần rồi mới dán.'},
 {id:'steam',n:'Nồi xông',v:'steam',lv:3,st:'t',safe:'FM',g:'m',x:1.4,ef:4,max:5,act:'stir',q:460,base:'Nước, khăn sạch',how:'Đun sôi lá thơm rồi tắt bếp, xông cách xa cho khỏi bỏng, 5-10 phút. Không xông khi sốt cao, mang thai hay cho trẻ nhỏ.'},
 {id:'salt',n:'Muối gia vị',v:'salt',lv:6,st:'k',safe:'F',g:'m',x:1.5,ef:4,max:4,act:'pound',q:420,base:'Muối hạt',how:'Giã thảo mộc khô với muối, thường 1 phần lá cho 3-4 phần muối, cất hũ kín.'},
 {id:'cookie',n:'Bánh quy',v:'cookie',lv:8,st:'a',safe:'F',g:'m',x:1.7,ef:5,max:4,act:'pound',q:420,base:'Bơ, bột, đường',how:'Trộn thảo mộc băm nhỏ vào bơ trước, ấn hoa lên mặt bánh rồi nướng nhẹ lửa.'},
 {id:'omamori',n:'Bùa may omamori',v:'omamori',lv:9,st:'k',safe:'FMX',g:'s',x:1.8,ef:5,max:5,act:'tie',q:460,base:'Gấm, dây kết',how:'Túi gấm nhỏ đựng hoa khô, buộc nút dây. Theo tục Nhật thì không mở túi ra xem.'},
 {id:'candy',n:'Kẹo thảo mộc',v:'candy',lv:15,st:'a',safe:'F',g:'m',x:1.95,ef:6,max:4,act:'stir',q:420,base:'Đường, nước hãm đậm',how:'Nấu đường với nước hãm tới khoảng 150°C, rót khuôn. Đường nóng gây bỏng nặng.'},
 {id:'mochi',n:'Mochi',v:'mochi',lv:19,st:'a',safe:'F',g:'m',x:2.1,ef:6,max:4,act:'pound',q:420,base:'Bột nếp, đậu ngọt',how:'Hấp bột nếp, nhào với bột lá hoặc nước hoa, nặn quanh nhân đậu.'},
 {id:'wine',n:'Rượu ngâm',v:'wine',lv:24,st:'k',safe:'FM',g:'m',x:2.3,ef:7,max:5,act:'stir',q:460,base:'Rượu trắng',how:'Ngâm vị khô trong rượu từ vài tuần tới vài tháng, để nơi tối mát.'}
];
const M=Object.fromEntries([...METHODS,...METHODS2].map(m=>[m.id,m]));
const BASE=[0,9,24,62,150,310,620];
const THEME={s:'Đêm êm',t:'Bụng ấm',h:'Hơi thở lành',d:'Làn da dịu',x:'Bước chân nhẹ',p:'Trăng tròn',c:'Nhịp tim yên',i:'Tường thành nhỏ',u:'Suối trong',m:'Tâm sáng',e:'Sức sống mới',
 L:'Tình ca',B:'Người gác cửa',T:'Gột rửa',P:'Lộc đầy nhà',M:'Cánh cửa mơ',V:'Con mắt thứ ba',C:'Tim sư tử',A:'Chiều lặng',K:'Bốn lá',H:'Bàn tay lành'};
const tagsOf=(p,g)=>g==='m'?p.med:p.spi;
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
const keyOf=(m,ids)=>m+':'+[...ids].sort((a,b)=>P[a].i-P[b].i).join('.');
/* nhóm công dụng chung của các vị */
function shared(m,ids){const t=tagsOf(P[ids[0]],M[m].g);return[...t].filter(c=>ids.every(id=>tagsOf(P[id],M[m].g).includes(c)));}
const BOOK=[],BOOKMAP=new Map();
{
  const r=rng(20260);
  const add=(m,ids)=>{const k=keyOf(m.id,ids);if(BOOKMAP.has(k))return false;const o={k,m:m.id,ids:k.split(':')[1].split('.')};o.tag=shared(m.id,o.ids)[0]||tagsOf(P[o.ids[0]],m.g)[0];o.lvl=Math.max(m.lv,...o.ids.map(i=>P[i].lv||1));BOOKMAP.set(k,o);BOOK.push(o);return true;};
  for(const m of METHODS){
    const pool=PLANTS.filter(p=>m.safe.includes(p.safe)&&!EXTRA[p.id]), by={};
    pool.forEach(p=>[...tagsOf(p,m.g)].forEach(c=>(by[c]=by[c]||[]).push(p)));
    let n=0;
    // công thức một vị, ưu tiên cây dễ tìm
    for(const p of pool){if(n>=m.q*.28)break;if(add(m,[p.id]))n++;}
    for(let guard=0;n<m.q&&guard<20000;guard++){
      const a=pool[r()*pool.length|0], ts=tagsOf(a,m.g), mates=by[ts[r()*ts.length|0]], size=2+(r()*(m.max-1)|0), ids=new Set([a.id]);
      for(let j=0;j<12&&ids.size<size;j++){const b=mates[r()*mates.length|0];if(Math.abs(b.r-a.r)<=2)ids.add(b.id);}
      if(ids.size>1&&add(m,[...ids]))n++;
    }
  }
  for(const m of METHODS)if(m.safe.includes('F'))for(const x of [[],['cinnamon'],['cardamom'],['vanilla']])add(m,['coffee',...x]);
}
METHODS.push(...METHODS2);METHODS.sort((a,b)=>a.lv-b.lv);
/* ---- bài cổ điển: phối theo món có thật, rút gọn theo các loài trong game ---- */
const CLASSICS=`vinegar|Giấm Bốn Tên Trộm|sage,lavender,thyme,rosemary,garlic|Bài dân gian Pháp gắn với giai thoại mùa dịch hạch.
tea|Trà ngủ của Maria|passionflower,skullcap,lemonbalm,mint|Bản phối trà tối, thêm chút mật ong khi uống.
tea|Trà thả lỏng|chamomile,valerian,lemonbalm,hops,catnip|Hai phần cúc La Mã, mỗi vị còn lại một phần.
salt|Thảo mộc Provence|rosemary,thyme,basil,marjoram,savory|Mỗi nhà ở Provence phối một kiểu.
soup|Bó gia vị bouquet garni|parsley,thyme,bay|Buộc thành bó, thả vào nồi hầm, vớt ra trước khi ăn.
salt|Ras el hanout giản lược|cinnamon,saffron,rosedamask,galangal|Hỗn hợp gia vị Maroc, bản đầy đủ có hàng chục vị.
steam|Nồi lá xông|mugwortvn,peppermint,vnbalm,ginger,lemongrass|Nồi lá giải cảm quen thuộc của nhà Việt.
tea|Trà cảm lạnh kiểu Anh|elderflower,yarrow,peppermint|Bộ ba hay gặp trong sách thảo dược Anh.
tea|Trà chai|camellia,ginger,cardamom,cinnamon,clove|Nấu với sữa và đường.
tea|Trà bạc hà Maroc|camellia,mint|Rót từ cao xuống để nổi bọt.
tea|Trà hoa anh đào|cherry|Hoa muối thả nước nóng, uống dịp cưới hỏi ở Nhật.
tea|Trà sen|camellia,lotus|Trà ướp hương sen.
tea|Trà nhài|camellia,jasmine|Ủ trà với nụ nhài nhiều đêm.
tea|Trà cúc kỷ tử|chrysanthemum,goji|Trà mát phổ biến ở Đông Á.
tea|Trà bụng êm|fennel,anise,caraway|Ba loại hạt thơm sau bữa ăn.
tea|Nước dâm bụt|hibiscus,ginger,cinnamon|Uống lạnh, có ở nhiều nước Tây Phi và Mỹ Latinh.
syrup|Siro cơm cháy|elderflower|Thêm chanh, pha nước có ga.
syrup|Siro tầm xuân|rosehip|Lọc kỹ lông trong quả.
salt|Ngũ vị giản lược|staranise,clove,cinnamon,fennel|Bản đầy đủ có thêm tiêu Tứ Xuyên.
wine|Rượu gin gia vị|juniper,coriander,angelica|Bách xù là hương chính của gin.
wine|Rượu mơ|plumblossom|Ngâm quả mơ xanh với đường phèn.
decoct|Nước sâm táo kỷ|ginseng,jujube,goji|Món hầm bồi bổ, hỏi thầy thuốc nếu đang uống thuốc.
soup|Canh gà táo đỏ|jujube,goji,ginger,codonopsis|Hầm nhỏ lửa.
perfume|Nước thơm Hungary|rosemary,rosedamask,lemonverbena|Phỏng theo nước thơm hương thảo cổ của châu Âu.
sachet|Túi thơm tủ áo|lavender,rosemary,clove|Hương quen thuộc để tủ quần áo.
jam|Mứt hoa hồng|rosedamask|Cánh hồng chà với đường trước khi nấu.
mochi|Sakura mochi|cherry|Gói trong lá anh đào muối.
mochi|Mochi ngải kiểu Nhật|perilla,camellia|Phối tía tô và trà xanh.
pillow|Gối mơ hoa bia|hops,lavender,chamomile|Gối thảo mộc của châu Âu.
honey|Mật nghệ gừng|turmeric,ginger|Thêm chút tiêu khi pha.`.split('\n').map(r=>{const [m,n,i,d]=r.split('|');return{m,n,ids:i.split(','),d};});
const CLASSIC=new Map();
{
  const put=(m,ids)=>{const k=keyOf(m.id,ids);if(BOOKMAP.has(k))return false;const o={k,m:m.id,ids:k.split(':')[1].split('.')};o.tag=shared(m.id,o.ids)[0]||tagsOf(P[o.ids[0]],m.g)[0];o.lvl=Math.max(m.lv,...o.ids.map(i=>P[i].lv||1));BOOKMAP.set(k,o);BOOK.push(o);return true;};
  for(const c of CLASSICS){put(M[c.m],c.ids);CLASSIC.set(keyOf(c.m,c.ids),c);}
  const r=rng(77219);
  for(const m of METHODS){
    const pool=PLANTS.filter(p=>m.safe.includes(p.safe)),by={},fresh_=METHODS2.includes(m),goal=fresh_?m.q:300;pool.forEach(p=>[...tagsOf(p,m.g)].forEach(c=>(by[c]=by[c]||[]).push(p)));
    let n=0;for(const p of pool){if(n>=goal*.4)break;if(put(m,[p.id]))n++;}
    for(let g=0;n<goal&&g<20000;g++){const a=pool[r()*pool.length|0],ts=tagsOf(a,m.g),mates=by[ts[r()*ts.length|0]],size=2+(r()*4|0),ids=new Set([a.id]);for(let j=0;j<16&&ids.size<size;j++){const b=mates[r()*mates.length|0];if(Math.abs(b.r-a.r)<=2)ids.add(b.id);}if(ids.size>1&&put(m,[...ids]))n++;}
  }
}
/* ---- tự phối: cây nào cũng cho vào được, game chỉ dán nhãn ---- */
const MIXMAX=5,EAT='tea jam soup honey decoct vinegar syrup tincture glycerite extract salt cookie candy mochi wine spell'.split(' '),SKIN='infoil salve bath soap hydrosol perfume steam'.split(' ');
/* 0 bình thường, 1 lưu ý, 2 không ăn uống được, 3 chết người */
function dangerOf(m,ids){const s=ids.map(i=>P[i].safe),T=s.includes('T'),X=s.includes('X');
  if(EAT.includes(m))return T?3:X?2:s.includes('M')&&['soup','jam','cookie','candy','mochi','salt'].includes(m)?1:0;
  if(m==='incense'||m==='steam')return T?3:m==='steam'&&X?1:0;return T?(SKIN.includes(m)?2:1):0;}
function dangerText(m,ids){const d=dangerOf(m,ids),bad=ids.filter(i=>P[i].safe==='T').map(i=>P[i].vn).join(', '),x=ids.filter(i=>P[i].safe==='X').map(i=>P[i].vn).join(', ');if(!d)return null;
  if(d===3)return['KỊCH ĐỘC, CHẾT NGƯỜI',(m==='incense'||m==='steam'?'Khói hoặc hơi của '+bad+' rất độc.':bad+' là cây độc, uống hay ăn vào có thể chết.')+' Ngoài đời tuyệt đối không làm. Trong game chỉ để trưng tủ kính.'];
  if(d===2)return bad?['ĐỘC QUA DA',bad+' có thể ngấm qua da hoặc gây bỏng rát. Ngoài đời không làm.']:['KHÔNG ĂN UỐNG ĐƯỢC',x+' chỉ dùng ngoài da hoặc trang trí.'];
  return bad?['CÓ CÂY ĐỘC',bad+': đeo găng khi làm, treo xa trẻ nhỏ và thú nuôi.']:['LƯU Ý',m==='steam'?x+' chỉ dùng ngoài, xông nhẹ và ngắn.':'Có vị dược liệu, không ăn thường ngày.'];}
const COMBOS=(()=>{let s=0,c=1;for(let k=1;k<=MIXMAX;k++){c=c*(PLANTS.length-k+1)/k;s+=c;}return s*METHODS.length;})();
/* Giá trị = tổng giá vị × hệ số bào chế × độ hoà hợp + công sức */
function valueOf(m,ids){
  const mt=M[m], sum=ids.reduce((s,i)=>s+BASE[P[i].r],0), top=Math.max(...ids.map(i=>P[i].r));
  const syn=ids.length<2?1:shared(m,ids).length?1.15+.08*(ids.length-2):.9;
  return Math.round((sum*mt.x*syn*(BOOKMAP.has(keyOf(m,ids))?1.2:1)+mt.ef*2*top)*(dangerOf(m,ids)>1?.6:1));
}
const effortOf=(m,ids)=>M[m].ef+(ids.length-1)*2+Math.max(...ids.map(i=>P[i].r))-1;
const recipeName=o=>CLASSIC.has(o.k||keyOf(o.m,o.ids))?CLASSIC.get(o.k||keyOf(o.m,o.ids)).n:M[o.m].n+' '+o.ids.map(i=>P[i].vn).join(', ');

/* ---- bùa chú: pha từ thảo mộc, dùng trong vườn, không bán ---- */
M.spell={id:'spell',n:'Bùa',v:'potion',lv:1,st:'a',safe:'F',g:'s',x:1.5,ef:6,max:3,act:'stir',base:'Nước suối, một nhúm ánh trăng',how:''};
const SPELLS={speed:{n:'Lọ Tốc Độ',ids:['coffee','chili','peppermint'],min:5,cap:40,d:'Trong 5 phút, mọi cây cần hơn 30 giây đều chỉ còn 40 giây là nở, kể cả cây đang mọc dở.'}};
const spellKey=id=>keyOf('spell',SPELLS[id].ids),spellOf=k=>Object.keys(SPELLS).find(i=>spellKey(i)===k);
