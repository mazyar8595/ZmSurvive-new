/* ---------- menus ---------- */
let btns=[];const ENDLEN=17,TGID='@MazyGe';
function h53(s){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0,c;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0)}
const CODEH={knife:5995677174064193,pack:3008910058672977};
function tryCode(c){c=(c||'').trim();const h=h53('zm|'+c);if(h===CODEH.knife){save.prem.knife=true;persist();return'KARAMBIT KNIFE UNLOCKED!'}if(h===CODEH.pack){save.prem.pack=true;persist();return'SPACE GUN PACK UNLOCKED!'}return c?'WRONG CODE':''}
function openTG(){const u='https://t.me/MazyGe',a='tg://resolve?domain=MazyGe';if(LAN){lanCall('openUrl',{url:a,alt:u})}else{try{window.open(u,'_blank')}catch(e){location.href=u}}}
const RC={COMMON:'#c8c8c8',RARE:'#5ab0ff',EPIC:'#c070ff',LEGENDARY:'#ffb030'};
function mbtn(id,s,x,y,w,h,en,col){btns.push({id,s,x,y,w,h,en:en!==false});const hot=en!==false&&inB({x,y,w,h},mouse);
 g.save();rrp(x,y,w,h,4);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,hot?'#8a2a1c':(col?'#2a2438':'#3a1410'));gr.addColorStop(1,hot?'#5a1208':'#1c0806');g.fillStyle=en===false?'#1a1010':gr;g.fill();
 g.strokeStyle=en===false?'#332':(hot?'#ffb050':(col||'#a03a24'));g.lineWidth=1.2;g.stroke();g.restore();
 txt(s,x+w/2,y+h/2-4,Math.max(5,Math.min(9,(w-8)/(s.length*.62))),en===false?'#555':hot?'#ffe060':'#f0dccb','center',en===false?0:1)}
function menuBG(){
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0c0410');gr.addColorStop(.6,'#5a1a10');gr.addColorStop(1,'#d05a10');g.fillStyle=gr;g.fillRect(-140,0,W+280,H);
 for(let L=0;L<3;L++)for(const b of lay[L]){const sx=((b.x-T*[3,6,10][L])%1920+1920)%1920-100;if(sx>W+140)continue;R(sx,H-b.h*.9-8,b.w,b.h*.9+8,['#2a0f1c','#1c0812','#100510'][L]);if(b.w2>.7)R(sx+b.w/2-2,H-b.h*.9-14-Math.sin(T*9+b.x)*2,4,8,'#ff7a1a')}
 for(const e of embers)R(e.x,e.y,e.s,e.s,'#ffa040')}
function hatIcon(x,y,s){g.save();g.translate(x,y);g.rotate(-.12);g.scale(s,s);
 g.beginPath();g.ellipse(0,2,20,5,0,0,6.3);g.fillStyle='#4a3020';g.fill();g.strokeStyle='#1a0e08';g.lineWidth=1.2;g.stroke();
 g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(-11,-10,-7,-12);g.quadraticCurveTo(0,-9,7,-12);g.quadraticCurveTo(11,-10,9,0);g.closePath();g.fillStyle='#6b4423';g.fill();g.stroke();
 g.fillStyle='#1a1410';g.fillRect(-9,-2,18,3);poly([0,-9,1.5,-5,5,-5,2,-3,3,0,0,-2,-3,0,-2,-3,-5,-5,-1.5,-5],'#e8c030',1);g.restore()}
