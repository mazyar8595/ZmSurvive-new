/* ---------- HUD + dialogue ---------- */
function wrapTxt(s,n){const out=[];let l='';for(const w of s.split(' ')){if((l+' '+w).trim().length>n){out.push(l);l=w}else l=(l+' '+w).trim()}if(l)out.push(l);return out}
const SPS={COLE:'rick',BRUISER:'negan',MARA:'mara',DUTCH:'dutch',LENA:'lena',SAM:'sam'};
function drawDlg(){const L=dlg.lines[dlg.i],sp=L[0],str=L[1],y0=H-70;
 g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,W,H);
 g.save();rrp(14,y0,W-28,60,8);g.fillStyle='rgba(12,10,20,.92)';g.fill();g.strokeStyle=SPK[sp]||'#fff';g.lineWidth=1.6;g.stroke();g.clip();
 g.fillStyle='rgba(255,255,255,.06)';g.fillRect(14,y0,62,60);
 g.save();g.beginPath();g.rect(14,y0,62,60);g.clip();drawChar(45,y0+118,{face:1,kind:SPS[sp]||'npc0',sc:2.3,noGun:true,moving:false,ph:0,shake:false,st:STY[SPS[sp]||'npc0']});g.restore();
 g.restore();
 txt(sp,84,y0+5,8,SPK[sp]||'#fff');
 const shown=str.slice(0,dlg.n),ls=wrapTxt(shown,62);ls.forEach((t,i)=>txt(t,84,y0+18+i*11,8,'#f4efe4'));
 if(dlg.n>=str.length&&((T*2)|0)%2)txt('TAP / SPACE  >',W-24,y0+48,7,'#aaa','right');
 txt('SUBTITLES',W-20,y0-9,6,'#777','right',0)}
function drawBar(x,y,w,h,p,c,bg){rrp(x,y,w,h,h/2);g.fillStyle=bg||'#000';g.fill();if(p>0){g.save();rrp(x,y,w,h,h/2);g.clip();g.fillStyle=c;g.fillRect(x,y,w*Math.max(0,Math.min(1,p)),h);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y,w*Math.max(0,Math.min(1,p)),h/2.5);g.restore()}g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.8;rrp(x,y,w,h,h/2);g.stroke()}
function drawWeaponPanel(){for(let i=0;i<2;i++){const w=P.w[i];if(!w)continue;const act=P.cw===i,y=40+i*24,d=w.def;
  rrp(8,y,150,21,5);g.fillStyle=act?'rgba(20,24,40,.85)':'rgba(0,0,0,.45)';g.fill();g.strokeStyle=act?'#e8c030':'rgba(255,255,255,.2)';g.lineWidth=act?1.5:.8;g.stroke();
  txt(String(i+1),13,y+6,8,act?'#e8c030':'#777');txt(d.n,24,y+2,6,act?'#fff':'#999',0);
  const n=Math.min(d.clip,30),pw=Math.min(5,100/n);for(let k=0;k<n;k++)R(24+k*pw,y+12,Math.max(1,pw-1),6,w.rl>0?'#444':(k<Math.ceil(w.ammo*n/d.clip)?(d.energy||'#e8c030'):'#333'));
  txt(w.rl>0?'RELOAD':w.ammo+'/'+d.clip,152,y+11,6,w.rl>0?'#ff7050':'#bbb','right',0)}}
