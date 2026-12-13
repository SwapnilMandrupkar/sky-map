// Smoke test: loads every script with a fake page.
const fs=require('fs'),vm=require('vm');
const el=()=>new Proxy({value:'18.6',dataset:{},clientWidth:400,clientHeight:700,append(){},replaceChildren(){},classList:{toggle(){}},getContext:()=>new Proxy({},{get:(o,k)=>k in o?o[k]:()=>{}})},{});
const m={find:Object.assign(el(),{value:''})};
const g={console,Option:function(){},devicePixelRatio:1,addEventListener(){},setInterval(){},navigator:{},
  document:{getElementById:i=>m[i]||(m[i]=el()),createElement:el,body:el()}};
vm.createContext(g);
for(const n of ['data','state','astro','sky','indian','indian-data','panchang','indian-phase2','catalog','guidance','render','sensors','tonight-fallback','app','ui','indian-ui','tonight'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),g,{filename:n});
vm.runInContext("S.forEach(story);$('find').value='Jupiter';draw();$('culture').value='in';draw();if(PL.some(p=>!isFinite(p.ra+p.dec)))throw Error('planet maths')",g);
vm.runInContext("$('find').value='';search();show.dim=true;sel=S[0];draw()",g);
console.log('Smoke test passed');
// Pure direction tests: north-facing horizontal phone, including overshoot and antipode.
vm.runInContext(`
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
az=0;alt=0;roll=0;
assert(guidance([1,0,0]).dir==='right','right');
assert(guidance([-1,0,0]).dir==='left','left');
assert(guidance([0,0,1]).dir==='up','up');
assert(guidance([0,0,-1]).below,'below');
assert(guidance([0,1,0]).aligned,'aligned');
assert(guidance([0,-1,0]).behind,'behind');
assert(guidance([1,1,1].map(v=>v/Math.sqrt(3))).dir==='right and up','diagonal');
az=359;assert(guidance([Math.sin(R),Math.cos(R),0]).sep<2.01,'north wrap');
az=0;roll=Math.PI/2;assert(guidance([0,0,1]).dir==='right','roll');roll=0;
let s0=orientationSample({alpha:0,beta:90,gamma:0,absolute:true});
assert(Math.abs(s0.az)<.001&&Math.abs(s0.alt)<.001,'north sensor');
let s1=orientationSample({alpha:270,beta:90,gamma:0,absolute:true});
assert(Math.abs(s1.az-90)<.001,'east sensor');
assert(!orientationSample({alpha:0,beta:90,gamma:0,absolute:false}),'reject relative heading');
assert(!orientationSample({alpha:null,beta:90,gamma:0,absolute:true}),'reject null heading');
$('culture').value='in';assert(displayName('Jupiter')==='Guru गुरु','Indian planet name');
assert(aliases('Jupiter').includes('Brihaspati'),'search alias');
assert(C.some(k=>k.n==='Big Dipper')&&C.some(k=>k.n==='Ursa Major'),'distinct asterism');
assert(targetVector('Big Dipper').every(Number.isFinite),'asterism vector');
assert(targetVector('unknown')===null,'unknown target');
`,g);
console.log('Guidance, orientation and naming tests passed');
vm.runInContext(`
// Catalogue format / deduplication with synthetic records, not a live CDN test.
const initial=S.length;
const feature=(id,ra,dec,mag)=>({id,properties:{mag,bv:.3},geometry:{coordinates:[ra,dec]}});
const rows=addCatalogue([feature('10000001',-42,12,5.1),feature('10000002',45,91,4),feature('10000003',S[0].ra,S[0].dec,S[0].m)],{'10000001':{name:'Fixture star'}});
assert(rows.length===1&&S.length===initial+1,'catalogue data validation and duplicate rejection');
assert(rows[0].ra===318&&aliases('Fixture star').includes('HIP 10000001'),'catalogue coordinate and HIP alias');
assert(meanHorizontal(0,0,0,0,Date.UTC(2000,0,1,12)).every(Number.isFinite),'horizontal transform');
const orig=meanHorizontal(0,0,0,0,Date.UTC(2000,0,1,12));assert(Math.abs(Math.hypot(...orig)-1)<1e-10,'unit vector');
const [pr,pd]=precessJ2000(0,0,0);assert(pr===0&&pd===0,'precession identity at J2000');
`,g);
// Regression vectors from Swiss Ephemeris (Moshier, topocentric equatorial, geometric horizon).
const refs=JSON.parse(fs.readFileSync('REFERENCE_RESULTS.json','utf8'));
g.refs=refs;
vm.runInContext(`for(const ref of refs){$('lat').value=ref.lat;$('lon').value=ref.lon;prepareSky(new Date(ref.date));const v=vec(PL.find(p=>p.n===ref.name)),a=ref.reference_az*R,e=ref.reference_alt*R,q=[Math.sin(a)*Math.cos(e),Math.cos(a)*Math.cos(e),Math.sin(e)];const err=Math.acos(Math.max(-1,Math.min(1,v.reduce((sum,x,i)=>sum+x*q[i],0))))/R;assert(err<.15,'reference '+ref.name+' '+ref.date+' '+err);}`,g);
console.log('Catalogue fixture and 21 independent reference regression cases passed');
// Phase 2: unique object IDs, validated coordinates, calendar regression.
g.panRefs=JSON.parse(fs.readFileSync('PANCHANG_REFERENCE.json','utf8'));
vm.runInContext(`
assert(NAKSHATRAS.length===27&&RASHIS.length===12,'counts');assert(new Set(INDIAN_OBJECTS.map(o=>o.id)).size===42,'unique ids');
for(const o of INDIAN_GROUPS){assert(o.members.includes(o.ref),'reference membership '+o.id);assert(o.members.every(n=>S.some(s=>s.n===n)),'catalogue membership '+o.id);assert(targetVector(o.id).every(Number.isFinite),'target '+o.id)}
for(const o of RASHIS)assert(Math.abs(Math.hypot(...targetVector(o.id))-1)<1e-9,'rashi unit vector');
indianLanguage='dev';assert(displayName('Jupiter')==='गुरु','dev label');indianLanguage='dual';assert(displayName('Jupiter')==='Guru / Jupiter','dual label');indianLanguage='both';
assert(karanaName(0)==='Kimstughna'&&karanaName(57)==='Shakuni'&&karanaName(59)==='Naga','karana names');
let maxMoon=0,maxSun=0,maxAyan=0,match=0;const dif=(a,b)=>Math.abs(mod360(a-b+180)-180);
for(const r of panRefs){const d=new Date(r.date),p=panchangAt(d);maxMoon=Math.max(maxMoon,dif(p.moon,r.moon));maxSun=Math.max(maxSun,dif(p.sun,r.sun));maxAyan=Math.max(maxAyan,dif(p.a,r.ayanamsa));if(p.index.nak===Math.floor(mod360(r.moon-r.ayanamsa)/(360/27)))match++;}
console.log('Offline ephemeris vs Swiss Ephemeris:',panRefs.length,'cases, max Moon',maxMoon.toFixed(4),'Sun',maxSun.toFixed(4),'ayanamsa',maxAyan.toFixed(4),'Nakshatra matches',match);
assert(maxMoon<.4&&maxSun<.06&&maxAyan<.02,'offline reference accuracy');
const dt=new Date('2026-12-14T12:00:00Z');for(const k of Object.keys(PAN_WIDTH)){const t=transition(dt,k);assert(t>dt,'future transition '+k);assert(panchangAt(new Date(+t-60000)).index[k]!==panchangAt(new Date(+t+60000)).index[k],'boundary '+k);}
assert(lunarMonth(dt)!=='Unavailable','lunar month');
`,g);
console.log('Phase 2 tests passed');
g.riseRefs=JSON.parse(fs.readFileSync('RISESET_REFERENCE.json','utf8'));
vm.runInContext(`let maxRise=0;for(const r of riseRefs){const actual=riseSet(r.body,new Date(r.date),r.lat,r.lon,r.dir);assert(actual,'rise set available');maxRise=Math.max(maxRise,Math.abs(+actual-r.ms)/60000)}console.log('Approximate rise/set vs Swiss Ephemeris:',riseRefs.length,'cases, max difference',maxRise.toFixed(2),'minutes');assert(maxRise<8,'rise/set accuracy fixture');`,g);

