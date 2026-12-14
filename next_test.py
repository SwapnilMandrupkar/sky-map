from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,io
from PIL import Image
p=Path(__file__).parent
html=(p/'index.html').read_text()
html=re.sub(r'<script src="https:[^>]+></script>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(p/'style.css').read_text()+'</style>')
html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+(p/m[1]).read_text()+'</script>',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
 pg=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_default_timeout(5000);pg.route('**/*',lambda r:r.abort());pg.evaluate("()=>{const store={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v)}})}");pg.set_content(html,wait_until='load');pg.evaluate("setLocation(18.63,73.8,'Simulated')")
 assert pg.evaluate("Array.from({length:110},(_,i)=>deepFind('M'+(i+1))).every(d=>d&&Number.isFinite(d.ra+d.dec)) && new Set(DEEP.map(d=>d.n)).size===DEEP.length")
 assert pg.evaluate("deepFind('M2').dec<0 && deepFind('M77').dec<0")
 missing=pg.evaluate("LEARN.lessons.flatMap(l=>[...l.steps.map(s=>s[0]),...l.paths.flat()]).filter(n=>!S.some(s=>s.n===n)&&!C.some(c=>c.n===n)&&!indObject(n))")
 assert not missing,missing
 assert pg.evaluate("LEARN.lessons.length===50&&new Set(LEARN.lessons.map(l=>l.id)).size===50")
 pg.click('#navDiscover');pg.click('#navSkyReading');pg.fill('#lessonSearch','winter hexagon');assert pg.locator('#learnContent .page-link:visible').count()==1;pg.get_by_role('button',name=re.compile('Trace the winter hexagon')).click();assert 'Step 1' in pg.locator('#learnContent').inner_text();pg.screenshot(path=str(p/'new-lesson.png'))
 pg.click('#navDiscover');pg.click('#navPro');pg.get_by_role('button',name=re.compile('Deep-sky catalogue')).click();pg.fill('#deepSearch','M109');assert 'M109' in pg.locator('#advancedContent').inner_text();pg.screenshot(path=str(p/'messier-complete.png'))
 pg.click('#navDiscover');pg.click('#navSpace');pg.get_by_role('button',name=re.compile('3D Solar System')).click();pg.get_by_role('button',name=re.compile('Planetary journey')).click();pg.locator('#spaceContent select').select_option('Jupiter');pg.get_by_role('button',name='Fly from Earth').click();pg.wait_for_timeout(500);assert float(pg.locator('#spaceContent input[type=range]').input_value())>0;pg.get_by_role('button',name='Pause',exact=True).first.click();pg.screenshot(path=str(p/'planet-journey.png'))
 pg.click('#navDiscover');pg.click('#navPro');pg.get_by_role('button',name=re.compile('Double & variable stars')).click();assert 'Angular separation:' in pg.locator('#advancedContent').inner_text();pg.click('#advancedBack');pg.get_by_role('button',name=re.compile('Image stacking & star trails')).click();
 def img(color):
  s=io.BytesIO();Image.new('RGB',(8,8),color).save(s,format='PNG');return s.getvalue()
 pg.locator('#stackFiles').set_input_files([{'name':'one.png','mimeType':'image/png','buffer':img((20,40,60))},{'name':'two.png','mimeType':'image/png','buffer':img((100,80,40))}]);pg.get_by_role('button',name='Combine images').click();pg.get_by_text(re.compile('Combined 2 frames')).wait_for();assert pg.evaluate("Array.from(document.querySelector('#advancedContent canvas').getContext('2d').getImageData(0,0,1,1).data)")==[60,60,50,255];pg.select_option('#stackMode','max');pg.get_by_role('button',name='Combine images').click();pg.wait_for_timeout(300);assert pg.evaluate("Array.from(document.querySelector('#advancedContent canvas').getContext('2d').getImageData(0,0,1,1).data)")==[100,80,60,255];pg.screenshot(path=str(p/'stack-test.png'))
 # synthetic stream and orientation to exercise permission-independent camera lifecycle
 pg.click('#navSky');pg.click('#navLayers');pg.locator('#cameraOptions summary').click();pg.evaluate('''()=>{tonContext=()=>({sunAlt:-30,moonAlt:-10,moonLit:20});let canvas=document.createElement('canvas');canvas.width=320;canvas.height=480;let ctx=canvas.getContext('2d');ctx.fillStyle='#182030';ctx.fillRect(0,0,320,480);let stream=canvas.captureStream(10);window.fakeCameraStream=stream;Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>stream}});window.fakeCameraCanvas=canvas;}''');pg.click('#cameraStart');pg.locator('#cameraStop').wait_for();assert pg.evaluate('cameraActive()');pg.evaluate("()=>{for(let i=0;i<30;i++)dispatchEvent(Object.assign(new Event('deviceorientationabsolute'),{alpha:270,beta:120,gamma:0,absolute:true}));}");pg.wait_for_timeout(150);assert 'approximate alignment' in pg.locator('#cameraStatus').inner_text();assert pg.evaluate('c.style.visibility!=="hidden"');pg.screenshot(path=str(p/'camera-simulated.png'));pg.click('#cameraStop');assert pg.evaluate('!cameraActive()&&fakeCameraStream.getTracks().every(t=>t.readyState==="ended")');
 assert pg.evaluate("(()=>{const t=Date.now()+3600000; satelliteNotify('ISS test pass',t,10); return Universe.data.reminders.some(r=>r.target==='ISS test pass'&&r.time===t-600000);})()")
 pg.click('#navDiscover');pg.click('#navEvents');pg.get_by_role('button',name=re.compile('Satellite passes')).click();pg.get_by_role('button',name=re.compile('Starlink group passes')).click();assert 'deployment group' in pg.locator('#eventsContent').inner_text();assert pg.locator('nav button').count()==3
 assert not errors,errors
 print('PASS: 110 distinct Messier IDs and all coordinates finite, 50 unique lesson IDs and all reference targets present, lesson search, new catalogue search, planetary journey animation, angular distance page, mean/max pixel blends, simulated camera stream start/stop and orientation, advance ISS reminder save, Starlink import screen, no browser page errors.')
 b.close()
