/* ---------- update ---------- */
function inputLocal(){const l=K.KeyA||K.ArrowLeft||TB.L,r=K.KeyD||K.ArrowRight||TB.R;
 return{dir:(r?1:0)-(l?1:0),run:!!(K.ShiftLeft||K.ShiftRight||TB.RUN),ax:aim.x+cam,ay:aim.y+camY,rv:!!(K.rv||TB.REV)}}
/* shared physics: horizontal move + stairs + gravity on surfaces */
function moveEnt(e,dt,vx){e.x+=vx*dt;
 if(e.onG){const ns=surfAt(e.x,e.y-36);if(ns<e.y-.5&&e.y-ns<=36)e.y=ns}
 e.vy+=720*dt;const py=e.y;e.y+=e.vy*dt;const gr=surfAt(e.x,py);
 if(e.vy>=0&&e.y>=gr){e.y=gr;e.vy=0;e.onG=true}else e.onG=false;
 pitClamp(e)}
function restNow(){return !!(run&&run.done&&!bossLvl&&lvl<TOTAL&&scene==='play')}
function spotOff(pl){return (pl===P)===(net.role!=='client')?-26:26}
function restContinue(){if(!restNow()||net.role==='client')return;if(P2){net.p2hp=Math.round(P2.hp);net.p2med=P2.med}save.medkits=P.med;start(lvl+1,Math.round(P.hp))}
function stepP(pl,inp,dt,noFire){
 if(pl.hurt>0)pl.hurt-=dt;if(pl.gc>0)pl.gc-=dt;if(pl.ct>0){pl.ct-=dt;if(pl.ct<=0)pl.cmb=0}for(const k in pl.bf)if(pl.bf[k]>0)pl.bf[k]-=dt;
 for(const w of pl.w)if(w&&w.rl>0){w.rl-=dt;if(w.rl<=0)w.ammo=w.def.clip}
 if(pl.down){pl.dt+=dt;return}
 if(restNow()){const tx=FLAG+spotOff(pl),dx=tx-pl.x;inp=Object.assign({},inp,{dir:Math.abs(dx)>3?Math.sign(dx):0,run:false,ax:FLAG,ay:GY-20});noFire=true;pl.sit=Math.abs(dx)<=3&&pl.onG;pl.hp=Math.min(100,pl.hp+dt*14);if(pl.sit){pl.x+=dx*Math.min(1,dt*8)}}else pl.sit=false;
 knifeTick(pl,dt);
 const runK=inp.run;pl.vx=inp.dir*(runK?100:62)*((pl.bf&&pl.bf.haste>0)?1.25:1);pl.moving=inp.dir!==0;pl.mv=inp.dir;pl.run=!!runK;
 if(pl.jb>0){pl.jb-=dt;if(pl.onG){pl.vy=-265;pl.onG=false;pl.jb=0;if(pl===P)SFX.jump()}}
 const pv=pl.vy,wg=pl.onG;moveEnt(pl,dt,pl.vx);if(!wg&&pl.onG&&pv>140)pl.land=.18;if(pl.land>0)pl.land-=dt;
 pl.x=Math.max(pl.x,boss?ARENA+8:8);pl.x=Math.min(pl.x,ARENA+WL-8);
 if(pl.moving&&pl.onG){pl.step+=dt*(runK?14:9);if(Math.floor(pl.step)%2===0&&!pl.sf){if(pl===P)SFX.step();pl.sf=1}else if(Math.floor(pl.step)%2===1)pl.sf=0}
 pl.face=inp.ax>pl.x?1:-1;pl.ax=inp.ax;pl.ay=inp.ay;
 pl.cd-=dt;pl.fire-=dt;
 const w=curW(pl);
 if(!noFire&&w.rl<=0&&w.ammo>0&&pl.cd<=0&&target(inp.ax,inp.ay))fire(pl,Math.atan2(inp.ay-(pl.y-30),inp.ax-pl.x))}
