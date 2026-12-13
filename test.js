// Smoke test: loads every script with a fake page.
const fs=require('fs'),vm=require('vm');
const el=()=>new Proxy({value:'18.6',clientWidth:400,clientHeight:700,append(){},replaceChildren(){},classList:{toggle(){}},getContext:()=>new Proxy({},{get:(o,k)=>k in o?o[k]:()=>{}})},{});
const m={find:Object.assign(el(),{value:''})};
const g={console,Option:function(){},devicePixelRatio:1,addEventListener(){},setInterval(){},navigator:{},
  document:{getElementById:i=>m[i]||(m[i]=el()),createElement:el,body:el()}};
vm.createContext(g);
for(const n of ['data','state','astro','sky','indian','guidance','render','sensors','app','ui'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),g,{filename:n});
vm.runInContext("S.forEach(story);$('find').value='Jupiter';draw();$('culture').value='in';draw();if(PL.some(p=>!isFinite(p.ra+p.dec)))throw Error('planet maths')",g);
vm.runInContext("$('find').value='';search();show.dim=true;sel=S[0];draw()",g);
console.log('Smoke test passed');
// Pure direction tests: north-facing horizontal phone, including overshoot and antipode.
vm.runInContext(`
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
az=0;alt=0;roll=0;
assert(guidance([1,0,0]).dir==='right','right');
assert(guidance([-1,0,0]).dir==='left','left');
assert(guidance([0,0,1]).dir==='up','up');
assert(guidance([0,0,-1]).below,'below');
assert(guidance([0,1,0]).aligned,'aligned');
assert(guidance([0,-1,0]).behind,'behind');
assert(guidance([1,1,1].map(v=>v/Math.sqrt(3))).dir==='right and up','diagonal');
az=359;assert(guidance([Math.sin(R),Math.cos(R),0]).sep<2.01,'north wrap');
az=0;roll=Math.PI/2;assert(guidance([0,0,1]).dir==='right','roll');roll=0;
let s0=orientationSample({alpha:0,beta:90,gamma:0,absolute:true});
assert(Math.abs(s0.az)<.001&&Math.abs(s0.alt)<.001,'north sensor');
let s1=orientationSample({alpha:270,beta:90,gamma:0,absolute:true});
assert(Math.abs(s1.az-90)<.001,'east sensor');
assert(!orientationSample({alpha:0,beta:90,gamma:0,absolute:false}),'reject relative heading');
assert(!orientationSample({alpha:null,beta:90,gamma:0,absolute:true}),'reject null heading');
$('culture').value='in';assert(displayName('Jupiter')==='Guru गुरु','Indian planet name');
assert(aliases('Jupiter').includes('Brihaspati'),'search alias');
assert(C.some(k=>k.n==='Big Dipper')&&C.some(k=>k.n==='Ursa Major'),'distinct asterism');
assert(targetVector('Big Dipper').every(Number.isFinite),'asterism vector');
assert(targetVector('unknown')===null,'unknown target');
`,g);
console.log('Guidance, orientation and naming tests passed');
