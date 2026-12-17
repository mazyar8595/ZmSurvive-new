/* ---------- campaign: 200 checkpoints, story, levels ---------- */
const CHN=['CHAPTER 1 - THE BURNING CITY','CHAPTER 2 - THE BLACKWATER SWAMP','CHAPTER 3 - THE IRON WASTES','CHAPTER 4 - THE LAST HIGHWAY'];
const HINTS=['Headshots deal double damage.','Grenade (G): clears a crowd, 8s cooldown.','Kill streaks multiply your coins.','Shoot green supply crates for medkits and buffs.','Blood moon every 7th checkpoint: more coins, faster zombies.','Shoot the red barrels near big groups.','Climb rooftops for a better angle.','Jump into pits: clear them for +100 coins.','Double-tap RUN to jump.','Spend coins in the SHOP to upgrade guns.','Watch the ladders: zombies climb them too.','Armored zombies block shots from the front.','Medkits are limited: keep one for a friend.'];
function chap(n){return n<=50?0:n<=100?1:n<=150?2:3}
const TH=[
 {env:'city',sky:['#14061c','#4a1a1a','#a23d12'],b:['#2a0f1c','#1e0a14','#120610'],gnd:['#1a1210','#3a2a20'],win:'#ffb030',dim:'#4a2a1a',moon:'#d8c8a8',ember:'#ff9a30'},
 {env:'swamp',sky:['#07160f','#1f3a22','#5a6a2a'],b:['#10261c','#0b1c14','#07120d'],gnd:['#101a12','#2a3a22'],win:'#b8ff40',dim:'#2a4a2a',moon:'#c8e8a8',ember:'#a0ff50'},
 {env:'factory',sky:['#0a0010','#3a0a30','#8a1a1a'],b:['#2a1218','#1c0c10','#10060a'],gnd:['#180c14','#3a1a2a'],win:'#ff5030',dim:'#4a1a3a',moon:'#e8a0a0',ember:'#ff5030'},
 {env:'hwy',sky:['#101c34','#46567e','#e0a060'],b:['#243050','#1a2440','#10182e'],gnd:['#1a1c24','#3a3c4a'],win:'#ffe080',dim:'#3a4466',moon:'#f0e8d0',ember:'#ffd080'}];
