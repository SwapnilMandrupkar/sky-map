// Sheets, search and display settings
const sheets=['card','findBox','setBox'];
const openSheet=id=>sheets.forEach(s=>$(s).hidden=s!==id||!$(s).hidden);
function search(){
  const q=$('q').value.trim().toLowerCase();
  const norm=t=>t.normalize('NFKC').toLowerCase();
  const hits=[...($('find').options||[])].filter(o=>o.value&&norm(aliases(o.value)).includes(norm(q))).sort((a,b)=>Number(!norm(aliases(a.value)).startsWith(norm(q)))-Number(!norm(aliases(b.value)).startsWith(norm(q)))).slice(0,40);
  $('results').replaceChildren(...[...($('find').value?['']:[]),...hits].map(o=>{const b=document.createElement('button');b.textContent=o?displayName(o.value):'Clear selection';
    if(o&&traditional(o.value)&&o.value!==displayName(o.value)){const sub=document.createElement('small');sub.textContent=o.value;b.append(sub)}
    b.onclick=()=>{openSheet();if(!o)return stopFind();$('find').value=o.value;sel=null;draw();if(o.value!=='Sun'&&!on)point(true);if(!locationConfirmed)locate();};return b}));
}
$('navFind').onclick=()=>{openSheet('findBox');search()};
$('q').oninput=search;
$('closeFind').onclick=$('closeSettings').onclick=()=>openSheet();
$('navSet').onclick=()=>openSheet('setBox');
$('navSky').onclick=()=>openSheet();
let saved={};try{saved=JSON.parse(localStorage.getItem('show'))||{}}catch(e){}
Object.assign(show,saved);
$('dataStatus').textContent=hasAE?'Astronomy Engine loaded. Position accuracy still needs independent validation.':'Basic planet positions only; Sun/Moon require the external astronomy library.';
(document.querySelectorAll?.('[data-k]')||[]).forEach(i=>{i.checked=show[i.dataset.k];i.onchange=()=>{show[i.dataset.k]=i.checked;try{localStorage.setItem('show',JSON.stringify(show))}catch(e){}draw()}});
draw();
