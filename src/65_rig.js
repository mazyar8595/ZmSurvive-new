/* ---------- HD humanoid rig (smooth vector, used by players, allies, zombies) ---------- */
const OL='#1a120d';
const STY={
 rick:{skin:'#e0ac82',skin2:'#c08a62',hair:'#4a3624',shirt:'#6f8fa8',shirt2:'#52708a',pants:'#3a3f4b',pants2:'#2a2e38',boot:'#2b1e14',belt:'#4a2e18',buckle:'#d0b040',beard:'#3a2616',hat:{c:'#4a4f58',c2:'#363a42',band:'#c83a3a',star:1}},
 negan:{long:1,skin:'#d9a679',skin2:'#b88a5e',hair:null,shirt:'#23252e',shirt2:'#14161c',pants:'#34343c',pants2:'#22222a',boot:'#141414',belt:'#0a0a0a',buckle:'#888',beard:'#9a9a9a',scarf:'#2a9a9a',cap:'#2c2c30'},
 npc0:{skin:'#e8b890',skin2:'#c89870',hair:'#5a3a1a',shirt:'#3a78c8',shirt2:'#2a5898',pants:'#4a4a58',pants2:'#34343e',boot:'#2a2a2a',belt:'#222',buckle:'#999'},
 npc1:{skin:'#b07a50',skin2:'#8e5e3a',hair:'#111',shirt:'#c83a58',shirt2:'#982a42',pants:'#2a3a5a',pants2:'#1e2a44',boot:'#3a2414',belt:'#222',buckle:'#999'},
 npc2:{skin:'#f0c8a0',skin2:'#d0a880',hair:'#d8b050',shirt:'#4aa858',shirt2:'#34803f',pants:'#5a4a3a',pants2:'#42362a',boot:'#222',belt:'#222',buckle:'#999'},
 npc3:{skin:'#8a5a3a',skin2:'#6e4428',hair:'#222',shirt:'#e0c040',shirt2:'#b89a30',pants:'#3a3a3a',pants2:'#2a2a2a',boot:'#5a3a1a',belt:'#222',buckle:'#999'},
 mara:{long:1,skin:'#c8946a',skin2:'#a87850',hair:'#2a1a12',hairLong:1,shirt:'#e8e8ee',shirt2:'#c0c0cc',pants:'#3a4a6a',pants2:'#2a3650',boot:'#3a2a20',belt:'#5a3a20',buckle:'#bbb',cross:1},
 dutch:{long:1,skin:'#e0b48a',skin2:'#c0946a',hair:'#6a6a6a',shirt:'#c86a2a',shirt2:'#9a4e1c',pants:'#3a4a3a',pants2:'#2a362a',boot:'#222',belt:'#3a2a1a',buckle:'#bbb',beard:'#6a6a6a',goggles:1},
 lena:{long:1,skin:'#f0c8a8',skin2:'#d0a888',hair:'#c8a030',hairLong:1,shirt:'#4a5a3a',shirt2:'#364428',pants:'#3a3a30',pants2:'#2a2a22',boot:'#2a2018',belt:'#2a2a2a',buckle:'#999',cap:'#3a4630'},
 sam:{long:1,skin:'#a8744c',skin2:'#885a38',hair:'#d8d8d8',shirt:'#7a4a6a',shirt2:'#5a3450',pants:'#3a3a44',pants2:'#2a2a32',boot:'#222',belt:'#222',buckle:'#999',beard:'#d8d8d8',cap:'#5a3a4a'}};
