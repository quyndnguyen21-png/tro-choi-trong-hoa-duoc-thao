/* ---- Hình nhân vải: chuột bạch của căn bếp ----
   Cho nó thử mọi thành phẩm. Triệu chứng viết theo nhóm độc thật của từng cây,
   chỉ để học mà tránh; không có liều lượng và không phải hướng dẫn y tế. */
const DOLL_SAFE='Hình nhân bằng vải, khâu lại là lành. Ngoài đời tuyệt đối không thử cây độc trên người hay con vật nào.';
/* Mỗi nhóm: tên, các giai đoạn [lời kể, dáng vẻ], kết cục khi nuốt phải.
   p = mức nặng để chọn nhóm cầm trịch khi phối nhiều vị. */
const TOXC={
 card:{n:'Glycoside trợ tim',p:9,eat:[['Nôn nao, lợm giọng, không nuốt nổi ngụm thứ hai.','green,wave,clutch'],
   ['Hình nhân kêu đèn dầu có quầng vàng xanh viền quanh.','halo,big'],
   ['Tim đập chậm dần rồi loạn nhịp, bông ngực phập phồng sai nhịp.','heart,pale,wobble']],end:'tim',
  skin:[['Nhựa dính tay, hình nhân chóng mặt nhẹ.','pale,wobble']],air:[['Khói hơi hắc, tim đập hụt một nhịp.','heart']]},
 trop:{n:'Alkaloid tropane',p:10,eat:[['Miệng khô rang, chỉ khâu môi dính vào nhau.','pale,flat'],
   ['Hai cúc áo làm mắt giãn to gấp đôi, sợ ánh đèn.','big'],
   ['Mặt đỏ bừng, nóng ran mà không ra một giọt mồ hôi.','red,stiff'],
   ['Lảm nhảm trò chuyện với cái ấm, quờ tay bắt bướm không có thật.','hallu,red,wobble']],end:'sot',
  skin:[['Vài giờ sau mắt vẫn giãn to, nhìn gần thì mờ.','big']],air:[['Hít khói xong đã thấy lơ mơ, nói nhịu.','hallu,big']]},
 acon:{n:'Aconitine',p:10,eat:[['Môi và đầu lưỡi tê rát như ngậm kim.','pale,wave'],
   ['Kiến bò khắp tay chân, người lạnh toát, nôn khan.','shake,pale'],
   ['Tim loạn nhịp, tụt huyết áp, hình nhân khuỵu xuống.','heart,wobble']],end:'nhip',
  skin:[['Chỉ cầm thôi, bàn tay vải đã tê dại, tê lan lên cánh tay.','shake,pale'],['Người lả đi, mạch rối.','heart,wobble']],
  air:[['Hơi nước nóng cũng mang theo độc, lưỡi tê.','pale,shake']]},
 taxi:{n:'Taxine của thuỷ tùng',p:10,eat:[['Chóng mặt, bụng quặn, da tái đi rất nhanh.','pale,clutch'],
   ['Môi tím lại, hình nhân gần như không kịp kêu.','blue,stiff']],end:'dot',
  skin:[['Nhựa dính tay, hơi choáng.','pale']],air:[['Khói gỗ thuỷ tùng làm đầu nặng trịch.','pale,wobble']]},
 nico:{n:'Alkaloid giống nicotine',p:7,eat:[['Nôn thốc tháo, nước miếng chảy ròng ròng.','green,vomit'],
   ['Vã mồ hôi, hai tay run bần bật.','sweat,shake'],
   ['Cơ nhão ra, thở nông, ngồi thụp xuống bàn.','pale,wobble']],end:'ngat',
  skin:[['Da chỗ tiếp xúc nóng rát, người nôn nao.','green']],air:[['Hít khói xong ho sặc, hoa mắt.','green,shake']]},
 cyan:{n:'Hợp chất sinh xyanua',p:8,eat:[['Đau đầu như búa bổ, thở gấp.','pale,open'],
   ['Môi đỏ anh đào mà người thì lịm dần: tế bào không lấy nổi ôxy.','red,stiff']],end:'ngatte',
  skin:[['Hạt giã ra bôi lên da, chỉ hơi ngứa.','itch']],air:[['Hơi hạt nghiền làm đau đầu.','pale']]},
 thuj:{n:'Thujone',p:8,eat:[['Bụng cồn cào, nôn ra từng đợt.','green,vomit'],
   ['Giật mình liên hồi, mắt trợn ngược.','shake,big'],
   ['Co giật từng cơn, chân tay vải đập xuống mặt bàn.','shake,stiff']],end:'cogiat',
  skin:[['Tinh dầu ngấm qua da, người bồn chồn.','shake']],air:[['Khói ngải đặc làm đầu quay cuồng.','wobble']]},
 pule:{n:'Pulegone',p:9,eat:[['Nôn và đau bụng âm ỉ, tưởng chỉ là khó tiêu.','green,clutch'],
   ['Hai hôm sau mắt vàng như nghệ, người lả.','yellow,wobble'],
   ['Gan hỏng dần, hình nhân nằm thiếp đi.','yellow,sleep']],end:'gan',
  skin:[['Tinh dầu làm da rát đỏ.','red,itch']],air:[['Xông hơi bạc hà hăng làm váng đầu.','wobble']]},
 pyrr:{n:'Alkaloid pyrrolizidine',p:6,eat:[['Uống xong chẳng thấy gì, hình nhân còn khen thơm.','grin'],
   ['Vài tuần sau bụng trướng lên, mắt vàng dần.','yellow,clutch'],
   ['Tĩnh mạch gan tắc, hình nhân ngồi thở dốc.','yellow,wobble']],end:'ganlau',
  skin:[['Bôi lên da lành thì không sao, nhưng vết hở thì thấm thẳng vào trong.','itch']],air:[['Hương nhạt, không thấy gì.','']]},
 vinca:{n:'Alkaloid dừa cạn',p:6,eat:[['Nôn và mệt lả, mặt trắng bệch.','pale,vomit'],
   ['Huyết áp tụt, hình nhân ngồi phịch xuống.','pale,wobble']],end:'ngat'},
 visc:{n:'Viscotoxin tầm gửi',p:5,eat:[['Buồn nôn rồi tiêu chảy, bụng sôi ùng ục.','green,clutch'],
   ['Mệt rũ, chỉ muốn nằm.','pale,sleep']],end:'ngat'},
 lsa:{n:'Alkaloid trong hạt bìm bìm',p:6,eat:[['Buồn nôn, chân tay lạnh, bồn chồn.','green,shake'],
   ['Đồng tử giãn, hình nhân bảo tường đang thở.','hallu,big'],
   ['Lo sợ vô cớ, ôm đầu ngồi im.','pale,clutch']],end:'ngat'},
 odap:{n:'ODAP trong hạt đậu hoa',p:6,eat:[['Ăn thấy bùi, chẳng có gì lạ.','grin'],
   ['Ít lâu sau hai chân nặng như chì, đi tập tễnh.','wobble'],
   ['Chân cứng đờ, hình nhân phải bò.','stiff,down']],end:'liet'},
 furo:{n:'Furocoumarin',p:5,eat:[['Bụng quặn dữ dội, nôn liên tục.','green,clutch,vomit'],
   ['Người lả đi vì mất nước.','pale,wobble']],end:'ngat',
  skin:[['Bôi xong đem ra nắng: da phồng rộp từng mảng đỏ.','blister,red'],
   ['Vết bỏng rát suốt mấy ngày, để lại vệt sạm.','blister']],air:[['Hơi cây hăng, mắt cay.','tear']]},
 bulb:{n:'Độc của củ hoa',p:4,eat:[['Miệng rát, lưỡi sưng, nuốt khó.','red,open'],
   ['Nôn và tiêu chảy cho tới khi rỗng bụng.','green,vomit']],end:'ngat',
  skin:[['Tay nổi mẩn đỏ, ngứa ran: đúng kiểu ngứa của người bó hoa cả ngày.','itch,red']]},
 anthra:{n:'Anthraquinone nhựa lô hội',p:4,eat:[['Bụng quặn từng cơn như có ai vặn.','clutch'],
   ['Tiêu chảy xối xả, người rút nước, chuột rút.','pale,shake'],
   ['Mất muối, tim đập nhanh mà yếu.','heart,wobble']],end:'matnuoc'},
 oil:{n:'Tinh dầu nuốt phải',p:6,eat:[['Họng bỏng rát, ho sặc sụa.','red,open'],
   ['Bước loạng choạng, nói líu, buồn ngủ lạ thường.','wobble'],
   ['Lịm dần, thở chậm lại.','pale,sleep']],end:'ngat',
  skin:[['Chưa pha loãng mà bôi thẳng: da đỏ rực, rát.','red,itch']],air:[['Xông thì dễ chịu, hình nhân hít một hơi sâu.','grin']]},
 sapo:{n:'Saponin và quả độc',p:3,eat:[['Rát họng, buồn nôn.','green,wave'],
   ['Nôn vài lần rồi tiêu chảy, sau đó đỡ dần.','green,vomit']],end:'khoi'},
 irrit:{n:'Chỉ dùng ngoài',p:2,eat:[['Nhạt thếch, lợm giọng, hình nhân nhè ra.','green,wave'],
   ['Bụng ấm ách một lúc rồi thôi.','clutch']],end:'khoi',
  skin:[['Mát và thơm, hình nhân thấy dễ chịu.','grin']],air:[['Hương dịu, hình nhân lim dim.','sleep']]},
 narc:{n:'Hoạt chất an thần của súng xanh',p:3,eat:[['Mắt lim dim, cười mơ màng.','grin,sleep'],
   ['Ngủ gục xuống bàn, gọi mãi mới dậy.','sleep,down']],end:'ngu'},
 sal:{n:'Dẫn chất salicylate',p:3,eat:[['Tai ù lên, nghe tiếng gió trong đầu.','wobble'],
   ['Bụng rát, hình nhân ôm bụng.','clutch']],end:'khoi'},
 lico:{n:'Glycyrrhizin cam thảo',p:3,eat:[['Ngọt khé cổ, uống mãi không chán.','grin'],
   ['Mặt sưng phù, mắt híp lại, chân nặng.','puff'],
   ['Huyết áp lên, tim đập thình thịch.','heart,red']],end:'khoi'},
 sed:{n:'Vị an thần',p:2,eat:[['Ngáp dài, mắt díp lại.','sleep'],
   ['Ngủ gục ngay giữa bàn, ôm theo cái chén.','sleep,down']],end:'ngu'},
 photo:{n:'Nhạy nắng',p:3,eat:[['Thấy người nhẹ nhõm, đi ra sân phơi nắng.','grin'],
   ['Nắng chiếu vào là da rát đỏ, nổi vệt.','red,blister']],end:'khoi'},
 bleed:{n:'Dễ chảy máu',p:3,eat:[['Người tỉnh táo hẳn, hình nhân khoe nhớ hết tên cây.','grin'],
   ['Chỉ khâu mũi bật ra, chảy một vệt chỉ đỏ không cầm được.','bleed']],end:'khoi'},
 emet:{n:'Vị gây nôn khi quá tay',p:3,eat:[['Đắng gắt, cổ họng nghẹn lại.','wave'],
   ['Nôn ra bằng hết rồi ngồi thở.','green,vomit']],end:'khoi'},
 med:{n:'Vị thuốc, không phải nước uống hằng ngày',p:1,eat:[['Đắng ngắt, hình nhân nhăn mặt.','wave'],
   ['Bụng nóng lên một lúc rồi yên.','']],end:'khoi'},
 food:{n:'Ăn được',p:0,eat:[['Hình nhân húp một hơi, mắt sáng lên.','grin'],
   ['Ngồi xoa bụng, kêu ngon.','grin']],end:'ok'}
};
/* Cây nào thuộc nhóm nào. Cây không ghi ở đây thì theo nhãn an toàn. */
const TOXOF={};
`card:foxglove,lilyvalley,hellebore
trop:belladonna,datura,henbane,mandrake
acon:aconite
taxi:yewtree
nico:lobelia
cyan:columbine
thuj:tansy,wormwood
pule:pennyroyal
pyrr:comfrey,forgetmenot
vinca:periwinkle
visc:mistletoe
lsa:morningglory,moonflower
odap:sweetpea
furo:rue,angelica,danggui
bulb:tulip,hyacinth
anthra:aloe
oil:teatree,eucalyptus,sandalwood,myrtle,patchouli,vetiver
sapo:solomonseal,honeysuckle,iris,ginkgo
narc:bluelotus
sal:willow,meadowsweet
lico:licorice
sed:valerian,hops,passionflower,skullcap,polygala
photo:stjohnswort
bleed:notoginseng,reishi,paeoniatree
emet:elecampane,crinum,coptis,gentian,centaury`.split('\n').forEach(r=>{const [k,ids]=r.split(':');ids.split(',').forEach(i=>{if(P[i])TOXOF[i]=k;});});
const toxOf=p=>TOXC[TOXOF[p.id]||(p.safe==='T'?'card':p.safe==='X'?'irrit':p.safe==='M'?'med':'food')];
/* uống/ăn, bôi lên da, hít khói hơi, hay chỉ cầm chơi */
const routeOf=m=>EAT.includes(m)?'eat':m==='incense'||m==='steam'?'air':SKIN.includes(m)?'skin':'hold';
const ROUTEW={eat:'nếm thử',skin:'bôi lên tay',air:'hít hương',hold:'ôm vào lòng'};
const DEATH={
 tim:['Tim ngừng đập','Hình nhân mềm oặt, một nhúm bông tuột khỏi lồng ngực.','stop'],
 sot:['Sốt cao rồi hôn mê','Người nóng như hòn than, chỉ khâu miệng bung thành nụ cười ngớ ngẩn.','burn'],
 nhip:['Tim loạn nhịp không cứu kịp','Hình nhân cứng đờ giữa chừng một tiếng nấc.','stop'],
 dot:['Đi rất nhanh, gần như không có dấu hiệu báo trước','Đang ngồi thì đổ nghiêng xuống mặt bàn.','stop'],
 ngatte:['Ngạt ở từng tế bào','Môi vẫn đỏ au mà người đã lịm hẳn.','blue'],
 cogiat:['Co giật tới kiệt sức','Giật mấy hồi rồi nằm im, bông xổ ra ở hai khuỷu tay.','burst'],
 gan:['Suy gan sau vài ngày','Vàng ệch từ đầu tới chân rồi thiếp đi, không tỉnh lại.','yellow'],
 ganlau:['Gan hỏng sau nhiều tuần','Cứ héo dần, vải xỉn lại như giẻ cũ.','yellow'],
 matnuoc:['Kiệt nước','Teo tóp lại, bông bên trong khô cong.','dry'],
 ngatkhoi:['Ngạt khói','Vải ám khói đen, thở hắt một cái rồi thôi.','soot']
};
const OUT={
 ngat:['Ngất xỉu','Nằm bệt một lúc lâu mới lồm cồm bò dậy.'],
 khoi:['Qua được','Vật vã một hồi rồi cũng tỉnh, mặt còn xanh.'],
 ngu:['Ngủ mất','Ngáy khò khò, phải lay mãi mới dậy.'],
 liet:['Hỏng hai chân','Chân vải mềm nhũn, phải khâu lại mới đi được.'],
 ok:['Khoẻ re','Hình nhân vỗ bụng, đòi thêm phần nữa.']
};
/* Dựng kịch bản cho một lần thử */
function dollRun(m,ids){
  const route=routeOf(m),ps=ids.map(i=>P[i]),lead=ps.map(p=>({p,c:toxOf(p)})).sort((a,b)=>b.c.p-a.c.p)[0];
  const c=lead.c,steps=[];
  let list=c[route]||(route==='hold'?null:c.eat);
  if(route==='hold'){
    const bad=c.p>=5;
    steps.push({s:bad?`Hình nhân ôm ${recipeTiny(m)} cả buổi. Tay vải bắt đầu ngứa đỏ chỗ chạm ${lead.p.vn}.`:`Hình nhân ôm ${recipeTiny(m)} ngồi đung đưa, thơm cả góc bàn.`,v:bad?'itch,red':'grin'});
    return{route,c,lead:lead.p,steps,out:bad?'khoi':'ok',death:null};
  }
  if(route==='skin'&&!c.skin&&c.p>=5)steps.push({s:`Thấm qua da chậm hơn, nhưng vẫn thấm. ${c.eat[0][0]}`,v:c.eat[0][1]});
  else if(route==='air'&&!c.air&&c.p>=5)steps.push({s:`Hơi nóng mang theo cả độc. ${c.eat[0][0]}`,v:c.eat[0][1]});
  (list||[]).forEach(([s,v])=>steps.push({s,v}));
  let death=null,out=c.end;
  if(c.end&&DEATH[c.end]){
    // qua da hoặc qua khói thì nhẹ hơn một bậc, trừ mấy vị thấm cực nhanh
    const hard=['acon','trop','pule','card'].includes(TOXOF[lead.p.id]||'');
    if(route==='eat'||hard&&route!=='hold'){death=c.end;out=null;}
    else if(route==='air'&&c.p>=9){death='ngatkhoi';out=null;}
    else out='ngat';
  }
  if((death||out==='ngat')&&steps.length<2)steps.push({s:'Rồi ngấm vào trong: '+c.eat[c.eat.length-1][0].charAt(0).toLowerCase()+c.eat[c.eat.length-1][0].slice(1),v:c.eat[c.eat.length-1][1]});
  // vị phụ: thêm một triệu chứng khác loại cho đủ màu
  const sec=ps.map(p=>({p,c:toxOf(p)})).filter(q=>q.c!==c&&q.c.p>0).sort((a,b)=>b.c.p-a.c.p)[0];
  if(sec){const l=(sec.c[route]||sec.c.eat)[0];steps.splice(Math.min(1,steps.length),0,{s:`Xen vào đó, ${sec.p.vn} góp phần: ${l[0].charAt(0).toLowerCase()+l[0].slice(1)}`,v:l[1]});}
  return{route,c,lead:lead.p,steps,out,death};
}
const recipeTiny=m=>(M[m]?M[m].n:'món').toLowerCase();
/* ---- vẽ hình nhân ---- */
const CL={v:'#f3ddb8',v2:'#e4c698',seam:'#b58a5c',dress:'#e8816f',dress2:'#c9574c',apron:'#fffaf0',hair:'#b5763c',sock:'#8fd0c2'};
const FACEC={'':CL.v,green:'#aec98f',pale:'#f6f1e2',red:'#f09a84',yellow:'#ead06a',blue:'#b7c4e0'};
function dollBuf(v,t,fallen){
  const g=new Buf(72,76),has=k=>v.includes(k),sh2=(c,f)=>sh(c,f);
  const wob=has('wobble')&&!fallen?Math.round(Math.sin(t*.006)*2):0, shk=has('shake')&&!fallen?Math.round(Math.sin(t*.05)*2):0;
  const face=FACEC[['green','pale','red','yellow','blue'].find(has)||'']||CL.v;
  const bx=36+wob+shk, by=fallen?58:16;
  if(fallen){ // nằm nghiêng, đầu phía trái
    R(g,4,66,64,3,'#d9bd94');R(g,4,66,64,1,'#eed6ab');
    const hx=20,hy=52,fc=has('dry')?'#d6c09a':face;
    // váy nằm ngang
    for(let j=0;j<22;j++){const w=8+j*.4;R(g,32+j,52-w/2,1,w,j%7===5?CL.dress2:CL.dress);}
    R(g,40,56,8,8,'#f6c95a');R(g,52,46,4,13,CL.apron);
    // chân duỗi
    for(const q of [-5,5]){R(g,54,50+q-2,13,5,CL.v);R(g,60,50+q-2,7,5,CL.sock);R(g,66,49+q-2,4,7,'#8a5a48');}
    // tay: một tay vắt ra trước
    ln(g,34,46,26,36,CL.dress2,4);disc(g,25,35,3.4,CL.v);ln(g,34,56,28,64,CL.dress2,4);disc(g,27,64,3.4,CL.v);
    // đầu
    disc(g,hx,hy,12,sh2(fc,-.34));disc(g,hx-.8,hy-1,11,fc);
    for(let i=0;i<7;i++)g.px(hx-11+i*3.6,hy-8+Math.abs(i-3),CL.seam);
    for(let a2=0;a2<14;a2++){const q=1.3+a2*.3;ln(g,hx+Math.cos(q)*11,hy+Math.sin(q)*11,hx+Math.cos(q)*15,hy+Math.sin(q)*15,a2%2?CL.hair:sh2(CL.hair,.25),2);}
    R(g,hx-9,hy-10,5,3,'#e8816f');
    const ey=hy-2;
    for(const q of [-5,4]){
      if(has('sleep')&&!has('x')){ln(g,hx+q-3,ey,hx+q+3,ey,'#3a2a34',2);}
      else{ln(g,hx+q-3,ey-3,hx+q+3,ey+3,'#3a2a34',2);ln(g,hx+q+3,ey-3,hx+q-3,ey+3,'#3a2a34',2);}}
    if(has('sleep')){R(g,hx-4,hy+6,8,1,'#8a5a52');for(let i=0;i<3;i++){const k=(t*.0015+i*.33)%1;R(g,hx-2+k*10,hy-14-k*12,3+i,1,'#8a7fb0');}}
    else{disc(g,hx,hy+6,2.6,'#7a2c38');disc(g,hx,hy+6,1.8,has('blue')?'#6d7fb4':'#b2434c');}
    if(has('blue'))R(g,hx-5,hy+3,10,1,'#7f8fc4');
    if(has('burst')){for(const [x,y,r] of [[36,40,5],[46,62,4],[26,46,3.4]]){disc(g,x,y,r,'#e8d6b4');disc(g,x-1,y-1,r-1.2,'#fffaf0');}
      for(let i=0;i<8;i++)g.px(32+i*3,38-(i%3),'#fffaf0');}
    if(has('yellow'))for(let i=0;i<12;i++)g.px(10+i*4,hy+13+(i%3),'#e0b43c');
    if(has('soot')){for(let i=0;i<26;i++)g.px(12+(i*9)%52,40+(i*13)%22,'#5a4a54');for(let i=0;i<4;i++){const k=(t*.002+i*.25)%1;R(g,20+i*8,30-k*18,2,2,'#8a8090');}}
    if(has('dry')){for(let i=0;i<9;i++)R(g,34+i*3,44+(i%3)*4,2,1,'#b59a74');}
    return g.outline(.62);
  }
  // chân và tất sọc
  for(const q of [-7,7]){R(g,bx+q-3,by+40,6,14,CL.v);R(g,bx+q-3,by+46,6,8,CL.sock);R(g,bx+q-3,by+49,6,2,'#fffaf0');R(g,bx+q-4,by+52,8,4,'#8a5a48');}
  if(has('stiff'))for(const q of [-11,11])R(g,bx+q-3,by+46,6,8,'#cfe9e2');
  // thân váy vá chằng vá đụp
  for(let j=0;j<24;j++){const w=9+j*.42;R(g,bx-w,by+18+j,w*2,1,j%7===5?CL.dress2:CL.dress);}
  R(g,bx-12,by+30,9,8,'#f6c95a');for(let q=0;q<9;q+=2){g.px(bx-12+q,by+30,'#c99a2a');g.px(bx-12+q,by+37,'#c99a2a');}
  R(g,bx-7,by+38,14,4,CL.apron);R(g,bx-7,by+38,14,1,'#e4d8c4');
  // tay: ôm bụng, giơ lên, hay buông
  const arm=(s)=>{const q=s*1;
    if(has('clutch')){ln(g,bx+q*10,by+22,bx+q*4,by+32,CL.dress2,4);disc(g,bx+q*4,by+33,3.4,CL.v);}
    else if(has('hallu')||has('open')&&!has('down')){ln(g,bx+q*10,by+22,bx+q*17,by+10-(s>0?4:0),CL.dress2,4);disc(g,bx+q*17,by+9-(s>0?4:0),3.4,CL.v);}
    else{ln(g,bx+q*10,by+22,bx+q*15+shk*s,by+36,CL.dress2,4);disc(g,bx+q*15+shk*s,by+37,3.4,CL.v);}};
  arm(-1);arm(1);
  // đầu
  const hy=by+8,puff=has('puff')?2:0;
  disc(g,bx,hy,12+puff,sh2(face,-.34));disc(g,bx-.8,hy-1,11+puff,face);
  for(let i=0;i<7;i++)g.px(bx-11-puff+i*3.6,hy-8+Math.abs(i-3),CL.seam); // đường chỉ nối hai mảnh vải
  // tóc len
  for(let a=0;a<16;a++){const q=-2.9+a*.19;ln(g,bx+Math.cos(q)*11,hy+Math.sin(q)*11,bx+Math.cos(q)*15,hy+Math.sin(q)*15-2,a%2?CL.hair:sh2(CL.hair,.25),2);}
  R(g,bx-3,hy-16,7,4,'#e8816f');R(g,bx-3,hy-16,7,1,'#ffb7a4');
  // mắt cúc áo
  const ey=hy-2,er=has('big')?4.4:2.4;
  for(const q of [-5,5]){
    if(has('x')){ln(g,bx+q-3,ey-3,bx+q+3,ey+3,'#3a2a34',2);ln(g,bx+q+3,ey-3,bx+q-3,ey+3,'#3a2a34',2);}
    else if(has('sleep')){ln(g,bx+q-4,ey,bx+q+4,ey,'#3a2a34',2);}
    else{disc(g,bx+q,ey,er+1,'#2f2430');disc(g,bx+q,ey,er,has('big')?'#241c28':'#4a3a4a');g.px(bx+q-1,ey-1,'#fffaf0');if(!has('big')){g.px(bx+q-1,ey,'#2f2430');g.px(bx+q+1,ey,'#2f2430');}}
  }
  if(has('tear'))for(const q of [-5,5])R(g,bx+q,ey+4,2,4,'#9fd6ee');
  if(has('red')||has('grin'))for(const q of [-8,8])R(g,bx+q-1,ey+4,3,2,'#f2918c');
  // miệng khâu
  const my=hy+6;
  if(has('open')||has('vomit')){disc(g,bx,my+1,3.4,'#7a2c38');disc(g,bx,my+2,2.4,'#b2434c');}
  else if(has('wave')){for(let i=-4;i<5;i++)g.px(bx+i,my+(i%2?0:1),'#8a5a52');}
  else if(has('grin')){for(let i=-4;i<5;i++)g.px(bx+i,my+(Math.abs(i)>2?-1:1),'#8a5a52');}
  else{R(g,bx-4,my,9,1,'#8a5a52');for(let i=-4;i<5;i+=2)g.px(bx+i,my-1,'#8a5a52');}
  if(has('blue'))R(g,bx-4,my-1,9,1,'#7f8fc4');
  // phụ hoạ
  if(has('sweat'))for(const [x,y,d] of [[-14,-6,0],[14,-8,1],[-12,2,2]]){const k=(t*.004+d)%1;R(g,bx+x,hy+y+k*10,2,3,'#9fd6ee');}
  if(has('vomit')){const k=(t*.006)%1;for(let i=0;i<7;i++)R(g,bx+2+i*2,my+4+i*2+k*4,2,2,i%2?'#8fae6a':'#b5c97a');}
  if(has('halo')){for(let a=0;a<14;a++){const q=a/14*6.283;R(g,bx+22+Math.cos(q)*9,hy-6+Math.sin(q)*9,2,2,'#ffe08a');}disc(g,bx+22,hy-6,2,'#fff6c8');}
  if(has('hallu'))for(let i=0;i<5;i++){const k=(t*.002+i*.2)%1;R(g,bx-20+i*10,hy-14-k*10,2,2,['#f2a0b8','#8fd0c2','#ffd576'][i%3]);}
  if(has('heart')){const k=Math.abs(Math.sin(t*.009));for(let i=0;i<11;i++){const x=bx+18+i*2,y=hy+16-(i===4?6*k:i===5?-4*k:0);g.px(x,y,'#e0483e');g.px(x,y+1,'#e0483e');}}
  if(has('itch'))for(const [x,y] of [[-18,34],[18,36],[-16,28]])for(let i=0;i<3;i++)R(g,bx+x+i*2,by+y+(i%2),2,1,'#e0483e');
  if(has('blister'))for(const [x,y] of [[-17,33],[-14,37],[16,35],[19,31]]){disc(g,bx+x,by+y,2.6,'#d9604a');disc(g,bx+x,by+y-.6,1.6,'#ffd0c2');}
  if(has('bleed')){R(g,bx-1,my+3,2,8,'#d9484f');disc(g,bx,my+12,2,'#d9484f');}
  if(has('sleep')&&!fallen)for(let i=0;i<3;i++){const k=(t*.0015+i*.33)%1;const s=3+i;R(g,bx+14+k*8,hy-8-k*12,s,1,'#8a7fb0');R(g,bx+14+k*8,hy-8-k*12+s-1,s,1,'#8a7fb0');ln(g,bx+14+k*8+s-1,hy-8-k*12,bx+14+k*8,hy-9-k*12+s,'#8a7fb0');}
  if(has('dry'))for(let i=0;i<10;i++)g.px(bx-10+i*2,by+24+(i%3)*5,'#b59a74');
  if(has('soot'))for(let i=0;i<22;i++)g.px(bx-12+(i*7)%25,by+10+(i*11)%40,'#5a4a54');
  if(has('burst')){for(const [x,y] of [[-15,22],[15,24],[0,44]])disc(g,bx+x,by+y,4,'#fffaf0');}
  return g.outline(.62);
}
/* ---- màn thí nghiệm ---- */
let doll={run:null,i:-1,t0:0,v:'',fallen:false,raf:0,say:'',log:[]};
const dollBroken=()=>!!S.doll.hurt;
function dollState(){return S.doll.hurt?{v:DEATH[S.doll.hurt]&&DEATH[S.doll.hurt][2]==='yellow'?'yellow,x':S.doll.hurt==='liet'?'x,down':'x',fallen:true}:{v:'',fallen:false};}
function dollView(){
  const st=S.doll,keys=Object.keys(S.prod).sort((a,b)=>val(b)-val(a));
  const sp=Object.keys(S.spells||{}).filter(k=>S.spells[k]>0);
  return `<p class="lead">Hình nhân vải ngồi trên bàn, sẵn sàng nếm mọi thứ bạn làm ra. Nó diễn lại đúng kiểu ngộ độc của từng nhóm cây. ${DOLL_SAFE}</p>
  <div class="dollbox"><canvas id="dollc" width="72" height="76" aria-label="Hình nhân vải"></canvas>
    <div class="dollsay"><p id="dsay">${doll.say||(dollBroken()?'Hình nhân đang hỏng, khâu lại đã.':'Hình nhân vẫy tay, chờ được thử.')}</p>
    <div id="dout"></div>
    ${dollBroken()?`<button class="go" data-a="dollfix">Khâu lại hình nhân</button>`:''}</div></div>
  <h3>Sổ theo dõi</h3><p>Đã thử ${fmt(st.n)} lần, ngất ${fmt(st.faint)} lần, chết ${fmt(st.dead)} lần${st.kinds&&st.kinds.length?`, gặp ${st.kinds.length} kiểu chết khác nhau`:''}.</p>
  ${st.kinds&&st.kinds.length?`<p>${st.kinds.map(k=>`<span class="chip c2">${DEATH[k]?DEATH[k][0]:k}</span>`).join('')}</p>`:''}
  <h3>Cho thử món nào?</h3>
  ${sp.length?sp.map(k=>row(pic('m',spellKey(k)),SPELLS[k].n,'Bùa chú trong lọ',S.spells[k],`<button data-a="dolltry" data-v="spell:${k}" ${dollBroken()?'disabled':''}>Cho uống</button>`)).join(''):''}
  <div id="list" class="rows"></div>`;
}
const dollList=()=>{const a=Object.keys(S.prod).sort((x,y)=>val(y)-val(x));
  return a.length?a.slice(0,lim).map(k=>{const o=ko(k),d=dangerOf(o.m,o.ids),r=routeOf(o.m);
    return row(pic('m',k),recipeName(o)+(d>2?' <span class="safe sT">độc chết người</span>':d===2?' <span class="safe sX">không nuốt được</span>':''),ROUTEW[r].charAt(0).toUpperCase()+ROUTEW[r].slice(1)+'. '+o.ids.map(i=>P[i].vn).join(', '),S.prod[k],
    `<button class="go" data-a="dolltry" data-v="${k}" ${dollBroken()?'disabled':''}>${r==='eat'?'Cho uống':r==='skin'?'Bôi thử':r==='air'?'Cho xông':'Đưa ôm'}</button>`);}).join('')+more(a.length)
  :'<p class="empty">Chưa có thành phẩm nào. Ra góc pha chế làm một món rồi mang sang đây.</p>';};
