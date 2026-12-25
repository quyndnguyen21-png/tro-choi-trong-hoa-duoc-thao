/* Nhân vật chính: khung xương + trang phục, tóc, phụ kiện thay được. Quay mặt sang phải. */
const HERO={W:128,H:112,X:56,Y:98};
const LOOK={
  hair:['Tóc rối','Tóc bob','Tóc dài thẳng','Đuôi ngựa cao','Hai chùm','Hai búi','Búi samurai','Tóc xoăn dài','Tóc dựng','Tóc tết'],
  outfit:['Thầy trừ tà','Vu nữ','Hoodie leo núi','Ninja','Bà ba khăn rằn','Giáp nhẹ'],
  head:['Không','Nón lá','Băng trán','Sừng quỷ','Mặt nạ cáo','Hoa anh đào','Tai mèo'],
  face:['Không','Kính tròn','Khăn che mặt','Bịt mắt','Sẹo','Băng dán mũi'],
  back:['Không','Khăn bay','Gùi tre','Ô giấy','Túi bùa'],
  weapon:['Tay không','Kiếm dán bùa','Búa dán bùa','Súng dán bùa'],
  skin:['#f8d3b4','#eebb94','#dba076','#b97a52','#8a5638','#cfd6e6'],
  hairC:['#3a3148','#6b4030','#a8653a','#e0ad58','#d9d6e2','#c4404a','#e58aa8','#5a78c4','#3f9488','#8a62b8'],
  eye:['#5b3a2a','#3f78c8','#3f9a68','#c8414a','#d99a2c','#8a5ac8'],
  main:['#3c4f8c','#b03a48','#e9e2d6','#3a3a4c','#4a7a5a','#7a4a8c','#d08a3a','#5a8fa8','#8a5a44','#d87a94'],
  sub:['#e8b84a','#c8404a','#efe8dc','#34344a','#5aa08a','#8a68b8','#e08a4a','#6aa8d0','#7a5644','#e890a8']};
const LOOK0={hair:3,outfit:0,head:4,face:0,back:1,weapon:0,skin:0,hairC:0,eye:4,main:0,sub:1};

/* ---- tư thế ---- góc 0 là buông thẳng xuống, dương là đưa ra trước */
function pose(act,t){
  const S=Math.sin,C=Math.cos,P=t*Math.PI*2;
  const p={y:0,x:0,lean:.04,aN:-.25,eN:.55,aF:.35,eF:.7,lN:-.16,kN:.1,lF:.24,kF:.12,sw:S(P)*1.2,sy:0,wa:2.2,blink:t>.8&&t<.9,head:0,mouth:0};
  if(act==='idle'){const b=S(P);p.y=b>0?0:1;p.aN=-.25+b*.06;p.aF=.4-b*.06;p.head=b>.5?0:0;p.wa=2.1+b*.04;}
  if(act==='run'){p.lean=.3;p.lN=S(P)*.95;p.kN=.25+Math.max(0,C(P))*1.35;p.lF=S(P+Math.PI)*.95;p.kF=.25+Math.max(0,-C(P))*1.35;p.aN=-S(P)*1;p.eN=1.35;p.aF=S(P)*1;p.eF=1.35;
    p.y=-Math.abs(C(P))*3+1;p.sw=-6+S(P*2)*1.5;p.sy=-3+C(P*2);p.wa=2.7;p.blink=0;}
  if(act==='jump'){const u=t<.5;p.lean=.12;p.lN=u?-.35:.5;p.kN=u?.7:1.1;p.lF=u?.9:-.2;p.kF=u?1.5:.6;p.aN=u?-1.1:-2;p.eN=.5;p.aF=u?1.5:2;p.eF=.5;p.sw=u?-3:-1;p.sy=u?4:-7;p.wa=2.4;p.blink=0;}
  if(act==='dash'){p.lean=.72;p.x=3;p.y=5;p.lN=-1.15;p.kN=.35;p.lF=1.15;p.kF=1.2;p.aN=-1.5;p.eN=.15;p.aF=-1.1;p.eF=.2;p.sw=-10+S(P*2);p.sy=-7;p.wa=-1.7;p.blink=0;p.mouth=1;}
  if(act==='hit'){ /* đấm hoặc chém */
    const k=Math.floor(t*6);const K=[[-.18,-1.3,1.9,.9,1.2,-3,3.6],[.02,-.8,1.7,.6,1,-2,3.2],[.42,1.36,.05,-.9,1.5,-7,1.5],[.4,1.34,.05,-.8,1.5,-5,1.05],[.3,1.1,.3,-.5,1.3,-2,.7],[.12,.4,.8,.1,.9,0,1.6]][k];
    [p.lean,p.aN,p.eN,p.aF,p.eF,p.sw,p.wa]=K;p.lN=k<2?-.3:-.75;p.kN=.15;p.lF=k<2?.35:.75;p.kF=k<2?.25:.7;p.y=k<2?1:3;p.x=k<2?-2:k<5?4:1;p.blink=0;p.mouth=k>1&&k<5?1:0;p.k=k;p.len=[7.5,7.5,14,13,10,7.5][k];}
  return p;
}
const KEYS={idle:8,run:10,jump:2,dash:2,hit:6};

