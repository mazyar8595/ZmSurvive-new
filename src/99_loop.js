/* ---------- loop ---------- */
let last=0;ensureWeapons();
function frame(t){const dt=Math.min(.033,(t-last)/1000||.016);last=t;
 try{update(dt);g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,W,H);
 if(scene==='play'){drawWorld();drawHUD();if(ov)drawOverlay()}else{const wd=W;g.fillStyle='#07030a';g.fillRect(0,0,W,H);W=WL;g.save();g.translate((wd-WL)/2,0);try{if(scene==='end'&&endT<ENDLEN)drawEnd();else drawMenu()}finally{g.restore();W=wd}}}catch(e){g.setTransform(2,0,0,2,0,0);g.globalAlpha=1;g.shadowBlur=0;try{g.filter='none'}catch(_){}window.__err=(window.__err||0)+1;if(window.__err<5)console.error('frame',e&&e.stack||e)}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
