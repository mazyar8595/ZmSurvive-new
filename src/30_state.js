/* ---------- state ---------- */
let scene='menu',sel='rick',T=0;
let P,Z,BR,BL,BU,PA,PL,boss,cam,run,msg,intro,shake,flash,NP=[],endT=0,selLvl=1,camY=0;
let GR=[],AMB=[],slowT=0;
let shopFrom=false,PITS=[],ROOFS=[],LAD=[],SL=[],dlg=null,cine=null,chestS=null,grand=0,P2=null,zid=0,shopTab=0,shopPg=0,invTab=0,uiSel=null,lastBuy='';
const embers=[];for(let i=0;i<50;i++)embers.push({x:Math.random()*W,y:Math.random()*H,v:10+Math.random()*30,s:1+Math.random()*1.5});
const lay=[[],[],[]];{const r=rng(3);for(let L=0;L<3;L++){for(let i=0;i<24;i++)lay[L].push({x:i*80+r()*40,w:28+r()*50,h:[60,90,120][L]*(0.6+r()*0.9),w2:r()})}}
function mkP(kind,x,hp,med,ld){return{kind,x,y:GY,vx:0,vy:0,hp:hp||100,face:1,t:0,cd:0,hurt:0,down:false,dt:0,fire:0,onG:true,moving:false,step:0,mv:0,run:false,med:med||0,jb:0,rv:0,ax:0,ay:0,
 w:mkWeapons(ld||[wdef('colt'),null]),gc:0,cmb:0,ct:0,bf:{},cw:0,kn:0,kc:0,kt:0,dead:0}}
function PS(){return P2?[P,P2]:[P]}
function near(x){let b=null,d=1e9;for(const q of PS())if(!q.down){const e=Math.abs(q.x-x);if(e<d){d=e;b=q}}return b||P}
function allDown(){return PS().every(q=>q.down)}
function other(k){return k==='rick'?'negan':'rick'}
function useMed(pl){pl=pl||P;if(scene!=='play'||!pl||pl.down||pl.med<=0||pl.hp>=100)return;
 if(net.role==='client'&&pl===P){net.pm=1;return}
 pl.med--;pl.hp=Math.min(100,pl.hp+50);if(pl===P){SFX.med();msg={s:'+50 HP',t:1.2}}}
/* ---- surfaces: ground, pits, rooftops, steps ---- */
function groundAt(x){for(const p of PITS)if(x>p.x+3&&x<p.x+p.w-3)return p.floor;return GY}
function surfAt(x,y){let b=groundAt(x);for(const q of PL)if(x>q.x-2&&x<q.x+q.w+2&&q.y>=y-2&&q.y<b)b=q.y;return b}
function pitClamp(e){if(e.y>GY+3)for(const p of PITS)if(e.x>p.x-6&&e.x<p.x+p.w+6){e.x=Math.max(p.x+5,Math.min(p.x+p.w-5,e.x));break}}