function touchBtns(){for(const k in TB)TB[k]=0;if(touchMode)for(const id in ptrs){const p=ptrs[id];if(p.role!=='btn')continue;const b=hitBtn(p);if(b)TB[b.id]=1}}
function groupCheck(){
 const cnt={};for(const z of Z)if(z.grp&&z.dead<=0)cnt[z.grp]=1;
 for(const r of ROOFS)if(!r.done&&!cnt[r.id]){r.done=true;grpReward(60,'ROOFTOP CLEARED')}
 for(const p of PITS)if(!p.done&&!cnt[p.id]){p.done=true;grpReward(100,'PIT CLEARED')}}
function grpReward0(s){msg={s:s,t:3};SFX.cp();netNow({k:'msg',s:s,t:3})}
function grpReward(n,s){award(P,n,s);if(P2)award(P2,n,s);msg={s:s+'  +'+n+' COINS',t:2.4};SFX.cp();netNow({k:'msg',s:s+'  +'+n+' COINS',t:2.4})}
function respawnP(q){const a=PS().find(x=>x!==q&&!x.down)||q;q.down=false;q.hp=100;q.med=0;q.hurt=1.5;q.rv=0;q.dt=0;q.x=a.x;q.y=a.y-6;q.vy=0;q.kn=0;
 if(q===P)msg={s:'RESPAWNED  (NO MEDKITS)',t:2.5};else netNow({k:'msg',s:'PARTNER RESPAWNED',t:2})}
function dlgTick(dt){if(!dlg)return;dlg.age+=dt;dlg.t+=dt;const L=dlg.lines[dlg.i][1],n=Math.max(dlg.n,Math.min(L.length,Math.floor(dlg.t*38)));
 if(n>dlg.n&&n%2===0)SFX.dlg(dlg.lines[dlg.i][0]);dlg.n=n}
function cineTick(dt){const c=cine;c.t+=dt;if(boss&&boss.dead>0)boss.dead+=dt;const cx=ARENA+WL/2;
 for(const [q,tx,f] of [[P,cx-14,1],[P2,cx+14,-1]]){if(!q)continue;q.hs=c.t>1.3&&!!P2;q.face=f;q.moving=Math.abs(tx-q.x)>2&&c.t<1.6;q.x+=(tx-q.x)*Math.min(1,dt*3);q.vx=0;if(q.hp<=0)q.hp=1}
 if(!P2)P.hs=false;
 if(c.t>(P2?3.6:3)){cine=null;for(const q of PS())q.hs=false;scene='chest';chestS={t:0,open:false}}}