const CITY={env:'haven',sky:['#5aa8e8','#9ad0f0','#f4ecc0'],b:['#8aa0c0','#6a86ac','#506a94'],gnd:['#4a7a3a','#6aa04a'],win:'#fff2a0',dim:'#c8e0ff',moon:'#fff0a0',ember:null};
function theme(){return lvl>=TOTAL?CITY:TH[chap(lvl)]}
/* ---- story (English subtitles) ---- */
const SC={
 1:[['COLE','The radio is alive. Someone is broadcasting from Haven City.'],['BRUISER','Haven? That is two hundred checkpoints of dead road.'],['COLE','Then we start walking. Stay close and watch the rooftops.'],['BRUISER','Rooftops, pits, ladders... this whole city is a trap. Let us move.']],
 ally20:[['MARA','Easy! I am not one of them. Mara, field medic.'],['COLE','We are heading for Haven City.'],['MARA','Then take this medkit and the coins I found. A giant guards the bridge ahead.'],['BRUISER','Thanks, doc. We will handle it.']],
 pre50:[['BRUISER','That thing is blocking the entire bridge.'],['MARA','(radio) Drop it by the legs first, then go for the head!'],['COLE','Follow the markers: red for one of us, blue for the other. Do not miss.']],
 51:[['COLE','The bridge is clear. The city is burning behind us.'],['BRUISER','A swamp ahead. Smells like trouble.'],['COLE','Keep moving. Haven needs us alive.']],
 ally70:[['DUTCH','Over here! Do not shoot, I am a mechanic.'],['DUTCH','I tune guns in this old shed. Take this: a free upgrade and some coins.'],['COLE','Appreciate it.'],['DUTCH','Beware the Swamp Mother. She has swallowed every convoy.']],
 pre100:[['BRUISER','That is no ordinary giant...'],['DUTCH','(radio) She changes form as she weakens. Swap your targets with her!'],['COLE','Then let us end her.']],
 101:[['BRUISER','Look at that sky. The wastes are on fire.'],['COLE','Iron and ash. The last stretch before the highway.'],['BRUISER','Stay sharp, Sheriff.']],
 ally120:[['LENA','Sniper on the roof, hold your fire! Name is Lena.'],['LENA','Take this supply cache. And listen: the Warden bleeds from the legs and the head.'],['COLE','Good to know.'],['LENA','Come back alive, both of you.']],
 pre150:[['BRUISER','A walking furnace. Wonderful.'],['LENA','(radio) Aim where the markers tell you. I will cover you.'],['COLE','Together, then.']],
 151:[['COLE','The wastes are behind us. Only the highway is left.'],['BRUISER','Almost there.'],['COLE','Do not relax yet.']],
 ally170:[['SAM','Cole? Bruiser? I have been listening to your radio for days!'],['SAM','I am Sam, the radio operator. Haven City is waiting for you.'],['SAM','Take this and finish the last road. One king still stands in your way.'],['BRUISER','Then let us finish it.']],
 pre25:[['COLE','Something huge is digging up the road.'],['BRUISER','A grave robber. Aim for the glowing marker.']],
 pre75:[['BRUISER','Smells like swamp water and magic.'],['COLE','A witch. Legs first, then the head!']],
 pre125:[['BRUISER','A sentry machine. Still online.'],['COLE','Break it apart: follow the markers.']],
 pre175:[['COLE','A prince of bones guards this stretch.'],['BRUISER','Then we break him.']],
 pre199:[['COLE','The Dead King. The last giant between us and Haven.'],['BRUISER','Let us make it a short fight.'],['SAM','(radio) Legs, then head. You can do this!']],
 200:[['SAM','You made it! Open the gates!'],['MARA','Cole! Bruiser! Over here!'],['DUTCH','We saved you a seat.'],['LENA','Welcome home, both of you.'],['COLE','Two hundred checkpoints...'],['BRUISER','Worth every step.']]};
const SPK={COLE:'#7ab4e8',BRUISER:'#8fd8c8',MARA:'#f0f0f8',DUTCH:'#f0a060',LENA:'#d8e070',SAM:'#d890c0'};
const ALLY={20:{n:'MARA',st:'mara'},70:{n:'DUTCH',st:'dutch'},120:{n:'LENA',st:'lena'},170:{n:'SAM',st:'sam'}};
function allyGift(l){if(save.allies[l])return'';save.allies[l]=1;let m='';
 if(l===20){P.med=Math.min(2,P.med+1);save.medkits=P.med;save.coins+=150;m='MARA: +1 MEDKIT  +150 COINS'}
 else if(l===70){const o=save.wp.own.colt;const st=['d','c','r'].filter(k=>o[k]<5)[0];if(st)o[st]++;save.coins+=200;m='DUTCH: FREE COLT UPGRADE  +200 COINS'}
 else if(l===120){P.med=Math.min(2,P.med+1);save.medkits=P.med;save.coins+=300;m='LENA: +1 MEDKIT  +300 COINS'}
 else{P.med=2;save.medkits=2;save.coins+=500;m='SAM: MEDKITS REFILLED  +500 COINS'}
 persist();return m}
