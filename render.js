function card(title,text){$('ct').textContent=title;$('cx').textContent=text;$('card').hidden=false}
function story(s){const k=C.find(k=>k.l.some(l=>l.includes(s.n)));
  card(k?`${s.n} in ${k.n}`:s.n,[NOTE[s.n],k&&k.t].filter(Boolean).join(' ')||'No story for this one yet.')}
function draw(){
  const w=c.clientWidth,h=c.clientHeight,q=devicePixelRatio||1;
  c.width=w*q;c.height=h*q;x.scale(q,q);x.font='12px system-ui';x.textAlign='center';
  const line=(a,b)=>{if(a&&b){x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}};
  x.strokeStyle='#4c6a4c';
  for(let i=0;i<360;i+=5)line(project([Math.sin(i*R),Math.cos(i*R),0],w,h),project([Math.sin((i+5)*R),Math.cos((i+5)*R),0],w,h));
  x.fillStyle='#8fc98f';
  ['N','NE','E','SE','S','SW','W','NW'].forEach((t,i)=>{const p=project([Math.sin(i*45*R),Math.cos(i*45*R),0],w,h);if(p)x.fillText(t,p[0],p[1]+16)});
  labels=[];
  planets();
  pts=S.map(s=>{const v=vec(s);return{s,v,p:project(v,w,h)}});
  const by=Object.fromEntries(pts.map(o=>[o.s.n,o]));
  x.strokeStyle='#33507f';
  if(LINES)drawConstellations(line,w,h);else C.forEach(k=>{k.l.forEach(l=>l.slice(1).forEach((n,i)=>line(by[l[i]].p,by[n].p)));
    const ps=[...new Set(k.l.flat())].map(n=>by[n].p);
    if(ps.every(Boolean)){x.fillStyle='#d9b45b';lab(conName(k.n),ps.reduce((a,p)=>a+p[0],0)/ps.length,ps.reduce((a,p)=>a+p[1],0)/ps.length+18,'#d9b45b',5)}});
  const t=$('find').value||(sel&&sel.n);
  pts.forEach(o=>{const s=o.s,me=s.n===t;
    if(!o.p||!me&&(s.p&&!show.planets||o.v[2]<0&&!show.below))return;
    x.globalAlpha=me?1:(o.v[2]<0?.25:1)*(show.dim&&t?.3:1);x.fillStyle=s.p?s.c||'#ffb86b':'#fff';
    const r=Math.max(1.5,4.5-s.m);x.beginPath();x.arc(...o.p,r,0,7);x.fill();
    if(me){x.strokeStyle='#6dff9c';x.beginPath();x.arc(...o.p,r+7,0,7);x.stroke()}
    const nak=indian()&&show.nak&&IN[s.n];
    if(me||s.p||allNames||nak||s.m<(fov<40?9:fov<60?3:1.5))lab(label(s.n),o.p[0],o.p[1]-r-6,me?'#6dff9c':'#aebde0',me?0:s.p?1:nak?3:4+s.m/10);
  });
  x.globalAlpha=1;
  const used=[];
  labels.sort((a,b)=>a.pr-b.pr).forEach(l=>{
    if(l.px<0||l.px>w||l.py<0||l.py>h)return;
    const half=(x.measureText(l.t)?.width||0)/2+3,px=Math.min(w-half,Math.max(half,l.px));
    if(used.some(u=>Math.abs(u[0]-px)<u[2]+half&&Math.abs(u[1]-l.py)<14))return;
    used.push([px,l.py,half]);x.fillStyle=l.col;x.fillText(l.t,px,l.py);
  });
  guide(w,h);
  if(sel){const v=vec(sel),el=Math.asin(v[2])/R,a=(Math.atan2(v[0],v[1])/R+360)%360;
    $('info').textContent=`${label(sel.n)}: ${sel.p?sel.kind||'planet':'magnitude '+sel.m}, altitude ${el.toFixed(1)}°, azimuth ${a.toFixed(1)}°${el<0?' (below the horizon)':''}`}
}
function guide(w,h){
  const n=$('find').value;if(!n)return;
  const k=!CON[n]&&C.find(k=>k.n===n),list=k?[...new Set(k.l.flat())]:[n];
  let v=[0,0,0];list.forEach(m=>vec(CON[m]||S.find(s=>s.n===m)).forEach((q,i)=>v[i]+=q));
  const len=Math.hypot(...v);v=v.map(q=>q/len);
  const a=az*R,e=alt*R,dot=b=>v[0]*b[0]+v[1]*b[1]+v[2]*b[2];
  const X=dot([Math.cos(a),-Math.sin(a),0]),Y=dot([-Math.sin(a)*Math.sin(e),-Math.cos(a)*Math.sin(e),Math.cos(e)]);
  const sep=Math.acos(Math.max(-1,Math.min(1,dot([Math.sin(a)*Math.cos(e),Math.cos(a)*Math.cos(e),Math.sin(e)]))))/R;
  x.save();x.fillStyle=x.strokeStyle='#6dff9c';x.font='bold 16px system-ui';x.lineWidth=2;
  x.fillText(v[2]<0?`${n} is below the horizon now`:sep<5?`Found ${n}!`:`${n}: ${sep.toFixed(0)}\u00b0 away`,w/2,24);
  x.translate(w/2,h/2);
  if(sep<5){x.beginPath();x.arc(0,0,34,0,7);x.stroke()}
  else if(v[2]>=0){x.rotate(Math.atan2(-Y,X));x.beginPath();x.moveTo(80,0);x.lineTo(50,-20);x.lineTo(50,-7);x.lineTo(20,-7);x.lineTo(20,7);x.lineTo(50,7);x.lineTo(50,20);x.fill()}
  x.restore();
}
