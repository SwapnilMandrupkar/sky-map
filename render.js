function card(title,text){$('ct').textContent=title;$('cx').textContent=text;$('card').hidden=false}
function story(s){const k=C.find(k=>k.l.some(l=>l.includes(s.n)));
  card(k?`${displayName(s.n)} · ${conName(k.n)}`:displayName(s.n),[NOTE[s.n],k&&k.t].filter(Boolean).join(' ')||'No story for this one yet.')}
function skyLine(a,b,line,w,h){
  if(!a||!b)return;
  if(!show.below){if(a[2]<0&&b[2]<0)return;if(a[2]<0||b[2]<0){const t=a[2]/(a[2]-b[2]),v=a.map((q,i)=>q+(b[i]-q)*t),len=Math.hypot(...v);if(len<1e-8)return;const edge=v.map(q=>q/len);if(a[2]<0)a=edge;else b=edge;}}
  line(project(a,w,h),project(b,w,h));
}
// Detail is independent of overlay toggles: toggling one layer must not unlock all stars.
function skyDetail(){return skyPreset==='custom'?skyDensity:skyPreset;}
const majorPatterns=new Set(['Orion','Big Dipper','Ursa Major','Cassiopeia','Cygnus','Scorpius','Taurus','Gemini','Leo','Canis Major','Aquila']);
const keyStars=new Set(['Polaris','Sirius','Canopus','Arcturus','Vega','Capella','Aldebaran','Betelgeuse','Antares','Spica','Regulus','Alcyone','Altair','Deneb']);
function mapPatternAllowed(n){return skyDetail()!=='simple'||majorPatterns.has(n);}
function mapPatternName(n){return indian()&&n==='Orion'?formatIndian('Mriga मृग','Orion'):conName(n);}
function patternLabelAllowed(n){return !indian()||show.westernNames||n==='Big Dipper'||n==='Orion';}
function starAllowed(s,target){
 const d=skyDetail();
 if(typeof nakedActive==='function'&&nakedActive())return nakedStar(s,target);
 if(s.n===target||C.some(g=>g.n===target&&g.l.some(l=>l.includes(s.n)))||indObject(target)?.members?.includes(s.n))return true;
 if(s.p)return d!=='simple'||s.n==='Sun'||s.n==='Moon'||s.m<=4||fov<40;
 return s.m<=(d==='simple'?(fov<35?4.4:fov<60?3.6:2.8):d==='standard'?(fov<40?5.2:4.2):6.1)||d==='simple'&&!s.extra&&s.m<=3.6&&C.some(g=>majorPatterns.has(g.n)&&g.l.some(l=>l.includes(s.n)));
}
function mapStarName(s,me){return me?displayName(s.n):indian()&&show.indNames&&keyStars.has(s.n)&&traditional(s.n)&&s.n!=='Vega'?displayName(s.n):label(s.n);}
function catalogueOnly(s){return s.unnamed||/^HIP\s+\d+$/i.test(s.n)||s.extra&&s.properName===false||/^\d+$/.test(s.n);}
function starLabelAllowed(s,me,nak){
 if(me)return true;
 if(s.p)return true;
 const d=skyDetail();
 if(catalogueOnly(s))return !!show.catalogIds&&allNames&&fov<=35&&d!=='simple';
 if(d==='simple')return keyStars.has(s.n)||!!nak&&!!show.nak||(!s.extra&&s.m<=.5)||(fov<40&&s.m<=(allNames?3.6:2.4));
 if(nak)return true;
 return s.m<=(d==='standard'?(fov<40?3.2:1.8):(fov<35?allNames?6.1:4:fov<60?3:2.2));
}
function labelBudget(w,h){const d=skyDetail(),area=w*h;return d==='simple'?Math.max(4,Math.min(8,Math.floor(area/34000)))+(fov<40?3:0):d==='standard'?Math.max(7,Math.min(18,Math.floor(area/16000))):Math.max(10,Math.min(38,Math.floor(area/8500)))+(fov<40?8:0);}

