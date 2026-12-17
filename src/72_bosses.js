/* ---------- bosses: cuphead-style grand bosses + re-skinned minis ---------- */
const BO='#120a0a';
function cp(c,lw){g.fillStyle=c;g.fill();g.strokeStyle=BO;g.lineWidth=lw||2.6;g.lineJoin='round';g.stroke()}
function cEl(x,y,rx,ry,c,lw){g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.3);cp(c,lw)}
function cPoly(pts,c,lw){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();cp(c,lw)}
function cRR(x,y,w,h,r,c,lw){rrp(x,y,w,h,r);cp(c,lw)}
function cLimb(x1,y1,x2,y2,w,c){g.lineCap='round';g.strokeStyle=BO;g.lineWidth=w+4;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c;g.lineWidth=w;g.stroke()}
function glove(x,y,s,col){cEl(x,y,s,s*.85,col||'#fff',2.2);for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x+i*s*.45-s*.2,y+s*.5);g.lineTo(x+i*s*.45-s*.2,y+s*.95);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke()}}
function pie(x,y,r,dead,ang,col){cEl(x,y,r,r*1.15,'#fff',2);if(dead){g.strokeStyle=BO;g.lineWidth=2;g.beginPath();g.moveTo(x-r*.6,y-r*.6);g.lineTo(x+r*.6,y+r*.6);g.moveTo(x+r*.6,y-r*.6);g.lineTo(x-r*.6,y+r*.6);g.stroke();return}
 g.fillStyle=col||BO;g.beginPath();g.moveTo(x,y);g.arc(x,y,r*.85,ang-.9,ang+.9);g.closePath();g.fill()}
function drawBoss(){const b=boss,sx=Math.round(b.x-cam),dead=b.dead>0,hit=!dead&&(b.hurt>0||(b.tr>0&&((T*20)|0)%2));
 if(dead&&b.dead>5)return;
 g.save();g.translate(sx,Math.round(b.y));
 if(b.hue){try{g.filter='hue-rotate('+b.hue+'deg)'}catch(e){}}
 if(b.grand){const wob=Math.sin(T*2.2)*1.2;GD[b.grand](b,hit,dead,wob)}
 else miniBoss(b,hit,dead);
 try{g.filter='none'}catch(e){}
 g.restore();
 if(b.tr>0){g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,0,W,H)}}
function miniBoss(b,hit,dead){const d=b.d,sc=b.sc*1.1;
 const z={t:'giant',x:b.x,y:0,sc:sc,f:b.f,an:b.t*(b.st==='charge'?2:1),st:(b.st==='walk'||b.st==='charge')?'move':'idle',atk:(b.st==='wind')?.2:0,dead:dead?b.dead:0,hurt:hit?1:0,climb:0,bh:70*sc,rage:b.ph>=2?1:0,t2:0};
 g.save();g.translate(-(b.x-cam),0);try{g.filter='hue-rotate('+d.hue+'deg) saturate(1.3)'}catch(e){}
 if(b.ph>=3){g.shadowColor='#ff2010';g.shadowBlur=14}
 const zz=Object.assign({},z,{x:b.x,y:0});drawZ(zz);g.filter='none';g.shadowBlur=0;g.restore();
 if(dead)return;
 const hx=0,hy=-46*sc-4,a=d.acc;
 if(a==='crown'){poly([hx-9,hy,hx-9,hy-8,hx-4,hy-3,hx,hy-10,hx+4,hy-3,hx+9,hy-8,hx+9,hy],'#e8c030')}
 else if(a==='horns'){poly([hx-9,hy+2,hx-14,hy-10,hx-4,hy],'#e8e0d0');poly([hx+9,hy+2,hx+14,hy-10,hx+4,hy],'#e8e0d0')}
 else if(a==='helmet'){rr(hx-9,hy-5,18,8,3,'#8a8f9c')}
 else if(a==='hood'){rr(hx-10,hy-6,20,10,4,'#222')}
 else if(a==='mask'){rr(hx-6,hy+3,12,9,3,'#e8e8e0')}
 else if(a==='spikes'){for(let i=-1;i<=1;i++)poly([hx+i*6-2,hy+2,hx+i*6,hy-7,hx+i*6+2,hy+2],'#c8ccd8')}
 else{g.save();g.rotate(b.st==='wind'?-1:.4);rr(hx+10,hy+10,4,18,2,'#aaa');poly([hx+8,hy+8,hx+20,hy+6,hx+20,hy+18,hx+8,hy+16],'#b8bcc8');g.restore()}}
