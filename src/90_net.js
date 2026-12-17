/* ---------- LAN multiplayer (host = phone with hotspot) ---------- */
const net={role:'',ok:false,status:'',ips:[],gw:'',hostKind:'rick',pm:0,pj:0,ia:0,acc:0,ev:[],inp2:null,snap:null,zm:{},p2med:null,p2hp:null,inited:false};
const CAP=window.Capacitor;let LAN=null,LANDBG='no Capacitor object';
try{if(CAP){let pf='?';try{pf=CAP.getPlatform?CAP.getPlatform():(CAP.isNativePlatform&&CAP.isNativePlatform()?'native':'web')}catch(e){}
 LANDBG='platform='+pf+' reg='+(!!CAP.registerPlugin)+' plug='+(!!(CAP.Plugins&&CAP.Plugins.LanLink));
 if(CAP.Plugins&&CAP.Plugins.LanLink)LAN=CAP.Plugins.LanLink;
 else if(pf!=='web'&&CAP.registerPlugin)LAN=CAP.registerPlugin('LanLink');
 else if(/Android/i.test(navigator.userAgent)&&CAP.registerPlugin)LAN=CAP.registerPlugin('LanLink')}}catch(e){LAN=null;LANDBG='err '+e}
const ZI=['norm','fast','strong','giant','spit','crawler','bloater','jumper','armored','screamer'];
function lanCall(fn,arg){try{const r=LAN[fn](arg);if(r&&r.catch)r.catch(()=>{});return r}catch(e){return Promise.reject(e)}}
function netSend(o){if(!LAN||!net.ok)return;lanCall('send',{data:JSON.stringify(o)})}
function netNow(o){if(net.role&&net.ok)netSend({t:'e',e:[o]})}
function netEv(o){if(net.role==='host'&&net.ok)net.ev.push(o)}
function netInit(){if(!LAN||net.inited)return;net.inited=true;
 LAN.addListener('msg',e=>{try{onNet(JSON.parse(e.data))}catch(_){}});
 LAN.addListener('status',e=>onStatus(e.state))}
function leaveNet(){if(LAN&&net.role)lanCall('close',{});net.role='';net.ok=false;net.inp2=null;net.snap=null;net.zm={};net.ev=[];P2=null}
function onStatus(st){
 if(st==='connected'){net.ok=true;if(net.role==='host'){net.status='Player 2 connected!';net.p2med=1;net.p2hp=100;netSend({t:'hello',hk:save.char,cs:save.skins.char[save.char]||''})}}
 else if(st==='closed'){const was=net.role;net.ok=false;
  if(was){net.status=was==='host'?'Player 2 left.':'Connection lost.';if(scene==='play'||scene==='over'||scene==='win'||scene==='end'){scene=was==='host'?'mphost':'mp';music(null)}
   if(was==='client'){net.role='';P2=null}else{net.inp2=null;P2=null}}}}
function onNet(m){
 if(m.t==='hello'){net.hostKind=m.hk;net.hs=m.cs||'';net.status='Connected to host. Waiting for host to start...'}
 else if(m.t==='i'&&net.role==='host'){net.inp2={dir:m.d,run:!!m.r,ax:m.ax,ay:m.ay,rv:!!m.rv};if(P2){if(m.j)P2.jb=.12;if(m.m)useMed(P2);if(m.sw)swapTo(P2,m.sw===1?null:m.sw-2);if(m.kf&&P2.prem)knifeStart(P2);if(m.gr)throwGren(P2,m.ax,m.ay)}}
 else if(m.t==='ld'&&net.role==='host'){net.ld2=m.ld.map(a=>a?wdef(a[0],{d:a[1],c:a[2],r:a[3]},a[4]||''):null);net.cs2=m.cs||'';net.prem2=!!m.kn;if(P2){P2.w=mkWeapons(net.ld2);P2.skin=net.cs2;P2.prem=net.prem2}}
 else if(m.t==='s'&&net.role==='client'){net.snap=m;if(m.e)for(const e of m.e)handleEv(e)}
 else if(m.t==='e'&&net.role==='client'){for(const e of m.e)handleEv(e)}}