function playScene(key,force){const sc=SC[key];if(!sc||(save.story[key]&&!force))return false;save.story[key]=1;persist();dlg={key,lines:sc,i:0,t:0,n:0,age:0};return true}
function dlgAdvance(){if(!dlg)return;const L=dlg.lines[dlg.i][1];if(dlg.n<L.length){dlg.n=L.length;return}dlg.i++;dlg.t=0;dlg.n=0;if(dlg.i>=dlg.lines.length){dlg=null}}
/* ---- bosses ---- */
const BN=['THE BUTCHER','THE WARDEN','BLOODHOUND','IRON MAIDEN','','THE PREACHER','CLEAVER','THE SCAVENGER','DOC ROT','','HIGH WALKER','THE MINER','CHAIN KING','PLAGUE NURSE','','THE SHERIFF','SPIKE','THE TITAN','NIGHT HOWLER','THE LAST GUARD'];
const BQ=['"Fresh meat..."','"Nobody leaves the yard."','"I can smell you."','"Come closer, darling."','','"Repent! The dead are rising!"','"Chop, chop, chop."','"Everything here is mine."','"Let me cure you."','','"Walk with us."','"Down here we dig graves."','"Rattle, rattle."','"Time for your shot."','','"This town is mine."','"Pointy things are fun!"','"You are so small."','"The night is hungry."','"None shall pass!"'];
const ACC=['cleaver','helmet','hood','mask','crown','horns','spikes'];
function bossDef(k){return{k,name:BN[k-1],quote:BQ[k-1],sc:1.45+k*.025,hp:900*(1+.32*(k-1)),spd:1+k*.02,dmg:1+k*.07,acc:ACC[(k-1)%ACC.length],hue:(k*53)%360,summon:k%2===1,rain:k%3===0||k>12}}
const GBD={1:{name:'THE GRAVEDIGGER',quote:'"Another one for the ground..."',hp:9000,hy:134,hr:24,lw:34,lh:62,bw:44,top:112,col:'#7a5a3a',acid:'#c8a060'},
 2:{name:'THE SWAMP MOTHER',quote:'"Come into my arms, little ones..."',hp:14000,hy:128,hr:24,lw:42,lh:60,bw:48,top:110,col:'#4a8a4a',acid:'#a0ff40'},
 3:{name:'THE IRON WARDEN',quote:'"SYSTEM: INTRUDERS DETECTED."',hp:20000,hy:140,hr:22,lw:38,lh:66,bw:46,top:118,col:'#8a3a3a',acid:'#ff8030'},
 4:{name:'THE DEAD KING',quote:'"Kneel before your king."',hp:28000,hy:146,hr:24,lw:36,lh:68,bw:42,top:124,col:'#6a3a9a',acid:'#d080ff'}};
function mkBoss(){const gr=GRAND[lvl];
 if(gr){const d=GBD[gr.k],hp=d.hp*(gr.v?.55:1)*HPM[save.diff]*(P2?1.7:1);return{grand:gr.k,k:gr.k,d,hue:gr.hue||0,name:gr.n||d.name,sc:1,x:ARENA+WL-100,y:GY,hp,max:hp,ph:0,st:'walk',tm:0,cd:2.5,f:-1,hurt:0,dead:0,tr:0,dir:1,hit:false,att:'',t:0,hy:d.hy,hr:d.hr,lw:d.lw,lh:d.lh,bw:d.bw,top:d.top}}
 const d=bossDef(lvl/10),hp=d.hp*HPM[save.diff]*(P2?1.5:1);return{k:d.k,d,name:d.name,sc:d.sc,x:ARENA+WL-70,y:GY,hp,max:hp,ph:0,st:'walk',tm:0,cd:2,f:-1,hurt:0,dead:0,tr:0,dir:1,hit:false,att:'',t:0}}
/* ---- zombies ---- */
const ZT={norm:{hp:50,sp:25,dm:9,sc:1,bh:44},fast:{hp:28,sp:64,dm:6,sc:1,bh:44},strong:{hp:120,sp:30,dm:16,sc:1.15,bh:51},giant:{hp:260,sp:20,dm:30,sc:1.6,bh:70},spit:{hp:40,sp:22,dm:8,sc:1,bh:44},
 crawler:{hp:35,sp:38,dm:7,sc:1,bh:22},bloater:{hp:90,sp:18,dm:10,sc:1.25,bh:55},jumper:{hp:45,sp:48,dm:10,sc:1,bh:44},armored:{hp:110,sp:26,dm:14,sc:1.1,bh:48},screamer:{hp:60,sp:30,dm:5,sc:1,bh:44}};
