from playwright.sync_api import sync_playwright
from pathlib import Path
import re
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text()
html=re.sub(r'<script src="https:[^>]+></script>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+ (p/'style.css').read_text()+'</style>')
html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text()+'</script>',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.route('**/*',lambda r:r.abort());pg.set_default_timeout(5000);pg.set_content(html,wait_until='load');pg.evaluate("setLocation(18.63,73.8,'Simulated')")
 # pure calculations
 assert pg.evaluate("EX.solar(new Date('2026-12-14')).length===9 && EX.solar(new Date()).every(b=>b.v.every(Number.isFinite))")
 assert pg.evaluate("Object.keys(EX.planets).every(n=>{const o=EX.orbit(n,new Date());return o.length===121&&Math.hypot(...o[0].map((a,i)=>a-o.at(-1)[i]))<1e-10})")
 assert pg.evaluate("Math.abs(Math.hypot(...EX.stellar('Sirius'))-8.6)<1e-9 && Math.abs(EX.light('Moon',new Date()).km/299792.458-1.282)<.01")
 assert pg.evaluate("EX.clampTime(0-1e15)===EX.min&&EX.clampTime(1e15)===EX.max")
 pg.click('#timeLaunch');assert pg.locator('#spaceTitle').inner_text()=='Time travel';pg.locator('#spaceContent input[type=datetime-local]').fill('2020-01-01T12:00');pg.get_by_role('button',name='View this sky',exact=True).click();assert pg.evaluate('simulatedSkyTime===Date.UTC(2020,0,1,12) && frameTime===simulatedSkyTime');assert pg.locator('#pt').is_disabled() and pg.locator('#navFind').is_disabled();pg.screenshot(path=str(p/'time-travel-test.png'))
 pg.click('#timeEdit');pg.get_by_role('button',name='▶ Play forward').click();pg.wait_for_timeout(650);assert pg.evaluate('simulatedSkyTime>Date.UTC(2020,0,1,12)');pg.click('#timePause');t=pg.evaluate('simulatedSkyTime');pg.wait_for_timeout(650);assert pg.evaluate('simulatedSkyTime')==t
 pg.click('#timeEdit');pg.get_by_role('button',name='◀ Rewind').click();pg.wait_for_timeout(650);assert pg.evaluate('simulatedSkyTime')<t;pg.click('#timeLive');assert pg.evaluate('simulatedSkyTime===null');assert not pg.locator('#pt').is_disabled()
 pg.click('#timeLaunch');pg.get_by_role('button',name='View this sky').click();pg.click('#navTonight');assert pg.evaluate('simulatedSkyTime===null');pg.click('#navDiscover');pg.click('#navSpace');assert pg.locator('#spaceTitle').inner_text()=='Space & time';pg.screenshot(path=str(p/'space-test.png'))
 pg.get_by_role('button',name=re.compile('3D Solar System')).click();pg.wait_for_timeout(150);assert pg.locator('.ex-canvas').is_visible();pg.locator('#spaceContent select').last.select_option('Saturn');assert 'Titan' in pg.locator('#spaceContent').inner_text();pg.screenshot(path=str(p/'solar-test.png'));pg.get_by_role('button',name='Focus target').click();pg.get_by_role('button',name='Animate',exact=True).click();old=pg.evaluate('exDate');pg.wait_for_timeout(400);assert pg.evaluate('exDate')>old;pg.get_by_role('button',name='Pause',exact=True).click();pg.click('#spaceBack')
 pg.get_by_role('button',name=re.compile('3D star explorer')).click();pg.locator('#spaceContent select').first.select_option('dipper');pg.wait_for_timeout(150);assert '123' in pg.locator('.ex-details').inner_text();pg.screenshot(path=str(p/'stars-test.png'));pg.click('#spaceBack')
 pg.get_by_role('button',name=re.compile('Cosmic Time Machine')).click();pg.locator('#spaceContent select').select_option('Moon');assert '1.3 seconds' in pg.locator('.ex-details').inner_text();pg.locator('#spaceContent select').select_option('Sirius');assert '8.6 years' in pg.locator('.ex-details').inner_text();pg.screenshot(path=str(p/'cosmic-test.png'));pg.click('#spaceBack')
 pg.get_by_role('button',name=re.compile('Sky Across the World')).click();pg.wait_for_timeout(150);assert pg.locator('.ex-world canvas').count()==2;assert pg.evaluate('tonLoc()[0]===18.63');pg.screenshot(path=str(p/'world-test.png'));pg.click('#spaceBack');pg.get_by_role('button',name=re.compile('Cosmic scale')).click();assert pg.locator('.ex-scale-item').count()==8
 for w,h in [(320,568),(844,390),(768,1024),(1280,720)]:
  pg.set_viewport_size({'width':w,'height':h});assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth');assert pg.locator('#spaceBack').is_visible()
 pg.click('#navSky');assert pg.locator('nav button').count()==3;assert not errors,errors
 print('PASS: Phase 7 orbit geometry, star distance, light delay, date bounds, time simulation, forward/pause/reverse/live, live-mode separation, solar controls and moon list, 3D Saptarshi, cosmic time, two-location sky comparison, scale and responsive layout. No browser page errors.')
 b.close()
