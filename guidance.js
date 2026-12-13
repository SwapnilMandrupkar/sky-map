// Guidance is based on the camera's forward vector, not the map's pixel positions.
function targetVector(n){
  if(indObject(n))return indianTarget(n);
  const k=(n==='Big Dipper'||!CON[n])&&C.find(k=>k.n===n);
  const entries=k?[...new Set(k.l.flat())].map(m=>S.find(s=>s.n===m)):[CON[n]||S.find(s=>s.n===n)];
  if(!entries.length||entries.some(s=>!s))return null;
  const v=[0,0,0];entries.forEach(s=>vec(s).forEach((q,i)=>v[i]+=q));
  const len=Math.hypot(...v);return len>1e-9&&Number.isFinite(len)?v.map(q=>q/len):null;
}
function guidance(v,b=basis(),tolerance=3){
  const dot=u=>v.reduce((s,q,i)=>s+q*u[i],0),X=dot(b.right),Y=dot(b.up),Z=dot(b.forward);
  const sep=Math.atan2(Math.hypot(X,Y),Z)/R;
  const behind=Z<0&&Math.hypot(X,Y)<.015;
  const angle=behind?0:Math.atan2(-Y,X);
  const dirs=['right','right and down','down','left and down','left','left and up','up','right and up'];
  const dir=dirs[(Math.round(angle/(Math.PI/4))+8)%8];
  return {sep,angle,dir,behind,below:v[2]<0,aligned:sep<=tolerance};
}
function stopFind(){ $('find').value='';sel=null;$('guideStatus').hidden=true;if(typeof pointRefresh==='function')pointRefresh();draw(); }
