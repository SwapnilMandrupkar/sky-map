function card(title,text){$('ct').textContent=title;$('cx').textContent=text;$('card').hidden=false}
function story(s){const k=C.find(k=>k.l.some(l=>l.includes(s.n)));
  card(k?`${displayName(s.n)} · ${conName(k.n)}`:displayName(s.n),[NOTE[s.n],k&&k.t].filter(Boolean).join(' ')||'No story for this one yet.')}
function draw(){
  const w=c.clientWidth,h=c.clientHeight,q=devicePixelRatio||1;if(!w||!h)return;
  c.width=w*q;c.height=h*q;x.scale(q,q);x.font='11px system-ui';x.textAlign='center';
  const line=(a,b)=>{if(a&&b){x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}};
  x.strokeStyle='#4c6a4c';
  for(let i=0;i<360;i+=5)line(project([Math.sin(i*R),Math.cos(i*R),0],w,h),project([Math.sin((i+5)*R),Math.cos((i+5)*R),0],w,h));
  x.fillStyle='#8fc98f';
  ['N','NE','E','SE','S','SW','W','NW'].forEach((t,i)=>{const p=project([Math.sin(i*45*R),Math.cos(i*45*R),0],w,h);if(p)x.fillText(t,p[0],p[1]+16)});
  labels=[];
  planets();
  pts=S.map(s=>{const v=vec(s);return{s,v,p:project(v,w,h)}});
  const by=Object.fromEntries(pts.map(o=>[o.s.n,o]));
  x.strokeStyle='#395375';
  if(LINES)drawConstellations(line,w,h);else C.forEach(k=>{if(k.n==='Big Dipper'||(indian()&&k.n==='Ursa Major')){if(k.n!=='Big Dipper'||!indian())return;} if(show.lines)k.l.forEach(l=>l.slice(1).forEach((n,i)=>line(by[l[i]]?.p,by[n]?.p)));
    const ps=[...new Set(k.l.flat())].map(n=>by[n].p);
    if(show.con&&ps.every(Boolean)&&(show.below||targetVector(k.n)?.[2]>=0)){x.fillStyle='#b8c6df';lab(conName(k.n),ps.reduce((a,p)=>a+p[0],0)/ps.length,ps.reduce((a,p)=>a+p[1],0)/ps.length+18,'#b8c6df',5)}});
  const t=$('find').value||(sel&&sel.n);
  pts.forEach(o=>{const s=o.s,me=s.n===t;
    if(!o.p||!me&&(s.p&&!show.planets||o.v[2]<0&&!show.below))return;
    x.globalAlpha=me?1:(o.v[2]<0?.25:1)*(show.dim&&t?.3:1);x.fillStyle=s.p?s.c||'#ffb86b':'#fff';
    const r=s.p?Math.min(6,Math.max(2.3,3.4-s.m*.45)):Math.min(3.3,Math.max(.85,2.5-s.m*.45));x.beginPath();x.arc(...o.p,r,0,7);x.fill();
    if(me){x.strokeStyle='#6dff9c';x.beginPath();x.arc(...o.p,r+7,0,7);x.stroke()}
    const nak=indian()&&show.nak&&IN[s.n];
    if(me||s.p||allNames||nak||s.m<(fov<40?9:fov<60?3:1.5))lab(label(s.n),o.p[0],o.p[1]-r-6,me?'#6dff9c':'#aebde0',me?0:s.p?1:nak?3:4+s.m/10);
  });
  x.globalAlpha=1;
  const used=[];
  const guideBox=$('guideStatus'),tools=document.querySelector?.('.sky-tools');
  const panelHeight=$('find').value?(guideBox.hidden?105:(guideBox.offsetHeight||105)+14):0;
  const toolRect=tools?.getBoundingClientRect?.(),canvasRect=c.getBoundingClientRect?.();
  labels.sort((a,b)=>a.pr-b.pr).forEach(l=>{
    if(l.px<0||l.px>w||l.py<14||l.py>h-3||l.py>h-panelHeight-3)return;
    const half=(x.measureText(l.t)?.width||0)/2+3,px=Math.min(w-half,Math.max(half,l.px));
    if(toolRect&&canvasRect&&px+half>toolRect.left-canvasRect.left&&px-half<toolRect.right-canvasRect.left&&l.py>toolRect.top-canvasRect.top&&l.py-13<toolRect.bottom-canvasRect.top)return;
    if(used.some(u=>Math.abs(u[0]-px)<u[2]+half&&Math.abs(u[1]-l.py)<14))return;
    used.push([px,l.py,half]);x.fillStyle=l.col;x.fillText(l.t,px,l.py);
  });
  guide(w,h);
  if(sel){const v=vec(sel),el=Math.asin(v[2])/R,a=(Math.atan2(v[0],v[1])/R+360)%360;
    $('info').textContent=`${label(sel.n)}: ${sel.p?sel.kind||'planet':'magnitude '+sel.m}, altitude ${el.toFixed(1)}°, azimuth ${a.toFixed(1)}°${el<0?' (below the horizon)':''}`}
}
function guide(w,h){
  const n=$('find').value,box=$('guideStatus');box.hidden=!n;if(!n)return;
  const v=targetVector(n);if(!v){box.classList?.toggle('aligned',false);$('guideText').textContent='Target unavailable';$('guideDetail').textContent='Choose another object.';return;}
  const g=guidance(v),live=liveOrientation(),name=displayName(n);
  const ready=live&&locationConfirmed&&!g.below&&n!=='Sun';
  let msg=g.below?'Below the horizon':n==='Sun'?'Sun: do not look directly':!locationConfirmed?'Set your observation location':on&&!live?'Waiting for reliable sensor data':g.aligned?(ready?'Aligned with '+name:'Centered on map'):g.behind?'Turn around':`Move ${g.dir}`;
  $('guideText').textContent=msg;
  $('guideDetail').textContent=`${name} · ${g.sep.toFixed(1)}° away · ${live?'Live pointing':'Manual / waiting'}${!locationConfirmed?' · default location':''}${ready?' · estimated':''}${!hasAE?' · basic ephemeris':''}`;
  box.classList?.toggle('aligned',ready&&g.aligned);
  x.save();x.strokeStyle=x.fillStyle=ready&&g.aligned?'#6dff9c':ready?'#a6e7cc':'#a9d5ff';x.lineWidth=2;x.translate(w/2,h/2);
  x.beginPath();x.arc(0,0,27,0,2*Math.PI);x.stroke();
  if(!g.below&&n!=='Sun'&&(!on||live)&&!g.aligned){x.rotate(g.angle);x.beginPath();x.moveTo(75,0);x.lineTo(48,-16);x.lineTo(48,-6);x.lineTo(32,-6);x.lineTo(32,6);x.lineTo(48,6);x.lineTo(48,16);x.closePath();x.fill()}
  if(g.aligned){x.beginPath();x.arc(0,0,5,0,2*Math.PI);x.fill()}
  x.restore();
}
