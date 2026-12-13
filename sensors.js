let on=false,got=false,seen=false,queued=false,timer;
function orient(e){
  if(e.alpha!==null)seen=true;
  if(e.alpha===null||e.beta===null||!(e.absolute||e.type==='deviceorientationabsolute'))return;
  got=true;
  const a=e.alpha*R,b=e.beta*R,g=e.gamma*R;
  const E=-(Math.cos(a)*Math.sin(g)+Math.sin(a)*Math.sin(b)*Math.cos(g));
  const N=-(Math.sin(a)*Math.sin(g)-Math.cos(a)*Math.sin(b)*Math.cos(g));
  const U=-Math.cos(b)*Math.cos(g);
  const diff=((Math.atan2(E,N)/R-az+540)%360)-180;
  az=(az+diff*.2+360)%360;
  alt+=(Math.max(-89,Math.min(89,Math.asin(Math.max(-1,Math.min(1,U)))/R))-alt)*.2;
  if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;draw();if(!sel)$('info').textContent=`Pointing: azimuth ${az.toFixed(0)}°, altitude ${alt.toFixed(0)}°`})}
}
function point(v){
  on=v;got=seen=false;clearTimeout(timer);$('pt').textContent=v?'⏹':'🧭';
  ['deviceorientationabsolute','deviceorientation'].forEach(t=>(v?addEventListener:removeEventListener)(t,orient));
  if(v){sel=null;$('info').textContent='Waiting for sensors…';
    timer=setTimeout(()=>{if(!got){point(false);$('info').textContent=seen?'Motion sensor works, but there is no compass heading. Drag the map instead.':'No sensor data. Open in Chrome and allow Motion sensors, or drag the map.'}},3000)}
}
