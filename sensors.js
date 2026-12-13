let on=false,got=false,seen=false,queued=false,timer,lastSensor=0,session=0;
let rawAz=0,rawAlt=0,rawRoll=0,calAz=0,calAlt=0;
const wrap=d=>((d+180)%360+360)%360-180;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function sensorMessage(t){$('sensorStatus').textContent=t;}
function orientationSample(e,screenAngle=0){
  if(![e.alpha,e.beta,e.gamma].every(Number.isFinite))return null;
  const compass=Number.isFinite(e.webkitCompassHeading);
  if(!(e.absolute||e.type==='deviceorientationabsolute'||compass))return null;
  const a=(compass&&!e.absolute&&e.type!=='deviceorientationabsolute'?360-e.webkitCompassHeading:e.alpha)*R,b=e.beta*R,g=e.gamma*R;
  const E=-(Math.cos(a)*Math.sin(g)+Math.sin(a)*Math.sin(b)*Math.cos(g));
  const N=-(Math.sin(a)*Math.sin(g)-Math.cos(a)*Math.sin(b)*Math.cos(g));
  const U=-Math.cos(b)*Math.cos(g);
  const az0=(Math.atan2(E,N)/R+360)%360,alt0=Math.asin(clamp(U,-1,1))/R;
  const dx=[Math.cos(a)*Math.cos(g)-Math.sin(a)*Math.sin(b)*Math.sin(g),Math.sin(a)*Math.cos(g)+Math.cos(a)*Math.sin(b)*Math.sin(g),-Math.cos(b)*Math.sin(g)];
  const dy=[-Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b)];
  const t=screenAngle*R,right=dx.map((q,i)=>q*Math.cos(t)-dy[i]*Math.sin(t));
  const base=basis(az0*R,alt0*R,0),dot=v=>v.reduce((sum,q,i)=>sum+q*right[i],0);
  return {az:az0,alt:alt0,roll:Math.atan2(dot(base.up),dot(base.right)),compass};
}
function orient(e){
  if(!on)return;
  if(Number.isFinite(e.alpha))seen=true;
  const sample=orientationSample(e,globalThis.screen?.orientation?.angle??globalThis.orientation??0);
  if(!sample)return;
  const first=!got||Date.now()-lastSensor>3000;got=true;lastSensor=Date.now();
  rawAz=first?sample.az:(rawAz+wrap(sample.az-rawAz)*.25+360)%360;
  rawAlt=first?sample.alt:rawAlt+(sample.alt-rawAlt)*.25;
  rawRoll=first?sample.roll:rawRoll+wrap((sample.roll-rawRoll)/R)*R*.25;
  applyOrientation();
  sensorMessage('Live orientation • compass accuracy not verified. Hold away from metal.');
  if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;if(on){if(!sel)$('info').textContent=`Live pointing: ${az.toFixed(0)}° az · ${alt.toFixed(0)}° alt (estimated)`;draw()}})}
}
function applyOrientation(){az=(rawAz+calAz+360)%360;alt=clamp(rawAlt+calAlt,-89.9,89.9);roll=rawRoll;}
async function point(v){
  const token=++session;
  clearInterval(timer);
  ['deviceorientationabsolute','deviceorientation'].forEach(t=>removeEventListener(t,orient));
  on=false;got=seen=false;roll=0;$('pt').textContent='🧭';$('pt').setAttribute?.('aria-pressed','false');
  if(!v){sensorMessage('Point mode is off. Drag the sky map.');$('info').textContent='Manual sky map. Tap compass to point.';draw();return false;}
  try{const E=globalThis.DeviceOrientationEvent;if(typeof E?.requestPermission==='function'&&await E.requestPermission()!=='granted')throw Error('Permission denied');}
  catch(e){if(token===session){sensorMessage('Motion permission denied. Drag the map instead.');$('info').textContent='Motion permission denied. Use manual map.';draw()}return false;}
  if(token!==session)return false;
  on=true;sel=null;$('pt').textContent='⏹';$('pt').setAttribute?.('aria-pressed','true');
  ['deviceorientationabsolute','deviceorientation'].forEach(t=>addEventListener(t,orient));
  const start=Date.now();sensorMessage('Waiting for absolute orientation…');$('info').textContent='Waiting for sensors…';draw();
  timer=setInterval(()=>{if(!on)return;const age=Date.now()-(got?lastSensor:start);if(age>3500){sensorMessage(got?'Orientation data is stale. Move phone or restart Point.':seen?'No absolute compass heading. Drag the map instead.':'No sensor data. Allow motion sensors or use manual map.');draw();if(!got&&age>7000)point(false);}},1000);
  return true;
}
function liveOrientation(){return on&&got&&Date.now()-lastSensor<3500;}
function resetAlignment(){calAz=calAlt=0;$('calStatus').textContent='Alignment correction is off.';if(liveOrientation())applyOrientation();draw();}
function alignTarget(){
  const n=$('find').value,v=targetVector(n);
  if(!locationConfirmed||!liveOrientation()||!v||v[2]<0||n==='Sun'||!S.some(s=>s.n===n))return 'Select a visible star or planet (not the Sun), activate Point and center it physically before aligning.';
  const a=(Math.atan2(v[0],v[1])/R+360)%360,e=Math.asin(v[2])/R;
  if(Math.abs(rawAlt)>80||Math.abs(e)>80)return 'Choose an object farther from the zenith for alignment.';
  calAz=wrap(a-rawAz);calAlt=e-rawAlt;applyOrientation();
  $('calStatus').textContent=`Session alignment: az ${calAz.toFixed(1)}°, alt ${calAlt.toFixed(1)}°. Accuracy may vary elsewhere.`;draw();return $('calStatus').textContent;
}