function handleEv(e){
 if(e.k==='start'){net.hostKind=e.hk;net.zm={};scene='play';start(e.n)}
 else if(scene!=='play'&&e.k!=='over'&&e.k!=='win'&&e.k!=='done')return;
 else if(e.k==='done')completeLevel();
 else if(e.k==='win')bossWin();
 else if(e.k==='over'){scene='over';music(null)}
 else if(e.k==='boss'){if(e.g){const d=GBD[e.g];intro={t:3,a:d.name,b:d.quote}}else intro={t:3,a:BN[e.b-1],b:BQ[e.b-1]};SFX.roar();music('boss',e.b)}
 else if(e.k==='dlg'){if(playScene(e.key,true))dlg.net=1;if(e.key.startsWith('ally')){const m=allyGift(+e.key.slice(4));if(m)msg={s:m,t:3.5}}}
 else if(e.k==='dlgend')dlg=null
 else if(e.k==='coin'){save.coins+=e.n;run.coins+=e.n;persist();SFX.cp()}
 else if(e.k==='msg')msg={s:e.s,t:e.t}
 else if(e.k==='gren')GR.push({x:e.x,y:e.y,vx:e.vx,vy:e.vy,t:e.t,o:0})
 else if(e.k==='sup')SFX.cp()
 else if(e.k==='boom'){save.barrels++;fxBoom(e.x,e.y)}
 else if(e.k==='burst')fxBurst(e.x,e.y)
 else if(e.k==='roar'){SFX.roar();flash=e.f;shake=e.s}
 else if(e.k==='fire'){BU.push({x:e.x,y:e.y,vx:e.vx,vy:e.vy,d:0,l:.9,c:e.c,tr:e.tr,en:e.en});SFX.shot()}}
function netTick(dt){if(net.role!=='host'||!net.ok)return;net.acc+=dt;if(net.acc<.05)return;net.acc=0;
 const r1=v=>Math.round(v*10)/10,pk=q=>[r1(q.x),r1(q.y),Math.round(q.vy),q.onG?1:0,q.face,q.mv,q.run?1:0,q.moving?1:0,Math.round(q.hp),q.down?1:0,q.hurt>0?1:0,q.fire>0?1:0,r1(curW(q).rl>0?curW(q).rl:0),curW(q).ammo,q.med,r1(q.step),Math.round(q.ax),Math.round(q.ay),r1(q.rv),r1(q.dt),q.cw,curW(q).key,curW(q).def.sk||'',q.kn>0?r1(q.kn):0,q.climb?1:0,q.skin||''];
 const pl=PS(),zs=[];
 for(const z of Z)if(pl.some(q=>Math.abs(z.x-q.x)<W+140))zs.push([z.id,ZI.indexOf(z.t),r1(z.x),Math.round(z.y),z.f,z.st==='move'?1:0,z.atk>0?1:0,z.hurt>0?1:0,z.dead>0?r1(z.dead):0,z.air?1:0,z.rage>0?1:0,z.scream>0?1:0]);
 const m={t:'s',p:[pk(P),P2?pk(P2):null],z:zs,ex:[],l:BL.map(b=>[Math.round(b.x),Math.round(b.y),b.wave?1:0,b.c||0]),e:net.ev};
 BR.forEach((b,i)=>{if(b.hp<=0)m.ex.push(i)});
 if(boss)m.b=[boss.k,r1(boss.x),boss.y,Math.round(boss.hp),Math.round(boss.max),boss.ph,boss.st,boss.f,boss.hurt>0?1:0,boss.dead>0?r1(boss.dead):0,boss.tr>0?1:0,boss.grand?1:0,boss.att||'',boss.hue||0];
 net.ev=[];netSend(m)}