function dollDraw(){const c=$('dollc');if(!c)return;const g=ctxOf(c);g.clearRect(0,0,72,76);
  const s=doll.run?{v:doll.v,fallen:doll.fallen}:dollState();
  g.drawImage(dollBuf(s.v,still.matches?0:performance.now(),s.fallen).canvas(),0,0);}
function dollLoop(){if(!$('dollc')){doll.raf=0;return;}doll.raf=requestAnimationFrame(dollLoop);
  const r=doll.run;
  if(r){const t=performance.now();
    if(t-doll.t0>(still.matches?700:1800)){doll.t0=t;doll.i++;
      if(doll.i<r.steps.length){const s=r.steps[doll.i];doll.v=s.v;doll.say=s.s;const p=$('dsay');if(p)p.textContent=s.s;sfx(doll.i%2?'pat':'water');}
      else dollEnd(r);}
  }
  dollDraw();}
function dollTry(k){
  if(dollBroken()||doll.run)return;
  let m,ids;
  if(k.startsWith('spell:')){const id=k.slice(6);if(!S.spells[id])return;m='spell';ids=SPELLS[id].ids;}
  else{if(!S.prod[k])return;const o=ko(k);m=o.m;ids=o.ids;}
  const r=m==='spell'?{route:'eat',c:TOXC.food,lead:P[ids[0]],steps:[{s:'Hình nhân tu một ngụm, mắt mở to.',v:'big,grin'},{s:'Nó chạy vòng quanh cái chén nhanh tới mức chỉ còn thấy vệt mờ.',v:'grin,shake'}],out:'ok',death:null}:dollRun(m,ids);
  doll.run=r;doll.i=-1;doll.t0=performance.now()-9999;doll.fallen=false;doll.v='';
  S.doll.n++;touch();
  const out=$('dout');if(out)out.innerHTML='';
  const t=$('dsay');if(t)t.textContent='Hình nhân '+ROUTEW[r.route]+'...';
  if(!doll.raf)dollLoop();
}
function dollEnd(r){
  doll.run=null;
  const st=S.doll;let head,txt,cls;
  if(r.death){const d=DEATH[r.death];head=d[0];txt=d[1];cls='d3';doll.fallen=true;doll.v='x,'+({yellow:'yellow',blue:'blue',burst:'burst',dry:'dry',soot:'soot',burn:'red',stop:''}[d[2]]||'');
    st.dead++;st.hurt=r.death;if(!st.kinds.includes(r.death))st.kinds.push(r.death);sfx('cut');}
  else{const o=OUT[r.out]||OUT.khoi;head=o[0];txt=o[1];cls=r.out==='ok'?'':r.out==='ngat'||r.out==='liet'?'d2':'';
    if(r.out==='ngat'){st.faint++;doll.fallen=true;doll.v='sleep';}
    else if(r.out==='liet'){st.hurt='liet';doll.fallen=true;doll.v='x,down';}
    else if(r.out==='ngu'){doll.v='sleep';doll.fallen=true;}
    else doll.v='grin';sfx(r.out==='ok'?'up':'pop');}
  const note=r.c.p>0?`<p><b>${r.c.n}</b> — nhóm độc của ${r.lead.vn}. ${r.lead.tW}</p>`:'';
  const out=$('dout');
  if(out)out.innerHTML=`<div class="danger ${cls}"><b>${head}</b><p>${txt}</p></div>${note}${r.death||r.out==='liet'?'<button class="go" data-a="dollfix">Khâu lại hình nhân</button>':''}`;
  const p=$('dsay');if(p)p.textContent=head;
  st.log.unshift(head);if(st.log.length>20)st.log.pop();touch();
  const bx=$('pbody')&&$('pbody').querySelector('.dollbox');if(bx)bx.scrollIntoView({block:'nearest'});
}
function dollFix(){S.doll.hurt='';doll.fallen=false;doll.v='grin';doll.say='Vá vài mũi chỉ là xong. Hình nhân đứng dậy, chờ lượt sau.';touch();sfx('seed');draw();}
