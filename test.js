// Smoke test: loads every script with a fake page.
const fs=require('fs'),vm=require('vm');
const el=()=>new Proxy({value:'18.6',clientWidth:400,clientHeight:700,append(){},replaceChildren(){},classList:{toggle(){}},getContext:()=>new Proxy({},{get:(o,k)=>k in o?o[k]:()=>{}})},{});
const m={find:Object.assign(el(),{value:''})};
const g={console,Option:function(){},devicePixelRatio:1,addEventListener(){},setInterval(){},navigator:{},
  document:{getElementById:i=>m[i]||(m[i]=el()),createElement:el,body:el()}};
vm.createContext(g);
for(const n of ['data','state','astro','sky','indian','render','sensors','app','ui'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),g,{filename:n});
vm.runInContext("S.forEach(story);$('find').value='Jupiter';draw();$('culture').value='in';draw();if(PL.some(p=>!isFinite(p.ra+p.dec)))throw Error('planet maths')",g);
vm.runInContext("$('find').value='';search();show.dim=true;sel=S[0];draw()",g);
console.log('Smoke test passed');