function mkZ(t,x){const d=ZT[t];return{id:++zid,t,x,y:GY,vy:0,air:false,jvx:0,hitP:false,bh:d.bh*(d.sc>1?1:1),hp:d.hp*HPM[save.diff]*(1+lvl*.012)*(P2?1.6:1),sp:d.sp*(1+lvl*.003)*(moon()?1.3:1),dm:d.dm*1.1*(1+lvl*.006),sc:d.sc,hurt:0,dead:0,atk:0,cd:Math.random()*1.5,aggro:false,an:Math.random()*9,f:-1,gr:3+Math.random()*8,st:'idle',grp:0,climb:0}}
function pickZ(rz){const L=lvl,tb=[['giant',L>=100?Math.min(.12,(L-90)/600):0],['strong',L>=20?Math.min(.28,(L-10)/350):0],['spit',L>=40?Math.min(.15,(L-30)/500):0],['armored',L>=35?Math.min(.14,(L-30)/400):0],['bloater',L>=25?Math.min(.1,(L-20)/500):0],['screamer',L>=45?Math.min(.06,(L-40)/700):0],['jumper',L>=15?Math.min(.16,(L-10)/300):0],['crawler',L>=3?Math.min(.2,.05+L/250):0],['fast',Math.min(.5,L/300)]];
 let q=rz();for(const e of tb){if(q<e[1])return e[0];q-=e[1]}return'norm'}
/* ---- level building ---- */
function levelLen(n){return 2000+n*4+(bossLvl?900:0)}
function buildGeo(){
 const r=rng(lvl*977+13),lim=bossLvl?ARENA-260:FLAG-280;let x=620,gid=0;
 PL=[];PITS=[];ROOFS=[];LAD=[];BR=[];SL=[];AMB=[];
 {const r2=rng(lvl*53+7);if(!bossLvl&&lvl>=4)for(let ax=1000;ax<lim-300;ax+=1100+Math.floor(r2()*500))AMB.push({x:ax,done:false})}
 const pR=lvl>=3?.3:0,pP=lvl>=5?.26:0;
 while(x<lim){const q=r();
  if(q<pR&&lim-x>880){const bw=300+Math.floor(r()*140),bx=x+110,id=++gid,ry=GY-96;
   ROOFS.push({x:bx,w:bw,y:ry,id,done:false});
   PL.push({x:bx-74,w:30,y:GY-32,k:'step'},{x:bx-46,w:30,y:GY-64,k:'step'},{x:bx-18,w:bw+18,y:ry,k:'roof',id});
   LAD.push({x:bx+bw+16,top:ry,id});SL.push({t:'roof',id,x:bx,w:bw,y:ry});BR.push({x:bx+Math.floor(bw*.55),y:ry,hp:1});x=bx+bw+300}
  else if(q<pR+pP&&lim-x>640){const pw=240+Math.floor(r()*70),id=++gid,floor=GY+52,px=x+90;
   PITS.push({x:px,w:pw,floor,id,done:false});PL.push({x:px+pw-62,w:32,y:floor-26,k:'pstep'},{x:px+pw-32,w:38,y:GY,k:'pstep'});
   SL.push({t:'pit',id,x:px,w:pw,y:floor});x=px+pw+260}
  else{const k=r();SL.push({t:'street',x,k});if(r()<.75)BR.push({x:x+110+Math.floor(r()*60),y:GY,hp:1});x+=300+Math.floor(r()*150);if(r()<.2)BR.push({x:x-90,y:GY,hp:1,sup:1})}}
 const bad=(px)=>ROOFS.some(o=>px>o.x-120&&px<o.x+o.w+60)||PITS.some(o=>px>o.x-70&&px<o.x+o.w+70);
 for(let px=760;px<lim;px+=520+Math.floor(r()*80)){const w=52;if(!bad(px)&&!bad(px+w))PL.push({x:px,w,y:GY-26,k:'crate'})}}
