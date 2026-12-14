// Optional magnitude-6 catalogue, d3-celestial / Olaf Frohn, BSD-3-Clause.
// Existing named objects retain their IDs and take precedence over duplicate entries.
const catalogueBase='https://cdn.jsdelivr.net/npm/d3-celestial@0.7.35/data/';
const hipAliases=new Map();
let catalogueState='basic',catalogueBusy=false,catalogueCount=0;
function updateDataStatus(){
  $('dataStatus').textContent=`${hasAE?'Astronomy Engine':'Approximate offline ephemeris (including Sun/Moon)'} · ${S.filter(s=>!s.p).length} stars · ${constellationState==='loaded'?Object.keys(CON).length+' constellation labels':'built-in constellation set'} · ${catalogueState==='loading'?'Loading expanded catalogue…':catalogueState==='expanded'?'Expanded star catalogue ready':'Basic catalogue; full data unavailable until loaded'}.`;
}
function addCatalogue(features,names={}){
  const existing=S.filter(s=>!s.p),ids=new Set(S.map(s=>s.n)),out=[];
  for(const f of features){
    const [ra,dec]=f.geometry?.coordinates||[],m=Number(f.properties?.mag),id=String(f.id??'');
    if(!id||!Number.isFinite(ra)||!Number.isFinite(dec)||Math.abs(dec)>90||!Number.isFinite(m)||f.properties?.mag==null||m>6.1)continue;
    const name=String(names[id]?.name||names[id]?.desig||'').trim(),hip='HIP '+id;
    if(ids.has(hip)||existing.some(s=>Math.hypot((((s.ra-ra+180)%360+360)%360-180)*Math.cos(dec*R),s.dec-dec)<.035||name&&s.n.toLowerCase()===String(name).toLowerCase()))continue;
    const n=name&&!ids.has(name)?name:hip;ids.add(n);ids.add(hip);hipAliases.set(n,hip);
    const bv=Number(f.properties?.bv),c=Number.isFinite(bv)?bv<0?'#c4d8ff':bv>1.25?'#ffd1a2':bv>.65?'#fff1d4':'#f3f5ff':'#fff';
    out.push({n,ra:(ra+360)%360,dec,m,c,hip,unnamed:!name,extra:true,properName:!!String(names[id]?.name||'').trim()});
  }
  S.push(...out);catalogueCount+=out.length;return out;
}
async function loadCatalogue(){
  if(catalogueBusy||catalogueState==='expanded'||typeof fetch==='undefined')return;
  catalogueBusy=true;catalogueState='loading';updateDataStatus();
  const get=async n=>{const r=await fetch(catalogueBase+n);if(!r.ok)throw Error(n);return r.json()};
  try{const [stars,names]=await Promise.all([get('stars.6.json'),get('starnames.json').catch(()=>({}))]);if(!Array.isArray(stars.features)||!stars.features.length)throw Error('Invalid catalogue');
    const added=addCatalogue(stars.features,names),g=[...$('find').querySelectorAll('optgroup')].find(g=>g.label==='Stars');
    if(g)for(const s of added)g.append(new Option(s.n,s.n));relabel();catalogueState='expanded';draw();if(!$('findBox').hidden)search();
  }catch(e){catalogueState='basic';}finally{catalogueBusy=false;updateDataStatus();}
}
