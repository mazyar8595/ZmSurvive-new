/* ---------- input + touch buttons ---------- */
const K={};let aim={x:340,y:120},touchMode=false,jumpBuf=0,dragId=null;const ptrs={},TB={},FB={},AIMSENS=1.6;
let lastRun=0;
const BDEF={L:{x:40,y:228,r:25,c:'#6cf',g:'aL',n:'MOVE LEFT'},R:{x:98,y:228,r:25,c:'#6cf',g:'aR',n:'MOVE RIGHT'},RUN:{x:438,y:226,r:29,c:'#fb4',g:'run',n:'RUN (x2 = JUMP)'},
 MED:{x:382,y:240,r:21,c:'#5e7',g:'med',n:'MEDKIT'},REV:{x:334,y:240,r:21,c:'#f6a',g:'rev',n:'REVIVE'},SWAP:{x:438,y:166,r:23,c:'#c9f',g:'swap',n:'SWITCH GUN'},SHOP:{x:40,y:172,r:19,c:'#fc4',g:'shop',n:'SHOP / UPGRADE'},KNF:{x:386,y:188,r:21,c:'#f55',g:'knife',n:'KNIFE SPIN'},GRN:{x:338,y:190,r:22,c:'#fa3',g:'gren',n:'GRENADE'},LOAD:{x:40,y:128,r:19,c:'#7df',g:'load',n:'LOADOUT'}};
function bshift(){return scene==='play'?W-WL:0}
function bpos(id){const u=save.ui&&save.ui[id],d=BDEF[id],bx=u?u[0]:d.x;return{id,x:bx+(bx>WL/2?bshift():0),y:u?u[1]:d.y,r:d.r*(save.uis||1),c:d.c,g:d.g}}
function btnShown(id){if(id==='REV')return !!P2;if(id==='KNF')return !!(save.prem&&save.prem.knife);return true}
function BTNS(all){return Object.keys(BDEF).filter(id=>all||btnShown(id)).map(bpos)}
function hitBtn(p,all){let best=null,bd=1e9;for(const b of BTNS(all)){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<=b.r+6&&d<bd){bd=d;best=b}}return best}
function drawBtnGlyph(gl,r,col){g.save();g.strokeStyle=col;g.fillStyle=col;g.lineWidth=r*.17;g.lineCap='round';g.lineJoin='round';const k=r*.5;
 if(gl==='aL'||gl==='aR'){const d=gl==='aL'?-1:1;g.beginPath();g.moveTo(-d*k*.55,-k);g.lineTo(d*k*.65,0);g.lineTo(-d*k*.55,k);g.stroke()}
 else if(gl==='run'){for(let i=0;i<2;i++){g.beginPath();g.moveTo(-k*.9+i*k*.8,-k);g.lineTo(-k*.1+i*k*.8,0);g.lineTo(-k*.9+i*k*.8,k);g.stroke()}g.lineWidth=r*.1;g.beginPath();g.moveTo(-k*1.3,-k*.5);g.lineTo(-k*1.0,-k*.5);g.moveTo(-k*1.3,k*.5);g.lineTo(-k*1.0,k*.5);g.stroke()}
 else if(gl==='med'){rrp(-k*1.1,-k*.85,k*2.2,k*1.7,k*.3);g.stroke();g.fillRect(-k*.18,-k*.5,k*.36,k);g.fillRect(-k*.5,-k*.18,k,k*.36)}
 else if(gl==='rev'){g.beginPath();g.moveTo(0,k*.95);g.bezierCurveTo(-k*1.5,-k*.1,-k*.9,-k*1.1,0,-k*.4);g.bezierCurveTo(k*.9,-k*1.1,k*1.5,-k*.1,0,k*.95);g.stroke();g.lineWidth=r*.12;g.beginPath();g.moveTo(-k*.35,0);g.lineTo(k*.35,0);g.moveTo(0,-k*.35);g.lineTo(0,k*.35);g.stroke()}
 else if(gl==='swap'){g.beginPath();g.arc(0,0,k*.85,.3,Math.PI-.4);g.stroke();g.beginPath();g.moveTo(-k*.95,k*.4);g.lineTo(-k*.6,k*.95);g.lineTo(-k*.2,k*.45);g.stroke();g.beginPath();g.arc(0,0,k*.85,Math.PI+.3,-.4);g.stroke();g.beginPath();g.moveTo(k*.95,-k*.4);g.lineTo(k*.6,-k*.95);g.lineTo(k*.2,-k*.45);g.stroke()}
 else if(gl==='gren'){g.beginPath();g.arc(0,k*.2,k*.8,0,6.3);g.stroke();g.beginPath();g.moveTo(-k*.3,-k*.55);g.lineTo(k*.3,-k*.55);g.lineTo(k*.2,-k*.95);g.lineTo(k*.7,-k*1.1);g.stroke();g.beginPath();g.moveTo(-k*.4,k*.1);g.lineTo(k*.4,k*.1);g.stroke()}
 else if(gl==='shop'){g.beginPath();g.arc(0,0,k*.95,0,6.3);g.stroke();g.font='bold '+Math.round(k*1.5)+'px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,1)}
 else if(gl==='load'){g.beginPath();g.moveTo(-k*1.1,-k*.15);g.lineTo(k*.5,-k*.15);g.lineTo(k*.5,-k*.55);g.lineTo(k*1.1,-k*.55);g.lineTo(k*1.1,k*.2);g.lineTo(-k*.2,k*.2);g.lineTo(-k*.4,k*.95);g.lineTo(-k*.85,k*.95);g.lineTo(-k*.7,k*.2);g.lineTo(-k*1.1,k*.2);g.closePath();g.stroke()}
 else if(gl==='knife'){g.beginPath();g.arc(0,k*.1,k*.85,Math.PI*1.05,Math.PI*1.95);g.stroke();g.beginPath();g.moveTo(k*.8,-k*.65);g.quadraticCurveTo(k*1.2,-k*.2,k*.7,k*.25);g.stroke();g.beginPath();g.arc(-k*.55,-k*.55,k*.28,0,6.3);g.stroke()}
 g.restore()}
function drawButton(b,pressed,edit){
 g.save();g.translate(b.x,b.y);const r=b.r*(pressed?.93:1);
 if(edit){g.setLineDash([3,3]);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1;g.beginPath();g.arc(0,0,r+4,0,6.3);g.stroke();g.setLineDash([])}
 const gr=g.createRadialGradient(-r*.3,-r*.4,r*.1,0,0,r);gr.addColorStop(0,pressed?'rgba(70,70,90,.85)':'rgba(46,48,64,.62)');gr.addColorStop(1,'rgba(8,8,16,.8)');
 g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,6.3);g.fill();
 g.shadowColor=b.c;g.shadowBlur=pressed?14:6;g.strokeStyle=b.c;g.lineWidth=pressed?2.6:1.8;g.beginPath();g.arc(0,0,r-1,0,6.3);g.stroke();g.shadowBlur=0;
 g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.beginPath();g.arc(0,0,r-5,Math.PI*1.1,Math.PI*1.7);g.stroke();
 drawBtnGlyph(b.g,r,pressed?'#fff':b.c);g.restore()}
