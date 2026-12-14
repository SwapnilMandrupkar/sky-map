from playwright.sync_api import sync_playwright
from pathlib import Path
import re,json
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text()
html=re.sub(r'<script src="https:[^>]+></script>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+ (p/'style.css').read_text()+'</style>')
html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+ (p/m[1]).read_text()+'</script>',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.set_default_timeout(3500)
 pg.route('**/*',lambda r:r.abort())
 pg.set_content(html,wait_until='load')
 pg.evaluate("setLocation(18.63,73.8,'Simulated')")
 pg.click('#modeIndian');pg.click('#pt');assert pg.locator('#pt').get_attribute('aria-pressed')=='true'
 # Dispatch browser events rather than directly setting orientation variables.
 def move(a,b=120,repeat=30):
  pg.evaluate('''([a,b,n])=>{for(let i=0;i<n;i++)window.dispatchEvent(Object.assign(new Event('deviceorientationabsolute'),{alpha:a,beta:b,gamma:0,absolute:true}));}''',[a,b,repeat]);pg.wait_for_timeout(80)
 move(0);assert pg.locator('#pointStatus').get_attribute('data-status')=='live';assert pg.locator('#pointReticle').is_visible();assert pg.locator('#guideStatus').is_hidden()
 assert abs(pg.evaluate('az'))<.1
 old=pg.evaluate('pts.filter(o=>o.p).map(o=>o.s.n).join()');move(270);assert abs(pg.evaluate('az')-90)<.1;assert abs(pg.evaluate('alt')-30)<.1;assert old!=pg.evaluate('pts.filter(o=>o.p).map(o=>o.s.n).join()')
 pg.screenshot(path=str(p/'point-test.png'))
 pg.click('#exploreMode');assert pg.locator('#pointStatus').is_hidden();assert pg.locator('#pt').get_attribute('aria-pressed')=='false';move(180);assert abs(pg.evaluate('az')-90)<.1
 pg.click('#navFind');pg.fill('#q','Guru');assert 'Guru' in pg.locator('#results').inner_text();pg.get_by_role('button',name=re.compile('Guru')).click();assert pg.locator('#guideStatus').is_visible()
 # Pick a visible star, turn to either side of it, then align.
 target=pg.evaluate('''()=>{let o=S.filter(s=>!s.p).map(s=>({s,v:vec(s)})).find(o=>o.v[2]>.25&&o.v[2]<.8);$('find').value=o.s.n;draw();return {n:o.s.n,a:(Math.atan2(o.v[0],o.v[1])/R+360)%360,e:Math.asin(o.v[2])/R}}''')
 a,e=target['a'],target['e'];move((360-(a-25))%360,e+90,40);assert 'right' in pg.locator('#guideText').inner_text(),pg.locator('#guideText').inner_text()
 pg.screenshot(path=str(p/'find-test.png'))
 move((360-(a+25))%360,e+90,40);assert 'left' in pg.locator('#guideText').inner_text();move((360-a)%360,e+90,40);assert 'Aligned' in pg.locator('#guideText').inner_text()
 pg.click('#stopFind');assert pg.locator('#guideStatus').is_hidden() and pg.locator('#pointReticle').is_visible();assert pg.locator('#pt').get_attribute('aria-pressed')=='true'
 pg.click('#exploreMode');pg.click('#navSet');assert pg.locator('#setBox').is_visible();pg.locator('.setting-group summary').filter(has_text='Sky appearance').click();pg.locator('[data-k=lines]').uncheck();pg.click('#applySettings');assert pg.locator('#setBox').is_hidden();assert not pg.evaluate('show.lines');pg.click('#navSet');pg.locator('.setting-group summary').filter(has_text='Sky appearance').click();assert not pg.locator('[data-k=lines]').is_checked();pg.locator('[data-k=lines]').check();pg.click('#closeSettings');pg.click('#navDiscover');pg.click('#fact');pg.click('#close');pg.click('#navSky')
 pg.click('#modeWestern');assert pg.locator('#modeWestern').get_attribute('aria-pressed')=='true'
 for w,h in [(320,568),(844,390),(768,1024),(1280,720)]:
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(50)
  assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,h)
  assert pg.locator('#pt').is_visible();pg.click('#navFind');assert pg.locator('#q').is_visible();pg.click('#closeFind');pg.click('#navSet');assert pg.locator('#applySettings').is_visible();assert pg.locator('#applySettings').bounding_box()['y']+pg.locator('#applySettings').bounding_box()['height']<=h;pg.click('#applySettings');assert pg.locator('#setBox').is_hidden()
 # Phase 2: new library, pattern details, sector targets, language controls, calendar.
 pg.set_viewport_size({'width':390,'height':844});pg.click('#modeIndian');pg.click('#navDiscover');pg.click('#navIndian');pg.click('[data-ind-tab=nak]');assert pg.locator('#indContent>button').count()==27
 pg.fill('#indSearch','Krittika');pg.locator('#indContent>button').first.click();assert 'Alcyone' in pg.locator('#indContent').inner_text();assert pg.locator('.pattern-preview canvas').is_visible();pg.screenshot(path=str(p/'nakshatra-test.png'))
 pg.get_by_role('button',name='Find in sky',exact=True).click();assert pg.evaluate("$('find').value")=='nak-3';assert pg.locator('#guideStatus').is_visible();pg.click('#stopFind');pg.click('#exploreMode')
 pg.click('#navDiscover');pg.click('#navIndian');pg.click('[data-ind-tab=rashi]');assert pg.locator('#indContent>button').count()==12;pg.locator('#indContent>button').first.click();assert 'sector midpoint' in pg.locator('#indContent').inner_text();pg.get_by_role('button',name='Find in sky',exact=True).click();assert pg.evaluate("$('find').value")=='rashi-1';pg.click('#stopFind');pg.click('#exploreMode')
 pg.click('#navSet');pg.locator('.setting-group summary').filter(has_text='Language & tradition').click();pg.select_option('#indLanguage','dev');pg.click('#applySettings');assert pg.evaluate("displayName('Jupiter')")=='गुरु';pg.click('#navSet');pg.locator('.setting-group summary').filter(has_text='Language & tradition').click();pg.select_option('#indLanguage','both');pg.locator('.setting-group summary').filter(has_text='Sky appearance').click();pg.locator('[data-k=nakSectors]').check();pg.click('#applySettings');assert pg.evaluate('show.nakSectors');pg.screenshot(path=str(p/'sector-test.png'))
 pg.click('#navDiscover');pg.click('#navIndian');pg.click('[data-ind-tab=moon]');assert 'Next Nakshatra' in pg.locator('#indContent').inner_text();assert pg.locator('.pan-diagram').is_visible();pg.screenshot(path=str(p/'moon-test.png'));old=pg.evaluate('+panDate');pg.evaluate("$('moonOffset').value=48;$('moonOffset').dispatchEvent(new Event('change'))");assert pg.evaluate('+panDate')>old+47*3600000
 pg.click('#closeIndian');pg.click('[data-ind-tab=panchang]');assert 'Lunar month' in pg.locator('#indContent').inner_text() and 'Tithi' in pg.locator('#indContent').inner_text();pg.locator('#panAdvanced summary').click();pg.locator('#compareOn').check();assert 'Comparison location' in pg.locator('#indContent').inner_text();pg.locator('#indContent').scroll_into_view_if_needed();pg.screenshot(path=str(p/'panchang-test.png'));pg.click('#navSky')
 print('PASS: Phase 2 library, Nakshatra & Rashi Find, language, sector overlay, Moon simulation, Panchang, comparison.')
 # Phase 3: offline plan and mocked weather response (not a live forecast).
 pg.evaluate("setLocation(18.63,73.8,'Simulated')")
 pg.click('#navTonight');assert pg.locator('#tonightBox').is_visible();assert 'Worth seeing' in pg.locator('#tonContent').inner_text();assert 0<pg.locator('.ton-object').count()<=3;assert 'Not rated' in pg.locator('#tonContent').inner_text();pg.screenshot(path=str(p/'tonight-test.png'));pg.get_by_role('button',name='View all ›').click();assert 'TOP 10' in pg.locator('#tonContent').inner_text().upper()
 pg.select_option('#tonFilter','planets');assert pg.locator('.ton-object').count()>0;assert all('Planet' in t or 'Moon' in t for t in pg.locator('.ton-object').all_inner_texts());pg.select_option('#tonFilter','naked');assert 'Neptune' not in pg.locator('.ton-object').all_inner_texts();pg.select_option('#tonFilter','all')
 pg.locator('.ton-object button').first.click();assert 'Altitude' in pg.locator('#tonContent').inner_text();assert 'OBSERVATION PLANNING' in pg.locator('#tonContent').inner_text().upper();pg.screenshot(path=str(p/'object-test.png'))
 pg.click('#navDiscover');pg.click('[data-library=all]');pg.fill('#tonSearch','Guru');pg.locator('.ton-library-row').first.click();assert 'Jupiter' in pg.locator('#tonContent').inner_text() or 'Guru' in pg.locator('#tonContent').inner_text();pg.get_by_role('button',name='Find in sky now').click();assert pg.evaluate("$('find').value")=='Jupiter';pg.click('#stopFind');pg.click('#exploreMode')
 pg.click('#navTonight');pg.get_by_role('button',name='Weather details',exact=True).click();assert 'No weather score' in pg.locator('#tonContent').inner_text()
 pg.evaluate("""()=>{const original=window.fetch;window.fetch=async(url,opts)=>{if(!String(url).includes('api.open-meteo.com'))return original(url,opts);const t=Math.floor(Date.now()/3600000)*3600;return {ok:true,json:async()=>({timezone:'Asia/Kolkata',hourly:{time:Array.from({length:193},(_,i)=>t+i*3600),cloud_cover:Array(193).fill(12),visibility:Array(193).fill(22000),relative_humidity_2m:Array(193).fill(45),dew_point_2m:Array(193).fill(12),temperature_2m:Array(193).fill(21),precipitation_probability:Array(193).fill(0),wind_speed_10m:Array(193).fill(7)}})}}}""")
 pg.get_by_role('button',name='Load weather forecast').click();pg.get_by_text('Forecast received.',exact=True).wait_for();assert 'Best forecast window' in pg.locator('#tonContent').inner_text();assert 'Cloud 12%' in pg.locator('#tonContent').inner_text();pg.screenshot(path=str(p/'weather-test.png'))
 pg.locator('#tonCompare summary').click();pg.click('#tonCompareLoad');pg.get_by_text('Location comparison (no light pollution adjustment)').wait_for();assert 'Candidate 18.50,73.40' in pg.locator('#tonContent').inner_text();pg.click('#closeTonight')
 # Reopen after location change; old forecast must not apply.
 pg.evaluate("setLocation(19.99,73.77,'Simulated')");pg.click('#navTonight');assert 'Not rated' in pg.locator('#tonContent').inner_text();pg.evaluate("()=>{window.fetch=async()=>{throw Error('offline fixture')}}");pg.get_by_role('button',name='Load weather forecast').click();pg.get_by_text('Forecast unavailable. Astronomy planning still works offline. Retry when online.').wait_for();assert pg.locator('.ton-object').count()>0
 for w,h in [(320,568),(844,390),(768,1024),(1280,720)]:
  pg.set_viewport_size({'width':w,'height':h});assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth');assert pg.locator('#closeTonight').is_visible()
 pg.click('#navSky');pg.set_viewport_size({'width':390,'height':844});print('PASS: Tonight planning, filters, object details, bilingual library Find, mocked weather, comparison, location invalidation, offline failure and responsive layout.')
 # Phase 3.5 navigation and presets.
 pg.click('#navSky');assert pg.locator('nav button').count()==3
 pg.click('#navLayers');pg.locator('#quickPresets [data-preset=simple]').click();assert pg.evaluate('skyPreset')=='simple';assert not pg.evaluate('show.nakSectors');pg.click('#applyLayers');pg.screenshot(path=str(p/'sky-simple.png'))
 pg.click('#navLayers');pg.locator('#quickPresets [data-preset=detailed]').click();assert pg.evaluate('show.nakSectors && show.rashi && allNames');pg.click('#applyLayers');pg.screenshot(path=str(p/'sky-detailed.png'))
 pg.click('#navLayers');pg.locator('#quickPresets [data-preset=simple]').click();pg.locator('[data-quick-layer=nak]').check();assert pg.evaluate('skyPreset')=='custom';pg.click('#applyLayers')
 pg.click('#navSet');pg.screenshot(path=str(p/'settings-test.png'));pg.locator('.setting-group summary').filter(has_text='Sky appearance').click();assert pg.locator('[data-k=nak]').is_checked();pg.locator('#settingsPresets [data-preset=simple]').click();pg.click('#applySettings')
 pg.click('#navDiscover');pg.screenshot(path=str(p/'discover-test.png'));pg.click('#navIndian');pg.screenshot(path=str(p/'indian-home-test.png'));pg.click('[data-ind-tab=nak]');assert pg.locator('.ind-tabs').is_hidden();pg.click('#closeIndian');assert pg.locator('.ind-tabs').is_visible();pg.click('#closeIndian');assert pg.locator('#discoverBox').is_visible();pg.click('#navSky')
 pg.click('#navTonight');pg.get_by_role('button',name=re.compile('Next 7 nights')).click();assert 'Next available' in pg.locator('#tonContent').inner_text();pg.click('#closeTonight');assert 'Worth seeing' in pg.locator('#tonContent').inner_text();pg.click('#navSky')
 print('PASS: Phase 3.5 three destinations, layer presets and synced preferences, grouped settings, dedicated Indian pages, separate seven-night forecast.')
 # Permission denial and stale stream, without claiming real sensors.
 pg.evaluate("window.DeviceOrientationEvent={requestPermission:async()=> 'denied'}")
 pg.click('#pt');assert pg.locator('#pointStatus').get_attribute('data-status')=='error';pg.click('#exploreMode');assert pg.locator('#pointStatus').is_hidden()
 assert not errors,errors
 print('PASS: standalone Point, actual dispatched simulated orientation events, map movement, stop/restart, bilingual Find, overshoot, alignment, permission denial, responsive layouts, no page errors.')
 b.close()
