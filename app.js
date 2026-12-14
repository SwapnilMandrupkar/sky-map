const P=new Map();let moved=0,gap=0;
const zoom=f=>{fov=Math.min(120,Math.max(20,fov*f));draw()};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)moved=0;gap=0};
c.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;
  const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(P.size===2){const [a,b]=[...P.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&g)zoom(gap/g);gap=g;moved=99;return}
  if(on){draw();return}
  const k=fov/Math.min(c.clientWidth,c.clientHeight);az=(az-dx*k+360)%360;alt=Math.min(89,Math.max(-20,alt+dy*k));draw()};
c.onpointerup=e=>{P.delete(e.pointerId);gap=0;if(moved>8)return;
  const r=c.getBoundingClientRect(),dist=o=>o.p?Math.hypot(o.p[0]-e.clientX+r.left,o.p[1]-e.clientY+r.top):1e9;
  const candidates=pts.filter(o=>o.p&&starAllowed(o.s,$('find').value||(sel&&sel.n))&&(show.below||o.v[2]>=0)&&(show.planets||!o.s.p));const best=candidates.reduce((a,b)=>!a||dist(b)<dist(a)?b:a,null);if(best&&dist(best)<28){sel=best.s;draw();story(sel)}};
c.onpointercancel=e=>P.delete(e.pointerId);
c.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.1:.9)};
$('in').onclick=()=>zoom(.8);$('out').onclick=()=>zoom(1.25);
$('red').onclick=()=>document.body.classList.toggle('red');
let locationConfirmed=false,lastLocation=[18.63,73.80];
function setLocation(lat,lon,source){
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return false;
  $('lat').value=lat;$('lon').value=lon;lastLocation=[lat,lon];locationConfirmed=true;
  if(typeof clearAlignment==='function'){clearAlignment();if(liveOrientation())applyOrientation();pointRefresh();}
  $('locationStatus').textContent=`${source}: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
  try{localStorage.setItem('observer',JSON.stringify({lat,lon}))}catch(e){}draw();return true;
}
function manualLocation(){const a=$('lat').value,b=$('lon').value;if(a===''||b===''||!setLocation(+a,+b,'Manual location')){$('lat').value=lastLocation[0];$('lon').value=lastLocation[1];$('locationStatus').textContent='Invalid coordinates. Previous location retained.';}}
$('lat').onchange=$('lon').onchange=manualLocation;
let locating=false;function locate(){if(locating)return;const fail=()=>{locating=false;$('locationStatus').textContent='GPS unavailable. Enter your coordinates in Settings.';draw();};
  if(!navigator.geolocation)return fail();
  locating=true;$('locationStatus').textContent='Getting your location…';navigator.geolocation.getCurrentPosition(p=>{locating=false;setLocation(p.coords.latitude,p.coords.longitude,'GPS')},fail,{enableHighAccuracy:true,timeout:12000,maximumAge:60000});}
$('gps').onclick=locate;
try{const loc=JSON.parse(localStorage.getItem('observer'));if(loc&&Number.isFinite(loc.lat)&&Number.isFinite(loc.lon)&&Math.abs(loc.lat)<=90&&Math.abs(loc.lon)<=180){ $('lat').value=loc.lat;$('lon').value=loc.lon;lastLocation=[loc.lat,loc.lon];locationConfirmed=true;$('locationStatus').textContent='Saved location. Update GPS if you have moved.'; }}catch(e){}
$('pt').onclick=()=>{if(!liveOrientation())point(true);};$('exploreMode').onclick=()=>point(false);
$('fact').onclick=()=>card('Astronomy fact',FACTS[f++%FACTS.length]);
$('close').onclick=()=>$('card').hidden=true;
[['Sun, Moon and planets',S.filter(p=>p.p).map(p=>p.n)],['Constellations',C.map(k=>k.n)],['Stars',S.filter(s=>!s.p).map(s=>s.n).sort()]].forEach(([t,l])=>{
  const g=document.createElement('optgroup');g.label=t;l.forEach(n=>g.append(new Option(n,n)));$('find').append(g)});
addIndianOptions();
$('find').onchange=()=>{sel=null;$('card').hidden=true;draw()};
$('stopFind').onclick=stopFind;
$('calibrate').onclick=()=>{$('calStatus').textContent=alignTarget()};
$('resetCal').onclick=resetAlignment;
let allNames=false;
try{$('culture').value=localStorage.getItem('culture')||'w'}catch(e){}
function setCulture(v){$('culture').value=v;try{localStorage.setItem('culture',v)}catch(e){}relabel();draw();if(typeof search==='function'&&!$('findBox').hidden)search();}
$('culture').onchange=()=>setCulture($('culture').value);
$('modeIndian').onclick=()=>setCulture('in');$('modeWestern').onclick=()=>setCulture('w');
relabel();
try{allNames=localStorage.getItem('allNames')==='true'}catch(e){}$('names').checked=allNames;$('names').onclick=()=>{allNames=$('names').checked;try{localStorage.setItem('allNames',String(allNames))}catch(e){}draw()};
addEventListener('resize',draw);setInterval(()=>{if(typeof document.hidden!=='boolean'||!document.hidden)draw()},30000);draw();
if(typeof navigator!=='undefined'&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js').catch(()=>{});
