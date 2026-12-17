/* ---------- pause menu + loadout (overlays on top of the game) ---------- */
let ov='',ovConf='',loFrom='',loSlot=0,setFrom=false;
function ovBlocked(){return scene!=='play'||!P||cine||(intro&&intro.t>0)}
function openPause(){if(ovBlocked()||ov)return;ov='pause';for(const k in K)K[k]=0;for(const k in TB)delete TB[k];SFX.click()}
function openLoadout(from){if(ovBlocked()||(ov&&ov!=='pause'))return;if(restNow&&0)return;ov='loadout';loFrom=from||'';loSlot=0;for(const k in K)K[k]=0;SFX.click()}
function closeOv(){ov='';ovConf='';SFX.click()}
function escKey(){
 if(scene==='play'){
  if(ov==='loadout'){ov=loFrom==='pause'?'pause':'';SFX.click()}else if(ov==='confirm'){ov='pause';SFX.click()}else if(ov==='pause')closeOv();else openPause()}
 else if(scene==='set'&&setFrom){setFrom=false;scene='play'}
 else if(scene==='shop'&&shopFrom)exitShop();
 else if(scene==='uiedit'||scene==='about')scene='set';
 else if(scene==='shop'||scene==='inv'||scene==='set')scene='menu'}
window.__back=function(){try{escKey()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='play'&&!ov&&!net.role)openPause()});
function availGuns(){ensureWeapons();const o=Object.keys(save.wp.own).filter(k=>WP[k]&&!(WP[k].prem&&!save.prem.pack));if(save.prem.pack)for(const k of Object.keys(WP))if(WP[k].prem&&!o.includes(k))o.push(k);
 o.sort((a,b)=>(WP[a].price||0)-(WP[b].price||0)+((WP[a].prem?1e5:0)-(WP[b].prem?1e5:0)));return o}
function applyLoad(){ensureWeapons();const nw=mkWeapons(myLoad());nw.forEach((w,i)=>{const o=P.w[i]&&P.w[i];const old=P.w.find(x=>x&&w&&x.key===w.key);if(old){old.def=w.def;nw[i]=old}});P.w=nw;P.cw=0;P.cd=.3;persist();if(net.role==='client')sendLoad()}
function setSlot(slot,key){ensureWeapons();if(!save.wp.own[key])save.wp.own[key]={d:0,c:0,r:0};
 const ka=save.wp.a||'colt',kb=save.wp.b;let a=ka,b=kb;
 if(slot===0){a=key;if(b===key)b=ka}else{b=key;if(a===key)a=kb}
 save.wp.a=a;save.wp.b=b;applyLoad();SFX.swap()}
function statLine(k){const d=wdef(k);return'DMG '+Math.round(d.dmg)+'x'+d.pel+'  AMMO '+d.clip}
function drawOverlay(){
 btns=[];g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,0,W,H);const cx=W/2;
 if(ov==='pause'||ov==='confirm'){
  scenePanel(cx-110,14,220,226);txt('PAUSED',cx,24,16,'#e8c090','center');
  if(ov==='confirm'){txt(ovConf==='quit'?'QUIT THE GAME?':'LEAVE TO MAIN MENU?',cx,90,10,'#fff','center');txt('Progress is saved at every checkpoint.',cx,108,7,'#aaa','center');
   mbtn('yes','YES',cx-90,140,80,26,true,'#a03030');mbtn('no','NO',cx+10,140,80,26,true,'#40a060');return}
  const x=cx-85;let y=52;const row=(id,s,en,col)=>{mbtn(id,s,x,y,170,22,en,col);y+=27};
  row('resume','RESUME',true,'#40a060');row('loadout','LOADOUT   [TAB]',true);row('pshop','SHOP / UPGRADE   [B]',true);row('pset','SETTINGS',!net.role);row('pmenu','MAIN MENU',true);row('pquit','QUIT GAME',true,'#a03030');
  txt(net.role?'CO-OP: THE GAME KEEPS RUNNING':'GAME PAUSED',cx,y+2,6,net.role?'#ffb030':'#888','center',0)}
 else if(ov==='loadout'){
  const av=availGuns(),pw=Math.min(W-16,460),px=cx-pw/2;scenePanel(px,6,pw,H-12);
  txt('LOADOUT',cx,12,14,'#e8c090','center');txt('Pick a gun for each slot  -  Q / R swaps in battle',cx,30,6,'#aaa','center',0);
  const slots=[save.wp.a||'colt',save.wp.b];
  for(let i=0;i<2;i++){const bx=px+10+i*(pw/2-5),bw=pw/2-15,k=slots[i],sel=loSlot===i;
   mbtn('slot'+i,'',bx,42,bw,38,true,sel?'#ffb030':null);
   txt('SLOT '+(i+1)+(sel?'  <':''),bx+6,46,7,sel?'#ffe060':'#bbb',0);txt(WP[k].n,bx+6,57,8,'#fff',0);txt(statLine(k),bx+6,69,6,'#e8c090',0);
   g.save();g.translate(bx+bw-30,64);g.scale(1.3,1.3);drawGun(k,false,null);g.restore()}
  txt('TAP A GUN TO PUT IT IN SLOT '+(loSlot+1),cx,86,7,'#ffe060','center');
  const cols=Math.max(3,Math.min(4,Math.floor((pw-12)/112))),cw=(pw-12)/cols;
  av.forEach((k,i)=>{const bx=px+6+(i%cols)*cw+2,by=98+((i/cols)|0)*34,bw=cw-4,used=slots.indexOf(k);
   mbtn('lg_'+k,'',bx,by,bw,30,true,used>=0?'#40a060':(WP[k].prem?'#46d8ff':null));
   g.save();g.translate(bx+22,by+17);g.scale(.85,.85);drawGun(k,false,null);g.restore();
   txt(WP[k].n,bx+44,by+4,Math.min(7,(bw-48)/(WP[k].n.length*.62)),'#fff',0);txt(statLine(k),bx+44,by+16,5,'#c8b090',0);
   if(used>=0)txt('SLOT '+(used+1),bx+bw-4,by+19,5,'#8aff8a','right',0)});
  mbtn('lodone','DONE',cx-45,H-30,90,20,true,'#40a060')}}
function ovClick(p){mouse=p;
 for(const b of btns){if(!b.en||!inB(b,p))continue;const id=b.id;SFX.click();
  if(id==='resume')closeOv();else if(id==='loadout')openLoadoutFromPause();
  else if(id==='pshop'){ov='';openShop()}else if(id==='pset'){setFrom=true;scene='set'}
  else if(id==='pmenu'){ov='confirm';ovConf='menu'}else if(id==='pquit'){ov='confirm';ovConf='quit'}
  else if(id==='no')ov='pause';
  else if(id==='yes'){persist();if(ovConf==='quit'){if(net.role)leaveNet();if(LAN)lanCall('exitApp',{});else{try{window.close()}catch(e){}}ov='';scene='menu';music(null)}else{if(net.role)leaveNet();ov='';scene='menu';music(null)}}
  else if(id==='lodone'){ov=loFrom==='pause'?'pause':''}
  else if(id==='slot0')loSlot=0;else if(id==='slot1')loSlot=1;
  else if(id.startsWith('lg_'))setSlot(loSlot,id.slice(3));
  return}}
function openLoadoutFromPause(){ov='';openLoadout('pause')}
