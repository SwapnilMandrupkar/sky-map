// Sheets, search and display settings
const sheets=['card','findBox','setBox','indBox','tonightBox','discoverBox','layersBox','universeBox','spaceBox','advancedBox','eventsBox','learnBox'];
const openSheet=id=>{sheets.forEach(s=>$(s).hidden=s!==id||!$(s).hidden);if(typeof syncNavigation==='function')syncNavigation();};
function findObject(n){$('find').value=n;sel=null;pointRefresh();draw();if(n!=='Sun'&&!on)point(true);if(!locationConfirmed)locate();}
function search(){
  const q=$('q').value.trim().toLowerCase();
  const norm=t=>t.normalize('NFKC').toLowerCase();
  const hits=[...($('find').options||[])].filter(o=>o.value&&(!q?!o.value.startsWith('HIP '):norm(aliases(o.value)).includes(norm(q)))).sort((a,b)=>(Number(!norm(aliases(a.value)).startsWith(norm(q)))-Number(!norm(aliases(b.value)).startsWith(norm(q))))+0.2*(Number(!indObject(a.value))-Number(!indObject(b.value)))).slice(0,40);
  $('results').replaceChildren(...[...($('find').value?['']:[]),...hits].map(o=>{const b=document.createElement('button');b.textContent=o?displayName(o.value):'Clear selection';
    if(o&&traditional(o.value)&&o.value!==displayName(o.value)){const sub=document.createElement('small');sub.textContent=o.value;b.append(sub)}
    b.onclick=()=>{openSheet();if(!o)return stopFind();findObject(o.value);};return b}));
}
$('navFind').onclick=()=>{openSheet('findBox');search()};
$('q').oninput=search;
$('closeFind').onclick=$('closeSettings').onclick=()=>openSheet();
$('navSet').onclick=()=>openSheet('setBox');
// Settings already apply on change; commit the focused field, then dismiss.
$('applySettings').onclick=()=>{document.activeElement?.blur?.();openSheet();draw();$('navSet').focus?.();};
$('navSky').onclick=()=>openSheet();
try{headingCorrection=Number(localStorage.getItem('headingCorrection'))||0}catch(e){}$('declination').value=headingCorrection;$('declination').onchange=()=>{const v=Number($('declination').value);headingCorrection=Number.isFinite(v)?clamp(v,-180,180):0;$('declination').value=headingCorrection;clearAlignment();try{localStorage.setItem('headingCorrection',String(headingCorrection))}catch(e){}if(liveOrientation())applyOrientation();draw()};
let saved={};try{saved=JSON.parse(localStorage.getItem('show'))||{}}catch(e){}
Object.assign(show,saved);
updateDataStatus();$('retryCatalog').onclick=loadCatalogue;loadCatalogue();
(document.querySelectorAll?.('[data-k]')||[]).forEach(i=>{i.checked=show[i.dataset.k];i.onchange=()=>{show[i.dataset.k]=i.checked;try{localStorage.setItem('show',JSON.stringify(show))}catch(e){}draw()}});
draw();