const ACH=[['SURVIVOR','Reach the safe city',()=>save.done],['GIANT SLAYER','Defeat all 8 giants',()=>Object.keys(GRAND).every(l=>save.maxLvl>+l)],['ZOMBIE HUNTER','1000 zombies killed',()=>save.kills>=1000],['PYROMANIAC','Explode 50 barrels',()=>save.barrels>=50],['ARMED','Own 5 guns',()=>Object.keys(save.wp.own).length>=5],['COLLECTOR','Own 6 skins',()=>save.skins.own.length>=6]];
function scenePanel(x,y,w,h){g.save();rrp(x,y,w,h,6);g.fillStyle='rgba(8,4,12,.78)';g.fill();g.strokeStyle='rgba(255,170,90,.35)';g.lineWidth=1;g.stroke();g.restore()}
function coinsTop(){txt('$'+save.coins,W-10,8,10,'#e8c030','right')}
/* ---- ending: safe city ---- */
function drawEnd(){
 const prev=lvl;lvl=TOTAL;cam=0;camY=0;drawBG();
 g.fillStyle=CITY.gnd[0];g.fillRect(0,GY,W,H);g.fillStyle=CITY.gnd[1];g.fillRect(0,GY,W,3);
 for(let x=0;x<W;x+=16){R(x,GY-2,2,4,'#2a6a22');R(x+6,GY-3,2,5,'#3a8a2a')}
 const t=endT,ally=['mara','dutch','lena','sam'],hug=t>6;
 const cx=Math.min(200,-30+t*45),nx=Math.min(168,-80+t*45);
 ally.forEach((a,i)=>{const tx=hug?236+i*0:300+i*34;const x=hug?Math.max(236+i*30,380-Math.max(0,t-4)*40+i*20-(i<2?40:0)):300+i*34;drawChar(Math.max(236+i*30,x),GY,{face:-1,kind:a,noGun:true,ph:t*8,moving:t>4&&t<7&&x>236+i*30,shake:hug&&i<2,st:STY[a]})});
 for(let i=0;i<5;i++)drawChar(410+i*14,GY,{face:-1,kind:'npc'+(i%4),noGun:true,ph:0,moving:false,shake:Math.sin(t*3+i)>0,st:STY['npc'+(i%4)]});
 drawChar(nx,GY,{face:1,kind:'negan',ph:t*8,moving:nx<168,noGun:true,shake:hug});
 drawChar(cx,GY,{face:1,kind:'rick',ph:t*8,moving:cx<200,noGun:true,shake:hug});
 confetti();if(t>6){for(let i=0;i<6;i++){const a=t*2+i,x=(cx+nx)/2+Math.cos(a)*30,y=GY-70-((t*20+i*13)%40);txt('<3',x,y,8,'#ff6a8a','center',0)}}
 lvl=prev;
 const L=['Cole and Bruiser walk through the gates of Haven City...','"Cole! Bruiser! You made it!"','No zombies. No fire. Just friends.','After 200 checkpoints, the road is finally over.'];
 R(0,0,W,34,'#000');R(0,H-34,W,34,'#000');txt(L[Math.min(3,t/4|0)],W/2,H-24,10,'#fff','center');txt('tap to skip',W-6,H-10,6,'#888','right',0);
 if(t>ENDLEN-1.2){g.globalAlpha=Math.min(1,(t-(ENDLEN-1.2))/1.2);R(0,0,W,H,'#000');g.globalAlpha=1}}
/* ---- chest ---- */
function drawChest(){const t=chestS.t,rw=run.reward;
 const gr=g.createRadialGradient(W/2,150,10,W/2,150,300);gr.addColorStop(0,'#3a2a14');gr.addColorStop(1,'#07050a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 txt(rw.boss+' DEFEATED',W/2,14,14,'#ffd060','center');
 const open=t>1.4,cx=W/2,cy=170;
 if(open){const k=Math.min(1,(t-1.4)*2);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i*.45+t*.5;g.fillStyle='rgba(255,220,120,'+(.12*k).toFixed(2)+')';g.beginPath();g.moveTo(cx,cy-16);g.lineTo(cx+Math.cos(a)*260,cy-16+Math.sin(a)*260);g.lineTo(cx+Math.cos(a+.16)*260,cy-16+Math.sin(a+.16)*260);g.fill()}g.restore()}
 g.save();g.translate(cx,cy);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,14,50,9,0,0,6.3);g.fill();
 cRR(-42,-18,84,32,4,'#7a4a20');for(let i=-1;i<=1;i++)cRR(i*28-4,-18,8,32,1,'#d8b040',1.6);cRR(-42,-2,84,6,1,'#d8b040',1.6);
 g.save();g.translate(-42,-18);g.rotate(open?-Math.min(1.15,(t-1.4)*4):Math.sin(t*30)*(t<1.4?.03:0));cRR(0,-20,84,22,6,'#8a5a2a');cRR(34,-20,16,22,1,'#d8b040',1.6);g.restore();
 cEl(0,-4,5,6,'#e8e0a0',1.6);g.restore();
 if(open&&t>1.9){const k=Math.min(1,(t-1.9)*2),sk=rw.skin?GSK[rw.skin]:null;g.globalAlpha=k;
  if(sk){txt('['+sk.r+']',W/2,50,10,RC[sk.r],'center');txt(sk.n.toUpperCase(),W/2,66,13,'#fff','center');
   g.save();g.translate(cx,112-6*Math.sin(t*3));g.scale(2.4,2.4);g.shadowColor=sk.bc;g.shadowBlur=10;g.lineCap='round';drawGun(g_key(),0,sk.tn);g.restore();
   txt('GUN SKIN  -  cosmetic only, no extra power',W/2,138,7,'#ccc','center')}
  if(rw.cs){const cs=CSK[rw.cs];txt('SURVIVOR SKIN: '+cs.n.toUpperCase()+'  ['+cs.r+']',W/2,214,8,RC[cs.r],'center')}
  if(rw.gm)txt(rw.gm,W/2,226,8,'#8aff8a','center');g.globalAlpha=1}
 if(t>2.8)mbtn('chestok',net.role==='client'?'CONTINUE':'CONTINUE',W/2-60,238,120,22)}
