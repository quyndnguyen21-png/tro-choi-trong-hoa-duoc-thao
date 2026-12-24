/* Bộ vẽ cây. Cách làm theo lối pixel cũ: mảng màu gọn, sáng ngả vàng, tối ngả tím, viền tối hơn đúng màu của mảng đó, không rắc chấm.
   Mỗi loài có một dòng riêng trong FLORA: dáng | lá | hoa quả | chi tiết. */
const hexC=new Map(),hex=c=>{let v=hexC.get(c);if(v===undefined){const a=h2r(c);v=(255<<24|a[2]<<16|a[1]<<8|a[0])>>>0;hexC.set(c,v);}return v;};
class Buf{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h);this.fillStyle='#000000';}
  fillRect(x,y,w,h){const v=hex(this.fillStyle),X=Math.min(this.w,x+w),Y=Math.min(this.h,y+h);for(let j=Math.max(0,y);j<Y;j++)for(let i=Math.max(0,x);i<X;i++)this.d[j*this.w+i]=v;}
  px(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=hex(c);}
  at(x,y){return x<0||y<0||x>=this.w||y>=this.h?0:this.d[y*this.w+x];}
  put(b,x,y,flip){for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++){const v=b.d[(flip?b.h-1-j:j)*b.w+i];if(!v)continue;const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<this.w&&Y<this.h)this.d[Y*this.w+X]=v;}}
  outline(k=.62){const s=this.d.slice(),w=this.w,h=this.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(s[y*w+x])continue;let v=0;if(y+1<h)v=s[(y+1)*w+x];if(!v&&x+1<w)v=s[y*w+x+1];if(!v&&x>0)v=s[y*w+x-1];if(!v&&y>0)v=s[(y-1)*w+x];
    if(v){const r=(v&255)*(1-k)+34*k|0,g=(v>>8&255)*(1-k)+16*k|0,b=(v>>16&255)*(1-k)+44*k|0;this.d[y*w+x]=(255<<24|b<<16|g<<8|r)>>>0;}}return this;}
  dry(){for(let i=0;i<this.d.length;i++){const v=this.d[i];if(!v)continue;const r=v&255,g=v>>8&255,b=v>>16&255,l=r*.35+g*.5+b*.15,f=(a,c)=>Math.min(255,(a*.52+l*.2+c*.28))|0;this.d[i]=(255<<24|f(b,92)<<16|f(g,138)<<8|f(r,186))>>>0;}return this;}
  canvas(){const c=mk(this.w,this.h),g=ctxOf(c),im=g.createImageData(this.w,this.h);new Uint32Array(im.data.buffer).set(this.d);g.putImageData(im,0,0);return c;}
}
const PI=Math.PI,UP=-PI/2;
const PF={ell:t=>Math.sin(PI*t),ov:t=>Math.sin(PI*Math.pow(t,.62)),spat:t=>Math.sin(PI*Math.pow(t,1.9)),lin:t=>Math.min(1,.5+t*3,(1-t)*4),tri:t=>1-t,wide:t=>Math.min(1,Math.sin(PI*Math.pow(t,.8))*1.35),wed:t=>Math.min(1,t*1.5+.15)*Math.min(1,(1-t)*5+.3),cor:t=>Math.sin(PI*Math.pow(t*.94+.06,.5))};
/* phiến: lá hoặc cánh, tô 3 tông và có viền riêng để các lớp không dính vào nhau */
function blade(g,x,y,a,L,W,c,o={}){
  const ca=Math.cos(a),sa=Math.sin(a),f=PF[o.f||'ell'],b=(o.b||0)*(ca>=0?1:-1),hi=o.hi||sh(c,.3),lo=o.lo||sh(c,-.24),ed=o.ed||sh(c,o.p?-.3:-.44),lt=sa*.5-ca*.85,p=W+2+Math.abs(b)*L,ve=o.v??W>=2;
  const x0=Math.floor(Math.min(x,x+ca*L)-p),x1=Math.ceil(Math.max(x,x+ca*L)+p),y0=Math.floor(Math.min(y,y+sa*L)-p),y1=Math.ceil(Math.max(y,y+sa*L)+p);
  for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){const dx=X-x,dy=Y-y,u=(dx*ca+dy*sa)/L;if(u<-.12||u>1.12)continue;const t=Math.max(0,Math.min(1,u)),v=-dx*sa+dy*ca-b*L*t*t;
    let w=W*f(t);if(o.s)w*=1+.22*((t*o.s)%1);if(o.l)w*=.42+.62*Math.abs(Math.sin(PI*t*o.l));
    const av=Math.abs(v);if(u>=-.03&&u<=1.02&&av<=w+.3){if(o.only==='e')continue;let k=c;if(o.p){k=t<.34?lo:t>.7?hi:c;if(av>w*.55&&v*lt<0&&W>1.4)k=lo;}else if(ve&&av<.55&&t<.86)k=lo;else if(v*lt>0)k=W<1.2?c:hi;else if(av>w*.6&&W>2)k=lo;if(o.rb&&av>1&&Math.round(av)%2===0&&t<.9)k=lo;g.px(X,Y,k);}
    else if(o.e!==0&&o.only!=='f'&&av<=w+1.1)g.px(X,Y,ed);}
}
const many=(g,arr)=>{for(const only of ['e','f'])for(const [x,y,a,L,W,c,o] of arr)blade(g,x,y,a,L,W,c,{...o,only});};
/* ---- các kiểu lá: s = chiều dài ---- */
const LF={
 ndl(g,x,y,a,s,c){ln(g,x,y,x+Math.cos(a)*s,y+Math.sin(a)*s,Math.cos(a)<0?sh(c,.25):c);},
 lin(g,x,y,a,s,c){blade(g,x,y,a,s,.8,c,{f:'lin',e:0,v:false});g.px(x+Math.cos(a)*s*.6,y+Math.sin(a)*s*.6-1,sh(c,.3));},
 lan(g,x,y,a,s,c){blade(g,x,y,a,s,Math.max(1,s*.16),c,{b:.12});},
 ov(g,x,y,a,s,c){blade(g,x,y,a,s,s*.3,c,{f:'ov',b:.1});},
 ell(g,x,y,a,s,c){blade(g,x,y,a,s,s*.28,c,{b:.1});},
 saw(g,x,y,a,s,c){blade(g,x,y,a,s,s*.31,c,{f:'ov',b:.12,s:5});},
 crn(g,x,y,a,s,c){blade(g,x,y,a,s,s*.36,c,{f:'ov',b:.1,s:4,rb:1,hi:sh(c,.4)});},
 cor(g,x,y,a,s,c){blade(g,x,y,a,s,s*.42,c,{f:'cor',b:.08});},
 spat(g,x,y,a,s,c){blade(g,x,y,a,s,s*.26,c,{f:'spat',b:.08});},
 rnd(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.7,Y=y+Math.sin(a)*s*.7,r=s*.36;ln(g,x,y,X,Y,sh(c,-.2));disc(g,X,Y,r+1,sh(c,-.5));disc(g,X,Y,r,sh(c,-.12));disc(g,X-.6,Y-.7,r-1,sh(c,.16));ln(g,X,Y+r*.5,X,Y-r*.4,sh(c,.45));},
 kid(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.7,Y=y+Math.sin(a)*s*.7,r=s*.44;ln(g,x,y,X,Y,sh(c,-.2));for(const [d,k,q] of [[r+1,sh(c,-.5),1],[r,c,0]])for(let j=-d;j<=d*.55;j++){const w=Math.sqrt(Math.max(0,d*d-j*j))*1.12;R(g,X-w,Y+j,w*2+1,1,k);}for(const t of [-2.7,-2.1,-1.57,-1,-.4])ln(g,X,Y+1,X+Math.cos(t)*r*.8,Y+1+Math.sin(t)*r*.8,sh(c,.35));R(g,X-1,Y+r*.35,2,r*.4,sh(c,-.5));},
 shl(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.7,Y=y+Math.sin(a)*s*.7,r=s*.42;ln(g,x,y,X,Y+r*.4,sh(c,-.2));disc(g,X,Y,r+1,sh(c,-.5));disc(g,X,Y,r,c);for(let k=0;k<7;k++)ln(g,X,Y,X+Math.cos(k*.9)*r*.8,Y+Math.sin(k*.9)*r*.8,sh(c,.4));g.px(X,Y,'#fff6c8');},
 tri(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.45,Y=y+Math.sin(a)*s*.45;ln(g,x,y,X,Y,sh(c,-.2));many(g,[-.95,.95,0].map(q=>[X,Y,a+q,s*.55,s*.2,c,{f:'spat'}]));},
 hrt(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.45,Y=y+Math.sin(a)*s*.45;ln(g,x,y,X,Y,sh(c,-.2));for(const q of [UP,UP+2.1,UP-2.1]){const u=X+Math.cos(q)*s*.28,v=Y+Math.sin(q)*s*.24;disc(g,u,v,s*.22+.6,sh(c,-.45));disc(g,u,v,s*.2,c);R(g,u-1,v-s*.15,1,1,sh(c,.45));}g.px(X,Y,sh(c,-.4));},
 whl(g,x,y,a,s,c){for(let k=0;k<7;k++){const t=k*.9+.2;blade(g,x,y,t,s*.62*(1-Math.abs(Math.sin(t))*.35),.9,c,{v:false,e:0,hi:sh(c,.25)});}},
 fan(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.4,Y=y+Math.sin(a)*s*.4;ln(g,x,y,X,Y,sh(c,-.2));many(g,[-.75,-.25,.25,.75].map((q,i)=>[X,Y,a+q,s*.62,s*.16,i&1?c:sh(c,.14),{f:'spat',v:false}]));},
 rib(g,x,y,a,s,c){blade(g,x,y,a,s,s*.3,c,{b:.12,rb:1});},
 swd(g,x,y,a,s,c){blade(g,x,y,a,s,Math.max(1.3,s*.07),c,{f:'lin',b:.06,v:false});},
 arr(g,x,y,a,s,c){blade(g,x,y,a+2.5,s*.32,1.2,c,{v:false});blade(g,x,y,a-2.5,s*.32,1.2,c,{v:false});blade(g,x,y,a,s,s*.24,c,{f:'ov'});},
 lob(g,x,y,a,s,c){blade(g,x,y,a,s,s*.34,c,{f:'spat',b:.1,l:3.6});},
 spi(g,x,y,a,s,c){blade(g,x,y,a,s,s*.32,c,{b:.1,l:3.6});for(let k=1;k<4;k++)for(const q of [-1,1]){const t=k/4+.02,w=s*.36;g.px(x+Math.cos(a)*s*t-Math.sin(a)*q*w,y+Math.sin(a)*s*t+Math.cos(a)*q*w,'#f3e7b0');}},
 pin(g,x,y,a,s,c){const ca=Math.cos(a),sa=Math.sin(a);ln(g,x,y,x+ca*s,y+sa*s,sh(c,-.3));const n=Math.max(2,Math.round(s/4));for(let k=1;k<=n;k++){const t=k/(n+.4),l=s*.34*(1.1-Math.abs(t-.55));for(const q of [-1.15,1.15])blade(g,x+ca*s*t,y+sa*s*t,a+q,l,Math.max(1,l*.3),c,{v:false});}blade(g,x+ca*s*.92,y+sa*s*.92,a,s*.3,s*.09,sh(c,.12),{v:false});},
 fea(g,x,y,a,s,c){const ca=Math.cos(a),sa=Math.sin(a);ln(g,x,y,x+ca*s,y+sa*s,sh(c,-.25));for(let k=1;k<s;k+=2){const l=Math.min(4,(s-k)*.5+1);for(const q of [-.9,.9])ln(g,x+ca*k,y+sa*k,x+ca*k+Math.cos(a+q)*l,y+sa*k+Math.sin(a+q)*l,Math.sin(a+q)<-.3?sh(c,.28):c);}},
 thr(g,x,y,a,s,c){for(const q of [-.8,-.4,0,.4,.8]){const l=s*(1-Math.abs(q)*.3);ln(g,x,y,x+Math.cos(a+q)*l,y+Math.sin(a+q)*l,q<0?sh(c,.3):c);}},
 pal(g,x,y,a,s,c,n=5){const X=x+Math.cos(a)*s*.36,Y=y+Math.sin(a)*s*.36;ln(g,x,y,X,Y,sh(c,-.25));const u=n===3?.85:n===7?.62:.72;many(g,[...Array(n)].map((_,i)=>{const q=i-(n-1)/2;return[X,Y,a+q*u,s*.62*(1-Math.abs(q)*.09),s*.15,c,{s:3}];}));},
 pl3(g,x,y,a,s,c){LF.pal(g,x,y,a,s,c,3);},pl7(g,x,y,a,s,c){LF.pal(g,x,y,a,s,c,7);},
 dig(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.4,Y=y+Math.sin(a)*s*.4;ln(g,x,y,X,Y,sh(c,-.3));for(const q of [-1.5,1.5,-.75,.75,0])blade(g,X,Y,a+q,s*(.62-Math.abs(q)*.1),s*.13,c,{f:'spat'});},
 gin(g,x,y,a,s,c){const X=x+Math.cos(a)*s*.35,Y=y+Math.sin(a)*s*.35;ln(g,x,y,X,Y,sh(c,-.3));many(g,[-.55,.55].map((q,i)=>[X,Y,a+q,s*.65,s*.24,i?c:sh(c,.2),{f:'wed',v:false}]));}
};
const leafAt=(g,t,x,y,a,s,c)=>(LF[t]||LF.ov)(g,x,y,a,s,c);
/* ---- hoa ---- */
function petals(g,x,y,n,r,w,c,o={}){const ky=o.ky??.86,A=[];for(let i=0;i<n;i++){const t=(o.t||UP)+i/n*PI*2,cx=Math.cos(t),cy=Math.sin(t)*ky,L=Math.hypot(cx,cy);A.push([x+cx*(o.in||0),y+cy*(o.in||0),Math.atan2(cy,cx),(r-(o.in||0))*L,w,o.alt&&i%2?o.alt:c,{f:o.f||'spat',p:1,v:false,e:o.e,...(o.th?{lo:o.th}:{})}]);}A.sort((p,q)=>p[2]-q[2]);for(const a of A)blade(g,...a);}
const eye=(g,x,y,r,c)=>{disc(g,x,y,r,sh(c,-.38));disc(g,x-.4,y-.5,Math.max(.4,r-.9),c);g.px(x-1,y-1,sh(c,.55));};
const stam=(g,x,y,r,n,c)=>{for(let k=0;k<n;k++){const t=k/n*6.283+.3;g.px(x+Math.cos(t)*r,y+Math.sin(t)*r*.85,c);}};
const HD={
 ray(g,x,y,r,a,b,o){petals(g,x,y,o.n||12,r,o.w||1.1,a,{f:'spat',in:r*.25,t:o.t});eye(g,x,y,o.e||r*.36,b);},
 ray2(g,x,y,r,a,b,o){petals(g,x,y,o.n||13,r,1.2,sh(a,-.12),{in:r*.3});petals(g,x,y,o.n||13,r*.72,1,sh(a,.14),{in:r*.2,t:.2});eye(g,x,y,r*.3,b);},
 dra(g,x,y,r,a,b,o){for(const q of [-4,4,-3,3,-2,2,-1,1,0])blade(g,x+q*r*.13,y,PI/2-q*.27,r*(1-Math.abs(q)*.05),1.3,q<0?sh(a,.16):a,{f:'lin',p:1,v:false});const R0=r*.5;disc(g,x,y-1,R0,sh(b,-.4));for(let j=-R0;j<=R0*.6;j++)for(let i=-R0;i<=R0;i++)if(i*i+j*j<R0*R0&&(i+j&1)===0)g.px(x+i,y-1+j,j<0?sh(b,.45):b);},
 dbl(g,x,y,r,a,b,o){const n=o.n||11;petals(g,x,y,n,r,1.5,sh(a,-.2));petals(g,x,y,n-2,r*.74,1.4,a,{t:.3});petals(g,x,y,n-4,r*.46,1.2,sh(a,.22),{t:.1});disc(g,x,y,Math.max(.8,r*.15),b);},
 pom(g,x,y,r,a,b){disc(g,x,y,r,sh(a,-.3));for(let q=r;q>0;q-=1.7){const n=Math.max(3,Math.round(q*3));for(let k=0;k<n;k++){const t=k/n*6.283+q;const X=x+Math.cos(t)*q*.9,Y=y+Math.sin(t)*q*.85;R(g,X,Y,1,1,Y<y-q*.1?sh(a,.35):a);}}R(g,x-1,y-1,2,2,b);},
 ros(g,x,y,r,a,b){for(let k=0;k<5;k++){const t=UP+k*1.257;disc(g,x+Math.cos(t)*r*.5,y+Math.sin(t)*r*.45,r*.55,sh(a,-.42));disc(g,x+Math.cos(t)*r*.5,y+Math.sin(t)*r*.45,r*.55-.9,k===1||k===2?sh(a,-.12):sh(a,.16));}disc(g,x,y,r*.55,sh(a,-.3));disc(g,x-.3,y-.4,r*.4,a);const q=Math.max(1,r*.28);R(g,x-q,y-q,q*2,1,sh(a,.4));R(g,x-q,y-q,1,q*1.6,sh(a,-.35));R(g,x+q-1,y-q+1,1,q*1.4,sh(a,-.35));g.px(x,y,b);},
 ro5(g,x,y,r,a,b,o){petals(g,x,y,5,r,r*.42,a,{f:'wed',ky:.92});eye(g,x,y,Math.max(.9,r*.24),b);if(r>3.4)stam(g,x,y,r*.42,6,sh(b,-.1));},
 st5(g,x,y,r,a,b,o){petals(g,x,y,5,r,Math.max(1,r*.27),a,{f:'ell',ky:.95,e:o.e2,t:o.t});R(g,x,y,1,1,b);if(r>3)R(g,x-1,y,2,1,b);},
 st4(g,x,y,r,a,b,o){petals(g,x,y,4,r,Math.max(1,r*.36),a,{f:'ell',ky:1,t:o.t??PI/4});R(g,x,y,1,1,b);if(o.cone)for(let j=0;j<r+1;j++)R(g,x-1,y-j,3,1,j%2?b:sh(b,-.25));},
 st6(g,x,y,r,a,b,o){petals(g,x,y,6,r,Math.max(1,r*.26),a,{f:'ell',ky:.9});eye(g,x,y,Math.max(.8,r*.2),b);},
 st8(g,x,y,r,a,b,o){petals(g,x,y,8,r,Math.max(1,r*.2),a,{f:'ell',ky:.9});eye(g,x,y,r*.26,b);},
 pan(g,x,y,r,a,b,o){const u=o.up||a;disc(g,x-r*.42,y-r*.45,r*.5+.8,sh(u,-.5));disc(g,x+r*.42,y-r*.45,r*.5+.8,sh(u,-.5));disc(g,x-r*.42,y-r*.45,r*.5,sh(u,.14));disc(g,x+r*.42,y-r*.45,r*.5,u);const s=o.sd||a;for(const q of [-1,1]){disc(g,x+q*r*.5,y+r*.12,r*.38+.7,sh(s,-.45));disc(g,x+q*r*.5,y+r*.12,r*.38,s);}disc(g,x,y+r*.5,r*.5+.6,sh(b,-.4));disc(g,x,y+r*.5,r*.48,b);for(const q of [-1,0,1])ln(g,x+q,y+1,x+q*1.6,y+r*.5,'#3a1c4a');g.px(x,y,'#fff3a0');},
 cup(g,x,y,r,a,b,o){blade(g,x,y+r,UP-.32,r*1.9,r*.5,sh(a,-.16),{p:1,v:false});blade(g,x,y+r,UP+.32,r*1.9,r*.5,sh(a,-.28),{p:1,v:false});blade(g,x,y+r,UP,r*1.85,r*.56,a,{p:1,v:false,hi:o.tip||sh(a,.3)});if(o.s2)ln(g,x,y+r-1,x,y-r*.3,b);},
 pop(g,x,y,r,a,b,o){for(const [q,d,k] of [[-.55,-.2,-.1],[.55,-.2,-.2],[0,-.5,.12],[0,.4,0]]){disc(g,x+q*r,y+d*r,r*.62,sh(a,-.45));disc(g,x+q*r,y+d*r,r*.62-.9,sh(a,k));}disc(g,x,y,r*.3,o.eye||b);stam(g,x,y,r*.45,8,b);R(g,x-r*.7,y-r*.5,2,1,sh(a,.5));},
 trm(g,x,y,r,a,b,o){disc(g,x,y,r,sh(a,-.45));disc(g,x,y,r-.9,a);for(let k=0;k<5;k++){const t=UP+k*1.257;ln(g,x,y,x+Math.cos(t)*(r-1.4),y+Math.sin(t)*(r-1.4),b);g.px(x+Math.cos(t+.63)*(r-.4),y+Math.sin(t+.63)*(r-.4),sh(a,-.45));}disc(g,x,y,Math.max(1,r*.24),o.th||'#fff3b0');R(g,x-r*.6,y-r*.5,2,1,sh(a,.5));},
 trs(g,x,y,r,a,b,o){const d=o.d||1,up=o.up?-1:1;for(let j=0;j<r*2;j++){const w=.8+(j/(r*2))**2*r*.75,X=x+d*j*(o.sl??.35);R(g,X-w-1,y+up*j,w*2+3,1,sh(a,-.45));R(g,X-w,y+up*j,w*2+1,1,j<r*.7?sh(a,-.14):a);R(g,X-w,y+up*j,Math.max(1,w*.5),1,sh(a,.35));}const X=x+d*r*2*(o.sl??.35),Y=y+up*r*2;R(g,X-r,Y,r*2+1,2,a);R(g,X-r*.5,Y,r,1,b);for(const q of [-1,0,1])g.px(X+q*r,Y+up*2,sh(a,.2));},
 bel(g,x,y,r,a,b,o){const h=o.h||r*1.7;for(let j=0;j<h;j++){const t=j/h,w=r*(t<.25?.45+t*1.6:t>.8?.85+(t-.8)*1.2:.85);R(g,x-w-1,y+j,w*2+3,1,sh(a,-.5));R(g,x-w,y+j,w*2+1,1,a);R(g,x-w,y+j,Math.max(1,w*.6),1,sh(a,.35));R(g,x+w-Math.max(0,w*.35),y+j,Math.max(1,w*.4),1,sh(a,-.2));}for(let q=-r;q<=r;q+=2)g.px(x+q,y+h,o.lip||b);g.px(x,y-1,'#6f9a4a');if(o.cl)g.px(x,y+h+1,b);},
 lil(g,x,y,r,a,b,o){petals(g,x,y,6,r,r*.24,a,{f:'ell',ky:.86,alt:sh(a,-.14)});for(let k=0;k<6;k++){const t=UP+k*1.047;g.px(x+Math.cos(t)*r*.5,y+Math.sin(t)*r*.43,o.str||b);}for(const q of [-2,0,2]){ln(g,x,y,x+q,y+r*.55,sh(a,-.35));R(g,x+q-(q<0),y+r*.55,2,1,b);}},
 iri(g,x,y,r,a,b){for(const q of [-1,1])blade(g,x,y-1,UP+q*.42,r*1.05,r*.34,sh(a,q<0?.24:.08),{p:1,v:false});for(const q of [-1,1]){blade(g,x,y,PI/2-q*1.02,r*1.1,r*.36,sh(a,q<0?-.05:-.2),{p:1,v:false,f:'spat'});ln(g,x,y,x+q*r*.55,y+r*.3,b);}blade(g,x,y,PI/2,r*1.05,r*.4,a,{p:1,v:false,f:'spat'});ln(g,x,y,x,y+r*.55,b);},
 pea(g,x,y,r,a,b,o){disc(g,x,y-r*.25,r*.85+.8,sh(a,-.5));disc(g,x,y-r*.25,r*.85,a);R(g,x-r*.6,y-r*.75,r*.7,1,sh(a,.45));ln(g,x,y-r,x,y-1,sh(a,-.25));disc(g,x,y+r*.55,r*.42+.7,sh(b,-.4));disc(g,x,y+r*.55,r*.42,b);if(o.eye){disc(g,x,y+.4,1.2,'#fffce8');g.px(x,y+1,'#f6d14a');}},
 orc(g,x,y,r,a,b,o){for(const t of [UP,2.55,.6])blade(g,x,y,t,r,r*.2,sh(a,-.08),{p:1,v:false});for(const t of [-2.75,-.4])blade(g,x,y,t,r*.95,r*.3,a,{p:1,v:false});disc(g,x,y+r*.42,r*.36+.8,sh(b,-.45));disc(g,x,y+r*.42,r*.36,b);if(o.tail){for(const q of [-1,1])ln(g,x+q,y+r*.6,x+q*r*.6,y+r*1.7,a,1);}g.px(x,y,'#ffe27a');},
 lot(g,x,y,r,a,b,o){const n=o.n||[-1.25,1.25,-.85,.85,-.45,.45,0];for(const q of n)blade(g,x,y+r*.55,UP+q,r*(1.5-Math.abs(q)*.22),r*(o.w||.3),sh(a,q<0?.12:q>0?-.12:.06),{p:1,v:false,hi:o.tip||sh(a,-.08),lo:sh(a,.5)});if(o.op){disc(g,x,y+r*.1,r*.26,sh(b,-.3));disc(g,x,y,r*.22,b);}},
 pas(g,x,y,r,a,b){petals(g,x,y,10,r,1.3,sh(a,.45),{ky:.9,alt:a});for(let k=0;k<20;k++){const t=k*.314;ln(g,x+Math.cos(t)*1.6,y+Math.sin(t)*1.4,x+Math.cos(t)*r*.62,y+Math.sin(t)*r*.56,k%2?b:sh(a,.6));}disc(g,x,y,1.5,'#f1efb4');for(const t of [-2.4,-.7,1.57])R(g,x+Math.cos(t)*2,y+Math.sin(t)*2,1,1,'#5d8b3c');g.px(x,y-1,'#8a2f5e');},
 hop(g,x,y,r,a,b){for(let j=0;j<r*2.2;j+=2){const w=r*Math.sin(PI*(j/(r*2.2)*.85+.12));R(g,x-w-1,y+j,w*2+3,3,sh(a,-.45));for(let q=-w;q<=w;q+=2){R(g,x+q,y+j,2,2,(q+j/2|0)%2?a:sh(a,.3));g.px(x+q,y+j+1,b);}}},
 thi(g,x,y,r,a,b,o){const gb=o.g||'#7f9f58';for(let k=-4;k<=4;k++)blade(g,x+k*.5,y,UP+k*.25,r*(1.05-Math.abs(k)*.05),.7,k%2?b:k<0?sh(a,.15):a,{f:'lin',e:0,v:false});const q=r*.58;disc(g,x,y+q*.7,q+.8,sh(gb,-.5));disc(g,x,y+q*.7,q,gb);for(let j=0;j<q*1.6;j+=2)for(let i=-q+1;i<q;i+=2)g.px(x+i+(j/2&1),y+j,sh(gb,.4));if(o.sp)for(const t of [2.6,3.5,.5,-.4,1.57]){ln(g,x+Math.cos(t)*q,y+q*.7+Math.sin(t)*q,x+Math.cos(t)*(q+3),y+q*.7+Math.sin(t)*(q+3),o.sp);}},
 glo(g,x,y,r,a,b){disc(g,x,y,r,sh(a,-.38));for(let j=-r;j<=r;j+=2)for(let i=-r;i<=r;i+=2)if(i*i+j*j<=r*r){R(g,x+i+(j/2&1),y+j,1,1,j+i<-1?sh(a,.4):j+i>2?a:sh(a,.12));}for(let k=0;k<5;k++)g.px(x+Math.cos(k*2.4+.5)*r*.5,y+Math.sin(k*2.4+.5)*r*.5,b);},
 hyd(g,x,y,r,a,b,o){disc(g,x,y,r*.55,sh(b,-.3));for(let k=0;k<6;k++)g.px(x+Math.cos(k*2.4)*r*.35,y+Math.sin(k*2.4)*r*.3,b);for(let k=0;k<7;k++){const t=k*.898;HD.st4(g,x+Math.cos(t)*r*.85,y+Math.sin(t)*r*.62,2.4,k%2?a:mix(a,b,.45),'#fff6c8',{t:PI/4});}},
 bam(g,x,y,r,a,b){for(let ring=0;ring<2;ring++)for(let k=-5;k<=5;k++){const t=UP+k*(ring?.42:.52);blade(g,x,y,t,r*(ring?.7:1.05),.8,ring?sh(a,.25):a,{f:'lin',v:false,ed:sh(a,-.35),b:.25});}disc(g,x,y,r*.3,sh(b,-.3));for(const q of [-1,1])blade(g,x,y+1,PI/2-q*1.1,r*.6,1,'#8a4a50',{v:false});},
 puf(g,x,y,r,a,b){for(let k=0;k<16;k++){const t=k*.393;ln(g,x,y,x+Math.cos(t)*r,y+Math.sin(t)*r*.9,k%3?a:sh(a,-.18));g.px(x+Math.cos(t)*r,y+Math.sin(t)*r*.9,b);}},
 clk(g,x,y,r,a,b){for(let k=0;k<14;k++){const t=k*.449;ln(g,x,y,x+Math.cos(t)*r*.8,y+Math.sin(t)*r*.8,'#dfe6e2');R(g,x+Math.cos(t)*r,y+Math.sin(t)*r,1,1,'#ffffff');}disc(g,x,y,1.2,'#a88a5a');},
 cro(g,x,y,r,a,b){HD.cup(g,x,y,r,a,b,{});for(const q of [-2,0,2]){ln(g,x+q*.4,y-r*.6,x+q*1.3,y-r-2.5,b);R(g,x+q*1.3,y-r-3,1,2,sh(b,.15));}},
 ede(g,x,y,r,a,b){petals(g,x,y,9,r,1.4,sh(a,-.14),{f:'ell'});petals(g,x,y,7,r*.76,1.3,a,{f:'ell',t:.2});for(const [i,j] of [[0,0],[-2,0],[2,0],[-1,-2],[1,-2],[0,2]])R(g,x+i,y+j,1.5,1.5,b);},
 bln(g,x,y,r,a,b,o){petals(g,x,y,5,r,r*.44,a,{f:'ov',ky:.92,lo:sh(a,.2)});for(let k=0;k<5;k++){const t=UP+k*1.257;ln(g,x,y,x+Math.cos(t)*r*.7,y+Math.sin(t)*r*.64,sh(a,-.3));}R(g,x,y,1,1,'#fffbe0');g.px(x-1,y,'#fffbe0');},
 col(g,x,y,r,a,b){for(const q of [-1,0,1]){ln(g,x+q*r*.45,y,x+q*r*.7,y-r*.95,a);g.px(x+q*r*.7+(q||1),y-r,sh(a,-.2));}for(const t of [2.9,.24,2.3,.85])blade(g,x,y,t,r*1.05,r*.24,a,{p:1,v:false});HD.bel(g,x,y,r*.48,b,'#f6d14a',{h:r*.9,cl:1});},
 wit(g,x,y,r,a,b){for(let k=0;k<8;k++){const t=k*.785+.2,c=Math.cos(t),s=Math.sin(t);let u=x,v=y;for(let j=1;j<=3;j++){const X=x+c*r*j/3+(j&1?-s:s)*1,Y=y+s*r*j/3+(j&1?c:-c)*1;ln(g,u,v,X,Y,k%2?a:sh(a,.35));u=X;v=Y;}}R(g,x-1,y-1,2,2,b);},
 nod(g,x,y,r,a,b,o){HD.ro5(g,x,y,r,a,b,o);disc(g,x,y,r*.34,sh(b,.2));stam(g,x,y,r*.5,9,b);},
 umb(g,x,y,r,a,b,o,bud,sc='#7fa35a'){const z0=o.z||1.6,n=Math.min(o.n||7,Math.floor(2*r/(z0*2+1.4))+1),dome=o.dome??.35;for(let k=0;k<n;k++){const q=n>1?k/(n-1)*2-1:0,X=x+q*r,Y=y-r*.6+q*q*r*dome;if(k%2===0||n<6)ln(g,x,y+r*.5,X,Y,sc);}for(let pas=0;pas<2;pas++)for(let k=0;k<n;k++){const q=n>1?k/(n-1)*2-1:0,X=Math.round(x+q*r),Y=Math.round(y-r*.6+q*q*r*dome),z=o.z||1.6;if(bud){disc(g,X,Y,1,pas?mix(a,sc,.3):sh(sc,-.4));continue;}if(!pas)disc(g,X,Y,z+.9,sh(a,-.45));else{disc(g,X,Y,z,k%2?a:b);R(g,X-1,Y-1,2,1,sh(a,.4));}}if(o.fr)for(let k=0;k<n;k+=2){const q=k/(n-1)*2-1;g.px(x+q*r,y-r*.6+q*q*r*dome+2,o.fr);}},
 cym(g,x,y,r,a,b,o,bud,sc='#7fa35a'){for(const q of [-.8,-.3,.3,.8])ln(g,x,y+r*.5,x+q*r,y-1,sc);if(bud){for(let q=-r;q<=r;q+=2)R(g,x+q,y-1-(q&2?1:0),2,2,mix(a,sc,.35));return;}for(let j=0;j<(o.rows||2);j++)for(let q=-r+j;q<=r-j;q+=3){const X=x+q+(j&1),Y=y-j*2-(1-(q/r)**2)*r*.25;R(g,X-1,Y-1,4,4,sh(a,-.26));}for(let j=0;j<(o.rows||2);j++)for(let q=-r+j;q<=r-j;q+=3){const X=x+q+(j&1),Y=y-j*2-(1-(q/r)**2)*r*.25;R(g,X,Y,2,2,a);g.px(X,Y,sh(a,.45));g.px(X+1,Y+1,b);}},
 btn(g,x,y,r,a,b){for(const [i,j] of [[-r,1],[r,1],[-r*.4,-1],[r*.5,-1],[0,3]]){disc(g,x+i,y+j,2.3,sh(a,-.42));disc(g,x+i,y+j,1.5,a);g.px(x+i-1,y+j-1,sh(a,.55));g.px(x+i+1,y+j+1,b);}}
};
/* ---- chùm hoa mọc dọc cành: (x,y) là ngọn, L là độ dài, at(j) cho x của thân ---- */
const lip=(g,x,y,d,a,b)=>{R(g,x+(d<0?-2:0),y,3,2,a);g.px(x+(d<0?-2:2),y+2,b);g.px(x+(d<0?-1:0),y,sh(a,.45));};
const SP={
 lav(g,L,X,Y,a,b,o){for(let j=L-1;j>=0;j--){const w=j>L-3?1.4:Math.min(2.2,.7+j*.2),x=X(j);R(g,x-w-1,Y+j,w*2+3,1,sh(a,-.4));}for(let j=0;j<L;j+=2){const x=X(j),w=Math.min(2,.6+j*.25);R(g,x-w,Y+j,w*2+1,1,j%4?a:sh(a,.18));g.px(x-w,Y+j,b);g.px(x+w,Y+j+1,sh(a,-.15));}const x=X(L+3);R(g,x-2,Y+L+3,5,2,a);g.px(x-2,Y+L+3,b);if(o.ear)for(const q of [-1,1])blade(g,X(0),Y,UP+q*.5,5,1,b,{v:false,e:0});},
 spk(g,L,X,Y,a,b,o){const W=o.w||2.4;for(let j=0;j<L;j++){const w=W*Math.min(1,.35+j/L*1.8)*(j>L-3?.75:1),x=X(j);R(g,x-w-1,Y+j,w*2+3,1,sh(a,-.42));R(g,x-w,Y+j,w*2+1,1,a);}for(let j=0;j<L;j+=2){const w=W*Math.min(1,.35+j/L*1.8),x=X(j);for(let q=-w;q<=w;q+=2)g.px(x+q+(j/2&1),Y+j,q<0?sh(a,.4):b);}},
 who(g,L,X,Y,a,b,o,sc){const gp=o.gp||5,W=o.w||3.4;for(let j=0;j<L;j+=gp){const x=X(j),w=W*Math.min(1,.45+j/L);R(g,x-w-1,Y+j-1,w*2+3,4,sh(a,-.44));R(g,x-w,Y+j,w*2+1,2,a);for(let q=-w;q<=w;q+=2){g.px(x+q,Y+j,sh(a,.4));g.px(x+q+1,Y+j+1,b);}if(o.br)for(const q of [-1,1])blade(g,x+q*w,Y+j+2,q<0?PI-.2:.2,4,1.1,sc,{v:false,e:0});}},
 rac(g,L,X,Y,a,b,o,sc){const gp=o.gp||4,k0=o.k||'lip',r=o.r||2;let s=o.one?1:0;for(let j=0;j<L;j+=gp){const d=o.one?o.one:(s++&1)?1:-1,k=Math.min(1,.55+j/L*.6),x=X(j)+d*(1.6+k*r*.7),y=Y+j;ln(g,X(j),y-1,x,y,sc);
   if(k0==='lip')lip(g,x-(d<0?0:1),y,d,a,b);else if(k0==='bel')HD.bel(g,x+d,y,r*k,a,b,{lip:b});else if(k0==='pea')HD.pea(g,x+d,y,(r+.4)*k,a,b,{});else if(k0==='st5')HD.st5(g,x+d,y,(r+.8)*k,a,b,{});else if(k0==='spu'){disc(g,x+d,y,r*k+.6,sh(a,-.45));disc(g,x+d,y,r*k,a);ln(g,x+d,y-1,x-d*3,y-r-1,sh(a,-.1));g.px(x+d,y,b);}else if(k0==='hod'){blade(g,x,y+2,UP+d*.5,r*2*k+2,r*.9*k+.4,a,{p:1,v:false});g.px(x+d,y+2,b);}else if(k0==='dot'){disc(g,x+d*.5,y,1.7*k,sh(a,-.4));R(g,x+d*.5,y,2,2,a);g.px(x+d*.5,y,b);}else if(k0==='cup')HD.ro5(g,x+d,y,(r+1.4)*k,a,b,{});}},
 plu(g,L,X,Y,a,b,o,sc){const W=o.w||6;for(let j=2;j<L;j+=3){const w=W*Math.min(1,j/L*1.3);for(const d of [-1,1]){const x=X(j),e=x+d*w,up=o.dr?2.5:-1.6;for(let q=0;q<=w;q++){const yy=Y+j+q/w*up;R(g,x+d*q-1,yy-1,3,3,sh(a,-.4));}for(let q=0;q<=w;q++){const yy=Y+j+q/w*up;g.px(x+d*q,yy,q%2?a:b);if(q%3===1)g.px(x+d*q,yy-1,sh(a,.45));}}}const x=X(0);R(g,x-1,Y-1,2,4,a);g.px(x-1,Y-1,sh(a,.45));},
 fox(g,L,X,Y,a,b,o){for(let j=0;j<L;j+=5){const k=Math.min(1,.4+j/L);for(const d of j%10?[1,-1]:[-1,1]){const x=X(j)+d*(1+k*3),r=1+k*1.7;blade(g,X(j),Y+j,PI/2-d*(.75-k*.1),4+k*5,r,d<0?sh(a,.12):sh(a,-.06),{f:'wed',v:false,p:1,hi:b});if(k>.6){g.px(X(j)+d*5,Y+j+5,'#7a2558');g.px(X(j)+d*4,Y+j+4,b);}}}},
 cat(g,L,X,Y,a,b,o,sc){for(let j=0;j<L;j++){const w=.8+Math.sin(j/L*3)*.6,x=X(j);R(g,x-w-1,Y+j,w*2+3,1,sh(a,-.4));R(g,x-w,Y+j,w*2+1,1,j%2?a:b);g.px(x-w,Y+j,sh(a,.4));}},
 btl(g,L,X,Y,a,b){for(let j=0;j<L;j++){const w=1.6+Math.sin(j/L*PI)*1.3;R(g,X(j)-w-1,Y+j,w*2+3,1,sh(b,-.18));}for(let j=0;j<L;j++){const w=1.6+Math.sin(j/L*PI)*1.3;R(g,X(j)-w,Y+j,w*2+1,1,a);if(j%3===1){g.px(X(j)-w-2,Y+j-1,a);g.px(X(j)+w+2,Y+j-1,a);g.px(X(j)+1,Y+j,sh(b,-.2));}}},
 mul(g,L,X,Y,a,b){for(let j=0;j<L;j+=3){const k=Math.min(1,.45+j/L*1.6);for(const q of (j/3&1)?[-2.6,2.6]:[-4.2,0,4.2]){const x=X(j)+q*k;disc(g,x,Y+j,2.2,sh(a,-.3));disc(g,x,Y+j,1.4,j<L*.2?sh(b,-.05):q>2?sh(a,-.08):a);g.px(x,Y+j,'#d9822a');}}},
 kin(g,L,X,Y,a,b,o,sc){for(let j=0;j<L;j+=8)HD.glo(g,X(j),Y+j+2,3.4*Math.min(1,.75+j/L*.4),a,b);},
 jad(g,L,X,Y,a,b){for(let j=0;j<L;j+=3){const k=1-j/L*.65;for(const d of [-1,1])blade(g,X(j),Y+j,PI/2-d*1.25,6*k+1,1.3,d<0?sh(a,.2):a,{v:false,b:-.45,p:1,hi:b});}R(g,X(L),Y+L,1,3,sh(a,-.2));}
};
/* ---- quả ---- */
const FR={
 ber(g,x,y,r,a){disc(g,x,y,r+.8,sh(a,-.55));disc(g,x,y,r,a);disc(g,x+r*.2,y+r*.3,Math.max(0,r-1),sh(a,-.12));R(g,x-r*.5,y-r*.6,Math.max(1,r*.5),1,sh(a,.7));},
 bun(g,x,y,r,a,o){for(const [i,j] of [[-1,1.8],[1,1.8],[0,3.4],[-1.6,0],[1.6,0],[0,.4]].slice(6-(o.n||6)))FR.ber(g,x+i*r,y+j*r,r,a);},
 str(g,x,y,r,a,o,b){for(let j=0;j<(o.n||5);j++){const q=r*(1-j*.09);FR.ber(g,x+(j%2?1:-1)*q*.7,y+j*r*1.35,q,a);}},
 hip(g,x,y,r,a){blade(g,x,y-r,PI/2,r*2.5,r*.9,a,{f:'ell',v:false});R(g,x-1,y+r*1.5,3,1,'#5a4a30');R(g,x-r*.5,y-r*.2,1,2,sh(a,.7));},
 sbr(g,x,y,r,a){blade(g,x,y-r*.6,PI/2,r*2.3,r,a,{f:'ov',v:false});for(const [i,j] of [[-1,0],[1,.6],[0,1.6],[-1,2.2],[1,2.6]])g.px(x+i,y+j*r*.4,'#ffe9a0');for(const q of [-1,0,1])blade(g,x,y-r*.6,UP+q,2.5,.8,'#6fae45',{v:false,e:0});},
 rsp(g,x,y,r,a){disc(g,x,y,r+.9,sh(a,-.5));for(let j=-r;j<=r;j+=2)for(let i=-r;i<=r;i+=2)if(i*i+j*j<=r*r+1){R(g,x+i,y+j,2,2,a);g.px(x+i,y+j,sh(a,.5));}for(const q of [-1,0,1])g.px(x+q*2,y-r-1,'#6fae45');},
 chi(g,x,y,r,a,o){blade(g,x,y,PI/2-(o.d||0)*.25,r*3.4,r*.8,a,{f:'ov',v:false,b:.2});R(g,x-1,y-1,3,1,'#5f9a45');R(g,x-1,y+2,1,3,sh(a,.65));},
 fig(g,x,y,r,a,o,b){blade(g,x,y-r,PI/2,r*2.7,r,a,{f:'spat',v:false});ln(g,x-r*.4,y,x-r*.2,y-r+1,sh(a,.5));g.px(x,y+r*1.5,b);},
 pom(g,x,y,r,a,o,b){FR.ber(g,x,y,r,a);R(g,x-1,y+r,3,2,b);g.px(x-2,y+r+2,b);g.px(x+2,y+r+2,b);if(o.cut){disc(g,x+1,y,r*.5,'#ffe9c8');for(const [i,j] of [[0,0],[2,0],[1,1],[1,-1]])g.px(x+i,y+j,'#c41f3a');}},
 ani(g,x,y,r,a,o,b){petals(g,x,y,8,r,1.1,a,{f:'ell',ky:1});for(let k=0;k<8;k++){const t=UP+k*.785;g.px(x+Math.cos(t)*r*.6,y+Math.sin(t)*r*.6,'#f0c27a');}disc(g,x,y,.7,b);},
 clo(g,x,y,r,a,o,b){for(const q of [-2.6,0,2.6]){ln(g,x+q*.4,y+4,x+q,y,'#8fae55');R(g,x+q-1,y-1,3,2,sh(a,-.3));disc(g,x+q,y-2,1.2,q?a:b);}},
 pod(g,x,y,r,a,o){blade(g,x,y,PI/2,r*3,r*.6,a,{v:false,f:'lin'});for(let j=1;j<r*3-1;j+=2)g.px(x,y+j,sh(a,.4));},
 dru(g,x,y,r,a,o){blade(g,x,y-r,PI/2,r*2.4,r*.9,a,{v:false});R(g,x-r*.4,y-r*.4,1,2,sh(a,.65));},
 yew(g,x,y,r,a){FR.ber(g,x,y,r,a);R(g,x,y+r-1,1,2,'#3a2a34');},
 lan(g,x,y,r,a,o,b){blade(g,x,y,PI/2,r*2.4,r,a,{f:'cor',v:false});ln(g,x,y+1,x,y+r*2,sh(a,-.25));},
 gar(g,x,y,r,a,o,b){FR.ber(g,x,y,r,a);R(g,x-1,y-r-1,3,1,'#5a6a34');for(const q of [-1,0,1])g.px(x+q*2,y-r-2,'#5a6a34');},
 spn(g,x,y,r,a,o,b){FR.ber(g,x,y,r,a);for(let k=0;k<8;k++){const t=k*.785;g.px(x+Math.cos(t)*(r+1.6),y+Math.sin(t)*(r+1.6),sh(a,.35));}},
 aco(g,x,y,r,a,o,b){disc(g,x,y,r+.6,sh(a,-.4));disc(g,x,y,r,a);R(g,x-r,y-r,r*2+1,2,b);}
};
/* ---- rễ củ hiện trên mặt đất ---- */
const RT={
 gin(g,x,y,a,b){for(const [i,j,r] of [[-9,-1,2.4],[-4,-2,3.4],[2,-1,3],[8,-2,3.4],[12,-4,1.8]]){disc(g,x+i,y+j,r+.7,sh(a,-.5));disc(g,x+i,y+j,r,a);R(g,x+i-1,y+j-r+1,2,1,sh(a,.5));R(g,x+i+1,y+j-1,1,3,b);}},
 tur(g,x,y,a,b){for(const [i,A,l] of [[-7,2.6,8],[0,.3,10],[-3,.9,6]]){blade(g,x+i,y-3,A,l,2.6,a,{v:false,f:'wide'});for(let k=2;k<l;k+=2)g.px(x+i+Math.cos(A)*k,y-3+Math.sin(A)*k,b);}},
 gal(g,x,y,a,b){blade(g,x-12,y-3,0,24,2.8,a,{v:false,f:'wide'});for(let k=-10;k<10;k+=4)R(g,x+k,y-5,1,5,b);disc(g,x+9,y-6,2,b);},
 man(g,x,y,a,b){blade(g,x,y-7,PI/2,8,3.4,a,{v:false,f:'wide'});for(const q of [-1,1])blade(g,x+q*2,y-5,PI/2-q*1.1,8,1.3,a,{v:false});R(g,x-2,y-5,1,1,'#4a2c34');R(g,x+1,y-5,1,1,'#4a2c34');R(g,x-1,y-3,2,1,'#a5584a');},
 pan(g,x,y,a,b,o){const c=o.rc||'#e9cf9a';blade(g,x,y-5,PI/2-.15,7,2.6,c,{v:false,f:'wide'});for(const [i,A] of [[-1,2.3],[1,.8],[2,.35]])blade(g,x+i,y-3,A,9,.9,c,{v:false});for(let j=0;j<4;j+=2)R(g,x-1,y-4+j,3,1,sh(c,-.3));},
 not(g,x,y,a,b){for(const [i,r] of [[-6,2.6],[0,3.4],[6,2.6]]){disc(g,x+i,y-2,r+.7,'#4a3426');disc(g,x+i,y-2,r,'#a98a5a');g.px(x+i-1,y-4,'#e2cc94');g.px(x+i+1,y-1,'#6f5636');}},
 bul(g,x,y,a,b,o){const c=o.rc||'#fdf6ee';disc(g,x,y-3,5,sh(c,-.5));disc(g,x,y-3,4.2,c);for(const q of [-2,0,2])ln(g,x,y-7,x+q*1.4,y,sh(c,-.18));},
 ryz(g,x,y,a,b,o){const c=o.rc||'#a5713f';blade(g,x-10,y-2,0,20,2.1,c,{v:false,f:'wide'});for(let k=-8;k<9;k+=4)R(g,x+k,y-3,1,4,sh(c,-.35));for(let k=-7;k<9;k+=5)ln(g,x+k,y,x+k+1,y+2,sh(c,-.2));}
};
/* ---- 219 loài ----
   dáng: hb cỏ nhiều thân, ro lá sát gốc, gr lá dài, bu bụi, tr cây gỗ, vi leo giàn, cr bò, aq nước, và vài dáng riêng.
   [dáng, số thân, lá, cỡ lá, hoa, cỡ hoa, chi tiết] */
