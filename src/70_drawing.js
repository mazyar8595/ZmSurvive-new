/* ---------- drawing: world ---------- */
function skyFill(th){const gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,th.sky[0]);gr.addColorStop(.6,th.sky[1]);gr.addColorStop(1,th.sky[2]);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function drawBG(){
 const th=theme(),env=th.env,fs=[.15,.35,.6];
 skyFill(th);
 g.save();g.translate(0,-camY*.4);
 if(env==='haven'){g.fillStyle='#fff6b0';g.beginPath();g.arc(390,52,20,0,6.3);g.fill();g.globalAlpha=.25;g.beginPath();g.arc(390,52,34,0,6.3);g.fill();g.globalAlpha=1;
  for(let i=0;i<4;i++){const cx=((i*170-cam*.05+T*3)%640+640)%640-80;g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(cx,34+i*12,34,9,0,0,6.3);g.ellipse(cx+20,30+i*12,22,8,0,0,6.3);g.fill()}}
 else{g.fillStyle=th.moon;g.beginPath();g.arc(391,37,11,0,6.3);g.fill();g.globalAlpha=.12;g.beginPath();g.arc(391,37,20,0,6.3);g.fill();g.globalAlpha=1}
 if(env==='hwy'){g.fillStyle='rgba(255,170,80,.25)';g.fillRect(0,GY-70,W,70)}
 for(let L=0;L<3;L++)for(const b of lay[L]){const T2=1920;let sx=((b.x-cam*fs[L])%T2+T2)%T2-100;if(sx>W)continue;
  if(env==='swamp'){const h=b.h*1.1;g.fillStyle=th.b[L];g.fillRect(sx+b.w/2-3,GY-h,6,h);
   g.beginPath();g.ellipse(sx+b.w/2,GY-h,b.w*.7,b.h*.28,0,0,6.3);g.ellipse(sx+b.w/2-14,GY-h+14,b.w*.5,b.h*.2,0,0,6.3);g.fill();
   if(L>0&&b.w2>.6){g.fillStyle='rgba(180,255,90,'+(.4+.4*Math.sin(T*3+b.x)).toFixed(2)+')';g.fillRect(sx+b.w/2+8,GY-h/2+Math.sin(T+b.x)*8,2,2)}continue}
  R(sx,GY-b.h,b.w,b.h,th.b[L]);
  if(env==='factory'&&b.w2>.5){R(sx+b.w*.6,GY-b.h-28,8,28,th.b[L]);g.globalAlpha=.35;g.fillStyle='#555';g.beginPath();g.ellipse(sx+b.w*.6+4+Math.sin(T+b.x)*6,GY-b.h-36-((T*8+b.x)%20),8,6,0,0,6.3);g.fill();g.globalAlpha=1}
  if(env==='haven'){R(sx,GY-b.h,b.w,3,'#e8f0ff');if(b.w2>.5)R(sx+b.w/2-1,GY-b.h-12,2,12,'#fff')}
  if(env==='hwy'&&b.w2>.7){R(sx+b.w/2,GY-b.h-24,2,24,th.b[L]);R(sx+b.w/2-10,GY-b.h-22,22,2,th.b[L])}
  if(L>0){const hv=env==='haven';for(let wy=GY-b.h+6;wy<GY-8;wy+=12)for(let wx=sx+4;wx<sx+b.w-4;wx+=9)if(((wx*7+wy*3+(b.w2*100|0))%11)<(th.ember&&!hv?2:6)){R(wx,wy,3,4,(Math.sin(T*8+wx)>.2&&L===2&&b.w2>.6)||hv||!th.ember?th.win:th.dim)}}
  if(th.ember&&env!=='haven'&&env!=='swamp'&&b.w2>.75&&L>0){R(sx+b.w/2-2,GY-b.h-6-Math.sin(T*9+b.x)*2,4,6+Math.sin(T*9+b.x)*2,th.ember)}}
 if(env==='swamp'){g.fillStyle='rgba(120,160,100,.12)';for(let i=0;i<3;i++)g.fillRect(0,GY-50+i*14+Math.sin(T*.5+i)*4,W,10)}
 g.restore()}