function g_key(){return save.wp.b||'hunter'}
/* ---- shop / inventory ---- */
const SHOPW=Object.keys(WP).filter(k=>!WP[k].prem&&k!=='colt').sort((a,b)=>WP[a].price-WP[b].price);
function statBar(x,y,w,v,m,c){R(x,y,w,5,'#000');R(x+1,y+1,(w-2)*Math.min(1,v/m),3,c)}
function giftAt(k){for(const l in GIFTS)if(GIFTS[l]===k)return+l;return 0}
function openShop(){if(scene!=='play'||!P||dlg||cine||(intro&&intro.t>0)||(run.done&&!restNow()))return;
 if(P2||net.role){const safe=!boss&&!Z.some(z=>z.dead<=0&&PS().some(q=>Math.abs(z.x-q.x)<330));if(!safe){msg={s:'SHOP LOCKED: ZOMBIES NEAR (CO-OP)',t:2};return}}
 scene='shop';shopFrom=true;shopTab=0;uiSel=null;lastBuy='';SFX.click()}
function exitShop(){if(shopFrom){shopFrom=false;ensureWeapons();P.w=mkWeapons(myLoad());P.cw=0;P.cd=.3;if(net.role==='client')sendLoad();scene='play';persist()}else scene='menu'}
function drawShop(){
 txt('SHOP',20,8,14,'#e8c090');coinsTop();
 ['GUNS','UPGRADES','PREMIUM'].forEach((s,i)=>mbtn('tab'+i,s,10+i*84,28,80,18,true,shopTab===i?'#ffb030':null));
 scenePanel(8,52,W-16,164);
 if(shopTab===0){const per=5,pg=Math.max(0,Math.min(shopPg,Math.ceil(SHOPW.length/per)-1));shopPg=pg;
  SHOPW.slice(pg*per,pg*per+per).forEach((k,i)=>{const w=WP[k],y=57+i*31,own=!!save.wp.own[k],eq=save.wp.b===k;
   g.save();g.translate(34,y+15);g.scale(1.3,1.3);drawGun(k,0,null);g.restore();
   txt(w.n,64,y+2,8,own?'#fff':'#ccc');txt(w.info,64,y+13,6,'#999',0);
   statBar(64,y+22,60,w.dmg*w.pel,300,'#ff6a50');statBar(130,y+22,40,1/w.rate,12,'#ffd050');
   const gl=giftAt(k);if(!own&&gl)txt('FREE AT CP '+gl,200,y+2,6,'#8aff8a',0);
   mbtn('buy_'+k,eq?'EQUIPPED':own?'EQUIP':'$'+w.price,382,y+3,84,22,!eq&&(own||save.coins>=w.price),eq?'#40a060':null)});
  mbtn('pg-','<',8,222,40,18);mbtn('pg+','>',54,222,40,18);txt('PAGE '+(pg+1)+'/'+Math.ceil(SHOPW.length/per),110,227,7,'#aaa',0)}
 else if(shopTab===1){
  const own=['colt'].concat(Object.keys(save.wp.own).filter(k=>k!=='colt'&&WP[k]));
  own.forEach((k,i)=>{const y=56+i*19;if(y>200)return;mbtn('sel_'+k,WP[k].n,12,y,130,17,true,uiSel===k||(!uiSel&&i===0)?'#ffb030':null)});
  const k=uiSel&&save.wp.own[uiSel]?uiSel:'colt',lv=wlv(k);txt(WP[k].n,152,58,10,'#ffe060');
  [['d','DAMAGE','+12% per level'],['c','MAGAZINE','+12% ammo per level'],['r','RELOAD','-9% time per level']].forEach((r,i)=>{const y=80+i*40,c=upCost(k,r[0]);
   txt(r[1],152,y,9,'#fff');txt(r[2],152,y+12,6,'#999',0);for(let p=0;p<5;p++){R(152+p*22,y+22,19,6,p<lv[r[0]]?'#ffb030':'#2a2020')}
   mbtn('up_'+r[0],lv[r[0]]>=5?'MAX':'$'+c,380,y+4,84,22,c>0&&save.coins>=c)});
  txt('Upgrades apply to this gun in every checkpoint.',152,206,6,'#888',0)}
 else{
  txt('PREMIUM WEAPONS',20,58,9,'#e8c090');
  [['SPACE GUN PACK','Plasma Rifle, Ion Railgun, Nova Scatter',save.prem.pack,'#46d8ff'],['KARAMBIT KNIFE','Spin it in your hand - just a cool trick. Button / key F',save.prem.knife,'#ff6a6a']].forEach((r,i)=>{const y=72+i*50;
   rrp(14,y,W-28,42,6);g.fillStyle='rgba(30,26,46,.9)';g.fill();g.strokeStyle=r[3];g.lineWidth=1.4;g.stroke();
   txt(r[0],24,y+5,10,r[3]);txt(r[1],24,y+20,7,'#bbb',0);txt(r[2]?'UNLOCKED':'LOCKED',24,y+30,7,r[2]?'#6aff8a':'#ff8a6a',0)});
  mbtn('code','ENTER THE CODE',30,178,190,26,true,'#46d8ff');mbtn('buyp','BUY',260,178,190,26,true,'#ffb030');
  if(lastBuy)txt(lastBuy,W/2,208,9,lastBuy.startsWith('WRONG')?'#ff6a6a':'#6aff8a','center')}
 mbtn('shopexit','BACK',10,240,70,22)}
