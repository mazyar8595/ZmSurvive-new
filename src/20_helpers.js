/* ---------- helpers ---------- */
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function txt(s,x,y,sz,c,al,sh){g.font='bold '+(sz||10)+'px monospace';g.textAlign=al||'left';g.textBaseline='top';if(sh!==0){g.fillStyle='#000';g.fillText(s,Math.round(x)+1,Math.round(y)+1)}g.fillStyle=c||'#fff';g.fillText(s,Math.round(x),Math.round(y))}

