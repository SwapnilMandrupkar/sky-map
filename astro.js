const PL=Object.keys(EL).filter(n=>n!=='Earth').map(n=>({n,ra:0,dec:0,m:.5,p:true}));S.push(...PL);
function helio(n,T){
  const D=Math.PI/180,[a,e,I,L,w,O]=[0,1,2,3,4,5].map(i=>EL[n][i]+EL[n][i+6]*T);
  const M=((L-w)%360)*D;let E=M;for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const X=a*(Math.cos(E)-e),Y=a*Math.sqrt(1-e*e)*Math.sin(E);
  const cw=Math.cos((w-O)*D),sw=Math.sin((w-O)*D),cO=Math.cos(O*D),sO=Math.sin(O*D),cI=Math.cos(I*D),sI=Math.sin(I*D);
  return [(cw*cO-sw*sO*cI)*X+(-sw*cO-cw*sO*cI)*Y,(cw*sO+sw*cO*cI)*X+(-sw*sO+cw*cO*cI)*Y,sw*sI*X+cw*sI*Y];
}
function planets(){
  const T=(Date.now()/86400000+2440587.5-2451545)/36525,E=helio('Earth',T),o=23.43928*Math.PI/180;
  PL.forEach(p=>{const [x,y,z]=helio(p.n,T).map((v,i)=>v-E[i]),Y=y*Math.cos(o)-z*Math.sin(o),Z=y*Math.sin(o)+z*Math.cos(o);
    p.ra=(Math.atan2(Y,x)*180/Math.PI+360)%360;p.dec=Math.atan2(Z,Math.hypot(x,Y))*180/Math.PI});
}
function vec(s){
  const lat=(+$('lat').value)*R,d=Date.now()/86400000+2440587.5-2451545;
  const H=(280.46061837+360.98564736629*d+(+$('lon').value)-s.ra)*R,D=s.dec*R;
  return [-Math.cos(D)*Math.sin(H),
    Math.sin(D)*Math.cos(lat)-Math.cos(D)*Math.sin(lat)*Math.cos(H),
    Math.sin(D)*Math.sin(lat)+Math.cos(D)*Math.cos(lat)*Math.cos(H)];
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
