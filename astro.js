const planetMag={Mercury:0,Venus:-4,Mars:0,Jupiter:-2,Saturn:1,Uranus:5.7,Neptune:7.8};
const PL=Object.keys(EL).filter(n=>n!=='Earth').map(n=>({n,ra:0,dec:0,m:planetMag[n],p:true}));S.push(...PL);
function helio(n,T){
  const D=Math.PI/180,[a,e,I,L,w,O]=[0,1,2,3,4,5].map(i=>EL[n][i]+EL[n][i+6]*T);
  const M=((L-w)%360)*D;let E=M;for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const X=a*(Math.cos(E)-e),Y=a*Math.sqrt(1-e*e)*Math.sin(E);
  const cw=Math.cos((w-O)*D),sw=Math.sin((w-O)*D),cO=Math.cos(O*D),sO=Math.sin(O*D),cI=Math.cos(I*D),sI=Math.sin(I*D);
  return [(cw*cO-sw*sO*cI)*X+(-sw*cO-cw*sO*cI)*Y,(cw*sO+sw*cO*cI)*X+(-sw*sO+cw*cO*cI)*Y,sw*sI*X+cw*sI*Y];
}
function planets(now=new Date()){
  const T=(now.getTime()/86400000+2440587.5-2451545)/36525,E=helio('Earth',T),o=23.43928*Math.PI/180;
  PL.forEach(p=>{const [x,y,z]=helio(p.n,T).map((v,i)=>v-E[i]),Y=y*Math.cos(o)-z*Math.sin(o),Z=y*Math.sin(o)+z*Math.cos(o);
    p.ra=(Math.atan2(Y,x)*180/Math.PI+360)%360;p.dec=Math.atan2(Z,Math.hypot(x,Y))*180/Math.PI});
}
// IAU 1976 precession for the approximate, offline J2000 fallback.
function precessJ2000(ra,dec,T){
  const zeta=(2306.2181*T+.30188*T*T+.017998*T*T*T)*R/3600;
  const z=(2306.2181*T+1.09468*T*T+.018203*T*T*T)*R/3600;
  const theta=(2004.3109*T-.42665*T*T-.041833*T*T*T)*R/3600;
  const a=ra*R,d=dec*R,A=Math.cos(d)*Math.sin(a+zeta),B=Math.cos(theta)*Math.cos(d)*Math.cos(a+zeta)-Math.sin(theta)*Math.sin(d),C=Math.sin(theta)*Math.cos(d)*Math.cos(a+zeta)+Math.cos(theta)*Math.sin(d);
  return [(Math.atan2(A,B)+z)/R,Math.asin(Math.max(-1,Math.min(1,C)))/R];
}
function meanHorizontal(ra,dec,lat,lon,ms){
  const d=ms/86400000+2440587.5-2451545,T=d/36525;
  const [a,de]=precessJ2000(ra,dec,T),L=lat*R,D=de*R;
  const H=((280.46061837+360.98564736629*d+.000387933*T*T-T*T*T/38710000+lon-a)%360)*R;
  return [-Math.cos(D)*Math.sin(H),Math.sin(D)*Math.cos(L)-Math.cos(D)*Math.sin(L)*Math.cos(H),Math.sin(D)*Math.sin(L)+Math.cos(D)*Math.cos(L)*Math.cos(H)];
}
let frameKey='',frameTime=0,frameLat=0,frameLon=0,frameRotation=null,frameVectors=new WeakMap();
function prepareSky(now=new Date()){
  const lat=+$('lat').value,lon=+$('lon').value,key=[Math.floor(now.getTime()/1000),lat,lon].join('|');
  if(key===frameKey)return;
  frameKey=key;frameTime=now.getTime();frameLat=lat;frameLon=lon;frameVectors=new WeakMap();frameRotation=null;
  planets(now);
  if(typeof Astronomy!=='undefined'){
    try{const time=Astronomy.MakeTime(now),obs=new Astronomy.Observer(lat,lon,0),m=Astronomy.Rotation_EQJ_HOR(time,obs);
      frameRotation=[[1,0,0],[0,1,0],[0,0,1]].map(a=>{const v=Astronomy.RotateVector(m,new Astronomy.Vector(...a,time));return [-v.y,v.x,v.z]});
    }catch(e){console.warn('Rotation unavailable; using mean precession',e)}
  }
}
function vec(s){
  if(!frameKey)prepareSky();
  if(frameVectors.has(s))return frameVectors.get(s);
  let v;
  if(frameRotation){const a=s.ra*R,d=s.dec*R,q=[Math.cos(d)*Math.cos(a),Math.cos(d)*Math.sin(a),Math.sin(d)];v=[0,1,2].map(i=>q.reduce((sum,k,j)=>sum+k*frameRotation[j][i],0));}
  else v=meanHorizontal(s.ra,s.dec,frameLat,frameLon,frameTime);
  frameVectors.set(s,v);return v;
}
function basis(a=az*R,e=alt*R,r=roll){
  const right=[Math.cos(a),-Math.sin(a),0],up=[-Math.sin(a)*Math.sin(e),-Math.cos(a)*Math.sin(e),Math.cos(e)],forward=[Math.sin(a)*Math.cos(e),Math.cos(a)*Math.cos(e),Math.sin(e)];
  return {right:right.map((q,i)=>q*Math.cos(r)+up[i]*Math.sin(r)),up:up.map((q,i)=>q*Math.cos(r)-right[i]*Math.sin(r)),forward};
}
function project(v,w,h){
  const b=basis(),dot=u=>v.reduce((s,q,i)=>s+q*u[i],0),z=dot(b.forward);
  if(z<-0.2)return null;
  const k=2/(1+z)*Math.min(w,h)/2/(2*Math.tan(fov*R/4));
  return [w/2+k*dot(b.right),h/2-k*dot(b.up)];
}