function drawGround(){const th=theme(),y0=GY,hv=th.env==='haven';
 g.fillStyle=th.gnd[0];g.fillRect(cam-0,y0,W,H+200);
 // draw in screen space (we are inside the world translate; use cam offset)
}
function building(r){const x=r.x-cam;if(x>W+20||x+r.w<-20)return;const th=theme(),top=r.y,hh=GY-top;
 const gr=g.createLinearGradient(0,top,0,GY);gr.addColorStop(0,'#3a3040');gr.addColorStop(1,'#1c1622');g.fillStyle=gr;g.fillRect(x,top,r.w,hh);
 g.fillStyle='#120c18';g.fillRect(x,top,r.w,4);g.fillStyle='#4a3e56';g.fillRect(x-4,top-5,r.w+8,6);g.fillStyle='#2a2234';g.fillRect(x-4,top+1,r.w+8,2);
 for(let wy=top+14;wy<GY-26;wy+=22)for(let wx=x+10;wx<x+r.w-16;wx+=26){const lit=((wx*5+wy*3+r.id*7)|0)%5<2;g.fillStyle=lit?th.win:'#14101a';g.fillRect(wx,wy,12,14);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(wx+5,wy,2,14)}
 g.fillStyle='#0e0a12';g.fillRect(x+r.w/2-9,GY-26,18,26);
 // roof details
 g.fillStyle='#5a4e66';g.fillRect(x+16,top-16,22,11);g.fillStyle='#2a2234';g.fillRect(x+18,top-14,18,2);
 g.fillStyle='#4a4050';g.fillRect(x+r.w-36,top-30,2,25);g.fillRect(x+r.w-42,top-26,14,2);
 if(!r.done){g.globalAlpha=.35+.25*Math.sin(T*4);g.fillStyle='#ff4040';g.fillRect(x+r.w-12,top-8,6,3);g.globalAlpha=1}}
function ladder(L){const x=L.x-cam;if(x<-10||x>W+10)return;g.fillStyle='#8a8f9c';g.fillRect(x-5,L.top,2,GY-L.top);g.fillRect(x+3,L.top,2,GY-L.top);g.fillStyle='#6a707c';for(let y=L.top+6;y<GY;y+=9)g.fillRect(x-5,y,10,2)}
function pit(p){const x=p.x-cam;if(x>W+20||x+p.w<-20)return;
 const gr=g.createLinearGradient(0,GY,0,p.floor);gr.addColorStop(0,'#0a0608');gr.addColorStop(1,'#241418');g.fillStyle=gr;g.fillRect(x,GY,p.w,H);
 g.fillStyle='#1c1014';g.fillRect(x,p.floor,p.w,H);g.fillStyle='#3a2228';g.fillRect(x,p.floor,p.w,3);
 for(let i=0;i<p.w;i+=26){g.fillStyle='rgba(255,255,255,.05)';g.fillRect(x+i+(i%52?6:0),GY+8+((i/26|0)%3)*14,18,2)}
 g.fillStyle=p.done?'rgba(80,255,120,.09)':'rgba(255,60,40,.13)';g.fillRect(x,GY,p.w,p.floor-GY);
 g.fillStyle='#2a1a18';g.fillRect(x-4,GY-1,5,7);g.fillRect(x+p.w-1,GY-1,5,7);
 // warning sign
 g.fillStyle='#e8b830';g.fillRect(x-22,GY-20,2,20);poly([x-26,GY-20,x-16,GY-20,x-21,GY-31],'#e8b830');txt('!',x-21,GY-27,6,'#222','center',0)}