function spawnZ(){
 const rz=rng(lvl*31+5),pm=(P2?1.3:1)*Math.min(1,.45+lvl/40),base=4+lvl/16;Z=[];
 for(const s of SL){
  if(s.t==='street'){const n=Math.min(18,Math.max(2,Math.round((base+s.x/1400)*CNM[save.diff]*pm*(.8+s.k*.4))));for(let i=0;i<n;i++)Z.push(mkZ(pickZ(rz),s.x+i*26+rz()*20))}
  else if(s.t==='roof'){const n=Math.round((6+lvl/14)*CNM[save.diff]*pm);for(let i=0;i<n;i++){const z=mkZ(pickZ(rz),s.x+30+rz()*(s.w-70));z.y=s.y;z.grp=s.id;Z.push(z)}}
  else{const n=Math.round((6+lvl/16)*CNM[save.diff]*pm);for(let i=0;i<n;i++){const z=mkZ(pickZ(rz),s.x+24+rz()*(s.w-110));z.y=s.y;z.grp=s.id;Z.push(z)}}}}
function introFor(){
 if(lvl>=TOTAL)return{t:4,a:'CHECKPOINT 200 - HAVEN CITY',b:'The journey is over. Walk to the gate.'};
 const ci=[1,51,101,151].indexOf(lvl);if(ci>=0)return{t:4,a:CHN[ci],b:ci===0?'Reach Haven City.':'The road goes on.'};
 if(moon())return{t:2.6,a:'CHECKPOINT '+lvl+' / 200  -  BLOOD MOON',b:'Faster zombies. +50% coins.'};
 if(grand)return{t:3,a:'CHECKPOINT '+lvl+' / 200',b:'A giant waits at the end of the road.'};
 if(bossLvl)return{t:2.4,a:'CHECKPOINT '+lvl+' / 200',b:'A boss waits at the end of the road.'};
 return{t:1.6,a:'CHECKPOINT '+lvl+' / 200',b:HINTS[lvl%HINTS.length]}}
function defLoad(kind){return[wdef('colt'),wdef(SIG[kind])]}
function start(n,hp0){
 lvl=Math.max(1,Math.min(TOTAL,n|0));scene='play';const city=lvl>=TOTAL;grand=GRAND[lvl]?lvl:0;
 bossLvl=!city&&!!GRAND[lvl];FLAG=city?2600:levelLen(lvl);ARENA=FLAG-300;save.has=true;
 ensureWeapons();
 const hk=net.role==='client'?other(net.hostKind):save.char;
 P=mkP(hk,60,hp0,Math.min(2,save.medkits),myLoad());P2=null;
 if(net.role==='host'&&net.ok){P2=mkP(other(save.char),90,net.p2hp||100,net.p2med==null?1:net.p2med,net.ld2||defLoad(other(save.char)));P2.skin=net.cs2||'';P2.prem=!!net.prem2}
 if(net.role==='client')P2=mkP(net.hostKind,90,100,0,defLoad(net.hostKind));
 run={kills:0,time:0,coins:0,done:false,nt:0,sc:null,grpMsg:'',hits:0};GR=[];slowT=0;
 Z=[];BL=[];BU=[];PA=[];NP=[];boss=null;cam=0;camY=0;shake=0;flash=0;msg=null;dlg=null;cine=null;chestS=null;
 if(!city){buildGeo();if(net.role!=='client')spawnZ();
  if(ALLY[lvl]){const a=ALLY[lvl];NP.push({x:2300+(lvl%3)*120,st:a.st,n:a.n,ally:lvl,seed:1})}}
 else{PL=[];PITS=[];ROOFS=[];LAD=[];BR=[];SL=[];const L=[['mara',0],['dutch',0],['lena',0],['sam',0],['npc0',1],['npc1',1],['npc2',1],['npc3',1]];L.forEach((e,i)=>NP.push({x:520+i*260,st:e[0],n:e[1]?'':e[0].toUpperCase(),seed:i*1.7,wave:1}))}
 intro=introFor();run.sc=SC[lvl]?lvl:null;
 if(net.role==='host'&&net.ok)netNow({k:'start',n:lvl,hk:P.kind});
 music(city?'peace':'calm',chap(lvl));
 aim={x:Math.min(W-20,P.x-cam+110),y:GY-34}}