const ZS={ // zombie palettes
 norm:{skin:'#7ea868',skin2:'#5c8450',shirt:'#5a6a82',shirt2:'#3e4c62',pants:'#3e3e48',pants2:'#2a2a32',boot:'#1a1a1a',eye:'#ece040'},
 fast:{skin:'#b08a66',skin2:'#8a6a48',shirt:'#8a2a2a',shirt2:'#661c1c',pants:'#2a2a46',pants2:'#1c1c32',boot:'#1a1a1a',eye:'#ff3030'},
 strong:{skin:'#6e9a62',skin2:'#4e7a44',shirt:'#4a2e2e',shirt2:'#321e1e',pants:'#2e2e36',pants2:'#202026',boot:'#141414',eye:'#ff8030'},
 giant:{skin:'#8a9a78',skin2:'#667658',shirt:'#2c2c34',shirt2:'#1a1a22',pants:'#2a2a30',pants2:'#1a1a20',boot:'#121212',eye:'#ff2020'},
 spit:{skin:'#9ab848',skin2:'#788e34',shirt:'#3e2e50',shirt2:'#2a1e38',pants:'#2a2a3a',pants2:'#1c1c28',boot:'#141414',eye:'#b8ff40'},
 crawler:{skin:'#94a478',skin2:'#74845a',shirt:'#6a4a3a',shirt2:'#4a3228',pants:'#2a2a2a',pants2:'#1a1a1a',boot:'#141414',eye:'#ffe040'},
 bloater:{skin:'#a8c452',skin2:'#869e3a',shirt:'#6e7e3e',shirt2:'#4e5c2a',pants:'#3a3a2c',pants2:'#2a2a1e',boot:'#141414',eye:'#e8ff60'},
 jumper:{skin:'#b8926e',skin2:'#92704e',shirt:'#2c4c70',shirt2:'#1e3450',pants:'#2c2c3c',pants2:'#1e1e2a',boot:'#141414',eye:'#ff6030'},
 armored:{skin:'#8a9a8a',skin2:'#667666',shirt:'#3e4a5c',shirt2:'#2a3444',pants:'#2c303a',pants2:'#1e222a',boot:'#141414',eye:'#ff4040'},
 screamer:{skin:'#b09cc0',skin2:'#8c78a0',shirt:'#5e3e70',shirt2:'#402a50',pants:'#30263c',pants2:'#201a2a',boot:'#141414',eye:'#ffffff'}};
