let on=false,got=false,seen=false,queued=false,timer,lastSensor=0,session=0;
let rawAz=0,rawAlt=0,rawRoll=0,calAz=0,calAlt=0,headingCorrection=0,calibrated=false;
const wrap=d=>((d+180)%360+360)%360-180;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function sensorMessage(t){$('sensorStatus').textContent=t;}
function pointUI(status,message){
  $('pt').setAttribute?.('aria-pressed',String(on));$('exploreMode').setAttribute?.('aria-pressed',String(!on));
  $('pointStatus').hidden=status==='off';$('pointStatus').dataset.status=status;$('pointText').textContent=message||'';
  $('pointReticle').hidden=!(status==='live'&&!$('find').value);
}
function clearAlignment(){calAz=calAlt=0;calibrated=false;$('calStatus').textContent='Alignment correction is off.';}
function pointRefresh(){if(!on)return;pointUI(liveOrientation()?'live':'waiting',liveOrientation()?`${locationConfirmed?'Live sky · estimated':'Set location'} · ${Math.round(az)%360}° · ${Math.round(alt)}° altitude`:'Waiting for compass…');}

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
  pointRefresh();
  sensorMessage('Live orientation • compass accuracy not verified. Hold away from metal.');
  if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;if(on){if(!sel)$('info').textContent='Point mode · Aim at the sky, tap a star for details.';draw()}})}
}
function applyOrientation(){az=(rawAz+(calibrated?calAz:headingCorrection)+360)%360;alt=clamp(rawAlt+calAlt,-90,90);roll=rawRoll;}
async function point(v){
  const token=++session;
  clearInterval(timer);
  ['deviceorientationabsolute','deviceorientation'].forEach(t=>removeEventListener(t,orient));
  on=false;got=seen=false;roll=0;pointUI('off');
  if(!v){sensorMessage('Point mode is off. Drag the sky map.');$('info').textContent='Explore · Drag the sky or select Point mode.';draw();return false;}
  try{const E=globalThis.DeviceOrientationEvent;if(typeof E?.requestPermission==='function'&&await E.requestPermission(true)!=='granted')throw Error('Permission denied');}
  catch(e){if(token===session){sensorMessage('Motion permission denied. Drag the map instead.');$('info').textContent='Motion permission denied. Use Explore or retry Point.';pointUI('error','Motion permission denied');draw()}return false;}
  if(token!==session)return false;
  on=true;sel=null;pointUI('waiting','Waiting for compass…');if(!locationConfirmed)locate();
  ['deviceorientationabsolute','deviceorientation'].forEach(t=>addEventListener(t,orient));
  const start=Date.now();sensorMessage('Waiting for absolute orientation…');$('info').textContent='Waiting for sensors…';draw();
  timer=setInterval(()=>{if(!on)return;const age=Date.now()-(got?lastSensor:start);if(age>3500){sensorMessage(got?'Orientation data is stale. Move phone or restart Point.':seen?'No absolute compass heading. Drag the map instead.':'No sensor data. Allow motion sensors or use manual map.');pointUI('error',got?'Compass data stale — move phone or restart':'No absolute compass — use Explore');draw();if(!got&&age>7000){point(false);pointUI('error','No compass data. Retry Point or use Explore.');$('info').textContent='Motion sensors unavailable. Try your full mobile browser.';}}},1000);
  return true;
}
function liveOrientation(){return on&&got&&Date.now()-lastSensor<3500;}
function resetAlignment(){clearAlignment();if(liveOrientation())applyOrientation();draw();}
function alignTarget(){
  const n=$('find').value,v=targetVector(n);
  if(!locationConfirmed||!liveOrientation()||!v||v[2]<0||n==='Sun'||!S.some(s=>s.n===n))return 'Select a visible star or planet (not the Sun), activate Point and center it physically before aligning.';
  const a=(Math.atan2(v[0],v[1])/R+360)%360,e=Math.asin(v[2])/R;
  if(Math.abs(rawAlt)>80||Math.abs(e)>80)return 'Choose an object farther from the zenith for alignment.';
  calAz=wrap(a-rawAz);calAlt=e-rawAlt;calibrated=true;applyOrientation();
  $('calStatus').textContent=`Session alignment: az ${calAz.toFixed(1)}°, alt ${calAlt.toFixed(1)}°. Accuracy may vary elsewhere.`;draw();return $('calStatus').textContent;
}
