// Smoke test: loads every script with a fake page.
const fs=require('fs'),vm=require('vm');
const el=()=>new Proxy({value:'18.6',clientWidth:400,clientHeight:700,append(){},classList:{toggle(){}},getContext:()=>new Proxy({},{get:(o,k)=>k in o?o[k]:()=>{}})},{});
const m={find:Object.assign(el(),{value:''})};
const g={console,Option:function(){},devicePixelRatio:1,addEventListener(){},setInterval(){},navigator:{},
  document:{getElementById:i=>m[i]||(m[i]=el()),createElement:el,body:el()}};
vm.createContext(g);
for(const n of ['data','state','astro','sky','indian','render','sensors','app'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),g,{filename:n});
vm.runInContext("S.forEach(story);$('find').value='Jupiter';draw();$('culture').value='in';draw();if(PL.some(p=>!isFinite(p.ra+p.dec)))throw Error('planet maths')",g);
console.log('Smoke test passed');
