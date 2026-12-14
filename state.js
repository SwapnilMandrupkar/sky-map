const c=document.getElementById('c'),x=c.getContext('2d'),$=i=>document.getElementById(i),R=Math.PI/180;
let az=110,alt=40,fov=90,pts=[],sel=null,roll=0;


const show={lines:true,con:true,nak:false,rashi:false,planets:true,below:false,dim:false};
let labels=[];
const lab=(t,px,py,col,pr)=>labels.push({t,px,py,col,pr});

let skyPreset="simple", skyDensity="simple";

let simulatedSkyTime=null;