/* weak-point markers: red = player 1, blue = player 2 */
function zonePos(b,zn){return zn==='head'?{x:b.x-cam,y:b.y-b.hy*b.sc,r:b.hr*b.sc+6}:{x:b.x-cam,y:b.y-b.lh*b.sc*.5,r:Math.max(b.lw*b.sc*.62,22)}}
function drawMarkers(){const b=boss,n=P2?2:1;
 for(let bi=0;bi<n;bi++){const zn=zoneFor(b,bi),p=zonePos(b,zn),col=bi===0?'#ff3a3a':'#3a9aff',off=n===2&&zoneFor(b,0)===zoneFor(b,1)?(bi?7:-7):0;
  g.save();g.translate(p.x+off,p.y);const pul=1+Math.sin(T*6)*.07;g.scale(pul,pul);
  g.shadowColor=col;g.shadowBlur=12;g.strokeStyle=col;g.lineWidth=2.2;g.setLineDash([6,4]);g.lineDashOffset=-T*30;g.beginPath();g.arc(0,0,p.r,0,6.3);g.stroke();g.setLineDash([]);g.shadowBlur=0;
  g.lineWidth=2;for(let k=0;k<4;k++){const a=k*1.5708+T;g.beginPath();g.moveTo(Math.cos(a)*(p.r+2),Math.sin(a)*(p.r+2));g.lineTo(Math.cos(a)*(p.r+9),Math.sin(a)*(p.r+9));g.stroke()}
  g.fillStyle=col;g.beginPath();g.arc(0,0,2.5,0,6.3);g.fill();
  g.fillStyle='rgba(0,0,0,.65)';g.fillRect(-18,-p.r-16,36,11);g.fillStyle=col;txt('P'+(bi+1)+' '+zn.toUpperCase(),0,-p.r-15,7,col,'center',0);
  g.restore()}}
/* ---- the four grand bosses ---- */
const GD={};
function bossCol(hit,c){return hit?'#fff':c}
/* 1. THE GRAVEDIGGER: gaunt giant undertaker with a coffin-lid shield and a huge shovel */
GD[1]=function(b,hit,dead,w){const C=c=>hit?'#fff':c,f=b.f,up=b.st==='wind',ch=b.st==='charge',wk=(b.st==='walk')?Math.sin(T*6):0;
 if(dead){g.rotate(Math.min(1,b.dead*.7)*-.5*f);g.translate(0,Math.min(1,b.dead)*10)}
 g.scale(f,1);if(ch)g.rotate(.12);
 // legs: tall skinny with big boots
 for(const s of[-1,1]){const kx=s*14,ph=wk*s*7;cLimb(kx*.7,-64,kx+ph,-12,10,C('#3a2c24'));cEl(kx+ph+5,-6,15,8,C('#1c1410'),2.4)}
 // coat
 cPoly([-30,-62,30,-62,40,-118,-40,-118],C('#6a4a30'));cPoly([-10,-62,10,-62,6,-116,-6,-116],C('#d8d0b8'));
 for(let i=0;i<3;i++){cEl(0,-70-i*14,2.4,2.4,C('#c8a040'),1.5)}
 cPoly([-40,-118,40,-118,34,-124,-34,-124],C('#4a3220'));
 // shovel arm (front)
 const sa=up?-2.2:(ch?-.5:-.9+Math.sin(T*3)*.1),hx=-34*0+Math.cos(sa)*34+22,hy=-100+Math.sin(sa)*34;
 cLimb(26,-108,hx,hy,10,C('#6a4a30'));
 g.save();g.translate(hx,hy);g.rotate(sa+1.57);cRR(-2.5,-8,5,70,2,C('#8a6a40'),2);cPoly([-13,56,13,56,10,84,-10,84],C('#b8bcc8'),2.6);g.restore();glove(hx,hy,7);
 // back arm w/ glove
 const ba=up?-2.6:2.3+Math.sin(T*3+1)*.15;cLimb(-30,-108,-30+Math.cos(ba)*28,-108+Math.sin(ba)*28,10,C('#6a4a30'));glove(-30+Math.cos(ba)*30,-108+Math.sin(ba)*30,7);
 // head: long pale face, floppy hat
 const hy2=-b.hy+w;cEl(0,hy2,24,26,C('#e8dcc0'));
 cEl(0,hy2+22,13,9,C('#2a1c14'),2.2);
 pie(-9,hy2-2,7,dead,0.5);pie(9,hy2-2,7,dead,0.5);
 cPoly([-4,hy2+6,4,hy2+6,0,hy2+14],C('#c0a888'),1.6);
 g.strokeStyle=BO;g.lineWidth=2;g.beginPath();g.moveTo(-11,hy2+16);g.quadraticCurveTo(0,hy2+(b.ph>=2?24:20),11,hy2+16);g.stroke();
 cEl(0,hy2-22,36,7,C('#3a2a1c'));cRR(-17,hy2-44,34,25,5,C('#4a3622'));cRR(-17,hy2-27,34,5,2,C('#c8a040'),1.6);
 if(b.ph>=2){g.fillStyle='rgba(255,90,20,.3)';g.beginPath();g.ellipse(0,-70,50,70,0,0,6.3);g.fill()}}
