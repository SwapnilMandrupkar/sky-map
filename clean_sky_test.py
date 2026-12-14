from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text()
html=re.sub(r'<script src="https:[^>]+></script>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+ (p/'style.css').read_text()+'</style>')
html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text()+'</script>',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport={'width':390,'height':760},device_scale_factor=2,is_mobile=True,has_touch=True)
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.route('**/*',lambda r:r.abort())
 pg.evaluate('''()=>{const data={culture:'in',skyPreset:'custom',allNames:'true',show:JSON.stringify({lines:true,con:true,nak:true,rashi:true,nakSectors:true,nakPatterns:true,indNames:true,westernNames:true,planets:true})};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=String(v)}})}''')
 pg.set_content(html,wait_until='load');pg.wait_for_timeout(200)
 assert pg.evaluate("skyPreset==='simple'&&skyDensity==='simple'&&!show.rashi&&!show.nakSectors&&!allNames&&indian()")
 # Inject synthetic dense catalogue using the real import path, not external network.
 fixture=pg.evaluate('''()=>{const features=[],names={};for(let i=0;i<4500;i++){const id=300000+i,ra=(i*137.507764)%360,dec=Math.asin(2*(i+.5)/4500-1)/R;features.push({id,geometry:{coordinates:[ra,dec]},properties:{mag:3.0+(i%31)/10,bv:.6}});if(i%2)names[id]={desig:String(i%80)};}const added=addCatalogue(features,names);const group=[...$('find').querySelectorAll('optgroup')].find(g=>g.label==='Stars');for(const s of added)group.append(new Option(s.n,s.n));setLocation(18.63,73.8,'Test');simulatedSkyTime=Date.parse('2026-12-14T14:18:00Z');az=110;alt=40;draw();return added.length;}''')
 assert fixture>4400,fixture
 pg.evaluate('''()=>{window.drawnLabels=[];const orig=x.fillText.bind(x);x.fillText=(t,...args)=>{window.drawnLabels.push(String(t));return orig(t,...args)}}''')
 def capture():
  return pg.evaluate('''()=>{window.drawnLabels=[];draw();return {texts:window.drawnLabels.filter(t=>!['N','NE','E','SE','S','SW','W','NW'].includes(t)),cap:labelBudget(c.clientWidth,c.clientHeight),stars:pts.filter(o=>o.p&&o.v[2]>=0&&o.p[0]>=0&&o.p[0]<=c.clientWidth&&o.p[1]>=0&&o.p[1]<=c.clientHeight&&starAllowed(o.s,null)).length}}''')
 simple=capture();assert len(simple['texts'])<=simple['cap'] and not any(t.startswith('HIP ') or t.isdigit() for t in simple['texts']),simple
 pg.screenshot(path=str(p/'clean-startup.png'))
 pg.click('#navLayers');pg.locator('#quickPresets [data-preset=detailed]').click();pg.click('#applyLayers');detailed=capture();assert detailed['stars']>simple['stars'] and len(detailed['texts'])<=detailed['cap'] and not any(t.startswith('HIP ') or t.isdigit() for t in detailed['texts']),detailed
 pg.screenshot(path=str(p/'clean-detailed.png'))
 pg.click('#navLayers');pg.locator('#quickPresets [data-preset=simple]').click();pg.locator('[data-quick-layer=nak]').check();pg.click('#applyLayers');custom=capture();assert pg.evaluate("skyPreset==='custom'&&skyDensity==='simple'") and custom['stars']==simple['stars'],custom
 pg.evaluate('''()=>{simulatedSkyTime=null;prepareSky(new Date());const s=S.find(s=>s.extra&&s.unnamed&&vec(s)[2]>.3);const v=vec(s);az=(Math.atan2(v[0],v[1])/R+360)%360;alt=Math.asin(v[2])/R;$('find').value=s.n;window.drawnLabels=[];draw();if(!window.drawnLabels.includes(s.n))throw Error('Selected faint catalogue target not labelled');if(!starAllowed(s,s.n))throw Error('Selected faint target hidden');}''')
 assert not errors,errors
 print(f'PASS: {fixture} synthetic catalogue stars, legacy crowded view starts Simple, no raw IDs, bounded labels, custom layer retains density, selected faint catalogue target still visible.')
 print('Simple:',simple,'Detailed:',detailed,'Custom:',custom)
 b.close()