function drawBuy(){scenePanel(30,30,W-60,170);
 txt('BUY PREMIUM WEAPONS',W/2,42,13,'#ffb030','center');
 txt('send me a message in Telegram',W/2,78,11,'#fff','center');txt(TGID,W/2,102,22,'#5ac8ff','center');
 txt('and I will give you the code.',W/2,138,9,'#ccc','center');txt('Then press ENTER THE CODE in the shop.',W/2,154,8,'#aaa','center');
 hatIcon(W/2-120,110,1.4);
 mbtn('tg','OPEN TELEGRAM',W/2-90,178,180,24,true,'#5ac8ff');mbtn('shopback','BACK',10,240,70,22)}
function drawInv(){
 txt('INVENTORY',20,8,14,'#e8c090');
 ['GUN SKINS','SURVIVOR SKINS','LOG'].forEach((s,i)=>mbtn('itab'+i,s,10+i*98,28,94,18,true,invTab===i?'#ffb030':null));
 scenePanel(8,52,W-16,176);txt('COINS $'+save.coins+'   MEDKITS '+save.medkits+'/2   KILLS '+save.kills,W-16,58,7,'#ddd','right',0);
 if(invTab===0){const ws=['colt'].concat(Object.keys(save.wp.own).filter(k=>k!=='colt'&&WP[k]));const wk=(uiSel&&ws.includes(uiSel)?uiSel:save.wp.b)||'colt';
  ws.forEach((k,i)=>mbtn('isel_'+k,WP[k].n.split(' ')[0],14+i*58,58,56,15,true,k===wk?'#ffb030':null));
  const sk=['']. concat(save.skins.own.filter(k=>GSK[k]));txt('Pick a skin for '+WP[wk].n+' (cosmetic only)',16,80,7,'#aaa',0);
  sk.forEach((k,i)=>{const x=14+(i%3)*152,y=94+((i/3)|0)*34,s=GSK[k],on=(save.skins.gun[wk]||'')===k;
   mbtn('gsk_'+wk+'_'+k,s?s.n:'NO SKIN',x,y,146,30,true,on?'#40a060':(s?RC[s.r]:null));if(s)txt(s.r,x+73,y+19,6,RC[s.r],'center',0)});
  if(sk.length===1)txt('Defeat giants and mini-bosses to open chests.',W/2,170,8,'#888','center')}
 else if(invTab===1){const kind=save.char;txt('Skins for '+CHARS[kind].name,16,64,8,'#aaa',0);
  const cs=['']. concat(Object.keys(CSK).filter(k=>CSK[k].k===kind&&save.skins.own.includes(k)));
  cs.forEach((k,i)=>{const x=14+(i%3)*152,y=82+((i/3)|0)*34,s=CSK[k],on=(save.skins.char[kind]||'')===k;mbtn('csk_'+kind+'_'+k,s?s.n:'DEFAULT',x,y,146,30,true,on?'#40a060':(s?RC[s.r]:null));if(s)txt(s.r,x+73,y+19,6,RC[s.r],'center',0)});
  g.save();g.translate(W-70,206);g.scale(1.6,1.6);drawChar(0,0,{face:1,kind:kind,skin:save.skins.char[kind]||'',noGun:true,ph:T*4,t:T});g.restore()}
 else{txt('BOSS REWARDS',16,64,9,'#e8a070',0);if(!save.rewards.length)txt('none yet - defeat THE BUTCHER at checkpoint 10',W/2,110,8,'#888','center');
  save.rewards.slice(-9).reverse().forEach((r,i)=>txt('CP '+r.lvl+'  '+r.boss+'  ->  '+(GSK[r.skin]?GSK[r.skin].n:CSK[r.skin]?CSK[r.skin].n:'coins'),16,80+i*14,7,GSK[r.skin]?RC[GSK[r.skin].r]:'#ccc',0))}
 mbtn('back','BACK',10,240,70,22)}