const kb=e=>e.code;
addEventListener('keydown',e=>{K[e.code]=1;ac();if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat){const n=performance.now();if(n-lastRun<320)jumpBuf=.12;lastRun=n}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();
 if(e.code==='KeyW'||e.code==='Space'||e.code==='ArrowUp')jumpBuf=.12;if(e.code==='KeyH')useMed();if(e.code==='KeyE')K.rv=1;
 if(e.repeat)return;if(dlg&&(e.code==='Space'||e.code==='Enter'||e.code==='KeyE')){dlgAdvance();return}if(e.code==='Tab'){if(ov==='loadout')escKey();else openLoadout('')}if(ov)return;if(e.code==='KeyQ'||e.code==='KeyR')doSwap();if(e.code==='Digit1')doSwap(0);if(e.code==='Digit2')doSwap(1);if(e.code==='KeyF')doKnife();if(e.code==='KeyB')openShop();if(e.code==='KeyG')doGren();
 if(e.code==='Escape')escKey()});
addEventListener('keyup',e=>{K[e.code]=0;if(e.code==='KeyE')K.rv=0});
function gp(e){const r=cv.getBoundingClientRect();let x=(e.clientX-r.left)*W/r.width;if(scene!=='play')x-=(W-WL)/2;return{x,y:(e.clientY-r.top)*H/r.height}}
function inB(b,p){return p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h}
function tapBtn(b){FB[b.id]=.16;SFX.click();
 if(b.id==='RUN'){const n=performance.now();if(n-lastRun<320)jumpBuf=.12;lastRun=n}
 else if(b.id==='MED')useMed();else if(b.id==='SWAP')doSwap();else if(b.id==='SHOP')openShop();else if(b.id==='LOAD')openLoadout('');else if(b.id==='KNF')doKnife();else if(b.id==='GRN')doGren()}
cv.addEventListener('pointerdown',e=>{ac();e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
 const p=gp(e);p.touch=e.pointerType==='touch';if(p.touch)touchMode=true;p.role='';ptrs[e.pointerId]=p;
 if(scene!=='play'){mouse=p;menuClick(p);return}
 if(ov){ovClick(p);return}
 if(pauseHit(p)){openPause();return}
 if(dlg){dlgAdvance();return}
 if(pillHit(p))return;
 if(!p.touch){if(touchMode){const b=hitBtn(p);if(b){p.role='btn';tapBtn(b);return}}aim={x:p.x,y:p.y};p.role='mouse';return}
 const b=hitBtn(p);if(b){p.role='btn';tapBtn(b);return}
 p.role='aim';p.lx=p.x;p.ly=p.y});
cv.addEventListener('pointermove',e=>{const p=gp(e);mouse=p;const o=ptrs[e.pointerId];
 if(scene==='uiedit'&&dragId){save.ui[dragId]=[Math.round(Math.max(20,Math.min(WL-20,p.x))),Math.round(Math.max(20,Math.min(H-20,p.y)))];return}
 if(e.pointerType!=='touch'){if(scene==='play')aim={x:p.x,y:p.y};return}
 if(!o)return;
 if(o.role==='aim'){aim={x:Math.max(0,Math.min(W,aim.x+(p.x-o.lx)*AIMSENS)),y:Math.max(0,Math.min(H,aim.y+(p.y-o.ly)*AIMSENS))};o.lx=p.x;o.ly=p.y}
 o.x=p.x;o.y=p.y});
const up=e=>{delete ptrs[e.pointerId];if(dragId){dragId=null;persist()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());
let mouse={x:0,y:0};

