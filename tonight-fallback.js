// Use Phase 2 offline lunar/solar approximation for the live map as well.
if(!hasAE){
 const fallbackLuminaries=[{n:'Sun',ra:0,dec:0,m:-26.7,p:true,c:'#ffe066',kind:'our star (approximate)'},{n:'Moon',ra:0,dec:0,m:-10,p:true,c:'#d8d8d0',kind:'Moon (approximate)'}];
 S.push(...fallbackLuminaries); // PL remains the seven-planet array for legacy planetary tests.
 const oldPlanets=planets;planets=function(now=new Date()){oldPlanets(now);const l=basicLuminaries(now);for(const s of fallbackLuminaries){Object.assign(s,eclipticEqJ(s.n==='Sun'?l.sun:l.moon,s.n==='Sun'?0:l.lat,now));if(s.n==='Moon')s.kind='Moon '+Math.round((1-cosD(l.moon-l.sun))*50)+'% lit (approximate)';}};
 NOTE.Sun='Never look at the Sun directly or through unfiltered optics.';NOTE.Moon='Look along the boundary of light and shadow to see lunar terrain.';
}
