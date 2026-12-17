/* ---------- weapons, skins, economy and combat ---------- */
const WP={
 colt:{n:'COLT 1911',cls:'pistol',dmg:26,rate:.4,pel:1,spread:.01,clip:7,rl:1.0,spd:470,life:.9,price:0,info:'Reliable sidearm. Always in slot 1.'},
 hunter:{n:'HUNTING RIFLE',cls:'sniper',dmg:95,rate:1.05,pel:1,spread:0,clip:5,rl:1.6,spd:720,life:1.2,price:600,info:'Slow, heavy single shots.'},
 pump:{n:'PUMP SHOTGUN',cls:'shotgun',dmg:13,rate:.85,pel:5,spread:.2,clip:6,rl:1.8,spd:430,life:.42,price:800,info:'Five pellets, short range.'},
 smg:{n:'SMG-9',cls:'auto',dmg:10,rate:.085,pel:1,spread:.06,clip:30,rl:1.5,spd:480,life:.75,price:1300,info:'Fast spray.'},
 ar:{n:'ASSAULT RIFLE',cls:'auto',dmg:17,rate:.11,pel:1,spread:.03,clip:30,rl:1.9,spd:560,life:.95,price:2000,info:'Accurate full auto.'},
 lever:{n:'LEVER RIFLE',cls:'sniper',dmg:70,rate:.5,pel:1,spread:.005,clip:8,rl:2.0,spd:650,life:1.1,price:2600,info:'Quick marksman rifle.'},
 combat:{n:'COMBAT SHOTGUN',cls:'shotgun',dmg:15,rate:.5,pel:6,spread:.24,clip:8,rl:2.2,spd:440,life:.45,price:3400,info:'Rapid six-pellet blasts.'},
 lmg:{n:'LIGHT MACHINE GUN',cls:'auto',dmg:20,rate:.08,pel:1,spread:.045,clip:60,rl:3.2,spd:560,life:.95,price:4600,info:'Huge magazine.'},
 amr:{n:'ANTI-MATERIAL RIFLE',cls:'sniper',dmg:280,rate:1.5,pel:1,spread:0,clip:4,rl:2.6,spd:900,life:1.3,pierce:3,price:6000,info:'Pierces through 3 zombies.'},
 mini:{n:'MINIGUN',cls:'auto',dmg:14,rate:.045,pel:1,spread:.07,clip:120,rl:4,spd:560,life:.9,price:8000,info:'Bullet storm.'},
 plasma:{n:'PLASMA RIFLE',cls:'auto',energy:'#46d8ff',dmg:26,rate:.09,pel:1,spread:.03,clip:45,rl:1.4,spd:620,life:1,prem:'pack',info:'SPACE PACK. Energy bolts.'},
 ion:{n:'ION RAILGUN',cls:'sniper',energy:'#ff4af0',dmg:340,rate:1.0,pel:1,spread:0,clip:6,rl:1.4,spd:1000,life:1.3,pierce:6,prem:'pack',info:'SPACE PACK. Pierces a whole horde.'},
 nova:{n:'NOVA SCATTER',cls:'shotgun',energy:'#ffd040',dmg:22,rate:.45,pel:8,spread:.32,clip:10,rl:1.3,spd:520,life:.5,prem:'pack',info:'SPACE PACK. Eight energy pellets.'}};