function drawWorldObjs(){
 const th=theme();
 // ground
 g.fillStyle=th.gnd[0];g.fillRect(0,GY,W,H+240);g.fillStyle=th.gnd[1];g.fillRect(0,GY,W,3);
 for(let x=-(cam%24);x<W;x+=24)R(x,GY+10,10,2,th.gnd[1]);for(let x=-(cam%60);x<W;x+=60)R(x+10,GY+22,4,3,th.gnd[1]);
 if(th.env==='hwy'){for(let x=-(cam%50);x<W;x+=50)R(x,GY+14,24,2,'#d8c060')}
 if(th.env==='haven'){for(let x=-(cam%16);x<W;x+=16){R(x,GY-2,2,4,'#2a6a22');R(x+6,GY-3,2,5,'#3a8a2a')}for(let x=-(cam%90);x<W;x+=90)R(x+20,GY+6,3,3,['#ff6a8a','#ffe060','#fff'][(x/90|0)%3+0&1?1:0])}
 for(const r of ROOFS)building(r);
 for(const p of PITS)pit(p);
 for(const L of LAD)ladder(L);
 for(const q of PL){if(q.k==='roof')continue;const x=q.x-cam;if(x<-60||x>W)continue;
  if(q.k==='crate'){R(x,q.y,q.w,26,'#5a3a1a');R(x,q.y,q.w,3,'#7a5228');R(x+2,q.y+4,q.w-4,2,'#3a2410');R(x+q.w/2-1,q.y+3,2,23,'#3a2410')}
  else{const bot=q.k==='pstep'?GY+52:GY;R(x,q.y,q.w,bot-q.y,'#4a4658');R(x,q.y,q.w,4,'#7a7690');R(x,q.y+4,q.w,1,'#2a2634')}}
 for(const r of ROOFS){const x=r.x-cam-18;if(x>W+20||x+r.w+18<-20)continue;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,r.y+4,r.w+18,3)}
 for(const b of BR)if(b.hp>0&&b.sup){const x=b.x-cam;if(x>-20&&x<W+20){g.save();g.shadowColor='#6aff8a';g.shadowBlur=6+Math.sin(T*5)*3;cRR(x-11,b.y-20,22,20,3,'#3a6a3a',1.6);g.restore();g.fillStyle='#e8ffe8';g.fillRect(x-2,b.y-16,4,12);g.fillRect(x-6,b.y-12,12,4)}}
 for(const b of BR)if(b.hp>0&&!b.sup){const x=b.x-cam;if(x>-20&&x<W+20){R(x-9,b.y-24,18,24,'#a82a1a');R(x-9,b.y-24,3,24,'#7a1a10');R(x-9,b.y-19,18,2,'#333');R(x-9,b.y-8,18,2,'#333');R(x-3,b.y-16,6,6,'#ffd040');R(x-1,b.y-15,2,4,'#c02010')}}}
function drawFire(fx){const lit=run.done?1:.5,fl=Math.sin(T*13)*.5+Math.sin(T*7.3)*.5;
 // glow
 g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(fx,GY-12,4,fx,GY-12,60+lit*70);gr.addColorStop(0,'rgba(255,170,60,'+(.42*lit+.06*fl).toFixed(2)+')');gr.addColorStop(1,'rgba(255,100,20,0)');g.fillStyle=gr;g.fillRect(fx-140,GY-140,280,160);g.restore();
 // seat logs
 for(const s of[-1,1]){const lx=fx+s*26;R(lx-10,GY-8,20,8,'#4a3020');R(lx-10,GY-8,20,2,'#6a4a30');el(lx+(s<0?-10:10),GY-4,2,4,'#8a6a40')}
 // stones
 for(let i=0;i<9;i++){const a=i/9*6.283,sx=fx+Math.cos(a)*13,sy=GY-2+Math.sin(a)*3;el(sx,sy,3.2,2.2,i%2?'#6a6a74':'#54545e')}
 // crossed logs
 g.save();g.translate(fx,GY-4);g.rotate(.38);R(-12,-3,24,5,'#3a2414');R(-12,-3,24,1.4,'#5a3a22');g.rotate(-.76);R(-12,-3,24,5,'#3a2414');R(-12,-3,24,1.4,'#5a3a22');g.restore();
 // flames
 const h=(12+lit*16)*(1+fl*.08);
 const flame=(w,hh,c,dx)=>{g.fillStyle=c;g.beginPath();g.moveTo(fx-w+dx,GY-4);g.quadraticCurveTo(fx-w*.9+dx,GY-4-hh*.5,fx+dx+fl*2,GY-4-hh);g.quadraticCurveTo(fx+w*.9+dx,GY-4-hh*.5,fx+w+dx,GY-4);g.closePath();g.fill()};
 flame(8,h,'#d8400c',0);flame(6,h*.82,'#ff8a1c',-1.5+fl);flame(4,h*.6,'#ffd24a',1);flame(2.2,h*.34,'#fff4b0',0);
 if(lit>.9){for(let i=0;i<7;i++){const k=(T*.9+i*.37)%1,x=fx+Math.sin(i*2.7+T*2)*10*k,y=GY-14-k*52;g.globalAlpha=1-k;R(x,y,1.6,1.6,i%2?'#ffd060':'#ff8a30');g.globalAlpha=1}
  g.globalAlpha=.16;g.fillStyle='#aaa';for(let i=0;i<4;i++){const k=(T*.5+i*.25)%1;g.beginPath();g.arc(fx+Math.sin(i+T)*6*k,GY-30-k*50,3+k*7,0,6.28);g.fill()}g.globalAlpha=1}}