function seg(x1,y1,x2,y2,w,c){g.strokeStyle=OL;g.lineWidth=w+1.5;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function rrp(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function rr(x,y,w,h,r,c,o){rrp(x,y,w,h,r);g.fillStyle=c;g.fill();if(o!==0){g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}}
function el(cx,cy,rx,ry,c,o){g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,6.2832);g.fillStyle=c;g.fill();if(o!==0){g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}}
function poly(pts,c,o){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=c;g.fill();if(o!==0){g.strokeStyle=OL;g.lineWidth=1;g.stroke()}}
function wclass(k){const w=(typeof WP!=='undefined')&&WP[k];return w?w.cls:'pistol'}
function drawGun(k,flash,tint){const cls=wclass(k),w=(typeof WP!=='undefined')&&WP[k],en=w&&w.energy,body=tint||'#3a3a42',L={pistol:9,auto:20,shotgun:23,sniper:28}[cls]||9;
 if(cls==='pistol'){rr(-1,-2.2,9,3.4,1,'#9a9aa4');rr(-1.5,0.5,3.2,5.4,1,'#5a3a22');rr(2,-3,3.2,2,.8,'#70707a');rr(6.5,-1.6,3,2,.6,'#2a2a30',0)}
 else if(cls==='auto'){rr(-9,-1.6,9,4.6,1.4,'#4a3422');rr(0,-2.6,15,4.4,1,body);rr(5,1.6,3.4,6.4,1,'#26262c');rr(15,-1.6,6,2.4,.8,'#202026');rr(3,-4,6,1.8,.8,'#555');if(en){el(8,-.4,3.4,1.4,en,0)}}
 else if(cls==='shotgun'){rr(-10,-1.6,10,4.6,1.4,'#6a4a2a');rr(0,-2.2,12,3.6,1,body);rr(7,1,6,2.8,1,'#5a3a1a');rr(12,-2,12,1.8,.6,'#26262c');rr(12,.3,12,1.8,.6,'#202026');if(en)el(12,-.3,4,1.4,en,0)}
 else{rr(-11,-1.6,11,4.6,1.4,'#4a4a3a');rr(0,-2.2,15,3.6,1,body);rr(3,-5.6,9,2.8,1.2,'#2a2a30');el(4,-4.2,1.8,1.8,'#7ac',0);rr(15,-1.4,15,2,.6,'#26262c');rr(5,1.4,3,3.6,1,'#26262c');if(en)el(10,-.4,5,1.2,en,0)}
 if(flash){const x=L+3;poly([x,-4,x+9,-1,x,2,x+3,-1],'#fff2a0',0);poly([x,-2.5,x+6,-.8,x,.8],'#ff9a30',0)}}
function drawKnife(a,sz,col){g.save();g.rotate(a);poly([0,-sz*.25,sz,0,sz*.2,sz*.18,0,sz*.1],col||'#d8dde8');rr(-sz*.55,-sz*.12,sz*.5,sz*.24,sz*.12,'#6a3a1a',1);g.restore()}

function tp(x1,y1,x2,y2,w1,w2,c,F){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
 g.beginPath();g.moveTo(x1+nx*w1/2,y1+ny*w1/2);g.lineTo(x2+nx*w2/2,y2+ny*w2/2);g.lineTo(x2-nx*w2/2,y2-ny*w2/2);g.lineTo(x1-nx*w1/2,y1-ny*w1/2);g.closePath();
 g.fillStyle=c;g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke();
 if(!F){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(x1+nx*w1/2,y1+ny*w1/2);g.lineTo(x2+nx*w2/2,y2+ny*w2/2);g.lineTo(x2+nx*w2*.05,y2+ny*w2*.05);g.lineTo(x1+nx*w1*.05,y1+ny*w1*.05);g.closePath();g.fill()}}
function jt(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
function ik(x0,y0,tx,ty,l1,l2){let dx=tx-x0,dy=ty-y0,d=Math.hypot(dx,dy)||.01;const m=l1+l2-.05;if(d>m){tx=x0+dx/d*m;ty=y0+dy/d*m;d=m}
 const base=Math.atan2(ty-y0,tx-x0),ca=Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),A=Math.acos(ca);return[x0+Math.cos(base+A)*l1,y0+Math.sin(base+A)*l1,tx,ty]}
function legFK(hx,hy,a,fl){const kx=hx+Math.sin(a)*11,ky=hy+Math.cos(a)*11,b=a-fl;return[kx,ky,kx+Math.sin(b)*10.5,ky+Math.cos(b)*10.5,b]}
function drawLeg(hx,hy,L,cp,boot,sole,F,Z){const k=L;tp(hx,hy,k[0],k[1],6.2,4.9,cp,F);tp(k[0],k[1],k[2],k[3],4.7,3.7,cp,F);jt(k[0],k[1],2.3,cp);
 g.save();g.translate(k[2],k[3]);g.rotate(Math.max(-.6,Math.min(1,-k[4]*.55)));
 poly([-2.6,-5.4,2.7,-5.4,3,-1.2,6.9,.3,7.1,3.1,-3.2,3.1,-3.3,-1],boot);rr(-3.2,2,10.4,1.3,.5,sole,0);if(!F){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(-2,-4.6,1.2,3)}g.restore()}
function rig(o){
 const S=o.st,Z=!!o.zom,F=!!o.hurt,sc=o.sc||1,t=o.t||0,C=c=>F?'#fff':c;
 g.save();g.translate(o.x,o.y);g.scale(o.face*sc,sc);g.lineCap='round';g.lineJoin='round';
 g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(0,1,13,3.2,0,0,6.2832);g.fill();
 const die=o.die||0,fallA=Math.max(o.fall||0,die>.4?(die-.4)/.6:0);
 if(fallA>0){g.translate(-2*fallA,-3*fallA);g.rotate(-fallA*Math.PI/2)}
 const ph=o.ph||0,s=Math.sin(ph),c2=Math.cos(ph),stand=!o.moving&&!o.air;
 let a1=0,a2=0,f1=.05,f2=.05,lean=Z?.26:0,hipY=null,hipX=-.6;
 const kneel=die>0?Math.min(1,die/.35):0,sit=o.sit?1:0,land=o.land||0;
 if(sit){a1=1.5;a2=1.42;f1=1.45;f2=1.38;hipY=-13.2;lean=.04}
 else if(kneel>0){a1=1.25*kneel;f1=1.45*kneel;a2=-.2*kneel;f2=1.6*kneel;hipY=-14*kneel-24.5*(1-kneel);lean=.18*kneel}
 else if(o.air){const up=(o.vy||0)<0;if(up){a1=1.05;f1=1.3;a2=.2;f2=.8}else{a1=.55;f1=.25;a2=-.35;f2=.2}hipY=-24.3;lean=Z?.3:(up?.1:-.03)}
 else if(land>0){const k=Math.min(1,land/.18);a1=.7*k;f1=1.3*k;a2=.3*k;f2=1.0*k;lean=.18*k}
 else if(o.moving){const A=Z?(o.fast?.7:.42):(o.run?.85:.56),K=Z?(o.fast?1.2:.8):(o.run?1.5:.95);a1=s*A;a2=-s*A;f1=.12+Math.max(0,c2)*K;f2=.12+Math.max(0,-c2)*K;lean=Z?(o.fast?.42:.26):(o.run?.2:.05)}
 else{f1=.05;f2=.05;a1=.04;a2=-.05;if(Z){a1=.12;a2=-.1;f2=.35}}
 if(o.hurtLean)lean=-.32;
 const L1=legFK(0,0,a1,f1),L2=legFK(0,0,a2,f2);
 if(hipY==null)hipY=-(Math.max(L1[1]+(L1[3]-L1[1]),L2[3])+3);
 hipY=Math.min(hipY,-6);
 const br=Math.sin(t*2.4)*.35,bob=stand?br:0;
 // legs (back then front)
 const leg2=legFK(hipX,hipY,a2,f2),leg1=legFK(hipX,hipY,a1,f1);
 drawLeg(hipX,hipY,leg2,C(S.pants2),C('#0e0a08'),'#000',F,Z);
 drawLeg(hipX,hipY,leg1,C(S.pants),C(S.boot),'#0a0806',F,Z);
 if(!Z&&S.hat&&!F){g.fillStyle='#2a1a10';g.fillRect(hipX+2.6,hipY+3.5,3.4,6.6);}// holster
 // torso group
 g.save();g.translate(hipX,hipY);g.rotate(lean);
 const aimA=(o.ang||0),holding=!Z&&!o.noGun,cls=holding?wclass(o.wk||'colt'):'';
 const shx=.4,shy=-12.4+bob,U=9,Fo=8.6,long=!!S.long;
 const armDraw=(e,sleeveCol,foreCol,hand,hc)=>{tp(shx,shy,e[0],e[1],4.1,3.5,sleeveCol,F);tp(e[0],e[1],e[2],e[3],3.4,2.8,foreCol,F);jt(e[0],e[1],1.8,sleeveCol);el(e[2],e[3],1.9,1.8,hand,0)};
 const armFK=(u,fl)=>{const ex=shx+Math.cos(u)*U,ey=shy+Math.sin(u)*U,f=u-fl;return[ex,ey,ex+Math.cos(f)*Fo,ey+Math.sin(f)*Fo]};
 const sleeveB=C(S.shirt2),sleeveF=C(S.shirt),foreB=long?C(S.shirt2):C(S.skin2),foreF=long?C(S.shirt):C(S.skin),handB=C(S.skin2),handF=C(S.skin);
 // back arm
 let bArm;
 if(Z){const za=o.za==null?.15:o.za;bArm=armFK(za+.4,.5+.0)}
 else if(sit)bArm=ik(shx,shy,9.5,.2,U,Fo);
 else if(holding&&cls!=='pistol'&&o.rl<=0&&!o.shake){const al=aimA-lean+(o.fire>0?-.02:0);bArm=ik(shx,shy,shx+Math.cos(al)*17.2,shy+Math.sin(al)*17.2,U,Fo)}
 else{const sw=o.air?(o.vy<0?-1.9:-1.1):(o.moving?-s*(o.run?1.05:.6):Math.sin(t*2.4)*.04),u=1.52+sw,fl=o.air?.9:(o.moving?(o.run?1.5:.35):.18);bArm=armFK(u+(o.moving?0:0),fl)}
 const KN=!!o.knife&&!Z&&!F&&!(die>0)&&!sit&&!(o.rl>0)&&!o.shake;if(KN)bArm=ik(shx,shy,shx+11.5,shy+7+Math.sin(t*5)*.7,U,Fo);
 armDraw(bArm,sleeveB,foreB,handB);
 // torso shape
 const bel=o.belly||0;
 g.beginPath();g.moveTo(-4.3,0);g.quadraticCurveTo(-5.2-bel,-6.5,-4.6,-10.4);g.quadraticCurveTo(-3.6,-13.2,-1.6,-14.5);g.lineTo(2.4,-14.5);g.quadraticCurveTo(5.2,-12.6,5.2+bel*.5,-8.4);g.quadraticCurveTo(4.8+bel,-4,4,0);g.closePath();
 g.fillStyle=C(S.shirt);g.fill();g.strokeStyle=OL;g.lineWidth=.95;g.stroke();
 if(!F){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(-4.3,0);g.quadraticCurveTo(-5.2-bel,-6.5,-4.6,-10.4);g.quadraticCurveTo(-3.6,-13.2,-1.6,-14.5);g.lineTo(-.5,-14.5);g.quadraticCurveTo(-2.4,-7,-1.6,0);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.55;g.beginPath();g.moveTo(1.6,-11);g.quadraticCurveTo(3,-8,2.4,-3.6);g.moveTo(-1,-5);g.lineTo(1.2,-4.4);g.stroke();g.fillStyle='rgba(255,255,255,.1)';g.fillRect(2.4,-12.4,1.4,6)}
 if(S.hat&&!Z){/* pocket flap + collar */rr(2.2,-10.2,2.6,2.6,.5,C(S.shirt2));el(3.5,-8.9,.5,.5,'#d8d8e0',0)}
 if(S.cross){el(1.3,-8,2.1,2.1,'#d33',0);rr(.8,-9.6,1,3.2,0,'#fff',0);rr(-.3,-8.5,3.2,1,0,'#fff',0)}
 if(S.armor){rr(-4.2,-13,9,6.4,1.4,C('#8a8f9a'));rr(-4.2,-6,9,3,1,C('#6a6f7a'))}
 if(o.belly){el(1.6,-4.6,4+bel,4.2,C('#b4d65a'));el(2.6,-5.4,1.4,1.4,C('#e6ff80'),0)}
 if(Z){g.fillStyle=C('#6a1212');g.fillRect(-.4,-8.4,2.8,2);g.fillRect(-3,-3.6,1.4,1.4);poly([-4.3,-.5,-2.6,2,-1,-.5],C(S.shirt2),0);poly([1.8,-.5,3.2,2.4,4.2,-.5],C(S.shirt2),0)}
 rr(-4.5,-1.6,9.4,2.4,.7,C(S.belt||'#222'));rr(1.4,-1.6,2.6,2.4,.5,C(S.buckle||'#aaa'),0);
 // neck + head
 const hlean=-lean*.55+(o.hurtLean?-.25:0)+(kneel>0?.3*kneel:0),hx=.9+(Z?1.4:0)+kneel*.8,hy=-20.6+bob+(Z?1.1:0)+(kneel>0?1.5*kneel:0);
 tp(-.2,-14.2,hx,hy+2.4,3.8,3.5,C(S.skin2),F);
 if(S.scarf){rr(-3.4,-15.8,7.4,3.4,1.6,C(S.scarf));rr(-4.8,-14,3.2,7.4,1.5,C(S.scarf))}
 g.save();g.translate(hx,hy);g.rotate(hlean);
 if(S.hairLong&&!S.hat)el(-1.8,2.6,3.3,6,C(S.hair));
 // skull + jaw
 el(0,0,3.9,4.3,C(S.skin));
 poly([-1,1.4,3.1,1.5,3.5,3.4,2.4,4.9,-.6,4.6,-2.4,2.6],C(S.skin),1);
 if(!F){g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.ellipse(-1.6,.6,2,3.6,0,0,6.2832);g.fill()}
 el(-1.6,.4,.95,1.4,C(S.skin2),0);
 poly([3.5,-.2,5.5,1.9,3.7,2.1],C(S.skin),1);
 if(S.beard){g.beginPath();g.moveTo(-3.6,-.6);g.quadraticCurveTo(-3.4,5.6,-.2,5.4);g.quadraticCurveTo(3.8,5.6,4.2,2.6);g.quadraticCurveTo(2,2.4,.2,1.4);g.quadraticCurveTo(-1.8,.4,-3.6,-.6);g.closePath();g.fillStyle=C(S.beard);g.fill();g.strokeStyle=OL;g.lineWidth=.7;g.stroke()}
 if(Z){el(2.2,-.8,1.6,1.6,C('#101010'),0);el(2.4,-.8,1.05,1.05,F?'#fff':S.eye,0);if(!F){g.strokeStyle='rgba(255,40,20,.5)';g.lineWidth=.8;g.beginPath();g.arc(2.4,-.8,1.9,0,6.3);g.stroke()}
  g.fillStyle=C('#2a0606');g.beginPath();g.ellipse(2.4,3.3,1.9,o.atk?2:.9,0,0,6.2832);g.fill();g.strokeStyle=C('#b0b0a8');g.lineWidth=.5;g.beginPath();g.moveTo(.8,2.6);g.lineTo(4,2.6);g.stroke();
  g.strokeStyle=C(S.skin2);g.lineWidth=.8;g.beginPath();g.moveTo(.4,-2.4);g.lineTo(3.8,-1.8);g.stroke()}
 else{el(2.2,-.7,1.05,.95,'#fff',0);el(2.5,-.65,.6,.7,'#1a1410',0);g.strokeStyle=C(S.hair||S.beard||'#222');g.lineWidth=.9;g.beginPath();g.moveTo(.8,-2.2);g.lineTo(3.6,-1.8);g.stroke();
  g.strokeStyle=C('#4a2a22');g.lineWidth=.6;g.beginPath();g.moveTo(1.8,3);g.lineTo(3.4,2.9);g.stroke()}
 if(Z){if(!S.hat){g.fillStyle=C('#2a2418');g.beginPath();g.moveTo(-4,-.6);g.quadraticCurveTo(-2.6,-5.6,.6,-5);g.lineTo(-1.4,-1.4);g.closePath();g.fill()}
  if(S.helmet){el(0,-2.6,4.6,3,C('#7a808c'));rr(-4.8,-1.2,9.6,1.4,.7,C('#5a606c'))}}
 else if(S.hat){const H2=S.hat;el(0,-3.4,8,1.9,C(H2.c2));rr(-3.8,-9.2,7.8,6.2,2.4,C(H2.c));rr(-3.8,-4.7,7.8,1.5,0,C(H2.band),0);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-3,-8.4,1.4,4);
  el(0,-3.2,8,1.7,C(H2.c),0);if(H2.star){const px=3.2,py=-6.4;poly([px,py-1.6,px+.5,py-.5,px+1.6,py-.4,px+.7,py+.3,px+1,py+1.4,px,py+.8,px-1,py+1.4,px-.7,py+.3,px-1.6,py-.4,px-.5,py-.5],C('#e8c030'),0)}}
 else if(S.cap){el(0,-3,4.6,2.6,C(S.cap));rr(.6,-2.6,6,1.4,.7,C(S.cap),1)}
 else if(S.goggles){el(1.6,-.9,2.4,2,C('#3a3a3a'));el(2.1,-.9,1.4,1.2,C('#7ad'),0);rr(-4,-1.6,8,1.1,0,C('#2a2a2a'),0);g.fillStyle=C(S.hair||'#555');g.beginPath();g.ellipse(0,-3.2,4.3,2.1,0,3.14,6.28);g.fill()}
 else if(S.hair){g.fillStyle=C(S.hair);g.beginPath();g.moveTo(-4.2,0);g.quadraticCurveTo(-4.8,-5.6,0,-5.4);g.quadraticCurveTo(4.4,-5.2,4.2,-1.6);g.quadraticCurveTo(2,-3.6,-2,-2.6);g.quadraticCurveTo(-3.2,-1.6,-4.2,0);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=.6;g.stroke()}
 g.restore();
 // front arm
 let fArm,gunAt=null,ga=0;
 if(Z){const za=o.za==null?.15:o.za;fArm=armFK(za,.35)}
 else if(sit)fArm=ik(shx,shy,10.6,-.4,U,Fo);
 else if(o.shake){const a=-.35+Math.sin(t*9)*.2;fArm=armFK(a,-.1)}
 else if(holding){let al=aimA-lean;if(o.rl>0){al=1.0-lean+Math.sin(o.rl*24)*.1}
  const rc=cls==='pistol'?16.3:9,rk=o.fire>0?-1.8:0;
  fArm=ik(shx,shy,shx+Math.cos(al)*(rc+rk),shy+Math.sin(al)*(rc+rk),U,Fo);gunAt=[fArm[2],fArm[3]];ga=al}
 else{const sw=o.air?(o.vy<0?-1.5:-1.0):(o.moving?s*(o.run?1.05:.6):-Math.sin(t*2.4)*.04),u=1.52+sw,fl=o.air?.9:(o.moving?(o.run?1.5:.35):.18);fArm=armFK(u,fl)}
 armDraw(fArm,sleeveF,foreF,handF);
 if(gunAt){g.save();g.translate(gunAt[0],gunAt[1]);g.rotate(ga);if(o.rl>0&&o.rlp>0)g.rotate(.15);drawGun(o.wk||'colt',o.fire>0&&!(o.rl>0),o.tint);g.restore()}
 if(KN)karambit(bArm[2]+.6,bArm[3]-.4,t);
 g.restore();g.restore()}