const SLOTB=['hunter','pump','smg','ar','lever','combat','lmg','amr','mini','plasma','ion','nova'];
const GIFTS={20:'smg',40:'pump',60:'ar',80:'hunter',100:'lever',120:'combat',140:'lmg',160:'amr',180:'mini'};
const SIG={rick:'hunter',negan:'pump'};
const GSK={rust:{n:'Rusty Barrel',r:'COMMON',bc:'#e8c070',tn:'#8a5a30'},camo:{n:'Jungle Camo',r:'COMMON',bc:'#c8f090',tn:'#4a6a3a'},
 ice:{n:'Frostbite',r:'RARE',bc:'#9ae8ff',tn:'#6ab0d0'},neon:{n:'Neon Pulse',r:'RARE',bc:'#ff6af0',tn:'#c040c0'},
 gold:{n:'Golden Age',r:'EPIC',bc:'#ffe060',tn:'#d8b030',trail:'#ffe060'},void:{n:'Void Walker',r:'EPIC',bc:'#b080ff',tn:'#5a30a0',trail:'#b080ff'},
 grave:{n:'Gravedigger Hellfire',r:'LEGENDARY',bc:'#ff7a30',tn:'#8a3a10',trail:'#ff5a10',fx:'ember'},swamp:{n:'Swamp Mother Toxic',r:'LEGENDARY',bc:'#a0ff40',tn:'#3a7a20',trail:'#80ff30',fx:'toxic'},
 bone:{n:'Graverobber Bone',r:'EPIC',bc:'#e8e0c8',tn:'#8a8470',trail:'#e8e0c8'},moss:{n:'Bog Witch Moss',r:'EPIC',bc:'#8aff90',tn:'#2a6a3a',trail:'#8aff90'},rivet:{n:'Sentry Rivet',r:'EPIC',bc:'#ffa040',tn:'#6a6a7a',trail:'#ffa040'},shade:{n:'Bone Prince Shade',r:'EPIC',bc:'#e0b0ff',tn:'#4a2a7a',trail:'#e0b0ff'},
 iron:{n:'Iron Warden Plasma',r:'LEGENDARY',bc:'#ff4050',tn:'#7a7a88',trail:'#ff3040',fx:'spark'},king:{n:'Dead King Soul',r:'LEGENDARY',bc:'#d0a0ff',tn:'#6a3aa0',trail:'#c080ff',fx:'soul'}};
const CSK={cole1:{n:'Night Patrol',k:'rick',r:'EPIC',o:{shirt:'#2f3a52',shirt2:'#1f283c',pants:'#22252e',pants2:'#181a22'}},cole2:{n:'Desert Marshal',k:'rick',r:'EPIC',o:{shirt:'#b89a6a',shirt2:'#8a7048',pants:'#6a5a3a',pants2:'#4a3e28'}},
 cole3:{n:'Crimson Deputy',k:'rick',r:'LEGENDARY',o:{shirt:'#8a2a2a',shirt2:'#661c1c',pants:'#2a2a32',pants2:'#1c1c22',hat:{c:'#2a2a30',c2:'#1a1a20',band:'#e8c030',star:1}}},
 brui1:{n:'Arctic Raider',k:'negan',r:'EPIC',o:{shirt:'#d8dce8',shirt2:'#a8aec0',scarf:'#4a6ab0'}},brui2:{n:'Toxic Hunter',k:'negan',r:'EPIC',o:{shirt:'#2c4a2a',shirt2:'#1c321c',scarf:'#b0e030'}},
 brui3:{n:'Phantom',k:'negan',r:'LEGENDARY',o:{shirt:'#1a1a2a',shirt2:'#0e0e18',scarf:'#8a40e0',cap:'#1a1a2a'}}};
const GRAND={25:{k:1,sk:'bone',v:1,n:'THE GRAVEROBBER',hue:200},50:{k:1,sk:'grave'},75:{k:2,sk:'moss',v:1,n:'THE BOG WITCH',hue:-70},100:{k:2,sk:'swamp'},125:{k:3,sk:'rivet',v:1,n:'THE IRON SENTRY',hue:170},150:{k:3,sk:'iron'},175:{k:4,sk:'shade',v:1,n:'THE BONE PRINCE',hue:95},199:{k:4,sk:'king'}};
function wlv(key){return save.wp.own[key]||{d:0,c:0,r:0}}
function wdef(key,lv,skk){lv=lv||wlv(key);skk=(skk===undefined||skk===null)?save.skins.gun[key]:skk;const b=WP[key],sk=GSK[skk];
 return Object.assign({key,sk:skk||''},b,{dmg:b.dmg*(1+.12*lv.d),clip:Math.round(b.clip*(1+.12*lv.c)),rl:Math.max(.45,b.rl*(1-.09*lv.r)),bc:sk?sk.bc:(b.energy||null),tn:sk?sk.tn:null,trail:sk&&sk.trail||b.energy||null,fx:sk&&sk.fx||null})}