const FLORA={
 lavender:['hb',7,'lin',8,'S:lav',13,{fan:1.3,lb:.42,den:1}],
 chamomile:['hb',5,'thr',5,'ray',5.4,{n:10,e:2.4,fan:1.1}],
 peppermint:['hb',4,'saw',10,'S:who',13,{opp:1,gp:4,w:3,sc:'#8a4a5c',lc:'#3f8f62'}],
 basil:['hb',3,'ov',12,'S:who',13,{opp:1,gp:4,w:2.4,lc:'#58b045',fat:1}],
 rosemary:['hb',5,'ndl',4,'S:rac',16,{opp:1,den:1,gp:4,wood:1,fan:.9,lc:'#4f7d5a'}],
 thyme:['cr',9,'ov',4,'cym',3.4,{lc:'#6f9a5a',wood:1}],
 calendula:['hb',4,'spat',10,'ray2',7,{n:14}],
 lemonbalm:['hb',5,'crn',11,'S:who',9,{opp:1,lc:'#a5cc4a',br:1,w:2}],
 dandelion:['ro',3,'lob',17,'dbl',6,{n:13,nl:8,clk:1}],
 mint:['hb',5,'crn',9,'S:lav',10,{opp:1,lc:'#6fc26a',fan:.8}],
 perilla:['hb',3,'crn',14,'S:rac',14,{opp:1,lc:'#8a3f76',gp:3,sc:'#6a2f56'}],
 vnbalm:['hb',4,'saw',9,'S:cat',12,{opp:1,lc:'#7fb04a',fan:.9}],
 fishmint:['cr',6,'cor',10,'st4',3.8,{cone:1,lc:'#4f9a5c',veine:1,sc:'#a5505a'}],
 centella:['cr',9,'kid',11,'',0,{lc:'#74b843',up:1}],
 lemongrass:['gr',11,'swd',44,'',0,{base:'#e9efc0',lc:'#a9c653',dr:.32}],
 ginger:['hb',4,'lan',16,'',0,{alt:1,rt:'gin',fl1:'con',fan:.7,lc:'#5fae4a'}],
 garlic:['gr',6,'swd',30,'glo',5,{sca:2,rt:'bul',rc:'#f6eaf0',lc:'#6fa58a'}],
 parsley:['ro',5,'pl3',13,'',0,{nl:9,up:1,lc:'#3f9a45',two:1}],
 dill:['hb',3,'thr',9,'umb',5.6,{n:5,z:1.1,dome:1,lc:'#6fae5a'}],
 coriander:['hb',4,'fan',9,'umb',6,{n:6,z:1.7,fr:'#d8b05a',lc:'#5fb04a'}],
 nettle:['hb',3,'saw',13,'S:cat',0,{opp:1,hang:'#cddc8a',lc:'#3f7f45',fan:.55}],
 plantain:['ro',4,'rib',18,'S:cat',12,{nl:7,lc:'#5fa04a'}],
 redclover:['hb',5,'tri',10,'glo',4.6,{lc:'#5fa85a',mk:1}],
 violet:['ro',4,'cor',12,'pan',4.6,{nl:7,lc:'#3f8a4f',nod:1}],
 daisy:['ro',4,'spat',10,'ray',5.4,{n:15,e:2.2,nl:9,pk:1}],
 sunflower:['hb',1,'cor',17,'ray2',12.5,{n:18,opp:0,sun:1,thick:1}],
 marigold:['hb',4,'pin',10,'pom',6.4,{lc:'#3f8a4a'}],
 catnip:['hb',4,'crn',9,'S:who',14,{opp:1,gp:6,w:2.6,lc:'#93b59a',br:1}],
 oregano:['hb',5,'ov',6,'cym',4.6,{opp:1,rows:2,lc:'#5f9a4c',sc:'#9a5a5a'}],
 marjoram:['hb',6,'rnd',5,'S:kin',8,{opp:1,lc:'#9bb898'}],
 sage:['hb',4,'crn',13,'S:who',14,{opp:1,gp:5,w:3,lc:'#a3bba6',nar:1}],
 chives:['gr',16,'lin',24,'glo',4,{sca:4,str:1,lc:'#4f9f5a'}],
 chrysanthemum:['hb',5,'pal',11,'dbl',6.4,{n:13,lc:'#4a8a4a'}],
 chickweed:['cr',10,'ov',5,'st5',3,{lc:'#95cf5a',e2:1,deep:1}],
 mustard:['hb',4,'lob',13,'cym',5,{rows:3,pd:1,lc:'#86b848'}],
 flax:['hb',5,'ndl',3,'ro5',4.6,{alt:1,den:1,fan:1.3,lc:'#7fae7a'}],
 cornflower:['hb',4,'lin',9,'bam2',6,{lc:'#8fae98'}],
 nasturtium:['cr',6,'shl',13,'trm',5.2,{lc:'#62b04c',up:1,th:'#8a1f1a'}],
 hibiscus:['hb',3,'pl3',12,'pop',6,{sc:'#a5243c',cal:'#b3123c',lc:'#5f8a45'}],
 rosehip:['bu',5,'pin',9,'F:hip',2.6,{fl:'ro5',n:7,arc:1}],
 mallow:['hb',3,'kid',11,'mal',5,{lat:2,lc:'#5a9a4c'}],
 borage:['hb',3,'crn',13,'st5',5,{nodn:3,lc:'#8fb08a',hair:1,k:'#1f2f6e'}],
 piperlolot:['cr',6,'cor',14,'S:cat',7,{lc:'#2f8a45',up:1,gls:1}],
 mugwortvn:['hb',4,'lob',13,'S:plu',14,{w:3,lc:'#86a886',tw:1}],
 morningglory:['vi',5,'cor',10,'trm',6,{sup:'pole',lc:'#58a848'}],
 aloe:['aloe',1,'',0,'S:spk',12,{lc:'#6fae8a'}],
 zinnia:['hb',4,'ov',9,'dbl',6.8,{opp:1,n:12,mc:['#ee4f7b','#f98a2c','#c94fd0','#f2c23c'],crn:1}],
 fennel:['hb',3,'thr',11,'umb',5.8,{n:5,z:1.1,dome:1.1,lc:'#6fb09a',bul:'#dcebc0'}],
 yarrow:['hb',4,'fea',12,'cym',7,{rows:3,lc:'#8fae92'}],
 echinacea:['hb',3,'lan',12,'dra',6.6,{lc:'#4f9048'}],
 elderflower:['bu',4,'pin',11,'cym',7,{n:5,rows:3,fruit:'#33204f'}],
 stjohnswort:['hb',4,'ell',5,'st5',5,{opp:1,br:2,st:1,sc:'#a56a45'}],
 valerian:['hb',3,'pin',13,'cym',6,{rows:3,opp:1,lc:'#4f9050'}],
 mullein:['ro',1,'ell',18,'S:mul',30,{w:3.6,nl:9,lc:'#b3c4a0',thick:1,stl:1}],
 wormwood:['hb',5,'fea',9,'S:rac',16,{k:'dot',gp:3,lc:'#b3c8b4'}],
 hyssop:['hb',6,'lin',6,'S:rac',15,{opp:1,one:1,gp:3,den:1,lc:'#5a9a50'}],
 feverfew:['hb',5,'lob',10,'ray',4,{n:9,e:2,lc:'#a5c84a',br:2,w:1.4}],
 burdock:['hb',2,'cor',14,'thi',5,{g:'#8aa060',sp:'#b8c48a',br:3,lc:'#5f9a55'}],
 lemonverbena:['hb',5,'lan',10,'S:plu',11,{w:3.6,wh3:1,lc:'#98cc55',wood:1}],
 marshmallow:['hb',3,'pl3',12,'ro5',5,{lat:2,lc:'#a3bd98',soft:1}],
 motherwort:['hb',3,'pl3',11,'S:who',22,{opp:1,gp:6,w:3,br:1,lc:'#4f8a4c'}],
 vervain:['hb',3,'lob',9,'S:rac',14,{k:'dot',gp:3,cand:1,lc:'#5f8f52'}],
 tulsi:['hb',4,'saw',9,'S:who',15,{opp:1,gp:3,w:2,lc:'#7f5a80',sc:'#7a3a66'}],
 cinquefoil:['cr',5,'dig',11,'ro5',4.6,{lc:'#4f9a4a'}],
 horehound:['hb',4,'crn',9,'S:kin',18,{opp:1,lc:'#b3c6ac'}],
 agrimony:['hb',3,'pin',14,'S:rac',22,{k:'st5',gp:4,r:1.8,lc:'#5a9a4e'}],
 ladysmantle:['ro',4,'shl',16,'cym',5,{nl:6,lc:'#8fbf74',dew:1,rows:2}],
 primrose:['ro',6,'crn',14,'ro5',4.6,{nl:8,lc:'#6fb84f',shrt:1}],
 cowslip:['ro',2,'crn',14,'nodb',2,{nl:7,lc:'#5fa84c',nb:5}],
 heather:['hb',8,'ndl',2,'S:rac',17,{k:'bel',r:1.1,gp:3,den:1,wood:1,fan:1.15,lc:'#5a7f52'}],
 goldenrod:['hb',4,'lan',10,'S:plu',18,{w:6.5,lc:'#5a9445'}],
 meadowsweet:['hb',3,'pin',13,'clou',7,{lc:'#4c8a50',sc:'#a55a50'}],
 hops:['vi',6,'pal',12,'hop',3.6,{sup:'pole',lc:'#5fa84a'}],
 passionflower:['vi',4,'pl3',11,'pas',7.4,{sup:'hoop',ten:1}],
 skullcap:['hb',4,'saw',9,'S:rac',14,{k:'hod',one:1,r:1.4,gp:4,opp:1}],
 selfheal:['cr',5,'ov',9,'S:spk',8,{w:3.4,lc:'#4f9455',tall:1}],
 eyebright:['hb',5,'saw',5,'eyb',4,{opp:1,lat:1}],
 chicory:['hb',3,'lob',12,'ray',5.6,{n:12,w:1.3,e:1.4,lat:2,sq:1}],
 geranium:['hb',4,'pal',12,'umb',5,{n:5,z:2,soft:1,lc:'#7fb068'}],
 strawberry:['cr',5,'tri',13,'F:sbr',3,{fl:'ro5',lc:'#4fa04a',ser:1}],
 raspberry:['bu',4,'tri',12,'F:rsp',3.2,{fl:'st5',n:7,arc:1}],
 blackberry:['bu',4,'dig',12,'F:rsp',3,{fl:'ro5',n:7,arc:1,thorn:1,half:'#c22f4a'}],
 lovage:['hb',3,'fan',14,'umb',8,{n:8,z:1.6,dome:.6,thick:1,lc:'#3f9450'}],
 caraway:['hb',4,'thr',8,'umb',6.4,{n:6,z:1.3,fr:'#7a5230'}],
 anise:['hb',5,'fan',7,'umb',5.6,{n:7,z:1,dome:.6,fr:'#b89a5a',lc:'#7fb85a'}],
 savory:['hb',7,'lin',6,'S:rac',13,{opp:1,gp:5,den:1,lc:'#5f9f58',fan:1.2}],
 carnation:['hb',5,'lin',10,'car',6,{lc:'#8fb8a8',opp:1}],
 sweetpea:['vi',5,'pin',8,'pea',4.4,{sup:'net',mc:['#ee8fc2','#b69cf0','#f7b2a8'],ten:1}],
 snapdragon:['hb',3,'lan',8,'S:snp',22,{}],
 bistort:['ro',4,'rib',16,'S:spk',11,{w:3,nl:6}],
 fumitory:['hb',5,'fea',9,'S:rac',11,{k:'spu',r:1.1,gp:3,lc:'#a3bfb4',lean:1}],
 centaury:['hb',4,'ell',6,'st5',4,{opp:1,clus:3}],
 speedwell:['cr',6,'saw',8,'S:rac',11,{k:'dot',gp:3,tall:1}],
 tansy:['hb',4,'pin',13,'btn',4.4,{lc:'#3f8048'}],
 woodsorrel:['cr',8,'hrt',11,'ro5',4.4,{lc:'#8fd05a',vei:'#d98fc0'}],
 honeysuckle:['vi',6,'ov',9,'hon',5,{sup:'arch',opp:1}],
 beebalm:['hb',4,'saw',10,'bam',7.4,{opp:1}],
 butterflypea:['vi',5,'pin',9,'pea',5.4,{sup:'pole',eye:1}],
 purslane:['cr',7,'spat',8,'ro5',3.6,{lc:'#7ab868',sc:'#c0566a',fat:1}],
 sorrel:['ro',4,'arr',17,'S:rac',18,{k:'dot',gp:2,nl:7,sc:'#a5503f'}],
 angelica:['hb',3,'pin',16,'umb',7.6,{n:7,z:2,dome:.75,thick:1,sc:'#9a5f78',lc:'#5fa850'}],
 lemonthyme:['cr',10,'rnd',4.6,'glo',2.6,{lc:'#b5d450',var:'#f4ee9a',wood:1}],
 clarysage:['hb',3,'crn',17,'S:who',22,{opp:1,gp:5,w:4.4,brac:'#f0b8dc',lc:'#9fb897'}],
 comfrey:['hb',3,'crn',18,'nodb',2,{nb:5,lc:'#5a9450',rough:1}],
 betony:['ro',4,'crn',13,'S:who',13,{gp:4,w:3.4,nl:7,lc:'#4f8f4f',nar:1}],
 blessedthistle:['hb',3,'spi',14,'thi',5.4,{g:'#a8905a',sp:'#c98a4a',lc:'#6fa468'}],
 milkthistle:['hb',2,'spi',19,'thi',7,{sp:'#b8cf9a',marb:1,lc:'#6fb58c'}],
 licorice:['hb',4,'pin',13,'S:rac',12,{k:'pea',r:1.2,gp:3,rt:'ryz',rc:'#c98f3f'}],
 elecampane:['hb',2,'ell',20,'shg',10,{lc:'#86a878',thick:1}],
 blackcurrant:['bu',4,'pal',11,'F:str',2.2,{n:6,fn:5}],
 linden:['tr',4,'cor',7,'lind',4,{form:'dome',n:9}],
 hawthorn:['tr',5,'lob',6,'ro5',3.6,{form:'gnarl',n:9,fruit2:'#d8342e'}],
 artichoke:['hb',2,'spi',20,'art',7,{lc:'#a3b8a4',thick:1}],
 jasmine:['bu',5,'ov',8,'jas',4.6,{n:9}],
 gardenia:['bu',4,'ell',9,'dbl',6.4,{n:5,pn:9,gls:1,lc:'#2f7048'}],
 peony:['hb',4,'dig',13,'peo',9,{lc:'#4c8a4c',sc:'#a0505a'}],
 iris:['gr',8,'swd',34,'iri',8,{sca:2,fanb:1,lc:'#6fa58c'}],
 poppy:['hb',4,'fea',10,'pop',7,{hair:1,pod:1,eye:'#2a1626'}],
 heartsease:['hb',5,'saw',6,'pan',4.8,{up:'#5a2fa0',sd:'#c9a8f0',lat:1}],
 columbine:['hb',4,'fan',11,'col',5.6,{nd:1,lc:'#6fa890'}],
 hollyhock:['hb',2,'pal',14,'S:rac',38,{k:'cup',r:4,gp:7,thick:1,mc:['#e0457f','#f7a0bc'],st1:1}],
 witchhazel:['tr',5,'saw',8,'wit',5,{form:'vase',n:9,bare:1}],
 juniper:['juni',1,'ndl',4,'F:ber',2.2,{lc:'#4f8a86'}],
 bay:['tr',1,'ell',7,'btn2',2,{form:'lolly',n:6,lc:'#3a7a48'}],
 eucalyptus:['tr',3,'coin',7,'puf',4.4,{form:'tall',n:6,lc:'#86b5ac'}],
 teatree:['tr',4,'ndl',5,'S:btl',9,{form:'papery',n:6}],
 turmeric:['hb',4,'rib',19,'con',7,{rt:'tur',stl0:1,lc:'#6ab84c'}],
 galangal:['hb',4,'lan',17,'orl',4.4,{rt:'gal',alt:1,lc:'#3f9450'}],
 cardamom:['hb',5,'lan',20,'F:pod',2,{gfr:1,fl:'orl',lc:'#4a9c50',fc:'#9ccf6a'}],
 lobelia:['hb',4,'saw',7,'S:rac',16,{k:'st5',r:1.6,gp:4,infl:1}],
 rue:['hb',5,'fan',10,'st4',3.4,{lc:'#7fb0a8',br:2}],
 patchouli:['hb',3,'crn',14,'S:spk',9,{opp:1,w:2,lc:'#5f8a4a',fat:1}],
 vetiver:['gr',22,'lin',48,'S:rac',14,{sca:3,k:'dot',gp:2,lc:'#8fae5a',roo:1}],
 schisandra:['vi',5,'ov',10,'F:str',2.3,{sup:'arch',fn:6}],
 goji:['bu',6,'lan',7,'F:dru',2.2,{fl:'st5',n:10,arc:1,weep:1}],
 jujube:['tr',4,'ov',6,'F:dru',2.8,{form:'zig',n:9,half:'#c9b04a'}],
 yomena:['hb',5,'saw',9,'ray',5.4,{n:16,w:.9,e:1.9,br:2}],
 clove:['tr',1,'ell',8,'F:clo',2,{form:'cone',n:8,lc:'#3f8048',tipc:'#e08a7a'}],
 staranise:['tr',1,'ell',8,'F:ani',4.6,{form:'oval',n:7}],
 hydrangeatea:['bu',4,'saw',12,'hyd',7,{n:4}],
 goldenseal:['hb',2,'pal',15,'F:rsp',4,{one1:1,rt:'ryz',rc:'#e8b62c',lc:'#4f9450'}],
 blackcohosh:['hb',3,'pl3',13,'S:btl',24,{low:1,lc:'#3f8a4c'}],
 ginkgo:['tr',3,'gin',9,'',0,{form:'gink',gold:1}],
 rosedamask:['bu',5,'pin',9,'ros',6.4,{n:5,thorn:1}],
 solomonseal:['hb',3,'rib',11,'hbl',2,{arch:1,lc:'#6fae58'}],
 magnolia:['tr',4,'spat',8,'cup',5,{form:'candel',n:7,bare:1}],
 cherry:['tr',4,'saw',6,'ro5',4,{form:'sakura',n:14,pinkc:.62}],
 plumblossom:['tr',4,'ov',5,'ro5',4.2,{form:'bonsai',n:10,bare:1}],
 camellia:['bu',4,'saw',10,'nod',5.4,{n:5,lc:'#3f8a48',tipl:'#b8e060'}],
 cinnamon:['tr',2,'rib',11,'btn2',2,{form:'bark',n:4,lc:'#3f8a4c',young:'#e0704f'}],
 ashwagandha:['hb',3,'ov',13,'F:lan',2.2,{opp:1,lat:1,lc:'#93ac86',ber:1}],
 astragalus:['hb',4,'pin',15,'S:rac',10,{k:'pea',r:1.4,gp:4,rt:'ryz',rc:'#ecd590',lc:'#7fb45a'}],
 codonopsis:['vi',5,'cor',7,'bel',3.8,{sup:'net',spt:'#8a5a86',h:6}],
 polygala:['hb',7,'lin',6,'S:rac',13,{k:'hod',r:1,gp:4,fan:1.15,one:1}],
 osmanthus:['tr',3,'saw',8,'cl4',3,{form:'dome2',n:11,lc:'#3a7a4a'}],
 sandalwood:['tr',3,'ell',6,'cl4',3,{form:'cut',n:6}],
 myrtle:['bu',5,'lan',6,'puf5',5,{n:7,dn:1}],
 orchidbletilla:['gr',5,'pleat',28,'orc',6,{sca:2,nfl:3}],
 gentian:['hb',2,'rib',15,'S:who',24,{opp:1,gp:7,w:5,brac:'#86b89a',thick:1,lc:'#6fa890',starw:1}],
 rhodiola:['hb',7,'ov',4,'cym',4.6,{alt:1,den:1,rows:2,fan:1.1,lc:'#93c4b4',fat:1}],
 houseleek:['sem',1,'',0,'st8',4.6,{lc:'#8fb878'}],
 hyacinth:['gr',6,'swd',17,'S:hya',18,{sca:1,thick:1,lc:'#58a854',rt:'bul',rc:'#a55f8a'}],
 tulip:['gr',5,'tlf',22,'cup',6.4,{sca:3,tip:'#ffc24a',lc:'#7fb8a0'}],
 lilywhite:['hb',2,'lan',10,'lil',8,{alt:1,nfl:2,str:'#a5603a',rt:'bul',rc:'#fbf3e0'}],
 foxglove:['ro',1,'crn',17,'S:fox',34,{nl:7,thick:1}],
 lilyvalley:['gr',4,'tlf',24,'hbl',2.2,{sca:2,arch:1,lc:'#4f9c58',wide:1}],
 delphinium:['hb',2,'pl7',13,'S:rac',32,{k:'st5',r:2.6,gp:4,thick:1,two:1}],
 fig:['tr',3,'pal',12,'F:fig',3.6,{form:'open',n:6}],
 pomegranate:['tr',3,'lan',6,'F:pom',4.4,{form:'round3',n:5,cut:1,fl2:'#ff5a2c'}],
 saffron:['gr',10,'lin',20,'cro',5.4,{sca:3,shrt:1,lc:'#4f9455'}],
 ginseng:['hb',3,'dig',15,'umbf',5,{one1:1,rt:'pan',c:'#e22e2e'}],
 lotus:['aq',2,'pad',18,'lot',9,{tip:'#e8608f',op:1,pod:1}],
 frankincense:['tr',3,'pin',9,'S:rac',8,{form:'desert',n:5,k:'st5',r:1.4,gp:3,res:'#ffd86a'}],
 myrrh:['tr',5,'tri',5,'F:ber',1.8,{form:'thorny',n:6,res:'#c2562a'}],
 vanilla:['vi',5,'ell',11,'orc',6,{sup:'pole',pods:'#5a3420',fat:1,lc:'#62a84c'}],
 bluelotus:['aq',2,'padn',15,'lot',8.4,{op:1,w:.2,n:[-1.3,1.3,-1,1,-.7,.7,-.35,.35,0]}],
 panaxvn:['hb',2,'dig',13,'umbf',5.4,{fan:.8,one1:1,rt:'pan',rc:'#b58a4a',dotb:1,lc:'#3a7a4c',nod2:1}],
 notoginseng:['hb',3,'dig',13,'umbf',6,{one1:1,rt:'not',mixb:1,lc:'#5a9c50'}],
 reishi:['mush',1,'',0,'',0,{}],
 mandrake:['ro',5,'crn',20,'bln',4.4,{nl:9,shrt:1,rt:'man',fruit:'#f2a83c',lc:'#4f8a4a'}],
 belladonna:['hb',3,'ov',14,'F:lan2',3,{lat:1,lc:'#3f7a48',bell:'#8a5a7c'}],
 aconite:['hb',3,'pl7',12,'S:rac',24,{k:'hod',r:2.1,gp:5}],
 hellebore:['ro',3,'dig',16,'nod',6.6,{nl:6,lc:'#3a7050',shrt:1,fr:1}],
 edelweiss:['hb',4,'lin',8,'ede',7,{soft:1,lc:'#bccbb8'}],
 cordyceps:['cordy',1,'',0,'',0,{}],
 moonflower:['vi',4,'cor',13,'trm',8.4,{sup:'hoop',th:'#e6f2c0',glow:1,bs:'#dfeaff'}],
 agarwood:['tr',3,'ell',7,'btn2',2,{form:'resin',n:5,res:'#4a2416'}],
 epiphyllum:['epi',1,'',0,'lot',9.4,{n:[-1.5,1.5,-1.15,1.15,-.8,.8,-.4,.4,0],w:.2,op:1}],
 himalayanpoppy:['ro',3,'lob',15,'pop',8,{nl:7,hair:1,eye:'#fff2b0',soft:1,st2:1}],
 snowlotus:['snow',1,'',0,'',0,{}],
 ghostorchid:['ghost',1,'',0,'orc',7.4,{tail:1}],
 dragonblood:['drag',1,'',0,'F:bun',1.7,{}],
 whitesage:['hb',4,'ell',14,'S:rac',22,{gp:4,opp:1,lc:'#dbe5dc',low:1}],
 jadevine:['vi',3,'tri',12,'S:jad',22,{sup:'beam'}],
 yewtree:['tr',1,'yew',6,'F:yew',2.2,{form:'conif',n:10,lc:'#2f6644'}],
 mistletoe:['mist',1,'spat',8,'F:ber',1.9,{lc:'#a9c24a'}],
 crinum:['gr',10,'swd',36,'lil',8,{sca:1,nfl:4,thick:1,wide:1,str:'#e0608c',lc:'#5fae58'}],
 paeoniatree:['bu',4,'dig',12,'peo',8.6,{n:3,bigf:1,lc:'#5a8a58'}],
 rauram:['cr',7,'lan',9,'S:rac',7,{k:'dot',gp:3,tall:1,mark:'#8a3448',sc:'#c0565a',lc:'#5a9c50'}],
 culantro:['ro',3,'lsaw',17,'thc',3,{nl:8,lc:'#62b04a'}],
 falsedaisy:['cr',6,'lan',8,'ray',3.8,{n:14,w:.6,e:2.1,tall:1,sc:'#8a5a50',lc:'#5a9048'}],
 stevia:['hb',5,'spat',8,'cym',4,{opp:1,lc:'#6fc04c',den:1,rows:1}],
 chili:['hb',3,'ov',9,'F:chi',2,{lat:2,br:2,fl:'st5',lc:'#4a9c48',upc:1}],
 forgetmenot:['hb',6,'spat',7,'fmn',3.4,{lc:'#6fae62'}],
 polyscias:['bu',4,'fea',12,'umb',4,{n:3,wood:1,lc:'#4f9c50',fpin:1}],
 belamcanda:['gr',7,'swd',28,'lil',6,{sca:2,fanb:1,spot:'#b02a1a',nfl:2,lc:'#6fa884'}],
 betel:['vi',7,'cor',13,'',0,{sup:'pole',gls:1,lc:'#4fa045',den2:1}],
 woodruff:['cr',7,'whl',10,'st4',2.8,{tall:1,lc:'#5fa854',clus:3}],
 periwinkle:['vi',6,'ell',8,'pin5',5,{sup:'low',opp:1,lc:'#3a804c'}],
 pennyroyal:['cr',7,'ell',5,'S:kin',14,{tall:1,opp:1,lc:'#6fa870'}],
 platycodon:['hb',4,'ov',8,'bln',6.8,{alt:1,balb:1,lc:'#6fa888'}],
 skullcapbaikal:['hb',5,'lin',7,'S:rac',12,{k:'hod',one:1,r:1.9,gp:4,opp:1,rt:'ryz',rc:'#e6b83a'}],
 danggui:['hb',3,'pin',15,'umb',7.4,{n:7,z:1.6,dome:.2,rt:'pan',rc:'#b98a54',sc:'#8a5a7c',lc:'#4c9452'}],
 willow:['tr',2,'lan',5,'S:cat',7,{form:'weep',n:0}],
 rowan:['tr',3,'pin',11,'F:bun',2,{form:'ascend',n:6,fn:6}],
 datura:['hb',2,'ov',17,'trs',5.4,{up:1,lat:1,spn:1,sc:'#5a3a66',lc:'#4a8050'}],
 henbane:['hb',3,'lob',16,'trm',5.6,{lat:2,one:1,th:'#5c2048',vn:1,lc:'#96a884',b:'#8a4a78'}],
 coptis:['ro',3,'pl3',12,'st6',3.8,{nl:7,rt:'ryz',rc:'#d8a024',lc:'#4a9650',shrt:1}],
 coffee:['bu',3,'ell',13,'F:cof',2.2,{n:6,gls:1,lc:'#2f7a44',tier:1}]
};
/* ---- hoa và lá đặc thù của vài loài ---- */
Object.assign(LF,{
 tlf(g,x,y,a,s,c){blade(g,x,y,a,s,s*.16,c,{f:'ell',b:.12,rb:1});},
 pleat(g,x,y,a,s,c){blade(g,x,y,a,s,s*.12,c,{b:.2,rb:1});},
 coin(g,x,y,a,s,c){for(const [k,q] of [[.35,1],[.35,-1],[.8,1],[.8,-1]]){const X=x+Math.cos(a)*s*k-Math.sin(a)*q*s*.24,Y=y+Math.sin(a)*s*k+Math.cos(a)*q*s*.24;disc(g,X,Y,s*.2+.8,sh(c,-.45));disc(g,X,Y,s*.2,c);g.px(X-1,Y-1,sh(c,.5));}ln(g,x,y,x+Math.cos(a)*s,y+Math.sin(a)*s,'#b06a58');},
 yew(g,x,y,a,s,c){const ca=Math.cos(a),sa=Math.sin(a);ln(g,x,y,x+ca*s,y+sa*s,sh(c,-.35));for(let k=1;k<s;k+=2)for(const q of [-1.2,1.2])ln(g,x+ca*k,y+sa*k,x+ca*k+Math.cos(a+q)*2.4,y+sa*k+Math.sin(a+q)*2.4,q<0?sh(c,.25):c);},
 lsaw(g,x,y,a,s,c){blade(g,x,y,a,s,s*.17,c,{f:'spat',b:.1,s:8});}
});
Object.assign(HD,{
 con(g,x,y,r,a,b){for(let j=0;j<r*1.7;j+=2){const w=r*.55*Math.sin(PI*(.25+j/(r*1.7)*.7));R(g,x-w-1,y-r+j,w*2+3,3,sh(a,-.5));R(g,x-w,y-r+j,w*2+1,2,j%4?a:sh(a,.25));R(g,x-w+(j%4?2:0),y-r+j,2,1,sh(b,.35));}HD.orl(g,x+r*.55,y-r*.4,3,'#fff3c4',b,{});},
 orl(g,x,y,r,a,b){blade(g,x,y,UP,r,r*.3,a,{p:1,v:false});for(const q of [2.7,.44])blade(g,x,y,q,r,r*.28,a,{p:1,v:false});disc(g,x,y+r*.45,r*.4+.7,sh(b,-.35));disc(g,x,y+r*.45,r*.4,'#fffaf0');g.px(x,y+r*.4,b);g.px(x,y+r*.7,b);},
 btn2(g,x,y,r,a,b){for(const [i,j] of [[-2,0],[1,-1],[0,2],[3,1]]){R(g,x+i-1,y+j-1,4,4,sh(a,-.45));R(g,x+i,y+j,2,2,a);g.px(x+i,y+j,sh(a,.5));}},
 cl4(g,x,y,r,a,b){for(const [i,j] of [[-2,-1],[2,-1],[0,2]]){R(g,x+i-1,y+j-2,3,5,sh(a,-.42));R(g,x+i-2,y+j-1,5,3,sh(a,-.42));R(g,x+i-1,y+j,3,1,a);R(g,x+i,y+j-1,1,3,a);g.px(x+i,y+j,b);}},
 lind(g,x,y,r,a,b){blade(g,x-1,y-4,PI/2+.5,9,1.6,'#d3e58a',{v:false,f:'lin'});ln(g,x-1,y,x+2,y+4,'#8fa84a');for(const [i,j] of [[0,4],[3,3],[2,6]]){R(g,x+i-1,y+j-1,4,4,sh(a,-.42));R(g,x+i,y+j,2,2,a);g.px(x+i+1,y+j,b);}},
 hbl(g,x,y,r,a,b,o){for(let k=0;k<4;k++){const X=x+(o.d||1)*k*4.2,Y=y+k*k*.75;HD.bel(g,X,Y+2,r*(1.1-k*.12),a,b,{lip:b});}},
 nodb(g,x,y,r,a,b,o){const n=o.nb||5;for(let k=0;k<n;k++){const q=k-(n-1)/2;ln(g,x,y-2,x+q*2.8,y+Math.abs(q)*.8,'#8fae5a');}for(const k of [0,n-1,1,n-2,2].slice(0,n)){const q=k-(n-1)/2;HD.bel(g,x+q*2.9,y+Math.abs(q)*1.1,r*.8,a,b,{h:r*2.2,lip:b});}},
 clou(g,x,y,r,a,b){for(const [i,j,q] of [[-r*.7,2,3],[r*.7,1,3],[-r*.25,-2,3.4],[r*.4,-4,2.6],[0,3,2.6]]){disc(g,x+i,y+j,q+.8,sh(a,-.4));disc(g,x+i,y+j,q,b);for(let k=0;k<6;k++)R(g,x+i+Math.cos(k*2.4)*q*.6-1,y+j+Math.sin(k*2.4)*q*.6-1,2,1,'#fffdf2');}},
 eyb(g,x,y,r,a,b){for(const [i,j] of [[-r*.45,-r*.35],[r*.45,-r*.35],[-r*.55,r*.4],[0,r*.6],[r*.55,r*.4]]){disc(g,x+i,y+j,r*.4+.7,sh(b,-.3));disc(g,x+i,y+j,r*.4,a);}ln(g,x-1,y+1,x-2,y+r*.6,b);ln(g,x+1,y+1,x+2,y+r*.6,b);R(g,x,y,1,2,'#f6c832');},
 mal(g,x,y,r,a,b,o){HD.ro5(g,x,y,r,a,'#f6d6ee',o);for(let k=0;k<5;k++){const t=UP+k*1.257;ln(g,x+Math.cos(t)*1.6,y+Math.sin(t)*1.6,x+Math.cos(t)*r*.8,y+Math.sin(t)*r*.76,b);}},
 bam2(g,x,y,r,a,b){for(let k=0;k<9;k++){const t=k*.698;blade(g,x+Math.cos(t)*1.4,y+Math.sin(t)*1.2,t,r*.85,1.4,k>4?sh(a,.12):a,{f:'wed',v:false,p:1});}disc(g,x,y,r*.3,sh(a,-.45));for(const q of [-1,0,1])g.px(x+q,y-1,'#b78ae8');},
 car(g,x,y,r,a,b){blade(g,x,y+r*1.1,UP,r*.9,1.5,'#8fb8a8',{v:false});for(const [q,k] of [[1,-.22],[.72,0],[.42,.2]]){const n=9;for(let i=0;i<n;i++){const t=PI+i/(n-1)*PI;blade(g,x,y+r*.3,t,r*q*1.1,1.5,sh(a,k),{f:'wed',v:false,p:1,hi:b});}}},
 hon(g,x,y,r,a,b){for(const [d,c] of [[-1,a],[1,b]]){ln(g,x,y+2,x+d*3,y-2,sh(c,-.35),2);ln(g,x,y+2,x+d*3,y-2,c);blade(g,x+d*3,y-2,d<0?-2.4:-.7,r*.9,1.4,c,{v:false,p:1});blade(g,x+d*3,y-2,d<0?2.7:.4,r*.8,.9,c,{v:false,p:1});for(const q of [0,1])ln(g,x+d*3,y-2,x+d*(5+q*2),y-5+q*3,'#f2dc8a');}},
 peo(g,x,y,r,a,b){for(let k=0;k<7;k++){const t=UP+k*.898;disc(g,x+Math.cos(t)*r*.55,y+Math.sin(t)*r*.48,r*.42+.8,sh(a,-.42));disc(g,x+Math.cos(t)*r*.55,y+Math.sin(t)*r*.48,r*.42,k<2||k>5?sh(a,.2):a);}for(let k=0;k<5;k++){const t=UP+.6+k*1.257;disc(g,x+Math.cos(t)*r*.25,y+Math.sin(t)*r*.22,r*.3+.6,sh(a,-.28));disc(g,x+Math.cos(t)*r*.25,y+Math.sin(t)*r*.22,r*.3,sh(a,.22));}disc(g,x,y,r*.2,b);g.px(x-1,y-1,'#fff3b0');},
 shg(g,x,y,r,a,b){petals(g,x,y,22,r,.6,a,{f:'lin',in:r*.3,e:0});petals(g,x,y,15,r*.9,.5,sh(a,.3),{f:'lin',in:r*.3,e:0,t:.2});eye(g,x,y,r*.36,b);},
 art(g,x,y,r,a,b){for(let k=-3;k<=3;k++)blade(g,x+k*.6,y-r*.4,UP+k*.26,r*.8,.8,k%2?a:sh(a,.3),{f:'lin',e:0,v:false});for(let j=2;j>=0;j--)for(let k=-j-1;k<=j+1;k++)blade(g,x+k*r*.26,y+r*(1-j*.35),UP+k*.22,r*.8,r*.3,sh(b,j===1?.12:-.04*j),{f:'ov',v:false});},
 jas(g,x,y,r,a,b){petals(g,x,y,7,r,r*.28,a,{f:'ell',ky:.95});g.px(x,y,b);ln(g,x+r*.7,y+2,x+r+1,y+4,'#d98fa8',1);disc(g,x+r+1,y+4,1,'#ffe3ea');},
 umbf(g,x,y,r,a,b,o){for(let k=0;k<9;k++){const t=k*.698;ln(g,x,y,x+Math.cos(t)*r*.7,y+Math.sin(t)*r*.7,'#8fb060');}for(let k=0;k<9;k++){const t=k*2.4,q=k<6?1:.35,X=x+Math.cos(k*1.047)*r*(k<6?.85:.3),Y=y+Math.sin(k*1.047)*r*(k<6?.8:.3);FR.ber(g,X,Y,1.5,o.mixb&&k%2?b:a);if(o.dotb)R(g,X,Y-1,1,1,b);}},
 puf5(g,x,y,r,a,b){petals(g,x,y,5,r,r*.38,a,{f:'wed'});for(let k=0;k<10;k++){const t=k*.628;g.px(x+Math.cos(t)*r*.62,y+Math.sin(t)*r*.56,b);g.px(x+Math.cos(t)*r*.35,y+Math.sin(t)*r*.3,'#fffbe0');}},
 lilt(g,x,y,r,a,b,o){const d=o.d||1;for(let j=0;j<r;j++){const w=.8+j*.16;R(g,x+d*j-1,y-w-1,1,w*2+3,'#a5705a');R(g,x+d*j,y-w,1,w*2+1,j%3?a:sh(a,-.12));R(g,x+d*j,y+w*.4,1,1,'#c99a8a');}const X=x+d*r;for(const t of [-1.9,1.9,-1.1,1.1,-.3,.3])blade(g,X,y,d>0?t:PI-t,r*.72,r*.19,a,{v:false,p:1});for(const q of [-1,1])R(g,X+d*3,y+q*2,2,1,b);},
 fmn(g,x,y,r,a,b){for(const [i,j,c] of [[-r,1,a],[r*.9,2,'#f7a8cc'],[0,-r*.7,a],[1,r*.9,sh(a,.2)]]){HD.st5(g,x+i,y+j,2.3,c,'#fff2a0',{e2:1});g.px(x+i,y+j,'#f6c832');}},
 thc(g,x,y,r,a,b){for(const [i,j] of [[-4,2],[4,2],[0,-2]]){for(const t of [UP,2.8,.35,2.2,.95])ln(g,x+i,y+j+1,x+i+Math.cos(t)*4,y+j+1+Math.sin(t)*3,b);blade(g,x+i,y+j+2,UP,5,1.5,a,{v:false,f:'wide'});}},
 pin5(g,x,y,r,a,b){petals(g,x,y,5,r,r*.34,a,{f:'wed',ky:.95,t:UP+.35});for(let k=0;k<5;k++){const t=UP+k*1.257;g.px(x+Math.cos(t)*1.3,y+Math.sin(t)*1.3,b);}g.px(x,y,'#f6d14a');}
});
SP.snp=(g,L,X,Y,a,b)=>{for(let j=0;j<L;j+=4){const k=Math.min(1,.35+j/L),x=X(j);for(const d of (j/4&1)?[1,-1]:[-1,1]){const r=1.2+k*1.5;disc(g,x+d*(r+.4),Y+j,r+.7,sh(a,-.42));disc(g,x+d*(r+.4),Y+j,r,d<0?sh(a,.15):a);if(k>.55){R(g,x+d*(r+.4)-1,Y+j+1,3,1,b);g.px(x+d*(r+.4),Y+j,sh(a,-.4));}}}};
SP.hya=(g,L,X,Y,a,b)=>{for(let j=0;j<L;j+=4){const k=Math.sin(PI*(.22+j/L*.62));for(const q of [-1,1,0])HD.st6(g,X(j)+q*4.4*k,Y+j+(q?1:-1),2.7,q<0?sh(a,.16):q?sh(a,-.08):a,b,{});}};
/* ---- vẽ hoa theo mã ---- */
const specOf=p=>FLORA[p.id]||['hb',4,'ov',9,'st5',4,{}];
const lcOf=(p,o)=>o.lc||LEAF[p.lc]||LEAF.g;
function flower(g,p,sp,x,y,o={}){
  const [,,, ,code,r0,s0]=sp;if(!code)return;const s={...s0,...o},lc=lcOf(p,s0),sc=s0.sc||sh(lc,-.18),r=o.r||r0,bud=o.bud;let a=o.a||s.bs&&p.c1||p.c1,b=s0.b||p.c2;if(s0.mc)a=s0.mc[(o.i||0)%s0.mc.length];
  if(code[1]===':'&&code[0]==='S'){let L=Math.round((o.L||r0)*(bud?.6:1));if(bud){a=mix(a,lc,.5);b=mix(b,lc,.4);}if(L<2)return;const s2={...s0};if(o.k){if(s2.r)s2.r=Math.min(s2.r,o.k*1.3);if(s2.w)s2.w=Math.min(s2.w,o.k*1.7);}SP[code.slice(2)](g,L,o.X||(()=>x),y,a,b,s2,sc);if(s0.brac)for(const q of [-.6,0,.6])blade(g,x,y+1,UP+q,5,1.3,s0.brac,{v:false});return;}
  if(code[0]==='F'&&code[1]===':'){const k=code.slice(2);if(bud){(HD[s0.fl]||HD.st5)(g,x,y,2.8,k==='chi'||k==='yew'||k==='ani'?'#ffffff':mix(p.c2,'#ffffff',.25),'#f6c832',{});return;}
    const c=o.i%4===3&&s0.half?s0.half:s0.fc||a;if(k==='cof'){for(const [i,j,z] of [[-2.4,0,c],[2.2,.4,c],[0,-2,'#7fae3a'],[0,2.4,c]])FR.ber(g,x+i,y+j,r*.8,z);return;}
    if(k==='lan2'){for(const q of [2.7,.4,1.57,-.6,-2.5])blade(g,x,y,q,r*1.7,.9,lc,{v:false});FR.ber(g,x,y,r,a);R(g,x-1,y-2,1,1,'#fff');return;}
    FR[k](g,x,y,r,k==='lan'?mix(a,'#ffb04a',.2):c,{...s0,n:s0.fn,d:o.d},b);return;}
  if(bud){const c=s0.cal||mix(a,lc,.35);if(code==='umb'||code==='cym'||code==='umbf'){HD.umb(g,x,y,Math.min(5,r*.7),a,b,{n:5},true,sc);return;}disc(g,x,y,Math.min(2.6,r*.38)+.6,sh(c,-.42));disc(g,x,y,Math.min(2.6,r*.38),c);R(g,x-1,y-1,1,1,sh(a,.4));R(g,x-1,y+2,3,1,lc);return;}
  if(s.nd||s.up===undefined&&s.nod){}
  if(code==='pop'&&s0.cal){HD.pop(g,x,y,r,a,b,{eye:s0.cal});FR.gar(g,x-r*1.1,y+r,2.2,s0.cal,{},b);return;}
  (HD[code]||HD.st5)(g,x,y,r,a,b,s,false,sc);if(s0.k&&code==='st5')disc(g,x,y,1.2,s0.k);
}
/* đầu hoa hoặc quả nhỏ dùng cho thành phẩm, r khoảng 3-7 */
const MATS={cinnamon:'quill',sandalwood:'wood',agarwood:'wood',frankincense:'res',myrrh:'res',dragonblood:'res',willow:'bark',vanilla:'pod',turmeric:'slice',ginger:'slice',galangal:'slice',licorice:'stick',vetiver:'roots'};
function material(g,p,x,y,r){const m=MATS[p.id],c={cinnamon:'#b5672c',sandalwood:'#d9a878',agarwood:'#6a4028',frankincense:'#ffdc84',myrrh:'#b5532a',dragonblood:'#b3202a',willow:'#a8a48a',vanilla:'#5a3420',turmeric:'#f2a01e',ginger:'#f0d68f',galangal:'#e8b8a0',licorice:'#d9a44a',vetiver:'#a87f4a'}[p.id];
  if(m==='quill')for(const q of [-1,1]){blade(g,x+q*r*.45,y+r,UP+q*.2,r*2.1,r*.36,c,{f:'wide',v:false});disc(g,x+q*r*.8,y-r*.9,r*.28,'#6a3216');}
  else if(m==='wood'||m==='bark'||m==='stick')for(const [q,t] of [[-.5,-1.2],[.3,-1.9],[.1,-1.55]])blade(g,x+q*r,y+r,t,r*2,r*(m==='stick'?.24:.34),q>.2?sh(c,-.15):c,{f:'lin',v:m==='bark',e:1});
  else if(m==='res')for(const [i,j,z] of [[-.5,.4,.55],[.6,.3,.5],[0,-.5,.6]]){disc(g,x+i*r,y+j*r,r*z+.7,sh(c,-.5));disc(g,x+i*r,y+j*r,r*z,c);R(g,x+i*r-1,y+j*r-r*z*.5,2,1,sh(c,.75));}
  else if(m==='pod')for(const q of [-.35,0,.35])blade(g,x+q*r,y-r,PI/2-q*.6,r*2.2,.9,c,{f:'lin',v:false});
  else if(m==='roots')for(let k=-3;k<=3;k++)ln(g,x,y-r,x+k*r*.3+(k%2),y+r,k%2?c:sh(c,-.3));
  else for(const [i,j] of [[-.45,.2],[.5,-.1]]){disc(g,x+i*r,y+j*r,r*.62+.7,sh(c,-.5));disc(g,x+i*r,y+j*r,r*.62,c);disc(g,x+i*r,y+j*r,r*.32,sh(c,.35));}
}
function bloomAt(g,p,x,y,r,i=0){const sp=specOf(p),lc=lcOf(p,sp[6]),code=sp[4];
  if(MATS[p.id])return material(g,p,x,y,r*.85);
  if(p.id==='reishi')return cap(g,x,y,r,p);if(p.id==='cordyceps'){for(let k=-2;k<=2;k++){ln(g,x+k,y+r,x+k*r*.35,y-r*.5,k%2?p.c1:sh(p.c1,-.2),2);disc(g,x+k*r*.35,y-r*.7,1.2,p.c2);}return;}
  if(p.id==='snowlotus')return HD.lot(g,x,y,r,p.c1,p.c2,{op:1});
  if(p.id==='clove')return FR.clo(g,x,y,2,p.c1,{},p.c2);
  if(!code||code==='S:cat'&&p.id!=='plantain'){const l=sp[2]||'ov';for(const q of [UP-.9,UP+.9,UP])leafAt(g,l==='swd'||l==='lin'?'swd':l==='lan'?'lan':l,x,y+r*.9,q,r*1.9,p.id==='ginkgo'?p.c1:lc);return;}
  if(code[0]==='S'&&code[1]===':'){for(const q of [-1,1])leafAt(g,sp[2]==='ndl'?'lin':sp[2],x,y+r*1.1,UP+q*1.15,r*1.25,lc);return flower(g,p,sp,x,y-r*1.2,{L:r*2.2,k:r*.36,i});}
  if(code[0]==='F'&&code[1]===':'){const q=Math.min(r*.52,sp[5]*1.15);leafAt(g,sp[2]==='ndl'?'yew':sp[2],x+1,y-r*.3,UP+.9,r*1.2,lc);return flower(g,p,sp,x,y-(code==='F:str'?r*.7:0),{r:q,i});}
  const w={umb:.85,cym:.9,trs:.45,hbl:.3,nodb:.36,btn:.62,cl4:1,hon:.8,lilt:.7,thi:.85,art:.8,cup:.72,cro:.62,bel:.62,hop:.72,con:.9}[code]||1;
  flower(g,p,sp,code==='hbl'?x-r*.9:code==='lilt'?x-r*.6:x,code==='trs'?y-r*.6:code==='hop'||code==='bel'||code==='nodb'?y-r*.7:code==='lot'?y+1:y,{r:Math.max(1.5,r*w),i,nb:3,n:code==='ray'?Math.min(sp[6].n||12,10):undefined===sp[6].n?undefined:sp[6].n,up:sp[6].up});}
