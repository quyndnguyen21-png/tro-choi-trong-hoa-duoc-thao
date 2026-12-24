/* Âm thanh tự tổng hợp, không cần tải file */
let AC=null,musT=0,musN=4,musG=null;
function audioOn(){if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return;}try{AC=new (window.AudioContext||window.webkitAudioContext)();musG=AC.createGain();musG.gain.value=.5;const d=AC.createDelay(1),f=AC.createGain();d.delayTime.value=.42;f.gain.value=.32;musG.connect(AC.destination);musG.connect(d);d.connect(f);f.connect(d);f.connect(AC.destination);}catch(e){AC=null;}}
function tone(f,t,d,type,v,out,slide){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out||AC.destination);o.start(t);o.stop(t+d+.05);}
let noiseB=null;function noise(t,d,v,fr){if(!noiseB){noiseB=AC.createBuffer(1,AC.sampleRate*.4,AC.sampleRate);const a=noiseB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;f.type='bandpass';f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+d);}
let sfxLast=0;
function sfx(n){if(!AC||!S.opt.snd||AC.state!=='running')return;const t=AC.currentTime;if(t-sfxLast<.045)return;sfxLast=t;
  if(n==='dig')noise(t,.13,.3,420);else if(n==='water')noise(t,.16,.11,2600);else if(n==='pat')tone(150,t,.12,'sine',.24,null,80);else if(n==='seed')tone(620,t,.08,'triangle',.12,null,420);
  else if(n==='cut'){noise(t,.05,.24,4200);noise(t+.07,.05,.2,3600);}else if(n==='coin'){tone(988,t,.09,'square',.045);tone(1319,t+.08,.2,'square',.045);}
  else if(n==='pop')tone(420,t,.1,'triangle',.14,null,760);else if(n==='up')[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.1,.32,'triangle',.13));
  else if(n==='gacha'){for(let i=0;i<5;i++)tone(240+i*70,t+i*.08,.08,'square',.035);}else if(n==='purr'){for(let i=0;i<9;i++)tone(58,t+i*.07,.06,'sawtooth',.035);}
}
const SCALE=[293.66,329.63,392,440,493.88,587.33,659.26,784,880];
function music(){if(!AC||!S.opt.mus||AC.state!=='running'||document.hidden)return;const t=AC.currentTime;if(musT<t)musT=t+.1;while(musT<t+1.2){if(Math.random()<.72){musN=Math.max(0,Math.min(8,musN+(Math.random()*5|0)-2));tone(SCALE[musN],musT,1.5,'triangle',.045,musG);if(Math.random()<.22)tone(SCALE[Math.max(0,musN-3)]/2,musT,2.2,'sine',.05,musG);}musT+=[.42,.42,.84][Math.random()*3|0];}}
setInterval(music,600);