function drawHero(lk,act='idle',f=0,cv=null,bare=0){
  const n=KEYS[act],p=pose(act,f/n),s=cv||new PX.Spr(HERO.W,HERO.H),R=PX.ramp;
  const c={sk:R(LOOK.skin[lk.skin]),h:R(LOOK.hairC[lk.hairC]),m:R(LOOK.main[lk.main]),u:R(LOOK.sub[lk.sub]),w:R('#efe8dc'),k:R('#3a3448'),l:R('#7a4e36'),st:R('#a9b4c8'),g:R('#e0ac48'),r:R('#c23a44'),straw:R('#d9b36c')};
  const far=-.34,S=Math.sin,C=Math.cos;
  const hip=[HERO.X+p.x,HERO.Y-18.5+p.y],T=14.5,sh=[hip[0]+S(p.lean)*T,hip[1]-C(p.lean)*T];
  const hx=Math.round(sh[0]+S(p.lean)*7+1),hy=Math.round(sh[1]-C(p.lean)*9.5);
  const on=(u,v)=>[hip[0]+S(p.lean)*T*v+C(p.lean)*u,hip[1]-C(p.lean)*T*v+S(p.lean)*u]; /* toạ độ trên thân: u ngang, v dọc */
  const O=lk.outfit;
  /* ---- chân ---- */
  const leg=(a,k,b,dx)=>{const h=[hip[0]+dx,hip[1]+1],kn=[h[0]+S(a)*9,h[1]+C(a)*9],q=a-k,ft=[kn[0]+S(q)*8,kn[1]+C(q)*8],o={b},e=PX.id();
    const px=C(q),py=-S(q),foot=(r,rs)=>{const an=Math.max(-.2,-q*.9);const fx=ft[0]+1.8*C(an),fy=ft[1]+.4+1.8*S(an);s.ell(fx,fy-.2,4.3,2.5,r,{rot:an,b});if(rs)s.stroke(ft[0]-2.2*C(an)-S(an)*2,ft[1]+2-2.2*S(an),ft[0]+5.6*C(an)-S(an)*2,ft[1]+2+5.6*S(an),(x,y)=>s.dot(x,y,rs,b<-.2?2:3));};
    if(O===0||O===1){const r=O===0?c.m:c.r;foot(c.w,c.l);
      const g=s.poly([[h[0]-4.6,h[1]-2],[h[0]+4.6,h[1]-2],[kn[0]+5,kn[1]],[ft[0]+px*6.4,ft[1]-2.4+py*6.4],[ft[0]-px*6.6,ft[1]-2.4-py*6.6],[kn[0]-5,kn[1]]],r,{b,bev:5});
      for(const q0 of [-2,1.6])s.fold(h[0]+q0*.8,h[1]+2,ft[0]+px*q0*1.3,ft[1]-3,-1,g,.5);
      s.stroke(ft[0]-px*6,ft[1]-3.4-py*6,ft[0]+px*6,ft[1]-3.4+py*6,(x,y)=>s.tone(x,y,-1,g));}
    else if(O===2){foot(c.u,'#f4efe6');s.cap(kn[0],kn[1],ft[0],ft[1]-1,3,2.4,c.sk,o);s.cap(kn[0]+S(q)*4,kn[1]+C(q)*4,ft[0],ft[1]-1,3,2.7,c.w,o);s.dot(kn[0]+S(q)*4-1,kn[1]+C(q)*4,c.u);s.dot(kn[0]+S(q)*4+1,kn[1]+C(q)*4,c.u);
      s.cap(h[0],h[1],kn[0]-S(a)*1.5,kn[1]-C(a)*1.5,4.9,4.6,c.k,o);}
    else if(O===3){foot(c.k);const g=s.cap(kn[0],kn[1],ft[0],ft[1]-1,3.2,2.5,c.k,o);for(let i=0;i<4;i++){const z=1+i*2;s.stroke(kn[0]+S(q)*z-px*3,kn[1]+C(q)*z-py*3+1,kn[0]+S(q)*z+px*3,kn[1]+C(q)*z+py*3-1,(x,y)=>s.tone(x,y,1,g));}
      s.cap(h[0],h[1],kn[0],kn[1],4.8,4.4,c.m,o);}
    else if(O===4){s.ell(ft[0]+1.6,ft[1]+.4,4,2,c.sk,{b});s.stroke(ft[0]-2,ft[1]+2,ft[0]+5,ft[1]+2,(x,y)=>s.dot(x,y,c.l,2));
      const g=s.poly([[h[0]-4.6,h[1]-2],[h[0]+4.6,h[1]-2],[kn[0]+4.4,kn[1]],[ft[0]+px*4.8,ft[1]-3+py*4.8],[ft[0]-px*4.8,ft[1]-3-py*4.8],[kn[0]-4.4,kn[1]]],c.k,{b,bev:4});s.fold(h[0],h[1]+2,ft[0],ft[1]-4,-1,g,.4);}
    else{foot(c.k);s.cap(h[0],h[1],kn[0],kn[1],5,4.2,c.w,o);const g=s.cap(kn[0],kn[1],ft[0],ft[1]-1,3.6,3,c.m,o);s.fold(kn[0]+1,kn[1]+1,ft[0]+1,ft[1]-2,2,g);s.ell(kn[0]+.6,kn[1],2.8,2.6,c.g,o);}
  };
  /* ---- tay ---- */
  const sN=on(-5.2,.88),sF=on(4.6,.88);
  const joint=(q,a,e,n=7.5)=>{const el=[q[0]+S(a)*n,q[1]+C(a)*n],w=[el[0]+S(a+e)*n,el[1]+C(a+e)*n];return{q,el,w,d:a+e};};
  const JN=joint(sN,p.aN,p.eN,p.len),JF=joint(sF,p.aF,p.eF);
  const arm=(J,b)=>{const o={b},{q,el,w,d}=J,hand=(r=c.sk)=>{const g=s.ell(w[0]+S(d)*1.6,w[1]+C(d)*1.6,2.9,2.7,r,o);s.fold(w[0]+S(d)*2.6-1,w[1]+C(d)*2.6,w[0]+S(d)*2.6+1,w[1]+C(d)*2.6,-1,g);};
    if(O===0||O===1){const r=O===0?c.w:c.w;hand();const px=C(d),py=-S(d),sg=py>0||(Math.abs(py)<.2&&px<0)?1:-1;
      const lo=[w[0]+sg*px*3-S(d)*0,w[1]+Math.abs(py)*5.5+2.5],up=[w[0]-sg*px*3,w[1]-Math.abs(py)*3];
      const g=s.poly([[q[0]-3.2,q[1]-1.5],[q[0]+2.6,q[1]-2.6],[el[0]+C(p.aN)*2,el[1]-3],[w[0]-sg*px*3.4,w[1]-Math.abs(py)*3.2],[w[0]+sg*px*3.6,w[1]+Math.abs(py)*3.4+.6],[w[0]+sg*px*3.6-S(d)*3.4,w[1]+Math.abs(py)*6+1.5],[el[0]-3.4,el[1]+3.6],[q[0]-4,q[1]+3]],r,{b,bev:5});
      s.fold(q[0]-1,q[1]+3,el[0],el[1]+1,-1,g,.6);s.stroke(w[0]-sg*px*3,w[1]-Math.abs(py)*3,w[0]+sg*px*3,w[1]+Math.abs(py)*3.2,(x,y)=>s.dot(x-S(d)*.8,y-C(d)*.8,c.u,b<-.2?2:3));}
    else if(O===2){hand();s.cap(q[0],q[1],el[0],el[1],3.9,3.6,c.m,o);const g=s.cap(el[0],el[1],w[0]-S(d)*1,w[1]-C(d)*1,3.7,3.4,c.m,o);s.fold(el[0]-1.5,el[1]+1,el[0]+1.5,el[1]-1,-1,g);s.cap(w[0]-S(d)*1.2,w[1]-C(d)*1.2,w[0]-S(d)*.6,w[1]-C(d)*.6,2.9,2.9,c.u,o);}
    else if(O===3){hand(c.k);s.cap(q[0],q[1],el[0],el[1],3.5,2.9,c.m,o);const g=s.cap(el[0],el[1],w[0],w[1],2.9,2.6,c.k,o);s.fold(el[0],el[1],w[0],w[1],2,g);s.ell(el[0]+S(d)*3,el[1]+C(d)*3,2.6,2.4,c.st,o);}
    else if(O===4){hand();s.cap(el[0],el[1],w[0],w[1],2.5,2.2,c.sk,o);s.cap(q[0],q[1],el[0],el[1],3.7,3.6,c.m,o);const g=s.cap(el[0],el[1],el[0]+S(d)*3,el[1]+C(d)*3,3.7,3.6,c.m,o);s.fold(el[0]-2,el[1],el[0]+2,el[1],-1,g);}
    else{hand(c.l);s.cap(q[0],q[1],el[0],el[1],3.2,2.8,c.k,o);s.cap(el[0],el[1],w[0],w[1],3,2.7,c.m,o);s.fold(el[0]-1,el[1],w[0]-1,w[1],1);
      for(let i=0;i<3;i++){s.ell(q[0]-.8,q[1]+3.6-i*2.4,4.6-i*.3,2.6,i===2?c.g:c.m,{b});}}
  };
  /* ---- lưng: khăn, gùi, ô ---- */
  const B=lk.back,nk=on(-1,1);
  if(B===1){const w=p.sw,y=p.sy;for(const [d,l,b] of [[3,0,-.3],[0,4,0]])
      {const g=s.blob([[nk[0]-1,nk[1]-1,1],[nk[0]-8+w*.5,nk[1]+1+d+y*.3],[nk[0]-15+w*1.1+l*.2,nk[1]+5+d+y*1+S(f/n*6.28)*1.2],[nk[0]-20+w*1.5+l,nk[1]+10+d+y*1.7,1],[nk[0]-17+w*1.4+l,nk[1]+14+d+y*1.7,1],[nk[0]-11+w+l*.3,nk[1]+9+d+y],[nk[0]-3,nk[1]+4]],c.u,{b,bev:4});
       s.fold(nk[0]-5+w*.3,nk[1]+2+d,nk[0]-15+w*1.2+l,nk[1]+9+d+y*1.4,-1,g);}}
  if(B===3){const a=on(-15,-.28),b=on(7,1.75);s.line(a[0],a[1],b[0],b[1],c.l);const d=on(-13,-.12),e=on(3.5,1.42);const g=s.cap(d[0],d[1],e[0],e[1],3.6,1.8,c.u,{});s.fold(d[0]+1,d[1]+1,e[0],e[1],-1,g);s.fold(d[0]-2,d[1]-1,e[0]-1,e[1]-1,1,g);const m=on(-7,.45);s.cap(m[0]-2,m[1]-2.4,m[0]+2,m[1]+2.4,1.1,1.1,c.g,{});}
  /* ---- tóc sau ---- */
  const H=lk.hair,w=p.sw,y=p.sy,hb={b:-.22,bev:6};
  const lock=(pts,o=hb)=>{const g=s.blob(pts,c.h,o);return g;};
  const strands=(g,a)=>{for(const q of a)s.fold(...q.slice(0,4),q[4]||-1,g,q[5]||0);};
  if(H===2||H===7){const cu=H===7?2.2:0;const g=lock([[hx-6,hy-8],[hx-11,hy-1],[hx-12+w*.3-cu,hy+8+y*.3],[hx-11+w*.7+cu,hy+15+y*.6],[hx-13+w-cu,hy+23+y,1],[hx-8+w,hy+21+y],[hx-6+w,hy+26+y,1],[hx-2+w*.6,hy+20+y*.7],[hx+3,hy+13],[hx+4,hy]]);
    strands(g,[[hx-8,hy+4,hx-9+w*.8,hy+20+y,-1,1],[hx-5,hy+6,hx-5+w*.8,hy+22+y,-1,1],[hx-10,hy+5,hx-11+w*.7,hy+17+y*.8,1,1]]);if(cu)for(let i=0;i<4;i++)s.fold(hx-11+w*i*.2,hy+4+i*5+y*i*.22,hx-6+w*i*.2,hy+6+i*5+y*i*.22,i%2?1:-1,g,2);}
  if(H===3||H===6){const L=H===3?1:.45,ox=hx-7,oy=hy-9;const g=lock([[ox+1,oy-1],[ox-5+w*.3,oy-3+y*.2],[ox-10+w*.6,oy+3+y*.5],[ox-11+w,oy+13*L+3+y*1.1],[ox-13+w*1.3,oy+(24*L+3)+y*1.5,1],[ox-7+w*1.1,oy+18*L+3+y*1.3],[ox-5+w,oy+21*L+3+y*1.3,1],[ox-4+w*.5,oy+9*L+2+y*.6],[ox+1,oy+4]],{b:0,bev:5});
    strands(g,[[ox-5+w*.4,oy,ox-9+w*1.1,oy+18*L+y*1.2,-1,1.5],[ox-8+w*.6,oy+3+y*.5,ox-10+w*1.1,oy+15*L+y*1.1,1,1]]);s.ell(ox+.5,oy+.8,2.4,2.8,c.u,{rot:-.6});}
  if(H===4){for(const [ox,b] of [[hx+7,-.45],[hx-9,0]]){const oy=hy-4,g=lock([[ox+2,oy-3],[ox-3+w*.3,oy-3],[ox-6+w*.6,oy+5+y*.5],[ox-5+w*.9,oy+14+y],[ox-7+w*1.2,oy+24+y*1.3,1],[ox-1+w,oy+17+y*1.1],[ox+1+w*.9,oy+20+y,1],[ox+2+w*.4,oy+8+y*.5]],{b,bev:5});strands(g,[[ox-2+w*.3,oy+1,ox-3+w,oy+18+y,-1,1]]);}}
  if(H===9){const a=[hx-6,hy+4];for(let i=5;i>=0;i--){const k=i/5;s.ell(a[0]-3-k*3+w*k*1.2,a[1]+i*3.9+y*k*1.2,3.6-k*1.1,2.9,c.h,{b:-.08,rot:i%2?.5:-.5});}s.ell(a[0]-6+w*1.1,a[1]+17.5+y,2.2,1.6,c.u,{});}
  if(H===1||H===5||H===9)lock([[hx-5,hy-8],[hx-10.5,hy-2],[hx-10.5+w*.15,hy+(H===1?8:4)],[hx-6+w*.2,hy+(H===1?11:6)],[hx,hy+(H===1?9:6)],[hx+3,hy]]);
  if(H===0||H===8||H===6||H===3)lock([[hx-5,hy-8],[hx-10,hy-2],[hx-9,hy+4],[hx-10+w*.2,hy+8,1],[hx-5,hy+7],[hx-3,hy+9,1],[hx+1,hy+4]]);

  const gun=lk.weapon>=3;
  arm(JF,far);
  leg(p.lF,p.kF,far,2);leg(p.lN,p.kN,0,-2);
  if(B===2){const a=on(-10,.95),b=on(-9,.02);const g=s.poly([[a[0]-5.5,a[1]-3],[a[0]+4,a[1]-3],[b[0]+3.5,b[1]+1],[b[0]-4,b[1]+1]],c.straw,{bev:6});
    for(let j=0;j<18;j++)for(let i=0;i<14;i++){const q=(i+(j>>1)*2)%4;if(j%2===0&&q<2)s.tone(a[0]-6+i,a[1]-3+j,-1,g);}s.cap(a[0]-5.5,a[1]-3,a[0]+4,a[1]-3,1.5,1.5,c.l,{});s.ell(a[0]-2,a[1]-5.6,2.6,2.2,'#6a9a4a',{});s.ell(a[0]+1.6,a[1]-5,2.2,2,c.r,{});}
  /* ---- thân ---- */
  const P=a=>a.map(q=>on(...q)),V=(x0,y0,x1,y1,r,lv)=>{const a=on(x0,y0),b=on(x1,y1);s.line(a[0],a[1],b[0],b[1],r,lv);};
  s.cap(...on(0,.95),...on(.4,1.2),2.6,2.6,c.sk,{b:-.4});
  const body=(r,o={})=>s.poly(P([[-6.6,.86],[-3.4,1.05],[3.4,1.05],[6,.86],[5.6,.4],[5.4,-.06],[-5.6,-.06],[-5.8,.4]]),r,{bev:5,...o});
  if(O===0){const g=body(c.w);s.fold(...on(-3,.7),...on(-2,.3),-1,g,.8);
    /* áo khoác haori không tay */
    const h1=s.poly(P([[-6.8,.88],[-3,1.06],[-1.4,.8],[-1.8,-.18],[-7.2,-.3],[-6.4,.4]]),c.m,{bev:4});s.poly(P([[3,1.06],[6.2,.86],[5.8,.4],[6.6,-.3],[3.4,-.18],[2.9,.6]]),c.m,{bev:4,b:-.2});
    V(-1.6,1,-1.7,-.15,c.u,4);V(3.1,1,3.3,-.15,c.u,2);V(-1,1,.9,.62,c.u,3);V(2.6,1,.9,.62,c.u,2);
    s.poly(P([[-1.6,.22],[3.3,.22],[3.3,.02],[-1.6,.02]]),c.u,{bev:2});const k=on(.8,.12);s.ell(k[0],k[1],1.7,1.5,c.g,{});
    const q=on(-4.6,.62);s.dot(q[0],q[1]-1,c.g,4);s.dot(q[0]-1,q[1],c.g,4);s.dot(q[0]+1,q[1],c.g,3);s.dot(q[0],q[1]+1,c.g,2);}
  if(O===1){const g=body(c.w);V(-1.6,1.04,1.2,.5,c.r,3);V(3.2,1.04,1.2,.5,c.r,2);s.fold(...on(-4,.7),...on(-3,.3),-1,g,.6);s.fold(...on(3.6,.66),...on(3,.3),-1,g);
    s.poly(P([[-6,.34],[5.8,.34],[6,.02],[-6.2,.02]]),c.r,{bev:3});const k=on(1.2,.16);s.poly([[k[0]-4,k[1]-2],[k[0],k[1]-.3],[k[0]+4,k[1]-2],[k[0]+4,k[1]+2.4],[k[0],k[1]+1],[k[0]-4,k[1]+2.4]],c.r,{bev:2,b:.3});s.line(k[0]-1,k[1]+2,k[0]-2+w*.2,k[1]+8,c.r,3);s.line(k[0]+1,k[1]+2,k[0]+2+w*.2,k[1]+9,c.r,2);
    const z=on(-3.4,.55);s.ell(z[0],z[1],1.2,1.2,c.g,{});}
  if(O===2){const g=body(c.m);s.poly(P([[-3.6,.36],[4.4,.36],[5,.02],[-4.4,.02]]),c.m,{bev:3,b:.12});s.poly(P([[-6,.06],[5.7,.06],[5.5,-.1],[-5.7,-.1]]),c.u,{bev:2});
    s.poly(P([[-5.6,1],[-3,1.16],[4,1.16],[5.6,.98],[3,.78],[.8,.7],[-3,.8]]),c.m,{bev:3,b:.18});V(-.6,.8,-.8,.5,c.w,4);V(2.4,.8,2.4,.54,c.w,3);const z=on(.8,.56);s.map(z[0]-2,z[1]-1,['.a.a.','aaaaa','abaBa','.aaa.'],{a:'#f4efe6',b:'#2a2030',B:'#2a2030'});}
  if(O===3){const g=body(c.k);s.poly(P([[-6.6,.88],[-3,1.05],[1.2,.55],[5.2,.2],[5.4,-.1],[-5.8,-.1],[-5.8,.4]]),c.m,{bev:4});s.poly(P([[3.4,1.05],[6.2,.86],[5.8,.45],[1.6,.58]]),c.m,{bev:4,b:-.2});
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2){const z=on(-.6+i,1-j*.07);s.dot(z[0],z[1],c.st,2);}
    V(-3,1.02,1.4,.56,c.u,3);s.poly(P([[-6,.24],[5.6,.24],[5.5,.03],[-5.9,.03]]),c.u,{bev:2});const z=on(-6,.12);s.poly([[z[0],z[1]-1],[z[0]-7+w*.6,z[1]+3+y*.5],[z[0]-6+w*.6,z[1]+6+y*.5],[z[0]+1,z[1]+2]],c.u,{bev:2,b:-.1});}
  if(O===4){const g=s.poly(P([[-6.6,.86],[-3.4,1.05],[3.4,1.05],[6,.86],[5.7,.4],[6,-.28],[-6.4,-.28],[-5.8,.4]]),c.m,{bev:5});V(1,.95,1.2,-.24,c.m,1);for(let i=0;i<4;i++){const z=on(1.9,.78-i*.27);s.dot(z[0],z[1],c.w,4);}s.poly(P([[-5,.12],[-1.6,.12],[-1.6,-.16],[-5,-.16]]),c.m,{bev:2,b:.15});s.poly(P([[2.8,.12],[5.4,.12],[5.5,-.16],[2.8,-.16]]),c.m,{bev:2,b:-.05});s.fold(...on(-4,.7),...on(-3,.2),-1,g,.6);
    /* khăn rằn */
    const kg=s.blob(P([[-6,1.02],[-2,1.16],[4,1.16],[6.2,.98],[4,.8],[0,.74],[-4,.82]]),c.w,{bev:3});const kh=s.poly(P([[-3.6,.86],[.2,.8],[-.4,.12],[-3.8,.16]]),c.w,{bev:3});
    for(const gg of [kg,kh])for(let yy=0;yy<HERO.H;yy++)for(let xx=0;xx<HERO.W;xx++){const i=yy*HERO.W+xx;if(s.g[i]===gg&&s.v[i]&&((xx+yy)&1)&&((yy>>1)&1)){s.c[i]=c.k;}else if(s.g[i]===gg&&s.v[i]&&(xx&3)===0)s.c[i]=c.k;}}
  if(O===5){body(c.k);const g=s.poly(P([[-5.8,.92],[-2.8,.98],[3.6,.98],[5.6,.9],[5.6,.3],[-5.8,.3]]),c.m,{bev:4});for(let i=0;i<3;i++){const v=.76-i*.17;V(-5.4,v,5.2,v,c.m,1);for(let j=0;j<5;j++){const z=on(-4.4+j*2.2,v+.05);s.dot(z[0],z[1],c.u,4);}}
    s.poly(P([[-6,.34],[5.8,.34],[5.6,.16],[-6,.16]]),c.u,{bev:2});for(const [a,b,k] of [[3.2,6.8,-.15],[-1.6,2.8,.05],[-7,-2,0]]){s.poly(P([[a+.3,.2],[b-.3,.2],[b,-.42],[a,-.42]]),c.m,{bev:3,b:k});V(a+.6,-.02,b-.6,-.02,c.g,3);V(a+.6,-.24,b-.6,-.24,c.u,3);}}
  if(B===1){s.blob(P([[-6,1.02],[-2,1.2],[4,1.2],[6.4,1],[4,.8],[0,.76],[-4,.82]]),c.u,{bev:3,b:.05});s.fold(...on(-3,1),...on(4,.94),-1,0,1);}
  if(B===2){V(-4.4,1,-3.8,.3,c.l,3);V(4.4,1,4.4,.3,c.l,2);}
  if(B===4){V(-5,.95,4,.12,c.l,3);const z=on(5,-.02);const g=s.poly([[z[0]-4,z[1]-2],[z[0]+3,z[1]-2],[z[0]+4,z[1]+5],[z[0]-5,z[1]+5]],c.l,{bev:3});talisman(s,z[0]-1,z[1]-3,.1,5);talisman(s,z[0]+2,z[1]-2,.25,4);}
  /* ---- đầu ---- */
  const fg=s.blob([[hx-8,hy-3],[hx-6,hy-9],[hx,hy-10.5],[hx+6.5,hy-8.5],[hx+9,hy-3],[hx+8.6,hy+2],[hx+6.6,hy+6],[hx+3.4,hy+8.6],[hx-1,hy+7.8],[hx-5,hy+5]],c.sk,{bev:7,min:3,max:3});
  for(let q=-2;q<6;q++)s.tone(hx+q-3,hy+6+(q>1?1:0),-1,fg);
  s.ell(hx-6.2,hy+1.6,2,2.8,c.sk,{b:-.05});s.dot(hx-7,hy+1,c.sk,2);
  s.dot(hx+4,hy+3,c.sk,2);const bl=PX.toHex(c.sk[3].map((v,i)=>v+([232,104,112][i]-v)*.42));s.map(hx-3,hy+4,['bb'],{b:bl});s.dot(hx+7,hy+4,bl);
  if(bare);else if(p.mouth)s.map(hx+2,hy+5,['mmm','mrm'],{m:'#5a1e2a',r:'#e07a78'});else s.map(hx+2,hy+6,['mmm'],{m:PX.toHex(c.sk[1].map((v,i)=>v*.6+[150,50,60][i]*.4))});
  const F=lk.face;
  /* ---- tóc trước ---- */
  const T0=[[hx-10,hy-1],[hx-10.6,hy-6],[hx-7.5,hy-11.5],[hx-1,hy-14],[hx+6,hy-12.5],[hx+10,hy-7],[hx+9.8,hy-1]];
  const bang={0:[[hx+9,hy+2,1],[hx+7.6,hy-3],[hx+6,hy+.5,1],[hx+4.4,hy-4],[hx+2,hy-.4,1],[hx+.6,hy-4.5],[hx-2.4,hy+1,1],[hx-3.6,hy-2.5],[hx-5.4,hy+5,1],[hx-7.6,hy+1],[hx-9,hy+5,1]],
    1:[[hx+10,hy+7,1],[hx+8.4,hy+6],[hx+8,hy-2.6,1],[hx+3,hy-2.4],[hx-3,hy-2.2,1],[hx-4,hy+2],[hx-3.6,hy+8,1],[hx-8,hy+9.5,1],[hx-10,hy+5]],
    2:[[hx+9.6,hy+8,1],[hx+8,hy+3],[hx+7.4,hy-3,1],[hx+3,hy-2.6],[hx-2.6,hy-2.2,1],[hx-4,hy+3],[hx-4,hy+11,1],[hx-7,hy+9],[hx-9,hy+12,1]],
    3:[[hx+9.6,hy+5,1],[hx+8,hy-1],[hx+7,hy-4],[hx+4,hy-6.5],[hx+2.4,hy-1.5,1],[hx+0,hy-5],[hx-3,hy-.5,1],[hx-4.2,hy-3],[hx-5.2,hy+7,1],[hx-7.6,hy+1]],
    6:[[hx+9.4,hy-1,1],[hx+6,hy-7],[hx+1,hy-8],[hx-4,hy-5],[hx-5.4,hy+2,1],[hx-8,hy+1]]};
  bang[4]=bang[0];bang[5]=bang[1].map(q=>[q[0],Math.min(q[1],hy+5),q[2]]);bang[7]=bang[2];bang[9]=bang[3];bang[8]=bang[6].map(q=>[q[0],q[1]+(q[2]?1.5:0),q[2]]);
  let top=T0;const hat=lk.head===1;
  if(hat);else if(H===0)top=[[hx-10.4,hy-1],[hx-12.5,hy-5,1],[hx-9.6,hy-7.5],[hx-10,hy-12.5,1],[hx-5,hy-12.4],[hx-2,hy-16.5,1],[hx+1.6,hy-13.4],[hx+7,hy-14,1],[hx+8.4,hy-9.4],[hx+11.6,hy-7,1],[hx+9.8,hy-3]];
  else if(H===8)top=[[hx-9.4,hy],[hx-15,hy-4,1],[hx-10,hy-6.5],[hx-15,hy-12.5,1],[hx-8,hy-11.4],[hx-8.5,hy-19,1],[hx-2.4,hy-13.6],[hx+.5,hy-21,1],[hx+3.6,hy-13.4],[hx+9.5,hy-17.5,1],[hx+8.6,hy-9.6],[hx+13.4,hy-9,1],[hx+9.6,hy-3]];
  if(H===5&&!hat)for(const [q,b] of [[hx+6,-.12],[hx-8,0]]){const g=s.ell(q,hy-12.5,4.6,4.4,c.h,{b});s.fold(q-2.5,hy-12,q+2,hy-14.5,-1,g,-1.4);s.fold(q-1.5,hy-10,q+2.6,hy-12,-1,g,-1);}
  const hg=s.blob([...top,...bang[H]],c.h,{bev:7});
  /* sợi tóc và vệt bóng */
  strands(hg,[[hx-2,hy-12,hx-7,hy-2,-1,2],[hx+1,hy-12,hx+3,hy-4,-1,-1],[hx-1,hy-12.5,hx-3,hy-4,-1,1],[hx+4,hy-11.5,hx+8,hy-3,-1,-1.5]]);
  if(H!==6)for(const [a,b] of [[-8,-5],[-7,-6],[-6,-7],[-5,-7],[-3,-8],[-2,-8],[-1,-8],[1,-8],[2,-8],[4,-8]]){s.tone(hx+a,hy+b,1,hg);if(a%2===0)s.tone(hx+a,hy+b+1,1,hg);}
  const ey=R(LOOK.eye[lk.eye]),dk='#2a1826',lash=c.h[1]?PX.flat(PX.toHex(c.h[0].map(v=>v*.8))):dk;
  s.head=[hx,hy];if(bare);else if(p.blink){s.map(hx-1,hy+2,['l...','.lll'],{l:lash});s.map(hx+6,hy+2,['..','ll'],{l:lash});}
  else{const E={l:lash,w:'#fffaf2',p:dk,h:'#ffffff'};const M=['.lll.','lpphl','lpiiw','.iJjw','.jjj.'];
    const pal={...E,i:[ey[2],ey[2],ey[2],ey[2]],J:[ey[3],ey[3],ey[3],ey[3]],j:[ey[5],ey[5],ey[5],ey[5]]};
    s.map(hx-2,hy-1,M,pal);s.map(hx+5,hy-1,['lll','phl','pii','iJj','jj.'],pal);}
  if(!bare)s.map(hx-2,hy-4,p.mouth?['.bb.','...b']:['.bbb','b...'],{b:c.h});if(!bare)s.map(hx+5,hy-4,p.mouth?['.bb','b..']:['bb.','..b'],{b:c.h}); /* mày */
  if(H===6&&!hat){s.ell(hx-4,hy-14,3.6,3,c.h,{});s.cap(hx-5,hy-12,hx-2.4,hy-12.4,1,1,c.u,{});}
  if(H===4){s.ell(hx-9,hy-5,2,2,c.u,{});s.ell(hx+8.6,hy-5.5,1.6,1.8,c.u,{b:-.2});}
  if(F===4){s.line(hx-2,hy+2,hx,hy+6,'#b0505a');s.dot(hx-2,hy+4,'#d98a88');}
  if(F===5){s.map(hx+2,hy+2,['ooooo','ooooo'],{o:'#e9c08a'});s.dot(hx+4,hy+2,'#c99860');s.dot(hx+4,hy+3,'#c99860');}
  if(F===2){const g=s.blob([[hx-7,hy+3],[hx-1,hy+3.6],[hx+4,hy+2],[hx+9,hy+3],[hx+7,hy+7],[hx+3.4,hy+9.6],[hx-2,hy+8.6]],c.k,{bev:4,b:.1});s.fold(hx-5,hy+5,hx+3,hy+6,1,g);}
  if(F===1){const g='#3a2c3a';for(const [q,r] of [[hx+0,1],[hx+6,1]]){s.map(q-3,hy-2,q===hx?['.ggggg.','g.....g','g.....g','g.....g','g.....g','.ggggg.']:['.gggg.','g....g','g....g','g....g','g....g','.gggg.'],{g});s.dot(q-1,hy-1,'#dff2ff');}s.dot(hx-4,hy,g);s.dot(hx-5,hy,g);}
  if(F===3){s.ell(hx+.4,hy+1.4,3.7,3.5,c.k,{b:.05});s.line(hx-3,hy-1,hx-8,hy-4,c.k,1);s.line(hx+4,hy-1,hx+9,hy-5,c.k,1);}
  /* ---- phụ kiện đầu ---- */
  const D=lk.head;
  if(D===1){const g=s.poly([[hx-19,hy-4.5],[hx-1,hy-20],[hx+1.4,hy-20],[hx+18.6,hy-5.6],[hx+12,hy-3.2],[hx,hy-2.4],[hx-12,hy-2.8]],'#e3c27c',{bev:9});for(let i=1;i<5;i++)s.fold(hx-i*4.2,hy-20+i*4,hx+i*4.2+.6,hy-20.4+i*4,-1,g,1.2);for(const q of [-13,-6,1,8,14])s.fold(hx,hy-19,hx+q,hy-4,-1,g);s.line(hx-7,hy-1,hx-5,hy+7,c.u,3);s.line(hx+9,hy-2,hx+6,hy+7,c.u,2);}
  if(D===2){const g=s.poly([[hx-10.4,hy-7],[hx,hy-8.6],[hx+10.2,hy-7.6],[hx+10,hy-4.4],[hx,hy-5.2],[hx-10.4,hy-3.8]],c.u,{bev:3});s.ell(hx+3,hy-6.6,2.1,1.7,c.w,{line:0});s.dot(hx+3,hy-7,c.r);s.poly([[hx-10,hy-6],[hx-17+w*.7,hy-3+y*.6],[hx-16+w*.8,hy+0+y*.7],[hx-10,hy-4]],c.u,{bev:2});s.poly([[hx-10,hy-5],[hx-15+w*.7,hy+3+y*.6],[hx-12+w*.7,hy+4+y*.6],[hx-9,hy-3]],c.u,{bev:2,b:-.2});}
  if(D===3)for(const [q,d] of [[hx-5,-1],[hx+5.4,1]]){const g=s.blob([[q-2.6,hy-9.5],[q-2.4+d*.6,hy-14],[q+d*3.4,hy-20,1],[q+2.4+d*.4,hy-14],[q+2.4,hy-9.5]],'#e6c58a',{bev:3});for(let i=0;i<3;i++)s.fold(q-2,hy-11-i*2.4,q+2.4,hy-11.6-i*2.4,-1,g);}
  if(D===4){const X=hx-8,Y=hy-9;s.poly([[X-5,Y-3],[X-6.6,Y-10],[X-1,Y-6]],c.w,{bev:3});s.poly([[X+2,Y-6],[X+6.6,Y-10],[X+6,Y-2]],c.w,{bev:3});s.dot(X-5,Y-7,c.r);s.dot(X-4,Y-6,c.r);s.dot(X+5,Y-7,c.r);s.dot(X+4,Y-6,c.r);
    s.blob([[X-6,Y-2],[X-3,Y-6],[X+3.4,Y-6],[X+6.6,Y-2],[X+5,Y+3],[X+1,Y+7],[X-1,Y+7],[X-4.6,Y+3]],c.w,{bev:5});
    s.map(X-5,Y-2,['r........r','.kk....kk.','..kk..kk..','r........r','.r..kk..r.','....rr....'],{k:'#3a2430',r:'#c8404a'});s.dot(X,Y-5,c.r);s.dot(X,Y-4,c.g);s.line(X+6,Y,hx+9,hy-6,c.r,3);}
  if(D===5){for(const [a,b,r] of [[-7,-8,1],[-2.5,-11,.7]]){for(let k=0;k<5;k++){const t=k/5*6.28-1.57;s.ell(hx+a+Math.cos(t)*2.6*r,hy+b+Math.sin(t)*2.6*r,1.8*r+.2,1.8*r+.2,'#f3a6bd',{line:k?2:1});}s.dot(hx+a,hy+b,'#fff0c8');s.dot(hx+a-.8,hy+b,'#e0607e');}
    s.line(hx-9,hy-5,hx-10+w*.3,hy+2+y*.3,'#f3a6bd');s.dot(hx-10+w*.3,hy+3+y*.3,'#fbd2dd');}
  if(D===6)for(const [q,d,b] of [[hx-6,-1,0],[hx+5.6,1,-.1]]){s.poly([[q-4,hy-9],[q+d*2.4-.4,hy-18.5],[q+4,hy-9.6]],c.h,{bev:3,b});s.poly([[q-1.6+d*.4,hy-10.5],[q+d*1.7,hy-15.6],[q+2+d*.4,hy-10.8]],'#f0a0a8',{bev:2,line:0});}
  /* ---- vũ khí và tay gần ---- */
  const hd=[JN.w[0]+S(JN.d)*1.8,JN.w[1]+C(JN.d)*1.8];weapon(s,lk.weapon,hd,gun?(act==='hit'?[1.7,1.6,1.5,1.85,1.7,1.6][f%6]:act==='dash'?-1.7:1.62):p.wa,c);arm(JN,0);
  s.fist=hd;s.p=p;return s;
}
/* lá bùa giấy */
function talisman(s,x,y,a,l=8){const S=Math.sin(a),C=Math.cos(a),q=(u,v)=>[x+C*u-S*v,y+S*u+C*v];s.poly([q(-2,0),q(2,0),q(2,l),q(-2,l)],'#f2e2b0',{bev:2,min:3});for(let i=1;i<l-1;i++){const z=q(i%2?-.5:.4,i+.3);s.dot(z[0],z[1],'#c4343c');}}
function weapon(s,k,h,a,c){
  if(!k)return;const S=Math.sin(a),C=Math.cos(a),q=(u,v)=>[h[0]+S*u+C*v,h[1]+C*u-S*v]; /* u dọc vũ khí, v ngang */
  if(k===1){s.cap(...q(-6,0),...q(3,0),1.4,1.4,c.k,{});for(let i=-5;i<3;i+=2)s.dot(...q(i,0),c.g,4);
    const g=s.blob([q(4,-1.5),q(16,-2.2),q(28,-1),q(35,2.4).concat(1),q(27,1.8),q(16,.9),q(4,1.7)],c.st,{bev:2.5});s.stroke(...q(5,.6),...q(30,1.2),(x,y)=>{s.tone(x,y,2,g);});s.ell(...q(3.6,0),1.4,3,c.g,{rot:-a+Math.PI/2});talisman(s,...q(9,0),Math.max(-.4,Math.min(.4,a-1.6)),8);}
  if(k===2){s.cap(...q(-7,0),...q(22,0),1.5,1.5,c.l,{});const g=s.poly([q(17,-9),q(27,-9),q(28,-7),q(28,7),q(27,9),q(17,9),q(16,7),q(16,-7)],'#8a90a4',{bev:4});s.poly([q(16,-5),q(28,-5),q(28,-3),q(16,-3)],c.g,{bev:2,line:0});s.poly([q(16,5),q(28,5),q(28,3),q(16,3)],c.g,{bev:2,line:0});const z=q(20,0);talisman(s,z[0],z[1]-3,0,8);}
  if(k===4)bazooka(s,q,c);
  if(k===3){const z=1.57;s.poly([q(-3,2),q(1,-1.6),q(14,-2),q(14,1.4),q(3,2),q(0,6),q(-4,6)],c.l,{bev:3});const g=s.cap(...q(4,-2),...q(25,-2),1.7,1.5,c.st,{});s.cap(...q(24,-2),...q(26,-2),2.1,2.1,c.g,{});s.cap(...q(12,-2),...q(13,-2),2.2,2.2,c.g,{});s.dot(...q(4,-5),c.g,3);s.line(...q(3,-3),...q(5,-6),c.st,3);const t=q(17,0);talisman(s,t[0],t[1],0,7);}
}