function cap(g,x,y,r,p){const a=p.c1,b=p.c2;for(let j=-r;j<=r*.25;j++){const w=r*1.25*Math.sqrt(Math.max(0,1-(j/r)**2));R(g,x-w-1,y+j,w*2+3,1,sh(a,-.55));R(g,x-w,y+j,w*2+1,1,j<-r*.55?sh(a,.3):j%3===0?sh(a,-.22):a);}R(g,x-r*1.2,y+r*.25,r*2.4+1,1,b);R(g,x-r*1.1,y+r*.25+1,r*2.2+1,1,sh(b,.5));R(g,x-r*.6,y-r*.7,r*.6,1,sh(a,.7));}
/* một nhánh: thân, vài lá đúng kiểu, hoa ở ngọn */
function sprig(g,p,x,y,len,a,o={}){const sp=specOf(p),lc=lcOf(p,sp[6]),ca=Math.cos(a),sa=Math.sin(a),X=x+ca*len,Y=y+sa*len;ln(g,x,y,X,Y,sp[6].sc||sh(lc,-.22));
  if(sp[2]&&LF[sp[2]]&&!o.bare){const s=Math.min(o.s||8,Math.max(4,sp[3]*.62));for(let k=0;k<(o.n||3);k++){const t=.3+k*.2;leafAt(g,sp[2],x+ca*len*t,y+sa*len*t,a+(k%2?.85:-.85),s*(1.1-k*.12),lc);}}
  bloomAt(g,p,X,Y,o.r||4,o.i||0);}
