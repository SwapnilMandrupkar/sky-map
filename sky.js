// Sun and Moon (Astronomy Engine, MIT) and 88 constellations (d3-celestial, BSD-3, (c) Olaf Frohn)
const CON={};let LINES=null;let constellationState=typeof fetch!=='undefined'?"loading":"fallback";
const hasAE=typeof Astronomy!=='undefined';
if(hasAE){
  const extra=[{n:'Sun',ra:0,dec:0,m:-6,p:true,c:'#ffe066',kind:'our star'},{n:'Moon',ra:0,dec:0,m:-4,p:true,c:'#d8d8d0',kind:'Moon'}];
  S.push(...extra);PL.unshift(...extra);
  NOTE.Sun='Never look at the Sun directly, or through binoculars or a telescope, without a proper solar filter.';
  NOTE.Moon='Craters are sharpest along the line between its day and night sides.';
  const basic=planets;
  planets=function(now=new Date()){
    const obs=new Astronomy.Observer(+$('lat').value||0,+$('lon').value||0,0);
    if(!isFinite(obs.latitude))return basic(now);
    PL.forEach(p=>{const q=Astronomy.Equator(p.n,now,obs,false,true);p.ra=q.ra*15;p.dec=q.dec;try{p.m=Astronomy.Illumination(p.n,now).mag}catch(e){}});
    const lit=Math.round(Astronomy.Illumination('Moon',now).phase_fraction*100),wax=Astronomy.MoonPhase(now)<180;
    PL.find(p=>p.n==='Moon').kind=`Moon ${lit}% lit, ${wax?'waxing':'waning'}`;
  };
}
function drawConstellations(line,w,h){
  x.strokeStyle='#395375';
  if(show.lines)LINES.forEach(path=>{const vs=path.map(([ra,dec])=>vec({ra,dec}));vs.slice(1).forEach((v,i)=>skyLine(vs[i],v,line,w,h))});
  x.fillStyle='#b8c6df';
  if(indian()&&show.con){const v=targetVector('Big Dipper'),p=v&&project(v,w,h);if(p&&(show.below||v[2]>=0))lab(conName('Big Dipper'),...p,'#b8c6df', $('find').value==='Big Dipper'?0:5);}
  Object.entries(CON).forEach(([n,s])=>{const p=project(vec(s),w,h);if(p&&show.con&&(!indian()||show.westernNames)&&(show.below||vec(s)[2]>=0))lab(conName(n),...p,'#b8c6df',$('find').value===n?0:5)});
}
if(typeof fetch!=='undefined'){
  const get=f=>fetch('https://cdn.jsdelivr.net/npm/d3-celestial@0.7.35/data/'+f).then(r=>{if(!r.ok)throw 0;return r.json()});
  Promise.all([get('constellations.lines.json'),get('constellations.json')]).then(([l,c])=>{
    LINES=l.features.flatMap(f=>f.geometry.coordinates);constellationState='loaded';
    c.features.forEach(f=>{const [ra,dec]=f.geometry.coordinates;CON[f.properties.name]={ra,dec}});
    const g=[...$('find').querySelectorAll('optgroup')].find(g=>g.label==='Constellations');
    const selected=$('find').value;g.replaceChildren(...[...new Set([...Object.keys(CON),...C.map(k=>k.n)])].sort().map(n=>new Option(n,n)));$('find').value=selected;relabel();if(typeof updateDataStatus==='function')updateDataStatus();draw();
  }).catch(()=>{constellationState='fallback';if(typeof updateDataStatus==='function')updateDataStatus();});
}