vm.runInContext(`
const t0=Date.UTC(2026,11,14,12),lat0=18.63,lon0=73.8;
const nights0=tonNights(t0,lat0,lon0);assert(nights0.length===7,'seven nights');assert(nights0.every(n=>n.every(c=>c.sunAlt<=-6)),'night filter');
const moon0=tonPosition('Moon',new Date(t0),lat0,lon0);assert(moon0&&Number.isFinite(moon0.alt),'offline Moon');assert(S.some(s=>s.n==='Moon')&&S.some(s=>s.n==='Sun'),'offline map luminaries');
const ctx0={ms:t0,sunAlt:-25,moonAlt:-10,moonLit:30};const clear0={cloud_cover:0,visibility:25000,precipitation_probability:0};assert(tonScore(ctx0,null,0)===null,'no invented score');assert(tonScore(ctx0,{cloud_cover:null},0)===null,'missing clouds');assert(tonScore(ctx0,clear0,0)===100,'clear dark score');assert(tonScore(ctx0,{...clear0,cloud_cover:100},0)===0,'overcast score');assert(tonScore({...ctx0,sunAlt:10},clear0,0)===null,'day no score');assert(tonScore({...ctx0,moonAlt:80,moonLit:100},clear0,0)<100,'moon penalty');assert(tonScore(ctx0,clear0,9)<100,'manual Bortle penalty');
const weather0=tonWeatherRows({hourly:{time:[t0/1000,t0/1000+3600],cloud_cover:[0,null]}});assert(weather0[0].ms===t0&&weather0[0].cloud_cover===0&&weather0[1].cloud_cover===null,'weather UTC null vs zero');assert(tonWeatherAt(weather0,t0+3*TON_HOUR)===null,'no distant forecast');
const candidates0=tonCandidates();assert(candidates0.includes('Moon')&&!candidates0.includes('Sun'),'safe candidates');const rec0=tonRecommend(candidates0,nights0[0],lat0,lon0,null,0,'naked');assert(rec0.length>0&&rec0.length<=10&&rec0.every(r=>r.p.alt>=5&&r.quality===null&&r.n!=='Neptune'),'naked-eye list');assert(rec0.every(r=>r.ms>=t0),'future timing');
const p0=tonPosition('Jupiter',new Date(t0),lat0,lon0);assert(Number.isFinite(p0.alt+p0.az+p0.distance),'planet position');assert(tonCrossings(t0,lat0,lon0,-18).length>=2,'twilight crossings');
`,g);console.log('Phase 3 planning, offline Sun/Moon, forecast parsing, score, filtering and twilight tests passed');