/* ---- dựng cây ---- */
function far(rnd,ar,n){const out=[];for(let i=0;i<n;i++){let best=null,bd=-1;for(let k=0;k<16;k++){const c=ar[rnd()*ar.length|0],t=rnd()*6.283,q=Math.sqrt(rnd())*.82,x=c[0]+Math.cos(t)*c[2]*q,y=c[1]+Math.sin(t)*c[2]*q;let d=99;for(const [a,b] of out)d=Math.min(d,Math.hypot(a-x,b-y));if(d>bd){bd=d;best=[x,y];}}out.push(best);}return out.sort((a,b)=>a[1]-b[1]);}
const TREES={dome:[[-11,28,8],[11,28,8],[0,31,9],[-6,40,8],[7,40,8],[0,46,6]],gnarl:[[-13,25,6],[11,30,8],[-4,37,8],[7,44,6]],lolly:[[0,40,13]],tall:[[-8,28,5],[8,34,6],[-5,41,6],[3,48,5]],papery:[[-11,29,5],[11,34,5],[-8,42,6],[7,44,6],[0,49,4]],cone:[[0,17,12],[0,26,10],[0,34,8],[0,42,6],[0,48,4]],oval:[[0,22,9],[0,31,11],[0,41,9],[0,48,5]],gink:[[-11,25,7],[11,29,7],[0,34,9],[-5,44,6],[4,49,5]],sakura:[[-16,29,7],[16,32,7],[0,32,8],[-8,40,8],[9,42,8],[0,47,6]],bark:[[-9,38,7],[9,41,7],[0,48,6]],dome2:[[-10,31,9],[10,31,9],[0,27,9],[0,41,10]],cut:[[-9,36,7],[9,38,7],[0,46,7]],round3:[[-12,27,7],[12,28,7],[0,41,10]],ascend:[[11,23,5],[-10,29,6],[8,36,6],[-5,43,6],[3,50,4]],resin:[[-10,35,6],[10,31,6],[0,44,8]],conif:[[0,12,9],[0,21,9],[0,30,8],[0,38,7],[0,45,5],[0,50,3]]};
const BARE={vase:[[-18,34],[-11,45],[-3,50],[7,47],[16,38],[20,24]],candel:[[-17,36],[-10,47],[0,51],[10,46],[17,34],[-19,22]],bonsai:[[-19,20],[-12,36],[2,46],[15,38],[20,24],[-4,28]],zig:[[-16,30],[-10,44],[1,50],[12,42],[17,28]],open:[[-15,28],[-7,43],[6,48],[16,36],[14,20]],desert:[[-16,34],[-6,46],[7,48],[17,36]],thorny:[[-18,28],[-9,40],[3,44],[14,36],[19,22]]};
const plantCache2=new Map(),SW=58,SH=68;
function plantBuf(p,stage){
  const g=new Buf(SW,SH),sp=specOf(p),[hab,N,lt,ls0,code,fr,o]=sp,rnd=rng(p.i*977+13),bx=29,by=SH-2,lc=lcOf(p,o),st=o.sc||(o.wood?'#8a6244':sh(lc,-.2)),k=[.2,.55,.85,1][stage],H=Math.max(7,p.h*k),lk=[.5,.72,.93,1][stage],ls=ls0*lk,bloom=stage===3,bud=stage===2;
  if(stage===0){ // mầm khác nhau theo kiểu lá
    if(['mush','cordy'].includes(hab)){for(const q of [-5,0,6]){disc(g,bx+q,by-2,1.6,sh(p.c1,.3));}return g;}
    if(hab==='gr'||lt==='swd')for(const q of [-.35,0,.4])blade(g,bx,by,UP+q,8-Math.abs(q)*4,1,lc,{f:'lin',v:false});
    else{ln(g,bx,by,bx,by-5,st);const r=lt==='rnd'||lt==='kid'||lt==='cor'?1.9:lt==='ndl'||lt==='thr'||lt==='fea'?.9:1.4;for(const q of [-1,1])blade(g,bx,by-5,UP+q*1.05,5+(p.i%3),r,lc,{v:false});if(p.i%2)blade(g,bx,by-5,UP,4,1,sh(lc,.2),{v:false});}
    return g;}
  const fl=(x,y,q={})=>flower(g,p,sp,x,y,{bud,...q});
  const woody=(x0,y0,x1,y1,w,c='#8a6248')=>{const n=Math.max(4,Math.abs(y1-y0));for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t*t*.6+(x1-x0)*t*.4,W=Math.max(1,w*(1-t*.6)),y=y0+(y1-y0)*t;R(g,x-W/2-1,y,W+2,1,sh(c,-.5));}for(let i=0;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t*t*.6+(x1-x0)*t*.4,W=Math.max(1,w*(1-t*.6)),y=y0+(y1-y0)*t;R(g,x-W/2,y,W,1,c);if(W>1.5)R(g,x-W/2,y,1,1,sh(c,.35));}};
  const rt=()=>{if(o.rt&&stage>1)RT[o.rt](g,bx,by,p.c1,p.c2,o);};
  const marks=(x,y,a,s)=>{const X=x+Math.cos(a)*s*.55,Y=y+Math.sin(a)*s*.55;if(o.marb){for(const q of [-1,1]){ln(g,X,Y,X+Math.cos(a+q)*4,Y+Math.sin(a+q)*4,'#f6fbf4');}g.px(X,Y,'#f6fbf4');}if(o.var)g.px(X,Y,o.var);if(o.mark)R(g,X-1,Y-1,2,1,o.mark);if(o.gls)R(g,X-1,Y-2,2,1,'#eafbe6');if(o.dew){R(g,X,Y,2,2,'#dff4ff');g.px(X,Y,'#ffffff');}if(o.mk)g.px(X,Y,'#e6f5c8');};
  if(hab==='hb'){
    const isS=code[1]===':'&&code[0]==='S',rad=isS?1:fr,n=stage===1?Math.min(3,N):o.den?N:Math.min(N,isS?5:Math.max(2,Math.floor(46/(rad*1.7))+1)),fan=Math.min(24-(isS?3:rad),(o.fan||1)*(n>3?17:n===3?15:11)),S=[];for(let i=0;i<n;i++){const q=n>1?i/(n-1)*2-1:o.sun?0:0;S.push([i,q]);}S.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
    const tips=[];
    for(const [i,q] of S){const h=Math.min(SH-4-rad,H*(1-Math.abs(q)*(n>5?.16:.2))-(o.nod2&&i?6:0)-(n>2&&!o.den&&!o.one1&&Math.floor(Math.abs(i-(n-1)/2))%2===1?Math.min(H*.2,isS?5:rad*1.15):0)),at=t=>[bx+q*2.4+q*fan*Math.pow(t,1.3)+(o.lean?Math.sin(t*3)*2:0),by-h*t+(o.arch?Math.pow(t,3)*h*.22:0)];
      let l=at(0);for(let t=.04;t<=1.001;t+=.04){const u=at(t);ln(g,l[0],l[1],u[0],u[1],i%2?st:sh(st,.14),o.thick&&t<.75?2:1);l=u;}
      const flo=isS&&stage>1?Math.min(.62,fr/h):0,fe=1-flo-(stage>1&&!isS?Math.min(.25,rad/h*.8):0),gap=Math.max(o.den?3:5,ls*(o.opp?.74:.58))/h;
      if(o.one1){if(stage){const u=at(.72);leafAt(g,lt,u[0],u[1]+2,UP+(q||(-.0))*1.15+(n===3&&!q?0:0),ls,lc);if(n===2)leafAt(g,lt,u[0],u[1]+4,UP+(q<0?-1.9:1.9),ls*.8,lc);}}
      else{let c=i;const t0=o.lb?.03:o.low?.05:.1,te=o.low?.42:o.lb?o.lb:fe;for(let t=t0;t<te;t+=gap,c++){const u=at(t),s=ls*(1.06-t*(o.nar?.75:.55)),rise=(o.sun?-.1:.42)+t*.35,L=[PI+rise,-rise];const col=o.young&&t>.7?o.young:t>.6?sh(lc,.1):lc;
        if(lt==='whl'){leafAt(g,lt,u[0],u[1],0,s,col);continue;}
        for(const d of n>3&&!o.den&&Math.abs(q)>.3?[q<0?0:1]:o.opp||o.wh3||lt==='ndl'&&o.den?[0,1]:[c%2]){leafAt(g,lt,u[0],u[1],L[d]+(rnd()-.5)*.12,s,col);marks(u[0],u[1],L[d],s);}
        if(o.hang&&stage>1&&t>.35)for(const d of [-1,1])for(let j=0;j<6;j++)g.px(u[0]+d*(2+j*.4),u[1]+1+j,j%2?o.hang:sh(o.hang,-.2));}}
      if(o.balb)for(const d of [PI+.6,-.6])leafAt(g,lt,at(.05)[0],at(.05)[1],d,ls,lc);
      tips.push([i,q,h,at]);}
    if(o.bul){disc(g,bx,by-4,5.8,sh(o.bul,-.5));disc(g,bx,by-4,5,o.bul);for(const q of [-3,0,3])ln(g,bx+q*.6,by-8,bx+q,by,sh(o.bul,-.2));}
    rt();
    if(stage>1&&code){tips.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));let c=0;for(const [i,q,h,at] of tips){const [x,y]=at(1),d=q<0?-1:1,X=j=>at(1-j/h)[0];
      if(o.nfl&&c>=o.nfl&&tips.length>o.nfl)break;c++;
      if(isS){const L=Math.min(fr*(1-Math.abs(q)*.15),h*.7);if(o.cand){for(const e of [-1,0,1]){ln(g,X(L*.8),y+L*.8,x+e*4,y+Math.abs(e)*3,st);fl(x+e*4,y+Math.abs(e)*3,{L:L*(e?.55:.8),i});}}else fl(x,y,{L,X:o.st1?X:X,i});if(o.infl&&bloom)for(let j=6;j<L;j+=6)disc(g,X(j)-2,y+j+2,1.6,'#b8d47a');continue;}
      if(o.gfr){fl(bx+q*12,by-4-(1-Math.abs(q))*4,{i});if(i===2&&bloom)HD.orl(g,bx+3,by-10,4,p.c1,p.c2);continue;}
      if(o.stl0){if(i%2===0&&i<3)fl(bx+q*7,by-16-(i?4:0),{i});continue;}
      if(o.fl1){if(i===1||i===2)fl(x,y+3,{i});continue;}
      if(o.one1){if(i===(n===2?0:1)||bloom&&n===3&&i===1||n===2){const Y=y-(i?0:2);ln(g,at(.72)[0],at(.72)[1],x,Y,st);if(code==='umbf'||i===0)fl(x,Y,{i});}continue;}
      if(o.nodn){for(const e of [-1,0,1]){const X2=x+e*5,Y2=y+Math.abs(e)*3+(e?2:0);ln(g,x,y+5,X2,Y2-2,'#a5605a');e&&i%2?flower(g,p,sp,X2,Y2,{bud:true}):fl(X2,Y2,{i});}continue;}
      if(o.nd){fl(x,y+1,{i,d});continue;}
      if(o.arch){fl(x-d*11,y-2+1,{d,i});continue;}
      if(o.up===1&&code==='trs'){fl(x,y+7,{i,d:d*.6,up:1,r:fr});}
      else if(code==='lilt'){ln(g,x,y,x+d*2,y,st);fl(x,y+1,{d,i});if(bloom&&n<3)fl(at(.88)[0],at(.88)[1],{d:-d,i,r:fr*.85});}
      else fl(x,y,{i,d,p2:1});
      if(o.crn&&bloom)stam(g,x,y,fr*.28,5,'#ffe27a');
      if(o.clus)for(const [e,f] of [[-1,3],[1,4],[-.4,7]].slice(0,o.clus)){ln(g,x,y+6,x+e*6,y+f,st);flower(g,p,sp,x+e*6,y+f,{bud:bud||f>6,i});}
      if(o.br)for(let e=0;e<(typeof o.br==='number'?o.br:1);e++){const s=e%2?1:-1,u=at(.84-e*.1),X2=u[0]+s*(fr+3),Y2=u[1]-1;ln(g,u[0],u[1]+3,X2,Y2,st);flower(g,p,sp,X2,Y2,{bud:bud||e===2,r:code[1]===':'?undefined:fr*.82,i:i+e+1,d:s});}
      if(o.lat)for(let e=0;e<o.lat+(code[1]===':'?1:0);e++){const s=(e+i)%2?1:-1,u=at(.72-e*.2),X2=u[0]+s*(fr*.7+2.5),Y2=u[1]+1;flower(g,p,sp,X2,Y2,{bud:bud||e===2&&code[1]!==':',r:code[1]===':'?undefined:fr*.85,i:i+e+1,d:s});}
      if(o.pd&&bloom)for(const e of [-1,1,-1]){const u=at(.62);ln(g,u[0],u[1],u[0]+e*4,u[1]-4,'#8aa04a');}
      if(o.pod&&bloom&&i===0){disc(g,x+8,y+7,2.6,'#5f7a4a');disc(g,x+8,y+7,1.8,'#a8bf88');R(g,x+6,y+4,5,1,'#5f7a4a');ln(g,x+8,y+9,x+5,y+20,st);}
      if(o.ber&&bloom&&i===1)for(const e of [-3,3])flower(g,p,sp,x+e,y+6,{i:0});
      if(o.spn&&bloom){const u=at(.5);ln(g,u[0],u[1],u[0]-d*6,u[1]-2,st);FR.spn(g,u[0]-d*7,u[1]-2,2.8,'#8fb060',{},'');}
      if(o.bell&&bloom){const u=at(.86);HD.bel(g,u[0]+d*4,u[1]+3,2,o.bell,'#5a2f4a',{h:5});}
    }}
  }else if(hab==='ro'){
    const n=o.nl||7,A=[];for(let i=0;i<n;i++){const q=n>1?i/(n-1)*2-1:0;A.push(q);}A.sort((a,b)=>Math.abs(b)-Math.abs(a));
    const up=o.up?.95:1.32;for(const q of A){const s=ls*(o.up?1:.82+.25*(1-Math.abs(q))),a=UP+q*up;if(o.up){const h=H*.62*(1-Math.abs(q)*.35),x=bx+q*13,y=by-h;ln(g,bx+q*2,by,x,y,st);leafAt(g,lt,x,y+2,a,s,lc);if(o.two)for(const e of [-1,1])leafAt(g,lt,bx+q*8,by-h*.5,a+e*.9,s*.7,lc);}else{leafAt(g,lt,bx+q*3,by-1-(1-Math.abs(q))*2,a,Math.min(s,o.stl?s:24),lc);marks(bx+q*3,by-2,a,s);}}
    rt();if(o.fruit&&bloom)for(const q of [-13,13])FR.ber(g,bx+q,by-3,2.6,o.fruit);
    if(stage>1&&code){const isS=code[1]===':'&&code[0]==='S',h0=Math.min(SH-4-(isS?1:fr),Math.max(H,isS?0:12));for(let i=0;i<N;i++){const q=N>1?i/(N-1)*2-1:0,j=N>2&&i%2===0?0:1,h=o.shrt?h0*(.52+j*.22+(1-Math.abs(q))*.2):h0*(1-Math.abs(q)*(N>2?.26:.12)),x=bx+q*(o.shrt?13:N>4?14:11),y=by-h,X=t=>x+(bx+q*2-x)*Math.pow(Math.min(1,t/h),1.7);
      for(let t=0;t<h;t++)R(g,X(t),y+t,o.thick?2:1,1,o.thick?sh(st,.15):st);if(o.stl)for(let t=h*.55;t<h*.9;t+=5)for(const d of [PI+.5,-.5])leafAt(g,lt,X(t),y+t,d,9,lc);
      if(isS){const L=Math.min(fr*(1-Math.abs(q)*.15),h*.72);fl(x,y,{L,X:j=>X(j)+(o.thick?.5:0),i});}
      else if(o.clk&&bloom&&i===0){HD.clk(g,x,y,5.4,'#fff','#fff');}
      else if(o.nod&&!o.shrt){ln(g,x,y,x+(q<0?-2:2),y-1,st);fl(x+(q<0?-2:2),y+2,{i,up:undefined});}
      else fl(x,y,{i,d:q<0?-1:1});if(o.cop){}
      if(o.hair)for(let t=fr+3;t<h-3;t+=4)g.px(X(t)+(t%8<4?-1:1),y+t,'#e6f0d8');}}
  }else if(hab==='gr'){
    const n=stage===1?Math.ceil(N*.6):N,L=o.dr||.0,A=[];for(let i=0;i<n;i++)A.push(n>1?i/(n-1)*2-1:0);A.sort((a,b)=>Math.abs(b)-Math.abs(a));
    if(o.roo&&stage>1)for(let q=-10;q<=10;q+=2)ln(g,bx+q*.5,by-4,bx+q,by,q%4?'#b98d55':'#8a6238');
    for(const q of A){const s=Math.min(ls*(.72+.28*(1-Math.abs(q))+rnd()*.12),H*1.15),a=UP+q*(o.fanb?.62:n>9?.62:.85)*(o.str?.8:1);const w=lt==='swd'?(o.wide?2.1:o.fanb?1.9:1.3):.8;
      if(lt==='swd')blade(g,bx+q*4,by,a,s,w,(Math.round(q*10)&1)?sh(lc,.1):lc,{f:'lin',b:Math.abs(q)*(L||.22),v:o.fanb,e:1});else if(lt==='lin'){let X=bx+q*5,Y=by;for(let t=0;t<=1;t+=.04){const x=bx+q*5+q*Math.pow(t,1.8)*17,y=by-s*Math.sin(t*(1.5+Math.abs(q)*(o.sca===3?.5:.2)));ln(g,X,Y,x,y,q<-.2?sh(lc,.22):q>.4?sh(lc,-.15):lc);X=x;Y=y;}}else leafAt(g,lt,bx+q*3,by,UP+q*.6,s,lc);
      if(o.base)R(g,bx+q*4,by-8,2,8,o.base);}
    rt();
    if(o.sca&&stage>1&&code){const isS=code[1]===':'&&code[0]==='S',h0=Math.min(SH-5-(isS?0:fr*1.1),Math.max(H,14));for(let i=0;i<o.sca;i++){const m=o.sca>1?i/(o.sca-1)*2-1:0,h=h0*(o.shrt?.55+.4*(1-Math.abs(m)):1-(i%2)*.2-Math.abs(m)*.08),x=bx+m*(o.shrt?11:9)+(m?0:1),y=by-h,X=t=>x+(bx+m*2-x)*Math.pow(Math.min(1,t/h),1.6);
      for(let t=0;t<h;t++){R(g,X(t),y+t,o.thick?2:1,1,o.shrt&&t<h*.5?'#e8ddf0':st);}
      if(isS)fl(x,y,{L:Math.min(fr,h*.6),X:j=>X(j),i});
      else if(o.arch){const d=m<0?-1:1;fl(x-d*2,y+1,{d,i});}
      else if(o.nfl>1){const nn=o.nfl;for(let e=0;e<nn;e++){const s=e%2?1:-1,r=fr*(e?.86:1),X2=x+(e?s*(fr*(nn>3?1.05:.9)):0),Y2=y+(e?e*(nn>3?2.4:fr*.95):0);ln(g,x,y+fr+e*3,X2,Y2,st);flower(g,p,sp,X2,Y2,{r,bud:bud||e===3,i:e});}}
      else fl(x,y,{i});if(o.spot&&bloom)for(let e=0;e<7;e++)g.px(x+Math.cos(e*2.4)*fr*.6,y+Math.sin(e*2.4)*fr*.5,o.spot);}}
  }else if(hab==='cr'){
    const n=Math.max(3,Math.ceil(Math.min(N,o.up?6:7)*(stage===1?.7:1))),hh=o.tall?H*.62:H*.72,P2=[];for(let i=0;i<n;i++){const q=n>1?i/(n-1)*2-1:0,x=bx+q*(o.up?16:18-ls0*.35),h=(o.up?hh*.8:hh*.6)*(1-Math.abs(q)*.5)*(i%2?.62:1.12);P2.push([q,x,by-Math.max(2,h),i]);}
    P2.sort((a,b)=>a[2]-b[2]);
    for(const [q,x,y] of P2)ln(g,bx+q*4,by,x,y,st);
    for(const [q,x,y,i] of P2){if(o.up){leafAt(g,lt,x,y+ls*.35,UP+q*.5,ls,i%2?sh(lc,.1):lc);marks(x,y+ls*.35,UP+q*.5,ls);if(o.gls)R(g,x-1,y-3,2,1,'#c8f0c0');}else{const m=lt==='whl'?1:Math.max(2,Math.round(11/ls0)+1);for(let e=0;e<m;e++){const t=1-e/m*.8,X=bx+q*4+(x-bx-q*4)*t,Y=by+(y-by)*t;if(lt==='whl'){for(let u=0;u<2;u++)leafAt(g,lt,x,y+4+u*6,0,ls*(1-u*.1),lc);continue;}for(const d of Math.abs(q)<.35?[PI+.5,-.5]:[q<0?PI+.3:-.3,UP+q*.4]){leafAt(g,lt,X,Y,d,ls*(.8+t*.2),(e+i)%2?lc:sh(lc,.12));marks(X,Y,d,ls);}}leafAt(g,lt,x,y,UP,ls*.9,sh(lc,.1));}}
    if(o.vei&&stage>1)for(const [,x,y] of P2)g.px(x,y-2,'#d6f2a8');
    if(stage>1&&code){const m=code==='S:cat'||code==='S:kin'||o.tall?Math.min(4,n):Math.min(n,o.wood?7:4);for(let i=0;i<m;i++){const q=m>1?i/(m-1)*2-1:0,x=bx+q*(o.tall?13:16),h=o.tall?H*(1-Math.abs(q)*.25):H*(o.wood?.95:1)*(1-Math.abs(q)*.35)*(i%2?.86:1),y=by-Math.max(8,h);
      ln(g,bx+q*8,by-4,x,y,st);const isS=code[1]===':'&&code[0]==='S';if(code[0]==='F'){flower(g,p,sp,x,by-6-(i%2)*7,{bud,i});if(i===1&&bloom)flower(g,p,sp,x+3,y,{bud:true});}else if(isS)fl(x,y,{L:Math.min(fr,h*.75),i,X:j=>x+(bx+q*8-x)*j/h});else{fl(x,y,{i});if(o.clus)for(const e of [-1,1])flower(g,p,sp,x+e*4,y+3,{bud,i});}}}
  }else if(hab==='bu'){
    const w=o.wood||1,S=[];for(let i=0;i<N;i++){const q=N>1?i/(N-1)*2-1:0,h=H*(1-Math.abs(q)*.32)*.92-(o.bigf?6:2);S.push([q,h]);}S.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]));const pts=[],bk=o.arc?'#7f5a48':'#86603f';
    const at=(q,h,t)=>[bx+q*3+q*Math.min(o.arc?17:15,23-ls0*.7)*Math.pow(t,o.arc?1.1:1.4),by-h*(o.arc?Math.sin(t*(1.35+Math.abs(q)*.5)):t)];
    for(const [q,h] of S){let l=at(q,h,0);for(let t=.05;t<=1;t+=.05){const u=at(q,h,t);ln(g,l[0],l[1],u[0],u[1],t<.5?bk:sh(bk,.12),t<.45?2:1);if(o.thorn&&Math.round(t*20)%4===0)g.px(u[0]+(q<0?-1:2),u[1],'#d9a0a0');l=u;}}
    for(const [q,h] of S){let c=0;const gp=Math.max(5,ls*(o.tier?.8:.62))/h;for(let t=o.tier?.2:.24;t<=1.01;t+=gp,c++){const u=at(q,h,Math.min(1,t)),s=ls*(1.05-t*.25);for(const d of o.tier||ls<10?[PI+.35,-.35]:[c%2?PI+.4:-.4]){const a=d+(rnd()-.5)*.3+(o.weep?(d>-1?.5:-.5):0);leafAt(g,lt,u[0],u[1],a,s,o.tipl&&t>.8?o.tipl:c%2?lc:sh(lc,.1));marks(u[0],u[1],a,s);}pts.push([u[0],u[1],o.tier?5:4]);}leafAt(g,lt,...at(q,h,1),UP+q*.5,ls*.85,o.tipl||sh(lc,.14));}
    if(stage>1){const n=o.n||6,cand=o.n<6||o.fpin?S.slice(-Math.min(o.n,N)).map(([q,h])=>[...at(q,h,.97),.5]):pts.filter(u=>u[1]<by-10),F=o.n<6?cand:far(rnd,cand,n);F.forEach(([x,y],i)=>{fl(x+(o.dn?0:0),Math.max(fr+2,y-(o.n<6?1:0)),{i,d:i%2?1:-1});});if(bloom&&o.fl)for(const [x,y] of far(rnd,cand,2))flower(g,p,sp,x,Math.max(4,y-2),{bud:true});if(o.fruit&&bloom)for(const q of [-13,13])for(const [e,f] of [[0,0],[3,1],[1,3],[-2,2]])FR.ber(g,bx+q+e,by-H*.42+f,1.4,o.fruit);if(o.n<6&&N>o.n&&o.n>2&&bloom)flower(g,p,sp,bx-15,by-H*.35,{r:fr*.75,i:1});}
  }else if(hab==='tr'){
    const kk=H/54,pt=(a)=>[bx+a[0]*Math.min(1,kk+.12),by-a[1]*kk],F=o.form,bark=F==='papery'?'#e6d8c0':F==='cut'||F==='resin'?'#7a5236':F==='bark'?'#b5673c':F==='sakura'||F==='bonsai'?'#6f4a48':F==='weep'?'#8f8468':'#86603f';
    if(F==='weep'){woody(bx-1,by,bx+1,by-H*.72,5,bark);woody(bx,by-H*.5,bx-10,by-H*.8,2.4,bark);woody(bx,by-H*.52,bx+11,by-H*.82,2.4,bark);for(let i=0;i<13;i++){const q=i/6-1,x=bx+q*19,y=by-H*(1-q*q*.22),L=H*(.42+rnd()*.3)*(stage===1?.7:1);ln(g,bx+q*9,by-H*.82,x,y+2,'#a5a860');for(let j=0;j<L;j++){const X=x+Math.sin(j*.14)*1.2*(q<0?-1:1);g.px(X,y+j,'#a5a860');if(j%3===0)blade(g,X,y+j,PI/2+(j%2?.7:-.7),4,.7,i%2?lc:sh(lc,.18),{v:false,e:0});}if(stage>1&&i%2===0)SP.cat(g,bloom?7:4,()=>x,y+L*.45,p.c1,p.c2,{},st);}}
    else if(BARE[F]){const B=BARE[F].map(pt),y1=by-H*(F==='desert'?.2:.42);const m=F==='bonsai'?[[bx-5,by-H*.16],[bx+4,by-H*.33]]:F==='gnarl'?[]:[[bx+(F==='thorny'?2:0),y1]];let l=[bx,by],w=F==='desert'||F==='candel'?4.4:F==='vase'?3:5;for(const q of m){woody(...l,...q,w,bark);l=q;w-=.8;}
      for(const b of B){woody(...l,...b,2.4,bark);if(F==='thorny'||F==='zig')for(const t of [.4,.7])ln(g,l[0]+(b[0]-l[0])*t,l[1]+(b[1]-l[1])*t,l[0]+(b[0]-l[0])*t+2,l[1]+(b[1]-l[1])*t-2,'#d9b48a');}
      const pts=[];for(const b of B)for(const t of [.55,.8,1])pts.push([l[0]+(b[0]-l[0])*t,l[1]+(b[1]-l[1])*t,b[0]<l[0]?-1:1,t]);
      if(!(o.bare&&bloom)||F==='vase')for(const [x,y,d,t] of pts){if(o.bare&&stage>1&&t<.9)continue;for(const a of o.bare?[d<0?PI+.5:-.5]:F==='desert'?t<1?[]:[PI+.2,-.2,UP,UP-.9,UP+.9]:[PI+.4,-.4,UP])leafAt(g,lt,x,y,a,ls*(o.bare?.8:1),a===UP?sh(lc,.14):lc);}
      if(o.res&&stage>1)for(const [i,j] of [[-1,.3],[2,.12]]){disc(g,bx+i,by-H*j,1.8,sh(o.res,-.4));disc(g,bx+i,by-H*j,1.1,o.res);}
      if(stage>1&&code){const S=o.bare?far(rnd,pts.map(a=>[a[0],a[1],1.5]),o.n):pts.filter((a,i)=>i%3===(o.n>6?i%2+1:2)).slice(0,o.n);S.forEach(([x,y],i)=>fl(x,Math.max(3,Math.min(by-9,y+(code[0]==='F'?3:F==='desert'?-6:0))),{i,L:fr,d:i%2?1:-1}));if(o.bare&&bloom)far(rnd,pts.map(a=>[a[0],a[1],2]),4).forEach(([x,y])=>flower(g,p,sp,x,Math.max(3,y),{bud:true}));}}
    else{const T=TREES[F],B=T.map(([x,y,r])=>[...pt([x,y]),r*Math.min(1,kk+.1)]);
      if(F==='conif'){woody(bx,by,bx,by-H*.7,4,'#8a4a3a');}
      else if(F==='gnarl'||F==='sakura'){woody(bx-1,by,bx-3,by-H*.25,5.4,bark);woody(bx-3,by-H*.22,bx+3,by-H*.55,3.8,bark);for(const b of B)woody(bx,by-H*.36,b[0],b[1],2,bark);}
      else{woody(bx,by,bx+(F==='ascend'?1:0),by-H*(F==='cone'||F==='oval'?.4:.62),F==='bark'||F==='cut'||F==='resin'?6.4:F==='tall'||F==='lolly'?3:4.6,bark);if(F!=='lolly'&&F!=='cone'&&F!=='oval')for(const b of B)woody(bx,by-H*.38,b[0],b[1],2,bark);}
      if(F==='bark')for(const j of [.14,.3])if(stage>1){R(g,bx-3,by-H*j,3,6,'#e2a066');R(g,bx-4,by-H*j,1,6,'#6f3418');}
      if(F==='cut'&&stage>1){disc(g,bx+11,by-4,4.6,'#6a4228');disc(g,bx+11,by-4,3.7,'#e2b184');disc(g,bx+11,by-4,2.2,'#c98a58');disc(g,bx+11,by-4,1,'#a5623c');}
      if(F==='resin'&&stage>1){blade(g,bx,by-H*.12,UP,11,2.4,o.res,{v:false});R(g,bx-1,by-H*.2,1,4,'#c98a4a');}
      if(F==='papery')for(let j=4;j<H*.55;j+=5)R(g,bx-1,by-j,2,1,'#b39a80');
      const cc=o.gold&&stage>1?p.c1:lc,pc=o.pinkc&&bloom?mix(p.c1,'#ffffff',.08):cc;
      const bg=B.slice().sort((a,b)=>b[1]-a[1]);for(const [x,y,r] of bg){const m=Math.max(6,Math.round(r*6.283/(ls*.5)));if(o.pinkc&&bloom){for(let k=0;k<8;k++){const t=k*.785;disc(g,x+Math.cos(t)*r*.8,y+Math.sin(t)*r*.8,r*.34+.8,sh(pc,-.4));}disc(g,x,y,r,sh(pc,-.16));for(let k=0;k<8;k++){const t=k*.785;disc(g,x+Math.cos(t)*r*.8,y+Math.sin(t)*r*.8,r*.34,Math.sin(t)<.2?sh(pc,.2):sh(pc,-.12));}disc(g,x-1,y-1,r*.7,pc);continue;}
        const nd=lt==='ndl'||lt==='yew'||lt==='fea';for(let k=0;k<m;k++){const t=k/m*6.283+rnd()*.3;leafAt(g,lt,x+Math.cos(t)*r*.55,y+Math.sin(t)*r*.55,t,ls*(nd?1.2:.92),Math.sin(t)<-.2?sh(cc,.1):sh(cc,-.14));}disc(g,x,y,r*.72,sh(cc,-.2));for(let k=0;k<Math.max(4,m*.7);k++){const t=k*2.4+x,q=Math.sqrt((k+.3)/m)*r*.75;leafAt(g,lt,x+Math.cos(t)*q-1,y+Math.sin(t)*q,Math.sin(t)>.3?PI/2+Math.cos(t)*-1.2:UP+Math.cos(t)*.9,ls*.8,o.tipc&&k%4===1&&stage>1?o.tipc:o.young&&k%4===1?o.young:sh(cc,k%2?.16:0));}}
      if(o.res&&F!=='resin'&&stage>1)disc(g,bx+1,by-H*.2,1.5,o.res);
      if(stage>1&&code){far(rnd,B,o.n).forEach(([x,y],i)=>fl(x,Math.max(fr*.8+2,y),{i,d:i%2?1:-1,r:code[1]===':'?undefined:fr,L:fr}));if(bloom&&o.fl2)for(const [x,y] of far(rnd,B,3))HD.st6(g,x,y,3,o.fl2,'#ffd86a',{});if(bloom&&o.fruit2)for(const [x,y] of far(rnd,B,3))FR.ber(g,x,y,1.6,o.fruit2);}}
    if((F==='sakura'||F==='gink')&&bloom)for(const q of [-15,-8,9,16])R(g,bx+q,by-(q&1),2,1,p.c1);
  }else if(hab==='vi'){
    const t=o.sup,wd='#d9a25f',W=t==='low'?17:13,TH=Math.max(26,Math.min(60,H+4)),bar=(x,y,w,h)=>{R(g,x-1,y-1,w+2,h+2,'#7f5230');R(g,x,y,w,h,wd);R(g,x,y,w>h?w:1,w>h?1:h,'#f4cf96');};let path;
    if(t==='pole'){for(const q of [-1,1])for(let j=0;j<TH;j++)R(g,bx+q*(12-j*.2),by-j,2,1,q<0?'#f0c98c':wd);bar(bx-9,by-TH*.35,19,1);bar(bx-6,by-TH*.7,13,1);path=u=>[bx+Math.sin(u*9.4)*(11-u*8),by-TH*u*.98];}
    else if(t==='hoop'){for(let a=0;a<=30;a++){const v=PI+a/30*PI;R(g,bx+Math.cos(v)*17,by-TH*.55+Math.sin(v)*TH*.42,2,2,wd);}bar(bx-18,by-TH*.55,1,TH*.55);bar(bx+17,by-TH*.55,1,TH*.55);path=u=>{const v=PI+u*PI*1.02;return u<.22?[bx-17,by-TH*.55*u/.22]:[bx+Math.cos(PI+(u-.22)/.78*PI)*17,by-TH*.55+Math.sin(PI+(u-.22)/.78*PI)*TH*.42];};}
    else if(t==='net'){bar(bx-15,by-TH,2,TH);bar(bx+14,by-TH,2,TH);for(let y=8;y<TH;y+=9)bar(bx-14,by-y,29,1);for(const q of [-5,5])R(g,bx+q,by-TH+2,1,TH-2,'#f0dcb4');path=u=>[bx+(u*3%1-.5)*24*((u*3|0)%2?-1:1),by-TH*(.08+u*.88)];}
    else if(t==='arch'){bar(bx-17,by-TH*.8,2,TH*.8);bar(bx+16,by-TH*.8,2,TH*.8);bar(bx-21,by-TH*.82,43,2);bar(bx-18,by-TH*.93,37,1);path=u=>u<.5?[bx-16+Math.sin(u*20)*2,by-TH*.8*u*2]:[bx-16+(u-.5)*2*33,by-TH*.84+Math.sin(u*22)*2];}
    else if(t==='beam'){bar(bx-16,by-TH,2,TH);bar(bx+15,by-TH,2,TH);bar(bx-21,by-TH-1,43,3);path=u=>u<.4?[bx-15+Math.sin(u*24)*2,by-TH*u*2.4]:[bx-15+(u-.4)/.6*31,by-TH+Math.sin(u*25)];}
    else{for(let q=-16;q<=16;q+=8)bar(bx+q,by-13-(q%16?3:0),2,13);bar(bx-19,by-9,39,1);path=u=>[bx-19+u*38,by-7-Math.sin(u*PI*2.5)*4-u*2];}
    const m=stage===1?.6:1,U=[],n=o.den2?16:Math.round(N*2);let l=path(0);for(let u=0;u<=m;u+=.015){const c=path(u);if(Math.hypot(c[0]-l[0],c[1]-l[1])<9)ln(g,l[0],l[1],c[0],c[1],st,o.fat?2:1);l=c;}
    for(let i=1;i<=n;i++){const u=i/n*m*.98,[x,y]=path(u);for(const d of o.opp?[-1,1]:[i%2?1:-1]){const a=d<0?PI-.25+(i%3)*.15:.25-(i%3)*.15;leafAt(g,lt,x,y,a,ls,i%3?lc:sh(lc,.12));marks(x,y,a,ls);}U.push([x,y,i]);}
    if(o.ten&&stage>1)for(let i=0;i<U.length;i+=3){const [x,y]=U[i];for(const [e,f] of [[3,-3],[4,-4],[5,-3],[4,-2]])g.px(x+e,y+f,'#a9c95a');}
    if(o.pods&&bloom)for(const [x,y] of [U[2],U[5]])if(x)for(const q of [0,2])ln(g,x+q,y,x+q+1,y+11,o.pods);
    if(stage>1&&code){if(t==='beam')for(const [q,L] of [[-8,.8],[1,1],[10,.62]])fl(bx+q,by-TH+3,{L:Math.min(fr+10,TH*.75)*L,i:0});else{const c=N,F=U.filter(a=>a[1]<by-(t==='low'?5:10)),pk=[];for(let i=0;i<c;i++){let best=null,bd=-1;for(const f of F){let d=99;for(const q of pk)d=Math.min(d,Math.hypot(q[0]-f[0],q[1]-f[1]));if(d>bd){bd=d;best=f;}}if(best&&bd>fr*1.1)pk.push(best);}pk.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{const X=Math.max(fr,Math.min(SW-fr-1,x)),Y=Math.max(fr+1,Math.min(by-fr,y));if(o.glow&&bloom)disc(g,X,Y,fr+1.6,'#e6ecff');fl(X,Y,{i,d:i%2?1:-1});if(o.spt&&bloom){g.px(X-1,Y+4,o.spt);g.px(X+1,Y+5,o.spt);}});}}
  }else if(hab==='aq'){
    // chậu nước nhỏ, lá nổi, hoa vươn lên
    R(g,bx-22,by-7,45,8,'#4f7fa0');R(g,bx-22,by-7,45,2,'#a9d8e6');for(const q of [-16,-2,12])R(g,bx+q,by-3,6,1,'#86bcd2');
    const pad=(x,y,r,nt)=>{for(let j=-r*.45-1;j<=r*.45+1;j++){const w=Math.sqrt(Math.max(0,1-(j/(r*.45+1))**2))*(r+1);R(g,x-w,y+j,w*2+1,1,sh(lc,-.5));}for(let j=-r*.45;j<=r*.45;j++){const w=Math.sqrt(Math.max(0,1-(j/(r*.45+.4))**2))*r;R(g,x-w,y+j,w*2+1,1,j<0?sh(lc,.12):lc);}for(let q=0;q<7;q++)ln(g,x,y,x+Math.cos(q*.9)*r*.75,y+Math.sin(q*.9)*r*.32,sh(lc,.34));if(nt)for(let j=0;j<r*.45+1;j++)R(g,x-j*.5,y+j,j+1,1,'#5f94b4');};
    const up=lt==='pad';for(const [q,h,r] of up?[[-13,.42,9],[13,.56,9],[-3,.2,8]]:[[-13,.12,8],[13,.13,8],[0,.06,9]]){const y=by-Math.max(5,H*h*k);if(up)ln(g,bx+q*.4,by-5,bx+q,y,st);pad(bx+q,y,r*lk,!up);}
    if(stage>1){const y=by-H*.86;ln(g,bx+1,by-6,bx+1,y+6,st,2);fl(bx+1,Math.max(fr*1.1,y),{});if(o.pod&&bloom){ln(g,bx+14,by-6,bx+16,by-H*.8,st);blade(g,bx+16,by-H*.72,UP,6,3.4,'#8fb45a',{f:'wed',v:false});R(g,bx+13,by-H*.72-6,7,2,'#d3de8a');for(const q of [14,16,18])g.px(bx+q,by-H*.72-6,'#6f8a3a');}else ln(g,bx-9,by-6,bx-11,by-H*.42,st),flower(g,p,sp,bx-11,by-H*.42,{bud:true});}
  }else if(hab==='aloe'){
    const n=stage*3+3,r=stage*6+4;for(let i=0;i<n;i++){const q=(i%2?1:-1)*(1-i/n),a=UP+q*1.15;blade(g,bx+q*3,by,a,r*(1.05-Math.abs(q)*.1),2.4,i%2?lc:sh(lc,.12),{b:-.12,f:'tri',v:false});for(let t=.25;t<.9;t+=.22){g.px(bx+q*3+Math.cos(a)*r*t-1,by+Math.sin(a)*r*t,'#eaf6dc');}}
    if(stage>1){ln(g,bx,by-10,bx,by-H*1.3,'#a5794a',2);if(bloom){for(let j=0;j<14;j+=2)for(const d of [-1,1])blade(g,bx,by-H*1.3+j-6,PI/2-d*.7,3+j*.22,1,j<5?p.c2:p.c1,{v:false,f:'lin'});}else SP.spk(g,9,()=>bx,by-H*1.3-4,mix(p.c1,lc,.4),p.c1,{w:2});}
  }else if(hab==='sem'){
    for(const [x,r] of [[-14,4.6],[15,5.4],[0,10]].slice(stage===1?2:0)){const R0=r*lk,y=by-R0*.62-1;for(const [q,m] of [[1,11],[.7,9],[.42,6]])petals(g,bx+x,y,m,R0*q*1.15,R0*.24,q===1?sh(lc,-.1):sh(lc,.08+(1-q)*.3),{f:'ov',ky:.68,t:q,});for(let i=0;i<11;i++){const t=UP+1+i/11*6.283;g.px(bx+x+Math.cos(t)*R0*1.12,y+Math.sin(t)*R0*.74,'#a03a5a');}}
    if(stage>1){ln(g,bx,by-8,bx+1,by-H-4,'#a5706a',3);for(let j=9;j<H;j+=4)R(g,bx-1+(j%8<4?-1:3),by-j,2,2,'#c98a7a');for(const [i,j] of [[-7,2],[8,1],[1,-3]]){ln(g,bx+1,by-H-2,bx+i,by-H-8+j,'#a5706a');fl(bx+i,by-H-8+j,{});}}
  }else if(hab==='mush'){
    for(const [dx,hh,r] of [[-12,.42,5.5],[12,.55,6],[0,.95,9.5]].slice(stage===1?1:0)){const y=by-H*hh,R0=r*lk;woody(bx+dx*.6,by,bx+dx,y,3.4,'#8a3a22');cap(g,bx+dx,y,R0,p);}
    if(stage>1){R(g,bx-20,by-3,41,4,'#7a5236');R(g,bx-20,by-3,41,1,'#b98a5a');}
  }else if(hab==='cordy'){
    disc(g,bx,by-2,5,'#5a3a26');blade(g,bx-13,by-3,0,26,3.2,'#b98a52',{f:'wide',v:false});for(let q=-10;q<12;q+=4)R(g,bx+q,by-5,1,5,'#7a5230');
    for(let i=0;i<3+stage*2;i++){const q=(i/(2+stage*2)-.5)*2,h=H*(.62+(i%3)*.17),x=bx+q*15,y=by-h;for(let j=0;j<h;j++){const t=j/h,X=x+(bx+q*8-x)*t+Math.sin(j*.3+i)*.7,w=t<.35?2.6:1.5;R(g,X-w/2-1,y+j,w+2,1,sh(p.c1,-.5));R(g,X-w/2,y+j,w,1,t<.35?p.c1:sh(p.c1,.25));if(t<.35&&j%2)g.px(X+(j%4?0:-1),y+j,p.c2);}}
  }else if(hab==='juni'){
    woody(bx,by,bx-2,by-H*.5,4,'#8a5a42');for(const [x,y,r] of [[-13,12,8],[13,16,8],[-7,25,8],[9,30,7],[-2,38,7],[1,46,4]]){const X=bx+x*lk,Y=by-y*H/50;for(let i=0;i<22;i++){const t=i/22*6.283;ln(g,X,Y,X+Math.cos(t)*r*lk*(i%2?1.05:.8),Y+Math.sin(t)*r*lk*(i%2?.95:.7),Math.sin(t)<-.2?sh(lc,.24):Math.cos(t)>.3?sh(lc,-.22):lc);}}
    if(stage>1)for(const [x,y] of [[-14,13],[12,15],[16,20],[-8,27],[-3,22],[9,31],[-2,38],[4,41],[-11,19]])bloom?FR.ber(g,bx+x,by-y*H/50,2,p.c1):disc(g,bx+x,by-y*H/50,1.2,'#a8c49a');
  }else if(hab==='epi'){
    for(const [q,h] of [[-.75,.8],[.8,.72],[-.3,1],[.32,.92]]){const a=UP+q*.75;blade(g,bx+q*5,by,a,H*h,3,q>.5||q<-.5?sh(lc,-.08):lc,{f:'wide',b:Math.abs(q)*.2,s:5});}
    if(stage>1){for(const [x,y,r,d] of [[-12,by-H*.62,.74,-1],[9,by-H*.8,1,1]]){ln(g,bx+x*.2,y+10,bx+x,y+6,'#d98a9a',2);bloom?(disc(g,bx+x,Math.max(12,y),fr*r+1.5,'#f3c9da'),fl(bx+x,Math.max(12,y),{r:fr*r}),disc(g,bx+x,Math.max(12,y),2,'#fff7cc')):blade(g,bx+x,y+6,UP+d*.4,12*r,2.6,'#f3d6e0',{v:false,p:1});}}
  }else if(hab==='snow'){
    for(let i=0;i<9;i++){const q=i/4-1;leafAt(g,'lsaw',bx+q*3,by,UP+q*1.3,13*lk,'#8fae92');}if(stage>1){const y=by-H*.55,r=bloom?12:7;for(const [n,q,c] of [[9,1,'#d9e2ac'],[8,.76,'#eef0cc'],[6,.52,'#fbfbe8']])petals(g,bx,y,n,r*q,r*.27,c,{f:'ov',ky:.8,t:q*3});if(bloom){disc(g,bx,y,4.4,sh(p.c2,-.35));for(let i=0;i<9;i++)R(g,bx+Math.cos(i*2.4)*Math.sqrt(i)*1.2,y+Math.sin(i*2.4)*Math.sqrt(i),2,1,i%2?p.c2:'#c98ad0');}}for(const q of [-19,-11,12,20]){disc(g,bx+q,by-1,3,'#d6e4f2');disc(g,bx+q,by-2,2.2,'#ffffff');}
  }else if(hab==='ghost'){
    woody(bx-3,by,bx+4,by-56*k,8,'#8f7a62');for(let j=4;j<50*k;j+=7)R(g,bx-3+(j%3),by-j,3,1,'#c2ad8e');for(const [x,y] of [[-5,20],[6,34]])if(y<56*k)disc(g,bx+x,by-y,2.4,'#7fa860');
    for(let i=0;i<9;i++){const t=i*.698;let X=bx,Y=by-26*k;for(let j=0;j<16*k;j++){const x=bx+Math.cos(t+j*.03)*j,y=by-26*k+Math.sin(t+j*.03)*j*1.1;if(y<by)ln(g,X,Y,x,y,i%2?'#8fc09a':'#c3dcbc');X=x;Y=y;}}
    if(stage>1){ln(g,bx,by-28,bx-12,by-44,'#9cc78e');ln(g,bx,by-24,bx+13,by-36,'#9cc78e');fl(bx-12,by-46,{});if(bloom)fl(bx+14,by-36,{r:6});else flower(g,p,sp,bx+14,by-37,{bud:true});}
  }else if(hab==='drag'){
    woody(bx,by,bx,by-H*.55,7,'#a58468');if(stage>1){R(g,bx-1,by-H*.28,2,7,'#c4202c');g.px(bx,by-H*.28+8,'#ff6a5a');}for(const q of [-16,-9,-3,4,10,17])woody(bx,by-H*.46,bx+q*lk,by-H*.76,2.4,'#a58468');
    for(let j=0;j<4;j++)for(let i=-7;i<=7;i++){const x=bx+i*3*lk,y=by-H*.76-(1-(i/8)**2)*H*.12;blade(g,x,y+j*1.5,UP+i*.14+(j-1.5)*.18,8*lk,1,j<2?sh(lc,-.12):j===2?lc:sh(lc,.25),{f:'tri',v:false,e:j?0:1});}
    if(stage>1)for(const q of [-15,-5,6,16])bloom?FR.bun(g,bx+q,by-H*.72,1.6,q%2?p.c2:'#e0532c',{n:4}):R(g,bx+q,by-H*.8,2,2,'#f3f0c0');
  }else if(hab==='mist'){
    // một cụm tròn bám trên cành cây khác
    woody(bx-24,by-H*.75,bx+24,by-H*.95,5,'#7a5a48');R(g,bx+7,by-H*.8,3,H*.8,'#7a5a48');R(g,bx+7,by-H*.8,1,H*.8,'#a88668');const cy=by-H*.5;for(let i=0;i<14;i++){const t=i*.449,r=15*lk;ln(g,bx-3,cy,bx-3+Math.cos(t)*r*.7,cy+Math.sin(t)*r*.7,'#8f9a3c');for(const e of [-.45,.45])blade(g,bx-3+Math.cos(t)*r*.65,cy+Math.sin(t)*r*.65,t+e,8*lk,1.5,Math.sin(t)<0?sh(lc,.16):lc,{f:'spat',v:false});}
    if(stage>1)for(let i=0;i<9;i++){const t=i*2.4,q=Math.sqrt(i/9)*12;bloom?FR.ber(g,bx-3+Math.cos(t)*q,cy+Math.sin(t)*q,1.9,p.c1):disc(g,bx-3+Math.cos(t)*q,cy+Math.sin(t)*q,1,'#d3dc7a');}
  }
  return g;
}
function plantSprite(p,stage){const key=p.id+stage;let c=plantCache2.get(key);if(!c){c=plantBuf(p,stage).outline().canvas();plantCache2.set(key,c);}return c;}
/* bó treo ngược: rễ treo thành xâu, cây khác buộc theo nhánh */
const bundleCache=new Map();
function bundleSprite(p,dry){
  const k=p.id+(dry?'d':'f');let c=bundleCache.get(k);if(c)return c;const b=new Buf(30,46),sp=specOf(p),rt=sp[6].rt;
  if(rt&&rt!=='bul'&&rt!=='man'){R(b,15,3,1,38,'#d9b27a');for(const y of [17,29,41])RT[rt](b,14,y,p.c1,p.c2,sp[6]);}
  else if(MATS[p.id]){R(b,15,3,1,30,'#d9b27a');for(const [x,y] of [[15,15],[10,27],[20,28],[15,38]])material(b,p,x,y,5);}
  else if(p.id==='reishi'){R(b,15,3,1,36,'#d9b27a');for(const y of [15,26,37])cap(b,15,y,5+(y>20),p);}
  else{const u=new Buf(30,46),isS=sp[4][0]==='S';for(const [i,q,l] of [[0,-1,21],[1,1,24],[2,-.45,30],[3,.4,16],[4,.15,34]])sprig(u,p,15+q,43,l-(isS?2:0),UP+q*.4,{r:isS?4.4:4,i,s:7,n:2});b.put(u,0,0,true);R(b,14,0,2,7,'#d9b27a');}
  if(dry)b.dry();b.outline(.55);const rb=['#d9605a','#5f86c4','#f0c04c','#6fae8a','#b48ad0','#f0907c'][p.i%6];R(b,14,0,2,4,'#e9c892');R(b,11,5,8,4,sh(rb,-.45));R(b,11,5,8,3,rb);R(b,11,5,8,1,sh(rb,.4));if(p.i%2){R(b,9,8,3,3,rb);R(b,18,8,3,3,sh(rb,-.2));}else R(b,14,8,2,4,sh(rb,-.2));
  c=b.canvas();bundleCache.set(k,c);return c;
}