function draw(){
  const w=c.clientWidth,h=c.clientHeight,q=devicePixelRatio||1;if(!w||!h)return;
  if(c.width!==Math.round(w*q)||c.height!==Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q);}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,h);x.font='11px system-ui';x.textAlign='center';
  const line=(a,b)=>{if(a&&b){x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}};
  x.strokeStyle='#4c6a4c';
  for(let i=0;i<360;i+=5)line(project([Math.sin(i*R),Math.cos(i*R),0],w,h),project([Math.sin((i+5)*R),Math.cos((i+5)*R),0],w,h));
  x.fillStyle='#8fc98f';
  ['N','NE','E','SE','S','SW','W','NW'].forEach((t,i)=>{const p=project([Math.sin(i*45*R),Math.cos(i*45*R),0],w,h);if(p)x.fillText(t,p[0],p[1]+16)});
  labels=[];
  prepareSky(simulatedSkyTime===null?new Date():new Date(simulatedSkyTime));
  if(typeof nakedFrameUpdate==='function'){nakedFrameUpdate();if(typeof nakedBackdrop==='function')nakedBackdrop(w,h);}
  pts=S.map(s=>{const v=vec(s);return{s,v,p:project(v,w,h)}});
  const by=Object.fromEntries(pts.map(o=>[o.s.n,o]));
  x.strokeStyle='#395375';
  if(typeof nakedActive==='function'&&nakedActive()&&!(typeof learnRun!=='undefined'&&learnRun)){}else if(LINES&&skyDetail()!=='simple')drawConstellations(line,w,h);else C.forEach(k=>{if(!mapPatternAllowed(k.n))return;if(k.n==='Big Dipper'||(indian()&&k.n==='Ursa Major')){if(k.n!=='Big Dipper'||!indian())return;} if(show.lines)k.l.forEach(l=>l.slice(1).forEach((n,i)=>skyLine(by[l[i]]?.v,by[n]?.v,line,w,h)));
    const ps=[...new Set(k.l.flat())].map(n=>by[n]?.p);
    if(show.con&&patternLabelAllowed(k.n)&&ps.every(Boolean)&&(show.below||targetVector(k.n)?.[2]>=0)){x.fillStyle='#b8c6df';lab(mapPatternName(k.n),ps.reduce((a,p)=>a+p[0],0)/ps.length,ps.reduce((a,p)=>a+p[1],0)/ps.length+18,'#b8c6df',skyDetail()==='simple'?2:5)}});
  const t=(typeof learningBlind==='function'&&learningBlind())?null:$('find').value||(sel&&sel.n);
  const group=C.find(k=>k.n===t);
  if(group){x.strokeStyle='#a6e7cc';x.lineWidth=1.8;group.l.forEach(l=>l.slice(1).forEach((n,i)=>skyLine(by[l[i]]?.v,by[n]?.v,line,w,h)));x.lineWidth=1;const v=targetVector(t),p=v&&project(v,w,h);if(p&&(show.below||v[2]>=0))lab(mapPatternName(t),p[0],p[1]-18,'#a6e7cc',0);}
  if(t&&CON[t]&&!group){const v=targetVector(t),p=v&&project(v,w,h);if(p&&(show.below||v[2]>=0)){x.strokeStyle='#a6e7cc';x.beginPath();x.arc(...p,13,0,7);x.stroke();lab(conName(t),p[0],p[1]-17,'#a6e7cc',0);}}

  if(!(typeof nakedActive==='function'&&nakedActive())||t)drawIndianLayers(by,line,w,h,t);
  pts.forEach(o=>{const s=o.s,me=s.n===t;
    if(!starAllowed(s,t))return;
    if(!o.p||(!show.below&&o.v[2]<0)||o.p[0]<-12||o.p[0]>w+12||o.p[1]<-12||o.p[1]>h+12||!me&&(s.p&&!show.planets||o.v[2]<0&&!show.below))return;
    x.globalAlpha=me?1:(o.v[2]<0?.25:1)*(show.dim&&t?.3:1);x.fillStyle=s.p?s.c||'#ffb86b':s.c||'#fff';
    const r=s.p?Math.min(6,Math.max(2.3,3.4-s.m*.45)):Math.min(3.3,Math.max(.85,2.5-s.m*.45));x.beginPath();x.arc(...o.p,r,0,7);x.fill();
    if(me){x.strokeStyle='#6dff9c';x.beginPath();x.arc(...o.p,r+7,0,7);x.stroke()}
    const nak=indian()&&((show.nak&&REF_LABELS[s.n])||(show.indNames&&IN[s.n]&&!REF_LABELS[s.n]&&(s.n!=='Vega'||show.abhijit)));
    if(starLabelAllowed(s,me,nak))lab(mapStarName(s,me),o.p[0],o.p[1]-r-6,me?'#6dff9c':s.p?'#efcb98':'#aebde0',me?0:s.p?1:nak||keyStars.has(s.n)?3+s.m/20:4+s.m/10);
  });
  x.globalAlpha=1;
  const used=[],shownText=new Set();
  const guideBox=$('guideStatus'),tools=document.querySelector?.('.sky-tools');
  const lh=$('lessonHud');const panelHeight=lh&&!lh.hidden?lh.offsetHeight+12:$('find').value?(guideBox.hidden?105:(guideBox.offsetHeight||105)+14):0;
  const toolRect=tools?.getBoundingClientRect?.(),canvasRect=c.getBoundingClientRect?.(),viewRect=document.querySelector?.('.view-controls')?.getBoundingClientRect?.(),pointRect=!$('pointStatus').hidden?$('pointStatus').getBoundingClientRect?.():null;
  labels.sort((a,b)=>a.pr-b.pr).forEach(l=>{
    if(typeof learningBlind==='function'&&learningBlind())return;
    const cap=labelBudget(w,h);
    if(l.pr>0&&used.length>=cap||shownText.has(l.t))return;
    if(l.px<0||l.px>w||l.py<14||l.py>h-3||l.py>h-panelHeight-3)return;
    const half=(x.measureText(l.t)?.width||0)/2+5,px=Math.min(w-half,Math.max(half,l.px));if(half*2>w)return;
    if(canvasRect&&[toolRect,viewRect,pointRect,document.getElementById('nakedEyeBadge')&&!$('nakedEyeBadge').hidden?$('nakedEyeBadge').getBoundingClientRect?.():null].some(r=>r&&px+half>r.left-canvasRect.left&&px-half<r.right-canvasRect.left&&l.py>r.top-canvasRect.top&&l.py-13<r.bottom-canvasRect.top))return;
    if(used.some(u=>Math.abs(u[0]-px)<u[2]+half&&Math.abs(u[1]-l.py)<19))return;
    used.push([px,l.py,half]);shownText.add(l.t);x.fillStyle=l.col;x.fillText(l.t,px,l.py);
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
  if(typeof learningNoArrow==='function'&&learningNoArrow())return;
  x.save();x.strokeStyle=x.fillStyle=ready&&g.aligned?'#6dff9c':ready?'#a6e7cc':'#a9d5ff';x.lineWidth=2;x.translate(w/2,h/2);
  x.beginPath();x.arc(0,0,27,0,2*Math.PI);x.stroke();
  if(!g.below&&n!=='Sun'&&(!on||live)&&!g.aligned){x.rotate(g.angle);x.beginPath();x.moveTo(75,0);x.lineTo(48,-16);x.lineTo(48,-6);x.lineTo(32,-6);x.lineTo(32,6);x.lineTo(48,6);x.lineTo(48,16);x.closePath();x.fill()}
  if(g.aligned){x.beginPath();x.arc(0,0,5,0,2*Math.PI);x.fill()}
  x.restore();
}