function update(dt){
 if(slowT>0){slowT-=dt;dt*=.4}
 T+=dt;for(const e of embers){e.y-=e.v*dt;e.x+=Math.sin(T+e.v)*6*dt;if(e.y<-4){e.y=H+4;e.x=Math.random()*W}}
 if(scene==='end'){endT+=dt;return}
 if(scene==='chest'&&chestS){chestS.t+=dt;return}
 if(scene!=='play')return;
 if(ov&&!net.role)return;
 touchBtns();
 if(net.role==='client'){clientUpdate(dt);return}
 for(const k in FB)if(FB[k]>0)FB[k]-=dt;
 if(intro&&intro.t>0){intro.t-=dt;if(intro.t<=0&&run.sc){const k=run.sc;run.sc=null;if(playScene(k))netNow({k:'dlg',key:k})}netTick(dt);return}
 if(dlg){dlgTick(dt);netTick(dt);return}
 for(const n of NP)if(n.ally&&n.met&&!n.paid){n.paid=1;const m=allyGift(n.ally);if(m)msg={s:m,t:3.5}}
 if(cine){cineTick(dt);for(let i=PA.length-1;i>=0;i--){const p=PA[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0)PA.splice(i,1)}netTick(dt);return}
 run.time+=dt;if(shake>0)shake-=dt;if(flash>0)flash-=dt;if(msg){msg.t-=dt;if(msg.t<=0)msg=null}
 const inp=inputLocal();
 if(jumpBuf>0){P.jb=.12;jumpBuf=0}
 stepP(P,inp,dt);
 const i2=net.inp2||{dir:0,run:false,ax:0,ay:GY-30,rv:false};
 if(P2){if(!net.inp2)i2.ax=P2.x+50;stepP(P2,i2,dt,!net.inp2)}
 const pl2=PS();for(const a of pl2)a.rvh=!a.down&&(a===P?inp.rv:i2.rv);
 for(const q of pl2)if(q.down){
  const a=pl2.find(x=>x!==q&&!x.down&&x.rvh&&Math.abs(x.x-q.x)<36&&Math.abs(x.y-q.y)<30&&x.med>0);
  if(a){q.rv+=dt;if(q.rv>=2){q.down=false;q.hp=35;q.hurt=1;q.rv=0;a.med--;q.dt=0;if(a===P)save.medkits=P.med;if(!musicT&&!bossLvl)music('calm',chap(lvl))}}else q.rv=Math.max(0,q.rv-dt);
  if(q.down&&pl2.length>1&&q.dt>35)respawnP(q)}
 if(allDown()){run.dd=(run.dd||0)+dt;if(run.dd>1.8){save.time+=run.time;persist();scene='over';netNow({k:'over'})}}else run.dd=0;
 const cf=(P.down&&P2&&!P2.down)?P2:P;
 cam=Math.max(0,Math.min(ARENA,cf.x-W*.4));
 camY+=(Math.max(-72,Math.min(46,(cf.y-GY)*.75))-camY)*Math.min(1,dt*4);
 if(!bossLvl&&!run.done&&pl2.some(q=>!q.down&&q.x>=FLAG))completeLevel();
 for(const n of NP)if(n.ally&&!n.met&&pl2.some(q=>!q.down&&Math.abs(q.x-n.x)<70)){n.met=true;if(playScene('ally'+n.ally))netNow({k:'dlg',key:'ally'+n.ally});else n.paid=0}
 if(bossLvl&&!boss&&!run.done&&pl2.some(q=>q.x>ARENA+190)){
  if(!run.pre){run.pre=1;if(playScene('pre'+lvl)){netNow({k:'dlg',key:'pre'+lvl});return}}
  boss=mkBoss();intro={t:3,a:boss.name,b:boss.d.quote};SFX.roar();music('boss',boss.k);netNow({k:'boss',b:boss.k,g:boss.grand||0})}
 if(run.time%.5<dt&&!run.done)groupCheck();
 if(!bossLvl&&lvl>=4&&lvl<TOTAL&&lvl%3===1&&!run.hd&&!run.done&&pl2.some(q=>q.x>FLAG*.5)){run.hd={t:15,sp:0};msg={s:'HORDE INCOMING!  SURVIVE 15 SECONDS',t:3};SFX.scream();shake=.5;netNow({k:'msg',s:msg.s,t:3})}
 if(run.hd&&run.hd.t>0){const h=run.hd;h.t-=dt;h.sp-=dt;
  if(h.sp<=0&&!run.done){h.sp=Math.max(.45,1.5-lvl/140);const sd=Math.random()<.5?-1:1,zx=sd<0?cam-30:cam+W+30;if(groundAt(zx)===GY&&zx>0){const z=mkZ(pickZ(Math.random),zx);z.aggro=true;Z.push(z)}}
  if(h.t<=0){const n=Math.round(100+lvl*1.5);for(const q of pl2)award(q,n,'');grpReward0('HORDE SURVIVED  +'+n+' COINS')}}
 for(const a of AMB)if(!a.done&&!run.done&&pl2.some(q=>!q.down&&q.x>a.x)){a.done=true;const n=Math.round((4+lvl/22)*CNM[save.diff]*(P2?1.3:1));for(let i=0;i<n;i++){const left=i%2===0,z=mkZ(pickZ(Math.random),left?cam-30-i*14:cam+W+30+i*14);z.aggro=true;Z.push(z)}msg={s:'AMBUSH! THEY ARE BEHIND YOU!',t:2.2};shake=.3;SFX.roar();netNow({k:'msg',s:msg.s,t:2.2})}
 for(let i=GR.length-1;i>=0;i--){const o=GR[i];o.t-=dt;o.vy+=420*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const gy=groundAt(o.x)-2;if(o.y>gy&&o.vy>0){o.y=gy;o.vy*=-.3;o.vx*=.6}
  let hit=o.t<=0;if(!hit)for(const z of Z)if(z.dead<=0&&Math.abs(z.x-o.x)<10&&Math.abs((z.y-18)-o.y)<24){hit=true;break}
  if(hit){grenBoom(o,true);GR.splice(i,1)}}
 /* bullets */
 for(let i=BU.length-1;i>=0;i--){const b=BU[i];let dead=false;const ow=b.o?P2||P:P;
  for(let s2=0;s2<3&&!dead;s2++){b.x+=b.vx*dt/3;b.y+=b.vy*dt/3;
   for(const z of Z)if(z.dead<=0&&b.x>z.x-9*z.sc&&b.x<z.x+9*z.sc&&b.y>z.y-z.bh&&b.y<z.y){
    if(b.hit&&b.hit.includes(z.id))continue;const hs=b.y<z.y-z.bh*.78;dmgZ(z,b.d*(hs?2:1),b.vx>0?1:-1,ow,hs);
    if(b.pierce>0){b.pierce--;(b.hit||(b.hit=[])).push(z.id);b.d*=.85}else{dead=true;break}}
   if(dead)break;
   for(const o of BR)if(o.hp>0&&b.x>o.x-10&&b.x<o.x+10&&b.y>o.y-24&&b.y<o.y){explode(o);dead=true;break}
   if(dead)break;
   if(boss&&boss.dead<=0){const zn=bossZoneHit(b.x,b.y,0);if(zn){dmgB(b.d,zn,b.o);dead=true}}}
  if(b.tr&&Math.random()<.7)PA.push({x:b.x,y:b.y,vx:0,vy:0,l:.25,c:b.tr,s:2,g:0});
  b.l-=dt;if(dead||b.l<=0||b.y>groundAt(b.x)+2)BU.splice(i,1)}
 /* zombies */
 for(const z of Z){
  if(z.dead>0){z.dead+=dt;continue}
  if(!pl2.some(q=>Math.abs(z.x-q.x)<W+120))continue;
  z.an+=dt;if(z.hurt>0)z.hurt-=dt;
  const tp=near(z.x),dx=tp.x-z.x,reach=14+10*z.sc;z.f=dx>0?1:-1;
  if(!z.aggro&&Math.abs(dx)<280&&Math.abs(tp.y-z.y)<110&&!tp.down)z.aggro=true;
  z.gr-=dt;if(z.gr<=0){z.gr=4+Math.random()*8;if(Math.abs(P.x-z.x)<260)SFX.groan()}
  z.cd-=dt;
  if(z.rage>0)z.rage-=dt;if(z.scream>0)z.scream-=dt;
  const spd=z.sp*(z.rage>0?1.5:1);
  if(z.t==='screamer'&&z.aggro&&!tp.down){z.scr=(z.scr||0)-dt;if(z.scr<=0){z.scr=5;z.scream=.6;SFX.scream();for(const o of Z)if(o.dead<=0&&Math.abs(o.x-z.x)<280)o.rage=4}}
  if(z.climb){const L=z.lad;z.y-=48*dt;z.vy=0;z.st='move';if(z.y<=L.top){z.y=L.top;z.x=L.x-16;z.climb=0;z.onG=true}continue}
  if(z.air){moveEnt(z,dt,z.jvx);z.st='move';
   if(!z.hitP)for(const q of pl2)if(Math.abs(q.x-z.x)<16&&q.y>z.y-36&&q.y-40<z.y){hurtP(z.dm,q);z.hitP=true;break}
   if(z.onG)z.air=false;continue}
  if(z.atk>0){z.atk-=dt;if(z.atk<=0){
    if(z.t==='spit')BL.push({x:z.x+z.f*8,y:z.y-30,vx:z.f*140,vy:0,dm:z.dm,c:'#9aff30',l:4});
    else for(const q of pl2)if(Math.abs(q.x-z.x)<reach+6&&Math.abs(q.y-z.y)<34*z.sc)hurtP(z.dm,q)}
   moveEnt(z,dt,0)}
  else if(z.aggro&&!tp.down){let vx=0,tx=dx;
   const hi=tp.y<z.y-50&&z.onG;
   if(hi&&z.y>=GY-1){let bl=null,bd=420;for(const L of LAD){const d=Math.abs(L.x-z.x);if(d<bd){bd=d;bl=L}}
    if(bl){if(Math.abs(bl.x-z.x)<8){z.climb=1;z.lad=bl;z.x=bl.x;continue}tx=bl.x-z.x}}
   const ad=Math.abs(tx),sg=tx>0?1:-1;
   if(z.t==='spit'&&!hi){if(ad>170){vx=sg*spd}else if(ad<100){vx=-sg*spd}
    if(ad<240&&z.cd<=0&&Math.abs(tp.y-z.y)<60){z.atk=.4;z.cd=2.4}}
   else if(z.t==='jumper'&&Math.abs(dx)<200&&Math.abs(dx)>60&&z.cd<=0&&z.onG){z.vy=-240;z.jvx=dx*1.35;z.air=true;z.onG=false;z.hitP=false;z.cd=2.2;SFX.jump()}
   else if(ad>reach||hi){vx=sg*spd}
   else if(z.cd<=0&&Math.abs(tp.y-z.y)<34*z.sc){z.atk=.4;z.cd=.9}
   z.st=vx?'move':'idle';moveEnt(z,dt,vx)}
  else{z.st='idle';moveEnt(z,dt,0)}}
 for(let i=Z.length-1;i>=0;i--)if(Z[i].dead>2.1)Z.splice(i,1);
 if(boss)updBoss(dt);
 for(let i=BL.length-1;i>=0;i--){const b=BL[i];b.x+=b.vx*dt;b.l=(b.l===undefined?6:b.l)-dt;let hit=false;
  for(const q of pl2){
   if(b.wave){if(Math.abs(q.x-b.x)<7&&q.y>GY-10&&q.y<GY+4){hurtP(b.dm,q);hit=true}}
   else if(Math.abs(q.x-b.x)<8&&q.y>b.y&&q.y-28<b.y){hurtP(b.dm,q);hit=true}}
  if(!b.wave)b.y+=(b.vy||0)*dt;
  if(hit||b.l<=0||b.y>GY+6)BL.splice(i,1)}
 for(let i=PA.length-1;i>=0;i--){const p=PA[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g===undefined?200:p.g)*dt;p.l-=dt;if(p.l<=0)PA.splice(i,1)}
 if(PA.length>300)PA.splice(0,PA.length-300);
 netTick(dt);
}
/* ---- bosses ---- */
const GATK={1:['slam','summon','throw','charge'],2:['spit','summon','rain','slam'],3:['charge','wave','throw','rain'],4:['slam','summon','rain','charge','wave']};
function updBoss(dt){const b=boss,d=b.d,sc=b.sc,g=b.grand|0;
 if(b.dead>0){b.dead+=dt;if(Math.random()<.6)PA.push({x:b.x+(Math.random()-.5)*50*sc,y:b.y-Math.random()*90*sc,vx:0,vy:-30,l:.6,c:g?d.acid:'#c02010',s:3,g:0});if(b.dead>2.8&&!run.done)bossWin();return}
 if(b.tr>0){b.tr-=dt;return}
 const tp=near(b.x),pl2=PS(),spm=d.spd||(1+.12*g),dmm=d.dmg||(1+.22*g);
 b.hurt-=dt;b.t+=dt;const ph=b.ph,sp=[24,32,36,46][ph]*spm*(g?.9:1),dx=tp.x-b.x,ad=Math.abs(dx);
 const list=g?GATK[g]:null,has=a=>list?list.includes(a):true;
 if(b.st==='walk'){b.f=dx>0?1:-1;b.cd-=dt;if(!tp.down&&ad>(g?60:30)*sc)b.x+=b.f*sp*dt;
  if(b.cd<=0&&!tp.down){
   const alive=Z.filter(z=>z.dead<=0).length,sm=g?has('summon'):d.summon,rn=g?has('rain'):d.rain;
   if(ph>=1&&sm&&alive<4+pl2.length*2&&Math.random()<.3){b.st='wind';b.att='summon';b.tm=.9}
   else if(ph>=2&&rn&&Math.random()<.35){b.st='wind';b.att='rain';b.tm=.8}
   else if(ph>=1&&has('wave')&&g&&Math.random()<.3){b.st='wind';b.att='wave';b.tm=.8}
   else if(ph>=1&&has('spit')&&g&&ad>70&&Math.random()<.5){b.st='wind';b.att='spit';b.tm=.6}
   else if(ph>=2&&has('charge')&&ad>80&&Math.random()<.5){b.st='wind';b.att='charge';b.tm=.7}
   else if(ph>=1&&has('throw')&&ad>90){b.st='wind';b.att='throw';b.tm=.6}
   else if(ad<=(g?70:44)*sc){b.st='wind';b.att='slam';b.tm=.65-ph*.07}
   else b.cd=.3}}
 else if(b.st==='wind'){b.tm-=dt;if(b.tm<=0){const R2=g?64:50;
  if(b.att==='slam'){for(const q of pl2)if(Math.abs(q.x-b.x)<R2*sc&&q.y>b.y-30)hurtP((15+ph*3)*dmm,q);shake=.3;SFX.boom();
   if(ph>=2||g){BL.push({x:b.x,y:GY-6,vx:120,dm:12*dmm,wave:1,l:3},{x:b.x,y:GY-6,vx:-120,dm:12*dmm,wave:1,l:3})}b.st='rec';b.tm=.5}
  else if(b.att==='wave'){for(const s of[-1,1])for(let i=0;i<2;i++)BL.push({x:b.x+s*i*40,y:GY-6,vx:s*(150+i*40),dm:13*dmm,wave:1,l:3.2});shake=.3;SFX.boom();b.st='rec';b.tm=.6}
  else if(b.att==='spit'){for(let i=-1;i<=1;i++)BL.push({x:b.x+b.f*20,y:GY-(g?b.hy:40)*sc*.8,vx:b.f*(120+i*30),vy:i*35,dm:10*dmm,c:d.acid||'#9aff30',l:5});b.st='rec';b.tm=.5}
  else if(b.att==='throw'){BL.push({x:b.x,y:GY-34*sc,vx:b.f*150,vy:0,dm:10*dmm,l:5,c:g?d.acid:null});b.st='rec';b.tm=.4}
  else if(b.att==='summon'){const a=mkZ(g===2?'crawler':'norm',b.x-60),c=mkZ(g===4?'strong':'fast',b.x+60);a.aggro=c.aggro=true;Z.push(a,c);SFX.roar();b.st='rec';b.tm=.6}
  else if(b.att==='rain'){const n=g?6:4;for(let i=0;i<n;i++)BL.push({x:tp.x+(i-n/2+.5)*34+(Math.random()-.5)*10,y:-10-i*25,vx:0,vy:170,dm:9*dmm,c:g?d.acid:'#ffb040',l:5});b.st='rec';b.tm=.5}
  else{b.st='charge';b.tm=.7;b.dir=b.f;b.hit=false;SFX.roar()}}}
 else if(b.st==='charge'){b.x+=b.dir*175*spm*dt;if(!b.hit)for(const q of pl2)if(Math.abs(q.x-b.x)<(g?44:24)*sc&&q.y>b.y-40){hurtP(22*dmm,q);b.hit=true}b.tm-=dt;if(b.tm<=0){b.st='rec';b.tm=.7}}
 else if(b.st==='rec'){b.tm-=dt;if(b.tm<=0){b.st='walk';b.cd=[2,1.6,1.3,.9][ph]}}
 b.x=Math.max(ARENA+30,Math.min(ARENA+WL-30,b.x))}