function drawHUD(){
 const ch=CHARS[P.kind],bs=boss&&boss.dead<=0;
 drawPauseBtn();txt(ch.name,32,5,8,'#fff');drawBar(32,16,92,9,P.hp/100,P.hp>35?'#3ad060':'#e03030');
 for(let i=0;i<2;i++){rr(120+i*0,0,0,0,0,'#000',0);rrp(8+i*20,28,16,10,2);g.fillStyle='#000';g.fill();if(i<P.med){g.fillStyle='#e8e8e8';g.fillRect(9+i*20,29,14,8);g.fillStyle='#d02020';g.fillRect(15+i*20,30,2,6);g.fillRect(13+i*20,32,6,2)}}
 drawWeaponPanel();
 {const gc=P.gc>0?Math.ceil(P.gc)+'s':'READY';txt('GRENADE [G]: '+gc,8,92-(P2?0:0)+ (P2?30:0),6,P.gc>0?'#999':'#ffb050',0);
  if(P.cmb>=3){txt(P.cmb+' STREAK  x'+(1+Math.min(1,P.cmb/40)).toFixed(2),W/2,70,9,'#ffb030','center')}
  let by=100+(P2?30:0);for(const k in P.bf)if(P.bf[k]>0){txt(k.toUpperCase()+' '+Math.ceil(P.bf[k])+'s',8,by,7,k==='rage'?'#ff6a50':k==='haste'?'#ffe060':'#6ac8ff',0);by+=9}}
 txt('$'+save.coins,W-8,6,9,'#e8c030','right');txt('KILLS '+run.kills,W-8,18,8,'#ddd','right');txt(DIFFS[save.diff],W-8,29,7,'#aaa','right');
 if(run.coins)txt('+'+run.coins+' this run',W-8,39,6,'#a89040','right',0);
 txt(lvl>=TOTAL?'HAVEN CITY':'CHECKPOINT '+lvl+' / '+TOTAL,W/2,bs?1:5,8,'#e8d8c0','center');
 if(!bs&&!bossLvl&&lvl<TOTAL){drawBar(W/2-60,16,120,4,P.x/FLAG,'#c8a040')}
 if(bs){const bw=230;drawBar(W/2-bw/2,10,bw,10,boss.hp/boss.max,['#c03030','#d07020','#a030b0','#ff2010'][boss.ph]);
  txt(boss.name+'  -  PHASE '+(boss.ph+1),W/2,22,8,'#fff','center');
  if(boss.grand){const a=zoneFor(boss,0);txt('P1 (RED): AIM AT THE '+a.toUpperCase()+(P2?'    P2 (BLUE): '+zoneFor(boss,1).toUpperCase():''),W/2,33,6,'#ffd0a0','center')}}
 if(msg)txt(msg.s,W/2,58,10,'#ffe060','center');
 {const t=target(aim.x+cam,aim.y+camY),c=t?'#ff3030':'#ffffff',x=Math.round(aim.x),y=Math.round(aim.y);
  g.strokeStyle=c;g.lineWidth=1.4;g.beginPath();g.arc(x,y,5,0,6.3);g.moveTo(x-9,y);g.lineTo(x-3,y);g.moveTo(x+3,y);g.lineTo(x+9,y);g.moveTo(x,y-9);g.lineTo(x,y-3);g.moveTo(x,y+3);g.lineTo(x,y+9);g.stroke()}
 if(touchMode&&run.time<15){g.globalAlpha=.3;txt('DRAG HERE TO AIM',W/2+30,130,9,'#fff','center',0);g.globalAlpha=1}
 if(touchMode&&!restNow()){for(const b of BTNS(false))drawButton(b,!!TB[b.id]||FB[b.id]>0,false)}
 else txt('A/D move  SHIFT run (x2 = jump)  Q/R swap gun  TAB loadout  ESC pause  H medkit  E revive'+(save.prem.knife?'  F knife':'')+'  MOUSE aim',W/2,H-11,7,'#887','center',0);
 if(intro&&intro.t>0){R(0,0,W,40,'#000');R(0,H-40,W,40,'#000');txt(intro.a,W/2,H-34,12,'#ff6030','center');txt(intro.b,W/2,H-18,8,'#ddd','center')}
 if(P2){txt(CHARS[P2.kind].name,8,92,7,'#9cf');drawBar(8,101,70,6,P2.hp/100,P2.down?'#e03030':'#3a9ad0');if(P2.down)txt('DOWN '+Math.max(0,Math.ceil(35-P2.dt))+'s',84,99,7,'#f66');
  for(const q of PS())if(q.down){const sx=q.x-cam,sy=q.y-camY*0;drawBar(sx-14,q.y-30+(-camY),28,4,Math.min(1,q.rv/2),'#40e080');}
  if(!P.down&&P2.down&&Math.abs(P.x-P2.x)<36)txt(P.med>0?'HOLD E / REVIVE BUTTON  (COSTS 1 MEDKIT)':'NO MEDKIT TO REVIVE',W/2,76,8,'#ffe060','center')}
 if(P.down){g.fillStyle='rgba(120,0,0,.35)';g.fillRect(0,0,W,H);const w=P2&&!P2.down;txt(w?'DOWN - WAIT FOR REVIVE':'YOU ARE DOWN',W/2,100,16,'#ff4040','center');if(w)txt('RESPAWN IN '+Math.max(0,Math.ceil(35-P.dt))+'s  (NO MEDKITS)',W/2,122,9,'#ffd0d0','center')}
 drawRest();
 if(dlg)drawDlg()}

/* ---- rest-at-campfire UI ---- */
function restPills(){if(!restNow())return[];return[{id:'shop',s:'SHOP / UPGRADE  (B)',x:W/2-75,y:110,w:150,h:20},{id:'cont',s:net.role==='client'?'WAITING FOR HOST...':'CONTINUE  >  (ENTER)',x:W/2-75,y:136,w:150,h:24,en:net.role!=='client'}]}
function drawRest(){if(!restNow())return;const t=T;
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,0,W,H);
 txt('CHECKPOINT '+lvl+' REACHED',W/2,66,12,'#ffd070','center');txt('Rest at the campfire. Health is recovering.',W/2,82,8,'#f0e0c8','center');
 if(run.rank)txt('RANK '+run.rank+'   KILLS '+run.kills+'   COINS +'+run.coins,W/2,96,8,'#e8c090','center');
 for(const p of restPills()){const en=p.en!==false,hot=en&&inB(p,mouse);rrp(p.x,p.y,p.w,p.h,5);g.fillStyle=en?(hot?'#8a4a14':'#5a2a0c'):'#2a2018';g.fill();g.strokeStyle=en?'#ffb050':'#555';g.lineWidth=1.2;g.stroke();txt(p.s,p.x+p.w/2,p.y+p.h/2-4,8,en?'#fff2d0':'#888','center')}}
function pillHit(p){for(const b of restPills())if(b.en!==false&&inB(b,p)){if(b.id==='cont')restContinue();else openShop();SFX.click();return true}return false}
addEventListener('keydown',e=>{if(e.repeat||scene!=='play'||dlg||ov)return;if(e.code==='Enter')restContinue();else if(e.code==='KeyB')openShop()});

const PB={x:4,y:3,w:22,h:22};
function pauseHit(p){return !ov&&scene==='play'&&p.x>=PB.x-3&&p.x<=PB.x+PB.w+3&&p.y>=PB.y-3&&p.y<=PB.y+PB.h+3}
function drawPauseBtn(){const hot=!ov&&inB(PB,mouse);g.save();rrp(PB.x,PB.y,PB.w,PB.h,6);g.fillStyle=hot?'rgba(120,50,30,.85)':'rgba(10,10,20,.6)';g.fill();g.strokeStyle=hot?'#ffb050':'rgba(255,255,255,.5)';g.lineWidth=1.3;g.stroke();g.fillStyle='#fff';g.fillRect(PB.x+7,PB.y+6,3.2,10);g.fillRect(PB.x+12,PB.y+6,3.2,10);g.restore()}
