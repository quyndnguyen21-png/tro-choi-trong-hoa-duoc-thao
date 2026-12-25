/* Âm thanh tổng hợp: tiếng guốc, tim đập của quỷ, gió núi */
const SND=(()=>{let a=null,out,wind,mute=false,nb;try{mute=localStorage.getItem('san-yeu-mute')==='1';}catch{}
const start=()=>{if(a){if(a.state==='suspended')a.resume();return;}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;a=new C();out=a.createGain();out.gain.value=mute?0:.7;out.connect(a.destination);
  nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.6+(Math.random()*2-1)*.4;d[i]=l;}
  const s=a.createBufferSource();s.buffer=nb;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=320;f.Q.value=.8;wind=a.createGain();wind.gain.value=.05;const lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.13;lg.gain.value=180;lf.connect(lg).connect(f.frequency);lf.start();s.connect(f).connect(wind).connect(out);s.start();};
const tone=(f0,f1,t,v,type='sine',dl=0)=>{if(!a||mute)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+dl;o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g).connect(out);o.start(n);o.stop(n+t+.02);};
const noise=(t,v,f,q=1,dl=0,type='bandpass')=>{if(!a||mute)return;const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain(),n=a.currentTime+dl;s.buffer=nb;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);s.connect(b).connect(g).connect(out);s.start(n,Math.random());s.stop(n+t+.02);};
return{start,get mute(){return mute;},toggle(){mute=!mute;if(out)out.gain.value=mute?0:.7;try{localStorage.setItem('san-yeu-mute',mute?'1':'0');}catch{}return mute;},
 dark(k){if(wind)wind.gain.setTargetAtTime(k?.14:.05,a.currentTime,.6);},
 geta(v=.12){tone(880+Math.random()*70,520,.06,v,'triangle');noise(.04,v,1900,3);},
 heart(v=.4){tone(62,38,.16,v);tone(54,34,.18,v*.7,'sine',.2);},
 hit(){noise(.1,.7,700,.7);tone(170,60,.12,.45,'square');},slash(){noise(.14,.4,3200,1.2);},gun(){noise(.22,.9,900,.4);tone(220,50,.16,.4,'square');},miss(){noise(.12,.14,1500,.8);},
 phut(){noise(.5,.6,900,.6);noise(.7,.3,2600,.5,.05);tone(120,320,.35,.18,'sawtooth');},no(){noise(1,1,150,.4,0,'lowpass');noise(.4,.7,800,.4);tone(110,24,.9,.9);},vut(){noise(1.5,.55,1400,.4);tone(180,1500,1.4,.1,'sawtooth');tone(700,1700,1.2,.06,'triangle');},
 big(){noise(.6,1,220,.4,0,'lowpass');tone(140,28,.7,.8);tone(90,30,.5,.4,'square');},
 sting(){for(const f of [233,247,466,494,932,989])tone(f,f*1.04,1.1,.11,'sawtooth');noise(.5,.6,2600,.5);tone(70,40,1,.5);},
 creak(){tone(320,210,.5,.05,'sawtooth');},bell(){tone(1320,1310,1.5,.09);tone(2640,2610,.9,.04);tone(3520,3500,.5,.025);},
 coin(){tone(1500,1520,.09,.09,'square');tone(2100,2110,.2,.08,'square',.06);},tick(){tone(420+Math.random()*60,380,.03,.05,'triangle');},hurt(){tone(300,110,.2,.25,'square');},jump(){tone(260,520,.1,.09,'triangle');},cry(){for(let i=0;i<3;i++)tone(700,480,.13,.06,'triangle',i*.17);}};
})();
