// Geocentric ecliptic calculations. Approximate Lahiri convention, not an official calendar.
const mod360=a=>((a%360)+360)%360;
const dayMs=86400000;
const sinD=a=>Math.sin(a*R),cosD=a=>Math.cos(a*R);
function ayanamsa(date){return 23.8530556+50.29/3600*((date.getTime()-Date.UTC(2000,0,1,12))/(365.2422*dayMs))}
// Low-precision solar and lunar elements, with main lunar perturbations (Paul Schlyter).
// Used only for educational calendar estimates when the preferred library is unavailable.
function basicLuminaries(date){
 const d=date.getTime()/dayMs+2440587.5-2451543.5;
 const ms=mod360(356.0470+.9856002585*d),ws=282.9404+.0000470935*d,es=.016709-1.151e-9*d;
 const solve=(m,e)=>{let E=m*R;for(let i=0;i<6;i++)E-=(E-e*Math.sin(E)-m*R)/(1-e*Math.cos(E));return Math.atan2(Math.sqrt(1-e*e)*Math.sin(E),Math.cos(E)-e)/R};
 const sun=mod360(solve(ms,es)+ws),N=mod360(125.1228-.0529538083*d),w=mod360(318.0634+.1643573223*d),m=mod360(115.3654+13.0649929509*d),i=5.1454;
 const u=solve(m,.0549)+w,X=cosD(N)*cosD(u)-sinD(N)*sinD(u)*cosD(i),Y=sinD(N)*cosD(u)+cosD(N)*sinD(u)*cosD(i),Z=sinD(u)*sinD(i);
 const D=mod360(N+w+m-ms-ws),F=mod360(w+m);
 const moon=mod360(Math.atan2(Y,X)/R-1.274*sinD(m-2*D)+.658*sinD(2*D)-.186*sinD(ms)-.059*sinD(2*m-2*D)-.057*sinD(m-2*D+ms)+.053*sinD(m+2*D)+.046*sinD(2*D-ms)+.041*sinD(m-ms)-.035*sinD(D)-.031*sinD(m+ms)-.015*sinD(2*F-2*D)+.011*sinD(m-4*D));
 const lat=Math.atan2(Z,Math.hypot(X,Y))/R-.173*sinD(F-2*D)-.055*sinD(m-F-2*D)-.046*sinD(m+F-2*D)+.033*sinD(F+2*D)+.017*sinD(2*m+F);
 return {sun,moon,lat,approx:true};
}
function luminaries(date){if(typeof Astronomy!=='undefined'){try{const s=Astronomy.SunPosition(date),m=Astronomy.EclipticGeoMoon(date);if(Number.isFinite(s.elon)&&Number.isFinite(m.lon))return{sun:mod360(s.elon),moon:mod360(m.lon),lat:m.lat,approx:false}}catch(e){}}return basicLuminaries(date)}
const TITHI=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
const YOGA=['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shula','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyana','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'];
const KARANA=['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'];
const MONTHS=['Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashwin','Kartika','Margashirsha','Pausha','Magha','Phalguna'];
function karanaName(i){return i===0?'Kimstughna':i>=57?['Shakuni','Chatushpada','Naga'][i-57]:KARANA[(i-1)%7]}
function panchangAngles(date){const p=luminaries(date),a=ayanamsa(date),moon=mod360(p.moon-a),sun=mod360(p.sun-a),phase=mod360(p.moon-p.sun);return{...p,a,phase,sidMoon:moon,sidSun:sun,angles:{tithi:phase,karana:phase,nak:moon,rashi:moon,yoga:mod360(moon+sun)}}}
const PAN_WIDTH={tithi:12,karana:6,nak:360/27,rashi:30,yoga:360/27};
function panchangAt(date){const a=panchangAngles(date),index={};for(const k in PAN_WIDTH)index[k]=Math.min(Math.round(360/PAN_WIDTH[k])-1,Math.floor(a.angles[k]/PAN_WIDTH[k]));return{...a,index,lit:(1-cosD(a.phase))*50}}
function transition(date,key,dir=1){const start=date.getTime(),idx=panchangAt(date).index[key];let prev=start;for(let n=1;n<=160;n++){const next=start+dir*n*3600000;if(panchangAt(new Date(next)).index[key]!==idx){let same=prev,other=next;while(Math.abs(other-same)>30000){const mid=(same+other)/2;if(panchangAt(new Date(mid)).index[key]===idx)same=mid;else other=mid}return new Date((same+other)/2)}prev=next}return null;}
function newMoonNear(date,dir){const t=date.getTime();let prev=t;for(let n=1;n<=33*4;n++){const next=t+dir*n*6*3600000;const a=panchangAt(new Date(prev)).phase,b=panchangAt(new Date(next)).phase;if(dir>0?b<a-180:b>a+180){let lo=Math.min(prev,next),hi=Math.max(prev,next);while(hi-lo>60000){const mid=(lo+hi)/2;if(panchangAt(new Date(mid)).phase>180)lo=mid;else hi=mid}return new Date((lo+hi)/2)}prev=next}return null;}
function lunarMonth(date,convention='amanta'){const a=panchangAt(date),prev=newMoonNear(date,-1),next=newMoonNear(date,1);if(!prev||!next)return 'Unavailable';let first=prev,last=next;if(convention==='purnimanta'&&a.phase>=180){first=next;last=newMoonNear(new Date(next.getTime()+3600000),1)}if(!last)return 'Unavailable';const s0=Math.floor(panchangAt(first).sidSun/30),s1=Math.floor(panchangAt(last).sidSun/30);return (s0===s1?'Adhika (estimated) ':'')+MONTHS[s1];}
// Approximate rise/set fallback: standard geometric thresholds, flat sea-level horizon.
function riseSet(body,date,lat,lon,dir){
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null;
 if(typeof Astronomy!=='undefined'){try{const r=Astronomy.SearchRiseSet(body,new Astronomy.Observer(lat,lon,0),dir,date,2);return r?.date||null}catch(e){}}
 const threshold=body==='Sun'?-.833:.125;
 const value=ms=>{const dt=new Date(ms),p=basicLuminaries(dt),s=eclipticEqJ(body==='Sun'?p.sun:p.moon,body==='Sun'?0:p.lat,dt);return meanHorizontal(s.ra,s.dec,lat,lon,ms)[2]-sinD(threshold)};
 let t=+date,v=value(t);for(let j=1;j<=192;j++){const next=+date+j*900000,q=value(next);if(dir>0?v<0&&q>=0:v>=0&&q<0){let a=t,b=next;while(b-a>60000){const mid=(a+b)/2;if((value(mid)>=0)===(v>=0))a=mid;else b=mid}return new Date((a+b)/2)}t=next;v=q}return null;
}
// Ecliptic of date -> approximate J2000 equatorial coordinates for sector drawing.
function eclipticEqJ(lon,lat,date){const T=(date.getTime()/dayMs+2440587.5-2451545)/36525,ob=23.439291-.0130042*T,a=lon*R,b=lat*R,e=ob*R;
 const q=[Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a)*Math.cos(e)-Math.sin(b)*Math.sin(e),Math.cos(b)*Math.sin(a)*Math.sin(e)+Math.sin(b)*Math.cos(e)];
 const basis0=[[0,0],[90,0],[0,90]].map(([r,d])=>{const [u,v]=precessJ2000(r,d,T);return[cosD(v)*cosD(u),cosD(v)*sinD(u),sinD(v)]});
 const z=basis0.map(v=>v.reduce((s,k,i)=>s+k*q[i],0));return{ra:mod360(Math.atan2(z[1],z[0])/R),dec:Math.asin(Math.max(-1,Math.min(1,z[2])))/R};}
