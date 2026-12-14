// Opt-in per session: no change to the clean first-load view.
const nePanel=make('details','','ne-panel');nePanel.append(make('summary','Realistic naked-eye view'));
const neToggle=document.createElement('input');neToggle.type='checkbox';neToggle.id='nakedEyeToggle';const neRow=make('label','');neRow.append(neToggle,document.createTextNode(' Estimate visible stars'));
const neSite=$('tonBortle').cloneNode(true);neSite.id='nakedSite';const neStatus=make('p','','hint');neStatus.id='nakedEyeStatus';
const neLabel=make('label','Sky darkness ');neLabel.append(neSite);nePanel.append(neRow,neLabel,neStatus,make('p','Uses a manually selected sky darkness, twilight, Moon glare and elevation. Recent local cloud forecast is used if already loaded; otherwise clear sky is assumed. Guidance targets can still appear even if not expected to be visible.','hint'));$('quickLayers').prepend(nePanel);
function neRefresh(){neToggle.checked=nakedEyeEnabled;neSite.value=$('tonBortle').value;neStatus.textContent=nakedEyeEnabled?(nakedFrame?.bortle?'Bortle '+nakedFrame.bortle:'Unknown darkness · assumed moderate sky')+' · '+(nakedFrame?.cloud==null?'no forecast; clear-sky assumption':'forecast cloud '+Math.round(nakedFrame.cloud)+'%'):'Off · normal astronomical chart';}
neToggle.onchange=()=>{nakedEyeEnabled=neToggle.checked;draw();neRefresh();};
neSite.onchange=()=>{$('tonBortle').value=neSite.value;$('settingsBortle').value=neSite.value;try{localStorage.setItem('tonBortle',neSite.value);}catch(e){}draw();neRefresh();};
const neOldLayer=updateLayerUI;updateLayerUI=function(){neOldLayer();neRefresh();};
const neOldDraw=draw;draw=function(){neOldDraw();if(nakedEyeEnabled&&nePanel.open)neRefresh();};
// Give a clear way back, without adding a permanent control.
const neNote=make('button','Naked-eye estimate · tap to change','ne-active');neNote.id='nakedEyeBadge';neNote.hidden=true;neNote.onclick=()=>{$('navLayers').click();nePanel.open=true;};c.parentElement.append(neNote);
const neBadgeDraw=draw;draw=function(){neNote.hidden=!nakedEyeEnabled;neBadgeDraw();};
