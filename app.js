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
  const best=pts.reduce((a,b)=>dist(b)<dist(a)?b:a);if(dist(best)<28){sel=best.s;draw();story(sel)}};
c.onpointercancel=e=>P.delete(e.pointerId);
c.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.1:.9)};
$('in').onclick=()=>zoom(.8);$('out').onclick=()=>zoom(1.25);
$('red').onclick=()=>document.body.classList.toggle('red');
$('lat').oninput=$('lon').oninput=draw;
$('gps').onclick=()=>{const fail=()=>$('info').textContent='Location is unavailable here. Type your latitude and longitude instead.';
  if(!navigator.geolocation)return fail();
  navigator.geolocation.getCurrentPosition(p=>{$('lat').value=p.coords.latitude.toFixed(2);$('lon').value=p.coords.longitude.toFixed(2);draw()},fail)};
$('pt').onclick=()=>point(!on);
$('fact').onclick=()=>card('Astronomy fact',FACTS[f++%FACTS.length]);
$('close').onclick=()=>$('card').hidden=true;
[['Sun, Moon and planets',PL.map(p=>p.n)],['Constellations',C.map(k=>k.n)],['Stars',S.filter(s=>!s.p).map(s=>s.n).sort()]].forEach(([t,l])=>{
  const g=document.createElement('optgroup');g.label=t;l.forEach(n=>g.append(new Option(n)));$('find').append(g)});
$('find').onchange=()=>{sel=null;$('card').hidden=true;draw()};
let allNames=false;
try{$('culture').value=localStorage.getItem('culture')||'w'}catch(e){}
$('culture').onchange=()=>{try{localStorage.setItem('culture',$('culture').value)}catch(e){}relabel();draw()};
relabel();
$('names').onclick=()=>{allNames=!allNames;draw()};
addEventListener('resize',draw);setInterval(()=>{if(typeof document.hidden!=='boolean'||!document.hidden)draw()},30000);draw();
if(typeof navigator!=='undefined'&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js');
