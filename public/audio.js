/* Original synthesized sound design; no external samples. */
const OoxxAudio=(()=>{
 const defaults={master:80,sfx:75,ui:60,music:35,mute:false};let settings={...defaults};try{const v=JSON.parse(localStorage.getItem('ooxx.audio')||'{}');for(const k of ['master','sfx','ui','music'])if(Number.isFinite(v[k]))settings[k]=Math.max(0,Math.min(100,v[k]));settings.mute=v.mute===true}catch{}let ctx,master,buses,noise,musicTimer=null,nextBeat=0,beat=0;
 function unlock(){try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();master=ctx.createGain();const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-6;limiter.knee.value=6;limiter.ratio.value=16;limiter.attack.value=.002;limiter.release.value=.12;const ceiling=ctx.createWaveShaper();const curve=new Float32Array(4097);for(let i=0;i<curve.length;i++){const x=2*i/(curve.length-1)-1;curve[i]=Math.abs(x)<=.8?x:Math.sign(x)*(.8+.18*Math.tanh((Math.abs(x)-.8)/.18));}ceiling.curve=curve;ceiling.oversample="2x";master.connect(limiter);limiter.connect(ceiling);ceiling.connect(ctx.destination);buses={ui:ctx.createGain(),sfx:ctx.createGain(),music:ctx.createGain()};Object.values(buses).forEach(b=>b.connect(master));noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);let d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;apply()}if(ctx.state!=='running')return ctx.resume().then(startMusic).catch(()=>{});startMusic()}catch{}}
 function apply(){if(!ctx)return;master.gain.setTargetAtTime(settings.mute?0:settings.master/100*5.2,ctx.currentTime,.025);for(const k of ['ui','sfx','music'])buses[k].gain.setTargetAtTime(settings[k]/100*(k==='music'?1.4:1),ctx.currentTime,.025)}
 function set(k,v){settings[k]=v;try{localStorage.setItem('ooxx.audio',JSON.stringify(settings))}catch{}apply()}
 function tone(f,g,d,a=.15,type='sine',delay=0,bus='sfx'){let t=ctx.currentTime+delay,o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,g),t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(a,t+Math.min(.018,d*.2));v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(buses[bus]);o.start(t);o.stop(t+d+.02)}
 function hiss(d,a,f,g,delay=0,type='lowpass',bus='sfx'){let t=ctx.currentTime+delay,n=ctx.createBufferSource(),q=ctx.createBiquadFilter(),v=ctx.createGain();n.buffer=noise;q.type=type;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(g,t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(a,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(q);q.connect(v);v.connect(buses[bus]);n.start(t,Math.random()*.5);n.stop(t+d+.02)}
 function chord(notes,d,step=.055,a=.10){notes.forEach((f,i)=>{tone(f,f,d,a,'sine',i*step);tone(f*2,f*2,d*.65,a*.22,'triangle',i*step)})}
 // Original 16-bar ambient electronic loop, 96 BPM. No external recordings.
 const progression=[[45,52,57,60,64],[41,48,53,57,60],[48,55,60,64,67],[43,50,55,59,62]];
 const hz=m=>440*Math.pow(2,(m-69)/12);
 function musicVoice(note,d,a,delay,type='sine',attack=.06){let t=ctx.currentTime+Math.max(0,delay),o=ctx.createOscillator(),v=ctx.createGain(),f=ctx.createBiquadFilter();o.type=type;o.frequency.value=hz(note);f.type='lowpass';f.frequency.value=type==='triangle'?1250:2200;v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(a,t+Math.min(attack,d*.4));v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(f);f.connect(v);v.connect(buses.music);o.start(t);o.stop(t+d+.03);}
 function musicTick(){if(!ctx||ctx.state!=='running'||document.hidden){nextBeat=0;return}if(!nextBeat||nextBeat<ctx.currentTime-.2)nextBeat=ctx.currentTime+.04;const step=60/96/2;while(nextBeat<ctx.currentTime+.16){let j=beat%8,bar=Math.floor(beat/8)%16,ch=progression[Math.floor(bar/2)%4],delay=nextBeat-ctx.currentTime;if(j===0){for(const n of ch.slice(1))musicVoice(n,step*8.8,.021,delay,'triangle',.7);}if(j===0||j===4)musicVoice(ch[0]-12,step*3.5,.095,delay,'sine',.025);if([0,2,3,5,6].includes(j)){let n=ch[1+([0,1,2,3,1,2,3,0][j]+Math.floor(bar/8))%4]+12;musicVoice(n,step*1.8,.035,delay,'sine',.018);musicVoice(n,step*1.6,.009,delay+step*.72,'triangle',.025);}if(j===0||j===4)musicVoice(31,.19,.045,delay,'sine',.006);beat=(beat+1)%128;nextBeat+=step;}}
 function startMusic(){if(musicTimer!==null)return;musicTick();musicTimer=setInterval(musicTick,70);}
 // Inharmonic damped resonances simulate a small struck metal coin.
 function metalHit(delay,strength,duration){let t=ctx.currentTime+delay;const modes=[[2371,.10,1],[3479,.18,.94],[4817,.20,.80],[5963,.15,.68],[7139,.11,.52],[8971,.08,.36],[10943,.035,.20]];for(const [f,a,decay] of modes){if(f>=ctx.sampleRate*.46)continue;let o=ctx.createOscillator(),v=ctx.createGain(),d=duration*decay;o.frequency.value=f*(.996+Math.random()*.008);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(a*strength,t+.0005);v.gain.exponentialRampToValueAtTime(Math.max(.00011,a*strength*.19),t+d*.23);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(buses.sfx);o.start(t);o.stop(t+d+.01);}hiss(.015,.18*strength,9500,4500,delay,'highpass');}

 function play(k,e={}){if(!ctx||ctx.state!=='running'||settings.mute)return;try{switch(k){
 case 'invalid':tone(155,90,.12,.08,'triangle',0,'ui');break;
 case 'countdown':tone(780,780,.10,.075,'sine');break;
 case 'hover':tone(620,760,.055,.035,'sine',0,'ui');break;
 case 'click':tone(420,680,.11,.10,'triangle',0,'ui');break;
 case 'back':tone(480,240,.13,.08,'sine',0,'ui');break;
 case 'place':{let f=e.owner==='X'?220:440;tone(f*1.4,f,.15,.18,'triangle');tone(f*3,f*2,.06,.07);hiss(.055,.06,3500,900);break}
 case 'slide':hiss(.32,.10,900,4500,0,'bandpass');tone(180,480,.36,.10,'triangle');tone(660,330,.12,.09,'sine',.37);break;
 case 'expire':tone(520,95,.33,.09,'sine');hiss(.32,.045,2600,350);break;
 case 'item':tone(740,1100,.12,.07);tone(1100,1480,.13,.05,'sine',.055);break;
 case 'turn':tone(e.owner==='X'?330:495,e.owner==='X'?390:590,.09,.045);break;
 case 'blast':tone(115,32,.62,.36,'sine');hiss(.62,.42,6500,110);hiss(.28,.12,8000,1800,.12,'bandpass');break;
 case 'swap':tone(280,920,.42,.12,'triangle');tone(950,230,.42,.12,'sine',.04);hiss(.45,.09,1500,4000,0,'bandpass');break;
 case 'anchor':tone(140,420,.42,.13,'triangle');tone(280,840,.42,.06,'sine');chord([330,495,660],.29,.025,.09);tone(115,85,.22,.21,'triangle',.53);break;
 case 'seal':tone(180,65,.38,.22,'triangle');hiss(.18,.17,4200,450,.12);tone(740,370,.22,.10,'square',.29);break;
 case 'phantom':tone(220,440,.65,.11);tone(333,660,.68,.07,'sine',.02);hiss(.58,.10,400,2600,0,'bandpass');break;
 case 'coin':metalHit(0,.75,.28);metalHit(1.10,1,.36);metalHit(1.21,.65,.22);metalHit(1.29,.46,.16);metalHit(1.345,.32,.12);metalHit(1.385,.23,.09);metalHit(1.414,.15,.065);metalHit(1.435,.10,.05);break;
 case 'expand':for(let i=0;i<Math.min(11,e.row?.length||5);i++){let f=180*Math.pow(1.13,i);tone(f,f*1.5,.18,.09,'triangle',i*.045)}hiss(.47,.10,450,3200);break;
 case 'award':if(e.line?.length===5)chord([262,330,392,494,660],.20,.095,.11);break;
 case 'regionWin':chord([392,494,587],.34,.07,.13);break;
 case 'regionLoss':chord([330,247,165],.30,.08,.11);break;
 case 'matchWin':chord([262,330,392,523,659,784],.65,.095,.13);break;
 case 'matchLoss':chord([392,330,262,196],.54,.10,.12);break;
 case 'draw':chord([330,392],.32,.12,.10);break;
 case 'matched':chord([330,440,660],.25,.07,.10);break;
 }}catch{}}
 document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);
 document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&!b.disabled&&!b.closest('#macro,#micro')&&!['audioPreview','audioClose'].includes(b.id))play(/back|leave|exit/i.test(b.id)?'back':'click')},true);
 document.addEventListener('pointerover',ev=>{const b=ev.target.closest('button');if(b&&!b.disabled&&!b.closest('#macro,#micro')&&!b.contains(ev.relatedTarget))play('hover')});
 return {play,unlock,set,defaults,settings};
})();
function initAudioSettings(){const el=id=>document.getElementById(id),a=OoxxAudio,keys=['master','sfx','ui','music'];function paintRange(input){const min=+(input.min||0),max=+(input.max||100),val=+input.value;const pct=max===min?0:(val-min)/(max-min)*100;input.style.setProperty('--pct',pct+'%');let shift='0px';if(pct>=100)shift='6px';else if(pct<=0)shift='-6px';input.style.setProperty('--visual-shift',shift)}function sync(){for(const k of keys){const input=el('audio_'+k);input.value=a.settings[k];paintRange(input);el('audio_'+k+'_val').textContent=a.settings[k]+'%'}el('audio_mute').checked=a.settings.mute}for(const k of keys)el('audio_'+k).oninput=e=>{a.set(k,+e.target.value);paintRange(e.target);sync()};el('audio_mute').onchange=e=>a.set('mute',e.target.checked);el('audioReset').onclick=()=>{for(const [k,v] of Object.entries(a.defaults))a.set(k,v);sync()};el('audioPreview').onclick=async()=>{await a.unlock();a.play('blast')};for(const id of ['audioHome','audioBattle'])el(id).onclick=()=>{sync();el('audioDialog').showModal()};el('audioClose').onclick=()=>el('audioDialog').close();sync()}