/* ---- settings / layout editor / about ---- */
function drawEdit(){
 g.fillStyle='#0e1220';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=1;for(let x=0;x<W;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 txt('BUTTON LAYOUT',W/2,8,12,'#e8c090','center');txt('Drag any button anywhere you like',W/2,24,8,'#9ab','center');
 const all=BTNS(true);for(const b of all){const sel=uiSel===b.id;drawButton(b,sel,true);txt(BDEF[b.id].n,b.x,b.y+b.r+5,6,sel?'#ffe060':'#aab','center',0)}
 mbtn('szm','SIZE -',100,40,56,18);mbtn('szp','SIZE +',160,40,56,18);txt('x'+(save.uis||1).toFixed(1),222,45,8,'#fff',0);mbtn('rst','RESET',262,40,56,18);mbtn('done','DONE',322,40,56,18,true,'#40a060')}
function drawAbout(){scenePanel(60,30,W-120,170);hatIcon(W/2,66,2);
 txt('ZMSURVIVE',W/2,84,14,'#d03018','center');txt('Made by Mazyar',W/2,108,9,'#ddd','center');
 txt('Telegram',W/2,130,8,'#999','center');txt(TGID,W/2,142,18,'#5ac8ff','center');
 mbtn('tg','OPEN TELEGRAM',W/2-80,170,160,24,true,'#5ac8ff');mbtn('setback','BACK',10,240,70,22)}
function slotInfo(n){try{const r=localStorage.getItem(slotKey(n));if(!r)return null;return JSON.parse(r)}catch(e){return null}}
function drawSlots(){txt('SAVE SLOTS',W/2,8,14,'#e8c090','center');txt('Progress saves automatically into the active slot.',W/2,26,7,'#aaa','center');
 for(let n=1;n<=10;n++){const x=14+((n-1)%2)*236,y=40+(((n-1)/2)|0)*36,d=n===SLOT?save:slotInfo(n),act=n===SLOT;
  mbtn('slot_'+n,'',x,y,226,32,true,act?'#40a060':null);
  txt('SLOT '+n+(act?'  (ACTIVE)':''),x+8,y+4,8,act?'#8aff8a':'#fff',0);
  txt(d&&d.has?(CHARS[d.char]?CHARS[d.char].name:d.char)+'  CP '+d.lvl+'/200  $'+d.coins:'EMPTY',x+8,y+17,7,d&&d.has?'#e8c090':'#777',0)}
 mbtn('slotdel','DELETE ACTIVE SLOT',W/2-90,222,180,18,true,'#a03030');mbtn('back','BACK',10,244,70,20)}
function drawMenu(){
 if(scene==='uiedit'){btns=[];drawEdit();R(mouse.x,mouse.y,3,3,'#fff');return}
 menuBG();btns=[];
 if(scene==='menu'){
  hatIcon(W/2-102,32,1.5);txt('A GAME BY MAZYAR',W/2,H-10,7,'#c09070','center',0);txt('ZMSURVIVE',W/2+6,16,26,'#d03018','center');txt('ZOMBIE APOCALYPSE  -  200 CHECKPOINTS',W/2,48,8,'#e8c090','center');
  const x=W/2-80;let y=62;const row=(id,s,en)=>{mbtn(id,s,x,y,160,19,en);y+=23};
  row('new','NEW GAME');row('cont',save.has?'CONTINUE  (CHECKPOINT '+save.lvl+')':'CONTINUE (no save)',save.has);row('chs','CHECKPOINTS',save.has);row('shop','SHOP   $'+save.coins);row('inv','INVENTORY');row('mp','MULTIPLAYER');row('set','SETTINGS');row('slots','SAVE SLOTS  (SLOT '+SLOT+')')}
 else if(scene==='slots')drawSlots();else if(scene==='shop')drawShop();else if(scene==='buy')drawBuy();else if(scene==='inv')drawInv();else if(scene==='about')drawAbout();
 else if(scene==='chest')drawChest();
 else if(scene==='select'){
  txt('CHOOSE YOUR SURVIVOR',W/2,12,14,'#e8c090','center');
  ['rick','negan'].forEach((k,i)=>{const cx=120+i*240,c=CHARS[k],on=sel===k;R(cx-90,40,180,160,on?'#4a1810':'#1e0a0a');R(cx-90,40,180,2,on?'#ffa030':'#442');
   btns.push({id:'pick_'+k,x:cx-90,y:40,w:180,h:160,en:1});
   g.save();g.translate(cx,178);g.scale(2,2);drawChar(0,0,{face:1,kind:k,skin:save.skins.char[k]||'',ph:T*5,moving:on,run:false,air:false,vy:0,hurt:false,down:false,ang:0,fire:0,rl:0,rlMax:1,wk:SIG[k],t:T});g.restore();
   txt(c.name,cx,48,11,on?'#ffe060':'#ccc','center');txt(WP[SIG[k]].n,cx,186,8,'#e8a070','center')});
  mbtn('go','START',W/2-60,212,120,22);mbtn('back','BACK',10,240,60,20)}
 else if(scene==='mp'){
  txt('MULTIPLAYER',W/2,12,16,'#e8c090','center');txt('2-player co-op over a phone hotspot',W/2,38,8,'#bbb','center');
  txt('The phone with the hotspot ON = HOST.  The other phone joins its Wi-Fi = JOIN.',W/2,56,7,'#999','center');
  if(!LAN){txt('Multiplayer works in the Android app (APK) only.',W/2,84,9,'#f66','center');txt(LANDBG,W/2,70,6,'#888','center')}
  mbtn('mph','HOST GAME',W/2-80,100,160,26,!!LAN);mbtn('mpj','JOIN GAME',W/2-80,134,160,26,!!LAN);
  if(net.status)txt(net.status,W/2,180,8,'#ffb030','center');
  mbtn('back','BACK',W/2-40,220,80,22)}
 else if(scene==='mphost'){
  txt('HOST GAME',W/2,10,16,'#e8c090','center');
  txt('Turn ON your phone hotspot. Player 2 joins it, then taps JOIN GAME.',W/2,36,7,'#bbb','center');
  txt('Your IP: '+(net.ips.length?net.ips.join('  /  '):'...'),W/2,52,9,'#fff','center');
  txt(net.status,W/2,70,9,net.ok?'#40e080':'#ffb030','center');
  txt('YOU: '+CHARS[save.char].name+'     PLAYER 2: '+CHARS[other(save.char)].name,W/2,92,8,'#e8d0c0','center');
  mbtn('hchr','SWAP CHARACTERS',W/2-80,108,160,20);
  mbtn('hnew','START NEW GAME',W/2-80,136,160,22,net.ok);
  mbtn('hcont','CONTINUE (CHECKPOINT '+save.lvl+')',W/2-80,162,160,22,net.ok&&save.has);
  mbtn('mpback','BACK',W/2-40,220,80,22)}
 else if(scene==='mpjoin'){
  txt('JOIN GAME',W/2,10,16,'#e8c090','center');
  txt('1) Connect this device to the HOST phone hotspot Wi-Fi',W/2,40,8,'#bbb','center');txt('2) Tap CONNECT',W/2,54,8,'#bbb','center');
  txt('Host IP: '+(net.gw||'(use ENTER IP)'),W/2,76,9,'#fff','center');
  txt(net.status,W/2,96,9,net.ok?'#40e080':'#ffb030','center');
  if(net.ok)txt('You will play as '+CHARS[other(net.hostKind)].name,W/2,114,8,'#e8d0c0','center');
  mbtn('jgo','CONNECT',W/2-80,134,160,24,!net.ok&&!!net.gw);mbtn('jip','ENTER IP',W/2-80,162,160,22,!net.ok);
  mbtn('mpback','BACK',W/2-40,220,80,22)}
 else if(scene==='chsel'){
  const ci=chap(selLvl),isB=!!GRAND[selLvl];
  txt('SELECT CHECKPOINT',W/2,12,14,'#e8c090','center');
  txt('CHECKPOINT '+selLvl+' / '+TOTAL,W/2,60,20,'#ffe060','center');
  txt(selLvl>=TOTAL?'HAVEN CITY - THE SAFE CITY':CHN[ci],W/2,90,9,'#e8a070','center');
  txt(GRAND[selLvl]?'GIANT: '+(GRAND[selLvl].n||GBD[GRAND[selLvl].k].name):isB?'BOSS: '+BN[selLvl/10-1]:selLvl>=TOTAL?'No zombies. The journey ends here.':'Reached: '+save.maxLvl+'   Saved: '+save.lvl,W/2,106,9,isB?'#ff6040':'#bbb','center');
  mbtn('m10','-10',W/2-130,130,50,22);mbtn('m1','-1',W/2-72,130,50,22);mbtn('p1','+1',W/2+22,130,50,22);mbtn('p10','+10',W/2+80,130,50,22);
  mbtn('chr','SURVIVOR: '+CHARS[save.char].name,W/2-90,166,180,22);
  mbtn('goL','PLAY',W/2-60,196,120,24);mbtn('back','BACK',10,240,60,20)}
 else if(scene==='set'){
  txt('SETTINGS',W/2,16,16,'#e8c090','center');
  mbtn('diff','DIFFICULTY: '+DIFFS[save.diff],W/2-100,50,200,22);mbtn('snd','SOUND: '+(save.sound?'ON':'OFF'),W/2-100,76,200,22);
  mbtn('lay','BUTTON LAYOUT  (MOVE BUTTONS)',W/2-100,102,200,22,true,'#5ab0ff');mbtn('about','ABOUT ME',W/2-100,128,200,22,true,'#5ac8ff');
  mbtn('unl','UNLOCK ALL CHECKPOINTS (TEST)',W/2-100,154,200,22);
  txt('Difficulty changes zombie HP, damage, count and boss health.',W/2,188,7,'#aaa','center');
  mbtn('back','BACK',W/2-40,220,80,22)}
 else if(scene==='over'){
  txt('YOU DIED',W/2,60,28,'#d02020','center');txt('CHECKPOINT '+lvl+'   KILLS '+run.kills+'   COINS +'+run.coins,W/2,100,10,'#ddd','center');
  mbtn('retry',net.role==='client'?'WAITING FOR HOST...':'RETRY CHECKPOINT '+lvl,W/2-100,134,200,24,net.role!=='client');mbtn('menu','MAIN MENU',W/2-100,164,200,24)}
 else if(scene==='win'){const rw=run.reward||{};
  txt(rw.grand?'GIANT DEFEATED':'BOSS DEFEATED',W/2,16,24,'#ffd060','center');txt(rw.boss||'',W/2,50,12,'#ff8060','center');
  txt('Checkpoint '+lvl+' complete   +1 medkit   Coins +'+run.coins,W/2,76,9,'#fff','center');
  const sk=rw.skin&&GSK[rw.skin];if(sk)txt('['+sk.r+'] '+sk.n+'  (gun skin, cosmetic only)',W/2,104,9,RC[sk.r],'center');
  if(rw.gm)txt(rw.gm,W/2,120,9,'#8aff8a','center');
  mbtn('next',net.role==='client'?'WAITING FOR HOST...':'NEXT CHECKPOINT',W/2-90,160,180,24,net.role!=='client');mbtn('menu','MAIN MENU',W/2-90,192,180,22)}
 else if(scene==='end'){
  txt('YOU SURVIVED',W/2,8,26,'#ffd060','center');txt('A game by Mazyar  -  Telegram '+TGID,W/2,H-12,7,'#c09070','center',0);
  txt('Completed checkpoints: '+TOTAL+' / '+TOTAL,W/2,44,9,'#fff','center');txt('Giants defeated: 8 / 8   Bosses defeated: '+save.bosses,W/2,58,9,'#fff','center');
  txt('Zombies killed: '+save.kills+'   Barrels exploded: '+save.barrels,W/2,72,9,'#fff','center');txt('Time survived: '+Math.floor(save.time/60)+' min   Coins: $'+save.coins,W/2,86,9,'#fff','center');
  txt('SURVIVAL ACHIEVEMENTS',W/2,108,9,'#e8a070','center');
  ACH.forEach((a,i)=>txt((a[2]()?'[X] ':'[ ] ')+a[0]+' - '+a[1],W/2,124+i*14,8,a[2]()?'#ffd060':'#777','center'));
  mbtn('menu','MAIN MENU',W/2-70,214,140,24)}
 R(mouse.x,mouse.y,3,3,'#fff')}
function menuClick(p){mouse=p;
 if(scene==='end'&&endT<ENDLEN){endT=ENDLEN;return}
 for(const b of btns){if(!b.en||!inB(b,p))continue;const id=b.id;SFX.click();
 if(id==='mp'){scene='mp';net.status=''}else if(id==='mph')hostGame();else if(id==='mpj')joinPrep();
 else if(id==='mpback'){leaveNet();scene='mp';net.status=''}else if(id==='hchr'){save.char=other(save.char);persist()}
 else if(id==='hnew'){save.lvl=1;save.medkits=1;save.done=false;save.story={};net.p2med=1;net.p2hp=100;persist();start(1)}
 else if(id==='hcont'){net.p2med=net.p2med==null?1:net.p2med;start(save.lvl)}
 else if(id==='jgo')joinTo(net.gw);
 else if(id==='jip'){let v='';try{v=prompt('Host IP address (shown on the host phone):',net.gw||'192.168.43.1')}catch(e){}if(v)joinTo(v.trim())}
 else if(id==='new'){scene='select'}else if(id==='cont'){save=loadSave();sel=save.char;start(save.lvl)}
 else if(id==='chs'){selLvl=Math.min(save.maxLvl,Math.max(1,save.lvl));scene='chsel'}
 else if(id==='inv'){scene='inv';uiSel=null}else if(id==='set')scene='set';else if(id==='shop'){scene='shop';uiSel=null;lastBuy=''}
 else if(id.startsWith('pick_'))sel=id.slice(5);
 else if(id==='go'){save.char=sel;save.lvl=1;save.medkits=1;save.done=false;save.story={};persist();start(1)}
 else if(id==='goL'){persist();start(selLvl)}
 else if(id==='m10')selLvl=Math.max(1,selLvl-10);else if(id==='m1')selLvl=Math.max(1,selLvl-1);
 else if(id==='p1')selLvl=Math.min(save.maxLvl,selLvl+1);else if(id==='p10')selLvl=Math.min(save.maxLvl,selLvl+10);
 else if(id==='chr'){save.char=save.char==='rick'?'negan':'rick';persist()}
 else if(id==='back'){if(scene==='set'&&setFrom){setFrom=false;scene='play'}else scene='menu'}
 else if(id==='diff'){save.diff=(save.diff+1)%4;persist()}
 else if(id==='snd'){save.sound=!save.sound;persist();if(!save.sound)music(null)}
 else if(id==='unl'){save.maxLvl=TOTAL;persist()}
 else if(id==='lay'){scene='uiedit';uiSel=null}else if(id==='about')scene='about';else if(id==='setback')scene='set';
 else if(id==='slots')scene='slots';
 else if(id.startsWith('slot_')){persist();SLOT=+id.slice(5);try{localStorage.setItem('zmsurvive_slot',SLOT)}catch(e){}save=loadSave();sel=save.char;ensureWeapons();scene='menu'}
 else if(id==='slotdel'){let ok=false;try{ok=confirm('Delete all progress in slot '+SLOT+'?')}catch(e){}if(ok){try{localStorage.removeItem(slotKey(SLOT))}catch(e){}save=loadSave();ensureWeapons();persist()}}
 else if(id==='shopexit')exitShop();
 else if(id==='tg')openTG();else if(id==='buyp'){scene='buy'}else if(id==='shopback'){scene='shop'}
 else if(id==='code'){let v='';try{v=prompt('Enter the code:','')}catch(e){}lastBuy=tryCode(v)||''}
 else if(id.startsWith('tab'))shopTab=+id[3];else if(id==='pg+')shopPg++;else if(id==='pg-')shopPg=Math.max(0,shopPg-1);
 else if(id.startsWith('buy_')){const k=id.slice(4),w=WP[k];if(!save.wp.own[k]&&save.coins>=w.price){save.coins-=w.price;save.wp.own[k]={d:0,c:0,r:0};SFX.cp()}if(save.wp.own[k]){save.wp.b=k;if(save.wp.a===k)save.wp.a='colt'}persist()}
 else if(id.startsWith('sel_'))uiSel=id.slice(4);
 else if(id.startsWith('up_')){const k=uiSel&&save.wp.own[uiSel]?uiSel:'colt';upgrade(k,id[3])}
 else if(id.startsWith('itab'))invTab=+id[4];
 else if(id.startsWith('isel_'))uiSel=id.slice(5);
 else if(id.startsWith('gsk_')){const [,k,s]=id.split('_');if(s)save.skins.gun[k]=s;else delete save.skins.gun[k];persist()}
 else if(id.startsWith('csk_')){const [,k,s]=id.split('_');save.skins.char[k]=s||'';persist()}
 else if(id==='szm'){save.uis=Math.max(.7,Math.round(((save.uis||1)-.1)*10)/10);persist()}else if(id==='szp'){save.uis=Math.min(1.6,Math.round(((save.uis||1)+.1)*10)/10);persist()}
 else if(id==='rst'){save.ui={};save.uis=1;persist()}else if(id==='done'){scene='set'}
 else if(id==='chestok'){scene='win'}
 else if(id==='retry')start(lvl);
 else if(id==='next')start(lvl+1);
 else if(id==='menu'){if(net.role)leaveNet();scene='menu';music(null)}
 return}
 if(scene==='uiedit'){const b=hitBtn(p,true);if(b){dragId=b.id;uiSel=b.id;if(!save.ui)save.ui={};if(!save.ui[b.id])save.ui[b.id]=[b.x,b.y]}}}
