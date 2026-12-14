// Phase 9: portable local-first records. No account, tracking or network calls.
const Universe = (()=>{
 const KEY='stargazer.universe.v1', LIMIT=2_000_000;
 const empty=()=>({version:1,favorites:[],observations:[],locations:[],reminders:[],goal:10,alerts:true,quietStart:'22:00',quietEnd:'07:00'});
 const str=(v,max=160)=>typeof v==='string'&&v.length<=max;
 const finite=v=>typeof v==='number'&&Number.isFinite(v);
 const validDate=v=>finite(v)&&v>=0&&v<=8640000000000000;
 const coords=v=>v===null||v&&finite(v.lat)&&finite(v.lon)&&Math.abs(v.lat)<=90&&Math.abs(v.lon)<=180;
 const id=v=>str(v,100)&&v.length>0&&!/[\u0000-\u001f\u007f]/.test(v);
 const clock=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
 const kinds=['Star','Planet','Moon','Constellation','Nakshatra','Star pattern','Rashi sector','Other'];
 function clean(v){
  if(!v||v.version!==1||!['favorites','observations','locations','reminders'].every(k=>Array.isArray(v[k])&&v[k].length<=10000)||!Number.isInteger(v.goal)||v.goal<1||v.goal>10000||typeof v.alerts!=='boolean'||!clock(v.quietStart)||!clock(v.quietEnd))throw Error('Invalid backup format');
  const out={...empty(),goal:v.goal,alerts:v.alerts,quietStart:v.quietStart,quietEnd:v.quietEnd};
  for(const f of v.favorites){if(!id(f))throw Error('Invalid favorite');if(!out.favorites.includes(f))out.favorites.push(f);}
  for(const o of v.observations){if(!o||!id(o.id)||!id(o.target)||!kinds.includes(o.kind)||!validDate(o.time)||!coords(o.location)||!str(o.place)||!str(o.notes,4000)||!(o.photo===null||str(o.photo,400000)&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.photo)))throw Error('Invalid observation');out.observations.push({id:o.id,target:o.target,kind:o.kind,time:o.time,location:o.location?{lat:o.location.lat,lon:o.location.lon}:null,place:o.place,notes:o.notes,photo:o.photo});}
  for(const l of v.locations){if(!l||!id(l.id)||!str(l.name)||!l.name.trim()||!l.location||!coords(l.location))throw Error('Invalid saved location');out.locations.push({id:l.id,name:l.name,location:{lat:l.location.lat,lon:l.location.lon}});}
  for(const r of v.reminders){if(!r||!id(r.id)||!id(r.target)||!['time','visibility'].includes(r.type)||!validDate(r.time)||typeof r.done!=='boolean')throw Error('Invalid reminder');out.reminders.push({id:r.id,target:r.target,type:r.type,time:r.time,done:r.done});}
  for(const k of ['observations','locations','reminders'])if(new Set(out[k].map(x=>x.id)).size!==out[k].length)throw Error('Duplicate record IDs');
  if(JSON.stringify(out).length>LIMIT)throw Error('Backup exceeds local storage limit');return out;
 }
 let data=empty(),warning='';try{const raw=localStorage.getItem(KEY);if(raw)data=clean(JSON.parse(raw));}catch(e){warning='Personal data could not be loaded. Export or recover the previous backup before making changes.';}
 function save(next){const checked=clean(next);try{localStorage.setItem(KEY,JSON.stringify(checked));}catch(e){throw Error('Local storage unavailable or full. Export a backup and free some space. Changes were not saved.');}data=checked;warning='';return data;}
 function mutate(fn){const next=JSON.parse(JSON.stringify(data));fn(next);return save(next);}
 const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 const unique=rows=>new Set(rows.map(o=>o.target)).size;
 const stats=rows=>({total:rows.length,unique:unique(rows),nights:new Set(rows.map(o=>new Date(o.time).toLocaleDateString())).size});
 function badges(rows){const count=k=>unique(rows.filter(o=>o.kind===k));return [['First light',rows.length>=1,'Log your first sighting'],['Planet explorer',count('Planet')>=3,'Observe 3 different planets'],['Star hunter',count('Star')>=10,'Observe 10 different stars'],['Constellation explorer',count('Constellation')>=5,'Observe 5 constellations'],['Nakshatra explorer',count('Nakshatra')>=5,'Observe 5 Nakshatras'],['Moon observer',count('Moon')>=1,'Observe the Moon'],['Dedicated observer',stats(rows).nights>=7,'Observe on 7 different dates']];}
 function quiet(now,start,end){if(start===end)return false;const t=now.toTimeString().slice(0,5);return start<end?t>=start&&t<end:t>=start||t<end;}
 function ics(r){const fmt=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const escape=s=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,'\\$&');return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Stargazer//Observation reminder//EN','BEGIN:VEVENT','UID:'+encodeURIComponent(r.id)+'@stargazer.local','DTSTAMP:'+fmt(Date.now()),'DTSTART:'+fmt(r.time),'DTEND:'+fmt(r.time+15*60000),'SUMMARY:'+escape('Observe '+r.target),'DESCRIPTION:Check Stargazer for current visibility.','BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Stargazing reminder','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');}
 return {KEY,LIMIT,empty,clean,save,mutate,uid,unique,stats,badges,quiet,ics,get data(){return data},get warning(){return warning}};
})();
