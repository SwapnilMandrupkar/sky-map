from playwright.sync_api import sync_playwright
from pathlib import Path
import re, base64
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text();html=re.sub(r'<script src="https:[^>]+></script>','',html);html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(p/'style.css').read_text()+'</style>');html=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+(p/m[1]).read_text()+'</script>',html)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.route('**/*',lambda r:r.abort());pg.set_content(html,wait_until='load');pg.set_default_timeout(5000)
 assert pg.evaluate('!nakedEyeEnabled&&skyPreset==="simple"');assert pg.locator('nav button').count()==3
 assert pg.evaluate('''()=>{const a={bortle:2,sunAlt:-20,alt:70,moonAlt:-20};return NakedEye.limit(a)>NakedEye.limit({...a,bortle:9})&&NakedEye.limit(a)>NakedEye.limit({...a,alt:5})&&NakedEye.limit(a)>NakedEye.limit({...a,sunAlt:-8})&&NakedEye.limit(a)>NakedEye.limit({...a,moonAlt:75,moonLit:100,moonSep:5})&&NakedEye.limit({...a,cloud:95})===-Infinity&&NakedEye.limit({...a,alt:-2})===-Infinity;}''')
 pg.evaluate("setLocation(18.63,73.8,'Test');simulatedSkyTime=Date.UTC(2026,11,14,18,30);draw()")
 pg.click('#navLayers');pg.get_by_text('Realistic naked-eye view',exact=True).click();pg.check('#nakedEyeToggle');pg.select_option('#nakedSite','2');assert pg.evaluate('nakedEyeEnabled');dark=pg.evaluate("pts.filter(o=>o.p&&o.v[2]>0&&!o.s.p&&starAllowed(o.s,null)).length");pg.select_option('#nakedSite','9');city=pg.evaluate("pts.filter(o=>o.p&&o.v[2]>0&&!o.s.p&&starAllowed(o.s,null)).length");assert dark>=city,(dark,city);pg.click('#applyLayers');assert pg.locator('#nakedEyeBadge').is_visible();pg.screenshot(path=str(p/'naked-city.png'))
 pg.click('#nakedEyeBadge');pg.select_option('#nakedSite','2');pg.click('#applyLayers');pg.screenshot(path=str(p/'naked-dark.png'))
 assert pg.evaluate("(()=>{let s=S.find(s=>s.n==='Neptune');return !nakedStar(s,null)&&nakedStar(s,'Neptune')})()")
 pg.click('#nakedEyeBadge');pg.uncheck('#nakedEyeToggle');pg.click('#applyLayers');assert pg.locator('#nakedEyeBadge').is_hidden();pg.evaluate('simulatedSkyTime=null;draw()')
 pg.click('#navDiscover');pg.click('[data-library=all]');pg.fill('#tonSearch','Jupiter');pg.locator('.ton-library-row').first.click();assert pg.get_by_text('Know this object',exact=True).is_visible();assert 'Orbital period' in pg.locator('.enc-section').inner_text();assert 'How to observe' in pg.locator('.enc-section').inner_text();pg.locator('.enc-photo summary').click();assert pg.locator('.enc-photo a').get_attribute('href').startswith('https://science.nasa.gov/');pg.get_by_role('button',name='Load photograph').click();pg.get_by_text('Image unavailable. Use the source link below.').wait_for();pg.screenshot(path=str(p/'encyclopedia-jupiter.png'))
 pg.click('#navDiscover');pg.click('[data-library=all]');pg.select_option('#libraryFilter','deep');pg.fill('#tonSearch','Orion Nebula');pg.locator('.ton-library-row').first.click();assert 'Integrated magnitude' in pg.locator('.enc-section').inner_text();assert pg.locator('.enc-photo').count()==1
 pg.click('#navDiscover');pg.click('[data-library=all]');pg.fill('#tonSearch','Polaris');pg.locator('.ton-library-row').first.click();assert '434 light-years' in pg.locator('.enc-section').inner_text();assert 'Indian name' in pg.locator('.enc-section').inner_text();assert 'Dhruva' in pg.locator('.enc-section').inner_text();pg.screenshot(path=str(p/'encyclopedia-polaris.png'))
 assert not errors,errors
 print('PASS: clean default, naked-eye model monotonicity, site controls, target bypass, turning off simulation, encyclopedia planet/star/deep-sky entries, photo failure fallback, three-tab navigation. Dark/city displayed star candidates:',dark,city)
 b.close()