function drawPlayer(pl){if(restNow())pl.sit=Math.abs(pl.x-(FLAG+spotOff(pl)))<5&&pl.onG!==false&&!pl.down;pl.dieT=pl.down?Math.min(1,(pl.dieT||0)+.016*.8):0;const ch=CHARS[pl.kind],w=curW(pl);
 const ax=pl===P?aim.x+cam:pl.ax,ay=pl===P?aim.y+camY:pl.ay;
 const dxl=Math.max(8,(ax-pl.x)*pl.face);
 const la=Math.max(-1.3,Math.min(1.3,Math.atan2(ay-(pl.y-30),dxl)));
 const blink=pl.hurt>0&&!pl.down&&((T*24)|0)%2;if(blink)g.globalAlpha=.45;
 const sgn=(pl.mv===0||pl.mv===pl.face)?1:-1,sx=pl.x-cam,rl=w.rl>0?w.rl:0;
 drawChar(sx,pl.y-(pl.sit?2:0),{face:pl.sit?(pl===P?(net.role==='client'?-1:1):(net.role==='client'?1:-1)):pl.face,kind:pl.kind,skin:pl.skin||(pl===P?save.skins.char[pl.kind]:''),ph:pl.step*Math.PI*sgn,moving:pl.moving&&pl.onG,run:pl.run,air:!pl.onG,vy:pl.vy,hurt:pl.hurt>.33,down:pl.down,die:pl.down?pl.dieT:null,sit:pl.sit,land:pl.land,hurtLean:pl.hurt>.15&&pl.hurt<=.4,ang:la,fire:pl.fire,rl:rl,rlMax:w.def.rl,wk:w.key,tint:w.def.tn,shake:pl.hs,knife:pl.kn>0&&!pl.down});
 g.globalAlpha=1;
 if(!pl.down&&rl>0){const m=w.def.rl;R(sx-8,pl.y-58,16,3,'#222');R(sx-8,pl.y-58,16*(1-rl/m),3,'#e8c030')}
 if(P2&&pl!==P&&!pl.down)txt(ch.name,sx,pl.y-66,6,'#9cf','center');
 if(pl.down&&P2){const t=Math.max(0,35-pl.dt);txt(Math.ceil(t)+'s',sx,pl.y-46,9,t<10?'#ff5050':'#ffe060','center')}}
function bulletDraw(b){const x=b.x-cam,y=b.y;
 if(b.en){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=b.en;g.lineWidth=3;g.lineCap='round';const n=Math.hypot(b.vx,b.vy)||1;g.beginPath();g.moveTo(x,y);g.lineTo(x-b.vx/n*11,y-b.vy/n*11);g.stroke();g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();g.restore()}
 else{const n=Math.hypot(b.vx,b.vy)||1;g.strokeStyle=b.c||'#ffe890';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x-b.vx/n*6,y-b.vy/n*6);g.stroke()}}