function karambit(x,y,t){g.save();g.translate(x,y);const a=t*9.5;
 g.strokeStyle='rgba(170,225,255,.32)';g.lineWidth=1.4;g.beginPath();g.arc(0,0,7.8,a-2.4,a);g.stroke();
 g.rotate(a);g.scale(1,.6+.4*Math.cos(t*2.9));
 rr(-4.6,-1.25,4.8,2.5,1.1,'#2b2230',1);
 g.strokeStyle='#d0d6e2';g.lineWidth=.9;g.beginPath();g.arc(-5.6,0,1.9,0,6.3);g.stroke();
 g.beginPath();g.moveTo(.1,-1.3);g.quadraticCurveTo(7.4,-1.6,8.6,6.2);g.quadraticCurveTo(4.6,2.4,.1,1.4);g.closePath();g.fillStyle='#e4ecf6';g.fill();g.strokeStyle='#59647a';g.lineWidth=.6;g.stroke();
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.5;g.beginPath();g.moveTo(.8,-.6);g.quadraticCurveTo(6.4,-.9,7.7,4.8);g.stroke();
 g.restore()}
function chStyle(kind,skin){const b=STY[kind]||STY.npc0;if(skin&&typeof CSK!=='undefined'&&CSK[skin]&&CSK[skin].k===kind)return Object.assign({},b,CSK[skin].o);return b}
function drawChar(sx,y,o){
 const rlp=o.rl>0?1-o.rl/(o.rlMax||1):0;
 rig({x:sx,y:y,face:o.face||1,ph:o.ph||0,moving:o.moving,run:o.run,air:o.air,vy:o.vy,hurt:o.hurt,hurtLean:o.hurtLean,ang:o.ang||0,fire:o.fire,rl:o.rl>0?rlp+.001:0,rlp:rlp,wk:o.wk,tint:o.tint,fall:o.down&&o.die==null?1:0,die:o.die,sit:o.sit,land:o.land,t:T,st:o.st||chStyle(o.kind,o.skin),noGun:o.noGun,shake:o.shake,sc:o.sc,knife:o.knife})}
