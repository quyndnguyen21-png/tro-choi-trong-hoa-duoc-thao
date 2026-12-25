/* Bộ cọ pixel: mỗi hình là một khối có hướng sáng, tô bằng dải 6 sắc độ, viền đậm.
   Sáng chiếu từ trên bên trái. Sắc 0 dành cho nét viền giữa các khối. */
const PX=(()=>{
const hex=h=>h.length===4?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function hsl([r,g,b]){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;if(!d)return[0,0,l];
  const s=l>.5?d/(2-M-m):d/(M+m);return[(M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4)*60,s,l];}
function rgb(h,s,l){const f=n=>{const k=(n+h/30)%12;return 255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)));};return[f(0),f(8),f(4)];}
const toward=(h,t,k)=>{const d=((t-h+540)%360)-180;return(h+Math.max(-Math.abs(k),Math.min(Math.abs(k),d))+360)%360;};
const cache={};
/* Dải màu: tối ngả tím, sáng ngả vàng, để không bị xỉn */
let tint=null;
function ramp(c){
  const key=tint?c+tint.k:c;if(cache[key])return cache[key];let [h,s,l]=hsl(hex(c));
  if(tint&&s>.18){h=(h+tint.h)%360;s=Math.min(1,s*tint.s);l=Math.max(.06,Math.min(.92,l*tint.l));c=toHex(rgb(h,s,l));}
  const q=1-Math.max(0,l-.5)*1.05*(s>.4?1:.3),mk=(dh,t,ms,ml,al=0)=>rgb(toward(h,t,dh*(ml<1&&l>.6?.62:1)),Math.min(1,s*ms*(ml<1?q:1)),Math.max(0,Math.min(.97,l*ml+al)));
  return cache[key]=[mk(34,265,.95,.22,.02),mk(26,265,1,.42,.02),mk(14,265,1,.7,.01),hex(c),mk(9,52,1.02,1.12,.055),mk(18,52,1,1.18,.15)];
}
const flat=c=>cache['_'+c]||(cache['_'+c]=(a=>[a.map(v=>v*.3),a.map(v=>v*.5),a.map(v=>v*.75),a,a,a])(hex(c)));
const L=(a=>{const n=Math.hypot(...a);return a.map(v=>v/n);})([-.55,-.72,.55]);
const quant=v=>v<-.38?1:v<.12?2:v<.62?3:v<.9?4:5;
let gid=1;
class Spr{
  constructor(w,h){this.w=w;this.h=h;this.c=new Array(w*h).fill(null);this.v=new Uint8Array(w*h);this.g=new Int32Array(w*h);}
  /* ghi một khối: test(x,y) trả về độ sáng hoặc null */
  put(x0,y0,x1,y1,rp,o,test){
    const W=this.w,H=this.h,g=o.g||gid++,b=o.b||0,hit=[],r=typeof rp==='string'?ramp(rp):rp;
    x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(W-1,Math.ceil(x1));y1=Math.min(H-1,Math.ceil(y1));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(o.clip&&this.g[i]!==o.clip)continue;if(o.under&&this.c[i])continue;
      const s=test(x+.5,y+.5);if(s===null)continue;this.c[i]=r;this.v[i]=o.lv!==undefined?o.lv:Math.max(o.min||1,Math.min(o.max||5,quant(s+b)));
      this.g[i]=o.clip&&!o.g?o.clip:g;hit.push(i);}
    if(o.line!==0){for(const i of hit){const x=i%W;for(const j of [x?i-1:-1,x<W-1?i+1:-1,i-W,i+W])
      if(j>=0&&j<W*H&&this.c[j]&&this.g[j]!==g&&!(o.clip&&this.g[j]!==o.clip))this.v[j]=o.line===2?Math.max(1,this.v[j]-1):0;}}
    return g;
  }
  ell(cx,cy,rx,ry,r,o={}){
    const a=o.rot||0,c=Math.cos(a),s=Math.sin(a),m=Math.max(rx,ry)+1;
    return this.put(cx-m,cy-m,cx+m,cy+m,r,o,(x,y)=>{const dx=x-cx,dy=y-cy,u=(dx*c+dy*s)/rx,v=(-dx*s+dy*c)/ry,q=u*u+v*v;if(q>1)return null;
      const nx=u*c-v*s,ny=u*s+v*c;return nx*L[0]+ny*L[1]+Math.sqrt(1-q)*L[2];});
  }
  cap(x0,y0,x1,y1,r0,r1,r,o={}){
    const dx=x1-x0,dy=y1-y0,n=dx*dx+dy*dy||1e-6,m=Math.max(r0,r1)+1;
    return this.put(Math.min(x0,x1)-m,Math.min(y0,y1)-m,Math.max(x0,x1)+m,Math.max(y0,y1)+m,r,o,(x,y)=>{
      const t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/n)),R=r0+(r1-r0)*t,ex=(x-x0-dx*t)/R,ey=(y-y0-dy*t)/R,q=ex*ex+ey*ey;
      return q>1?null:ex*L[0]+ey*L[1]+Math.sqrt(1-q)*L[2];});
  }
  poly(p,r,o={}){
    const bev=o.bev||5,n=p.length,E=[];let A=0;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1];}
    for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;const s=A>0?1:-1;E.push([a[0],a[1],dx,dy,l*l,dy/l*s,-dx/l*s]);}
    const X=p.map(q=>q[0]),Y=p.map(q=>q[1]);
    return this.put(Math.min(...X)-1,Math.min(...Y)-1,Math.max(...X)+1,Math.max(...Y)+1,r,o,(x,y)=>{
      let ins=false;for(let i=0,j=n-1;i<n;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])ins=!ins;}
      if(!ins)return null;let nx=0,ny=0,sw=0,mh=0;
      for(const e of E){const t=Math.max(0,Math.min(1,((x-e[0])*e[2]+(y-e[1])*e[3])/e[4])),d=Math.hypot(x-e[0]-e[2]*t,y-e[1]-e[3]*t);
        if(d<bev){const h=1-d/bev,w=h*h;nx+=e[5]*w;ny+=e[6]*w;sw+=w;mh=Math.max(mh,h);}}
      if(sw){nx=nx/sw*mh;ny=ny/sw*mh;}
      return nx*L[0]+ny*L[1]+Math.sqrt(Math.max(0,1-nx*nx-ny*ny))*L[2];});
  }
  /* đa giác bo mềm */
  blob(p,r,o={}){return this.poly(smooth(p),r,o);}
  dot(x,y,c,lv=3){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;this.c[i]=typeof c==='string'?flat(c):c;this.v[i]=lv;this.g[i]=this.g[i]||gid++;}
  /* đổi sắc độ tại chỗ: vẽ nếp vải, sợi tóc, cơ bắp */
  tone(x,y,d,g){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;if(!this.c[i]||(g&&this.g[i]!==g))return;this.v[i]=Math.max(0,Math.min(5,this.v[i]+d));}
  stroke(x0,y0,x1,y1,f){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)f(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,i/n);}
  fold(x0,y0,x1,y1,d,g,bend=0){const ax=-(y1-y0),ay=x1-x0;this.last=null;this.stroke(x0,y0,x1,y1,(x,y,t)=>{const k=bend*4*t*(1-t)/Math.max(1,Math.hypot(ax,ay));const X=Math.floor(x+ax*k),Y=Math.floor(y+ay*k);if(this.last===X+','+Y)return;this.last=X+','+Y;this.tone(X,Y,d,g);});}
  line(x0,y0,x1,y1,c,lv){this.stroke(x0,y0,x1,y1,(x,y)=>this.dot(x,y,c,lv));}
  /* dán hình vẽ tay từng điểm */
  map(x,y,rows,pal){x=Math.round(x);y=Math.round(y);rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch])this.dot(x+i,y+j,pal[ch]);}));}
  canvas({edge='#150d1c',rim=null,rimK=.5}={}){
    const W=this.w,H=this.h,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),d=im.data,e=hex(edge),rm=rim&&hex(rim);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let c=null;
      if(this.c[i]){c=this.c[i][this.v[i]];
        if(rm&&this.v[i]>0&&(x===W-1||!this.c[i+1])&&this.v[i]<4)c=c.map((v,k)=>v+(rm[k]-v)*rimK);}
      else if((x&&this.c[i-1])||(x<W-1&&this.c[i+1])||(y&&this.c[i-W])||(y<H-1&&this.c[i+W]))c=e;
      if(c){d[i*4]=c[0];d[i*4+1]=c[1];d[i*4+2]=c[2];d[i*4+3]=255;}}
    g.putImageData(im,0,0);return cv;
  }
}
/* bản phóng to: vẽ lại cùng một hình ở độ phân giải cao hơn, dùng cho cảnh áp sát mặt */
class Zoom extends Spr{
  constructor(w,h,k,ox,oy){super(w,h);this.k=k;this.ox=ox;this.oy=oy;}
  p(x,y){return[(x-this.ox)*this.k,(y-this.oy)*this.k];}
  ell(x,y,a,b,r,o){const q=this.p(x,y);return super.ell(q[0],q[1],a*this.k,b*this.k,r,o);}
  cap(a,b,c,d,r0,r1,r,o){return super.cap(...this.p(a,b),...this.p(c,d),r0*this.k,r1*this.k,r,o);}
  poly(p,r,o={}){return super.poly(p.map(q=>this.p(q[0],q[1])),r,{...o,bev:(o.bev||5)*this.k});}
  dot(x,y,c,lv){const q=this.p(Math.floor(x),Math.floor(y));for(let j=0;j<this.k;j++)for(let i=0;i<this.k;i++)super.dot(q[0]+i,q[1]+j,c,lv);}
  tone(){}
  fold(x0,y0,x1,y1,d,g,bend=0){const a=this.p(x0,y0),b=this.p(x1,y1),w=Math.max(1,Math.round(this.k*.4)),seen=new Set(),nx=-(b[1]-a[1]),ny=b[0]-a[0],n=Math.hypot(nx,ny)||1;
    this.stroke(...a,...b,(x,y,t)=>{const m=bend*this.k*4*t*(1-t)/n,e=Math.round(w*(1-Math.abs(t-.4)));for(let i=0;i<=e;i++){const X=Math.floor(x+nx*m)+i,Y=Math.floor(y+ny*m),z=X+Y*this.w;if(seen.has(z))continue;seen.add(z);super.tone(X,Y,Math.sign(d),g);}});}
}
function smooth(p,k=5){const n=p.length,o=[];for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];
  if(b[2]){o.push([b[0],b[1]]);} /* điểm có cờ 1 là góc nhọn */
  for(let j=b[2]?1:0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,A=b[2]?b:a,D=c[2]?c:d;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-A[q])*t+(2*A[q]-5*b[q]+4*c[q]-D[q])*t2+(3*b[q]-A[q]-3*c[q]+D[q])*t3)));}}
  return o;}
const id=()=>gid++;
return{setTint:t=>{tint=t?{...t,k:'|'+t.h+t.s+t.l}:null;},Spr,Zoom,ramp,flat,hex,toHex,smooth,id};
})();