function confetti(){for(let i=0;i<46;i++){const x=(i*53+T*(12+i%5*4))%W,y=(T*(26+i%7*6)+i*37)%H;g.fillStyle=['#ff6a8a','#ffe060','#6ac8ff','#8aff8a','#fff'][i%5];g.fillRect(x,y,2,3)}}
function drawWorld(){
 let ox=0,oy=0;if(shake>0){ox=(Math.random()-.5)*6*Math.min(1,shake*2);oy=(Math.random()-.5)*6*Math.min(1,shake*2)}
 g.save();g.translate(Math.round(ox),Math.round(oy));
 const th=theme();
 drawBG();
 g.save();g.translate(0,Math.round(-camY));
 drawWorldObjs();
 if(!bossLvl){const fx=FLAG-cam;if(fx>-60&&fx<W+60){
  if(lvl>=TOTAL){g.fillStyle='#e8e8f4';g.fillRect(fx-34,GY-96,8,96);g.fillRect(fx+34,GY-96,8,96);g.fillStyle='#e8d070';g.fillRect(fx-38,GY-104,84,10);g.fillStyle='#fff';g.fillRect(fx-28,GY-94,60,18);txt('HAVEN CITY',fx+4,GY-91,9,'#a03a10','center',0);
   for(let i=0;i<8;i++){g.fillStyle=['#ff6a8a','#ffe060','#6ac8ff','#8aff8a'][i%4];poly([fx-34+i*10,GY-94,fx-27+i*10,GY-94,fx-30.5+i*10,GY-84],g.fillStyle)}}
  else drawFire(fx)}}
 for(const n of NP){const near2=Math.abs(P.x-n.x)<120;drawChar(n.x-cam,n.y||GY,{face:P.x<n.x?-1:1,kind:n.st,ph:0,moving:false,noGun:true,shake:n.wave&&Math.sin(T*3+n.seed)>0||near2&&!!n.ally})}
 for(const n of NP)if(n.ally&&!n.met){const x=n.x-cam;txt('!',x,GY-62+Math.sin(T*4)*2,10,'#ffe060','center');txt(n.n,x,GY-72,6,SPK[n.n]||'#fff','center')}
 for(const z of Z)drawZ(z);
 if(boss)drawBoss();
 if(P2)drawPlayer(P2);drawPlayer(P);
 for(const b of BU)bulletDraw(b);
 for(const b of BL){const x=b.x-cam;if(b.wave){g.fillStyle='#ff5a20';g.fillRect(x-4,b.y-10,8,16);g.fillStyle='#ffd070';g.fillRect(x-2,b.y-6,4,10)}else if(b.c){g.fillStyle=b.c;g.beginPath();g.arc(x,b.y,4.5,0,6.3);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,b.y,1.8,0,6.3);g.fill()}else{R(x-4,b.y-4,8,8,'#e8e0d0');R(x-2,b.y-2,4,4,'#888')}}
 for(const o of GR){const x=o.x-cam;g.fillStyle='#2a3a2a';g.beginPath();g.arc(x,o.y,3.6,0,6.3);g.fill();g.strokeStyle='#0a120a';g.lineWidth=1;g.stroke();if(((T*10)|0)%2){g.fillStyle='#ff4030';g.fillRect(x-1,o.y-6,2,2)}}
 for(const p of PA)if(p.l>0){g.globalAlpha=Math.min(1,p.l*2);if(p.tx)txt(p.tx,p.x-cam,p.y,8,p.c,'center');else R(p.x-cam,p.y,p.s,p.s,p.c);g.globalAlpha=1}
 if(boss&&boss.grand&&boss.dead<=0&&boss.tr<=0)drawMarkers();
 g.restore();
 if(th.env==='haven')confetti();
 if(moon()){g.fillStyle='rgba(150,0,0,'+(.16+.04*Math.sin(T*2)).toFixed(2)+')';g.fillRect(0,0,W,H)}
 g.restore();
 if(th.ember)for(const e of embers)R(e.x,e.y,e.s,e.s,th.ember);
 if(flash>0){g.globalAlpha=Math.min(.5,flash*2);R(0,0,W,H,'#ffb050');g.globalAlpha=1}
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,W,12);g.fillRect(0,H-12,W,12)}