function drawZ(z){const sx=z.x-cam;if(sx<-70||sx>W+70)return;
 const zs=ZS[z.t],fast=z.t==='fast'||z.t==='jumper',sc=z.sc;
 const S=Object.assign({},zs);
 if(z.t==='armored'){S.armor=1;S.helmet=1}if(z.t==='giant')S.armor=0;
 let fall=0,alpha=1;if(z.dead>0){fall=Math.min(1,z.dead/.35);alpha=Math.max(0,1-(z.dead-1.4)/.6)}
 const moving=z.st==='move'&&z.dead<=0&&!z.climb,ph=z.an*(fast?15:7);
 let za=.12+Math.sin(z.an*2)*.1;if(moving)za=fast?Math.sin(ph)*.7:-.05+Math.sin(z.an*3)*.12;if(z.atk>0){const p=Math.max(0,Math.min(1,1-z.atk/.4));za=-1.2+p*2}
 if(z.climb)za=-1.4+Math.sin(z.an*8)*.5;
 g.globalAlpha=alpha;
 if(z.t==='crawler'&&fall<=0){const m=moving?Math.sin(z.an*9):0;g.save();g.translate(sx,z.y);g.scale(z.f,1);g.lineCap='round';
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,1,15,3,0,0,6.28);g.fill();
  seg(-16,-6,-26,-4+m*2,4.4,z.hurt>0?'#fff':S.pants);seg(-10,-8,-20,-3-m*2,4.4,z.hurt>0?'#fff':S.pants2);
  g.beginPath();g.moveTo(-14,-8);g.quadraticCurveTo(-4,-18,6,-14);g.lineTo(6,-6);g.lineTo(-14,-4);g.closePath();g.fillStyle=z.hurt>0?'#fff':S.shirt;g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke();
  seg(5,-9,14+m*3,-3,4,z.hurt>0?'#fff':S.skin);seg(2,-6,10-m*3,-2,4,z.hurt>0?'#fff':S.skin2);
  el(10,-14,5.4,5.8,z.hurt>0?'#fff':S.skin);el(12.2,-15,1.8,1.8,S.eye,0);g.fillStyle='#2a0606';g.beginPath();g.ellipse(13,-11.2,2,z.atk>0?2:1,0,0,6.28);g.fill();g.restore();g.globalAlpha=1;return}
 rig({x:sx,y:z.y,face:z.f,sc:sc,ph:ph,moving:moving,air:z.air,vy:z.vy,hurt:z.hurt>0,hurtLean:z.hurt>0,zom:1,fast:fast,za:za,atk:z.atk>0,fall:fall,t:z.an,st:S,belly:z.t==='bloater'?3:0,noGun:1});
 if(z.t==='screamer'&&z.scream>0){g.strokeStyle='rgba(220,200,255,'+(z.scream*1.2)+')';g.lineWidth=1.5;for(let i=1;i<4;i++){g.beginPath();g.arc(sx+z.f*8,z.y-40*sc,6*i+(.6-z.scream)*30,-.8,.8);g.stroke()}}
 if(z.t==='spit'){g.fillStyle='rgba(160,255,40,.8)';g.beginPath();g.arc(sx+z.f*3,z.y-24*sc,2.2+Math.sin(z.an*5)*.5,0,6.28);g.fill()}
 if(z.rage>0){g.strokeStyle='rgba(255,40,20,.6)';g.lineWidth=1;g.beginPath();g.arc(sx,z.y-24*sc,14*sc,0,6.28);g.stroke()}
 g.globalAlpha=1}
