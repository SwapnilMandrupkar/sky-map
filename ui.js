// Sheets, search and display settings
const sheets=['card','findBox','setBox'];
const openSheet=id=>sheets.forEach(s=>$(s).hidden=s!==id||!$(s).hidden);
function search(){
  const q=$('q').value.trim().toLowerCase();
  const hits=[...($('find').options||[])].filter(o=>o.value&&(o.value+' '+o.text+' '+(IN[o.value]||'')+' '+(RASHI[o.value]||'')).toLowerCase().includes(q)).slice(0,30);
  $('results').replaceChildren(...['',...hits].map(o=>{const b=document.createElement('button');b.textContent=o?o.text:'Clear selection';
    b.onclick=()=>{$('find').value=o?o.value:'';sel=null;openSheet();draw();if(!on)$('info').textContent=o?`Guiding to ${o.text}. Tap 🧭 or drag.`:'Drag to look around. Tap a star.'};return b}));
}
$('openFind').onclick=$('navFind').onclick=()=>{openSheet('findBox');search()};
$('q').oninput=search;
$('navSet').onclick=()=>openSheet('setBox');
$('navSky').onclick=()=>openSheet();
let saved={};try{saved=JSON.parse(localStorage.getItem('show'))||{}}catch(e){}
Object.assign(show,saved);
(document.querySelectorAll?.('[data-k]')||[]).forEach(i=>{i.checked=show[i.dataset.k];i.onchange=()=>{show[i.dataset.k]=i.checked;try{localStorage.setItem('show',JSON.stringify(show))}catch(e){}draw()}});
draw();