/* Mặt áp sát: thứ cuối cùng con quỷ nhìn thấy trước khi sưng đầu */
function drawScare(lk){
  const W=340,H=300,k=8,s=new PX.Zoom(W,H,k,58.5-W/2/k,54.5-120/k);drawHero({...lk,weapon:0,face:lk.face===3||lk.face===2?0:lk.face},'idle',0,s,1);
  const [hx,hy]=s.head,q=(x,y)=>[(hx+x-s.ox)*k,(hy+y-s.oy)*k];
  /* bóng tối phủ nửa mặt trên, chỉ chừa cằm */
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!s.c[i])continue;const d=(q(0,5)[1]-y)/60+Math.abs(x-q(3,0)[0])/190;s.c[i]=s.c[i].map(c=>{const m=Math.max(.2,Math.min(.72,.72-d*.5));return[c[0]*m+16,c[1]*m*.82+4,c[2]*m+20];});}
  const S=PX.Spr.prototype,E=(x,y,a,b,c,o={})=>S.ell.call(s,...q(x,y),a*k,b*k,PX.flat(c),{line:0,min:3,...o}),Pl=(p,c,o={})=>S.poly.call(s,PX.smooth(p.map(a=>[...q(a[0],a[1]),a[2]])),PX.flat(c),{line:0,min:3,...o});
  for(const [x,w] of [[.2,1],[6.8,.86]]){E(x,1,3*w,2.7,'#5a0e1c');E(x,1,2.6*w,2.3,'#e8262a');E(x,1,1.9*w,1.8,'#ff8a3c');E(x,1,1.2*w,1.25,'#fff0b0');E(x,1,.38,1.1,'#22040c');E(x-.9*w,.1,.35,.35,'#ffffff');}
  Pl([[-2.6,4.2,1],[0,5.4],[3,6],[6,5.4],[8.4,4,1],[7,7],[3.4,8.4],[-.4,7.2]],'#2a0410');
  for(let i=0;i<9;i++){const x=-1.8+i*1.1,t=(x-3)/6,y=5.95-t*t*1.7;Pl([[x-.5,y,1],[x+.55,y,1],[x+.05,y+1.25,1]],'#fff3dc');if(i>1&&i<7)Pl([[x,7.8-t*t*1.4,1],[x+1,7.8-t*t*1.4,1],[x+.5,6.8-t*t*1.2,1]],'#e8d4c0');}
  return s.canvas({edge:'#0a0410'});
}