function upCost(key,stat){const lv=wlv(key)[stat];if(lv>=5)return 0;const b=WP[key],base=b.price?b.price*.2:200;return Math.round(base*(lv+1)*(1+(lv+1)*.25)/10)*10}
function upgrade(key,stat){const c=upCost(key,stat);if(!c||save.coins<c)return false;save.coins-=c;save.wp.own[key][stat]++;persist();SFX.cp();return true}
function ensureWeapons(){if(!save.wp.own.colt)save.wp.own.colt={d:0,c:0,r:0};
 if(!save.wp.b||!save.wp.own[save.wp.b]){const s=SIG[save.char];if(!save.wp.own[s])save.wp.own[s]={d:0,c:0,r:0};save.wp.b=s}
 if(WP[save.wp.b].prem&&!save.prem.pack){save.wp.b=SIG[save.char]}
 if(!save.wp.a||!WP[save.wp.a]||!save.wp.own[save.wp.a]||(WP[save.wp.a].prem&&!save.prem.pack))save.wp.a='colt';
 if(save.wp.a===save.wp.b){const o=Object.keys(save.wp.own).find(k=>k!==save.wp.b&&WP[k]&&!(WP[k].prem&&!save.prem.pack));save.wp.a=o||'colt';if(save.wp.a===save.wp.b)save.wp.b=SIG[save.char]}persist()}
function myLoad(){ensureWeapons();return[wdef(save.wp.a||'colt'),wdef(save.wp.b)]}
function mkWeapons(ld){return ld.map(d=>d?{key:d.key,def:d,ammo:d.clip,rl:0}:null)}
function curW(pl){return pl.w[pl.cw]||pl.w[0]}
function giveGift(l){const k=GIFTS[l];if(!k||save.gifts[l])return null;save.gifts[l]=1;let msg;
 if(save.wp.own[k]){save.coins+=300;msg='+300 coins (already owned '+WP[k].n+')'}else{save.wp.own[k]={d:0,c:0,r:0};msg='NEW GUN: '+WP[k].n}
 persist();return msg}
const COINV={norm:5,fast:6,strong:10,giant:40,spit:8,crawler:5,bloater:12,jumper:8,armored:14,screamer:14};
function moon(){return !bossLvl&&lvl<TOTAL&&lvl%7===0}
function award(pl,n,why){if(!pl)return;n=Math.round(n*(moon()?1.5:1));if(pl===P||net.role==='client'){save.coins+=n;run.coins+=n}else netNow({k:'coin',n:n,m:why||''})}
function pidx(pl){return pl===P?0:1}
/* ---- damage ---- */
function hurtP(d,pl){pl=pl||P;if(pl.down||pl.hurt>0)return;if(pl.bf&&pl.bf.shield>0){pl.hurt=.2;return}pl.hp-=d*DMM[save.diff];if(pl===P&&run)run.hits=(run.hits||0)+d*DMM[save.diff];pl.cmb=0;pl.hurt=.45;if(pl===P){SFX.hurt();shake=Math.max(shake,.15)}
 if(pl.hp<=0){pl.hp=0;pl.down=true;pl.dt=0;pl.rv=0;pl.kn=0;if(allDown())music(null)}}
function fxBoom(x,y){SFX.boom();shake=.5;flash=.25;
 for(let i=0;i<40;i++){const a=Math.random()*6.28,s=30+Math.random()*120;PA.push({x:x,y:y-10,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:.5+Math.random()*.8,c:['#ff9020','#ffd040','#d03010','#444'][i%4],s:2+Math.random()*3})}}