/* 2. THE SWAMP MOTHER: giant mossy blob-woman with root legs and a lily-pad crown */
GD[2]=function(b,hit,dead,w){const C=c=>hit?'#fff':c,f=b.f,up=b.st==='wind',wk=Math.sin(T*4);
 if(dead){g.scale(1,1-Math.min(.6,b.dead*.25))}
 g.scale(f,1);
 // root / tentacle legs
 for(let i=-2;i<=2;i++){const bx=i*13,s=Math.sin(T*3+i)*4,ex=bx*1.7+s;g.lineCap='round';g.strokeStyle=BO;g.lineWidth=14;g.beginPath();g.moveTo(bx,-58);g.quadraticCurveTo(bx*1.3,-28,ex,-3);g.stroke();g.strokeStyle=C(i%2?'#3a7a3a':'#4a8a40');g.lineWidth=10;g.stroke()}
 // dress / body
 g.beginPath();g.moveTo(-44,-60);g.quadraticCurveTo(-58,-96,-36,-110);g.lineTo(36,-110);g.quadraticCurveTo(58,-96,44,-60);g.quadraticCurveTo(0,-48,-44,-60);cp(C('#4a8a4a'));
 for(let i=-2;i<=2;i++)cEl(i*15,-80+Math.sin(T*2+i)*2,7,9,C('#6ab05a'),1.6);
 cEl(-18,-92,3,3,C('#a8e080'),1.2);cEl(22,-76,3.5,3.5,C('#a8e080'),1.2);
 // arms as vines with big bulb hands
 const a1=up?-2.3:-.6+Math.sin(T*3)*.2,a2=up?-2.8:3.4-Math.sin(T*3+1)*.2;
 for(const [a,sx2] of[[a1,40],[a2,-40]]){const ex=sx2+Math.cos(a)*38*(sx2>0?1:-1),ey=-98+Math.sin(a)*38;cLimb(sx2,-98,ex,ey,11,C('#3a7a3a'));cEl(ex,ey,12,11,C('#7ac060'),2.4);glove(ex,ey,6,'#b8f070')}
 // head
 const hy2=-b.hy+w;cEl(0,hy2,26,25,C('#8ac870'));
 g.fillStyle=C('#2a5a2a');g.beginPath();for(let i=0;i<9;i++){const a=3.14+i*.39,r=27+(i%2)*8;g.lineTo(Math.cos(a)*r,hy2+Math.sin(a)*r*.95)}g.lineTo(26,hy2+4);g.lineTo(-26,hy2+4);g.closePath();cp(C('#2a5a2a'));
 for(let i=0;i<4;i++){const hx=-26+i*17;g.beginPath();g.moveTo(hx,hy2);g.quadraticCurveTo(hx-4+Math.sin(T*2+i)*3,hy2+22,hx-2,hy2+32);g.lineWidth=7;g.strokeStyle=BO;g.stroke();g.lineWidth=4;g.strokeStyle=C('#2a5a2a');g.stroke()}
 cEl(0,hy2-24,20,6,C('#3a9a3a'));cEl(0,hy2-30,8,7,C('#ff9ad0'),2.2);cEl(0,hy2-30,3,3,C('#ffe060'),1);
 pie(-10,hy2+2,7.5,dead,-.3,'#2a2a00');pie(10,hy2+2,7.5,dead,-.3,'#2a2a00');if(!dead){g.fillStyle='#d8ff40';g.beginPath();g.arc(-10,hy2+2,2.2,0,6.3);g.arc(10,hy2+2,2.2,0,6.3);g.fill()}
 cEl(0,hy2+16,10,6+(up?5:0),C('#4a1a28'),2.2);g.fillStyle='#e8f0c0';g.fillRect(-6,hy2+11,12,3);
 if(b.ph>=2){g.globalAlpha=.25;g.fillStyle='#a0ff40';g.beginPath();g.ellipse(0,-70,64,90,0,0,6.3);g.fill();g.globalAlpha=1}}