function completeLevel(){
 if(run.done)return;run.done=true;save.time+=run.time;if(net.role==='host')netNow({k:'done'});
 if(lvl<TOTAL)for(const z of Z)if(z.dead<=0)z.dead=.01;BL=[];
 if(lvl>=TOTAL){save.lvl=TOTAL;save.maxLvl=TOTAL;save.done=true;persist();scene='end';endT=0;music('peace');return}
 P.med=Math.min(2,P.med+1);save.medkits=P.med;if(P2&&net.role==='host'){P2.med=Math.min(2,P2.med+1);net.p2med=P2.med;net.p2hp=Math.min(100,P2.hp+35)}
 const gm=giveGift(lvl);const hits=run.hits||0,rk=hits<=0?'S':hits<=40?'A':hits<=100?'B':'C',rb={S:100,A:50,B:20,C:0}[rk];save.coins+=80+Math.round(lvl*1.5)+rb;run.coins+=80+Math.round(lvl*1.5)+rb;run.rank=rk;
 save.lvl=Math.max(save.lvl,lvl+1);save.maxLvl=Math.max(save.maxLvl,lvl+1);persist();SFX.cp();msg={s:gm||('CHECKPOINT '+lvl+' COMPLETE   RANK '+rk+(rb?'  +'+rb:'')+'   +1 MEDKIT'),t:3};run.nt=3}
function rollMiniSkin(){const pool=Object.keys(GSK).filter(k=>GSK[k].r!=='LEGENDARY'&&!save.skins.own.includes(k));if(!pool.length)return null;
 const w=pool.map(k=>({k,w:GSK[k].r==='COMMON'?5:GSK[k].r==='RARE'?3:1}));let t=w.reduce((a,b)=>a+b.w,0)*Math.random();for(const e of w){t-=e.w;if(t<=0)return e.k}return pool[0]}
function bossWin(){
 if(run.done)return;run.done=true;music(null);save.bosses++;save.time+=run.time;if(net.role==='host')netNow({k:'win'});
 P.med=Math.min(2,P.med+1);save.medkits=P.med;if(P2&&net.role==='host'){P2.med=Math.min(2,P2.med+1);net.p2med=P2.med;net.p2hp=Math.min(100,P2.hp+35)}
 const gm=giveGift(lvl);run.coins+=200+lvl*5;save.coins+=200+lvl*5;
 save.lvl=Math.max(save.lvl,lvl+1);save.maxLvl=Math.max(save.maxLvl,lvl+1);
 const rw={gm,skin:null,cs:null,grand:!!grand,boss:grand?(GRAND[lvl].n||GBD[GRAND[lvl].k].name):BN[lvl/10-1]};
 if(grand){const gk=GRAND[lvl].sk;if(!save.skins.own.includes(gk))save.skins.own.push(gk);save.skins.gun[save.wp.b]=gk;rw.skin=gk;
  const cs=Object.keys(CSK).filter(k=>CSK[k].k===P.kind&&!save.skins.own.includes(k))[0];if(cs&&!GRAND[lvl].v&&GRAND[lvl].k>=2){save.skins.own.push(cs);rw.cs=cs}}
 else{const s=rollMiniSkin();if(s){save.skins.own.push(s);rw.skin=s}else{save.coins+=400;rw.gm=(gm||'')+' +400 coins'}}
 save.rewards.push({lvl,boss:rw.boss,skin:rw.skin||'',who:P.kind});if(save.rewards.length>40)save.rewards.shift();
 run.reward=rw;persist();
 if(grand){cine={k:'shake',t:0};if(!P2)cine.t=2.2}else scene='win'}
