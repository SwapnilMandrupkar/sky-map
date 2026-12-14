// Approximate naked-eye visibility, not a measurement or a guaranteed sighting.
// Independent of map detail, astronomical coordinates, and guidance.
const NakedEye=(()=>{
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const limits=[null,7.0,6.7,6.3,5.9,5.3,4.8,4.3,3.6,3.0];
 function limit({bortle=0,sunAlt=-18,moonAlt=-90,moonLit=0,moonSep=90,cloud=null,alt=90}={}){
   if(!Number.isFinite(alt)||alt<=0)return -Infinity;
   if(sunAlt>=-4)return -Infinity;
   let m=limits[bortle]??5.5; // unknown site: explicitly assumed moderate conditions
   m-=clamp((sunAlt+18)/14,0,1)*6;
   m-=2.2*clamp(moonLit/100,0,1)*Math.max(0,Math.sin(moonAlt*Math.PI/180))*(.35+.65*Math.exp(-moonSep/45));
   // Kasten-Young relative airmass, illustrative 0.25 mag/airmass extinction.
   const am=1/(Math.sin(alt*Math.PI/180)+.50572*Math.pow(alt+6.07995,-1.6364));
   m-=.25*Math.max(0,am-1);
   if(Number.isFinite(cloud)){if(cloud>=95)return -Infinity;m-=2.7*clamp(cloud/100,0,1)**1.4;}
   return m;
 }
 function visible(m,params){return Number.isFinite(m)&&m<=limit(params);}
 return {limit,visible,limits};
})();
// One frame snapshot; no weather calls are triggered by rendering.
let nakedEyeEnabled=false,nakedFrame=null;
function nakedActive(){return nakedEyeEnabled;}
function nakedFrameUpdate(){
 if(!nakedActive()){nakedFrame=null;return;}
 const time=simulatedSkyTime??Date.now(),lat=+$('lat').value,lon=+$('lon').value,context=tonContext(time,lat,lon),f=tonCurrentForecast(),forecast=simulatedSkyTime===null&&f&&Date.now()-f.fetched<3*TON_HOUR?tonWeatherAt(f.rows,time):null;
 const moon=S.find(s=>s.n==='Moon');nakedFrame={...context,bortle:tonBortle(),cloud:forecast?.cloud_cover??null,moonV:moon?vec(moon):null};
}
function nakedParams(v){const ctx=nakedFrame;if(!ctx)return null;const alt=Math.asin(Math.max(-1,Math.min(1,v[2])))/R,moonSep=ctx.moonV?Math.acos(Math.max(-1,Math.min(1,v.reduce((sum,q,i)=>sum+q*ctx.moonV[i],0))))/R:90;return {...ctx,alt,moonSep};}
function nakedRequired(s,t){return s.n===t||!!(t&&(C.some(g=>g.n===t&&g.l.some(l=>l.includes(s.n)))||indObject(t)?.members?.includes(s.n)))||typeof learnRun!=='undefined'&&!!learnRun&&!learningBlind()&&(learnRun.paths||[]).some(path=>path.includes(s.n));}
function nakedStar(s,t){if(!nakedFrame)return true;if(nakedRequired(s,t))return true;const p=nakedParams(vec(s));if(p.alt<=0)return false;if(s.n==='Sun'||s.n==='Moon')return true;if(s.n==='Neptune')return false;return NakedEye.visible(s.m,p);}

function nakedBackdrop(w,h){if(!nakedFrame||document.body.classList.contains('red'))return;const twilight=Math.max(0,Math.min(1,(nakedFrame.sunAlt+18)/18)),glow=(nakedFrame.bortle||5)/9;const k=twilight*.72+glow*.12;const r=Math.round(3+k*55),g=Math.round(6+k*75),b=Math.round(12+k*105);x.fillStyle=`rgb(${r},${g},${b})`;x.fillRect(0,0,w,h);}