/* 3. THE IRON WARDEN: riveted furnace robot with a flaming core and piston legs */
GD[3]=function(b,hit,dead,w){const C=c=>hit?'#fff':c,f=b.f,up=b.st==='wind',ch=b.st==='charge',wk=Math.sin(T*5);
 if(dead){g.rotate(Math.min(1,b.dead*.6)*.35*f);if(((b.dead*14)|0)%3===0)g.translate(2,0)}
 g.scale(f,1);if(ch)g.rotate(.1);
 // piston legs
 for(const s of[-1,1]){const ph=wk*s*5,lx=s*19;cRR(lx-9+ph,-70,18,36,3,C('#6a6a78'));cRR(lx-6+ph,-36,12,20,3,C('#9a9aa8'),2);cRR(lx-16+ph,-16,32,14,4,C('#4a4a58'));g.fillStyle=C('#2a2a32');g.fillRect(lx-12+ph,-6,24,3)}
 // torso box with furnace
 cRR(-42,-122,84,60,8,C('#7a7a88'));cRR(-34,-114,68,44,5,C('#8a3a3a'),2);
 g.fillStyle=C('#ffb030');g.beginPath();g.arc(0,-92,14+Math.sin(T*10)*1.5,0,6.3);cp(C('#ffb030'),2.4);cEl(0,-92,7,7,C('#fff2a0'),0);
 for(let i=0;i<3;i++){g.fillStyle='rgba(255,140,20,.7)';g.beginPath();g.moveTo(-12+i*12,-106);g.quadraticCurveTo(-14+i*12,-122-Math.sin(T*12+i)*6,-8+i*12,-130-Math.sin(T*9+i)*5);g.quadraticCurveTo(-2+i*12,-118,-6+i*12,-106);g.fill()}
 for(const [rx,ry] of[[-38,-118],[38,-118],[-38,-66],[38,-66]])cEl(rx,ry,2.6,2.6,C('#c8c8d8'),1.4);
 // arms: hammer & claw
 const a=up?-2.4:-.5+Math.sin(T*3)*.15,ex=Math.cos(a)*38+44,ey=-104+Math.sin(a)*38;cLimb(40,-108,ex,ey,12,C('#5a5a68'));
 g.save();g.translate(ex,ey);g.rotate(a+1.2);cRR(-4,0,8,34,2,C('#8a6a40'));cRR(-16,28,32,20,3,C('#9a9aa8'),2.4);g.restore();
 const a2=up?-2.8:2.5+Math.sin(T*3+2)*.15,ex2=Math.cos(a2)*34-44,ey2=-104+Math.sin(a2)*34;cLimb(-40,-108,ex2,ey2,12,C('#5a5a68'));glove(ex2,ey2,8,'#d8d8e4');
 // head: visor
 const hy2=-b.hy+w;cRR(-22,hy2-22,44,42,8,C('#8a8a98'));cRR(-17,hy2-9,34,13,4,C('#120a0a'),2);
 g.fillStyle=b.ph>=2?'#ff2a2a':'#ffd030';g.fillRect(-14+((T*40)%12)*(b.ph>=1?0:0),hy2-6,28,5);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-14+(T*30)%24,hy2-6,4,5);
 cRR(-8,hy2+10,16,6,2,C('#3a3a44'),1.6);for(let i=0;i<3;i++)g.fillRect(-6+i*5,hy2+11,2,4);
 g.strokeStyle=BO;g.lineWidth=3;g.beginPath();g.moveTo(0,hy2-22);g.lineTo(0,hy2-38);g.stroke();cEl(0,hy2-40,4,4,C(b.ph>=2?'#ff3030':'#ffd030'),1.6)}