function fxBurst(x,y){SFX.boom();shake=Math.max(shake,.25);
 for(let i=0;i<24;i++){const a=Math.random()*6.28,sp=30+Math.random()*90;PA.push({x:x,y:y-18,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-30,l:.5+Math.random()*.5,c:['#9ab84a','#d8f070','#6a8a2a'][i%3],s:2+Math.random()*3})}}
function explode(b){if(b.hp<=0)return;if(b.sup){openSup(b);return}b.hp=0;save.barrels++;fxBoom(b.x,b.y);netEv({k:'boom',x:b.x,y:b.y});
 for(const z of Z)if(z.dead<=0&&Math.abs(z.x-b.x)<62&&Math.abs(z.y-b.y)<60)dmgZ(z,140,0,P);
 if(boss&&boss.dead<=0&&boss.tr<=0&&Math.abs(boss.x-b.x)<70*boss.sc)dmgB(80,'any',-1);
 for(const q of PS())if(Math.abs(q.x-b.x)<46&&Math.abs(q.y-b.y)<50&&!q.down)hurtP(30,q);
 for(const o of BR)if(o.hp>0&&Math.abs(o.x-b.x)<70)setTimeout(()=>explode(o),120)}
function popup(x,y,s,c){PA.push({x:x,y:y,vx:0,vy:-26,l:.9,c:c||'#ffe060',s:6,g:0,tx:s})}
function dmgZ(z,d,dir,pl,hs){if(z.dead>0)return;if(hs){popup(z.x,z.y-z.bh-6,'HEADSHOT','#ff5a3a');shake=Math.max(shake,.06)}if(z.t==='armored'&&dir!==0&&dir*z.f<0){d*=.35;PA.push({x:z.x+z.f*8,y:z.y-28,vx:-z.f*40,vy:-30,l:.2,c:'#ffe890',s:2})}
 z.hp-=d;z.hurt=.15;z.aggro=true;z.x+=dir*2/z.sc;SFX.hit();
 for(let i=0;i<5;i++)PA.push({x:z.x,y:z.y-28,vx:dir*(20+Math.random()*50)+(Math.random()-.5)*30,vy:-30-Math.random()*40,l:.4+Math.random()*.3,c:'#8a1010',s:2});
 if(z.hp<=0){z.dead=.01;run.kills++;save.kills++;const kp=pl||P;kp.ct=2.4;kp.cmb=(kp.cmb||0)+1;const cm=1+Math.min(1,kp.cmb/40);award(kp,(COINV[z.t]||5)*1.4*(1+lvl/70)*cm*(hs?1.5:1));
  if(kp.cmb%10===0){popup(kp.x,kp.y-60,kp.cmb+' KILL STREAK!  x'+cm.toFixed(2),'#ffb030');SFX.cp()}
  if(Math.random()<.035)giveBuff(kp,['rage','haste','shield'][Math.random()*3|0]);
  if(z.t==='bloater')burst(z)}}
const BFN={rage:'RAGE - DOUBLE DAMAGE',haste:'FRENZY - DOUBLE FIRE RATE + SPEED',shield:'SHIELD - NO DAMAGE'};
function giveBuff(pl,t){if(!pl||pl.down)return;if(!pl.bf)pl.bf={};pl.bf[t]=t==='shield'?5:10;const s=BFN[t]+'  (+'+pl.bf[t]+'s)';if(pl===P)msg={s:s,t:2.2};else netNow({k:'msg',s:s,t:2.2});SFX.cp()}
function openSup(b){b.hp=0;SFX.cp();PA.push(...[0,1,2,3,4,5].map(i=>({x:b.x,y:b.y-14,vx:(i-2.5)*22,vy:-70,l:.7,c:'#8aff8a',s:3})));netEv({k:'sup',x:b.x,y:b.y});
 const r=Math.random();
 if(r<.4){const n=Math.round(40+lvl*.6);for(const q of PS())award(q,n,'');popup(b.x,b.y-26,'+'+n+' COINS','#e8c030')}
 else if(r<.62){for(const q of PS())if(q.med<2){q.med++;if(q===P)save.medkits=P.med;else net.p2med=q.med}popup(b.x,b.y-26,'+1 MEDKIT','#5ef080')}
 else if(r<.82){giveBuff(near(b.x),['rage','haste','shield'][Math.random()*3|0]);for(const q of PS())if(q!==near(b.x))giveBuff(q,'haste')}
 else{for(const q of PS()){q.gc=0;for(const w of q.w)if(w){w.ammo=w.def.clip;w.rl=0}}popup(b.x,b.y-26,'AMMO + GRENADE','#9ad0ff')}}