function setRemote(q,a,own){
 q.hp=a[8];q.down=!!a[9];q.hurt=a[10]?.3:0;q.fire=a[11]?.05:0;q.med=a[14];q.rv=a[18];q.dt=a[19];q.kn=a[23];q.climb=a[24];
 if(own){const w=curW(q);if(w){w.ammo=a[13];w.rl=a[12]}}else{q.cw=0;if(!q.w||!q.w[1]||q.w[1].key!==a[21]&&a[21]!=='colt'){q.w=mkWeapons([wdef('colt'),a[21]==='colt'?null:wdef(a[21],null,a[22])])}q.cw=(a[21]==='colt'||!q.w[1])?0:1;const w=curW(q);w.ammo=a[13];w.rl=a[12];q.skin=a[25]}
 q.tx=a[0];q.ty=a[1];
 if(own){if(Math.abs(q.x-a[0])>60||Math.abs(q.y-a[1])>60){q.x=a[0];q.y=a[1]}}
 else{q.face=a[4];q.mv=a[5];q.run=!!a[6];q.moving=!!a[7];q.onG=!!a[3];q.vy=a[2];q.step=a[15];q.ax=a[16];q.ay=a[17]}}
function applySnap(m){
 if(m.p[1]&&P2){setRemote(P,m.p[1],true);setRemote(P2,m.p[0],false)}
 const seen={};
 for(const a of m.z){let z=net.zm[a[0]];
  if(!z){const t=ZI[a[1]],d=ZT[t];z=net.zm[a[0]]={id:a[0],t,x:a[2],y:a[3],sc:d.sc,bh:d.bh,an:Math.random()*9,hurt:0,dead:0,atk:0,air:false,st:'idle',f:-1,af:0};Z.push(z)}
  z.tx=a[2];z.ty=a[3];z.f=a[4];z.st=a[5]?'move':'idle';if(a[6]&&!z.af)z.atk=.4;z.af=a[6];z.hurt=a[7]?.1:0;
  if(a[8]>0){if(!(z.dead>0))z.dead=a[8]}else z.dead=0;
  z.air=!!a[9];z.rage=a[10]?1:0;z.scream=a[11]?.3:0;seen[a[0]]=1}
 for(let i=Z.length-1;i>=0;i--)if(!seen[Z[i].id]){delete net.zm[Z[i].id];Z.splice(i,1)}
 for(const i of m.ex)if(BR[i])BR[i].hp=0;
 BL=m.l.map(a=>({x:a[0],y:a[1],wave:a[2],c:a[3]||undefined}));
 if(m.b){const a=m.b;if(!boss||boss.k!==a[0]){if(a[11]){const d=GBD[a[0]];boss={grand:a[0],k:a[0],d,name:d.name,sc:1,x:a[1],y:a[2],hp:a[3],max:a[4],ph:a[5],st:a[6],f:a[7],hurt:0,dead:0,tr:0,t:0,hy:d.hy,hr:d.hr,lw:d.lw,lh:d.lh,bw:d.bw,top:d.top}}else{const d=bossDef(a[0]);boss={k:a[0],d,name:d.name,sc:d.sc,x:a[1],y:a[2],hp:a[3],max:a[4],ph:a[5],st:a[6],f:a[7],hurt:0,dead:0,tr:0,t:0}}}
  boss.att=a[12];boss.hue=a[13]||0;
  boss.tx=a[1];boss.y=a[2];boss.hp=a[3];boss.max=a[4];boss.ph=a[5];boss.st=a[6];boss.f=a[7];boss.hurt=a[8]?.1:0;boss.tr=a[10]?1:0;
  if(a[9]>0){if(!(boss.dead>0))boss.dead=a[9]}else boss.dead=0}else boss=null}
