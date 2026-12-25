/* Mỗi chap một con quỷ, kể bằng giọng của chính nó. th: tông trời, atk: các chiêu, ps: thứ nó ném */
const CHAP=[
{k:'den',th:'tim',hp:90,atk:['lao'],ps:'lua',intro:['Tao là Quỷ đèn lồng.','Ba trăm năm nay, ai đi ngang núi này cũng khóc.','Tối nay có tiếng guốc. Lại thêm một đứa xui xẻo.'],khoe:'Hù! Khóc đi nhóc!',nghi:'Ủa… sao nó không chạy?',tron:'Nó không phải người…',xin:['Đây, giấy đèn nè, đừng đánh!','Hết rồi chị ơi!','Còn mỗi cái bấc thôi…'],het:'Từ đó nhà ai kia đêm nào cũng sáng đèn.',lam:'Dạ, em soi đèn cho chị.'},
{k:'dudu',th:'tim',hp:125,atk:['nhay','lao'],ps:'gio',intro:['Tao có một mắt, một chân, một cái lưỡi.','Thế là quá đủ để doạ chết khiếp cả làng.','Nghe nói thằng đèn lồng nghỉ việc. Yếu thì chịu.'],khoe:'Lè lè lè! Chạy lẹ đi!',nghi:'Khoan. Sao nó cười?',tron:'Đừng nhìn vô mắt nó…',xin:['Nan ô nè! Gãy hết rồi!','Em có một chân à, tha em!','Dạ nhổ thêm cây nữa nè…'],het:'Trời mưa, có người che cho cả vườn. Nó run suốt.',lam:'Dạ, em che nắng cho rau.'},
{k:'meo',th:'ngoc',hp:165,atk:['lao','ban'],ps:'maxanh',intro:['Meo.','Tao sống chín kiếp, ăn hết hồn vía tám ngôi làng.','Mùi gì vậy? Mùi… cục u?'],khoe:'Méo! Núi này của tao!',nghi:'Lông tao dựng hết rồi…',tron:'Chín kiếp mà nó đếm tới bảy rồi…',xin:['Lông nè, cạo luôn đi!','Meo… đừng nắm đuôi!','Còn đúng một kiếp thôi chị…'],het:'Kho nhà ai kia không còn con chuột nào.',lam:'Meo… em canh kho.'},
{k:'quy',th:'tim',hp:215,atk:['nhay','lao','mua'],ps:'da',intro:['Tao là Quỷ đỏ. Tao nhổ cây làm tăm.','Tụi kia kể có con nhóc nào đó. Tao cười đau bụng.','Để coi nó cao tới đầu gối tao không.'],khoe:'Người hả? Đủ nhét kẽ răng!',nghi:'Đấm gì mà… nghe tiếng xương tao?',tron:'Mẹ ơi. Mẹ ơi. Mẹ ơi.',xin:['Sừng nè chị, còn cái kia chừa em!','Em có mẹ già!','Dạ cái khố thì xin chị…'],het:'Củi nhà ai kia chất cao bằng mái.',lam:'Dạ, em bổ củi xong rồi.'},
{k:'kappa',th:'ngoc',hp:275,atk:['ban','nhay'],ps:'nuoc',intro:['Dưới ao này, tao là vua.','Ai xuống là không lên.','Mặt nước tự dưng phẳng lì. Có ai đang đứng trên bờ.'],khoe:'Xuống ao chơi với anh~',nghi:'Sao nó biết anh sợ cúi đầu?',tron:'Nước trong đĩa đang rung…',xin:['Nước nè, đổ hết cho chị!','Cái mai đừng, nhà em đó!','Còn đúng một giọt…'],het:'Rau nhà ai kia chưa bao giờ thiếu nước.',lam:'Dạ, em tưới rau.'},
{k:'tuyet',th:'tuyet',hp:345,atk:['mua','ban'],ps:'bang',intro:['Ta hôn ai, người đó hoá băng.','Trăm năm rồi ta chưa biết lạnh là gì.','Đêm nay… sao ta nổi da gà?'],khoe:'Lạnh không cưng?',nghi:'Nó… nó không thở ra khói.',tron:'Lần đầu tiên ta thấy lạnh.',xin:['Pha lê đó, cầm hết đi!','Đừng giật tóc ta!','Nước mắt cũng đóng băng rồi nè…'],het:'Nhà ai kia có cái tủ lạnh biết khóc.',lam:'Dạ… rau vẫn tươi ạ.'},
{k:'nhen',th:'ngoc',hp:425,atk:['ban','nhay','lao'],ps:'to',intro:['Tám chân. Tám mắt. Không gì thoát khỏi lưới của ta.','Sợi tơ phía đông vừa rung.','Rồi phía tây. Rồi ngay sau lưng.'],khoe:'Vô lưới rồi nhé!',nghi:'Tám mắt mà không thấy nó đâu…',tron:'Đừng quay lại. Đừng quay lại.',xin:['Tơ nè, kéo tới sáng cũng được!','Tám cái chân, chừa em bốn!','Em dệt! Em dệt liền!'],het:'Đồ nhà ai kia may khéo lạ thường.',lam:'Dạ, em đang dệt.'},
{k:'chon',th:'tim',hp:515,atk:['mua','ban','nhay'],ps:'xu',intro:['Tao lừa cả thần tài.','Tao hoá thành gì cũng được. Bụi cây, ấm trà, ông sư.','Trò của tao có một điểm yếu: bụng tao kêu.'],khoe:'Có tiền không? Đưa đây!',nghi:'Từ từ. Câu đó của tao mà?',tron:'Tao là bụi cây. Tao là bụi cây.',xin:['Lá thần nè chị!','Tiền thật đó, cắn thử đi!','Cái bụng rỗng thiệt mà…'],het:'Ngoài chợ có ông béo bán hàng, không dám thối thiếu.',lam:'Dạ, hôm nay lời ba xu.'},
{k:'thien',th:'ngoc',hp:630,atk:['ban','mua','lao','nhay'],ps:'long',intro:['Ta là thần của ngọn núi này.','Bão tố nghe lời ta. Lũ yêu quỳ dưới chân ta.','Dạo này tụi nó quỳ hướng khác.'],khoe:'Kẻ phàm dám lên đây?',nghi:'Gió… gió không nghe lời ta nữa.',tron:'Ta là thần. Thần thì không trốn. Ta đang nghỉ.',xin:['Lông nè, nhổ nhẹ tay!','Mũi! Đừng bẻ mũi!','Ta… dạ em sai rồi…'],het:'Nhà ai kia mùa hè mát rượi.',lam:'Dạ, quạt vậy vừa chưa ạ?'},
{k:'xuong',th:'mau',hp:950,atk:['mua','ban','song'],ps:'xuong',intro:['Ta sinh ra từ vạn bộ xương chết đói.','Ta là nỗi sợ cuối cùng.','Đêm nay, cả ngọn núi im lặng. Chỉ còn tiếng guốc.'],khoe:'QUỲ XUỐNG.',nghi:'Ta không có tim… vậy cái gì đang đập?',tron:'(một bộ xương khổng lồ đang núp sau bụi cây)',xin:['Xương sườn nè, em còn nhiều lắm!','Em tưởng em mới là trùm!','Dạ… từ nay chị là trùm.'],het:'Giàn bầu nhà ai kia là giàn bầu to nhất thế gian.',lam:'Dạ, bầu ra trái rồi chị.'}
];
const DAN=['Trốn hả?','Đếm tới ba nha.','Thấy rồi.','Chị đứng đây nãy giờ.','Sao run vậy?','Tới tháng rồi.'];
const DOI=['Tiền bảo kê đâu?','Còn nữa không?','Lắc coi nào.','Nghe tiếng leng keng kìa.'];
/* nguyên liệu: 10 thứ lột từ quái */
const MAT={den:'Giấy đèn cháy',dudu:'Nan ô mục',meo:'Lông mèo tinh',quy:'Sừng quỷ mẻ',kappa:'Nước đĩa đầu',tuyet:'Tinh thể sương',nhen:'Tơ nhện dai',chon:'Lá biến hình',thien:'Lông quạ thần',xuong:'Xương ngàn năm'};
const MATDRAW={
 den(s){const g=s.poly([[3,4],[12,2],[17,6],[15,12],[17,17],[7,18],[4,13]],'#e58a3e',{bev:4});s.fold(5,8,15,6,-1,g);s.fold(5,13,15,12,-1,g);s.line(15,12,17,17,'#3a1c28');s.dot(14,15,'#ffd66a');},
 dudu(s){for(const [a,b] of [[4,7],[9,11],[15,14]])s.cap(a,17,b,3,1.2,1,'#a8784a',{});s.cap(4,11,15,10,1.2,1.2,'#7a4a86',{});},
 meo(s){for(const q of [-5,-2,1,4])s.blob([[8+q*.4,18,1],[8+q,10],[10+q*1.6,2,1],[12+q,10]],'#8a8ea2',{bev:3});s.cap(7,16,12,16,1.4,1.4,'#c23a44',{});},
 quy(s){const g=s.blob([[4,18],[3,11],[8,5],[17,2,1],[13,9],[12,18]],'#ecd09a',{bev:4});for(const y of [15,12,9])s.fold(3,y,13,y-1,-1,g);},
 kappa(s){s.blob([[10,1,1],[15,9],[15,15],[10,18],[5,15],[5,9]],'#58b4e0',{bev:5});s.dot(8,10,'#fff');s.dot(8,11,'#fff');s.dot(7,12,'#fff');},
 tuyet(s){s.poly([[9,1],[13,7],[11,18],[7,18],[5,8]],'#9ad4fa',{bev:3});s.poly([[14,9],[18,12],[15,18],[11,18]],'#c8ecff',{bev:3});},
 nhen(s){const g=s.ell(10,10,7.4,7.4,'#e8e4f0',{});for(const q of [-4,-1,2,5])s.fold(4,10+q,16,8+q,-1,g,1.4);s.line(15,15,19,18,'#e8e4f0');},
 chon(s){const g=s.blob([[2,15],[4,7],[10,3],[18,3,1],[17,11],[11,16]],'#6fae4a',{bev:4});s.fold(3,14,17,4,-2,g);s.line(2,15,1,18,'#4a7a3a');},
 thien(s){const g=s.blob([[3,18,1],[5,10],[11,3],[17,1,1],[15,9],[9,15]],'#4e5078',{bev:4});s.fold(4,17,16,2,2,g);s.fold(9,8,12,12,-2,g);},
 xuong(s){s.cap(6,14,14,6,2.4,2.4,'#e8dcc0',{});for(const [x,y] of [[4,14],[6,16.5],[14,3.8],[16.5,6]])s.ell(x,y,2.6,2.6,'#e8dcc0',{});},
 xu(s){s.ell(10,10,7.6,7.8,'#e8b84a',{});s.poly([[8,8],[12,8],[12,12],[8,12]],'#6a4020',{bev:2,max:2});},
 bua(s){talisman(s,10,2,.12,15);s.line(8,3,13,3.6,'#c4343c');}
};
/* đồ chế: mỗi món 3 bậc; nguyên liệu chưa từng thấy sẽ hiện dấu hỏi */
const GEAR=[
 {n:'Băng tay bùa',w:0,lv:[{den:2,dudu:1,xu:8},{kappa:2,quy:1,xu:30},{chon:2,tuyet:2,xu:70}],d:'Đấm đau hơn.'},
 {n:'Kiếm',w:1,lv:[{dudu:2,den:1,xu:10},{meo:2,kappa:2,xu:35},{nhen:2,thien:2,xu:80}],d:'Tầm dài, chém nhanh.'},
 {n:'Búa',w:2,lv:[{quy:2,dudu:2,xu:20},{tuyet:2,quy:2,xu:45},{chon:2,nhen:2,xu:90}],d:'Chậm mà đau thấu xương, đánh khựng quái.'},
 {n:'Súng',w:3,lv:[{tuyet:2,meo:2,xu:35},{nhen:2,kappa:2,xu:60},{thien:2,chon:2,xu:100}],d:'Đứng xa mà bắn.'}
];