function throwGren(pl,ax,ay){if(pl.down||pl.gc>0)return;pl.gc=8;const T2=.85,dx=ax-pl.x,dy=ay-(pl.y-30),vx=Math.max(-300,Math.min(300,dx/T2)),vy=(dy-.5*420*T2*T2)/T2;const o={x:pl.x,y:pl.y-30,vx:vx,vy:Math.max(-330,Math.min(200,vy)),t:T2+.45,o:pidx(pl)};GR.push(o);netEv({k:'gren',x:o.x,y:o.y,vx:o.vx,vy:o.vy,t:o.t});SFX.swap()}
function doGren(){if(scene!=='play'||!P||P.down||P.gc>0||dlg||cine)return;if(net.role==='client'){net.pg=1;P.gc=8;return}throwGren(P,aim.x+cam,aim.y+camY)}
function grenBoom(o,dmg){fxBoom(o.x,o.y);if(!dmg)return;const who=o.o?P2||P:P;
 for(const z of Z)if(z.dead<=0&&Math.hypot(z.x-o.x,(z.y-20)-o.y)<80)dmgZ(z,150+lvl*.8,z.x>o.x?1:-1,who);
 if(boss&&boss.dead<=0&&boss.tr<=0&&Math.abs(boss.x-o.x)<(boss.grand?80:50)*boss.sc&&o.y>boss.y-(boss.grand?boss.top:60)*boss.sc-30)dmgB(boss.max*.012+60,'body',-1);
 for(const b of BR)if(b.hp>0&&Math.abs(b.x-o.x)<70)setTimeout(()=>explode(b),90)}
function burst(z){fxBurst(z.x,z.y);netEv({k:'burst',x:z.x,y:z.y});
 for(const o of Z)if(o!==z&&o.dead<=0&&Math.abs(o.x-z.x)<55)dmgZ(o,70,0,P);
 for(const q of PS())if(!q.down&&Math.abs(q.x-z.x)<55&&q.y>z.y-40)hurtP(18+lvl*.1,q)}
function zoneFor(b,bi){return((b.ph+bi)%2===0)?'legs':'head'}
function bossZoneHit(wx,wy,pad){const b=boss;if(!b||b.dead>0)return null;pad=pad||0;const dx=wx-b.x,dy=wy-b.y,sc=b.sc;
 if(!b.grand){return(Math.abs(dx)<18*sc+pad&&dy>-56*sc-pad&&dy<pad)?'body':null}
 if(Math.hypot(dx,dy+b.hy*sc)<b.hr*sc+pad)return'head';
 if(Math.abs(dx)<b.lw*sc+pad&&dy>-b.lh*sc-pad&&dy<pad)return'legs';
 if(Math.abs(dx)<b.bw*sc+pad&&dy>-b.top*sc-pad&&dy<pad)return'body';return null}