/* 4. THE DEAD KING: floating skeleton monarch, ragged cape, bone throne remains */
GD[4]=function(b,hit,dead,w){const C=c=>hit?'#fff':c,f=b.f,up=b.st==='wind',ch=b.st==='charge',wk=Math.sin(T*4);
 if(dead){g.translate(0,Math.min(1,b.dead*.5)*14);g.globalAlpha=Math.max(.3,1-b.dead*.2)}
 g.scale(f,1);
 // cape
 g.beginPath();g.moveTo(-34,-120);g.quadraticCurveTo(-64-wk*4,-60,-54,-4);for(let i=0;i<5;i++)g.lineTo(-54+i*21,-4-(i%2)*10);g.quadraticCurveTo(64+wk*4,-60,34,-120);cp(C('#5a2a8a'));
 g.beginPath();g.moveTo(-28,-120);g.quadraticCurveTo(-30,-60,-22,-10);g.lineTo(22,-10);g.quadraticCurveTo(30,-60,28,-120);cp(C('#8a3a7a'),2);
 // bony legs
 for(const s of[-1,1]){const ph=wk*s*5;cLimb(s*12,-62,s*13+ph,-30,7,C('#e8e0c8'));cLimb(s*13+ph,-30,s*14+ph,-6,6,C('#e8e0c8'));cPoly([s*14+ph-9,-3,s*14+ph+12,-3,s*14+ph+9,-9,s*14+ph-5,-9],C('#d0c8b0'),2)}
 // ribcage
 cRR(-24,-118,48,56,10,C('#cfc6ac'));g.fillStyle='#2a1020';for(let i=0;i<4;i++){g.fillRect(-16,-108+i*11,32,4)}g.strokeStyle=BO;g.lineWidth=2;g.beginPath();g.moveTo(0,-116);g.lineTo(0,-64);g.stroke();
 cEl(0,-86,6,6,C('#c080ff'),1.6);g.fillStyle='rgba(200,120,255,.4)';g.beginPath();g.arc(0,-86,10+Math.sin(T*8)*2,0,6.3);g.fill();
 // arms: sceptre + open hand
 const a=up?-2.2:-.7+Math.sin(T*2.4)*.12,ex=Math.cos(a)*40+30,ey=-108+Math.sin(a)*40;cLimb(26,-112,ex,ey,7,C('#e8e0c8'));
 g.save();g.translate(ex,ey);g.rotate(a+1.57);cRR(-2.5,-30,5,86,2,C('#c8a040'),2);cEl(0,-34,9,9,C('#c080ff'),2.4);g.restore();
 const a2=up?-2.8:2.4+Math.sin(T*2.4+1)*.15,ex2=Math.cos(a2)*36-30,ey2=-108+Math.sin(a2)*36;cLimb(-26,-112,ex2,ey2,7,C('#e8e0c8'));glove(ex2,ey2,7,'#cfc6ac');
 // skull head
 const hy2=-b.hy+w+Math.sin(T*2)*2;cEl(0,hy2,24,26,C('#e8e0c8'));cRR(-14,hy2+14,28,12,4,C('#d0c8b0'),2.2);for(let i=-2;i<=2;i++){g.strokeStyle=BO;g.lineWidth=1.6;g.beginPath();g.moveTo(i*5,hy2+15);g.lineTo(i*5,hy2+25);g.stroke()}
 for(const s of[-1,1]){cEl(s*10,hy2-2,8.5,10,'#1a0a22',2.2);if(!dead){g.fillStyle=b.ph>=2?'#ff4a4a':'#d890ff';g.beginPath();g.arc(s*10,hy2-2,3.2+Math.sin(T*8)*.6,0,6.3);g.fill()}else{g.strokeStyle='#d890ff';g.lineWidth=2;g.beginPath();g.moveTo(s*10-5,hy2-7);g.lineTo(s*10+5,hy2+3);g.moveTo(s*10+5,hy2-7);g.lineTo(s*10-5,hy2+3);g.stroke()}}
 cPoly([-3,hy2+8,3,hy2+8,0,hy2+2],'#1a0a22',1.4);
 // crown
 cPoly([-22,hy2-18,-22,hy2-38,-11,hy2-28,0,hy2-44,11,hy2-28,22,hy2-38,22,hy2-18],C('#e8c030'),2.6);cEl(0,hy2-30,3,3,C('#ff4a6a'),1.2);cEl(-14,hy2-26,2.2,2.2,C('#6ac8ff'),1);cEl(14,hy2-26,2.2,2.2,C('#6aff9a'),1);
 g.globalAlpha=1;if(b.ph>=2){g.globalAlpha=.18;g.fillStyle='#c080ff';g.beginPath();g.ellipse(0,-70,70,90,0,0,6.3);g.fill();g.globalAlpha=1}}
