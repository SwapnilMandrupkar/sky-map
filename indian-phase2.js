// Distinct, stable targets for traditional star groups and sidereal sectors.
const RASHIS=[['Mesha','मेष','Aries'],['Vrishabha','वृषभ','Taurus'],['Mithuna','मिथुन','Gemini'],['Karka','कर्क','Cancer'],['Simha','सिंह','Leo'],['Kanya','कन्या','Virgo'],['Tula','तूळ','Libra'],['Vrishchika','वृश्चिक','Scorpius'],['Dhanu','धनु','Sagittarius'],['Makara','मकर','Capricornus'],['Kumbha','कुंभ','Aquarius'],['Meena','मीन','Pisces']].map(([name,dev,western],i)=>({id:'rashi-'+(i+1),name,dev,western,sector:i,desc:'30° sidereal ecliptic sector, not the IAU constellation.'}));
const EXTRA_PATTERNS=[{id:'ind-abhijit',name:'Abhijit',dev:'अभिजित',ref:'Vega',members:['Vega'],desc:'Optional traditional reference; not included in the 27 equal sectors.'},{id:'ind-arundhati',name:'Arundhati and Vasishtha',dev:'अरुंधती व वसिष्ठ',ref:'Mizar',members:['Mizar','Alcor'],desc:'Mizar and Alcor, a visual double.'},{id:'ind-mriga',name:'Mriga',dev:'मृग',ref:'Alnilam',members:['Betelgeuse','Bellatrix','Mintaka','Alnilam','Alnitak','Rigel','Saiph'],desc:'Traditional deer association; representative Orion stars.'}];
const INDIAN_GROUPS=[...NAKSHATRAS,...EXTRA_PATTERNS],INDIAN_OBJECTS=[...INDIAN_GROUPS,...RASHIS];
const indObject=id=>INDIAN_OBJECTS.find(o=>o.id===id);
for(const [n,[ra,dec,m]] of Object.entries(INDIAN_STAR_COORDS)){const old=S.find(s=>s.n===n);if(old)Object.assign(old,{ra,dec,m});else S.push({n,ra,dec,m});}
// Keep aliases for traditional reference stars separate from the group targets.
const REF_LABELS={};for(const o of NAKSHATRAS)REF_LABELS[o.ref]=o;
// Remove old reference aliases (some use a different convention); preserve ordinary star names.
for(const n of Object.keys(IN))if(!['Vega','Polaris','Canopus','Sirius','Capella','Mizar','Alcor'].includes(n))delete IN[n];
for(const o of NAKSHATRAS)IN[o.ref]=o.name+' '+o.dev;
Object.assign(show,{indNames:true,nakPatterns:false,nakSectors:false,westernNames:false,abhijit:false});
let indianLanguage='both';try{indianLanguage=localStorage.getItem('indianLanguage')||'both'}catch(e){}
function formatIndian(value,western=''){if(!value)return western;const p=value.match(/^(.*?)([\u0900-\u097F].*)$/u),latin=p?p[1].trim():value,dev=p?p[2]:value;return indianLanguage==='latin'?latin:indianLanguage==='dev'?dev:indianLanguage==='dual'?latin+(western&&western!==latin?' / '+western:''):value;}
function groupName(o){return formatIndian(o.name+' '+o.dev,o.western||o.ref||'')}
function groupAliases(o){return [o.name,o.dev,o.id,o.western||'',o.ref||'',...(o.members||[])].join(' ')}
function sectorVector(index,width){const now=new Date(frameTime||Date.now());return vec(eclipticEqJ(ayanamsa(now)+(index+.5)*width,0,now))}
function indianTarget(n){const o=indObject(n);if(!o)return null;if(o.sector!==undefined)return sectorVector(o.sector,30);const ref=S.find(s=>s.n===o.ref);return ref?vec(ref):null;}
function addIndianOptions(){for(const [title,items] of [['Nakshatras',NAKSHATRAS],['Rashis (sidereal sectors)',RASHIS],['Indian star patterns',EXTRA_PATTERNS]]){const g=document.createElement('optgroup');g.label=title;for(const o of items)g.append(new Option(groupName(o),o.id));$('find').append(g)}}
let sectorCache={key:'',nak:[],rashi:[],currentNak:-1};
function sectorSamples(width){const count=Math.round(360/width),now=new Date(frameTime||Date.now()),a=ayanamsa(now);return Array.from({length:count},(_,i)=>{const p=[];for(let j=0;j<=8;j++)p.push(vec(eclipticEqJ(a+i*width+j*width/8,0,now)));return{p,mid:p[4],edges:[-7,7].map(b=>vec(eclipticEqJ(a+i*width,b,now)))}})}
function drawIndianLayers(by,line,w,h,t){
 if(!indian()&&!indObject(t))return;
 for(const o of INDIAN_GROUPS){const chosen=t===o.id;if(!chosen&&(!indian()||!show.nakPatterns||o.id==='ind-abhijit'&&!show.abhijit))continue;
  if(!chosen&&o.id.startsWith('ind-'))continue;const vs=o.members.map(n=>by[n]?.v).filter(Boolean);x.strokeStyle=chosen?'#a6e7cc':'#786c58';x.lineWidth=chosen?1.8:.75;const close=['nak-2','nak-13','nak-16','nak-23'].includes(o.id);for(let i=1;i<vs.length;i++)skyLine(vs[i-1],vs[i],line,w,h);if(close&&vs.length>2)skyLine(vs[vs.length-1],vs[0],line,w,h);
  if(chosen){for(const v of vs){const p=project(v,w,h);if(p&&(show.below||v[2]>=0)){x.beginPath();x.arc(...p,6,0,2*Math.PI);x.stroke()}}const v=indianTarget(o.id),p=v&&project(v,w,h);if(p&&(show.below||v[2]>=0))lab(groupName(o),p[0],p[1]-20,'#a6e7cc',0)}
 }
 x.lineWidth=1;
 if(sectorCache.key!==frameKey){sectorCache={key:frameKey,nak:[],rashi:[],currentNak:panchangAt(new Date(frameTime)).index.nak};}
 for(const [k,width,objs,enabled] of [['nak',360/27,NAKSHATRAS,show.nakSectors],['rashi',30,RASHIS,show.rashi]]){
  if(!(indian()&&enabled)&&!objs.some(o=>o.id===t))continue;
  if(!sectorCache[k].length)sectorCache[k]=sectorSamples(width);
  sectorCache[k].forEach((seg,i)=>{const o=objs[i],chosen=t===o.id,current=k==='nak'&&i===sectorCache.currentNak;if(!chosen&&!(indian()&&enabled))return;x.strokeStyle=chosen||current?'#a6e7cc':k==='nak'?'#a17b56':'#6e789b';x.lineWidth=chosen||current?2:.8;for(let j=1;j<seg.p.length;j++)skyLine(seg.p[j-1],seg.p[j],line,w,h);skyLine(...seg.edges,line,w,h);const p=project(seg.mid,w,h);if(p&&(show.below||seg.mid[2]>=0))lab(groupName(o),p[0],p[1]+(k==='nak'?13:-8),chosen?'#a6e7cc':k==='nak'?'#e6b985':'#a9b4e0',chosen?0:6);});
 }
 x.lineWidth=1;
}