function clientUpdate(dt){
 if(shake>0)shake-=dt;if(flash>0)flash-=dt;if(msg){msg.t-=dt;if(msg.t<=0)msg=null}
 if(dlg){dlgTick(dt);if(net.snap){applySnap(net.snap);net.snap=null}return}
 if(cine){cineTick(dt);if(net.snap){applySnap(net.snap);net.snap=null}return}
 const frozen=intro&&intro.t>0;if(frozen)intro.t-=dt;
 if(net.snap){applySnap(net.snap);net.snap=null}
 const inp=inputLocal();if(frozen)inp.dir=0;
 if(jumpBuf>0){P.jb=.12;net.pj=1;jumpBuf=0}
 stepP(P,inp,dt,true);
 if(P.tx!==undefined){const d=P.tx-P.x,e=P.ty-P.y;if(!P.moving)P.x+=d*Math.min(1,dt*10);else if(Math.abs(d)>30)P.x+=d*Math.min(1,dt*6);if(Math.abs(e)>20)P.y+=e*Math.min(1,dt*6)}
 if(P2&&P2.tx!==undefined){const k=Math.min(1,dt*15);P2.x+=(P2.tx-P2.x)*k;P2.y+=(P2.ty-P2.y)*k}
 for(const z of Z){if(z.tx!==undefined){const k=Math.min(1,dt*14);z.x+=(z.tx-z.x)*k;z.y+=(z.ty-z.y)*k}z.an+=dt;if(z.atk>0)z.atk-=dt;if(z.dead>0)z.dead+=dt}
 if(boss){if(boss.tx!==undefined)boss.x+=(boss.tx-boss.x)*Math.min(1,dt*14);if(boss.dead>0)boss.dead+=dt}
 for(let i=GR.length-1;i>=0;i--){const o=GR[i];o.t-=dt;o.vy+=420*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const gy=groundAt(o.x)-2;if(o.y>gy&&o.vy>0){o.y=gy;o.vy*=-.3;o.vx*=.6}if(o.t<=0){grenBoom(o,false);GR.splice(i,1)}}
 for(let i=BU.length-1;i>=0;i--){const b=BU[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.l<=0||b.y>GY+60)BU.splice(i,1)}
 for(let i=PA.length-1;i>=0;i--){const p=PA[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g===undefined?200:p.g)*dt;p.l-=dt;if(p.l<=0)PA.splice(i,1)}
 const cf=(P.down&&P2&&!P2.down)?P2:P;cam=Math.max(0,Math.min(ARENA,cf.x-W*.4));const tcy=Math.max(-72,Math.min(46,(cf.y-GY)*.75));camY+=(tcy-camY)*Math.min(1,dt*4);
 net.ia+=dt;if(net.ia>=.033){net.ia=0;netSend({t:'i',d:inp.dir,r:inp.run?1:0,ax:Math.round(inp.ax),ay:Math.round(inp.ay),rv:inp.rv?1:0,j:net.pj,m:net.pm,sw:net.psw||0,kf:net.pk,gr:net.pg||0});net.pg=0;net.pj=0;net.pm=0;net.psw=0;net.pk=0}}
function hostGame(){netInit();net.role='host';net.ok=false;net.status='Starting hotspot server...';net.ips=[];scene='mphost';
 lanCall('host',{}).then(r=>{net.ips=(r&&r.ips)||[];net.status='Waiting for player 2...'}).catch(e=>{net.status='Server error: '+(e&&e.message||e)})}
function joinPrep(){netInit();net.role='';net.ok=false;net.status='Join the host\'s hotspot Wi-Fi first.';net.gw='';scene='mpjoin';
 lanCall('gateway',{}).then(r=>{net.gw=(r&&r.ip)||''}).catch(()=>{})}
function joinTo(ip){if(!ip)return;net.role='client';net.ok=false;net.status='Connecting to '+ip+'...';
 lanCall('join',{ip}).then(()=>{net.ok=true;sendLoad();net.status='Connected. Waiting for host to start...'}).catch(e=>{net.role='';net.status='Could not connect: '+(e&&e.message||e)})}


function sendLoad(){const L=myLoad().map(d=>d?[d.key,wlv(d.key).d,wlv(d.key).c,wlv(d.key).r,save.skins.gun[d.key]||'']:null);netSend({t:'ld',ld:L,cs:save.skins.char[save.char]||'',kn:save.prem.knife?1:0})}