function dmgB(d,zone,bi){if(!boss||boss.dead>0||boss.tr>0)return;
 if(boss.grand&&bi>=0){const need=zoneFor(boss,bi);d*=zone===need?1.5:(zone==='body'?.22:.4);if(zone===need){PA.push({x:boss.x+(Math.random()-.5)*20,y:boss.y-(zone==='head'?boss.hy:boss.lh*.5)*boss.sc,vx:(Math.random()-.5)*60,vy:-50,l:.35,c:bi===0?'#ff5a5a':'#5ab0ff',s:3})}}
 boss.hp-=d;boss.hurt=.1;
 if(boss.hp<=0){boss.hp=0;boss.dead=.01;slowT=1.6;SFX.roar();flash=.4;shake=.8;music(null);BL.length=0;netEv({k:'roar',f:.4,s:.8});return}
 const np=boss.hp>boss.max*.75?0:boss.hp>boss.max*.5?1:boss.hp>boss.max*.25?2:3;
 if(np>boss.ph){boss.ph=np;boss.tr=boss.grand?2.2:1.6;boss.st='walk';boss.cd=1;boss.tm=0;SFX.roar();shake=.7;flash=.3;msg={s:'PHASE '+(np+1)+'!',t:2};netEv({k:'roar',f:.3,s:.7});netNow({k:'msg',s:'PHASE '+(np+1)+'!',t:2});
  if(np===2&&!boss.grand){Z.push(mkZ('fast',ARENA+40),mkZ('fast',ARENA+WL-40));Z[Z.length-1].aggro=Z[Z.length-2].aggro=true}}}
function target(wx,wy){const pad=5;
 for(const z of Z)if(z.dead<=0&&wx>z.x-9*z.sc-pad&&wx<z.x+9*z.sc+pad&&wy>z.y-z.bh-pad&&wy<z.y+pad)return 1;
 for(const b of BR)if(b.hp>0&&wx>b.x-10-pad&&wx<b.x+10+pad&&wy>b.y-24-pad&&wy<b.y+pad)return 1;
 return bossZoneHit(wx,wy,pad)?1:0}
/* ---- shooting ---- */
function fire(pl,ang){const w=curW(pl),d=w.def,L={pistol:15,auto:24,shotgun:27,sniper:31}[d.cls]||15,mx=pl.x+Math.cos(ang)*L,my=pl.y-30+Math.sin(ang)*L;
 for(let i=0;i<d.pel;i++){const a=ang+(d.pel>1?(i-(d.pel-1)/2)*d.spread/(d.pel>5?2.2:1.5):0)+(Math.random()-.5)*d.spread;
  const b={x:mx,y:my,vx:Math.cos(a)*d.spd,vy:Math.sin(a)*d.spd,d:d.dmg*((pl.bf&&pl.bf.rage>0)?2:1),l:d.life,o:pidx(pl),pierce:d.pierce|0,hit:null,c:d.bc,tr:d.trail,en:d.energy||null,fx:d.fx};
  BU.push(b);netEv({k:'fire',x:b.x,y:b.y,vx:b.vx,vy:b.vy,c:b.c,en:b.en,tr:b.tr})}
 pl.cd=d.rate*((pl.bf&&pl.bf.haste>0)?.5:1);pl.fire=.07;w.ammo--;
 if(pl===P||pl===P2){(d.energy?SFX.laser:(d.cls==='shotgun'?SFX.shotgun:SFX.shot))()}
 if(w.ammo<=0)w.rl=d.rl}
function swapTo(pl,i){if(!pl.w[1]||pl.down)return;if(i==null)i=pl.cw^1;if(i===pl.cw||!pl.w[i])return;pl.cw=i;pl.cd=.25;if(pl===P)SFX.swap()}
function doSwap(i){if(scene!=='play'||!P)return;if(net.role==='client'){net.psw=(i==null?1:i+2);swapTo(P,i);return}swapTo(P,i)}
function knifeStart(pl){if(pl.down)return false;pl.kn=pl.kn>0?0:1;if(pl===P)SFX.knife();return true}
function doKnife(){if(scene!=='play'||!P||!save.prem.knife)return;if(net.role==='client'){net.pk=1;knifeStart(P);return}knifeStart(P)}
function knifeTick(pl,dt){}
