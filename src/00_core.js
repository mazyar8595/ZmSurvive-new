'use strict';
/* ================= ZmSurvive – Prototype v0.1 ================= */
let W=480;const WL=480,H=270,GY=224,TOTAL=200;let FLAG=4200,ARENA=2000,bossLvl=false,lvl=1;
const cv=document.getElementById('c'),g=cv.getContext('2d');
cv.width=W*2;cv.height=H*2;
function fit(){const iw=Math.max(1,innerWidth),ih=Math.max(1,innerHeight);const nw=Math.max(WL,Math.min(700,Math.round(H*iw/ih)));if(nw!==W){W=nw;cv.width=W*2;cv.height=H*2}const s=Math.min(iw/W,ih/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.style.left=(iw-W*s)/2+'px';cv.style.top=(ih-H*s)/2+'px'}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,200));fit();

const DIFFS=['EASY','NORMAL','HARD','NIGHTMARE'],HPM=[1,1.7,2.4,3.4],DMM=[.9,1.4,1.9,2.7],CNM=[1.1,1.6,2,2.6];
const CHARS={
 rick:{name:'SHERIFF COLE',desc:'REVOLVER',dmg:25,rate:.45,pel:1,spread:0,clip:6,reload:1.0,col:'#3d5f94',hat:1},
 negan:{name:'BRUISER',desc:'SHOTGUN x3',dmg:11,rate:.95,pel:3,spread:.16,clip:4,reload:1.3,col:'#262626',hat:0}};

/* ---------- save ---------- */
const DEF={char:'rick',diff:1,lvl:1,maxLvl:1,has:false,done:false,coins:0,medkits:1,rewards:[],bosses:0,kills:0,time:0,barrels:0,sound:true,ui:{},uis:1,wp:{own:{colt:{d:0,c:0,r:0}},b:''},skins:{own:[],gun:{},char:{}},prem:{knife:false,pack:false},story:{},allies:{},gifts:{}};
let SLOT=1;try{SLOT=Math.max(1,Math.min(10,+localStorage.getItem('zmsurvive_slot')||1))}catch(e){}
function slotKey(n){return n===1?'zmsurvive_save':'zmsurvive_save_'+n}
let save=loadSave();
function loadSave(){let o={};try{o=JSON.parse(localStorage.getItem(slotKey(SLOT))||'{}')}catch(e){}
 const s=Object.assign({},JSON.parse(JSON.stringify(DEF)),o);
 for(const k of ['wp','skins','prem'])s[k]=Object.assign({},JSON.parse(JSON.stringify(DEF[k])),o[k]||{});
 if(!s.wp.own||!s.wp.own.colt)s.wp.own=Object.assign({colt:{d:0,c:0,r:0}},s.wp.own||{});
 return s}
function persist(){try{localStorage.setItem(slotKey(SLOT),JSON.stringify(save))}catch(e){}}

/* ---------- audio ---------- */
let AC=null,musicT=null,nbuf=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate;nbuf=AC.createBuffer(1,n,n);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}catch(e){}}
 if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type,v,f2){if(!save.sound)return;const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),n=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);n.gain.setValueAtTime(v||.06,t);n.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(n);n.connect(a.destination);o.start(t);o.stop(t+d)}
function noise(d,v,fc){if(!save.sound)return;const a=ac();if(!a||!nbuf)return;const t=a.currentTime,s=a.createBufferSource(),f=a.createBiquadFilter(),n=a.createGain();s.buffer=nbuf;f.type='lowpass';f.frequency.value=fc||1500;n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(n);n.connect(a.destination);s.start(t);s.stop(t+d)}
const SFX={shot:()=>{noise(.12,.18,3000);tone(300,.1,'sawtooth',.05,80)},shotgun:()=>{noise(.25,.3,2200);tone(180,.2,'sawtooth',.08,50)},
 boom:()=>{noise(.8,.5,600);tone(80,.6,'sawtooth',.12,30)},jump:()=>tone(180,.14,'square',.04,420),step:()=>noise(.04,.04,900),
 hit:()=>tone(120,.12,'square',.05,70),hurt:()=>{tone(220,.2,'sawtooth',.08,90)},groan:()=>tone(95+Math.random()*30,.45,'sawtooth',.04,55),
 roar:()=>{tone(70,.9,'sawtooth',.14,35);noise(.6,.2,400)},med:()=>{tone(500,.1,'sine',.08);setTimeout(()=>tone(750,.15,'sine',.08),100)},
 cp:()=>{[440,554,659].forEach((f,i)=>setTimeout(()=>tone(f,.2,'triangle',.08),i*110))},empty:()=>tone(900,.03,'square',.03),
 laser:()=>{tone(1200,.14,'sawtooth',.04,200);tone(600,.1,'sine',.04,1400)},knife:()=>{tone(900,.06,'triangle',.04,1500)},swap:()=>{tone(300,.05,'square',.04);setTimeout(()=>tone(500,.06,'square',.04),60)},
 chest:()=>{[392,494,587,784].forEach((f,i)=>setTimeout(()=>tone(f,.35,'triangle',.08),i*140))},click:()=>tone(660,.04,'square',.03),
 dlg:(p)=>tone(180+((typeof p==='string'?p.length:(p||0))%6)*40+Math.random()*30,.04,'square',.018)};
SFX.scream=()=>tone(700,.45,'sawtooth',.05,260);
const CALM=[[110,0,131,0,98,0,123,0,110,0,147,0,98,0,87,0],[98,0,117,98,0,131,0,117,98,0,147,0,123,0,110,0],[82,0,0,98,0,82,0,110,0,0,98,0,82,0,73,0],[131,0,147,0,165,0,147,0,131,0,196,0,165,0,147,0]];
const PEACE=[262,0,330,0,392,0,330,0,294,0,349,0,440,0,392,0,262,0,330,0,392,0,523,0,440,0,392,0,330,0,294,0];
let mStep=0;
function music(k,seed){if(musicT)clearInterval(musicT);musicT=null;if(!k)return;let m;seed=seed|0;mStep=0;
 if(k==='peace'){/* gentle 4-chord loop (C G Am F): melody + arpeggio + pad + soft bass */
  const CH=[[262,330,392],[196,247,294],[220,262,330],[175,220,262]],ML=[[523,659,784,659,587,659,523,0],[494,587,784,587,494,587,392,0],[440,523,659,523,440,523,659,784],[523,440,349,440,523,0,440,0]];
  musicT=setInterval(()=>{const st=mStep++,bar=(st>>3)&3,b=st&7,ch=CH[bar];
   const ml=ML[bar][b];if(ml)tone(ml,.42,'triangle',.07);
   tone(ch[b%3]*2,.3,'sine',.035);
   if(b===0){ch.forEach(f=>tone(f,1.7,'sine',.035));tone(ch[0]/2,1.5,'triangle',.07)}
   if(b===4)tone(ch[0]/2,.7,'triangle',.05)},300);return}
 if(k==='calm')m={n:CALM[seed],ms:430,ty:'triangle',v:.07};
 else{const r=rng(seed*131+7),sc=[1,1.2,1.333,1.5,1.8,2],base=55*Math.pow(2,((seed*3)%12)/12),n=[];for(let i=0;i<16;i++)n.push(r()<.2?0:base*sc[(r()*6)|0]*(r()<.3?2:1));
  m={n,ms:Math.max(120,190-seed*3),ty:['sawtooth','square','triangle'][seed%3],v:.05}}
 let i=0;musicT=setInterval(()=>{const f=m.n[i++%m.n.length];if(f)tone(f,m.ms/1000*.9,m.ty,m.v)},m.ms)}

