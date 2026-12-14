// Phase 7: pure calculations for an educational, local-first exploration suite.
const EX=(()=>{
 const min=Date.UTC(1800,0,1),max=Date.UTC(2050,11,31,23,59),day=86400000,auKm=149597870.7,lyKm=9460730472580.8;
 const clampTime=t=>Math.max(min,Math.min(max,t));
 const planets={Mercury:[4879,87.97,'#a9a39e',[]],Venus:[12104,224.7,'#e1be83',[]],Earth:[12742,365.256,'#69a9e8',['Moon']],Mars:[6779,686.98,'#d3825e',['Phobos','Deimos']],Jupiter:[139820,4332.59,'#d5b18e',['Io','Europa','Ganymede','Callisto']],Saturn:[116460,10759.2,'#e5d1a1',['Titan','Enceladus','Rhea']],Uranus:[50724,30688.5,'#9cd6db',['Titania','Oberon','Miranda']],Neptune:[49244,60182,'#668dec',['Triton']]};
 const stars={Sirius:8.6,Procyon:11.46,Altair:16.73,Vega:25.05,Fomalhaut:25.1,Pollux:33.7,Arcturus:36.7,Capella:42.9,Aldebaran:65.3,Polaris:434,Dubhe:123,Merak:79.7,Phecda:83.2,Megrez:80.5,Alioth:82.6,Mizar:82.9,Alkaid:103.9};
 const places=[['Pune',18.52,73.86],['Delhi',28.61,77.21],['London',51.5074,-.1278],['New York',40.7128,-74.006],['Sydney',-33.8688,151.2093],['Quito',-.1807,-78.4678],['South Pole',-90,0]];
 const t=d=>(+d/86400000+2440587.5-2451545)/36525;
 function solar(date){return [{n:'Sun',v:[0,0,0]},...Object.keys(planets).map(n=>({n,v:helio(n,t(date))}))];}
 function orbit(n,date){const T=t(date),[a,e,I,L,w,O]=EL[n].slice(0,6).map((v,i)=>v+EL[n][i+6]*T);const r=Math.PI/180,co=Math.cos(O*r),so=Math.sin(O*r),ci=Math.cos(I*r),si=Math.sin(I*r),cw=Math.cos((w-O)*r),sw=Math.sin((w-O)*r);return Array.from({length:121},(_,i)=>{const E=i*Math.PI*2/120,X=a*(Math.cos(E)-e),Y=a*Math.sqrt(1-e*e)*Math.sin(E);return [(cw*co-sw*so*ci)*X+(-sw*co-cw*so*ci)*Y,(cw*so+sw*co*ci)*X+(-sw*so+cw*co*ci)*Y,sw*si*X+cw*si*Y];});}
 function stellar(n){const s=S.find(s=>s.n===n&&!s.p),d=stars[n];if(!s||!d)return null;const a=s.ra*Math.PI/180,b=s.dec*Math.PI/180;return [d*Math.cos(b)*Math.cos(a),d*Math.cos(b)*Math.sin(a),d*Math.sin(b)];}
 function rotate(v,yaw,pitch){const [a,b,c]=v,x=a*Math.cos(yaw)-b*Math.sin(yaw),y=a*Math.sin(yaw)+b*Math.cos(yaw);return [x,y*Math.cos(pitch)-c*Math.sin(pitch),y*Math.sin(pitch)+c*Math.cos(pitch)];}
 function light(n,date){if(stars[n])return {years:stars[n],km:stars[n]*lyKm};if(n==='Andromeda Galaxy')return {years:2500000,km:2500000*lyKm};let km;if(n==='Moon')km=384400;else if(n==='Sun')km=Math.hypot(...helio('Earth',t(date)))*auKm;else if(planets[n]&&n!=='Earth'){const earth=helio('Earth',t(date));km=Math.hypot(...helio(n,t(date)).map((a,i)=>a-earth[i]))*auKm;}else return null;return {years:km/lyKm,km};}
 return {min,max,day,auKm,lyKm,clampTime,planets,stars,places,solar,orbit,stellar,rotate,light};
})();
